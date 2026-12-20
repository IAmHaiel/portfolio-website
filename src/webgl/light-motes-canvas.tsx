"use client";

import { Component, useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import dynamic from "next/dynamic";

import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";
import { getDeviceTier, type DeviceTier } from "@/webgl/device-tier";

/*
 * Client-only entry for the Labyrinth Light-Motes opener (DESIGN.md §6, §8).
 * Renders nothing on the server, under prefers-reduced-motion, or when WebGL
 * is unavailable: the page's CSS atmospheric backdrop is the fallback and
 * the loading state, so three.js never blocks first paint.
 */

const LightMotesScene = dynamic(
  () => import("@/webgl/scenes/light-motes-scene").then((module) => module.LightMotesScene),
  { ssr: false, loading: () => null },
);

type BoundaryProps = { children: ReactNode };
type BoundaryState = { failed: boolean };

/** Catches WebGL / chunk-load failures and falls back to the CSS backdrop. */
class WebGLErrorBoundary extends Component<BoundaryProps, BoundaryState> {
  state: BoundaryState = { failed: false };

  static getDerivedStateFromError(): BoundaryState {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/* The device tier never changes during a visit, so there is nothing to subscribe to. */
function subscribeToTier() {
  return () => {};
}

function getServerTier(): DeviceTier | null {
  return null;
}

/** First-interaction signals that start the Tier Low scene (DESIGN.md §6). */
const INTERACTION_EVENTS = ["pointerdown", "touchstart", "keydown", "wheel", "scroll"] as const;

/*
 * Decides when the scene may mount, so three.js parsing and shader
 * compilation never compete with hydration (Lighthouse mobile TBT).
 * The CSS backdrop covers the wait in every case.
 * - High / Medium: after the window has loaded and the main thread is idle.
 * - Low (phones, save-data, low-core): only after the visitor's first scroll,
 *   tap, or key press (user approved, DESIGN.md §6), then on idle.
 * Browsers without requestIdleCallback fall back to the next macrotask.
 */
function useSceneMountGate(tier: DeviceTier | null): boolean {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    /* Unknown during hydration (server snapshot) or no WebGL: never mount. */
    if (tier === null) return;
    const waitForInteraction = tier === "low";
    let idleHandle: number | undefined;
    let timeoutHandle: ReturnType<typeof setTimeout> | undefined;

    const markReady = () => setReady(true);
    const scheduleIdle = () => {
      if (typeof window.requestIdleCallback === "function") {
        idleHandle = window.requestIdleCallback(markReady);
      } else {
        timeoutHandle = setTimeout(markReady);
      }
    };

    const stopListening = () => {
      for (const type of INTERACTION_EVENTS) window.removeEventListener(type, onInteraction);
    };
    function onInteraction() {
      stopListening();
      scheduleIdle();
    }

    if (waitForInteraction) {
      /* A page restored mid-scroll (Back button) has already been interacted with. */
      if (window.scrollY > 0) {
        scheduleIdle();
      } else {
        for (const type of INTERACTION_EVENTS) {
          window.addEventListener(type, onInteraction, { passive: true });
        }
      }
    } else if (document.readyState === "complete") {
      scheduleIdle();
    } else {
      window.addEventListener("load", scheduleIdle, { once: true });
    }

    return () => {
      stopListening();
      window.removeEventListener("load", scheduleIdle);
      if (idleHandle !== undefined) window.cancelIdleCallback(idleHandle);
      if (timeoutHandle !== undefined) clearTimeout(timeoutHandle);
    };
  }, [tier]);

  return ready;
}

type LightMotesCanvasProps = {
  className?: string;
};

export function LightMotesCanvas({ className }: LightMotesCanvasProps) {
  const reducedMotion = useReducedMotion();
  const tier = useSyncExternalStore(subscribeToTier, getDeviceTier, getServerTier);
  const ready = useSceneMountGate(tier);

  if (reducedMotion || tier === null || !ready) return null;

  return (
    <div aria-hidden="true" className={cn("pointer-events-none", className)}>
      <WebGLErrorBoundary>
        <LightMotesScene tier={tier} />
      </WebGLErrorBoundary>
    </div>
  );
}
