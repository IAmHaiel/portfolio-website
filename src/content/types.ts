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

/**
 * A visible `{{PLACEHOLDER}}` token for content the user has not supplied yet.
 * Typed so tokens can never be confused with real URLs or assets.
 */
export type PlaceholderToken = `{{${string}}}`;

/* ------------------------------------------------------------------
   Skills (DESIGN.md §3.4): Engine / Languages / Tools + Disciplines.
   ------------------------------------------------------------------ */

export type SkillGroupId = "engine" | "languages" | "tools" | "disciplines";

/** One named technology inside a technical skill group. */
export type TechnicalSkill = {
  name: string;
  /** Optional parenthetical scope, e.g. what the tool is used for. */
  detail?: string;
};

/** An About-page skill group; technical groups list named technologies. */
export type TechnicalSkillGroup = {
  id: SkillGroupId;
  label: string;
  /** Named technologies; empty for the Disciplines group. */
  items: TechnicalSkill[];
};

/** One of the 10 legacy skills, kept verbatim and filed under a group. */
export type Skill = {
  id: string;
  title: string;
  description: string;
  group: SkillGroupId;
};

/* ------------------------------------------------------------------
   Projects (DESIGN.md §3.3): one ProjectCaseStudy per file.
   ------------------------------------------------------------------ */

export type GameEngine = "Unreal Engine 5" | "Unreal Engine 4";

export type ProjectStatus = "ongoing" | "completed";

/** Typographic key/value strip: Role, Team Size, Duration, Engine, Language, Status. */
export type AtAGlance = {
  role: string;
  teamSize: string;
  duration: string;
  engine: GameEngine;
  language: string;
  status: ProjectStatus;
};

/** Optional short code excerpt shown in a monospace block. */
export type CodeExcerpt = {
  /** Language name shown above the block (e.g. `C++`). */
  language: string;
  code: string;
};

export type SystemBreakdownItem = {
  title: string;
  /** Screenshot or still with meaningful `alt`, or a placeholder token. */
  media: ImageAsset | PlaceholderToken;
  /** Technical explanation paragraphs. */
  explanation: string[];
  code?: CodeExcerpt;
};

export type ChallengeSolution = {
  challenge: string;
  solution: string;
};

/** Plain-text project links; a missing key means the link does not exist yet. */
export type ProjectLinks = {
  build?: string;
  repository?: string;
  devlog?: string;
};

export type ProjectCaseStudy = {
  slug: string;
  title: string;
  /** Genre labels exactly as listed on the legacy detail page. */
  genres: string[];
  /** ISO 8601 calendar date (`YYYY-MM-DD`). */
  date: string;
  /** Human-readable date as shown on the legacy site. */
  dateLabel: string;
  /** One-line technical scope for the Work index (DESIGN.md §3.2). */
  scope: string;
  /** Cover screenshot: Work index hover preview and OG image. */
  image: ImageAsset;
  /** 1. Hero media. */
  video: VideoAsset;
  /** 2. At a glance. */
  atAGlance: AtAGlance;
  /** 3. Summary paragraphs. */
  summary: string[];
  /** 4. Systems breakdown (2–4 items). */
  systems: SystemBreakdownItem[];
  /** 5. Challenges & solutions. */
  challenges: ChallengeSolution[];
  /** 6. Results & learnings paragraphs. */
  learnings: string[];
  /** 7. Links. */
  links: ProjectLinks;
  /** Legacy URL that must redirect to `/work/[slug]`. */
  legacyPath: string;
};

/** A Work group as rendered on the Work index (DESIGN.md §3.2). Hidden while empty. */
export type ProjectGroup = {
  id: string;
  label: string;
  projects: ProjectCaseStudy[];
};

export type ShowreelContent = {
  video: VideoAsset;
};

/* ------------------------------------------------------------------
   Page-level copy: titles, meta, headings, labels, messages.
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

export type HomePageContent = {
  /** Opener landing state (DESIGN.md §3.1). */
  landing: {
    heading: string;
  };
  /** First scroll-story section. */
  gallery: {
    heading: string;
    yearRange: string;
    craftStatement: string;
    cta: CtaLink;
  };
  /** Particle stage UI (DESIGN.md §3.1). */
  stage: {
    /** Plain-text button that bypasses the particle opener. */
    skipIntroLabel: string;
  };
};

export type WorkPageContent = {
  meta: PageMeta;
  heading: string;
};

/** Labels for the shared project template (DESIGN.md §3.3). */
export type ProjectTemplateContent = {
  backLink: CtaLink;
  atAGlanceHeading: string;
  atAGlanceLabels: Record<keyof AtAGlance, string>;
  statusValues: Record<ProjectStatus, string>;
  summaryHeading: string;
  systemsHeading: string;
  challengesHeading: string;
  challengeLabel: string;
  solutionLabel: string;
  learningsHeading: string;
  linksHeading: string;
  linkLabels: Record<keyof ProjectLinks, string>;
  /** Shown while a project has no links yet. */
  noLinks: PlaceholderToken;
  paginationLabel: string;
  previousLabel: string;
  nextLabel: string;
};

/** Labels for the hero video player. */
export type HeroMediaLabels = {
  play: string;
  pause: string;
  videoFallback: string;
};

export type AboutPageContent = {
  meta: PageMeta;
  skillsHeading: string;
  linksHeading: string;
  emailLabel: string;
};

export type NotFoundContent = {
  meta: PageMeta;
  heading: string;
  primaryCta: CtaLink;
  secondaryCta: CtaLink;
};

export type OgImageContent = {
  alt: string;
};
