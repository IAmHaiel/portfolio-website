import type { ImageAsset, Project, ShowreelContent } from "@/content/types";

/*
 * Copy is ported from legacy `index.html` (project cards, lines 258-306)
 * and `legacy/pages/*.html` (detail pages), proofread for grammar and spelling
 * (user approved). The final paragraph of each legacy detail page listed the
 * implemented systems; those are split into `systems`.
 * Order matches the legacy home page.
 * Video posters are frames extracted from each source video with ffmpeg.
 */

const bringerOfLightImage: ImageAsset = {
  src: "/img/project1.png",
  alt: "Bringer of Light title card over a low-poly village with green trees, brown wooden houses, and a dirt path, with the Hayl Entertainment logo above the title",
  width: 815,
  height: 622,
};

const tankAttackImage: ImageAsset = {
  src: "/img/project3.png",
  alt: "Tank Attack gameplay in Unreal Engine: a blue toy-style tank on a grey checkered test grid facing four red-lit enemy turrets beside a small fortification",
  width: 2881,
  height: 1668,
};

const actionCombatImage: ImageAsset = {
  src: "/img/project4.png",
  alt: "Action Combat Game gameplay in Unreal Engine: an armoured warrior climbs pale stone steps toward the boss Grux, Guardian of the Gate, with player and boss health bars on screen",
  width: 2881,
  height: 1668,
};

const simpleShootingImage: ImageAsset = {
  src: "/img/project8.png",
  alt: "Simple Shooting Game gameplay in Unreal Engine: an over-the-shoulder view of an armoured soldier with glowing cyan details aiming a rifle down a bright sci-fi corridor",
  width: 2881,
  height: 1668,
};

export const projects: Project[] = [
  {
    slug: "bringer-of-light",
    title: "Bringer of Light",
    genres: ["Action-RPG", "Adventure", "Story-Driven"],
    engine: "Unreal Engine 5",
    date: "2023-11-11",
    dateLabel: "November 11, 2023",
    status: "ongoing",
    summary:
      "An ongoing game I am currently developing: a Third-Person, Story-Driven Action-RPG Adventure. The main story centers on discovering Ahon's existence, and throughout his adventures he uncovers the truth about his goal in the labyrinth world.",
    body: [
      "An ongoing game I am currently developing: a Third-Person, Story-Driven Action-RPG Adventure. The main story centers on discovering Ahon's existence, and throughout his adventures he uncovers the truth about his goal in the labyrinth world.",
      "This game is still in active development, and major revisions are being made before its full release. It is the project I am most ambitious about, which is why so many elements are being implemented in it. It is inspired by Genshin Impact and God of War in some of its graphical design and gameplay.",
    ],
    systems: [],
    image: bringerOfLightImage,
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
    legacyPath: "/pages/bol-page.html",
  },
  {
    slug: "tank-attack",
    title: "Tank Attack",
    genres: ["Top-Down Action"],
    engine: "Unreal Engine 4",
    date: "2024-09-15",
    dateLabel: "September 15, 2024",
    status: "completed",
    summary:
      "A short game I built by following an online course to grasp the fundamentals of Components, A.I., Movement, and Line Tracing.",
    body: [
      "A short game I built by following an online course to grasp the fundamentals of Components, A.I., Movement, and Line Tracing.",
      "I developed this game to understand the fundamentals of Game Design and which tools to use to stay on the right track during development.",
    ],
    systems: [
      "A.I. Tracking",
      "Pivot Animation",
      "Line Tracing",
      "Projectiles",
      "Damage System",
    ],
    image: tankAttackImage,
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
    legacyPath: "/pages/ta-page.html",
  },
  {
    slug: "action-combat-game",
    title: "Action Combat Game",
    genres: ["Action"],
    engine: "Unreal Engine 4",
    date: "2024-04-15",
    dateLabel: "April 15, 2024",
    status: "completed",
    summary:
      "I developed this game by following and completing an online course focused on building a game in pure C++ in Unreal Engine. It showcases the fundamentals of how Action Combat mechanics should work.",
    body: [
      "I developed this game by following and completing an online course focused on building a game in pure C++ in Unreal Engine. It showcases the fundamentals of how Action Combat mechanics should work.",
      "During this project, I learned the capabilities of C++ in Unreal Engine and how powerful it can be to mix C++ with Blueprint Scripting, commonly known as Hybrid Programming.",
    ],
    systems: [
      "Lock-On",
      "Box Tracing",
      "Attack Combos",
      "Boss Fights",
      "State Machines",
      "A.I. Behaviors",
      "Health and Stamina System",
      "Environment Building Fundamentals",
    ],
    image: actionCombatImage,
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
    legacyPath: "/pages/ac-page.html",
  },
  {
    slug: "simple-shooting-game",
    title: "Simple Shooting Game",
    genres: ["Third-Person Shooter"],
    engine: "Unreal Engine 4",
    date: "2024-02-04",
    dateLabel: "February 4, 2024",
    status: "completed",
    summary:
      "I developed this game while studying hybrid programming in Unreal Engine, which mixes Blueprint Scripting with traditional C++ programming. It showcases the essentials of a simple shooting game: Movement, Animation Syncing, Combat, Bullet Tracing, and Internal Sound Design.",
    body: [
      "I developed this game while studying hybrid programming in Unreal Engine, which mixes Blueprint Scripting with traditional C++ programming. It showcases the essentials of a simple shooting game: Movement, Animation Syncing, Combat, Bullet Tracing, and Internal Sound Design.",
      "While developing it, I applied the concepts of Hybrid Programming, and it made me realize that Hybrid Programming is the development style I want to focus on in Unreal Engine, since it is much easier and lets me scale and optimize the game whenever needed.",
    ],
    systems: [
      "Aiming",
      "Line-Trace Shooting",
      "A.I. Navigation and Behaviors",
      "Health System",
      "Sound Design",
      "Environment Design",
      "Directional Movement",
    ],
    image: simpleShootingImage,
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
    legacyPath: "/pages/ssg-page.html",
  },
];

export const projectsHeading = "My Projects";

/** Ambient muted gameplay reel shown on Home (legacy `index.html` line 248). */
export const showreel: ShowreelContent = {
  video: {
    src: "/vid/compilation.mp4",
    type: "video/mp4",
    label: "Compilation reel of gameplay footage from REV. projects",
    poster: {
      src: "/img/posters/compilation.jpg",
      alt: "Gameplay reel still: an armoured warrior with a curved sword crosses an ornate stone boss arena toward the boss Grux, Guardian of the Gate",
      width: 1280,
      height: 720,
    },
  },
};
