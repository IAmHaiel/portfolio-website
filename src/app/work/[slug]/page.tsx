import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { projectDetail, projectMetaLabels } from "@/content/pages";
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

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const index = findProjectIndex(slug);
  if (index === -1) {
    notFound();
  }

  const project = projects[index];
  const nextProject = projects[(index + 1) % projects.length];
  const total = String(projects.length).padStart(2, "0");
  const position = String(index + 1).padStart(2, "0");

  return (
    <article className="flex flex-col pb-[var(--space-section)]">
      {/* Top bar */}
      <div className="container-editorial flex items-center justify-between gap-4 py-6">
        <Link
          href={projectDetail.backLink.href}
          className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-text-secondary transition-colors duration-[var(--dur-fast)] ease-subtle hover:text-text-primary"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          {projectDetail.backLink.label}
        </Link>
        <p className="font-mono text-mono-sm uppercase text-text-muted">
          {position} / {total}
        </p>
      </div>

      {/* Hero header */}
      <header className="container-editorial flex flex-col gap-10 pt-8 pb-12">
        <h1 className="font-display text-display-xl font-medium text-text-primary">
          {project.title}
        </h1>
        <dl className="grid grid-cols-1 gap-6 border-y border-subtle py-6 font-mono text-mono-sm uppercase sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-1">
            <dt className="text-text-muted">{projectMetaLabels.genre}</dt>
            <dd className="text-text-primary">{project.genres.join(" / ")}</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="text-text-muted">{projectMetaLabels.engine}</dt>
            <dd className="text-text-primary">{project.engine}</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="text-text-muted">{projectMetaLabels.date}</dt>
            <dd className="text-text-primary">
              <time dateTime={project.date}>{project.dateLabel}</time>
            </dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="text-text-muted">{projectMetaLabels.status}</dt>
            <dd className="text-text-primary">
              {projectMetaLabels.statusValues[project.status]}
            </dd>
          </div>
        </dl>
      </header>

      <div className="container-editorial">
        <Image
          src={project.image.src}
          alt={project.image.alt}
          width={project.image.width}
          height={project.image.height}
          sizes="(min-width: 1360px) 1360px, 100vw"
          preload
          className="h-auto w-full rounded-lg border border-subtle"
        />
      </div>

      {/* Gameplay showcase */}
      <section
        aria-labelledby="gameplay-heading"
        className="container-editorial flex flex-col gap-6 pt-[var(--space-section)]"
      >
        <h2
          id="gameplay-heading"
          className="font-mono text-mono-sm uppercase text-text-muted"
        >
          {projectDetail.gameplayHeading}
        </h2>
        <video
          controls
          playsInline
          preload="metadata"
          poster={project.video.poster.src}
          aria-label={project.video.label}
          width={project.video.poster.width}
          height={project.video.poster.height}
          className="aspect-video h-auto w-full rounded-lg bg-surface object-cover"
        >
          <source src={project.video.src} type={project.video.type} />
          {projectDetail.videoFallback}
        </video>
      </section>

      {/* Story & systems breakdown */}
      <section
        aria-labelledby="story-heading"
        className="container-editorial grid gap-10 pt-[var(--space-section)] lg:grid-cols-[1fr_2fr]"
      >
        <h2
          id="story-heading"
          className="font-display text-heading-md font-medium text-text-primary"
        >
          {projectDetail.storyHeading}
        </h2>
        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-5">
            {project.body.map((paragraph) => (
              <p key={paragraph} className="text-body-lg text-text-secondary">
                {paragraph}
              </p>
            ))}
          </div>
          {project.systems.length > 0 && (
            <div className="flex flex-col gap-4">
              <h3 className="font-mono text-mono-sm uppercase text-text-muted">
                {projectDetail.systemsHeading}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {project.systems.map((system) => (
                  <li key={system}>
                    <Badge
                      variant="outline"
                      className="h-auto rounded-pill border-strong px-4 py-2 text-sm text-text-primary"
                    >
                      {system}
                    </Badge>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* Next project */}
      <nav
        aria-label={projectDetail.nextProjectLabel}
        className="container-editorial pt-[var(--space-section)]"
      >
        <Link
          href={`/work/${nextProject.slug}`}
          className="group flex flex-col gap-3 border-t border-subtle pt-10"
        >
          <span className="font-mono text-mono-sm uppercase text-text-muted">
            {projectDetail.nextProjectLabel}
          </span>
          <span className="inline-flex flex-wrap items-center gap-4 font-display text-display-lg font-medium text-text-primary transition-colors duration-[var(--dur-fast)] ease-subtle group-hover:text-clay">
            {nextProject.title}
            <ArrowRight className="size-8 md:size-12" aria-hidden="true" />
          </span>
        </Link>
      </nav>
    </article>
  );
}
