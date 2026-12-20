/*
 * DESIGN.md §4.4 motion tokens as JS values for Motion and GSAP.
 * Must stay in sync with the CSS tokens in src/app/globals.css.
 */

type CubicBezier = [number, number, number, number];

/** Cubic-bézier control points (Motion accepts these arrays as `ease`). */
export const ease = {
  /** --ease-settle: particle resolve, text entrances, Work expansion */
  settle: [0.22, 1, 0.36, 1] as CubicBezier,
  /** --ease-ui: hover pill, theme toggle, color fades */
  ui: [0.4, 0, 0.2, 1] as CubicBezier,
} as const;

/** Durations in seconds (Motion and GSAP both take seconds). */
export const duration = {
  /** --dur-fast: 160ms */
  fast: 0.16,
  /** --dur-base: 320ms */
  base: 0.32,
  /** --dur-slow: 680ms */
  slow: 0.68,
  /** --dur-opener: 1600ms */
  opener: 1.6,
} as const;
