import type { Dpr } from "@react-three/fiber";

/*
 * Device performance tiers for the Labyrinth Light-Motes scene (DESIGN.md §6).
 * Browser-only: call from client effects / client-only modules, never during SSR.
 */

export type DeviceTier = "high" | "medium" | "low";

export type TierSettings = {
  /** Number of light-motes (THREE.Points vertices). */
  particleCount: number;
  /** Device pixel ratio clamp passed to the R3F <Canvas dpr>. */
  dpr: Dpr;
  /**
   * Shader detail level, compiled in as the MOTES_DETAIL define:
   * 2 = full curl-noise displacement, 1 = simplified noise, 0 = static gentle drift.
   */
  detail: 0 | 1 | 2;
  /** Pointer ripple & lantern-warmth shift (compiled in as MOTES_POINTER). */
  pointer: boolean;
};

export const tierSettings: Record<DeviceTier, TierSettings> = {
  high: { particleCount: 3200, dpr: [1, 2], detail: 2, pointer: true },
  medium: { particleCount: 1600, dpr: [1, 1.5], detail: 1, pointer: true },
  low: { particleCount: 650, dpr: 1, detail: 0, pointer: false },
};

/** DESIGN.md §6 breakpoints and core counts. */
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
