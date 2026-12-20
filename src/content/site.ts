import type { NavItem, Site, SocialLink, WorkGroup } from "@/content/types";

const nav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
];

/* DESIGN.md §3.2 confirmed groupings, combat/gameplay systems first. */
const workGroups: WorkGroup[] = [
  {
    id: "games",
    label: "Games — HAYL Entertainment",
    items: [
      { label: "Bringer of Light", href: "/work/bringer-of-light" },
      { label: "Action Combat Game", href: "/work/action-combat-game" },
      { label: "Simple Shooting Game", href: "/work/simple-shooting-game" },
      { label: "Tank Attack", href: "/work/tank-attack" },
    ],
  },
  {
    id: "web-backend",
    label: "Other work — Web & Backend",
    items: [],
  },
];

const socials: SocialLink[] = [
  {
    platform: "github",
    label: "GitHub",
    href: "https://github.com/TheKhayll",
  },
  {
    platform: "linkedin",
    label: "LinkedIn",
    href: "https://linkedin.com/in/john-angelo-mikhail-reveche",
  },
  {
    platform: "facebook",
    label: "Facebook",
    href: "https://facebook.com/mikhhayl",
  },
];

export const site: Site = {
  brand: "REV.",
  tagline: "Crafting and Reforging your Imaginations to life.",
  ownerName: "John Angelo Mikhail A. Reveche",
  displayName: "John Angelo Mikhail Reveche",
  role: "Gameplay Programmer — Unreal Engine, C++",
  location: "Metro Manila, Philippines",
  email: "{{EMAIL}}",
  availability: "Open to gameplay programming roles",
  affiliation: "{{CURRENT_AFFILIATION}}",
  taglineLines: ["{{TAGLINE_LINE_1}}", "{{TAGLINE_LINE_2}}"],
  nav,
  workGroups,
  frameLabels: {
    nav: "Primary",
    email: "Email",
    resume: "Résumé",
    menuOpen: "Menu",
    menuClose: "Close",
  },
  socials,
  resume: {
    label: "Download Resume",
    href: "/doc/Reveche-Resume.pdf",
    fileName: "Reveche-Resume.pdf",
  },
  copyright: "© 2025 Mikhail Reveche. All rights reserved.",
  seo: {
    defaultTitle: "REV. | Portfolio",
    titleTemplate: "%s | REV.",
    description: "Crafting and Reforging your Imaginations to life.",
  },
};
