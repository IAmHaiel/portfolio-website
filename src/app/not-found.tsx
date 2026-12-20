import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { LabyrinthLantern } from "@/components/not-found/labyrinth-lantern";
import { buttonVariants } from "@/components/ui/button";
import { notFoundPage } from "@/content/pages";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: notFoundPage.meta.title,
  description: notFoundPage.meta.description,
};

export default function NotFound() {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="relative isolate flex min-h-[calc(100svh-4rem)] items-center overflow-hidden"
    >
      {/* Lantern glow over a faint labyrinth grid: follows pointer, Tab focus and arrow keys */}
      <LabyrinthLantern />
      <div className="container-editorial flex flex-col items-start gap-6 py-16">
        <p className="font-mono text-mono-sm uppercase text-text-muted">{notFoundPage.eyebrow}</p>
        <h1
          id="not-found-heading"
          className="font-display text-display-xl font-medium text-text-primary"
        >
          {notFoundPage.heading}
        </h1>
        <p className="max-w-xl text-body-lg text-text-secondary">{notFoundPage.message}</p>
        <div className="flex flex-wrap gap-4">
          <Link
            href={notFoundPage.primaryCta.href}
            className={cn(buttonVariants({ variant: "default" }), "h-11 rounded-pill px-6 text-sm")}
          >
            {notFoundPage.primaryCta.label}
          </Link>
          <Link
            href={notFoundPage.secondaryCta.href}
            className={cn(buttonVariants({ variant: "outline" }), "h-11 rounded-pill px-6 text-sm")}
          >
            {notFoundPage.secondaryCta.label}
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
