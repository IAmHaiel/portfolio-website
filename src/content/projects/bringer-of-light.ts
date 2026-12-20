import type { ProjectCaseStudy } from "@/content/types";

/*
 * Copy is ported from legacy `index.html` (project card) and
 * `pages/bol-page.html`, proofread for grammar and spelling (user approved).
 * The legacy site listed no systems for this project, so the breakdown,
 * challenges, and learnings are {{PLACEHOLDER}} tokens until supplied.
 */
export const bringerOfLight: ProjectCaseStudy = {
  slug: "bringer-of-light",
  title: "Bringer of Light",
  genres: ["Action-RPG", "Adventure", "Story-Driven"],
  date: "2023-11-11",
  dateLabel: "November 11, 2023",
  scope: "Ongoing Action-RPG flagship",
  image: {
    src: "/img/project1.png",
    alt: "Bringer of Light title card over a low-poly village with green trees, brown wooden houses, and a dirt path, with the Hayl Entertainment logo above the title",
    width: 815,
    height: 622,
  },
  video: {
    src: "/vid/proj-1.mp4",
    type: "video/mp4",
    label: "Bringer of Light gameplay footage",
    poster: {
      src: "/img/posters/proj-1.jpg",
      alt: "Bringer of Light gameplay: a white-haired hero in a red scarf unleashes a swirling cyan wind attack in a low-poly forest clearing, with ability icons and health bars on screen",
      width: 1280,
      height: 720,
    },
  },
  atAGlance: {
    role: "{{PLACEHOLDER_ROLE}}",
    teamSize: "{{PLACEHOLDER_TEAM_SIZE}}",
    duration: "{{PLACEHOLDER_DURATION}}",
    engine: "Unreal Engine 5",
    language: "{{PLACEHOLDER_LANGUAGE}}",
    status: "ongoing",
  },
  summary: [
    "An ongoing game I am currently developing: a Third-Person, Story-Driven Action-RPG Adventure. The main story centers on discovering Ahon's existence, and throughout his adventures he uncovers the truth about his goal in the labyrinth world.",
    "This game is still in active development, and major revisions are being made before its full release. It is the project I am most ambitious about, which is why so many elements are being implemented in it. It is inspired by Genshin Impact and God of War in some of its graphical design and gameplay.",
  ],
  systems: [
    {
      title: "{{PLACEHOLDER_SYSTEM_1_TITLE}}",
      media: "{{PLACEHOLDER_SYSTEM_1_MEDIA}}",
      explanation: ["{{PLACEHOLDER_SYSTEM_1_EXPLANATION}}"],
    },
    {
      title: "{{PLACEHOLDER_SYSTEM_2_TITLE}}",
      media: "{{PLACEHOLDER_SYSTEM_2_MEDIA}}",
      explanation: ["{{PLACEHOLDER_SYSTEM_2_EXPLANATION}}"],
    },
  ],
  challenges: [
    {
      challenge: "{{PLACEHOLDER_CHALLENGE}}",
      solution: "{{PLACEHOLDER_SOLUTION}}",
    },
  ],
  learnings: ["{{PLACEHOLDER_LEARNINGS}}"],
  links: {},
  legacyPath: "/pages/bol-page.html",
};
