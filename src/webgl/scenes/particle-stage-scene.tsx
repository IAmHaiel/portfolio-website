"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import { Canvas, useFrame, useThree, type RootState } from "@react-three/fiber";
import * as THREE from "three";

import type { HomeStageController } from "@/components/home/home-stage";
import { useTheme, type Theme } from "@/components/theme/theme-provider";
import { duration, ease } from "@/lib/motion-tokens";
import { cn } from "@/lib/utils";
import { tierSettings, type DeviceTier, type TierSettings } from "@/webgl/device-tier";
import {
  createRandom,
  sampleElementText,
  sampleGlyphs,
  scatterPoints,
  type Box,
  type GlyphChar,
} from "@/webgl/point-sampler";
import { particleStageFragmentShader } from "@/webgl/shaders/particle-stage.frag";
import { particleStageVertexShader } from "@/webgl/shaders/particle-stage.vert";

/*
 * Particle stage (DESIGN.md §5): a THREE.Points field drawn with a custom
 * ShaderMaterial, used by the Home opener / scroll story and the 404 page.
 * - Morphs: particles travel from their current shape to a sampled formation
 *   (the geometric `REV` emblem, a headline silhouette, or `404`), eased with
 *   --ease-settle; headline formations then dissolve as the DOM text fades in.
 * - Theme: particles ease toward the current --particle-* tokens on toggle.
 * - Lifecycle: frameloop="demand" while visible, re-requesting frames only
 *   while particles are visible; "never" while offscreen or the tab is hidden.
 *   Geometry and material are disposed on unmount (R3F also disposes the
 *   renderer and releases its WebGL context).
 * Client-only: loaded through next/dynamic with ssr: false.
 */

/** Fixed PRNG seed so formations sample identically on every visit. */
const FIELD_SEED = 0x52455631;
/** Per-particle size multiplier range. */
const SCALE_RANGE = { min: 0.6, max: 1.4 } as const;
/** Base point diameter in CSS pixels. */
const POINT_SIZE = 2.4;
/** Longest frame step (seconds) fed to the animation, so resuming after a pause never jumps. */
const MAX_FRAME_DELTA = 0.1;
/** Pointer position used when there is no pointer: far outside the viewport. */
const POINTER_IDLE = -10_000;
/** Debounce for re-sampling formations after a resize, in milliseconds. */
const RESIZE_DEBOUNCE_MS = duration.base * 1000;

/** Idle wander amplitude in CSS pixels per use. */
const DRIFT = { formation: 1.2, ambient: 14, loose: 3 } as const;
/** Pointer field per use: radius and push distance in CSS pixels. */
const POINTER_FIELD = {
  home: { radius: 110, strength: 18 },
  notFound: { radius: 140, strength: 56 },
} as const;
/** 404 arrow-key nudge: step and maximum offset in CSS pixels. */
const NUDGE = { step: 24, max: 96 } as const;
/** Emblem box: vertical band of the area above the heading, as fractions of that area. */
const EMBLEM_BAND = { top: 0.2, height: 0.6 } as const;

const EMBLEM_CHARS: readonly GlyphChar[] = ["R", "E", "V"];
const NOT_FOUND_CHARS: readonly GlyphChar[] = ["4", "0", "4"];

type CubicBezier = readonly [number, number, number, number];

/** CSS cubic-bezier() timing function: maps linear progress x ∈ [0, 1] to eased progress. */
function cubicBezier([x1, y1, x2, y2]: CubicBezier): (x: number) => number {
  const cx = 3 * x1;
  const bx = 3 * (x2 - x1) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * y1;
  const by = 3 * (y2 - y1) - cy;
  const ay = 1 - cy - by;
  const sampleX = (t: number) => ((ax * t + bx) * t + cx) * t;
  const sampleY = (t: number) => ((ay * t + by) * t + cy) * t;
  const slopeX = (t: number) => (3 * ax * t + 2 * bx) * t + cx;

  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;

    /* Newton–Raphson first; bisection if the slope is too flat to converge. */
    let t = x;
    for (let i = 0; i < 8; i += 1) {
      const error = sampleX(t) - x;
      if (Math.abs(error) < 1e-5) return sampleY(t);
      const slope = slopeX(t);
      if (Math.abs(slope) < 1e-6) break;
      t -= error / slope;
    }

    let low = 0;
    let high = 1;
    t = x;
    for (let i = 0; i < 24; i += 1) {
      if (sampleX(t) < x) low = t;
      else high = t;
      t = (low + high) / 2;
    }
    return sampleY(t);
  };
}

