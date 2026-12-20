/**
 * Strict content model for the REV. portfolio.
 * Every piece of portfolio copy, link, and media path lives in `src/content/`
 * and conforms to these types. Components only render this data.
 */

/** A local image served from `public/`, sized for `next/image`. */
export type ImageAsset = {
  /** Root-relative path under `public/` (e.g. `/img/rev.jpg`). */
  src: string;
  /** Descriptive alternative text. Never empty for meaningful images. */
  alt: string;
  /** Intrinsic pixel width of the source file. */
  width: number;
  /** Intrinsic pixel height of the source file. */
  height: number;
};

/** A local video served from `public/`. */
export type VideoAsset = {
  /** Root-relative path under `public/` (e.g. `/vid/proj-1.mp4`). */
  src: string;
  /** MIME type for the `<source>` element. */
  type: "video/mp4";
  /** Accessible label describing what the video shows. */
  label: string;
  /** Poster frame shown before playback. */
  poster: ImageAsset;
};

export type NavItem = {
  label: string;
  href: string;
};

export type SocialPlatform = "github" | "linkedin" | "facebook";

export type SocialLink = {
  platform: SocialPlatform;
  label: string;
  href: string;
};

export type ResumeLink = {
  label: string;
  /** Root-relative path under `public/`. */
  href: string;
  /** Suggested filename for the `download` attribute. */
  fileName: string;
};

/** A project link shown under a Work group in the left-edge nav. */
export type WorkNavItem = {
  label: string;
  href: string;
};

/** A labelled group of Work sub-items (DESIGN.md §3.2). Hidden while `items` is empty. */
export type WorkGroup = {
  id: string;
  label: string;
  items: WorkNavItem[];
};

/** Fixed UI strings used by the corner frame and its nav. */
export type FrameLabels = {
  /** Accessible name of the primary nav landmark. */
  nav: string;
  email: string;
  resume: string;
  menuOpen: string;
  menuClose: string;
};

export type SeoDefaults = {
  /** Default document title. */
  defaultTitle: string;
  /** Title template; `%s` is replaced by the page title. */
  titleTemplate: string;
  description: string;
};

export type Site = {
  brand: string;
  tagline: string;
  /** Full legal name of the portfolio owner. */
  ownerName: string;
  /** Name as shown in the top-left frame anchor (DESIGN.md §2.1). */
  displayName: string;
  /** Role line used in the frame, hero, and metadata. */
  role: string;
  location: string;
  /** Contact address for `mailto:` links. */
  email: string;
  /** Top-right frame line 2. */
  availability: string;
  /** Top-right frame line 3. */
  affiliation: string;
  /** Bottom-right two-line tagline. */
  taglineLines: [string, string];
  nav: NavItem[];
  /** Grouped Work sub-items, in display order. */
  workGroups: WorkGroup[];
  frameLabels: FrameLabels;
  socials: SocialLink[];
  resume: ResumeLink;
  copyright: string;
  seo: SeoDefaults;
};

/** A titled block of prose split into paragraphs (or lines). */
export type ProseSection = {
  heading: string;
  paragraphs: string[];
};

export type Tool = {
  name: string;
  /** What the tool is used for in the workflow. */
  usage: string;
};

export type ToolsSection = {
  heading: string;
  /** Original paragraph, kept verbatim. */
  paragraphs: string[];
  /** Structured breakdown of the same paragraph for scannable UI. */
  items: Tool[];
};

export type Profile = {
  hero: {
    greeting: string;
    /** Role line split so the emphasised part can be styled separately. */
    roleLine: { prefix: string; emphasis: string };
    intro: string;
    portrait: ImageAsset;
  };
  aboutMe: ProseSection & { portrait: ImageAsset };
  whoAmI: ProseSection;
  careerStart: ProseSection;
  philosophy: ProseSection & {
    /** The quoted philosophy statement on its own, for pull-quotes. */
    quote: string;
  };
  tools: ToolsSection;
  hobbies: ProseSection;
};

export type SkillGroupId = "engineering-systems" | "worldbuilding-art";

export type SkillGroup = {
  id: SkillGroupId;
  label: string;
};

export type Skill = {
  id: string;
  title: string;
  description: string;
  group: SkillGroupId;
};

