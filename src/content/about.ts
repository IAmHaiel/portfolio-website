import type { Profile } from "@/content/types";

/*
 * Copy is ported from the legacy `index.html` (hero lines 39-47,
 * about lines 93-136), proofread for grammar and spelling (user approved).
 * Line breaks (`<br>`) became separate array entries.
 */

const philosophyQuote =
  "Games are works of art. They are crafted through the hands and minds of those who dream to see and feel the world that comes from the depths of their feelings and imagination. A game is not just a game; it is a complex system of creativity and expression.";

export const profile: Profile = {
  hero: {
    greeting: "Hi, I'm John Angelo Mikhail Reveche",
    roleLine: { prefix: "I'm an", emphasis: "Independent Game Developer" },
    intro:
      "I am dedicated to crafting immersive, entertaining, and story-driven worlds through imagination. Every project I create combines Technology, Story, and Creativity, tied together to form a complete imaginary world where players can connect.",
    portrait: {
      src: "/img/rev-2.jpg",
      alt: "John Angelo Mikhail Reveche, a young man with dark wavy hair in a black polo shirt and red lanyard, looking into the camera with a calm expression",
      width: 1080,
      height: 1080,
    },
  },
  aboutMe: {
    heading: "About Me",
    paragraphs: [
      "Hi, I'm John Angelo Mikhail A. Reveche, an Independent Game Developer based in the Philippines who is passionate about creating Action, Adventure, Story-Driven, Strategy, and, most of all, Role-Playing Games. My main focus is creating games that are entertaining to play, with immersive storylines, breathtaking environments, and meaningful, expressive music. With all of these combined, I create games that keep players closely in touch with my craft.",
    ],
    portrait: {
      src: "/img/rev.jpg",
      alt: "John Angelo Mikhail Reveche smiling at the camera, wearing a black polo shirt with white collar stripes and a red university lanyard",
      width: 1080,
      height: 1080,
    },
  },
  whoAmI: {
    heading: "Who Am I?",
    paragraphs: [
      "I live with my parents in Caloocan City, Metro Manila, Philippines.",
      "I am a student at the Polytechnic University of the Philippines, Quezon City Branch.",
      "I am pursuing a Bachelor of Science in Information Technology.",
      "I primarily work solo in Game Development.",
    ],
  },
  careerStart: {
    heading: "How Did My Game Development Career Start?",
    paragraphs: [
      "It started because of my father. He introduced me to games such as Plants vs. Zombies and Angry Birds when I was a child, and my imagination for creating my own game fantasies sprouted as I made my own toys out of paper.",
      "My interest and skills grew in my teenage years, when I explored software development and discovered that I could develop my own games with game engines like Unity, Unreal Engine, and Godot.",
      "I started by creating a simple text-based game in the Batch programming language, and later decided I wanted to create 3D games, so I went with Unreal Engine 4.",
    ],
  },
  philosophy: {
    heading: "My Philosophy",
    paragraphs: [
      `My main philosophy in my Game Development career is that "${philosophyQuote}"`,
    ],
    quote: philosophyQuote,
  },
  tools: {
    heading: "Tools I Use",
    paragraphs: [
      "I primarily use Unreal Engine 4.27 for Game Development because of its stability, and because many successful games were created with this version of Epic Games' engine. I use Blender for 3D Modelling and Animation, FL Studio for Music Production and Sound Design, and Photoshop for creating the textures and assets tied to my 3D models, as well as most of the in-game User Interfaces. I use Audacity for voice acting, and Notion/Notion Calendar for tracking tasks and setting project deadlines.",
    ],
    items: [
      { name: "Unreal Engine 4.27", usage: "Game Development" },
      { name: "Blender", usage: "3D Modelling and Animation" },
      { name: "FL Studio", usage: "Music Production and Sound Design" },
      {
        name: "Photoshop",
        usage: "Textures, assets, and User Interfaces",
      },
      { name: "Audacity", usage: "Voice acting" },
      {
        name: "Notion / Notion Calendar",
        usage: "Task tracking and project deadlines",
      },
    ],
  },
  hobbies: {
    heading: "My Hobbies",
    paragraphs: [
      "My hobbies include playing games in genres such as Turn-Based Strategy, Grand Strategy, Action, RPG, Gacha, and Story-Driven games. I also compose music in my free time to practice writing my own scores, and I love observing games as I play them to gather ideas on how they were implemented and structured.",
    ],
  },
};