/** --ease-settle (DESIGN.md §4.4). */
const easeSettle = cubicBezier(ease.settle);

type MorphOptions = {
  /** Explicit start positions; defaults to where the particles are now. */
  from?: Float32Array;
  /** Dissolve the particles once the morph completes (headline transitions). */
  dissolveAfter?: boolean;
};

/** Particle buffers plus the morph / dissolve state machine that drives the shader. */
class ParticleField {
  readonly count: number;
  readonly geometry = new THREE.BufferGeometry();
  private readonly fromAttribute: THREE.BufferAttribute;
  private readonly toAttribute: THREE.BufferAttribute;
  private progress = 1;
  private seconds = 0;
  private dissolve = 0;
  private dissolveTarget = 0;
  private dissolveAfterMorph = false;

  constructor(count: number, random: () => number) {
    this.count = count;
    this.fromAttribute = new THREE.BufferAttribute(new Float32Array(count * 2), 2);
    this.toAttribute = new THREE.BufferAttribute(new Float32Array(count * 3), 3);

    const seeds = new Float32Array(count);
    const scales = new Float32Array(count);
    for (let i = 0; i < count; i += 1) {
      seeds[i] = random();
      scales[i] = SCALE_RANGE.min + random() * (SCALE_RANGE.max - SCALE_RANGE.min);
    }

    this.geometry.setAttribute("position", this.toAttribute);
    this.geometry.setAttribute("aFrom", this.fromAttribute);
    this.geometry.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
    this.geometry.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
  }

  /** Morph progress after --ease-settle (uMorphProgress). */
  get morphProgress(): number {
    return easeSettle(this.progress);
  }

  /** Dissolve amount after --ease-settle (uDissolve). */
  get dissolveAmount(): number {
    return easeSettle(this.dissolve);
  }

  /** True while the current morph is still running. */
  get morphing(): boolean {
    return this.progress < 1;
  }

  /** Starts a morph to `points` (packed x, y pairs) lasting `seconds`; 0 places them instantly. */
  morphTo(points: Float32Array, seconds: number, options: MorphOptions = {}) {
    const from = this.fromAttribute.array as Float32Array;
    const to = this.toAttribute.array as Float32Array;
    const t = this.morphProgress;

    for (let i = 0; i < this.count; i += 1) {
      const x = options.from?.[i * 2] ?? from[i * 2] + (to[i * 3] - from[i * 2]) * t;
      const y = options.from?.[i * 2 + 1] ?? from[i * 2 + 1] + (to[i * 3 + 1] - from[i * 2 + 1]) * t;
      from[i * 2] = x;
      from[i * 2 + 1] = y;
      to[i * 3] = points[i * 2];
      to[i * 3 + 1] = points[i * 2 + 1];
    }
    this.fromAttribute.needsUpdate = true;
    this.toAttribute.needsUpdate = true;

    this.seconds = seconds;
    this.progress = seconds > 0 ? 0 : 1;
    this.dissolveTarget = 0;
    this.dissolveAfterMorph = options.dissolveAfter === true;
  }

  /** Places the particles on `points` instantly. */
  place(points: Float32Array) {
    this.morphTo(points, 0, { from: points });
  }

  /** Jumps the running morph to its end (Skip intro). */
  finishMorph() {
    this.progress = 1;
  }

  /** Fades the particles out where they are. */
  dissolveOut() {
    this.dissolveTarget = 1;
    this.dissolveAfterMorph = false;
  }

  /** Advances by `delta` seconds; returns true while any particle is still visible. */
  step(delta: number): boolean {
    if (this.progress < 1) this.progress = Math.min(1, this.progress + delta / this.seconds);
    if (this.progress >= 1 && this.dissolveAfterMorph) {
      this.dissolveTarget = 1;
      this.dissolveAfterMorph = false;
    }

    const change = delta / duration.slow;
    if (this.dissolve < this.dissolveTarget) {
      this.dissolve = Math.min(this.dissolveTarget, this.dissolve + change);
    } else if (this.dissolve > this.dissolveTarget) {
      this.dissolve = Math.max(this.dissolveTarget, this.dissolve - change);
    }

    return this.dissolve < 1 || this.dissolveTarget < 1;
  }

  dispose() {
    this.geometry.dispose();
  }
}

/** The visible viewport, in document coordinates. */
function viewportInDocument(): Box {
  return { x: window.scrollX, y: window.scrollY, width: window.innerWidth, height: window.innerHeight };
}

