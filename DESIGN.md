# DESIGN.md — John Angelo Mikhail Reveche Portfolio Specification

> **Source of Truth for Look, Feel, Information Architecture, Motion & WebGL.**
> **Visual Reset:** The previous portfolio visual design (and `docs/archive/DESIGN.old.md`) is fully retired. Only factual content and media from `AUDIT.md` are reused.
> **Stack:** Next.js (App Router), React, TypeScript (strict), `pnpm`, Tailwind CSS + CSS variables, `shadcn/ui` (Radix UI — minimal primitives only where needed), Three.js (`@react-three/fiber` + `@react-three/drei`), Motion (UI transitions), GSAP + ScrollTrigger (scroll timelines), Lenis (smooth scroll), Vercel.

---

## 1. Concept & Audience

This portfolio is built for two distinct readers simultaneously:

1. **Recruiters (30-second skim):** Within 10 seconds of landing on any page, the fixed corner frame communicates **name, target role (`Gameplay Programmer — Unreal Engine, C++`), availability, location, one-click Email, and one-click Résumé**.
2. **Engineers & Technical Leads (deep read):** Clicking into **Work** opens structured engineering case studies with gameplay video, at-a-glance technical specs, 2–4 system breakdowns (with media, technical explanation, and optional short code excerpts), challenges & solutions, and measurable learnings.

**Originality:** Inspired by the restraint and spatial discipline of Awwwards-nominated corner-frame WebGL portfolios, reinterpreted around a gameplay programmer's craft. Zero copied text, marks, layouts, or assets from any reference.

---

## 2. Fixed Full-Viewport Frame (Every Page)

Every page shares one fixed, full-viewport (`100vw × 100dvh`) UI frame floating directly over the flat page background:

- **Zero chrome:** No header bar, no footer bar, no sidebar panel, no borders, no nav backgrounds, no cards, no drop shadows. All UI is plain text placed directly on `--bg-canvas`.
- **Outer margin:** Uniform `--frame-margin` (`24px` on `768px–1279px`, `32px` on `≥ 1280px`, `20px` on mobile `< 768px`) anchoring every corner/edge block.
- **Reserved Center Stage:** The center of the viewport is dedicated to the WebGL particle stage (on Home & 404) and the scrollable single-column reading lane (on Work index, Project detail, and About). On desktop (`≥ 1024px`), center content sits inside a safe reading corridor (`max-width: 720px`, horizontal clearance `≥ 240px` from left/right edges) so scrollable text never collides with the left navigation or corner anchors.

### 2.1 Anchored Frame Elements

| Anchor | Alignment | Exact Content & Behavior |
| :--- | :--- | :--- |
| **Top-Left** | Left-aligned | **Line 1 (primary, medium):** `John Angelo Mikhail Reveche →` (links to `/about`)<br>**Line 2 (muted):** `Gameplay Programmer — Unreal Engine, C++`<br>**Line 3 (muted, ` · ` separated):** `GitHub · LinkedIn · Email · Résumé` (every link 1-click from every page; Email is `mailto:{{EMAIL}}`, Résumé links to `/doc/Reveche-Resume.pdf`; Facebook from `AUDIT.md` included on `/about` or here pending user confirmation) |
| **Top-Right** | Right-aligned, 3 short lines | **Line 1 (primary, medium):** `Metro Manila, Philippines`<br>**Line 2 (muted):** `Open to gameplay programming roles`<br>**Line 3 (muted):** `{{CURRENT_AFFILIATION}}` |
| **Left Edge (Vertically Centered)** | Left-aligned vertical list | Plain text list: **`Home`**, **`Work`**, **`About`**.<br>• **Active state:** Small `4px` dot (`•`) to the left of the active item.<br>• **Hover state:** Very subtle rounded pill highlight (`--bg-pill-hover`), zero border.<br>• **Work expansion:** Selecting `Work` expands the list in place into grouped sub-items: a muted group label, followed by indented project names alongside a thin `1px` muted vertical guide line (`--guide-line`). Sub-items materialize with a particle/dissolve transition and settle into crisp DOM text. |
| **Bottom-Left** | Left-aligned | Minimal light/dark pill toggle switch labeled `Mode` (borderless/hairline track + sliding dot, `role="switch"`, `aria-checked`). |
| **Bottom-Center** | Centered | Thin hand-drawn-style SVG down arrow (`scroll cue`), gently animated vertically on scrollable views; hidden when scrolled past the opener or on non-scrollable views; static under `prefers-reduced-motion`. |
| **Bottom-Right** | Right-aligned, 2 lines | Two-line personal tagline in muted tone: `{{TAGLINE}}` (line 1 + line 2). |

