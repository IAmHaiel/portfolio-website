import Link from "next/link";

import { homePage } from "@/content/pages";
import { site } from "@/content/site";

/* Phase 1 shell: center reading column only; Phase 3 builds the full Home story. */
export default function Home() {
  return (
    <section
      aria-labelledby="home-heading"
      className="mx-auto flex min-h-dvh w-full max-w-[var(--content-max-w)] flex-col justify-center gap-6 px-[var(--frame-margin)] py-[var(--section-gap)]"
    >
      <h1 id="home-heading" className="text-stage text-text-primary">
        {site.ownerName}
      </h1>
      <p className="text-text-muted">{site.role}</p>
      <p className="flex flex-wrap gap-x-6 gap-y-2">
        <Link
          href={homePage.hero.exploreCta.href}
          className="inline-flex min-h-11 items-center font-medium underline-offset-4 hover:underline"
        >
          {homePage.hero.exploreCta.label}
        </Link>
        <a
          href={site.resume.href}
          download={site.resume.fileName}
          className="inline-flex min-h-11 items-center font-medium underline-offset-4 hover:underline"
        >
          {site.resume.label}
        </a>
      </p>
    </section>
  );
}
