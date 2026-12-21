import type { Dpr } from "@react-three/fiber";

/*
 * Device performance tiers for the particle stage (DESIGN.md §5.1).
 * Browser-only: call from client effects / client-only modules, never during SSR.
 */

export type DeviceTier = "high" | "medium" | "low";

export type TierSettings = {
  /** Number of particles (THREE.Points vertices). */
  particleCount: number;
  /** Device pixel ratio clamp passed to the R3F <Canvas dpr>. */
  dpr: Dpr;
  /**
   * Noise octaves, compiled in as the STAGE_DETAIL define:
   * 2 = two octaves of idle motion, 1 = one octave, 0 = one slow ambient octave.
   */
  detail: 0 | 1 | 2;
  /** Subtle pointer field on the Home stage (compiled in as STAGE_POINTER). */
  pointer: boolean;
  /** Opener morph from scattered noise into the `REV` formation. */
  opener: boolean;
  /** Section headlines form from particles before the DOM text fades in. */
  headlineTransitions: boolean;
};

export const tierSettings: Record<DeviceTier, TierSettings> = {
  high: {
    particleCount: 4500,
    dpr: [1, 2],
    detail: 2,
    pointer: true,
    opener: true,
    headlineTransitions: true,
  },
  medium: {
    particleCount: 2000,
    dpr: [1, 1.5],
    detail: 1,
    pointer: false,
    opener: true,
    headlineTransitions: true,
  },
  low: {
    particleCount: 750,
    dpr: 1,
    detail: 0,
    pointer: false,
    opener: false,
    headlineTransitions: false,
  },
};

/** DESIGN.md §5.1 breakpoints and core counts. */
const TABLET_MIN_WIDTH = 768;
const DESKTOP_MIN_WIDTH = 1024;
const HIGH_TIER_MIN_CORES = 6;
/** Below this many logical cores a device counts as "low-core" (Tier Low). */
const LOW_CORE_MAX_EXCLUSIVE = 4;

type NavigatorWithConnection = Navigator & {
  connection?: { saveData?: boolean };
};

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
    if (context === null) return false;
    /* Release the probe context right away so it does not count against the browser's limit. */
    context.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

function classify(): DeviceTier | null {
  if (!supportsWebGL()) return null;

  const width = window.innerWidth;
  const cores = navigator.hardwareConcurrency;
  const saveData = (navigator as NavigatorWithConnection).connection?.saveData === true;

  if (width < TABLET_MIN_WIDTH || saveData || cores < LOW_CORE_MAX_EXCLUSIVE) return "low";
  if (width >= DESKTOP_MIN_WIDTH && cores >= HIGH_TIER_MIN_CORES) return "high";
  return "medium";
}

let cachedTier: DeviceTier | null | undefined;

/**
 * The visitor's device tier, or `null` when WebGL is unavailable.
 * Measured once per page load and cached, so the WebGL probe runs only once.
 */
export function getDeviceTier(): DeviceTier | null {
  if (cachedTier === undefined) cachedTier = classify();
  return cachedTier;
}