/** A centered band of the area between `section`'s top and its heading, in document coordinates. */
function boxAboveHeading(section: HTMLElement | null, heading: Element | null): Box | null {
  if (section === null || heading === null) return null;
  const sectionRect = section.getBoundingClientRect();
  const space = heading.getBoundingClientRect().top - sectionRect.top;
  if (space <= 0) return null;
  return {
    x: sectionRect.left + window.scrollX,
    y: sectionRect.top + window.scrollY + space * EMBLEM_BAND.top,
    width: sectionRect.width,
    height: space * EMBLEM_BAND.height,
  };
}

type ThemeTarget = {
  primary: THREE.Color;
  secondary: THREE.Color;
  /** True until the first frame after a target exists: that frame snaps instead of easing. */
  snap: boolean;
};

type ParticlePointsProps = {
  field: ParticleField;
  detail: TierSettings["detail"];
  theme: Theme;
  running: boolean;
  drift: number;
  /** Formation positions are in document coordinates and scroll with the page. */
  scrollAnchored: boolean;
  /** Pointer field radius in CSS pixels; 0 disables the pointer field. */
  pointerRadius: number;
  pointerStrength: number;
  /** Optional whole-formation offset target (eased toward each frame). */
  offsetTargetRef?: RefObject<THREE.Vector2>;
  /** Runs after the field advances each rendered frame. */
  onFrame?: () => void;
};

/** Renders a ParticleField and keeps its shader uniforms in sync every frame. */
function ParticlePoints({
  field,
  detail,
  theme,
  running,
  drift,
  scrollAnchored,
  pointerRadius,
  pointerStrength,
  offsetTargetRef,
  onFrame,
}: ParticlePointsProps) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const themeTargetRef = useRef<ThemeTarget | null>(null);
  const pointerTargetRef = useRef<THREE.Vector2 | null>(null);
  const canvasElement = useThree((state) => state.gl.domElement);
  const invalidate = useThree((state) => state.invalidate);
  const pointerEnabled = pointerRadius > 0;

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: 1 },
      uSize: { value: POINT_SIZE },
      uViewport: { value: new THREE.Vector2(1, 1) },
      uScroll: { value: 0 },
      uMorphProgress: { value: 1 },
      uDissolve: { value: 0 },
      uDrift: { value: 0 },
      uPointer: { value: new THREE.Vector2(POINTER_IDLE, POINTER_IDLE) },
      uPointerRadius: { value: 0 },
      uPointerStrength: { value: 0 },
      uOffset: { value: new THREE.Vector2(0, 0) },
      uColorPrimary: { value: new THREE.Color() },
      uColorSecondary: { value: new THREE.Color() },
    }),
    [],
  );

  const defines = useMemo(
    () => ({ STAGE_DETAIL: detail, STAGE_POINTER: pointerEnabled ? 1 : 0 }),
    [detail, pointerEnabled],
  );

  /* Theme tokens: the theme class is already on <html> when `theme` changes. */
  useEffect(() => {
    const tokens = getComputedStyle(document.documentElement);
    themeTargetRef.current = {
      primary: new THREE.Color(tokens.getPropertyValue("--particle-primary").trim()),
      secondary: new THREE.Color(tokens.getPropertyValue("--particle-secondary").trim()),
      snap: themeTargetRef.current === null,
    };
    invalidate();
  }, [theme, invalidate]);

  /* Pointer target (window-level: the canvas itself never takes pointer events). */
  useEffect(() => {
    if (!pointerEnabled) return;

    const handlePointerMove = (event: PointerEvent) => {
      const rect = canvasElement.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      if (pointerTargetRef.current === null) {
        pointerTargetRef.current = new THREE.Vector2(x, y);
      } else {
        pointerTargetRef.current.set(x, y);
      }
      invalidate();
    };
    /* A lifted finger leaves no pointer behind. */
    const handlePointerEnd = (event: PointerEvent) => {
      if (event.pointerType === "mouse") return;
      pointerTargetRef.current?.set(POINTER_IDLE, POINTER_IDLE);
      invalidate();
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerup", handlePointerEnd, { passive: true });
    window.addEventListener("pointercancel", handlePointerEnd, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerEnd);
      window.removeEventListener("pointercancel", handlePointerEnd);
    };
  }, [pointerEnabled, canvasElement, invalidate]);

  /* Resuming from frameloop="never" needs one frame to restart the demand loop. */
  useEffect(() => {
    if (running) invalidate();
  }, [running, invalidate]);

  /* Explicit disposal on unmount / route change (DESIGN.md §5). */
  useEffect(() => {
    const material = materialRef.current;
    return () => {
      material?.dispose();
    };
  }, []);

  useFrame((state: RootState, delta: number) => {
    const material = materialRef.current;
    if (material === null) return;
    const u = material.uniforms;
    const step = Math.min(delta, MAX_FRAME_DELTA);

    const visible = field.step(step);
    onFrame?.();

    u.uTime.value += step;
    u.uPixelRatio.value = state.viewport.dpr;
    u.uViewport.value.set(state.size.width, state.size.height);
    u.uScroll.value = scrollAnchored ? window.scrollY : 0;
    u.uMorphProgress.value = field.morphProgress;
    u.uDissolve.value = field.dissolveAmount;
    u.uDrift.value = drift;
    u.uPointerRadius.value = pointerRadius;
    u.uPointerStrength.value = pointerStrength;

    const themeTarget = themeTargetRef.current;
    if (themeTarget !== null) {
      const blend = themeTarget.snap ? 1 : Math.min(1, step / duration.base);
      themeTarget.snap = false;
      u.uColorPrimary.value.lerp(themeTarget.primary, blend);
      u.uColorSecondary.value.lerp(themeTarget.secondary, blend);
    }

    const pointerTarget = pointerTargetRef.current;
    if (pointerTarget !== null) {
      u.uPointer.value.lerp(pointerTarget, Math.min(1, step / duration.base));
    }

    const offsetTarget = offsetTargetRef?.current;
    if (offsetTarget !== undefined) {
      u.uOffset.value.lerp(offsetTarget, Math.min(1, step / duration.base));
    }

    if (visible) state.invalidate();
  });

  return (
    <points geometry={field.geometry} frustumCulled={false}>
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        defines={defines}
        vertexShader={particleStageVertexShader}
        fragmentShader={particleStageFragmentShader}
        transparent
        depthWrite={false}
        depthTest={false}
        toneMapped={false}
      />
    </points>
  );
}

