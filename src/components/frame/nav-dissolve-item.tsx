"use client";

import type { ReactNode } from "react";
import { motion, type Variants } from "motion/react";

import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { duration, ease } from "@/lib/motion-tokens";

/** Delay between consecutive sub-items: a quarter of --dur-fast (40ms). */
const STAGGER = duration.fast / 4;

/** Blur the text resolves from, and the crisp value it settles on. */
const DISSOLVE_BLUR = "blur(4px)";
const SETTLED_BLUR = "blur(0px)";

/** Peak opacity of a dust speck mid-flight. */
const DUST_PEAK_OPACITY = 0.6;

/*
 * Dust specks per item: where each sits along the text (`left`) and the
 * offset in px it drifts in from. Fixed values, so server and client agree.
 */
const DUST = [
  { left: "8%", x: -10, y: -7 },
  { left: "26%", x: 6, y: 8 },
  { left: "44%", x: -6, y: -9 },
  { left: "62%", x: 9, y: 6 },
  { left: "80%", x: -8, y: 7 },
  { left: "94%", x: 11, y: -6 },
] as const;

const textVariants: Variants = {
  hidden: { opacity: 0, filter: DISSOLVE_BLUR },
  /* `filter: none` once settled, so the text is crisp, unfiltered DOM text. */
  settled: { opacity: 1, filter: SETTLED_BLUR, transitionEnd: { filter: "none" } },
};

type NavDissolveItemProps = {
  children: ReactNode;
  /** `true` while the Work group is expanded; flipping it plays the entrance. */
  active: boolean;
  /** Position in the expanded list, used to stagger the entrance. */
  index: number;
};

/*
 * DESIGN.md §5 (Work sub-item dissolve): when Work expands, a few dust specks
 * drift together and fade while the text resolves from blur into crisp,
 * selectable DOM text. Motion-only UI transition (no GSAP). `initial={false}`
 * means items already expanded on first load appear settled without playing.
 * Under prefers-reduced-motion there is no dust and the change is instant.
 */
export function NavDissolveItem({ children, active, index }: NavDissolveItemProps) {
  const reducedMotion = useReducedMotion();
  const state = active ? "settled" : "hidden";
  const transition = reducedMotion
    ? { duration: 0 }
    : { duration: duration.slow, ease: ease.settle, delay: index * STAGGER };

  return (
    <span className="relative inline-flex">
      {reducedMotion
        ? null
        : DUST.map((speck) => (
            <motion.span
              key={speck.left}
              aria-hidden="true"
              initial={false}
              animate={state}
              variants={{
                hidden: { opacity: 0, x: speck.x, y: speck.y },
                settled: { opacity: [0, DUST_PEAK_OPACITY, 0], x: 0, y: 0 },
              }}
              transition={transition}
              style={{ left: speck.left }}
              className="pointer-events-none absolute top-1/2 size-0.5 rounded-pill bg-current text-text-muted"
            />
          ))}
      <motion.span
        initial={false}
        animate={state}
        variants={textVariants}
        transition={transition}
        className="inline-flex"
      >
        {children}
      </motion.span>
    </span>
  );
}
