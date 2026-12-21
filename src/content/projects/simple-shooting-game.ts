import type { ProjectCaseStudy } from "@/content/types";

/*
 * Copy is ported from legacy `index.html` (project card) and
 * `pages/ssg-page.html`, proofread for grammar and spelling (user approved).
 * System titles group the 7 legacy system names (user approved); their
 * explanations, media, and the challenges are {{PLACEHOLDER}} tokens.
 */
export const simpleShootingGame: ProjectCaseStudy = {
  slug: "simple-shooting-game",
  title: "Simple Shooting Game",
  genres: ["Third-Person Shooter"],
  date: "2024-02-04",
  dateLabel: "February 4, 2024",
  scope: "Hybrid Blueprint + C++ third-person shooter",
  image: {
    src: "/img/project8.png",
    alt: "Simple Shooting Game gameplay in Unreal Engine: an over-the-shoulder view of an armoured soldier with glowing cyan details aiming a rifle down a bright sci-fi corridor",
    width: 2881,
    height: 1668,
  },
  video: {
    src: "/vid/proj.shooter.mp4",
    type: "video/mp4",
    label: "Simple Shooting Game gameplay footage",
    poster: {
      src: "/img/posters/proj-shooter.jpg",
      alt: "Simple Shooting Game gameplay: an armoured soldier with glowing cyan details moves through a dark sci-fi corridor, aiming a red rifle",
      width: 1280,
      height: 720,
    },
  },
  atAGlance: {
    role: "{{PLACEHOLDER_ROLE}}",
    teamSize: "{{PLACEHOLDER_TEAM_SIZE}}",
    duration: "{{PLACEHOLDER_DURATION}}",
    engine: "Unreal Engine 4",
    language: "C++, Blueprints",
    status: "completed",
  },
  summary: [
    "I developed this game while studying hybrid programming in Unreal Engine, which mixes Blueprint Scripting with traditional C++ programming. It showcases the essentials of a simple shooting game: Movement, Animation Syncing, Combat, Bullet Tracing, and Internal Sound Design.",
  ],
  systems: [
    {
      title: "Aiming & Line-Trace Shooting",
      media: "{{PLACEHOLDER_SYSTEM_MEDIA}}",
      explanation: ["{{PLACEHOLDER_SYSTEM_EXPLANATION}}"],
    },
    {
      title: "A.I. Navigation and Behaviors",
      media: "{{PLACEHOLDER_SYSTEM_MEDIA}}",
      explanation: ["{{PLACEHOLDER_SYSTEM_EXPLANATION}}"],
    },
    {
      title: "Health System & Directional Movement",
      media: "{{PLACEHOLDER_SYSTEM_MEDIA}}",
      explanation: ["{{PLACEHOLDER_SYSTEM_EXPLANATION}}"],
    },
    {
      title: "Sound Design & Environment Design",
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
    "While developing it, I applied the concepts of Hybrid Programming, and it made me realize that Hybrid Programming is the development style I want to focus on in Unreal Engine, since it is much easier and lets me scale and optimize the game whenever needed.",
  ],
  links: {},
  legacyPath: "/pages/ssg-page.html",
};