/** Creates the seeded PRNG and particle buffers once, and disposes the buffers on unmount. */
function useParticleField(count: number) {
  const [random] = useState(() => createRandom(FIELD_SEED));
  const [field] = useState(() => new ParticleField(count, random));

  useEffect(() => {
    return () => {
      field.dispose();
    };
  }, [field]);

  return { field, random };
}

type StageCanvasProps = {
  tier: DeviceTier;
  /** Receives whether the stage is currently allowed to render. */
  children: (running: boolean) => ReactNode;
};

/** Fixed full-viewport canvas behind the page content, paused offscreen or while the tab is hidden. */
function StageCanvas({ tier, children }: StageCanvasProps) {
  const settings = tierSettings[tier];
  const containerRef = useRef<HTMLDivElement>(null);
  const [canvasElement, setCanvasElement] = useState<HTMLCanvasElement | null>(null);
  const [contextLost, setContextLost] = useState(false);
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(() => !document.hidden);

  /* Pause while the stage is offscreen. */
  useEffect(() => {
    const container = containerRef.current;
    if (container === null) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry !== undefined) setInView(entry.isIntersecting);
    });
    observer.observe(container);
    return () => {
      observer.disconnect();
    };
  }, []);

  /* Pause while the tab is hidden. */
  useEffect(() => {
    const handleVisibility = () => {
      setPageVisible(!document.hidden);
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  /* A lost WebGL context removes the canvas; the flat page background and DOM text stay. */
  useEffect(() => {
    if (canvasElement === null) return;
    const handleContextLost = () => {
      setContextLost(true);
    };
    canvasElement.addEventListener("webglcontextlost", handleContextLost);
    return () => {
      canvasElement.removeEventListener("webglcontextlost", handleContextLost);
    };
  }, [canvasElement]);

  if (contextLost) return null;

  const running = inView && pageVisible;

  return (
    <div
      ref={containerRef}
      className={cn(
        "pointer-events-none fixed inset-0 -z-10 transition-opacity duration-[var(--dur-slow)] ease-settle",
        canvasElement === null ? "opacity-0" : "opacity-100",
      )}
    >
      <Canvas
        frameloop={running ? "demand" : "never"}
        dpr={settings.dpr}
        gl={{
          alpha: true,
          antialias: false,
          powerPreference: tier === "high" ? "high-performance" : "low-power",
        }}
        flat
        style={{ pointerEvents: "none" }}
        onCreated={(state) => {
          setCanvasElement(state.gl.domElement);
        }}
      >
        {children(running)}
      </Canvas>
    </div>
  );
}

/* ------------------------------------------------------------------
   Home: opener + scroll-story headline transitions (DESIGN.md §3.1, §5).
   ------------------------------------------------------------------ */

type HomeParticlesProps = {
  settings: TierSettings;
  theme: Theme;
  running: boolean;
  controller: HomeStageController;
  skipIntro: boolean;
  onIntroChange: (playing: boolean) => void;
};

function HomeParticles({
  settings,
  theme,
  running,
  controller,
  skipIntro,
  onIntroChange,
}: HomeParticlesProps) {
  const invalidate = useThree((state) => state.invalidate);
  const { field, random } = useParticleField(settings.particleCount);
  /* Decided once per mount: a remembered or clicked Skip never replays the opener. */
  const [playIntro] = useState(() => settings.opener && !skipIntro);
  const introPlayingRef = useRef(false);
  const ambient = !settings.opener && !settings.headlineTransitions;
  const count = settings.particleCount;

  /* Tier Low: viewport-fixed ambient drift only; headlines stay instant DOM text. */
  useEffect(() => {
    if (!ambient) return;
    field.place(scatterPoints({ x: 0, y: 0, width: window.innerWidth, height: window.innerHeight }, count, random));
    invalidate();
  }, [ambient, field, random, count, invalidate]);

  /* Headline transitions are only offered while this stage is mounted and can render them. */
  useEffect(() => {
    controller.setStageActive(settings.headlineTransitions);
    return () => {
      controller.setStageActive(false);
    };
  }, [controller, settings.headlineTransitions]);

  useEffect(() => {
    if (ambient) return;
    let cancelled = false;
    let resizeTimer: ReturnType<typeof setTimeout> | undefined;

    const endIntro = () => {
      if (!introPlayingRef.current) return;
      introPlayingRef.current = false;
      onIntroChange(false);
    };

    const sampleEmblem = () => {
      const section = controller.getEmblemElement();
      const box = boxAboveHeading(section, section?.querySelector("h1, h2") ?? null);
      return box === null ? null : sampleGlyphs(EMBLEM_CHARS, box, count, random);
    };

    /* Morph to whatever formation the scroll story currently asks for. */
    const applyFormation = (seconds: number) => {
      const formation = controller.getFormation();
      if (formation.kind === "emblem") {
        const points = sampleEmblem();
        if (points === null) field.dissolveOut();
        else field.morphTo(points, seconds);
      } else {
        const points = sampleElementText(formation.element, count, random);
        if (points === null) field.dissolveOut();
        else field.morphTo(points, seconds, { dissolveAfter: true });
      }
      invalidate();
    };

    /* Opener: scattered noise → `REV` over --dur-opener; skipped → `REV` immediately. */
    const emblem = sampleEmblem();
    if (emblem === null) {
      field.dissolveOut();
    } else if (playIntro) {
      field.place(scatterPoints(viewportInDocument(), count, random));
      field.morphTo(emblem, duration.opener);
      introPlayingRef.current = true;
      onIntroChange(true);
    } else {
      field.place(emblem);
    }
    invalidate();

    /* Headline silhouettes are drawn with the page font, so wait for it to load. */
    const unsubscribe = controller.subscribeFormation(() => {
      endIntro();
      void document.fonts.ready.then(() => {
        if (!cancelled) applyFormation(duration.slow);
      });
    });

    const handleResize = () => {
      if (resizeTimer !== undefined) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (controller.getFormation().kind === "emblem") applyFormation(duration.base);
      }, RESIZE_DEBOUNCE_MS);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelled = true;
      if (resizeTimer !== undefined) clearTimeout(resizeTimer);
      window.removeEventListener("resize", handleResize);
      unsubscribe();
      endIntro();
    };
  }, [ambient, controller, field, random, count, playIntro, onIntroChange, invalidate]);

  /* Skip intro: jump straight to the finished `REV` formation (uMorphProgress = 1). */
  useEffect(() => {
    if (!skipIntro || !introPlayingRef.current) return;
    field.finishMorph();
    invalidate();
  }, [skipIntro, field, invalidate]);

  const handleFrame = () => {
    if (introPlayingRef.current && !field.morphing) {
      introPlayingRef.current = false;
      onIntroChange(false);
    }
  };

  return (
    <ParticlePoints
      field={field}
      detail={settings.detail}
      theme={theme}
      running={running}
      drift={ambient ? DRIFT.ambient : DRIFT.formation}
      scrollAnchored={!ambient}
      pointerRadius={settings.pointer ? POINTER_FIELD.home.radius : 0}
      pointerStrength={POINTER_FIELD.home.strength}
      onFrame={handleFrame}
    />
  );
}

