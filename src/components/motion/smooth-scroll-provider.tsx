"use client";

import { useEffect, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

import { useReducedMotion } from "@/hooks/use-reduced-motion";

const FOCUSABLE = "a[href], button, input, select, textarea, [tabindex]";

/*
 * Same-page `#` links glide via Lenis instead of jumping. Lenis's own
 * `anchors` option is not used: it does not cancel the browser's native jump,
 * which makes the page jump, snap back, then glide. Here the native jump is
 * cancelled, and its side effects (URL hash + history entry, focus / Tab
 * starting point) are reproduced so keyboard and screen-reader use is unchanged.
 */
function glideToAnchors(lenis: Lenis) {
  return (event: MouseEvent) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    if (!(event.target instanceof Element)) return;

    const link = event.target.closest("a[href]");
    if (!(link instanceof HTMLAnchorElement) || link.hash === "") return;
    if (link.origin !== window.location.origin || link.pathname !== window.location.pathname) {
      return;
    }

    const target = document.getElementById(decodeURIComponent(link.hash.slice(1)));
    if (target === null) return;

    event.preventDefault();
    if (window.location.hash !== link.hash) {
      window.history.pushState(window.history.state, "", link.hash);
    }

    /* Like a native jump: the target becomes the focus / Tab starting point. */
    if (!target.matches(FOCUSABLE)) {
      target.setAttribute("tabindex", "-1");
      target.addEventListener("blur", () => target.removeAttribute("tabindex"), { once: true });
    }
    target.focus({ preventScroll: true });

    /* Lenis honors scroll-margin / scroll-padding, landing where the native jump would. */
    lenis.scrollTo(target);
  };
}

/*
 * Lenis smooth scroll driven by the GSAP ticker so ScrollTrigger timelines
 * read the same scroll position every frame (DESIGN.md §7).
 * Completely disabled under prefers-reduced-motion (DESIGN.md §8);
 * `#` links then fall back to the browser's native instant jump.
 */
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({ autoRaf: false });
    const removeScrollListener = lenis.on("scroll", ScrollTrigger.update);

    /* GSAP ticker time is in seconds; Lenis expects milliseconds. */
    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const handleAnchorClick = glideToAnchors(lenis);
    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      gsap.ticker.remove(tick);
      removeScrollListener();
      lenis.destroy();
    };
  }, [reducedMotion]);

  return <>{children}</>;
}
