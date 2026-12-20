"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree, type RootState } from "@react-three/fiber";
import * as THREE from "three";

import { useTheme, type Theme } from "@/components/theme/theme-provider";
import { duration } from "@/lib/motion-tokens";
import { cn } from "@/lib/utils";
import { tierSettings, type DeviceTier, type TierSettings } from "@/webgl/device-tier";
import { lightMotesFragmentShader } from "@/webgl/shaders/light-motes.frag";
import { lightMotesVertexShader } from "@/webgl/shaders/light-motes.vert";

/*
 * Labyrinth Light-Motes (DESIGN.md §6): a THREE.Points field shaped like a
 * labyrinthine crest, drawn with a custom ShaderMaterial.
 * - Scroll: reads the `--story-progress` CSS variable that StoryScroll (GSAP)
 *   writes on an ancestor, once per frame, with no React re-renders.
 * - Theme: motes ease toward the current --accent-clay / --accent-ember tokens
 *   over --dur-base whenever the theme toggles.
 * - Lifecycle: rendering stops while the canvas is offscreen or the tab is
 *   hidden; geometry and material are disposed on unmount (R3F also disposes
 *   the renderer and releases its WebGL context).
 * Client-only: loaded through next/dynamic with ssr: false (light-motes-canvas.tsx).
 */

/** World-space extents of the mote field. */
const FIELD = { halfWidth: 7, nearZ: 1.5, farZ: -6, baseY: -1.1, jitterY: 0.15 } as const;
/** Fixed PRNG seed so the field layout is identical on every visit. */
const FIELD_SEED = 0x52455631;
/** Per-mote size multiplier range. */
const SCALE_RANGE = { min: 0.6, max: 1.6 } as const;
/** uSize = canvas height (CSS px) × this, so motes keep their size relative to the viewport. */
const POINT_SIZE_PER_CANVAS_PX = 0.03;
/** Longest frame step (seconds) fed to the animation, so resuming after a pause never jumps. */
const MAX_FRAME_DELTA = 0.1;
/** Pointer position used before the first pointer move: far outside the viewport (no ripple). */
const POINTER_IDLE = 10;
const CAMERA_POSITION: [number, number, number] = [0, 2.2, 6.5];
const CAMERA_FOV = 50;
const CAMERA_TARGET = new THREE.Vector3(0, -0.6, -1.5);

