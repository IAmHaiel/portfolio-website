# DESIGN.md — REV. Portfolio Design Specification

> **Source of Truth for Look, Feel, Motion & Architecture.**
> Built from `AUDIT.md` (sacred content inventory) and Phase 0 Design Discovery.
> Target stack confirmed: Next.js (App Router), React, TypeScript (strict), `pnpm`, Tailwind CSS + CSS variables, `shadcn/ui` (Radix UI), Three.js (`@react-three/fiber` + `@react-three/drei`), Motion (UI), GSAP + ScrollTrigger (scroll timelines), Lenis (smooth scroll), Vercel.

---

## 1. Concept Statement

**REV.** is an atmospheric, editorial creative-developer portfolio for **John Angelo Mikhail A. Reveche** — an Independent Game Developer and Software Developer in the Philippines crafting immersive, story-driven worlds with Unreal Engine, C/C#/C++, 3D art, and original music.

The site translates his core philosophy — *"Games are works of art... a complex system of creativity and expression"* — into a tactile, cinematic web experience. Opening with **Labyrinth Light-Motes**, an interactive WebGL particle field that evokes his flagship Action-RPG *Bringer of Light*, the visitor descends through an editorial storytelling scroll that balances **artistic worldbuilding** (for indie collaborators and game studios) with **systems-level engineering rigor** (for software development and gameplay engineering recruiters).

---

## 2. Audience, Tone & Originality

- **Primary Audience:** Balanced mix of game studio recruiters/hiring managers (Unreal/C++/gameplay), software development industry recruiters, and indie collaborators.
- **Tone:** Atmospheric & editorial — cinematic, craft-focused, story-driven, with crisp technical metadata (engine, systems, dates) that speaks directly to engineers.
- **Originality Guarantee:** Inspired by immersive Awwwards-class WebGL portfolios (particle opener, storytelling scroll, gallery work index, light/dark toggle, playful 404), but reinterpreted 100% around REV.'s game-dev identity, evolved slate/clay palette, and *Bringer of Light* labyrinth light-mote metaphor. Zero copied layouts, copy, or assets.

---

## 3. Page Architecture & Narrative Scroll Story

Every item from `AUDIT.md` is mapped below. Legacy URLs (`/index.html`, `/pages/bol-page.html`, `/pages/ta-page.html`, `/pages/ac-page.html`, `/pages/ssg-page.html`) will permanently redirect (`308`) to their new routes.

