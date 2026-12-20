# AUDIT.md — Phase -1 Portfolio Audit

> **Status:** Phase -1 (Read-Only Audit) complete. No existing files were edited, installed, or deleted.
> **Current Git Branch:** `main` — per `GEMINI.md` Section 1.5, switch to a dedicated branch (e.g., `redesign`) before starting any implementation.

---

## 1. Current Stack

Evidence gathered strictly from repository files and configs (no `package.json`, lockfile, bundler config, or deployment config exists):

| Layer | Current Setup | Evidence |
| :--- | :--- | :--- |
| **Framework** | None (static multi-page HTML5) | `index.html`, `pages/*.html` |
| **Package Manager / Node** | None | No `package.json`, `pnpm-lock.yaml`, or `package-lock.json` |
| **Styling** | Vanilla CSS with CSS custom properties (`:root`) | `styles.css` (832 lines), `css/bol-styles.css` (403 lines) |
| **Typography** | Declares `font-family: 'Poppins', sans-serif`, but no font stylesheet or local font file is loaded | `styles.css:6`, `css/bol-styles.css:6` |
| **Scripting** | Vanilla JavaScript (DOM queries, scroll listener, toggle) | `script.js` (60 lines), `js/bol-script.js` (9 lines) |
| **External Libraries / Services** | Boxicons `2.1.4` via `unpkg.com` CDN; Web3Forms API (`https://api.web3forms.com/submit`) | `index.html:9, 317-319`, `pages/*.html:9` |
| **Version Control / Media** | Git LFS configured for `*.mp4` | `.gitattributes` (`*.mp4 filter=lfs diff=lfs merge=lfs -text`) |
| **Editor Config** | VS Code Live Server port `5501` | `pages/.vscode/settings.json` |
| **Build / Deploy Setup** | None (no `vercel.json`, `netlify.toml`, or `.github/workflows/`; `README.md` instructs opening `index.html` directly) | `README.md:38` |

---

## 2. Route / Page Inventory

| Current URL / File | Title | Purpose |
| :--- | :--- | :--- |
| `/` (`index.html`) | `REV. \| Portfolio` | Main single-page portfolio with sections: Hero (`#home`), About + expandable Read More (`#about`), Skills (`#skills`), Projects showcase + compilation video (`#projects`), Contact form (`#contact`), and Footer. |
| `/pages/bol-page.html` | `REV. \| Bringer Of Light \| Project` | Project detail page for *Bringer of Light* (screenshot, video player, genre, engine, date, full description, back link). |
| `/pages/ta-page.html` | `REV. \| Tank Attack \| Project` | Project detail page for *Tank Attack* (screenshot, video player, genre, engine, date, full description, back link). |
| `/pages/ac-page.html` | `REV. \| Action Combat Game \| Project` | Project detail page for *Action Combat Game* (screenshot, video player, genre, engine, date, full description, back link). |
| `/pages/ssg-page.html` | `REV. \| Simple Shooting Game \| Project` | Project detail page for *Simple Shooting Game* (screenshot, video player, genre, engine, date, full description, back link). |

> **URL Preservation Requirement (Section 1.5):** If routes move to Next.js paths (e.g., `/work/bringer-of-light`), permanent redirects must be configured for `/index.html`, `/pages/bol-page.html`, `/pages/ta-page.html`, `/pages/ac-page.html`, and `/pages/ssg-page.html`.

---

## 3. Content Inventory (Sacred)

Every item below must appear in the new site or be explicitly marked **"dropped (user approved)"** in this file.

### 3.1 Identity, Bio & Copy