export type GameEngine = "Unreal Engine 5" | "Unreal Engine 4";

export type ProjectStatus = "ongoing" | "completed";

export type Project = {
  slug: string;
  title: string;
  /** Genre labels exactly as listed on the legacy detail page. */
  genres: string[];
  engine: GameEngine;
  /** ISO 8601 calendar date (`YYYY-MM-DD`). */
  date: string;
  /** Human-readable date as shown on the legacy site. */
  dateLabel: string;
  status: ProjectStatus;
  /** Short card summary (legacy home-page card copy). */
  summary: string;
  /** Full case-study narrative paragraphs. */
  body: string[];
  /** Systems and mechanics implemented, rendered as pills. */
  systems: string[];
  image: ImageAsset;
  video: VideoAsset;
  /** Legacy URL that must redirect to `/work/[slug]`. */
  legacyPath: string;
};

export type ShowreelContent = {
  video: VideoAsset;
};

/* ------------------------------------------------------------------
   Page-level copy (Phase 3): titles, meta, headings, labels, messages.
   ------------------------------------------------------------------ */

/** Per-route `<title>` segment and meta description. */
export type PageMeta = {
  /** Page title; the root layout template appends the brand. */
  title: string;
  description: string;
};

export type CtaLink = {
  label: string;
  href: string;
};

/** Small editorial heading group used at the top of a section. */
export type SectionIntro = {
  /** Monospace eyebrow above the heading. */
  eyebrow: string;
  heading: string;
};

export type HomePageContent = {
  hero: {
    scrollCue: string;
    exploreCta: CtaLink;
  };
  philosophy: {
    eyebrow: string;
    aboutLink: CtaLink;
  };
  showreel: SectionIntro;
  showcase: SectionIntro & {
    flagshipLabel: string;
    viewProjectLabel: string;
    viewAll: CtaLink;
  };
  disciplines: SectionIntro & {
    toolsHeading: string;
  };
  closing: SectionIntro & {
    body: string;
    cta: CtaLink;
  };
};

/** Labels for project metadata fields (engine, genre, date, status). */
export type ProjectMetaLabels = {
  engine: string;
  genre: string;
  date: string;
  year: string;
  status: string;
  statusValues: Record<ProjectStatus, string>;
};

export type WorkFilter = {
  id: string;
  label: string;
  /** Project slugs shown when this filter is active. */
  slugs: string[];
};

export type WorkPageContent = {
  meta: PageMeta;
  intro: SectionIntro & {
    body: string;
    countLabel: string;
  };
  filtersLabel: string;
  filters: WorkFilter[];
  /** Announced to screen readers after filtering; `%n` = visible count. */
  resultsAnnouncement: string;
  viewProjectLabel: string;
};

export type ProjectDetailContent = {
  backLink: CtaLink;
  gameplayHeading: string;
  storyHeading: string;
  systemsHeading: string;
  nextProjectLabel: string;
  videoFallback: string;
};

export type AboutPageContent = {
  meta: PageMeta;
  eyebrow: string;
  originEyebrow: string;
  philosophyEyebrow: string;
  craftEyebrow: string;
  skillsEyebrow: string;
  closing: SectionIntro & {
    contactCta: CtaLink;
  };
};

export type ContactFormField = {
  label: string;
  placeholder: string;
  /** Shown when the field fails validation. */
  error: string;
};

export type ContactPageContent = {
  meta: PageMeta;
  intro: SectionIntro & {
    availability: string;
  };
  locationLabel: string;
  socialsLabel: string;
  formHeading: string;
  form: {
    /** Sender name passed to Web3Forms (`from_name`), kept from legacy. */
    fromName: string;
    fields: {
      name: ContactFormField;
      email: ContactFormField;
      subject: ContactFormField;
      message: ContactFormField;
    };
    requiredHint: string;
    submitLabel: string;
    submittingLabel: string;
    successMessage: string;
    errorMessage: string;
    /** Shown when `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` is not configured. */
    unavailableMessage: string;
  };
};

export type NotFoundContent = {
  meta: PageMeta;
  eyebrow: string;
  heading: string;
  message: string;
  primaryCta: CtaLink;
  secondaryCta: CtaLink;
};

export type OgImageContent = {
  alt: string;
};
