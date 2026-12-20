import type { Skill, SkillGroup } from "@/content/types";

/*
 * Grouping follows DESIGN.md §3.1 (Act IV). Copy is ported from legacy
 * `index.html` lines 156-234, proofread for grammar and spelling (user approved).
 */

export const skillsHeading = "My Skills";

export const skillGroups: SkillGroup[] = [
  { id: "engineering-systems", label: "Engineering & Systems" },
  { id: "worldbuilding-art", label: "Worldbuilding & Art" },
];

export const skills: Skill[] = [
  {
    id: "programming-proficiency",
    title: "Programming Proficiency",
    description:
      "I have been studying and applying the C family of languages for almost 5 years and am proficient in C, C#, and C++, which I use most of the time when scripting my games in my preferred game engines.",
    group: "engineering-systems",
  },
  {
    id: "music-composition-production",
    title: "Music Composition/Production",
    description:
      "I have studied some Music Theory and apply it in my own games to set the environment, atmosphere, and mood. I usually compose in my free time as a way to relax and as an outlet for my emotions.",
    group: "worldbuilding-art",
  },
  {
    id: "critical-observation",
    title: "Critical Observation",
    description:
      "Whenever I play games, I play them not only for entertainment but also as research, observing how their systems are implemented and how they work behind the curtain. I do this with every game, paying attention to every element present in it.",
    group: "engineering-systems",
  },
  {
    id: "gameplay-design",
    title: "Gameplay Design",
    description:
      "I am experienced in, and continue to learn, building and designing the core mechanics of every game I create, such as Movement, Combat, A.I., and UI Interactions.",
    group: "engineering-systems",
  },
  {
    id: "level-design",
    title: "Level Design",
    description:
      "I enjoy whiteboxing environments before fully implementing their 3D assets. I constantly experiment and apply my Level Design knowledge to keep levels logical and fair.",
    group: "worldbuilding-art",
  },
  {
    id: "storytelling-narrative-design",
    title: "Storytelling and Narrative Design",
    description:
      "I enjoy creating stories from my own experiences and translating them into imaginative worlds. I always aim to make my stories immersive and relatable so they touch players' emotions.",
    group: "worldbuilding-art",
  },
  {
    id: "3d-modelling-texturing",
    title: "3D Modelling and Texturing",
    description:
      "I have been studying and applying 3D Modelling and Texturing for 5 years. While I am still open to improvement, I already know its fundamentals and core concepts.",
    group: "worldbuilding-art",
  },
  {
    id: "animation-rigging",
    title: "Animation and Rigging",
    description:
      "Alongside 3D Modelling, I am also experienced in rigging and animation. Since most of my games are action and fantasy, I apply a lot of motion and animation to my rigged models.",
    group: "worldbuilding-art",
  },
  {
    id: "persistence",
    title: "Persistence",
    description:
      "Even though I regularly face creative blocks, I always persist in finishing my games and making sure each one is crafted exactly as I want it to be.",
    group: "engineering-systems",
  },
  {
    id: "attentive-to-details",
    title: "Attentive to Details",
    description:
      "When developing my games, I focus on the details of every element and take notes so I can fix, remodel, or redesign them to be better or more efficient.",
    group: "engineering-systems",
  },
];