| Content Item | Source File | Summary / Details |
| :--- | :--- | :--- |
| **Brand Mark** | `index.html`, `pages/*.html` | `REV.` |
| **Tagline (README)** | `README.md:2` | *"Crafting and Reforging your Imaginations to life."* |
| **Hero Headline & Role** | `index.html:36-38` | `Hi, I'm John Angelo Mikhail Reveche` — `I'm an Independent Game Developer` |
| **Hero Intro Paragraph** | `index.html:40-42` | Focus on crafting immersive, entertaining, story-driven worlds combining Technology, Story, and Creativity. |
| **About Me Summary** | `index.html:88-93` | John Angelo Mikhail A. Reveche, Independent Game Developer in the Philippines; focus on Action, Adventure, Story-Driven, Strategy, and RPG games with immersive storylines, environments, and expressive music. |
| **About — Who Am I?** | `index.html:100-110` | 21 years old, Caloocan City, Metro Manila, Philippines; 3rd Year BS Information Technology student at Polytechnic University of the Philippines (Quezon City Branch); primarily solo game developer. |
| **About — How My Career Started** | `index.html:112-122` | Exposed to games (*Plants vs. Zombies*, *Angry Birds*) by father; made paper toys; explored Unity, Unreal Engine, Godot as a teenager; started with Batch text-based game before moving to 3D in Unreal Engine 4. |
| **About — My Philosophy** | `index.html:124-125` | Quote on games as works of art and complex systems of creativity and expression. |
| **About — Tools I Use** | `index.html:127-128` | Unreal Engine 4.27, Blender (3D modelling & animation), FL Studio (music & sound design), Photoshop (textures, assets, UI), Audacity (voice acting), Notion / Notion Calendar (task tracking & deadlines). |
| **About — My Hobbies** | `index.html:130-131` | Playing Turn-Based Strategy, Grand Strategy, Action, RPG, Gacha, and Story-Driven games; Music Composition; critically observing game systems while playing. |
| **Footer Copyright** | `index.html:378`, `pages/*.html:104` | `© 2025 Mikhail Reveche. All rights reserved.` |

### 3.2 Skills (10 Items — `index.html:155-238`)

