import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { HeroMedia } from "@/components/work/hero-media";
import { workPage } from "@/content/pages";
import { projectGroups, showreel } from "@/content/projects";

export const metadata: Metadata = {
  title: workPage.meta.title,
  description: workPage.meta.description,
};

/*
 * DESIGN.md §3.2 Work index: a borderless, cardless typographic list grouped
 * like the left-edge nav. Each entry shows title, one-line technical scope,
 * and engine/year; from `md` up its cover screenshot fades in on hover/focus
 * as a decorative preview (the link text already names the project).
 */
export default function WorkPage() {
  const visibleGroups = projectGroups.filter((group) => group.projects.length > 0);

  return (
    <section
      aria-labelledby="work-heading"
      className="mx-auto flex w-full max-w-[var(--content-max-w)] flex-col gap-[var(--section-gap)] px-[var(--frame-margin)] py-[var(--section-gap)]"
    >
      <div className="flex flex-col gap-6">
        <h1 id="work-heading" className="text-stage text-text-primary">
          {workPage.heading}
        </h1>
        <HeroMedia video={showreel.video} />
      </div>

      {visibleGroups.map((group) => (
        <section key={group.id} aria-labelledby={`work-group-${group.id}`} className="flex flex-col gap-4">
          <h2 id={`work-group-${group.id}`} className="text-frame font-medium text-text-muted">
            {group.label}
          </h2>
          <ul className="flex flex-col">
            {group.projects.map((project) => (
              <li key={project.slug}>
                <Link
                  href={`/work/${project.slug}`}
                  className="group relative flex flex-col gap-1 py-4 md:pr-48"
                >
                  <span className="text-section text-text-primary underline-offset-4 group-hover:underline">
                    {project.title}
                  </span>
                  <span className="text-text-muted">{project.scope}</span>
                  <span className="text-frame-sub text-text-muted">
                    {project.atAGlance.engine} · {project.date.slice(0, 4)}
                  </span>
                  <Image
                    src={project.image.src}
                    alt=""
                    width={project.image.width}
                    height={project.image.height}
                    sizes="176px"
                    className="pointer-events-none absolute top-1/2 right-0 hidden h-auto w-44 -translate-y-1/2 rounded-media opacity-0 transition-opacity duration-[var(--dur-base)] ease-settle group-hover:opacity-100 group-focus-visible:opacity-100 md:block"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </section>
  );
}