type ParticleStageSceneProps = {
  tier: DeviceTier;
  controller: HomeStageController;
  /** True once the visitor chose (now or on an earlier visit) to skip the opener. */
  skipIntro: boolean;
  /** Reports whether the opener morph is currently playing. */
  onIntroChange: (playing: boolean) => void;
};

export function ParticleStageScene({ tier, controller, skipIntro, onIntroChange }: ParticleStageSceneProps) {
  const { theme } = useTheme();
  const settings = tierSettings[tier];

  return (
    <StageCanvas tier={tier}>
      {(running) => (
        <HomeParticles
          settings={settings}
          theme={theme}
          running={running}
          controller={controller}
          skipIntro={skipIntro}
          onIntroChange={onIntroChange}
        />
      )}
    </StageCanvas>
  );
}

/* ------------------------------------------------------------------
   404: playful `404` formation that dodges the pointer and shifts with
   the arrow keys (DESIGN.md §3.5).
   ------------------------------------------------------------------ */

const NUDGE_KEYS: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
};

/** Arrow keys typed into a form control or editable text are not stage input. */
function isTextEntry(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || target.matches("input, textarea, select"))
  );
}

type NotFoundParticlesProps = {
  settings: TierSettings;
  theme: Theme;
  running: boolean;
  headingId: string;
};

