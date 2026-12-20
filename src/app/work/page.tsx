import type { Metadata } from "next";
import Link from "next/link";

import { workPage } from "@/content/pages";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: workPage.meta.title,
  description: workPage.meta.description,
};

/* Phase 1 shell: plain typographic list; Phase 3 builds the grouped Work index. */
export default function WorkPage() {
  return (
    <section
      aria-labelledby="work-heading"
      className="mx-auto flex w-full max-w-[var(--content-max-w)] flex-col gap-10 px-[var(--frame-margin)] py-[var(--section-gap)]"
    >
      <h1 id="work-heading" className="text-stage text-text-primary">
        {workPage.intro.heading}
      </h1>
      <ul className="flex flex-col gap-6">
        {projects.map((project) => (
          <li key={project.slug} className="flex flex-col gap-1">
            <Link
              href={`/work/${project.slug}`}
              className="w-fit text-section text-text-primary underline-offset-4 hover:underline"
            >
              {project.title}
            </Link>
            <p className="text-text-muted">
              {project.engine} · {project.date.slice(0, 4)}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
