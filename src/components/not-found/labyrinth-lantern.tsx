"use client";

import { useEffect, useRef } from "react";

import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { duration } from "@/lib/motion-tokens";

/*
 * "Lost in the Labyrinth" lantern (DESIGN.md §3.7). Decorative only (aria-hidden).
 * A soft glow follows the pointer, jumps to whatever gets keyboard focus inside
 * the 404 section (Tab), and steps one grid cell per arrow key; where it shines
 * it reveals a stronger labyrinth grid with faint coordinates.
 * The position lives in CSS variables on this layer, so moving it never re-renders React.
 * Server HTML, no-JS, and prefers-reduced-motion all show the static glow at its
 * default spot. Arrow keys never call preventDefault, so page scrolling is untouched.
 */

/** Grid cell size in px; matches the 48px background grid below. */
const GRID_CELL_PX = 48;
/** Coordinate label grid: one label every 4 cells (192px). */
const LABEL_COLUMNS = 12;
const LABEL_ROWS = 8;
/** Default lantern spot as a fraction of the layer (matches the CSS fallbacks 50% / 45%). */
const DEFAULT_SPOT = { x: 0.5, y: 0.45 } as const;
/** Longest frame step (seconds), so a backgrounded tab never makes the lantern jump. */
const MAX_FRAME_DELTA = 0.1;
/** Remaining distance (px) under which the glide stops. */
const SETTLE_DISTANCE_PX = 0.5;

const ARROW_STEPS: Record<string, readonly [number, number]> = {
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
};

const coordinates = Array.from({ length: LABEL_COLUMNS * LABEL_ROWS }, (_, index) => {
  const column = String(index % LABEL_COLUMNS).padStart(2, "0");
  const row = String(Math.floor(index / LABEL_COLUMNS)).padStart(2, "0");
  return `${column}·${row}`;
});

function isEditable(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
  );
}

type Point = { x: number; y: number };

export function LabyrinthLantern() {
  const layerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const layer = layerRef.current;
    const section = layer?.parentElement ?? null;
    if (layer === null || section === null || reducedMotion) return;

    const initialRect = layer.getBoundingClientRect();
    const current: Point = {
      x: initialRect.width * DEFAULT_SPOT.x,
      y: initialRect.height * DEFAULT_SPOT.y,
    };
    const target: Point = { ...current };
    let frame = 0;
    let lastTime = 0;

    const apply = () => {
      layer.style.setProperty("--lantern-x", `${current.x}px`);
      layer.style.setProperty("--lantern-y", `${current.y}px`);
    };

    const tick = (now: number) => {
      const step = Math.min((now - lastTime) / 1000, MAX_FRAME_DELTA);
      lastTime = now;
      const blend = Math.min(1, step / duration.base);
      current.x += (target.x - current.x) * blend;
      current.y += (target.y - current.y) * blend;

      if (Math.hypot(target.x - current.x, target.y - current.y) < SETTLE_DISTANCE_PX) {
        current.x = target.x;
        current.y = target.y;
        apply();
        frame = 0;
        return;
      }
      apply();
      frame = requestAnimationFrame(tick);
    };

    const moveTo = (x: number, y: number) => {
      const rect = layer.getBoundingClientRect();
      target.x = Math.min(Math.max(x, 0), rect.width);
      target.y = Math.min(Math.max(y, 0), rect.height);
      if (frame === 0) {
        lastTime = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = layer.getBoundingClientRect();
      moveTo(event.clientX - rect.left, event.clientY - rect.top);
    };

    const handleFocusIn = (event: FocusEvent) => {
      if (!(event.target instanceof Element) || !section.contains(event.target)) return;
      const layerRect = layer.getBoundingClientRect();
      const targetRect = event.target.getBoundingClientRect();
      moveTo(
        targetRect.left + targetRect.width / 2 - layerRect.left,
        targetRect.top + targetRect.height / 2 - layerRect.top,
      );
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      const direction = ARROW_STEPS[event.key];
      if (direction === undefined || event.altKey || event.ctrlKey || event.metaKey) return;
      if (isEditable(event.target)) return;
      moveTo(target.x + direction[0] * GRID_CELL_PX, target.y + direction[1] * GRID_CELL_PX);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("focusin", handleFocusIn);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("focusin", handleFocusIn);
      document.removeEventListener("keydown", handleKeyDown);
      layer.style.removeProperty("--lantern-x");
      layer.style.removeProperty("--lantern-y");
    };
  }, [reducedMotion]);

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden select-none [--lantern-radius:clamp(10rem,24vw,20rem)]"
    >
      {/* Faint labyrinth grid, always visible */}
      <div className="absolute inset-0 bg-[linear-gradient(var(--border-subtle)_1px,transparent_1px),linear-gradient(90deg,var(--border-subtle)_1px,transparent_1px)] bg-[length:48px_48px]" />
      {/* Lantern glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_var(--lantern-radius)_at_var(--lantern-x,50%)_var(--lantern-y,45%),color-mix(in_oklch,var(--accent-ember)_24%,transparent),transparent)]" />
      {/* Revealed only inside the lantern: stronger grid + coordinates */}
      <div className="absolute inset-0 [mask-image:radial-gradient(circle_var(--lantern-radius)_at_var(--lantern-x,50%)_var(--lantern-y,45%),black,transparent)]">
        <div className="absolute inset-0 bg-[linear-gradient(var(--border-strong)_1px,transparent_1px),linear-gradient(90deg,var(--border-strong)_1px,transparent_1px)] bg-[length:48px_48px]" />
        <div className="absolute top-0 left-0 grid grid-cols-[repeat(12,192px)] auto-rows-[192px]">
          {coordinates.map((label) => (
            <span key={label} className="p-1.5 font-mono text-mono-sm text-text-muted">
              {label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
