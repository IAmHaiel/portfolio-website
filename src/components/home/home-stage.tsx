"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { duration } from "@/lib/motion-tokens";

/** What the Home particles should hold: the `REV` emblem, or a section headline's silhouette. */
export type StageFormation = { kind: "emblem" } | { kind: "headline"; element: HTMLElement };

/** Link between the Home scroll story (GSAP) and the particle stage (WebGL). */
export type HomeStageController = {
  /** The formation the particles should currently hold. */
  getFormation: () => StageFormation;
  /** Calls `listener` whenever the formation changes; returns an unsubscribe function. */
  subscribeFormation: (listener: () => void) => () => void;
  /** The `[data-stage-emblem]` section whose area above its heading hosts the `REV` emblem. */
  getEmblemElement: () => HTMLElement | null;
  /**
   * Reported by the particle stage: `true` while it can render headline
   * transitions. Only then are headlines hidden until particles form them.
   */
  setStageActive: (active: boolean) => void;
};

const EMBLEM: StageFormation = { kind: "emblem" };

function createStageStore() {
  let formation: StageFormation = EMBLEM;
  let active = false;
  let container: HTMLElement | null = null;
  const formationListeners = new Set<() => void>();
  const activeListeners = new Set<() => void>();

  const controller: HomeStageController = {
    getFormation: () => formation,
    subscribeFormation: (listener) => {
      formationListeners.add(listener);
      return () => {
        formationListeners.delete(listener);
      };
    },
    getEmblemElement: () => container?.querySelector<HTMLElement>("[data-stage-emblem]") ?? null,
    setStageActive: (next) => {
      if (next === active) return;
      active = next;
      activeListeners.forEach((listener) => listener());
    },
  };

  return {
    controller,
    setFormation: (next: StageFormation) => {
      if (next === formation) return;
      formation = next;
      formationListeners.forEach((listener) => listener());
    },
    setContainer: (element: HTMLElement | null) => {
      container = element;
    },
    subscribeActive: (listener: () => void) => {
      activeListeners.add(listener);
      return () => {
        activeListeners.delete(listener);
      };
    },
    getActive: () => active,
  };
}

/* The server never renders the particle stage. */
function getServerActive(): boolean {
  return false;
}

const HomeStageContext = createContext<HomeStageController | null>(null);

/** The Home stage controller; only available inside <HomeStage>. */
export function useHomeStage(): HomeStageController {
  const controller = useContext(HomeStageContext);
  if (controller === null) {
    throw new Error("useHomeStage must be used inside <HomeStage>.");
  }
  return controller;
}

/*
 * DESIGN.md §3.1 / §5 scroll story. One GSAP ScrollTrigger per
 * `[data-stage-headline]` element: entering a section tells the particles to
 * coalesce into that headline's silhouette; the real DOM heading then fades in
 * (opacity 0 → 1 over --dur-slow) as the particles dissolve. Scrolling back
 * returns the particles to the previous formation.
 *
 * Headlines are hidden only while the particle stage reports it is active, so
 * with reduced motion, no WebGL, a low-power tier, or a lost context every
 * headline is plain, instantly visible DOM text.
 */
export function HomeStage({ children }: { children: ReactNode }) {
  const [store] = useState(createStageStore);
  const reducedMotion = useReducedMotion();
  const active = useSyncExternalStore(store.subscribeActive, store.getActive, getServerActive);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    store.setContainer(containerRef.current);
    return () => {
      store.setContainer(null);
    };
  }, [store]);

  useEffect(() => {
    const container = containerRef.current;
    if (container === null || reducedMotion || !active) return;

    gsap.registerPlugin(ScrollTrigger);

    const headlines = Array.from(container.querySelectorAll<HTMLElement>("[data-stage-headline]"));
    const timers = new Set<ReturnType<typeof setTimeout>>();

    /* Headlines already on screen (or scrolled past) when the stage starts stay visible. */
    for (const headline of headlines) {
      if (headline.getBoundingClientRect().top > window.innerHeight) {
        headline.dataset.stageState = "pending";
      }
    }

    const triggers = headlines.map((headline, index) =>
      ScrollTrigger.create({
        trigger: headline,
        start: "top 75%",
        onEnter: () => {
          store.setFormation({ kind: "headline", element: headline });
          if (headline.dataset.stageState !== "pending") return;
          /* The DOM text fades in as the particles finish coalescing (both take --dur-slow). */
          const timer = setTimeout(() => {
            timers.delete(timer);
            headline.dataset.stageState = "revealed";
          }, duration.slow * 1000);
          timers.add(timer);
        },
        onLeaveBack: () => {
          const previous = headlines[index - 1];
          store.setFormation(
            previous === undefined ? EMBLEM : { kind: "headline", element: previous },
          );
        },
      }),
    );

    return () => {
      triggers.forEach((trigger) => trigger.kill());
      timers.forEach((timer) => clearTimeout(timer));
      for (const headline of headlines) delete headline.dataset.stageState;
      store.setFormation(EMBLEM);
    };
  }, [active, reducedMotion, store]);

  return (
    <HomeStageContext.Provider value={store.controller}>
      <div ref={containerRef}>{children}</div>
    </HomeStageContext.Provider>
  );
}
