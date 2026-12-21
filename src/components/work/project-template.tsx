import Image from "next/image";
import Link from "next/link";

import { HeroMedia } from "@/components/work/hero-media";
import { projectTemplate } from "@/content/pages";
import type { AtAGlance, ProjectCaseStudy, ProjectLinks } from "@/content/types";

type ProjectTemplateProps = {
  project: ProjectCaseStudy;
  previous?: ProjectCaseStudy;
  next?: ProjectCaseStudy;
};

const GLANCE_KEYS: (keyof AtAGlance)[] = ["role", "teamSize", "duration", "engine", "language", "status"];

const LINK_KEYS: (keyof ProjectLinks)[] = ["build", "repository", "devlog"];

const sectionHeadingClass = "text-frame font-medium text-text-muted";

const linkClass =
  "underline-offset-4 transition-colors duration-[var(--dur-fast)] ease-ui hover:text-text-primary hover:underline";

function glanceValue(glance: AtAGlance, key: keyof AtAGlance): string {
  if (key === "status") return projectTemplate.statusValues[glance.status];
  return glance[key];
}

/*
 * DESIGN.md §3.3 mandatory shared template. Every project renders these
 * sections in this order: Hero media → At a glance → Summary → Systems
 * breakdown → Challenges & solutions → Results & learnings → Links →
 * Next/previous. Plain typography only: no cards, borders, or boxes.
 */
