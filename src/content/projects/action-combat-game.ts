import type { ProjectCaseStudy } from "@/content/types";

/*
 * Copy is ported from legacy `index.html` (project card) and
 * `pages/ac-page.html`, proofread for grammar and spelling (user approved).
 * System titles group the 8 legacy system names (user approved); their
 * explanations, media, and the challenges are {{PLACEHOLDER}} tokens.
 */
export const actionCombatGame: ProjectCaseStudy = {
  slug: "action-combat-game",
  title: "Action Combat Game",
  genres: ["Action"],
  date: "2024-04-15",
  dateLabel: "April 15, 2024",
  scope: "Pure C++ / Hybrid combat systems",
  image: {
    src: "/img/project4.png",
    alt: "Action Combat Game gameplay in Unreal Engine: an armoured warrior climbs pale stone steps toward the boss Grux, Guardian of the Gate, with player and boss health bars on screen",
    width: 2881,
    height: 1668,
  },
  video: {
    src: "/vid/proj-action-combat.mp4",
    type: "video/mp4",
    label: "Action Combat Game gameplay footage",
    poster: {
      src: "/img/posters/proj-action-combat.jpg",
      alt: "Action Combat Game gameplay: an armoured warrior with a curved greatsword faces the boss Grux, Guardian of the Gate, on a pale stone arena with health bars on screen",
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
    "I developed this game by following and completing an online course focused on building a game in pure C++ in Unreal Engine. It showcases the fundamentals of how Action Combat mechanics should work.",
  ],
  systems: [
    {
      title: "Lock-On & Box Tracing",
      media: "{{PLACEHOLDER_SYSTEM_MEDIA}}",
      explanation: ["{{PLACEHOLDER_SYSTEM_EXPLANATION}}"],
    },
    {
      title: "Attack Combos & Boss Fights",
      media: "{{PLACEHOLDER_SYSTEM_MEDIA}}",
      explanation: ["{{PLACEHOLDER_SYSTEM_EXPLANATION}}"],
    },
    {
      title: "State Machines & A.I. Behaviors",
      media: "{{PLACEHOLDER_SYSTEM_MEDIA}}",
      explanation: ["{{PLACEHOLDER_SYSTEM_EXPLANATION}}"],
    },
    {
      title: "Health and Stamina System & Environment Building Fundamentals",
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
    "During this project, I learned the capabilities of C++ in Unreal Engine and how powerful it can be to mix C++ with Blueprint Scripting, commonly known as Hybrid Programming.",
  ],
  links: {},
  legacyPath: "/pages/ac-page.html",
};