---

## 3. Information Architecture & Pages

**Allowed pages ONLY:** Home (`/`), Work (`/work`), Individual Project pages (`/work/[slug]`), About (`/about`), Custom 404 (`not-found.tsx`). **Nothing else.**

### 3.1 Home (`/`)
- **Opener (`100dvh`):** Particle opener in the center stage assembles into an original geometric `REV` particle formation, then resolves smoothly into the landing state. Includes a subtle plain-text **`Skip intro`** button (remembered per visitor in `localStorage`) so returning visitors or recruiters in a hurry bypass it immediately.
- **Scroll Story (Section Transitions):** Scrolling down drives clean center-stage transitions where each section headline (e.g., `"This way to the gallery"` + year range `2023 — Present`, followed by a concise craft statement and direct link into `/work`) forms from particles and settles into real, selectable, screen-reader-accessible DOM text.
- **No-WebGL / Instant Readability:** All corner metadata (name, role, availability, location, email, résumé) and the primary DOM headline render immediately in HTML within `< 2s` even if WebGL is disabled or still initializing.

### 3.2 Work (`/work`) & Grouped Navigation
- Clicking `Work` navigates to `/work` and expands the left-edge Work sub-items in place.
- **Work Groups (ordered per user spec, max 6 featured game projects):**
  1. **`Games — HAYL Entertainment`** — combat/gameplay systems first, then team/multiplayer projects.
  2. **`Other work — Web & Backend`** — web/backend engineering projects (if any are added; group hidden until populated).
- **Work Index Page (`/work`):** Flows cleanly in the center column as a borderless, cardless typographic index grouped by the exact same headings: project title, one-line technical scope, engine/year metadata, and a subtle hover media preview — no bordered card grids.
- **Confirmed Project Groupings (user approved):**
  1. **`Games — HAYL Entertainment` (4 projects, ordered combat/gameplay systems first):**
     - *Bringer of Light* (UE5, ongoing Action-RPG flagship)
     - *Action Combat Game* (UE4, pure C++ / Hybrid combat systems)
     - *Simple Shooting Game* (UE4, Hybrid Blueprint + C++ third-person shooter)
     - *Tank Attack* (UE4, top-down AI & line-tracing action)
  2. **`Other work — Web & Backend`:** Retained as a group with a `{{PLACEHOLDER}}` slot (or hidden when unpopulated per user preference; no invented projects).
  - Missing template and frame fields remain explicit `{{PLACEHOLDER}}` tokens until supplied by the user.

### 3.3 Project Detail (`/work/[slug]`) — Mandatory Shared Template
Every project page uses ONE shared component template and ONE typed file per project in `src/content/projects/<slug>.ts`, rendered strictly in this order inside the center column (while the corner frame stays fixed):

1. **Hero Media:** Muted autoplay looping video/GIF (`playsInline`, `muted`, `loop`, `preload="metadata"`) with static high-res poster fallback and accessible pause/play toggle.
2. **At a Glance:** Plain typographic key/value metadata strip (no boxes/borders): `Role`, `Team Size`, `Duration`, `Engine / Version`, `Language`, `Status`.
3. **Summary:** 1 concise paragraph describing the project and its core engineering focus.
4. **Systems Breakdown (2–4 systems):** Each system includes:
   - System title
   - Media (video/GIF/screenshot with meaningful `alt`, or `{{PLACEHOLDER}}`)
   - Technical explanation (architecture, data flow, Unreal C++/Blueprint details)
   - Optional short code excerpt (clean monospace block, subtle tint, no heavy chrome)
