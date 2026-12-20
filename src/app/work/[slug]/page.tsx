import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { projectDetail } from "@/content/pages";
import { projects } from "@/content/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

function findProjectIndex(slug: string) {
  return projects.findIndex((project) => project.slug === slug);
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects[findProjectIndex(slug)];
  if (!project) {
    return {};
  }
  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      images: [
        {
          url: project.image.src,
          width: project.image.width,
          height: project.image.height,
          alt: project.image.alt,
        },
      ],
    },
  };
}

/* Phase 1 shell: title + summary; Phase 3 renders the shared 8-section template. */
export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const index = findProjectIndex(slug);
  if (index === -1) {
    notFound();
  }

  const project = projects[index];

  return (
    <article
      aria-labelledby="project-heading"
      className="mx-auto flex w-full max-w-[var(--content-max-w)] flex-col gap-6 px-[var(--frame-margin)] py-[var(--section-gap)]"
    >
      <Link
        href={projectDetail.backLink.href}
        className="inline-flex min-h-11 w-fit items-center text-text-muted underline-offset-4 hover:text-text-primary hover:underline"
      >
        {projectDetail.backLink.label}
      </Link>
      <h1 id="project-heading" className="text-stage text-text-primary">
        {project.title}
      </h1>
      <p className="text-text-muted">
        {project.engine} · <time dateTime={project.date}>{project.dateLabel}</time>
      </p>
      <p>{project.summary}</p>
    </article>
  );
}