1. **Programming Proficiency** — ~5 years with C family (C, C#, C++) for game scripting.
2. **Music Composition/Production** — Music theory applied to game atmosphere and mood.
3. **Critical Observation** — Analyzing game systems and mechanics while playing.
4. **Gameplay Design** — Core mechanics: Movement, Combat, A.I., UI Interactions.
5. **Level Designer** — Whiteboxing environments; logical and fair level design.
6. **Storytelling and Narrative Designer** — Relatable, emotionally immersive stories.
7. **3D Modelling and Texturing** — 5 years studying and applying fundamentals.
8. **Animation and Rigging** — Rigging and action/fantasy motion for 3D models.
9. **Persistence** — Pushing through creative blocks to finish crafted games.
10. **Attentive to Details** — Taking notes to fix, remodel, and redesign elements for efficiency.

### 3.3 Projects (4 Items)

| Project | Sources | Metadata | Media |
| :--- | :--- | :--- | :--- |
| **Bringer of Light** | `index.html:261-271`, `pages/bol-page.html` | Genre: Action-RPG, Adventure, Story-Driven \| Engine: Unreal Engine 5 \| Date: November 11, 2023 \| Ongoing flagship project about Ahon in a labyrinth world; inspired by *Genshin Impact* & *God of War*. | `img/project1.png`, `vid/proj-1.mp4` |
| **Tank Attack** | `index.html:273-283`, `pages/ta-page.html` | Genre: Top-Down Action \| Engine: Unreal Engine 4 \| Date: September 15, 2024 \| Online-course fundamentals project: A.I. tracking, pivot animation, line tracing, projectiles, damage system. | `img/project3.png`, `vid/proj-tanks.mp4` |
| **Action Combat Game** | `index.html:285-294`, `pages/ac-page.html` | Genre: Action \| Engine: Unreal Engine 4 \| Date: April 15, 2024 \| Pure C++ / Hybrid Programming course project: lock-on, box tracing, attack combos, boss fights, state machines, A.I. behaviors, health/stamina, environment building. | `img/project4.png`, `vid/proj-action-combat.mp4` |
| **Simple Shooting Game** | `index.html:296-305`, `pages/ssg-page.html` | Genre: Third-Person Shooting Game \| Engine: Unreal Engine 4 \| Date: February 4, 2024 \| Hybrid Blueprint + C++ project: aiming, line-trace shooting, A.I. navigation/behaviors, health system, sound & environment design, directional movement. | `img/project8.png`, `vid/proj.shooter.mp4` |

### 3.4 Links & Contact Form

| Item | Value / Target | Source File(s) |
| :--- | :--- | :--- |
| **GitHub** | `https://github.com/TheKhayll` | `index.html`, `pages/*.html` |
| **LinkedIn** | `https://linkedin.com/in/john-angelo-mikhail-reveche` | `index.html`, `pages/*.html` |
| **Facebook** | `https://facebook.com/mikhhayl` | `index.html`, `pages/*.html` |
| **Resume Download** | `doc/Reveche-Resume.pdf` | `index.html:59` |
| **Contact Form** | Web3Forms (`https://api.web3forms.com/submit`, fields: `name`, `email`, `subject`, `message`, `from_name="Portfolio Contact"`) | `index.html:317-340` |

### 3.5 Media & Document Files

| File Path | Size | Usage / Notes |
| :--- | ---: | :--- |
| `doc/Reveche-Resume.pdf` | 148 KB | 2-page PDF (image-based; no extractable text layer). Linked in Hero. |
| `img/rev-2.jpg` | 139 KB | Hero portrait (`index.html:66`). |
| `img/rev.jpg` | 147 KB | About portrait (`index.html:85`). |
| `img/home-dot.png` | 59 KB | Hero parallax decorative layer 1 (`index.html:70`). **dropped (user approved)** |
| `img/home-dot-2.png` | 51 KB | Hero parallax decorative layer 2 (`index.html:71`). **dropped (user approved)** |
| `img/home-dot-3.png` | 51 KB | Hero parallax decorative layer 3 (`index.html:72`). **dropped (user approved)** |
| `img/project1.png` | 848 KB | *Bringer of Light* image (`index.html`, `pages/bol-page.html`). |
| `img/project3.png` | 4.01 MB | *Tank Attack* image (`index.html`, `pages/ta-page.html`). Uncompressed PNG. |
| `img/project4.png` | 8.80 MB | *Action Combat Game* image (`index.html`, `pages/ac-page.html`). Uncompressed PNG. |
| `img/project7.png` | 2.74 MB | Unreferenced anywhere in codebase. **dropped (user approved)** |
| `img/project8.png` | 7.45 MB | *Simple Shooting Game* image (`index.html`, `pages/ssg-page.html`). Uncompressed PNG. |
| `vid/compilation.mp4` | 132.69 MB | Autoplay looping reel in Projects (`index.html:250`). Git LFS tracked. |
| `vid/proj-1.mp4` | 12.04 MB | *Bringer of Light* gameplay (`pages/bol-page.html`). Git LFS tracked. |
| `vid/proj-tanks.mp4` | 62.08 MB | *Tank Attack* gameplay (`pages/ta-page.html`). Git LFS tracked. |
| `vid/proj-action-combat.mp4` | 61.89 MB | *Action Combat Game* gameplay (`pages/ac-page.html`). Git LFS tracked. |
| `vid/proj.shooter.mp4` | 47.98 MB | *Simple Shooting Game* gameplay (`pages/ssg-page.html`). Git LFS tracked. |

---

## 4. Reusable Assets vs. Code to Retire

### Reusable Assets (Port & Optimize)
- **All written copy** (bio, philosophy, tools, hobbies, 10 skills, 4 project case studies, social links) — extract into structured `src/content/` files.
- **Portraits & project screenshots** (`img/rev.jpg`, `img/rev-2.jpg`, `img/project1.png`, `img/project3.png`, `img/project4.png`, `img/project8.png`, and `img/project7.png` pending confirmation) — port to `public/` and optimize (WebP/AVIF + `next/image`; current PNGs total ~23.8 MB).
- **Gameplay videos** (`vid/*.mp4`) — reuse content, but **must be compressed/transcoded** (or hosted externally/streamed) because 316.7 MB of raw MP4s (including a 132.7 MB autoplay reel) will break mobile performance targets and Vercel size limits.
- **Resume** (`doc/Reveche-Resume.pdf`) — copy to `public/doc/Reveche-Resume.pdf` (keep URL working).
- **Web3Forms integration** — keep endpoint behavior if desired, moving the `access_key` out of source HTML into an environment variable.

### Code to Retire (Only After Replacement Passes Verification + User Approval)
- `index.html`, `pages/bol-page.html`, `pages/ta-page.html`, `pages/ac-page.html`, `pages/ssg-page.html` — static HTML templates with duplicated header/footer markup; replaced by Next.js App Router layouts and dynamic routes.
- `styles.css`, `css/bol-styles.css` — monolithic vanilla CSS with duplicated rules and fixed pixel heights; replaced by Tailwind CSS + CSS variable design tokens.
- `script.js`, `js/bol-script.js` — 69 lines of imperative DOM/scroll manipulation; replaced by React state, Motion/GSAP, and WebGL.
- `img/home-dot.png`, `img/home-dot-2.png`, `img/home-dot-3.png` — static parallax dot overlays; likely retired in favor of the WebGL scene (requires user approval before dropping).
- `pages/.vscode/settings.json` — Live Server port config; obsolete under Next.js dev server.

---

## 5. Gap List

What the target creative-developer portfolio architecture (`GEMINI.md`) needs that does not exist yet:

1. **Branching & Discovery:** Dedicated `redesign` branch (currently on `main`), confirmed Section 0 settings (`GEMINI.md` / `CLAUDE.md`), and approved `DESIGN.md` + `PLAN.md` (Phase 0).
2. **Core Framework & Tooling:** Next.js (App Router), React, TypeScript (strict), Tailwind CSS, ESLint, `package.json`, `tsconfig.json`, `next.config.*`, and `.gitignore`.
3. **UI, 3D & Motion Stack:** `shadcn/ui` (Radix UI), Three.js + `@react-three/fiber` + `@react-three/drei`, Motion and/or GSAP, and optional Lenis smooth scroll.
4. **WebGL Infrastructure:** Client-only `next/dynamic(..., { ssr: false })` boundaries, `src/webgl/shaders/`, DPR clamping, offscreen/tab-hidden pausing, GPU resource disposal, device performance tiers, and `prefers-reduced-motion` + no-WebGL fallbacks.
5. **Content Architecture:** Typed `src/content/` modules (zero hardcoded component copy).
6. **Routing & Redirects:** Dynamic project detail routes, custom `404` page, and redirects preserving `/index.html` and `/pages/*.html`.
7. **Accessibility & HTML Quality Fixes:** Meaningful `alt` text (currently all `alt=""`), semantic `<button>` controls (currently `<i id="menu-icon">` and `<a href><button>`), fixing invalid HTML attribute syntax (stray commas before `target="_blank"`, unescaped `< Back`), visible focus rings, WCAG AA contrast verification, and `prefers-reduced-motion` support.
8. **SEO & Performance:** Unique `<title>`, meta descriptions, and OG images per page; image/video compression pipeline to meet Lighthouse Performance ≥ 85 mobile, LCP < 2.5s, CLS < 0.1.
9. **Security / Secrets:** Move Web3Forms `access_key` out of tracked HTML into `.env.local` (and Vercel env vars).

---

## 6. Recommended Strategy

**Recommendation: Strategy (B) — Fresh scaffold on a dedicated `redesign` branch and port content.**

### Evidence & Justification
1. **Zero reusable app infrastructure:** There is no `package.json`, TypeScript, React, Next.js, Tailwind, or build tooling in the repo—only 5 static HTML files, 2 vanilla CSS files, and 69 lines of vanilla JS. Refactoring "in place" would still require building the entire Next.js/R3F/Tailwind architecture from scratch.
2. **Duplicated static markup:** All 4 project pages copy-paste identical headers, footers, styles (`css/bol-styles.css`), and scripts (`js/bol-script.js`), making component extraction trivial from a clean `src/content/` data model rather than incremental HTML refactoring.
3. **Heavy unoptimized media:** Multi-megabyte PNGs (~23.8 MB) and 316.7 MB of Git LFS videos need deliberate placement in `public/` and compression/streaming optimization alongside Next.js `next/image` and lazy-loaded video components.
4. **Clean migration safety:** Scaffolding cleanly on `redesign`, porting every sacred content item into `src/content/` and `public/`, adding redirects for `/pages/*.html`, and retiring the old root files only after verification + user approval eliminates legacy CSS/HTML bleed while preserving 100% of existing content and URLs.

---

## 7. Phase 6 — Final Parity Sign-Off

> Checked 2026-12-20 against the production build (`pnpm run build` + `next start`) with Playwright and `curl`.

### 7.1 Legacy URLs (§2)
| Legacy URL | Redirect | Final status |
| :--- | :--- | :--- |
| `/index.html` | `308` → `/` | `200` |
| `/pages/bol-page.html` | `308` → `/work/bringer-of-light` | `200` |
| `/pages/ta-page.html` | `308` → `/work/tank-attack` | `200` |
| `/pages/ac-page.html` | `308` → `/work/action-combat-game` | `200` |
| `/pages/ssg-page.html` | `308` → `/work/simple-shooting-game` | `200` |

### 7.2 Content Parity (§3)
| Section | Result |
| :--- | :--- |
| §3.1 Identity, Bio & Copy | Live. Brand, hero headline/role/intro, About Me, Who Am I?, career story, philosophy, 6 tools, hobbies, and copyright all render. Wording is the Phase 2 proofread copy (user approved), e.g. *"Games are works of art"*. |
| §3.1 Tagline (README) | **Pending user decision:** *"Crafting and Reforging your Imaginations to life."* is in `src/content/site.ts` and is served as the site meta/OG description, but it is not rendered as visible page text. |
| §3.2 Skills (10) | Live on `/about` (all 10 titles + descriptions); *Level Designer* / *Storytelling and Narrative Designer* proofread to *Level Design* / *Storytelling and Narrative Design*. |
| §3.3 Projects (4) | Live on `/`, `/work`, and `/work/[slug]` with genre, engine, date, full copy, image, and video. *Simple Shooting Game* genre proofread from *Third-Person Shooting Game* to *Third-Person Shooter*. |
| §3.4 Links & Contact Form | Live: GitHub, LinkedIn, Facebook, `/doc/Reveche-Resume.pdf`; contact form fields `name`, `email`, `subject`, `message` (Web3Forms key from env). |
| §3.5 Media & Documents | Resume, `rev.jpg`, `rev-2.jpg`, `project1/3/4/8.png` in `public/` byte-identical to the root originals (SHA-1 match), all serve `200`. 5 videos served `200` from `public/vid/` as compressed copies (~317 MB → ~36 MB) with posters. `home-dot*.png`, `project7.png`: dropped (user approved). |

Automated check: all 68 sentences of legacy page copy are present in the rendered pages (verbatim or as the proofread rewrite); 70/73 targeted item strings matched verbatim, and the 3 non-matches are the proofread/tagline items listed above.

### 7.3 Legacy Root Files
| File(s) | Status |
| :--- | :--- |
| `index.html`, `styles.css`, `script.js`, `css/bol-styles.css`, `js/bol-script.js`, `legacy/pages/*` | Replaced by the Next.js routes above. **Deleted (user approved, 2026-12-21)** via `git rm`; originals remain in git history. |
| Root `img/`, `vid/`, `doc/` | Ported to `public/` (see §7.2). **Deleted (user approved, 2026-12-21)** via `git rm`; the uncompressed original videos remain in git history (Git LFS). |

Post-deletion re-check: `tsc --noEmit`, `lint`, `build` pass; all 5 legacy URLs still `308` → `200`; all `public/` assets `200`; structured parity unchanged (70/73, same 3 known items).