/** Mulberry32: tiny deterministic PRNG returning values in [0, 1). */
function createRandom(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Height of the labyrinth crest: a central ridge carved by winding maze-like grooves. */
function crestHeight(x: number, z: number): number {
  const crest = Math.exp(-((x * 0.22) ** 2)) * 1.1;
  const grooves =
    Math.abs(Math.sin(x * 1.1 + Math.sin(z * 0.8) * 1.6)) *
    Math.abs(Math.cos(z * 1.3 + Math.cos(x * 0.5)));
  return crest * (0.45 + 0.55 * grooves);
}

type MoteField = {
  positions: Float32Array;
  seeds: Float32Array;
  scales: Float32Array;
};

function buildField(count: number): MoteField {
  const random = createRandom(FIELD_SEED);
  const positions = new Float32Array(count * 3);
  const seeds = new Float32Array(count);
  const scales = new Float32Array(count);

  for (let i = 0; i < count; i += 1) {
    const x = (random() * 2 - 1) * FIELD.halfWidth;
    const z = FIELD.farZ + random() * (FIELD.nearZ - FIELD.farZ);
    const y = FIELD.baseY + crestHeight(x, z) + (random() - 0.5) * FIELD.jitterY;
    positions.set([x, y, z], i * 3);
    seeds[i] = random();
    scales[i] = SCALE_RANGE.min + random() * (SCALE_RANGE.max - SCALE_RANGE.min);
  }

  return { positions, seeds, scales };
}

type ThemeTarget = {
  primary: THREE.Color;
  accent: THREE.Color;
  themeMix: number;
  /** True until the first frame after a target exists: that frame snaps instead of easing. */
  snap: boolean;
};

type LightMotesProps = {
  settings: TierSettings;
  theme: Theme;
};

function LightMotes({ settings, theme }: LightMotesProps) {
  const geometryRef = useRef<THREE.BufferGeometry>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const progressStylesRef = useRef<CSSStyleDeclaration | null>(null);
  const themeTargetRef = useRef<ThemeTarget | null>(null);
  const pointerTargetRef = useRef<THREE.Vector2 | null>(null);
  const pointerSnapRef = useRef(true);
  const canvasElement = useThree((state) => state.gl.domElement);

  const field = useMemo(() => buildField(settings.particleCount), [settings.particleCount]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: 1 },
      uSize: { value: 0 },
      uScrollProgress: { value: 0 },
      uPointer: { value: new THREE.Vector2(POINTER_IDLE, POINTER_IDLE) },
      uColorPrimary: { value: new THREE.Color() },
      uColorAccent: { value: new THREE.Color() },
      uThemeMix: { value: 1 },
    }),
    [],
  );

  const defines = useMemo(
    () => ({ MOTES_DETAIL: settings.detail, MOTES_POINTER: settings.pointer ? 1 : 0 }),
    [settings.detail, settings.pointer],
  );

  /* Theme tokens: the theme class is already on <html> when `theme` changes. */
  useEffect(() => {
    const tokens = getComputedStyle(document.documentElement);
    const previous = themeTargetRef.current;
    themeTargetRef.current = {
      primary: new THREE.Color(tokens.getPropertyValue("--accent-clay").trim()),
      accent: new THREE.Color(tokens.getPropertyValue("--accent-ember").trim()),
      themeMix: theme === "dark" ? 1 : 0,
      snap: previous === null,
    };
  }, [theme]);

  /* Pointer ripple target (window-level: the canvas itself never takes pointer events). */
  useEffect(() => {
    if (!settings.pointer) return;

    const handlePointerMove = (event: PointerEvent) => {
      const rect = canvasElement.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
      if (pointerTargetRef.current === null) {
        pointerTargetRef.current = new THREE.Vector2(x, y);
      } else {
        pointerTargetRef.current.set(x, y);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, [settings.pointer, canvasElement]);

  /* Explicit disposal on unmount / route change (DESIGN.md §6). */
  useEffect(() => {
    const geometry = geometryRef.current;
    const material = materialRef.current;
    return () => {
      geometry?.dispose();
      material?.dispose();
    };
  }, []);

  useFrame((state: RootState, delta: number) => {
    const material = materialRef.current;
    if (material === null) return;
    const u = material.uniforms;
    const step = Math.min(delta, MAX_FRAME_DELTA);

    u.uTime.value += step;
    u.uPixelRatio.value = state.viewport.dpr;
    u.uSize.value = state.size.height * POINT_SIZE_PER_CANVAS_PX;

    if (progressStylesRef.current === null) {
      progressStylesRef.current = getComputedStyle(state.gl.domElement);
    }
    const progress = Number.parseFloat(
      progressStylesRef.current.getPropertyValue("--story-progress"),
    );
    u.uScrollProgress.value = Number.isFinite(progress) ? progress : 0;

    const themeTarget = themeTargetRef.current;
    if (themeTarget !== null) {
      const blend = themeTarget.snap ? 1 : Math.min(1, step / duration.base);
      themeTarget.snap = false;
      u.uColorPrimary.value.lerp(themeTarget.primary, blend);
      u.uColorAccent.value.lerp(themeTarget.accent, blend);
      u.uThemeMix.value += (themeTarget.themeMix - u.uThemeMix.value) * blend;
    }

    const pointerTarget = pointerTargetRef.current;
    if (pointerTarget !== null) {
      const blend = pointerSnapRef.current ? 1 : Math.min(1, step / duration.slow);
      pointerSnapRef.current = false;
      u.uPointer.value.lerp(pointerTarget, blend);
    }
  });

  return (
    <points frustumCulled={false}>
      <bufferGeometry ref={geometryRef}>
        <bufferAttribute attach="attributes-position" args={[field.positions, 3]} />
        <bufferAttribute attach="attributes-aSeed" args={[field.seeds, 1]} />
        <bufferAttribute attach="attributes-aScale" args={[field.scales, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        defines={defines}
        vertexShader={lightMotesVertexShader}
        fragmentShader={lightMotesFragmentShader}
        transparent
        depthWrite={false}
        toneMapped={false}
      />
    </points>
  );
}

type LightMotesSceneProps = {
  tier: DeviceTier;
};

export function LightMotesScene({ tier }: LightMotesSceneProps) {
  const settings = tierSettings[tier];
  const { theme } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);
  const [canvasElement, setCanvasElement] = useState<HTMLCanvasElement | null>(null);
  const [contextLost, setContextLost] = useState(false);
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(() => !document.hidden);

  /* Pause while the opener is scrolled offscreen. */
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

  /* A lost WebGL context removes the canvas; the CSS atmospheric backdrop stays. */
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

  return (
    <div
      ref={containerRef}
      className={cn(
        "h-full w-full transition-opacity duration-[var(--dur-slow)] ease-editorial",
        canvasElement === null ? "opacity-0" : "opacity-100",
      )}
    >
      <Canvas
        frameloop={inView && pageVisible ? "always" : "never"}
        dpr={settings.dpr}
        gl={{
          alpha: true,
          antialias: false,
          powerPreference: tier === "high" ? "high-performance" : "low-power",
        }}
        camera={{ position: CAMERA_POSITION, fov: CAMERA_FOV }}
        flat
        style={{ pointerEvents: "none" }}
        onCreated={(state) => {
          state.camera.lookAt(CAMERA_TARGET);
          setCanvasElement(state.gl.domElement);
        }}
      >
        <LightMotes settings={settings} theme={theme} />
      </Canvas>
    </div>
  );
}
