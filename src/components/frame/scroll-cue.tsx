"use client";

import { useSyncExternalStore } from "react";
import { motion } from "motion/react";

import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { duration, ease } from "@/lib/motion-tokens";

/** How far (px) the arrow bobs downward at the peak of its loop. */
const BOB_DISTANCE = 4;

/*
 * Listens to everything that can change scrollability or scroll position:
 * scrolling (Lenis drives native window scroll), viewport resizes, and the
 * document growing or shrinking (route changes, media loading in).
 */
function subscribe(listener: () => void) {
  const resizeObserver = new ResizeObserver(listener);
  resizeObserver.observe(document.body);
  window.addEventListener("scroll", listener, { passive: true });
  window.addEventListener("resize", listener);

  return () => {
    resizeObserver.disconnect();
    window.removeEventListener("scroll", listener);
    window.removeEventListener("resize", listener);
  };
}

/*
 * `true` when the page can scroll and the visitor has not yet scrolled past
 * the opener (DESIGN.md §3.1: the first `100dvh` viewport).
 */
function getSnapshot(): boolean {
  const viewportHeight = window.innerHeight;
  const scrollable = document.documentElement.scrollHeight > viewportHeight;
  return scrollable && window.scrollY < viewportHeight;
}

/* The server cannot measure the page, so the cue starts hidden. */
function getServerSnapshot(): boolean {
  return false;
}

/*
 * DESIGN.md §2.1 bottom-center scroll cue: a thin hand-drawn-style down arrow.
 * Shown only on scrollable views and hidden once scrolled past the opener. The
 * gentle vertical loop and the show/hide fade are Motion UI transitions (no
 * GSAP). Under prefers-reduced-motion the arrow stays still and visibility
 * changes are instant. Purely decorative, so it is hidden from assistive tech.
 */
export function ScrollCue() {
  const reducedMotion = useReducedMotion();
  const visible = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <motion.div
      aria-hidden="true"
      initial={false}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={reducedMotion ? { duration: 0 } : { duration: duration.base, ease: ease.ui }}
    >
      <motion.svg
        focusable="false"
        width="16"
        height="32"
        viewBox="0 0 16 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-text-muted"
        animate={{ y: reducedMotion || !visible ? 0 : [0, BOB_DISTANCE, 0] }}
        transition={
          reducedMotion || !visible
            ? { duration: 0 }
            : { duration: duration.opener, ease: ease.ui, repeat: Infinity }
        }
      >
        <path d="M8.2 2.5C7.6 9 8.7 15.5 7.9 22.5C7.8 24.6 7.9 26.8 8 29" />
        <path d="M3.2 23.6C5 25.4 6.6 27.2 8 29.2C9.3 27.1 11 25.2 12.9 23.3" />
      </motion.svg>
    </motion.div>
  );
}
