"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

import type { Project, ProjectMetaLabels, WorkFilter } from "@/content/types";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { duration, ease } from "@/lib/motion-tokens";
import { cn } from "@/lib/utils";

type WorkGalleryProps = {
  projects: Project[];
  filters: WorkFilter[];
  filtersLabel: string;
  /** `%n` is replaced by the number of visible projects. */
  resultsAnnouncement: string;
  viewProjectLabel: string;
  metaLabels: ProjectMetaLabels;
};

export function WorkGallery({
  projects,
  filters,
  filtersLabel,
  resultsAnnouncement,
  viewProjectLabel,
  metaLabels,
}: WorkGalleryProps) {
  const [activeId, setActiveId] = useState(filters[0].id);
  const activeFilter = filters.find((filter) => filter.id === activeId) ?? filters[0];
  const visible = projects.filter((project) => activeFilter.slugs.includes(project.slug));
  const reducedMotion = useReducedMotion();
  /* Filter transitions (DESIGN.md §3.2); instant under reduced motion (§8). */
  const cardTransition = reducedMotion
    ? { duration: 0 }
    : { duration: duration.base, ease: ease.snappy };

  return (
    <div className="flex flex-col gap-10">
      <div role="group" aria-labelledby="work-filters-label" className="flex flex-col gap-3">
        <p id="work-filters-label" className="font-mono text-mono-sm uppercase text-text-muted">
          {filtersLabel}
        </p>
        <ul className="flex flex-wrap gap-2">
          {filters.map((filter) => {
            const pressed = filter.id === activeFilter.id;
            return (
              <li key={filter.id}>
                <button
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => setActiveId(filter.id)}
                  className={cn(
                    "inline-flex min-h-11 items-center rounded-pill border px-5 text-sm font-medium transition-colors duration-[var(--dur-fast)] ease-snappy",
                    pressed
                      ? "border-transparent bg-primary text-primary-foreground"
                      : "border-subtle text-text-secondary hover:bg-surface-hover hover:text-text-primary",
                  )}
                >
                  {filter.label}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <p role="status" className="sr-only">
        {resultsAnnouncement.replace("%n", String(visible.length))}
      </p>

      <ul className="grid gap-8 md:grid-cols-2">
        {/* popLayout takes exiting cards out of flow at once, so the grid never jumps. */}
        <AnimatePresence initial={false} mode="popLayout">
          {visible.map((project, index) => (
            <motion.li
              key={project.slug}
              layout={!reducedMotion}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={cardTransition}
            >
              <article className="relative flex h-full flex-col overflow-hidden rounded-lg border border-subtle bg-surface transition-colors duration-[var(--dur-fast)] ease-subtle hover:bg-surface-hover">
                <Image
                  src={project.image.src}
                  alt={project.image.alt}
                  width={project.image.width}
                  height={project.image.height}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  preload={index === 0}
                  className="aspect-video h-auto w-full object-cover"
                />
                <div className="flex flex-1 flex-col gap-5 p-6 md:p-8">
                  <h2 className="font-display text-heading-md font-medium text-text-primary">
                    <Link
                      href={`/work/${project.slug}`}
                      className="after:absolute after:inset-0 after:content-['']"
                    >
                      {project.title}
                    </Link>
                  </h2>
                  <dl className="grid grid-cols-1 gap-3 font-mono text-mono-sm uppercase sm:grid-cols-3">
                    <div className="flex flex-col gap-1">
                      <dt className="text-text-secondary">{metaLabels.engine}</dt>
                      <dd className="text-text-primary">{project.engine}</dd>
                    </div>
                    <div className="flex flex-col gap-1">
                      <dt className="text-text-secondary">{metaLabels.genre}</dt>
                      <dd className="text-text-primary">{project.genres.join(" / ")}</dd>
                    </div>
                    <div className="flex flex-col gap-1">
                      <dt className="text-text-secondary">{metaLabels.year}</dt>
                      <dd className="text-text-primary">
                        <time dateTime={project.date}>{project.date.slice(0, 4)}</time>
                      </dd>
                    </div>
                  </dl>
                  <p className="text-text-secondary">{project.summary}</p>
                  <span className="mt-auto inline-flex items-center gap-2 text-sm font-medium text-clay">
                    {viewProjectLabel}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </span>
                </div>
              </article>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