5. **Challenges & Solutions:** Specific technical bottlenecks encountered and how they were solved.
6. **Results & Learnings:** Honest engineering takeaways (no invented metrics; `{{PLACEHOLDER}}` where needed).
7. **Links:** Plain text links (` · ` separated): Build, Repository, Devlog (omitted or `{{PLACEHOLDER}}` if not yet available).
8. **Next / Previous Project:** Minimal plain-text pagination at the bottom of the column (`← Previous` / `Next →`).

### 3.4 About (`/about`)
Flows in the center column with generous vertical whitespace (no cards, no borders):
1. **Short Story:** Who I am (John Angelo Mikhail A. Reveche, Caloocan City / Metro Manila, BSIT at PUP Quezon City, independent gameplay programmer), how my game development journey started, my philosophy (*"Games are works of art..."*), hobbies, and what roles I am aiming for. Includes clean portrait media (`rev-2.jpg` / `rev.jpg`) with meaningful `alt` text.
2. **Skills Grouped by Technical Category:**
   - **Engine:** Unreal Engine 5, Unreal Engine 4.27 (Hybrid C++ & Blueprints, Gameplay Systems, AI, Level Design)
   - **Languages:** C++, C#, C
   - **Tools:** Blender (3D Modelling, Texturing, Rigging & Animation), FL Studio (Music Composition & Sound Design), Photoshop, Audacity, Notion
   - *(Plus concise preservation of the non-tool craft disciplines from `AUDIT.md §3.2`: Gameplay Design, Level Design, Storytelling & Narrative Design, Critical Observation, Persistence, Attention to Detail.)*
3. **Links & Résumé:** One-click Résumé download (`/doc/Reveche-Resume.pdf`), direct Email (`mailto:{{EMAIL}}`), and social links (GitHub, LinkedIn, Facebook).

### 3.5 Custom 404 (`not-found.tsx`)
- Keeps the fixed corner frame intact so recruiters can still reach Home, Work, About, Email, or Résumé in one click.
- Center stage runs its own playful, lightweight particle scene: particles scatter into a loose `404` formation that gently dodges the pointer (or shifts via arrow keys), paired with crisp DOM text (*"404 — Off the navmesh"*) and plain-text links back to `/` and `/work`.
- Reduced-motion / no-WebGL fallback: static crisp `404` typography with immediate links.

---

## 4. Design Tokens

Defined as CSS custom properties in `src/app/globals.css`. Every foreground/background pair meets **WCAG AA (≥ 4.5:1 normal text, ≥ 3:1 UI elements)**.

### 4.1 Color Tokens

| Token | Light Mode | Dark Mode | Contrast & Usage |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#F5F3EE` | `#101011` | Single flat warm off-white / warm near-black background |
| `--text-primary` | `#141413` | `#F2F0EB` | Primary UI lines, active nav, headings (> 16:1 AAA) |
| `--text-muted` | `#5C5A55` | `#95928C` | Secondary lines, metadata, inactive nav, tagline (> 6:1 AA+) |
| `--bg-pill-hover` | `rgba(20, 20, 19, 0.06)` | `rgba(242, 240, 235, 0.08)` | Subtle borderless nav hover pill |
| `--bg-code` | `rgba(20, 20, 19, 0.04)` | `rgba(242, 240, 235, 0.05)` | Subtle background tint for optional code excerpts only |
| `--guide-line` | `rgba(20, 20, 19, 0.16)` | `rgba(242, 240, 235, 0.18)` | Thin `1px` vertical guide line for expanded Work sub-items |
| `--dot-active` | `#141413` | `#F2F0EB` | Active nav indicator dot (`4px`) |
| `--particle-primary` | `#1E1D1B` | `#EAE7E1` | WebGL particle primary uniform |
| `--particle-secondary` | `#6E6B65` | `#8A8780` | WebGL particle depth/fade uniform |
| `--focus-ring` | `#141413` | `#F2F0EB` | `2px solid` keyboard `:focus-visible` outline (`offset: 3px`) |

