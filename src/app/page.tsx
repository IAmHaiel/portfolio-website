import Link from "next/link";

import { homePage } from "@/content/pages";
import { site } from "@/content/site";

/*
 * DESIGN.md §3.1 Home, DOM layer only: the opener landing state and the first
 * scroll-story section. Everything here is real HTML, readable instantly with
 * WebGL off; Phase 4 layers the particle stage on top.
 */
export default function Home() {
  return (
    <>
      <section
        aria-labelledby="home-heading"
        className="mx-auto flex min-h-dvh w-full max-w-[var(--content-max-w)] flex-col justify-center gap-4 px-[var(--frame-margin)] py-[var(--section-gap)]"
      >
        <h1 id="home-heading" className="text-stage text-text-primary">
          {homePage.landing.heading}
        </h1>
        <p className="text-text-muted">{site.role}</p>
      </section>

      <section
        aria-labelledby="gallery-heading"
        className="mx-auto flex min-h-dvh w-full max-w-[var(--content-max-w)] flex-col justify-center gap-4 px-[var(--frame-margin)] py-[var(--section-gap)]"
      >
        <h2 id="gallery-heading" className="text-stage text-text-primary">
          {homePage.gallery.heading}
        </h2>
        <p className="text-frame text-text-muted">{homePage.gallery.yearRange}</p>
        <p>{homePage.gallery.craftStatement}</p>
        <Link
          href={homePage.gallery.cta.href}
          className="-ml-2 inline-flex min-h-11 w-fit items-center rounded-pill px-2 font-medium transition-colors duration-[var(--dur-fast)] ease-ui hover:bg-pill-hover"
        >
          {homePage.gallery.cta.label}
          <span aria-hidden="true">&nbsp;→</span>
        </Link>
      </section>
    </>
  );
}