function NotFoundParticles({ settings, theme, running, headingId }: NotFoundParticlesProps) {
  const invalidate = useThree((state) => state.invalidate);
  const { field, random } = useParticleField(settings.particleCount);
  const offsetTargetRef = useRef(new THREE.Vector2(0, 0));
  const count = settings.particleCount;

  useEffect(() => {
    let resizeTimer: ReturnType<typeof setTimeout> | undefined;

    const sampleFormation = () => {
      const heading = document.getElementById(headingId);
      const box = boxAboveHeading(heading?.parentElement ?? null, heading);
      return box === null ? null : sampleGlyphs(NOT_FOUND_CHARS, box, count, random);
    };

    /* Particles scatter in, then settle into a loose `404`. */
    const points = sampleFormation();
    if (points === null) {
      field.dissolveOut();
    } else {
      field.place(scatterPoints(viewportInDocument(), count, random));
      field.morphTo(points, duration.opener);
    }
    invalidate();

    const handleResize = () => {
      if (resizeTimer !== undefined) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        const next = sampleFormation();
        if (next === null) field.dissolveOut();
        else field.morphTo(next, duration.base);
        invalidate();
      }, RESIZE_DEBOUNCE_MS);
    };

    /* Arrow keys nudge the formation; page scrolling and focus are left untouched. */
    const handleKeyDown = (event: KeyboardEvent) => {
      const direction = NUDGE_KEYS[event.key];
      if (direction === undefined || event.altKey || event.ctrlKey || event.metaKey) return;
      if (isTextEntry(event.target)) return;
      const target = offsetTargetRef.current;
      target.set(
        THREE.MathUtils.clamp(target.x + direction[0] * NUDGE.step, -NUDGE.max, NUDGE.max),
        THREE.MathUtils.clamp(target.y + direction[1] * NUDGE.step, -NUDGE.max, NUDGE.max),
      );
      invalidate();
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      if (resizeTimer !== undefined) clearTimeout(resizeTimer);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [field, random, count, headingId, invalidate]);

  return (
    <ParticlePoints
      field={field}
      detail={settings.detail}
      theme={theme}
      running={running}
      drift={DRIFT.loose}
      scrollAnchored
      pointerRadius={POINTER_FIELD.notFound.radius}
      pointerStrength={POINTER_FIELD.notFound.strength}
      offsetTargetRef={offsetTargetRef}
    />
  );
}

type NotFoundParticleSceneProps = {
  tier: DeviceTier;
  /** id of the 404 heading; the `404` formation sits in the space above it. */
  headingId: string;
};

export function NotFoundParticleScene({ tier, headingId }: NotFoundParticleSceneProps) {
  const { theme } = useTheme();
  const settings = tierSettings[tier];

  return (
    <StageCanvas tier={tier}>
      {(running) => (
        <NotFoundParticles settings={settings} theme={theme} running={running} headingId={headingId} />
      )}
    </StageCanvas>
  );
}
