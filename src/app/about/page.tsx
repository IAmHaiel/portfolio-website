import type { Metadata } from "next";
import Image from "next/image";

import { profile } from "@/content/about";
import { aboutPage } from "@/content/pages";
import { site } from "@/content/site";
import { skillGroups, skills } from "@/content/skills";
import type { ImageAsset, ProseSection } from "@/content/types";

export const metadata: Metadata = {
  title: aboutPage.meta.title,
  description: aboutPage.meta.description,
};

const sectionHeadingClass = "text-section text-text-primary";

const linkClass =
  "underline-offset-4 transition-colors duration-[var(--dur-fast)] ease-ui hover:text-text-primary hover:underline";

function Portrait({ image, preload = false }: { image: ImageAsset; preload?: boolean }) {
  return (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      sizes="320px"
      preload={preload}
      className="h-auto w-full max-w-xs rounded-media"
    />
  );
}

function StorySection({ id, section }: { id: string; section: ProseSection }) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-4">
      <h2 id={id} className={sectionHeadingClass}>
        {section.heading}
      </h2>
      {section.paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </section>
  );
}

/*
 * DESIGN.md §3.4 About: center-column short story, skills grouped by
 * Engine / Languages / Tools (+ Disciplines), then Résumé, Email, and socials.
 * Open typography and whitespace only: no cards or borders.
 */
export default function AboutPage() {
  return (
    <article
      aria-labelledby="about-heading"
      className="mx-auto flex w-full max-w-[var(--content-max-w)] flex-col gap-[var(--section-gap)] px-[var(--frame-margin)] py-[var(--section-gap)]"
    >
      <header className="flex flex-col gap-4">
        <h1 id="about-heading" className="text-stage text-text-primary">
          {profile.hero.greeting}
        </h1>
        <p className="text-text-muted">
          {profile.hero.roleLine.prefix} {profile.hero.roleLine.emphasis}
        </p>
        <p>{profile.hero.intro}</p>
        <p className="text-text-muted">{site.availability}</p>
        <Portrait image={profile.hero.portrait} preload />
      </header>

      <section aria-labelledby="about-me" className="flex flex-col gap-4">
        <h2 id="about-me" className={sectionHeadingClass}>
          {profile.aboutMe.heading}
        </h2>
        {profile.aboutMe.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <Portrait image={profile.aboutMe.portrait} />
      </section>

      <StorySection id="who-am-i" section={profile.whoAmI} />
      <StorySection id="career-start" section={profile.careerStart} />
      <StorySection id="philosophy" section={profile.philosophy} />
      <StorySection id="hobbies" section={profile.hobbies} />
      <StorySection id="tools" section={profile.tools} />

      <section aria-labelledby="skills" className="flex flex-col gap-10">
        <h2 id="skills" className={sectionHeadingClass}>
          {aboutPage.skillsHeading}
        </h2>
        {skillGroups.map((group) => {
          const groupSkills = skills.filter((skill) => skill.group === group.id);

          return (
            <section key={group.id} aria-labelledby={`skills-${group.id}`} className="flex flex-col gap-4">
              <h3 id={`skills-${group.id}`} className="text-frame font-medium text-text-muted">
                {group.label}
              </h3>
              {group.items.length > 0 ? (
                <ul className="flex flex-col gap-1">
                  {group.items.map((item) => (
                    <li key={item.name}>
                      <span className="font-medium text-text-primary">{item.name}</span>
                      {item.detail ? <span className="text-text-muted"> — {item.detail}</span> : null}
                    </li>
                  ))}
                </ul>
              ) : null}
              {groupSkills.length > 0 ? (
                <dl className="flex flex-col gap-4">
                  {groupSkills.map((skill) => (
                    <div key={skill.id} className="flex flex-col gap-1">
                      <dt className="font-medium text-text-primary">{skill.title}</dt>
                      <dd className="text-text-muted">{skill.description}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}
            </section>
          );
        })}
      </section>

      <section aria-labelledby="about-links" className="flex flex-col gap-4">
        <h2 id="about-links" className={sectionHeadingClass}>
          {aboutPage.linksHeading}
        </h2>
        <p>
          <a href={site.resume.href} download={site.resume.fileName} className={linkClass}>
            {site.resume.label}
          </a>
          <span aria-hidden="true"> · </span>
          <a href={`mailto:${site.email}`} className={linkClass}>
            {aboutPage.emailLabel}
          </a>
          {site.socials.map((social) => (
            <span key={social.platform}>
              <span aria-hidden="true"> · </span>
              <a href={social.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                {social.label}
              </a>
            </span>
          ))}
        </p>
        <p className="text-frame-sub text-text-muted">{site.copyright}</p>
      </section>
    </article>
  );
}
