import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Download } from "lucide-react";

import { StoryScroll } from "@/components/home/story-scroll";
import { Reveal } from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import { profile } from "@/content/about";
import { homePage, projectMetaLabels } from "@/content/pages";
import { projects, showreel } from "@/content/projects";
import { site } from "@/content/site";
import { skillGroups, skills } from "@/content/skills";
import { cn } from "@/lib/utils";
import { LightMotesCanvas } from "@/webgl/light-motes-canvas";

const eyebrowClass = "font-mono text-mono-sm uppercase text-text-muted";
const ctaClass = "h-11 rounded-pill px-6 text-sm";

export default function Home() {
  const [flagship, ...otherProjects] = projects;

  return (
    <>
      {/* Acts I–II are animated by GSAP (StoryScroll) only — no Motion inside. */}
      <StoryScroll>
        {/* Act I — Opener: CSS atmospheric backdrop (loading state & no-WebGL / reduced-motion fallback) under the Light-Motes WebGL scene; both follow scroll progress */}
        <section
          data-story="hero"
          aria-labelledby="hero-heading"
          className="relative isolate flex min-h-[calc(100svh-4rem)] items-center overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_72%_28%,color-mix(in_oklch,var(--accent-ember)_22%,transparent),transparent_58%),radial-gradient(ellipse_at_18%_82%,color-mix(in_oklch,var(--accent-clay)_18%,transparent),transparent_55%)] opacity-[calc(1_-_var(--story-progress,0))]"
          />
          <LightMotesCanvas className="absolute inset-0 -z-10" />
          <div data-story="hero-content" className="container-editorial flex flex-col gap-8 py-16">
            <p className={eyebrowClass}>{site.brand}</p>
            <h1
              id="hero-heading"
              className="max-w-5xl font-display text-display-xl font-medium text-text-primary"
            >
              {profile.hero.greeting}
            </h1>
            <p className="font-display text-heading-md text-text-secondary">
              {profile.hero.roleLine.prefix}{" "}
              <em className="text-clay">{profile.hero.roleLine.emphasis}</em>
            </p>
            <p className="max-w-2xl text-body-lg text-text-secondary">{profile.hero.intro}</p>
            <div className="flex flex-wrap gap-4">
              <Link
                href={homePage.hero.exploreCta.href}
                className={cn(buttonVariants({ variant: "default" }), ctaClass)}
              >
                {homePage.hero.exploreCta.label}
                <ArrowRight aria-hidden="true" />
              </Link>
              <a
                href={site.resume.href}
                download={site.resume.fileName}
                className={cn(buttonVariants({ variant: "outline" }), ctaClass)}
              >
                {site.resume.label}
                <Download aria-hidden="true" />
              </a>
            </div>
            <a
              href="#philosophy"
              className="inline-flex min-h-11 w-fit items-center gap-2 font-mono text-mono-sm uppercase text-text-muted transition-colors duration-[var(--dur-fast)] ease-subtle hover:text-text-primary"
            >
              <ArrowDown className="size-4" aria-hidden="true" />
              {homePage.hero.scrollCue}
            </a>
          </div>
        </section>

        {/* Act II — Philosophy & Statement */}
        <section
          id="philosophy"
          data-story="philosophy"
          aria-labelledby="philosophy-heading"
          className="border-t border-subtle py-[var(--space-section)]"
        >
          <div className="container-editorial flex flex-col gap-10">
            <h2 id="philosophy-heading" className={eyebrowClass}>
              {homePage.philosophy.eyebrow}
            </h2>
            <figure data-story="quote" className="flex flex-col gap-6">
              <blockquote className="max-w-5xl font-display text-display-lg text-text-primary italic">
                <p>&ldquo;{profile.philosophy.quote}&rdquo;</p>
              </blockquote>
              <figcaption className={eyebrowClass}>{site.ownerName}</figcaption>
            </figure>
            <Link
              href={homePage.philosophy.aboutLink.href}
              className="inline-flex min-h-11 w-fit items-center gap-2 text-sm font-medium text-clay underline-offset-8 hover:underline"
            >
              {homePage.philosophy.aboutLink.label}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </StoryScroll>

      {/* Acts III–V use Motion entrances (Reveal) only — no GSAP. */}
      {/* Act III — Selected Work Reel */}
      <section
        aria-labelledby="showreel-heading"
        className="border-t border-subtle py-[var(--space-section)]"
      >
        <Reveal className="container-editorial flex flex-col gap-10">
          <div className="flex flex-col gap-3">
            <p className={eyebrowClass}>{homePage.showreel.eyebrow}</p>
            <h2
              id="showreel-heading"
              className="font-display text-display-lg font-medium text-text-primary"
            >
              {homePage.showreel.heading}
            </h2>
          </div>
          <video
            controls
            muted
            playsInline
            preload="metadata"
            poster={showreel.video.poster.src}
            aria-label={showreel.video.label}
            width={showreel.video.poster.width}
            height={showreel.video.poster.height}
            className="aspect-video h-auto w-full rounded-lg bg-surface object-cover"
          >
            <source src={showreel.video.src} type={showreel.video.type} />
            {showreel.video.label}
          </video>
        </Reveal>
      </section>

      {/* Act III — Project Showcase */}
      <section
        aria-labelledby="showcase-heading"
        className="border-t border-subtle py-[var(--space-section)]"
      >
        <Reveal className="container-editorial flex flex-col gap-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col gap-3">
              <p className={eyebrowClass}>{homePage.showcase.eyebrow}</p>
              <h2
                id="showcase-heading"
                className="font-display text-display-lg font-medium text-text-primary"
              >
                {homePage.showcase.heading}
              </h2>
            </div>
            <Link
              href={homePage.showcase.viewAll.href}
              className={cn(buttonVariants({ variant: "outline" }), ctaClass, "w-fit")}
            >
              {homePage.showcase.viewAll.label}
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>

          <article className="relative grid gap-6 overflow-hidden rounded-lg border border-subtle bg-surface lg:grid-cols-[3fr_2fr]">
            <div className="relative aspect-[815/622] overflow-hidden">
              <Image
                src={flagship.image.src}
                alt={flagship.image.alt}
                width={flagship.image.width}
                height={flagship.image.height}
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-center gap-5 p-6 md:p-10">
              <p className="font-mono text-mono-sm uppercase text-clay">
                {homePage.showcase.flagshipLabel} · {projectMetaLabels.statusValues[flagship.status]}
              </p>
              <h3 className="font-display text-heading-md font-medium text-text-primary">
                <Link
                  href={`/work/${flagship.slug}`}
                  className="after:absolute after:inset-0 after:content-['']"
                >
                  {flagship.title}
                </Link>
              </h3>
              <p className="font-mono text-mono-sm uppercase text-text-secondary">
                {flagship.engine} · {flagship.genres.join(" / ")} · {flagship.date.slice(0, 4)}
              </p>
              <p className="text-text-secondary">{flagship.summary}</p>
              <span className="inline-flex items-center gap-2 text-sm font-medium text-clay">
                {homePage.showcase.viewProjectLabel}
                <ArrowRight className="size-4" aria-hidden="true" />
              </span>
            </div>
          </article>

          <ul className="grid gap-6 md:grid-cols-3">
            {otherProjects.map((project) => (
              <li key={project.slug}>
                <article className="relative flex h-full flex-col overflow-hidden rounded-lg border border-subtle bg-surface transition-colors duration-[var(--dur-fast)] ease-subtle hover:bg-surface-hover">
                  <Image
                    src={project.image.src}
                    alt={project.image.alt}
                    width={project.image.width}
                    height={project.image.height}
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="aspect-video h-auto w-full object-cover"
                  />
                  <div className="flex flex-1 flex-col gap-3 p-6">
                    <h3 className="font-display text-heading-sm font-semibold text-text-primary">
                      <Link
                        href={`/work/${project.slug}`}
                        className="after:absolute after:inset-0 after:content-['']"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="font-mono text-mono-sm uppercase text-text-secondary">
                      {project.engine} · {project.date.slice(0, 4)}
                    </p>
                    <p className="text-sm text-text-secondary">{project.summary}</p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* Act IV — Disciplines & Engineering Craft */}
      <section
        aria-labelledby="disciplines-heading"
        className="border-t border-subtle py-[var(--space-section)]"
      >
        <Reveal className="container-editorial flex flex-col gap-12">
          <div className="flex flex-col gap-3">
            <p className={eyebrowClass}>{homePage.disciplines.eyebrow}</p>
            <h2
              id="disciplines-heading"
              className="font-display text-display-lg font-medium text-text-primary"
            >
              {homePage.disciplines.heading}
            </h2>
          </div>
          <div className="grid gap-10 md:grid-cols-2">
            {skillGroups.map((group) => (
              <div key={group.id} className="flex flex-col gap-5">
                <h3 className="font-sans text-heading-sm font-semibold text-text-primary">
                  {group.label}
                </h3>
                <ul className="flex flex-col border-t border-subtle">
                  {skills
                    .filter((skill) => skill.group === group.id)
                    .map((skill) => (
                      <li
                        key={skill.id}
                        className="border-b border-subtle py-4 font-display text-heading-sm text-text-secondary"
                      >
                        {skill.title}
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-4">
            <h3 className={eyebrowClass}>{homePage.disciplines.toolsHeading}</h3>
            <ul className="flex flex-wrap gap-3">
              {profile.tools.items.map((tool) => (
                <li
                  key={tool.name}
                  className="rounded-pill border border-subtle px-4 py-2 text-sm text-text-secondary"
                >
                  {tool.name}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* Act V — Closing CTA */}
      <section
        aria-labelledby="closing-heading"
        className="border-t border-subtle py-[var(--space-section)]"
      >
        <Reveal className="container-editorial flex flex-col items-start gap-6">
          <p className={eyebrowClass}>{homePage.closing.eyebrow}</p>
          <h2
            id="closing-heading"
            className="font-display text-display-lg font-medium text-text-primary"
          >
            {homePage.closing.heading}
          </h2>
          <p className="max-w-2xl text-body-lg text-text-secondary wrap-anywhere">
            {homePage.closing.body}
          </p>
          <Link
            href={homePage.closing.cta.href}
            className={cn(buttonVariants({ variant: "default" }), ctaClass)}
          >
            {homePage.closing.cta.label}
            <ArrowRight aria-hidden="true" />
          </Link>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {site.socials.map((social) => (
              <li key={social.platform}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center text-sm text-text-secondary underline-offset-8 hover:text-text-primary hover:underline"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>
    </>
  );
}
