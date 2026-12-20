import type { Metadata } from "next";

import { WorkGallery } from "@/components/work/work-gallery";
import { projectMetaLabels, workPage } from "@/content/pages";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: workPage.meta.title,
  description: workPage.meta.description,
};

export default function WorkPage() {
  return (
    <div className="container-editorial flex flex-col gap-12 py-[var(--space-section)]">
      <header className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-4">
          <p className="font-mono text-mono-sm uppercase text-text-muted">
            {workPage.intro.eyebrow}
          </p>
          <h1 className="font-display text-display-xl font-medium text-text-primary">
            {workPage.intro.heading}
          </h1>
          <p className="max-w-2xl text-body-lg text-text-secondary wrap-anywhere">
            {workPage.intro.body}
          </p>
        </div>
        <p className="flex items-baseline gap-3 font-mono text-mono-sm uppercase text-text-muted">
          <span className="font-display text-display-lg text-text-primary normal-case">
            {String(projects.length).padStart(2, "0")}
          </span>
          {workPage.intro.countLabel}
        </p>
      </header>

      <WorkGallery
        projects={projects}
        filters={workPage.filters}
        filtersLabel={workPage.filtersLabel}
        resultsAnnouncement={workPage.resultsAnnouncement}
        viewProjectLabel={workPage.viewProjectLabel}
        metaLabels={projectMetaLabels}
      />
    </div>
  );
}
