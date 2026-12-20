"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView, type Variants } from "motion/react";

import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { duration, ease } from "@/lib/motion-tokens";

const variants: Variants = {
  /* Hiding is instant: it only happens to blocks that are still offscreen. */
  hidden: { opacity: 0, y: "1.5rem", transition: { duration: 0 } },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.slow, ease: ease.editorial },
  },
};

type RevealProps = {
  children: ReactNode;
  className?: string;
};

/*
 * Motion-based editorial entrance (DESIGN.md §7).
 * `initial={false}` keeps server HTML fully visible (no-JS & SEO safe);
 * after hydration, blocks not yet in view are hidden and fade up on entry.
 * Under prefers-reduced-motion the content simply stays visible.
 * Never wrap an element that GSAP also animates.
 */
export function Reveal({ children, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={variants}
      initial={false}
      animate={reducedMotion || inView ? "visible" : "hidden"}
    >
      {children}
    </motion.div>
  );
}
