import type { NavItem, Site, SocialLink } from "@/content/types";

const nav: NavItem[] = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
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
  role: "Independent Game & Software Developer",
  location: "Metro Manila, Philippines",
  nav,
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
