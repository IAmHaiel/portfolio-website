import { projects } from "@/content/projects";
import type {
  AboutPageContent,
  ContactPageContent,
  Project,
  HomePageContent,
  NotFoundContent,
  OgImageContent,
  ProjectDetailContent,
  ProjectMetaLabels,
  WorkPageContent,
} from "@/content/types";

/*
 * Page-level copy for the Phase 3 routes (added with user approval).
 * Sources:
 * - Section titles and 404 copy: DESIGN.md §3.
 * - Contact labels, placeholders, "Contact Me", "Send Message", and
 *   `from_name`: legacy `index.html` lines 316-339.
 * - Meta descriptions: composed only from facts already in `src/content/`.
 * Copy with no source is a {{PLACEHOLDER}} token (user approved):
 * replace every token with real copy before launch.
 */

const slugsWhere = (predicate: (project: Project) => boolean) =>
  projects.filter(predicate).map((project) => project.slug);

export const projectMetaLabels: ProjectMetaLabels = {
  engine: "Game Engine",
  genre: "Genre",
  date: "Date",
  year: "Year",
  status: "Status",
  statusValues: {
    ongoing: "In development",
    completed: "Completed",
  },
};

export const homePage: HomePageContent = {
  hero: {
    scrollCue: "Scroll to explore",
    exploreCta: { label: "Explore Work", href: "/work" },
  },
  philosophy: {
    eyebrow: "My Philosophy",
    aboutLink: { label: "More about me", href: "/about" },
  },
  showreel: {
    eyebrow: "Selected Work",
    heading: "Gameplay Reel",
  },
  showcase: {
    eyebrow: "The Exhibition",
    heading: "My Projects",
    flagshipLabel: "Flagship",
    viewProjectLabel: "View project",
    viewAll: { label: "View all work", href: "/work" },
  },
  disciplines: {
    eyebrow: "Disciplines & Engineering Craft",
    heading: "My Skills",
    toolsHeading: "Tools I Use",
  },
  closing: {
    eyebrow: "Start a Conversation",
    heading: "Contact Me",
    body: "{{PLACEHOLDER_HOME_CLOSING_INVITATION}}",
    cta: { label: "Start a Conversation", href: "/contact" },
  },
};

export const workPage: WorkPageContent = {
  meta: {
    title: "Work",
    description: `Game projects by John Angelo Mikhail A. Reveche: ${projects
      .map((project) => project.title)
      .join(", ")}.`,
  },
  intro: {
    eyebrow: "The Exhibition",
    heading: "Work",
    body: "{{PLACEHOLDER_WORK_INTRO}}",
    countLabel: "Projects",
  },
  filtersLabel: "Filter projects",
  filters: [
    {
      id: "all",
      label: "All",
      slugs: slugsWhere(() => true),
    },
    {
      id: "unreal-engine-5",
      label: "Unreal Engine 5",
      slugs: slugsWhere((project) => project.engine === "Unreal Engine 5"),
    },
    {
      id: "unreal-engine-4",
      label: "Unreal Engine 4",
      slugs: slugsWhere((project) => project.engine === "Unreal Engine 4"),
    },
    {
      id: "action-rpg",
      label: "Action-RPG",
      slugs: slugsWhere((project) => project.genres.includes("Action-RPG")),
    },
    {
      /* Mapping chosen by the user: the three Unreal Engine 4 combat games. */
      id: "combat-shooter",
      label: "Combat / Shooter",
      slugs: ["tank-attack", "action-combat-game", "simple-shooting-game"],
    },
  ],
  resultsAnnouncement: "Showing %n projects",
  viewProjectLabel: "View project",
};

export const projectDetail: ProjectDetailContent = {
  backLink: { label: "Back to Work", href: "/work" },
  gameplayHeading: "Gameplay",
  storyHeading: "About the Project",
  systemsHeading: "Systems Implemented",
  nextProjectLabel: "Next Project",
  videoFallback: "Your browser does not support embedded video.",
};

export const aboutPage: AboutPageContent = {
  meta: {
    title: "About",
    description:
      "About John Angelo Mikhail A. Reveche, an Independent Game Developer based in the Philippines.",
  },
  eyebrow: "The Developer Behind the Worlds",
  originEyebrow: "Origin Story",
  philosophyEyebrow: "Philosophy & Hobbies",
  craftEyebrow: "Tools & Craft",
  skillsEyebrow: "Disciplines",
  closing: {
    eyebrow: "Resume & Contact",
    heading: "Contact Me",
    contactCta: { label: "Start a Conversation", href: "/contact" },
  },
};

export const contactPage: ContactPageContent = {
  meta: {
    title: "Contact",
    description:
      "Contact John Angelo Mikhail A. Reveche, Independent Game & Software Developer in Metro Manila, Philippines.",
  },
  intro: {
    eyebrow: "Start a Conversation",
    heading: "Contact Me",
    availability: "{{PLACEHOLDER_CONTACT_AVAILABILITY}}",
  },
  locationLabel: "Location",
  socialsLabel: "Social",
  formHeading: "Send a Message",
  form: {
    fromName: "Portfolio Contact",
    fields: {
      name: {
        label: "Full Name",
        placeholder: "Full Name",
        error: "Please enter your name.",
      },
      email: {
        label: "Email Address",
        placeholder: "Email Address",
        error: "Please enter a valid email address.",
      },
      subject: {
        label: "Subject",
        placeholder: "Subject",
        error: "Please enter a subject.",
      },
      message: {
        label: "Message",
        placeholder: "Your Message",
        error: "Please enter a message.",
      },
    },
    requiredHint: "All fields are required.",
    submitLabel: "Send Message",
    submittingLabel: "Sending…",
    successMessage: "Thank you. Your message has been sent.",
    errorMessage:
      "Your message could not be sent. Please try again, or reach out through the social links.",
    unavailableMessage:
      "The contact form is not available right now. Please reach out through the social links.",
  },
};

export const notFoundPage: NotFoundContent = {
  meta: {
    title: "Lost in the Labyrinth",
    description: "404 — You wandered beyond the map boundary.",
  },
  eyebrow: "404",
  heading: "Lost in the Labyrinth",
  message: "404 — You wandered beyond the map boundary.",
  primaryCta: { label: "Return to Origin", href: "/" },
  secondaryCta: { label: "Browse Work", href: "/work" },
};

export const ogImage: OgImageContent = {
  alt: "REV. — Portfolio of John Angelo Mikhail A. Reveche, Independent Game & Software Developer",
};