- **Theme Persistence:** Stored in `localStorage` with an inline pre-hydration script in `layout.tsx` (zero theme flash). Defaults to Dark Mode (or system preference on first visit) and smoothly interpolates WebGL particle color uniforms on toggle.

### 4.2 Typography (One Grotesk Sans)
- **Primary & Only UI Font (`--font-sans`):** `Inter` via `next/font/google` (weights `400`, `500`, `600`).
- **Code Excerpts Only (`--font-mono`):** System monospace stack (`ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`) — used strictly inside project case-study code blocks, never in frame UI.

| Token / Role | Size | Weight | Line Height | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `--text-frame` | `0.875rem` (`14px`) | `500` (primary) / `400` (muted) | `1.5` | `-0.01em` | Corner blocks, left nav, Mode toggle, tagline |
| `--text-frame-sub` | `0.8125rem` (`13px`) | `400` | `1.5` | `0em` | Work group labels, indented project sub-items |
| `--text-body` | `0.9375rem` (`15px`) | `400` | `1.7` | `-0.005em` | Project summaries, technical explanations, About story |
| `--text-section` | `1.125rem` (`18px`) | `500` | `1.35` | `-0.015em` | System headings, About section headings |
| `--text-stage` | `clamp(1.75rem, 3.2vw, 2.75rem)` | `500` | `1.15` | `-0.025em` | Center-stage particle/DOM headlines, Project H1 |

### 4.3 Spacing & Radii
- `--frame-margin`: `clamp(1.25rem, 2vw, 2rem)` (`20px` mobile → `24px–32px` desktop)
- `--content-max-w`: `45rem` (`720px`)
- `--section-gap`: `clamp(3.5rem, 7vw, 6rem)`
- `--radius-pill`: `9999px` (nav hover pill, Mode toggle switch)
- `--radius-media`: `0.5rem` (`8px`, hero video & system media corners — zero borders)

### 4.4 Motion Tokens
- `--ease-settle`: `cubic-bezier(0.22, 1, 0.36, 1)` (particle resolve, text entrances, Work expansion)
- `--ease-ui`: `cubic-bezier(0.4, 0, 0.2, 1)` (hover pill, theme toggle, color fades)
- `--dur-fast`: `160ms` | `--dur-base`: `320ms` | `--dur-slow`: `680ms` | `--dur-opener`: `1600ms`

---

## 5. WebGL Particle Stage & Performance Tiers

- **Client-Only Boundary:** `"use client"` + `next/dynamic(..., { ssr: false })`. Zero `window` access during SSR.
- **Shaders (`src/webgl/shaders/`):** Separate shader files (`particleStage.vert.ts`, `particleStage.frag.ts`) with every uniform documented (`uTime`, `uPixelRatio`, `uMorphProgress`, `uDissolve`, `uPointer`, `uColorPrimary`, `uColorSecondary`).
- **Opener & Section Transitions:**
  1. **Intro:** Samples points from an offscreen canvas (`REV` emblem) and morphs from scattered noise into crisp formation (`--dur-opener`), then transitions to the Home state. `Skip intro` immediately sets `uMorphProgress = 1` and stores `rev_skip_intro=1` in `localStorage`.
  2. **Headline Transitions:** On scroll section changes, particles briefly coalesce into the target center headline silhouette and dissolve out as the real DOM heading fades in (`opacity: 0 → 1`), guaranteeing selectable, accessible DOM text.
  3. **Work Sub-Item Dissolve (Phase 5):** Lightweight canvas/shader dissolve or staggered particle-dust micro-effect as sub-items materialize, settling into crisp DOM links.
