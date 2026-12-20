import type { Metadata } from "next";

import { profile } from "@/content/about";
import { aboutPage } from "@/content/pages";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: aboutPage.meta.title,
  description: aboutPage.meta.description,
};

/* Phase 1 shell: short story + résumé; Phase 3 builds the full About page. */
export default function AboutPage() {
  return (
    <section
      aria-labelledby="about-heading"
      className="mx-auto flex w-full max-w-[var(--content-max-w)] flex-col gap-6 px-[var(--frame-margin)] py-[var(--section-gap)]"
    >
      <h1 id="about-heading" className="text-stage text-text-primary">
        {profile.aboutMe.heading}
      </h1>
      {profile.aboutMe.paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      <a
        href={site.resume.href}
        download={site.resume.fileName}
        className="inline-flex min-h-11 w-fit items-center font-medium underline-offset-4 hover:underline"
      >
        {site.resume.label}
      </a>
    </section>
  );
}
