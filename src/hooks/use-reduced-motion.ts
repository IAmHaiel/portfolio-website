"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(listener: () => void) {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}

function getSnapshot(): boolean {
  return window.matchMedia(QUERY).matches;
}

/*
 * The server cannot know the visitor's preference, so it assumes reduced
 * motion: server HTML always renders content fully visible and still.
 */
function getServerSnapshot(): boolean {
  return true;
}

/** `true` when the visitor asks for reduced motion (DESIGN.md §8). */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
