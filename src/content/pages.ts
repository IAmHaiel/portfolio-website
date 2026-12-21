import { profile } from "@/content/about";
import { projects } from "@/content/projects";
import type {
  AboutPageContent,
  HeroMediaLabels,
  HomePageContent,
  NotFoundContent,
  OgImageContent,
  ProjectTemplateContent,
  WorkPageContent,
} from "@/content/types";

/*
 * Page-level copy for the Phase 3 routes.
 * Sources:
 * - Home gallery headline, year range, template sections, 404 heading:
 *   DESIGN.md §3.
 * - Home landing heading: legacy `index.html` hero (via `profile`).
 * - Meta descriptions: composed only from facts already in `src/content/`.
 * Copy with no source is a {{PLACEHOLDER}} token: replace every token with
 * real copy before launch.
 */

export const homePage: HomePageContent = {
  landing: {
    heading: profile.hero.greeting,
  },
  gallery: {
    heading: "This way to the gallery",
    yearRange: "2023 — Present",
    craftStatement: "{{PLACEHOLDER_HOME_CRAFT_STATEMENT}}",
    cta: { label: "Explore Work", href: "/work" },
  },
  stage: {
    skipIntroLabel: "Skip intro",
  },
};

export const workPage: WorkPageContent = {
  meta: {
    title: "Work",
    description: `Game projects by John Angelo Mikhail A. Reveche: ${projects
      .map((project) => project.title)
      .join(", ")}.`,
  },
  heading: "Work",
};

export const projectTemplate: ProjectTemplateContent = {
  backLink: { label: "Back to Work", href: "/work" },
  atAGlanceHeading: "At a glance",
  atAGlanceLabels: {
    role: "Role",
    teamSize: "Team Size",
    duration: "Duration",
    engine: "Engine / Version",
    language: "Language",
    status: "Status",
  },
  statusValues: {
    ongoing: "In development",
    completed: "Completed",
  },
  summaryHeading: "Summary",
  systemsHeading: "Systems breakdown",
  challengesHeading: "Challenges & solutions",
  challengeLabel: "Challenge",
  solutionLabel: "Solution",
  learningsHeading: "Results & learnings",
  linksHeading: "Links",
  linkLabels: {
    build: "Build",
    repository: "Repository",
    devlog: "Devlog",
  },
  noLinks: "{{PLACEHOLDER_PROJECT_LINKS}}",
  paginationLabel: "More projects",
  previousLabel: "Previous",
  nextLabel: "Next",
};

export const heroMediaLabels: HeroMediaLabels = {
  play: "Play video",
  pause: "Pause video",
  videoFallback: "Your browser does not support embedded video.",
};

export const aboutPage: AboutPageContent = {
  meta: {
    title: "About",
    description:
      "About John Angelo Mikhail A. Reveche, an Independent Game Developer based in the Philippines.",
  },
  skillsHeading: "Skills",
  linksHeading: "Résumé & Links",
  emailLabel: "Email",
};

export const notFoundPage: NotFoundContent = {
  meta: {
    title: "Off the navmesh",
    description: "404 — Off the navmesh. This page does not exist.",
  },
  heading: "404 — Off the navmesh",
  primaryCta: { label: "Return to Origin", href: "/" },
  secondaryCta: { label: "Browse Work", href: "/work" },
};

export const ogImage: OgImageContent = {
  alt: "REV. — Portfolio of John Angelo Mikhail A. Reveche, Independent Game & Software Developer",
};
