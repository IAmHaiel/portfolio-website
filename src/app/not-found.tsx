import type { Metadata } from "next";
import Link from "next/link";

import { notFoundPage } from "@/content/pages";

export const metadata: Metadata = {
  title: notFoundPage.meta.title,
  description: notFoundPage.meta.description,
};

const linkClass =
  "inline-flex min-h-11 items-center font-medium underline-offset-4 hover:underline";

/* Phase 1 shell: static text + return links; Phase 3/4 add the 404 copy and particle stage. */
export default function NotFound() {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="mx-auto flex min-h-dvh w-full max-w-[var(--content-max-w)] flex-col justify-center gap-6 px-[var(--frame-margin)] py-[var(--section-gap)]"
    >
      <p className="text-text-muted">{notFoundPage.eyebrow}</p>
      <h1 id="not-found-heading" className="text-stage text-text-primary">
        {notFoundPage.heading}
      </h1>
      <p className="text-text-muted">{notFoundPage.message}</p>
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
