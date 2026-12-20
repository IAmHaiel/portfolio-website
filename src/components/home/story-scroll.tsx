"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/*
 * GSAP ScrollTrigger timelines for Home Act I → Act II (DESIGN.md §3.1, §7).
 * Targets are marked in the server-rendered children with `data-story`:
 *   - "hero"          Act I section (trigger)
 *   - "hero-content"  Act I copy that disperses as the visitor scrolls away
 *   - "philosophy"    Act II section (trigger)
 *   - "quote"         Act II pull-quote revealed on scroll
 * Dispersion progress (0 → 1) is written to the `--story-progress` CSS
 * variable on this wrapper, so the backdrop (and later the WebGL scene)
 * reads it without React re-renders.
 * GSAP only: none of these targets may be animated by Motion.
 * Skipped entirely under prefers-reduced-motion (DESIGN.md §8).
 */
export function StoryScroll({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (root === null) return;

    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        gsap.to("[data-story='hero-content']", {
          opacity: 0,
          yPercent: -12,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-story='hero']",
            start: "top top",
            end: "bottom top",
            scrub: true,
            onUpdate: (self) => {
              root.style.setProperty("--story-progress", self.progress.toFixed(3));
            },
          },
        });

        gsap.fromTo(
          "[data-story='quote']",
          { opacity: 0, yPercent: 20 },
          {
            opacity: 1,
            yPercent: 0,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-story='philosophy']",
              start: "top bottom",
              end: "center center",
              scrub: true,
            },
          },
        );

        return () => {
          root.style.removeProperty("--story-progress");
        };
      },
      root,
    );

    return () => {
      mm.revert();
    };
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
