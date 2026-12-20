import type { ProjectCaseStudy } from "@/content/types";

/*
 * Copy is ported from legacy `index.html` (project card) and
 * `pages/ta-page.html`, proofread for grammar and spelling (user approved).
 * System titles group the 5 legacy system names (user approved); their
 * explanations, media, and the challenges are {{PLACEHOLDER}} tokens.
 */
export const tankAttack: ProjectCaseStudy = {
  slug: "tank-attack",
  title: "Tank Attack",
  genres: ["Top-Down Action"],
  date: "2024-09-15",
  dateLabel: "September 15, 2024",
  scope: "Top-down AI & line-tracing action",
  image: {
    src: "/img/project3.png",
    alt: "Tank Attack gameplay in Unreal Engine: a blue toy-style tank on a grey checkered test grid facing four red-lit enemy turrets beside a small fortification",
    width: 2881,
    height: 1668,
  },
  video: {
    src: "/vid/proj-tanks.mp4",
    type: "video/mp4",
    label: "Tank Attack gameplay footage",
    poster: {
      src: "/img/posters/proj-tanks.jpg",
      alt: "Tank Attack gameplay: a blue toy-style tank seen from above on a grey checkered test grid",
      width: 1280,
      height: 720,
    },
  },
  atAGlance: {
    role: "{{PLACEHOLDER_ROLE}}",
    teamSize: "{{PLACEHOLDER_TEAM_SIZE}}",
    duration: "{{PLACEHOLDER_DURATION}}",
    engine: "Unreal Engine 4",
    language: "{{PLACEHOLDER_LANGUAGE}}",
    status: "completed",
  },
  summary: [
    "A short game I built by following an online course to grasp the fundamentals of Components, A.I., Movement, and Line Tracing.",
  ],
  systems: [
    {
      title: "A.I. Tracking & Pivot Animation",
      media: "{{PLACEHOLDER_SYSTEM_MEDIA}}",
      explanation: ["{{PLACEHOLDER_SYSTEM_EXPLANATION}}"],
    },
    {
      title: "Line Tracing & Projectiles",
      media: "{{PLACEHOLDER_SYSTEM_MEDIA}}",
      explanation: ["{{PLACEHOLDER_SYSTEM_EXPLANATION}}"],
    },
    {
      title: "Damage System",
      media: "{{PLACEHOLDER_SYSTEM_MEDIA}}",
      explanation: ["{{PLACEHOLDER_SYSTEM_EXPLANATION}}"],
    },
  ],
  challenges: [
    {
      challenge: "{{PLACEHOLDER_CHALLENGE}}",
      solution: "{{PLACEHOLDER_SOLUTION}}",
    },
  ],
  learnings: [
    "I developed this game to understand the fundamentals of Game Design and which tools to use to stay on the right track during development.",
  ],
  links: {},
  legacyPath: "/pages/ta-page.html",
};
