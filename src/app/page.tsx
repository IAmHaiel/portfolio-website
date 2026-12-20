import Link from "next/link";

import { HomeStage } from "@/components/home/home-stage";
import { homePage } from "@/content/pages";
import { site } from "@/content/site";
import { ParticleStageCanvas } from "@/webgl/particle-stage-canvas";

/*
 * DESIGN.md §3.1 Home. Everything here is real HTML, readable instantly with
 * WebGL off. HomeStage layers the particle stage on top: the opener forms the
 * `REV` emblem above the landing heading (`data-stage-emblem`), and each
 * `data-stage-headline` forms from particles before its DOM text fades in.
 */
export default function Home() {
  return (
    <HomeStage>
      <ParticleStageCanvas />

      <section
        aria-labelledby="home-heading"
        data-stage-emblem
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
        <h2
          id="gallery-heading"
          data-stage-headline
          className="text-stage text-text-primary transition-opacity duration-[var(--dur-slow)] ease-settle data-[stage-state=pending]:opacity-0"
        >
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
    </HomeStage>
  );
}
