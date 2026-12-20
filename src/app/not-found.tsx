import type { Metadata } from "next";
import Link from "next/link";

import { notFoundPage } from "@/content/pages";

export const metadata: Metadata = {
  title: notFoundPage.meta.title,
  description: notFoundPage.meta.description,
};

const linkClass =
  "-ml-2 inline-flex min-h-11 items-center rounded-pill px-2 font-medium transition-colors duration-[var(--dur-fast)] ease-ui hover:bg-pill-hover";

/* DESIGN.md §3.5 static 404: crisp DOM text and return links (Phase 4 adds the particle stage). */
export default function NotFound() {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="mx-auto flex min-h-dvh w-full max-w-[var(--content-max-w)] flex-col justify-center gap-6 px-[var(--frame-margin)] py-[var(--section-gap)]"
    >
      <h1 id="not-found-heading" className="text-stage text-text-primary">
        {notFoundPage.heading}
      </h1>
      <p className="flex flex-wrap gap-x-6 gap-y-2">
        <Link href={notFoundPage.primaryCta.href} className={linkClass}>
          {notFoundPage.primaryCta.label}
        </Link>
        <Link href={notFoundPage.secondaryCta.href} className={linkClass}>
          {notFoundPage.secondaryCta.label}
        </Link>
      </p>
    </section>
  );
}