- **Lifecycle & Resource Hygiene:**
  - Clamp DPR (`<= 2` desktop, `<= 1.5` medium, `1` mobile).
  - Pause rendering (`frameloop="demand"`) when tab is hidden (`document.hidden`) or canvas is offscreen (`IntersectionObserver`).
  - Dispose every `BufferGeometry`, `ShaderMaterial`, and `DataTexture` on unmount.

### 5.1 Particle Performance Tiers

| Tier | Detection Criteria | Particle Count | DPR Cap | Behavior |
| :--- | :--- | ---: | ---: | :--- |
| **Desktop (High)** | Viewport `≥ 1024px`, `hardwareConcurrency ≥ 6`, not `saveData` | `4,500` | `2` | Full opener morph, headline particle transitions, subtle pointer field |
| **Mobile (Medium)** | Viewport `768px–1023px`, or `hardwareConcurrency 4–5` | `2,000` | `1.5` | Simplified morph + headline transitions, reduced noise octaves |
| **Low-Power** | Viewport `< 768px`, `hardwareConcurrency < 4`, `saveData`, or weak GPU | `750` (or `0` CSS fallback) | `1` | Lightweight ambient drift mounted after idle/interaction; instant DOM headlines; falls back cleanly to flat background if WebGL fails |

---

## 6. Responsive, Accessibility & Reduced Motion

- **Mobile (`< 768px`, tested at `360px`):**
  - Top-left identity block (name, role, 1-click links) collapses cleanly to the top edge with `--frame-margin` (`20px`).
  - Left-edge nav becomes a minimal borderless text button (`Menu` / `Close`) at top-right; tapping opens a full-viewport flat-background borderless text menu containing `Home`, `Work` (with expandable groups), `About`, plus the top-right availability/location block and `Mode` switch.
  - Bottom-right tagline & Mode switch collapse cleanly to the bottom flow so center content never overlaps fixed text.
  - Zero horizontal scroll at `360px`, `768px`, `1280px`, `1920px`.
- **Keyboard & Screen-Reader Accessibility:**
  - Visually hidden `Skip to main content` link visible on `:focus-visible`.
  - All nav links, Work expansion toggle (`aria-expanded`, `aria-controls`), Mode switch (`role="switch"`), and `Skip intro` button are native `<button>` / `<a>` elements with visible `2px` focus rings.
  - All WebGL canvases are `aria-hidden="true"` and `pointer-events: none` (except interactive 404 stage, which also responds to keyboard focus/arrows); real DOM text carries all meaning.
- **`prefers-reduced-motion: reduce`:**
  - Zero WebGL particles (no canvas mounted).
  - Lenis smooth scroll disabled; GSAP scroll-jacking disabled.
  - Instant text visibility (zero particle morphs or dissolves), static scroll cue arrow.
- **Performance Targets:** Lighthouse Performance `≥ 85` mobile, LCP `< 2.5s`, CLS `< 0.1`, first content readable within `< 2s` with WebGL off.

---

## 7. Explicit "Not Doing" List

- **NO Lab page:** No `/lab` route, no Lab nav item, no Lab components, no Lab content files, no references to Lab anywhere in the codebase.
- **NO top navigation bars** (no horizontal header bar with background blur, border, or container chrome).
- **NO sidebars with backgrounds or borders** (left nav is plain floating text only).
- **NO bordered card grids** (Work index, skills, and project sections use open typography and whitespace, never boxed cards).
- **NO Contact page** (Email and Résumé are reachable in one click from the fixed top-left frame on every page; `/contact` and the Web3Forms contact form are retired, user approved 2026-12-21, and `/contact` redirects `308` → `/about`).
- **NO old visual design carryovers:** No `#37353E` / `#715A5A` rose-clay palette, no `Cormorant Garamond` serif display headers, no `Plus Jakarta Sans` + `JetBrains Mono` multi-font header chrome, no pill badges or glassmorphism panels from `docs/archive/DESIGN.old.md`.
- **NO invented content:** Zero fabricated projects, team sizes, durations, metrics, code snippets, or links; all missing data uses explicit `{{PLACEHOLDER}}` tokens.
