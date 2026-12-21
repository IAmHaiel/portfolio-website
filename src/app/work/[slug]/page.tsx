import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProjectTemplate } from "@/components/work/project-template";
import { projects } from "@/content/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

function findProjectIndex(slug: string) {
  return projects.findIndex((project) => project.slug === slug);
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects[findProjectIndex(slug)];
  if (!project) {
    return {};
  }
  const description = project.summary[0];
  return {
    title: project.title,
    description,
    openGraph: {
      title: project.title,
      description,
      images: [
        {
          url: project.image.src,
          width: project.image.width,
          height: project.image.height,
          alt: project.image.alt,
        },
      ],
    },
  };
}

/* DESIGN.md §3.3: every project renders through the one shared template. */
export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const index = findProjectIndex(slug);
  if (index === -1) {
    notFound();
  }

  return (
    <ProjectTemplate
      project={projects[index]}
      previous={index > 0 ? projects[index - 1] : undefined}
      next={index < projects.length - 1 ? projects[index + 1] : undefined}
    />
  );
}
