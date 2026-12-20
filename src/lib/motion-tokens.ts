/*
 * DESIGN.md §4.4 motion tokens as JS values for Motion and GSAP.
 * Must stay in sync with the CSS tokens in src/app/globals.css.
 */

type CubicBezier = [number, number, number, number];

/** Cubic-bézier control points (Motion accepts these arrays as `ease`). */
export const ease = {
  /** --ease-editorial: primary entrances & reveals */
  editorial: [0.22, 1, 0.36, 1] as CubicBezier,
  /** --ease-subtle: hover, theme, color shifts */
  subtle: [0.4, 0, 0.2, 1] as CubicBezier,
  /** --ease-snappy: menus, filter transitions, buttons */
  snappy: [0.16, 1, 0.3, 1] as CubicBezier,
} as const;

/** Durations in seconds (Motion and GSAP both take seconds). */
export const duration = {
  /** --dur-fast: 180ms */
  fast: 0.18,
  /** --dur-base: 380ms */
  base: 0.38,
  /** --dur-slow: 720ms */
  slow: 0.72,
  /** --dur-cinematic: 1100ms */
  cinematic: 1.1,
} as const;
