"use client";

import { Component, useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import dynamic from "next/dynamic";

import { useHomeStage } from "@/components/home/home-stage";
import { homePage } from "@/content/pages";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { getDeviceTier, tierSettings, type DeviceTier } from "@/webgl/device-tier";

/*
 * Client-only entry for the Home particle stage (DESIGN.md §3.1, §5).
 * Renders nothing on the server, under prefers-reduced-motion, or when WebGL
 * is unavailable: the flat page background and the real DOM headings are the
 * fallback and the loading state, so three.js never blocks first paint.
 */

const ParticleStageScene = dynamic(
  () => import("@/webgl/scenes/particle-stage-scene").then((module) => module.ParticleStageScene),
  { ssr: false, loading: () => null },
);

type BoundaryProps = { children: ReactNode };
type BoundaryState = { failed: boolean };

/** Catches WebGL / chunk-load failures and falls back to the DOM-only page. */
export class WebGLErrorBoundary extends Component<BoundaryProps, BoundaryState> {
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

/** The visitor's device tier, or `null` on the server and when WebGL is unavailable. */
export function useDeviceTier(): DeviceTier | null {
  return useSyncExternalStore(subscribeToTier, getDeviceTier, getServerTier);
}

/** First-interaction signals that start a Tier Low stage (DESIGN.md §5.1). */
const INTERACTION_EVENTS = ["pointerdown", "touchstart", "keydown", "wheel", "scroll"] as const;

/*
 * Decides when a stage may mount, so three.js parsing and shader compilation
 * never compete with hydration (Lighthouse mobile TBT).
 * - High / Medium: after the window has loaded and the main thread is idle.
 * - Low: only after the visitor's first scroll, tap, or key press, then on idle.
 * Browsers without requestIdleCallback fall back to the next macrotask.
 */
export function useSceneMountGate(tier: DeviceTier | null): boolean {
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

/** DESIGN.md §5: `localStorage` key remembering that the visitor skipped the opener. */
const SKIP_INTRO_KEY = "rev_skip_intro";

function subscribeToStorage(listener: () => void) {
  window.addEventListener("storage", listener);
  return () => window.removeEventListener("storage", listener);
}

function readSkipIntro(): boolean {
  try {
    return window.localStorage.getItem(SKIP_INTRO_KEY) === "1";
  } catch {
    return false;
  }
}

function getServerSkipIntro(): boolean {
  return false;
}

function rememberSkipIntro() {
  try {
    window.localStorage.setItem(SKIP_INTRO_KEY, "1");
  } catch {
    /* Storage unavailable (private mode): the skip still applies for this visit. */
  }
}

export function ParticleStageCanvas() {
  const controller = useHomeStage();
  const reducedMotion = useReducedMotion();
  const tier = useDeviceTier();
  const ready = useSceneMountGate(tier);
  const rememberedSkip = useSyncExternalStore(subscribeToStorage, readSkipIntro, getServerSkipIntro);
  const [skipRequested, setSkipRequested] = useState(false);
  const [introPlaying, setIntroPlaying] = useState(false);

  if (reducedMotion || tier === null || !ready) return null;

  const skipIntro = rememberedSkip || skipRequested;
  const showSkip = introPlaying && !skipIntro && tierSettings[tier].opener;

  const handleSkip = () => {
    rememberSkipIntro();
    setSkipRequested(true);
    /* The button disappears with the opener; keep keyboard focus inside the page. */
    document.getElementById("main-content")?.focus({ preventScroll: true });
  };

  return (
    <>
      <div aria-hidden="true">
        <WebGLErrorBoundary>
          <ParticleStageScene
            tier={tier}
            controller={controller}
            skipIntro={skipIntro}
            onIntroChange={setIntroPlaying}
          />
        </WebGLErrorBoundary>
      </div>
      {showSkip ? (
        <button
          type="button"
          onClick={handleSkip}
          className="fixed bottom-[calc(var(--frame-margin)+3rem)] left-1/2 z-40 inline-flex min-h-11 -translate-x-1/2 items-center rounded-pill px-2 text-frame text-text-muted transition-colors duration-[var(--dur-fast)] ease-ui hover:bg-pill-hover hover:text-text-primary"
        >
          {homePage.stage.skipIntroLabel}
        </button>
      ) : null}
    </>
  );
}
