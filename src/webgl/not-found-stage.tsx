"use client";

import dynamic from "next/dynamic";

import { useReducedMotion } from "@/hooks/use-reduced-motion";
import {
  useDeviceTier,
  useSceneMountGate,
  WebGLErrorBoundary,
} from "@/webgl/particle-stage-canvas";

/*
 * Client-only entry for the playful 404 particle scene (DESIGN.md §3.5):
 * particles settle into a loose `404` above the heading, dodge the pointer,
 * and shift with the arrow keys. Renders nothing on the server, under
 * prefers-reduced-motion, or without WebGL: the static DOM heading and links
 * are the fallback.
 */

const NotFoundParticleScene = dynamic(
  () => import("@/webgl/scenes/particle-stage-scene").then((module) => module.NotFoundParticleScene),
  { ssr: false, loading: () => null },
);

type NotFoundStageProps = {
  /** id of the 404 heading; the `404` formation sits in the space above it. */
  headingId: string;
};

export function NotFoundStage({ headingId }: NotFoundStageProps) {
  const reducedMotion = useReducedMotion();
  const tier = useDeviceTier();
  const ready = useSceneMountGate(tier);

  if (reducedMotion || tier === null || !ready) return null;

  return (
    <div aria-hidden="true">
      <WebGLErrorBoundary>
        <NotFoundParticleScene tier={tier} headingId={headingId} />
      </WebGLErrorBoundary>
    </div>
  );
}
