"use client";

import { useEffect, useId, useRef, useState } from "react";

import { heroMediaLabels } from "@/content/pages";
import type { VideoAsset } from "@/content/types";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

type HeroMediaProps = {
  video: VideoAsset;
};

/*
 * DESIGN.md §3.3 hero media: muted, looping, inline video that autoplays once
 * hydrated, with the poster as the static fallback and a plain-text
 * play/pause control. Under `prefers-reduced-motion` it stays paused on the
 * poster until the visitor presses Play.
 */
export function HeroMedia({ video }: HeroMediaProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const descriptionId = useId();
  const reducedMotion = useReducedMotion();
  const [playing, setPlaying] = useState(false);

  const play = (element: HTMLVideoElement) => {
    element.play().catch(() => {
      /* Playback was blocked by the browser: keep the poster and the Play label. */
      setPlaying(false);
    });
  };

  useEffect(() => {
    const element = videoRef.current;
    if (!element) return;
    if (reducedMotion) {
      element.pause();
      return;
    }
    play(element);
  }, [reducedMotion]);

  const togglePlayback = () => {
    const element = videoRef.current;
    if (!element) return;
    if (element.paused) {
      play(element);
    } else {
      element.pause();
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="metadata"
        poster={video.poster.src}
        width={video.poster.width}
        height={video.poster.height}
        aria-label={video.label}
        aria-describedby={descriptionId}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="aspect-video h-auto w-full rounded-media bg-pill-hover object-cover"
      >
        <source src={video.src} type={video.type} />
        {heroMediaLabels.videoFallback}
      </video>
      <p id={descriptionId} className="sr-only">
        {video.poster.alt}
      </p>
      <button
        type="button"
        onClick={togglePlayback}
        className="-ml-2 inline-flex min-h-11 w-fit items-center rounded-pill px-2 text-frame text-text-muted transition-colors duration-[var(--dur-fast)] ease-ui hover:bg-pill-hover hover:text-text-primary"
      >
        {playing ? heroMediaLabels.pause : heroMediaLabels.play}
      </button>
    </div>
  );
}