export function ProjectTemplate({ project, previous, next }: ProjectTemplateProps) {
  const headingId = `project-${project.slug}`;
  const links = LINK_KEYS.flatMap((key) => {
    const href = project.links[key];
    return href ? [{ key, href, label: projectTemplate.linkLabels[key] }] : [];
  });

  return (
    <article
      aria-labelledby={headingId}
      className="mx-auto flex w-full max-w-[var(--content-max-w)] flex-col gap-[var(--section-gap)] px-[var(--frame-margin)] py-[var(--section-gap)]"
    >
      <header className="flex flex-col gap-4">
        <Link
          href={projectTemplate.backLink.href}
          className="-ml-2 inline-flex min-h-11 w-fit items-center rounded-pill px-2 text-frame text-text-muted transition-colors duration-[var(--dur-fast)] ease-ui hover:bg-pill-hover hover:text-text-primary"
        >
          <span aria-hidden="true">←&nbsp;</span>
          {projectTemplate.backLink.label}
        </Link>
        <h1 id={headingId} className="text-stage text-text-primary">
          {project.title}
        </h1>
        <p className="text-frame text-text-muted">
          {project.genres.join(" · ")} · <time dateTime={project.date}>{project.dateLabel}</time>
        </p>
      </header>

      {/* 1. Hero media */}
      <HeroMedia video={project.video} />

      {/* 2. At a glance */}
      <section aria-labelledby={`${headingId}-glance`} className="flex flex-col gap-4">
        <h2 id={`${headingId}-glance`} className={sectionHeadingClass}>
          {projectTemplate.atAGlanceHeading}
        </h2>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">
          {GLANCE_KEYS.map((key) => (
            <div key={key} className="flex min-w-0 flex-col">
              <dt className="text-frame-sub text-text-muted">{projectTemplate.atAGlanceLabels[key]}</dt>
              <dd className="text-text-primary wrap-anywhere">{glanceValue(project.atAGlance, key)}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 3. Summary */}
      <section aria-labelledby={`${headingId}-summary`} className="flex flex-col gap-4">
        <h2 id={`${headingId}-summary`} className={sectionHeadingClass}>
          {projectTemplate.summaryHeading}
        </h2>
        {project.summary.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </section>

      {/* 4. Systems breakdown */}
      <section aria-labelledby={`${headingId}-systems`} className="flex flex-col gap-10">
        <h2 id={`${headingId}-systems`} className={sectionHeadingClass}>
          {projectTemplate.systemsHeading}
        </h2>
        {project.systems.map((system, index) => (
          <section key={`${index}-${system.title}`} className="flex flex-col gap-4">
            <h3 className="text-section text-text-primary">{system.title}</h3>
            {typeof system.media === "string" ? (
              <p className="text-text-muted">{system.media}</p>
            ) : (
              <Image
                src={system.media.src}
                alt={system.media.alt}
                width={system.media.width}
                height={system.media.height}
                sizes="(min-width: 1024px) 720px, 100vw"
                className="h-auto w-full rounded-media"
              />
            )}
            {system.explanation.map((paragraph, paragraphIndex) => (
              <p key={`${paragraphIndex}-${paragraph}`}>{paragraph}</p>
            ))}
            {system.code ? (
              <figure className="flex flex-col gap-2">
                <figcaption className="text-frame-sub text-text-muted">{system.code.language}</figcaption>
                <pre className="overflow-x-auto rounded-media bg-code p-4 font-mono text-frame-sub">
                  <code>{system.code.code}</code>
                </pre>
              </figure>
            ) : null}
          </section>
        ))}
      </section>

      {/* 5. Challenges & solutions */}
      <section aria-labelledby={`${headingId}-challenges`} className="flex flex-col gap-6">
        <h2 id={`${headingId}-challenges`} className={sectionHeadingClass}>
          {projectTemplate.challengesHeading}
        </h2>
        {project.challenges.map((item, index) => (
          <dl key={`${index}-${item.challenge}`} className="flex flex-col gap-3">
            <div className="flex flex-col">
              <dt className="text-frame-sub text-text-muted">{projectTemplate.challengeLabel}</dt>
              <dd>{item.challenge}</dd>
            </div>
            <div className="flex flex-col">
              <dt className="text-frame-sub text-text-muted">{projectTemplate.solutionLabel}</dt>
              <dd>{item.solution}</dd>
            </div>
          </dl>
        ))}
      </section>

      {/* 6. Results & learnings */}
      <section aria-labelledby={`${headingId}-learnings`} className="flex flex-col gap-4">
        <h2 id={`${headingId}-learnings`} className={sectionHeadingClass}>
          {projectTemplate.learningsHeading}
        </h2>
        {project.learnings.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </section>

      {/* 7. Links */}
      <section aria-labelledby={`${headingId}-links`} className="flex flex-col gap-4">
        <h2 id={`${headingId}-links`} className={sectionHeadingClass}>
          {projectTemplate.linksHeading}
        </h2>
        {links.length > 0 ? (
          <p>
            {links.map((link, index) => (
              <span key={link.key}>
                {index > 0 ? <span aria-hidden="true"> · </span> : null}
                <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {link.label}
                </a>
              </span>
            ))}
          </p>
        ) : (
          <p className="text-text-muted">{projectTemplate.noLinks}</p>
        )}
      </section>

      {/* 8. Next / previous project */}
      {previous || next ? (
        <nav aria-label={projectTemplate.paginationLabel} className="flex items-start justify-between gap-6 text-frame">
          {previous ? (
            <Link href={`/work/${previous.slug}`} rel="prev" className={`flex flex-col ${linkClass}`}>
              <span className="text-text-muted">
                <span aria-hidden="true">←&nbsp;</span>
                {projectTemplate.previousLabel}
              </span>
              <span className="font-medium text-text-primary">{previous.title}</span>
            </Link>
          ) : (
            <span aria-hidden="true" />
          )}
          {next ? (
            <Link href={`/work/${next.slug}`} rel="next" className={`flex flex-col items-end text-right ${linkClass}`}>
              <span className="text-text-muted">
                {projectTemplate.nextLabel}
                <span aria-hidden="true">&nbsp;→</span>
              </span>
              <span className="font-medium text-text-primary">{next.title}</span>
            </Link>
          ) : null}
        </nav>
      ) : null}
    </article>
  );
}
