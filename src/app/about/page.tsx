import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { profile } from "@/content/about";
import { aboutPage } from "@/content/pages";
import { site } from "@/content/site";
import { skillGroups, skills, skillsHeading } from "@/content/skills";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: aboutPage.meta.title,
  description: aboutPage.meta.description,
};

const eyebrowClass = "font-mono text-mono-sm uppercase text-text-muted";
const sectionHeadingClass = "font-display text-display-lg font-medium text-text-primary";
const ctaClass = "h-11 rounded-pill px-6 text-sm";

export default function AboutPage() {
  return (
    <>
      {/* Editorial hero: portraits, About Me, Who Am I? */}
      <section
        aria-labelledby="about-heading"
        className="container-editorial grid gap-12 py-[var(--space-section)] lg:grid-cols-[2fr_3fr] lg:items-start"
      >
        <div className="grid grid-cols-2 gap-4">
          <Image
            src={profile.hero.portrait.src}
            alt={profile.hero.portrait.alt}
            width={profile.hero.portrait.width}
            height={profile.hero.portrait.height}
            sizes="(min-width: 1024px) 20vw, 50vw"
            preload
            className="aspect-[3/4] h-auto w-full rounded-lg object-cover"
          />
          <Image
            src={profile.aboutMe.portrait.src}
            alt={profile.aboutMe.portrait.alt}
            width={profile.aboutMe.portrait.width}
            height={profile.aboutMe.portrait.height}
            sizes="(min-width: 1024px) 20vw, 50vw"
            className="mt-12 aspect-[3/4] h-auto w-full rounded-lg object-cover"
          />
        </div>
        <div className="flex flex-col gap-8">
          <p className={eyebrowClass}>{aboutPage.eyebrow}</p>
          <h1
            id="about-heading"
            className="font-display text-display-xl font-medium text-text-primary"
          >
            {profile.aboutMe.heading}
          </h1>
          {profile.aboutMe.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-body-lg text-text-secondary">
              {paragraph}
            </p>
          ))}
          <div className="flex flex-col gap-4 rounded-lg border border-subtle bg-surface p-6 md:p-8">
            <h2 className="font-display text-heading-md font-medium text-text-primary">
              {profile.whoAmI.heading}
            </h2>
            <ul className="flex flex-col gap-3">
              {profile.whoAmI.paragraphs.map((line) => (
                <li key={line} className="text-text-secondary">
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Origin story timeline */}
      <section
        aria-labelledby="origin-heading"
        className="border-t border-subtle py-[var(--space-section)]"
      >
        <div className="container-editorial grid gap-10 lg:grid-cols-[1fr_2fr]">
          <div className="flex flex-col gap-3">
            <p className={eyebrowClass}>{aboutPage.originEyebrow}</p>
            <h2 id="origin-heading" className={sectionHeadingClass}>
              {profile.careerStart.heading}
            </h2>
          </div>
          <ol className="flex flex-col border-l border-strong">
            {profile.careerStart.paragraphs.map((paragraph, index) => (
              <li key={paragraph} className="relative flex flex-col gap-2 pb-10 pl-8 last:pb-0">
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 -left-[5px] size-2.5 rounded-pill bg-clay"
                />
                <span className="font-mono text-mono-sm uppercase text-text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="text-body-lg text-text-secondary">{paragraph}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Philosophy & hobbies */}
      <section
        aria-labelledby="philosophy-heading"
        className="border-t border-subtle py-[var(--space-section)]"
      >
        <div className="container-editorial flex flex-col gap-10">
          <p className={eyebrowClass}>{aboutPage.philosophyEyebrow}</p>
          <div className="grid gap-12 lg:grid-cols-2">
            <div className="flex flex-col gap-6">
              <h2 id="philosophy-heading" className={sectionHeadingClass}>
                {profile.philosophy.heading}
              </h2>
              {profile.philosophy.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="font-display text-heading-md text-text-primary italic"
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="flex flex-col gap-6">
              <h2 className={sectionHeadingClass}>{profile.hobbies.heading}</h2>
              {profile.hobbies.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-body-lg text-text-secondary">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tools */}
      <section
        aria-labelledby="tools-heading"
        className="border-t border-subtle py-[var(--space-section)]"
      >
        <div className="container-editorial flex flex-col gap-10">
          <div className="flex flex-col gap-3">
            <p className={eyebrowClass}>{aboutPage.craftEyebrow}</p>
            <h2 id="tools-heading" className={sectionHeadingClass}>
              {profile.tools.heading}
            </h2>
          </div>
          {profile.tools.paragraphs.map((paragraph) => (
            <p key={paragraph} className="max-w-4xl text-body-lg text-text-secondary">
              {paragraph}
            </p>
          ))}
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {profile.tools.items.map((tool) => (
              <li
                key={tool.name}
                className="flex flex-col gap-2 rounded-lg border border-subtle bg-surface p-6"
              >
                <h3 className="text-heading-sm font-semibold text-text-primary">{tool.name}</h3>
                <p className="text-text-secondary">{tool.usage}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Full 10-skill matrix */}
      <section
        aria-labelledby="skills-heading"
        className="border-t border-subtle py-[var(--space-section)]"
      >
        <div className="container-editorial flex flex-col gap-12">
          <div className="flex flex-col gap-3">
            <p className={eyebrowClass}>{aboutPage.skillsEyebrow}</p>
            <h2 id="skills-heading" className={sectionHeadingClass}>
              {skillsHeading}
            </h2>
          </div>
          {skillGroups.map((group) => (
            <div key={group.id} className="flex flex-col gap-6">
              <h3 className="text-heading-sm font-semibold text-text-primary">{group.label}</h3>
              <ul className="grid gap-4 md:grid-cols-2">
                {skills
                  .filter((skill) => skill.group === group.id)
                  .map((skill) => (
                    <li
                      key={skill.id}
                      className="flex flex-col gap-3 rounded-lg border border-subtle bg-surface p-6"
                    >
                      <h4 className="font-display text-heading-md font-medium text-text-primary">
                        {skill.title}
                      </h4>
                      <p className="text-text-secondary">{skill.description}</p>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Resume & contact strip */}
      <section
        aria-labelledby="about-closing-heading"
        className="border-t border-subtle py-[var(--space-section)]"
      >
        <div className="container-editorial flex flex-col items-start gap-6">
          <p className={eyebrowClass}>{aboutPage.closing.eyebrow}</p>
          <h2 id="about-closing-heading" className={sectionHeadingClass}>
            {aboutPage.closing.heading}
          </h2>
          <div className="flex flex-wrap gap-4">
            <a
              href={site.resume.href}
              download={site.resume.fileName}
              className={cn(buttonVariants({ variant: "default" }), ctaClass)}
            >
              {site.resume.label}
              <Download aria-hidden="true" />
            </a>
            <Link
              href={aboutPage.closing.contactCta.href}
              className={cn(buttonVariants({ variant: "outline" }), ctaClass)}
            >
              {aboutPage.closing.contactCta.label}
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