### 3.1 Home (`/`) — *The World & The Craft*
1. **Act I — Opener (`100svh`):** Full-viewport **Labyrinth Light-Motes** WebGL canvas behind a quiet editorial composition: `REV.` eyebrow, display headline (*John Angelo Mikhail Reveche*), role line (*Independent Game & Software Developer*), intro paragraph (`AUDIT.md §3.1`), primary CTAs (*Explore Work* → `/work`, *Download Resume* → `/doc/Reveche-Resume.pdf`), and a subtle scroll cue.
2. **Act II — Philosophy & Statement (Scroll-Linked):** As the user scrolls, the particle crest disperses softly into ambient depth while a full-bleed editorial pull-quote reveals his philosophy (*"Games are work of art..."*) paired with a concise link to `/about`.
3. **Act III — Selected Work Reel & Showcase:** Ambient muted gameplay reel (`vid/compilation.mp4`, compressed/lazy-loaded with poster frame and play/pause control) leading into an asymmetric editorial showcase of all 4 projects (*Bringer of Light* featured prominently as flagship, followed by *Tank Attack*, *Action Combat Game*, and *Simple Shooting Game*). Each links to `/work/[slug]` and a CTA leads to the full `/work` gallery.
4. **Act IV — Disciplines & Engineering Craft:** Curated interactive overview of his 10 skills (`AUDIT.md §3.2`) grouped into two scannable lenses — *Engineering & Systems* (Programming C/C#/C++, Gameplay Design, Critical Observation, Attentive to Details, Persistence) and *Worldbuilding & Art* (Storytelling & Narrative, Level Design, 3D Modelling & Texturing, Animation & Rigging, Music Composition/Production) — plus his toolset strip.
5. **Act V — Closing CTA & Footer:** Direct invitation to collaborate or hire (`/contact`), social links (GitHub, LinkedIn, Facebook), navigation links, and copyright (`© 2025 Mikhail Reveche. All rights reserved.`).

### 3.2 Work Gallery (`/work`) — *The Exhibition*
- **Header:** Editorial title, project count (`04`), and category/engine filter pills (`All`, `Unreal Engine 5`, `Unreal Engine 4`, `Action-RPG`, `Combat / Shooter`).
- **Gallery View:** Large-format, museum-style cards with hover image/video preview crossfade, monospace metadata (`ENGINE`, `GENRE`, `YEAR`), and smooth layout transitions (Motion).
- **Keyboard & Reduced-Motion Support:** Every card is a standard semantic `<Link>` with visible focus outlines and static high-res stills when reduced motion is enabled.

### 3.3 Project Detail (`/work/[slug]`) — *The Case Study*
Slugs & legacy redirects:
- `/work/bringer-of-light` ← `/pages/bol-page.html`
- `/work/tank-attack` ← `/pages/ta-page.html`
- `/work/action-combat-game` ← `/pages/ac-page.html`
- `/work/simple-shooting-game` ← `/pages/ssg-page.html`

Structure:
1. **Top Bar:** Back to `/work` link + monospace index (`01 / 04`).
2. **Hero Header:** Display title, metadata grid (`Genre`, `Game Engine`, `Date`), and full-bleed hero image (`next/image` with meaningful `alt`).
3. **Gameplay Showcase:** Lazy-loaded HTML5 `<video controls playsInline preload="metadata">` with poster frame.
4. **Story & Systems Breakdown:** Full project narrative from `AUDIT.md §3.3` plus extracted system pills (e.g., *Lock-On*, *Box Tracing*, *State Machines*, *Hybrid C++/Blueprint*).
5. **Next Project Pagination:** Large editorial link to the next project in the loop.

### 3.4 About (`/about`) — *The Developer Behind the Worlds*
1. **Editorial Hero:** Portrait (`img/rev-2.jpg` & `img/rev.jpg`) paired with the *About Me* intro and *Who Am I?* profile (Caloocan City, Metro Manila; PUP Quezon City BSIT; solo game dev).
2. **Origin Story Timeline:** *How My Game Development Career Started* (childhood inspiration → paper toys → Batch text game → Unreal Engine 4/5).
3. **Philosophy & Hobbies:** Editorial two-column spread with his quote, gaming genres, music composition, and critical observation practice.
4. **Tools & 10-Skill Matrix:** Full 6-tool breakdown (*Unreal Engine 4.27/5*, *Blender*, *FL Studio*, *Photoshop*, *Audacity*, *Notion*) and all 10 skills with complete descriptions from `AUDIT.md §3.2`.
5. **Resume & Contact Strip:** Download Resume (`doc/Reveche-Resume.pdf`) + link to `/contact`.

### 3.5 Lab — *Removed (user approved deviation, 2026-12-20)*
- The `/lab` page, its 2 WebGL studies, and its 2 `{{PLACEHOLDER}}` prototype slots are dropped: not needed for this portfolio. `Lab` is removed from navigation. No redirect is needed (`/lab` never existed on the legacy site).

### 3.6 Contact (`/contact`) — *Start a Conversation*
- **Split Editorial Layout:** Left column with direct availability context, location (Metro Manila, Philippines), Resume download, and social links (GitHub, LinkedIn, Facebook).
- **Right Column (`shadcn/ui` Form):** Validated contact form (`Full Name`, `Email Address`, `Subject`, `Message`) submitting to Web3Forms (`https://api.web3forms.com/submit`) using `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` from `.env.local` (never hardcoded). Includes clear loading, success, and error states.

### 3.7 Custom 404 (`not-found.tsx`) — *"Lost in the Labyrinth"*
- **Playful Concept:** Atmospheric dark/light canvas where moving the pointer (or pressing arrow keys / Tab) casts a soft lantern glow revealing faint labyrinth grid coordinates and the message *"404 — You wandered beyond the map boundary."*
- **Accessibility:** Screen-reader-clear heading, high-contrast primary *"Return to Origin (/)"* button and *"Browse Work (/work)"* link always visible and immediately focusable, plus static glow fallback under `prefers-reduced-motion`.

---

## 4. Design Tokens

All tokens are defined as CSS custom properties in `src/app/globals.css` and mapped to Tailwind utilities. Every foreground/background pairing targets **WCAG AA (≥ 4.5:1 normal text, ≥ 3:1 large text/UI)**.

### 4.1 Color Tokens (Evolved `#37353E` / `#715A5A` Palette)

| Token | Dark Mode (Default) | Light Mode | Usage |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#1C1B22` | `#F6F2EC` | Page background (deep evolved charcoal-slate / warm parchment) |
| `--bg-surface` | `#26242D` | `#EDE6DC` | Elevated cards, panels, secondary sections |
| `--bg-surface-hover` | `#32303B` | `#E3D9CC` | Interactive hover surfaces |
| `--border-subtle` | `rgba(211, 218, 217, 0.12)` | `rgba(38, 36, 45, 0.12)` | Hairlines, dividers |
| `--border-strong` | `rgba(196, 154, 146, 0.35)` | `rgba(113, 90, 90, 0.35)` | Focused/active borders |
| `--text-primary` | `#ECEAE6` | `#1E1C22` | Primary headings & body (contrast > 13:1) |
| `--text-secondary` | `#B5B2BC` | `#4F4B57` | Descriptions, secondary copy (contrast > 6.5:1) |
| `--text-muted` | `#8B8794` | `#6A6573` | Captions, monospace metadata (contrast ≥ 4.5:1) |
| `--accent-clay` | `#C4938B` | `#7A4E48` | Signature evolved clay accent (AA compliant on both modes) |
| `--accent-ember` | `#E2B488` | `#9A6332` | Warm light-mote highlight & interactive glow |
| `--accent-foreground` | `#1C1B22` | `#FBF9F6` | Text on solid accent buttons |
| `--focus-ring` | `#E2B488` | `#7A4E48` | Visible `2px` keyboard focus ring (`offset: 3px`) |

- **Theme Toggle:** Persisted in `localStorage` with an inline pre-hydration script (zero flash of wrong theme), defaulting to system preference or Dark Mode (`#1C1B22`). WebGL particle uniforms smoothly interpolate when the theme toggles.

### 4.2 Typography Scale (Google Fonts via `next/font/google`)

- **Display (`--font-display`):** `Cormorant Garamond` (weights `400`, `500`, `600`, italic `400`) — atmospheric, editorial storytelling voice.
- **Body (`--font-sans`):** `Plus Jakarta Sans` (weights `400`, `500`, `600`, `700`) — crisp, modern readability.
- **Metadata (`--font-mono`):** `JetBrains Mono` (weights `400`, `500`) — engine specs, dates, coordinates, index counters.

| Role | Fluid Size (`clamp`) | Line Height | Tracking | Font |
| :--- | :--- | :--- | :--- | :--- |
| `display-xl` | `clamp(3rem, 7vw, 6.25rem)` | `1.02` | `-0.025em` | Display |
| `display-lg` | `clamp(2.25rem, 4.5vw, 4rem)` | `1.08` | `-0.02em` | Display |
| `heading-md` | `clamp(1.5rem, 2.5vw, 2.25rem)` | `1.2` | `-0.015em` | Display / Sans |
| `heading-sm` | `clamp(1.125rem, 1.5vw, 1.375rem)` | `1.3` | `-0.01em` | Sans `600` |
| `body-lg` | `clamp(1.0625rem, 1.2vw, 1.25rem)` | `1.65` | `0em` | Sans `400` |
| `body-md` | `1rem` (`16px`) | `1.7` | `0em` | Sans `400` |
| `mono-sm` | `0.8125rem` (`13px`) | `1.4` | `0.06em` | Mono `500` (uppercase) |

### 4.3 Spacing, Radii & Layout Grid
- **Container Max Width:** `1360px` (`85rem`), fluid horizontal gutter `clamp(1.25rem, 4vw, 3.5rem)`.
- **Section Vertical Rhythm:** `clamp(5rem, 10vw, 9rem)`.
- **Radii:** `--radius-sm: 0.5rem` (8px), `--radius-md: 1rem` (16px), `--radius-lg: 1.5rem` (24px), `--radius-pill: 9999px`.

### 4.4 Motion Tokens (Easing & Durations)
- `--ease-editorial`: `cubic-bezier(0.22, 1, 0.36, 1)` (primary entrances & reveals)
- `--ease-subtle`: `cubic-bezier(0.4, 0, 0.2, 1)` (hover, theme, color shifts)
- `--ease-snappy`: `cubic-bezier(0.16, 1, 0.3, 1)` (menus, filter transitions, buttons)
- `--dur-fast`: `180ms` | `--dur-base`: `380ms` | `--dur-slow`: `720ms` | `--dur-cinematic`: `1100ms`

---

## 5. Navigation Model

- **Persistent Top Header:** Minimal, translucent (`backdrop-filter: blur(12px)`) bar with:
  - Left: `REV.` wordmark link to `/`
  - Center/Right (Desktop ≥ 768px): `Work`, `About`, `Contact` (active route underlined with `--accent-clay`)
  - Far Right: Light/Dark Mode toggle button (`aria-label` + icon) and Mobile Menu trigger (`<button>` using `shadcn/ui` Sheet/Dialog on `< 768px`, fully keyboard-trapped and `Escape`-closable).
- **Skip Link:** Visually hidden *"Skip to main content"* link (`#main-content`) visible on keyboard focus.
- **Footer Navigation:** Mirrors all primary routes + Resume download + GitHub, LinkedIn, Facebook links.

---

## 6. Signature WebGL Scene — *Labyrinth Light-Motes*

- **Location & Loading:** Client-only (`"use client"`) loaded via `next/dynamic(..., { ssr: false })` inside `src/webgl/`. Never blocks first paint; shows a subtle CSS radial gradient backdrop immediately while Three.js initializes.
- **Visual Concept:** A field of luminous particles (`THREE.Points` with custom `ShaderMaterial`) arranged in a subtle 3D labyrinthine crest/topography that gently breathes. Moving the pointer creates a soft gravitational ripple and lantern-warmth shift; scrolling through Act I → Act II smoothly disperses the crest along Z/Y depth (driven by a shared scroll progress ref, not React state re-renders).
- **Shaders (`src/webgl/shaders/`):** Separate `.glsl` / `.ts` shader modules (`lightMotes.vert`, `lightMotes.frag`; the Lab-only `labyrinthFog` shaders were dropped with §3.5) with every uniform documented (`uTime`, `uPixelRatio`, `uScrollProgress`, `uPointer`, `uColorPrimary`, `uColorAccent`, `uThemeMix`).
- **Performance & Lifecycle Rules:**
  - Clamp DPR: `dpr={[1, 2]}` (capped at `1.5` on low tier).
  - Pause rendering when offscreen (`IntersectionObserver`) or when `document.hidden === true` (`frameloop` switches to `"demand"` / paused).
  - Strict `.dispose()` of all `BufferGeometry`, `ShaderMaterial`, and textures on unmount / route change.
- **Device Performance Tiers:**
  - **Tier High (Desktop GPU, `>= 1024px`, `hardwareConcurrency >= 6`):** `3,200` particles, DPR up to `2`, full curl-noise displacement + pointer ripple.
  - **Tier Medium (Tablets / mid-range laptops, `768px–1023px`):** `1,600` particles, DPR up to `1.5`, simplified noise.
  - **Tier Low (Mobile `< 768px` or `saveData` / low-core devices):** `650` particles, DPR `1`, static gentle drift (no pointer physics) — or pure CSS atmospheric fallback if WebGL context is unavailable.
- **Mount Timing (user approved, 2026-12-20, Phase 6 Lighthouse fix):** Tier High / Medium mount the scene after window `load` once the main thread is idle. Tier Low mounts it only after the visitor's first scroll, tap, or key press (then on idle); until then, and for visitors who never interact, the CSS atmospheric backdrop is shown.

---

## 7. Motion Principles

- **Strict Division of Labor (`GEMINI.md §6`):**
  - **Motion (`motion/react`):** Component entrances, route/filter transitions, theme toggle icon morph, mobile menu, hover elevations.
  - **GSAP + ScrollTrigger:** Scroll-linked narrative sequences on Home (Act I → Act II particle dispersion & editorial quote reveal, horizontal/staggered chapter transitions).
  - **Rule:** Never animate the same DOM element with both Motion and GSAP.
- **Smooth Scroll:** Lenis integrated cleanly with GSAP ScrollTrigger (`lenis.on('scroll', ScrollTrigger.update)`), automatically disabled on touch-only mobile if needed and **completely disabled** under `prefers-reduced-motion: reduce`.

---

## 8. Accessibility & Reduced-Motion Fallbacks

- **No-WebGL / No-JS Fallback:** Every page renders complete, semantic HTML (`<header>`, `<main>`, `<article>`, `<section>`, `<footer>`) with full copy, images, and navigation even if WebGL fails or JS is disabled.
- **`prefers-reduced-motion: reduce`:**
  - Disables Lenis smooth scroll, GSAP scroll-jacking/parallax, and particle animation.
  - Renders a single static frame of the WebGL scene (or static radial atmospheric backdrop).
  - Replaces slide/scale transitions with instant or subtle opacity fades (`<= 150ms`).
- **Media & Controls:** Meaningful `alt` text on every image; no autoplay video without visible pause/mute control; no `<a href><button>` nesting; visible `:focus-visible` outlines on every interactive element.

---

## 9. Mobile Behavior & Performance Targets

- **Tested Breakpoints:** `360px`, `768px`, `1280px`, `1920px` — strict `overflow-x: clip`, zero horizontal scroll.
- **Mobile Layout:** Single-column editorial flow, generous tap targets (`>= 44×44px`), mobile Sheet navigation, Tier Low WebGL budget.
- **Targets:** Lighthouse Performance `≥ 85` mobile, LCP `< 2.5s`, CLS `< 0.1`.
- **Media Optimization Plan (Addressing `AUDIT.md` Heavy Assets):**
  - Convert/serve all project PNGs (`23.8 MB` raw) through `next/image` (WebP/AVIF, responsive `sizes`, `priority` only on above-the-fold hero).
  - Compress/transcode the 5 gameplay MP4s (`316.7 MB` raw, especially `compilation.mp4` at `132.7 MB`) into web-optimized H.264/MP4 (or WebM) targets (`< 5–10 MB` for reel, `< 15 MB` per project video) with static poster images and `preload="metadata"` so first paint and LCP are never blocked by video downloads.

---

## 10. Explicit "Not Doing" List

- **No fake content:** No invented clients, testimonials, awards, metrics, or dummy projects.
- **No heavy 3D GLTF game models on first load:** Opener uses procedural lightweight geometry/particles so LCP stays `< 2.5s`.
- **No sound autoplay:** Even though Mikhail composes music, no audio autoplays on page load.
- **No custom cursor that hides the native pointer** or breaks accessibility/touch devices.
- **No CMS or database backend:** Content lives cleanly in typed `src/content/` TypeScript modules.
- **No Pixi.js or secondary UI libraries:** Strictly `shadcn/ui` + Radix UI and Three.js/R3F only.
- **No deleting legacy root files** until every replacement phase passes verification and receives explicit user approval.
