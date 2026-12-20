# PLAN.md — REV. Portfolio Redesign Plan

> **Source of Truth:** `DESIGN.md` (flat, borderless corner-frame WebGL portfolio) & `AUDIT.md` (sacred content inventory).
> **Active Branch:** `redesign` (verified via `git branch --show-current`).
> **Execution Rule (`GEMINI.md §8`):** Execute ONE phase at a time, in order. Mark checkboxes `[x]` only after all verification commands pass. Stop between phases for user go-ahead.

---

## 0. Current Branch Inspection (`redesign`)

### (a) Conflicting Code to Remove or Rewrite
- **Lab references:** Verified `0` matches in `src/` today; add permanent redirect `/lab` → `/work` in `next.config.ts` and re-verify zero matches across `src/` and `public/`.
- **Removed route (`/contact`):** `src/app/contact/page.tsx`, `src/components/contact/contact-form.tsx` (replaced by 1-click Email + Résumé in the fixed top-left frame; add `/contact` → `/about` redirect).
- **Conflicting frame, chrome & unused UI primitives:**
  - `src/components/layout/header.tsx` (blurred top nav bar — remove)
  - `src/components/layout/footer.tsx` (bottom footer bar — remove)
  - `src/components/theme/theme-toggle.tsx` (header icon button — rewrite as bottom-left `Mode` pill switch)
  - `src/components/ui/sheet.tsx`, `src/components/ui/badge.tsx`, `src/components/ui/input.tsx`, `src/components/ui/textarea.tsx`, `src/components/ui/label.tsx`, `src/components/ui/button.tsx` (old bordered/card/form chrome — remove unused files after rewriting dependent pages)
- **Conflicting design tokens, fonts & OG branding:**
  - `src/app/globals.css` (old `#1C1B22` / `#C4938B` rose-clay tokens — rewrite to flat `#F5F3EE` / `#101011` tokens)
  - `src/app/layout.tsx` (old 3-font loader + Header/Footer — rewrite to single `Inter` grotesk + fixed corner frame)
  - `src/app/opengraph-image.tsx` (old palette/serif branding — rewrite to match new flat grotesk palette)
  - `src/lib/motion-tokens.ts` (update to `DESIGN.md §4.4` easing/duration tokens)
- **Conflicting pages, WebGL & motion:**
  - `src/app/page.tsx`, `src/components/home/story-scroll.tsx` (old 5-act editorial layout)
  - `src/app/work/page.tsx`, `src/components/work/work-gallery.tsx` (old bordered card grid & filter pills)
  - `src/app/work/[slug]/page.tsx` (old 5-section layout — rewrite to mandatory 8-section shared template)
  - `src/app/about/page.tsx` (old multi-section editorial layout)
  - `src/app/not-found.tsx`, `src/components/not-found/labyrinth-lantern.tsx` (old CSS lantern mask — rewrite to playful particle 404)
  - `src/webgl/light-motes-canvas.tsx`, `src/webgl/scenes/light-motes-scene.tsx`, `src/webgl/shaders/light-motes.vert.ts`, `src/webgl/shaders/light-motes.frag.ts` (old Labyrinth Light-Motes scene — replace with particle opener, headline transitions, and 404 particle stage)
- **Content modules to refactor:**
  - `src/content/projects.ts` → split into one typed file per project in `src/content/projects/<slug>.ts` + `src/content/projects/index.ts` matching the shared 8-section template.
  - `src/content/site.ts`, `src/content/types.ts`, `src/content/pages.ts`, `src/content/skills.ts` → update for `Home` / `Work` / `About` nav, Email, affiliation, 2-line tagline, Work groups, and Engine / Languages / Tools skill grouping.

### (b) Reusable Infrastructure (Keep)
- **Framework & tooling configs:** `package.json`, `pnpm-lock.yaml`, `pnpm-workspace.yaml`, `tsconfig.json` (`strict: true`), `eslint.config.mjs`, `components.json`, `.gitignore`, `.gitattributes`, `.env.example`, `AGENTS.md`.
- **Installed packages (all already in `package.json`):** `next@16.5.3`, `react@19.3.1`, `react-dom@19.3.1`, `typescript@^5`, `tailwindcss@4.3.3`, `@tailwindcss/turbopack@4.3.3`, `three@0.187.0`, `@types/three@0.187.0`, `@react-three/fiber@9.8.2`, `@react-three/drei@10.7.9`, `motion@15.0.3`, `gsap@3.15.1`, `lenis@1.3.32`, `radix-ui@1.9.1`, `playwright@^1.66.1`.
- **Routing & build config:** `next.config.ts` (keep `cacheComponents`, `partialPrefetching`, Turbopack CSS rule, and all 5 legacy `.html` redirects; add `/lab` and `/contact` redirects).
- **Ported media in `public/`:** `public/doc/Reveche-Resume.pdf`, `public/img/{rev,rev-2}.jpg`, `public/img/project{1,3,4,8}.png`, `public/img/posters/*.jpg` (5 posters), `public/vid/*.mp4` (5 compressed videos).
- **Reusable utilities & hooks:** `src/hooks/use-reduced-motion.ts`, `src/components/theme/theme-provider.tsx`, `src/components/layout/skip-link.tsx`, `src/components/motion/smooth-scroll-provider.tsx`, `src/webgl/device-tier.ts` (update tier budgets to `DESIGN.md §5.1`), `src/lib/utils.ts`, `src/content/about.ts`.

---

## Phase 1 — Cleanup, Redirects, Design Tokens & Light/Dark Mode

- [x] **Status:** Done (2026-12-21 — Lab search, typecheck, lint, build all passed)

### Goal
Remove conflicting old layout chrome (`header.tsx`, `footer.tsx`), removed routes (`/contact`), old WebGL/404/UI files, and any Lab references; add permanent redirects for removed routes (`/lab` → `/work`, `/contact` → `/about`); implement the flat warm off-white / warm near-black CSS tokens, single `Inter` grotesk font, and light/dark `Mode` switch.

### Exact Files
- **Modify:**
  - `next.config.ts` (add `308` permanent redirects: `/lab` → `/work`, `/contact` → `/about`, keeping all 5 legacy `.html` redirects)
  - `src/app/globals.css` (rewrite with `DESIGN.md §4` tokens: `--bg-canvas`, `--text-primary`, `--text-muted`, `--bg-pill-hover`, `--bg-code`, `--guide-line`, `--dot-active`, `--particle-primary`, `--particle-secondary`, `--focus-ring`, spacing, radii, motion tokens)
  - `src/app/layout.tsx` (load `Inter` via `next/font/google`, keep pre-hydration no-flash theme script, remove `Header` & `Footer`, render `SkipLink` + `<main id="main-content">` shell)
  - `src/components/theme/theme-provider.tsx` (align with new light/dark tokens and `localStorage` persistence)
  - `src/components/theme/theme-toggle.tsx` (rewrite as minimal borderless pill switch labeled `Mode`, `role="switch"`, `aria-checked`)
  - `src/lib/motion-tokens.ts` (update to `DESIGN.md §4.4` tokens)
  - `src/app/opengraph-image.tsx` (update to flat off-black/off-white grotesk design)
  - `src/app/page.tsx`, `src/app/work/page.tsx`, `src/app/work/[slug]/page.tsx`, `src/app/about/page.tsx`, `src/app/not-found.tsx` (temporary minimal clean shells so the project stays buildable after removing old components)
- **Remove:**
  - `src/app/contact/page.tsx`, `src/components/contact/contact-form.tsx`
  - `src/components/layout/header.tsx`, `src/components/layout/footer.tsx`
  - `src/components/home/story-scroll.tsx`, `src/components/work/work-gallery.tsx`, `src/components/not-found/labyrinth-lantern.tsx`, `src/components/motion/reveal.tsx`
  - `src/webgl/light-motes-canvas.tsx`, `src/webgl/scenes/light-motes-scene.tsx`, `src/webgl/shaders/light-motes.vert.ts`, `src/webgl/shaders/light-motes.frag.ts`
  - `src/components/ui/sheet.tsx`, `src/components/ui/badge.tsx`, `src/components/ui/input.tsx`, `src/components/ui/textarea.tsx`, `src/components/ui/label.tsx`, `src/components/ui/button.tsx`

### Dependencies Needing Approval
- None (all packages already installed).

### Acceptance Criteria
1. **No route, component, link, or content reference to Lab remains (search confirms zero matches).**
2. `/lab` redirects (`308`) to `/work`; `/contact` redirects (`308`) to `/about`; all 5 legacy `.html` redirects still work.
3. Flat `#F5F3EE` (light) / `#101011` (dark) background, WCAG AA+ text contrast, single `Inter` grotesk font, and zero-flash `Mode` toggle verified.
4. Build remains completely clean with zero stale imports.

### Verification Commands (Run Separately)
1. `Select-String -Path (Get-ChildItem -Path src -Recurse -File) -Pattern '\blab\b' -CaseSensitive:$false`
2. `pnpm exec tsc --noEmit`
3. `pnpm run lint`
4. `pnpm run build`

---

## Phase 2 — Fixed Corner-Anchored Frame & Borderless Side Navigation (DOM Only)

- [x] **Status:** Done (2026-12-21 — typecheck, lint, build all passed)

### Goal
Build the persistent, full-viewport corner-anchored frame and left-edge borderless navigation (`Home`, `Work`, `About`) with in-place `Work` expansion (group labels, indented project links, thin muted vertical guide line) and mobile collapsed text menu. **DOM only, zero WebGL, simple CSS/opacity fade.**

### Exact Files
- **Create:**
  - `src/components/frame/site-frame.tsx` (fixed full-viewport frame anchoring top-left identity/links, top-right location/availability/affiliation, left-edge nav, bottom-left `Mode` toggle, bottom-center static scroll cue placeholder, bottom-right 2-line tagline, plus mobile borderless text menu toggle)
  - `src/components/frame/side-nav.tsx` (vertically centered `Home`, `Work`, `About` plain text list with `4px` active dot, borderless hover pill, in-place `Work` expansion with group labels + `1px` muted vertical guide line + simple fade)
  - `src/components/frame/scroll-cue.tsx` (thin hand-drawn-style SVG down arrow, static in Phase 2)
- **Modify:**
  - `src/content/types.ts` (add frame fields: `email`, `availability`, `affiliation`, `taglineLines`, `WorkGroup`, `WorkNavItem`)
  - `src/content/site.ts` (update nav to exact `Home`, `Work`, `About`; add top-left role `"Gameplay Programmer — Unreal Engine, C++"`, `GitHub · LinkedIn · Email · Résumé`, top-right 3 lines, bottom-right `{{TAGLINE}}`)
  - `src/app/layout.tsx` (wrap children in `SiteFrame` with safe center reading corridor and `SmoothScrollProvider`)

### Dependencies Needing Approval
- None.

### Acceptance Criteria
1. **No element in the frame has a border, background bar, or panel. Nav contains exactly Home, Work, About.**
2. All 6 frame anchors match `DESIGN.md §2.1` with uniform `24–32px` desktop outer margin (`20px` mobile).
3. Selecting `Work` expands grouped sub-items in place with a thin muted vertical guide line and clean keyboard navigation (`aria-expanded`, `aria-controls`, visible `:focus-visible`).
4. Mobile (`360px`) collapses corner blocks cleanly to top/bottom with a minimal borderless text menu toggle and zero horizontal scroll.

### Verification Commands (Run Separately)
1. `pnpm exec tsc --noEmit`
2. `pnpm run lint`
3. `pnpm run build`

---

## Phase 3 — Content Pages (Home, Work, Shared Project Template, About, 404)

- [x] **Status:** Done (2026-12-21 — typecheck, lint, build all passed)

### Goal
Refactor project content into one typed file per project in `src/content/projects/` following the mandatory 8-section shared template, and build all static DOM pages (`Home`, `Work`, `/work/[slug]`, `About`, `404`) populated from `AUDIT.md` with explicit `{{PLACEHOLDER}}` tokens for missing fields.

### Exact Files
- **Create:**
  - `src/content/projects/bringer-of-light.ts`
  - `src/content/projects/action-combat-game.ts`
  - `src/content/projects/simple-shooting-game.ts`
  - `src/content/projects/tank-attack.ts`
  - `src/content/projects/index.ts` (ordered groups: `Games — HAYL Entertainment` containing all 4 `AUDIT.md` games — Bringer of Light, Action Combat Game, Simple Shooting Game, Tank Attack — and `Other work — Web & Backend` with explicit `{{PLACEHOLDER}}` handling)
  - `src/components/work/project-template.tsx` (ONE shared 8-section template: Hero media → At a glance → Summary → Systems breakdown → Challenges & solutions → Results & learnings → Links → Next/previous project)
  - `src/components/work/hero-media.tsx` (muted autoplay looping video with poster fallback and accessible play/pause control)
- **Modify:**
  - `src/content/types.ts` (define strict `ProjectCaseStudy`, `AtAGlance`, `SystemBreakdownItem`, `ChallengeSolution`, `ProjectLinks`, `TechnicalSkillGroup`)
  - `src/content/skills.ts` (regroup skills by `Engine`, `Languages`, `Tools` while retaining all 10 `AUDIT.md` skills)
  - `src/content/pages.ts` (update copy for Home center headlines, Work index, About headings, and 404)
  - `src/app/page.tsx` (Home center-column DOM sections: opener landing state + `"This way to the gallery"` + year range `2023 — Present` + direct link to `/work`, readable in `< 2s` with WebGL off)
  - `src/app/work/page.tsx` (borderless, cardless typographic Work index grouped by Work groups)
  - `src/app/work/[slug]/page.tsx` (`generateStaticParams`, `generateMetadata`, renders `ProjectTemplate`)
  - `src/app/about/page.tsx` (center-column short story, Engine / Languages / Tools skills, portraits, Résumé + Email + social links)
  - `src/app/not-found.tsx` (static accessible `"404 — Off the navmesh"` center content + return links to `/` and `/work`)
- **Remove:**
  - `src/content/projects.ts` (replaced by `src/content/projects/*`)

### Dependencies Needing Approval
- None.

### Acceptance Criteria
1. **Every project page follows the shared template. Résumé and email reachable from any page in one click.**
2. Home corners answer within 10 seconds: name, target role, availability, location, email, résumé.
3. One typed file per project in `src/content/projects/`; zero invented metrics, code, or media (`{{PLACEHOLDER}}` tokens used for missing fields).
4. Every page has unique `<title>`, meta description, semantic landmarks, meaningful `alt` text, and is 100% readable in `< 2s` with WebGL off.

### Verification Commands (Run Separately)
1. `pnpm exec tsc --noEmit`
2. `pnpm run lint`
3. `pnpm run build`

---

## Phase 4 — WebGL Particle Stage (Opener, Headline Transitions & 404 Scene)

- [x] **Status:** Done (2026-12-21 — typecheck, lint, build all passed)

### Goal
Build the client-only Three.js / React Three Fiber particle stage for the Home opener (original `REV` formation with remembered `Skip intro`), scroll-driven particle-to-DOM section headline transitions, and the playful particle `404` scene — with strict performance tiers, DPR clamping, disposal, and reduced-motion / mobile fallbacks.

### Exact Files
- **Create:**
  - `src/webgl/shaders/particle-stage.vert.ts` (vertex shader; every uniform commented)
  - `src/webgl/shaders/particle-stage.frag.ts` (fragment shader; every uniform commented)
  - `src/webgl/point-sampler.ts` (offscreen 2D canvas sampler generating point clouds for `REV` opener, section headlines, and `404`)
  - `src/webgl/scenes/particle-stage-scene.tsx` (`THREE.Points` + `ShaderMaterial`, morph transitions, theme color interpolation, pointer field, offscreen/tab-hidden pause, strict `.dispose()` on unmount)
  - `src/webgl/particle-stage-canvas.tsx` (`"use client"` + `next/dynamic(..., { ssr: false })` wrapper with WebGL error boundary, `Skip intro` state in `localStorage`, and reduced-motion/no-WebGL fallback)
  - `src/components/home/home-stage.tsx` (GSAP ScrollTrigger scroll progress ref driving section headline particle-to-DOM transitions)
  - `src/webgl/not-found-stage.tsx` (playful particle `404` canvas with pointer dodge + keyboard arrow interaction and reduced-motion fallback)
- **Modify:**
  - `src/webgl/device-tier.ts` (update tiers per `DESIGN.md §5.1`: Desktop `4,500` / DPR `2`, Mobile `2,000` / DPR `1.5`, Low-Power `750` or CSS fallback / DPR `1`)
  - `src/app/page.tsx` (mount `HomeStage` + `ParticleStageCanvas`)
  - `src/app/not-found.tsx` (mount `NotFoundStage`)

### Dependencies Needing Approval
- None (`three`, `@types/three`, `@react-three/fiber`, `@react-three/drei`, `gsap` already installed).

### Acceptance Criteria
1. All WebGL components are client-only (`"use client"` + `next/dynamic` `ssr: false`); SSR never touches `window`.
2. Opener animates particles into `REV` formation and resolves to content; `Skip intro` works immediately and is remembered in `localStorage`.
3. Section headlines form from particles then resolve into selectable, accessible DOM text.
4. `prefers-reduced-motion: reduce` mounts zero particles and shows instant DOM text; DPR is clamped per tier; rendering pauses when offscreen/hidden; geometries/materials dispose cleanly on route change.

### Verification Commands (Run Separately)
1. `pnpm exec tsc --noEmit`
2. `pnpm run lint`
3. `pnpm run build`

---

## Phase 5 — Nav Sub-Item Particle Transition, Scroll Cue Animation & Polish

- [x] **Status:** Done (2026-12-21 — typecheck, lint, build all passed)

### Goal
Add the particle/dissolve transition for expanding `Work` nav sub-items, gentle animation for the hand-drawn bottom-center scroll cue, and restrained UI/focus polish — keeping Motion (UI) and GSAP (scroll) strictly separated.

### Exact Files
- **Create:**
  - `src/components/frame/nav-dissolve-item.tsx` (lightweight particle/dissolve entrance that settles cleanly into crisp DOM text; instant opacity under `prefers-reduced-motion`)
- **Modify:**
  - `src/components/frame/side-nav.tsx` (wire `NavDissolveItem` for Work group labels and project sub-items using `motion/react` + `--ease-settle`)
  - `src/components/frame/scroll-cue.tsx` (add gentle vertical loop animation on scrollable views, hide at bottom, static under `prefers-reduced-motion`)
  - `src/components/frame/site-frame.tsx` (polish mobile borderless text menu transition, focus trapping, and `Escape` handling)

### Dependencies Needing Approval
- None (`motion` already installed).

### Acceptance Criteria
1. Expanding `Work` materializes sub-items with a smooth particle/dissolve effect and settles into crisp, selectable DOM text.
2. Scroll cue animates gently on desktop/mobile when scrollable and stays static under `prefers-reduced-motion`.
3. Motion handles only UI transitions; GSAP handles only scroll timelines; zero elements are animated by both.
4. Full keyboard navigation (Tab order, Shift+Tab, Escape, Enter/Space) verified with visible `:focus-visible` outlines in both light and dark modes.

### Verification Commands (Run Separately)
1. `pnpm exec tsc --noEmit`
2. `pnpm run lint`
3. `pnpm run build`

---

## Phase 6 — Parity Check, Redirect Verification, Performance QA & Cleanup

- [x] **Status:** Done (2026-12-21 — parity, redirects, responsive/a11y sweep, Lighthouse mobile, Lab search, typecheck, lint, build all passed; see `AUDIT.md` §8)

### Goal
Verify 100% content parity against `AUDIT.md`, confirm every legacy and removed-route redirect works, verify responsive layout (`360px`, `768px`, `1280px`, `1920px`), accessibility, reduced-motion, and Lighthouse performance targets, and remove any remaining retired files after explicit user approval.

### Exact Files
- **Modify:**
  - `AUDIT.md` (append updated parity sign-off against the new `DESIGN.md` & `PLAN.md`, recording any user-approved drops)
  - `PLAN.md` (mark Phase 6 complete only after all checks pass)
- **Cleanup (only after verification passes AND user approves):**
  - Remove any leftover unused files or unused dependencies identified during QA.

### Dependencies Needing Approval
- None.

### Acceptance Criteria
1. **Every AUDIT.md content item is migrated or marked dropped (user approved).**
2. All redirects verified (`308` → `200`): `/index.html` → `/`, `/pages/bol-page.html` → `/work/bringer-of-light`, `/pages/ta-page.html` → `/work/tank-attack`, `/pages/ac-page.html` → `/work/action-combat-game`, `/pages/ssg-page.html` → `/work/simple-shooting-game`, `/lab` → `/work`, `/contact` → `/about`.
3. Zero Lab references anywhere in `src/` or `public/`.
4. Responsive sweep passes at `360px`, `768px`, `1280px`, `1920px` (light + dark, motion + reduced-motion, WebGL off) with zero horizontal scroll, WCAG AA contrast, and first content readable within `< 2s`.
5. Lighthouse mobile targets checked: Performance `≥ 85`, LCP `< 2.5s`, CLS `< 0.1`.

### Verification Commands (Run Separately)
1. `Select-String -Path (Get-ChildItem -Path src -Recurse -File) -Pattern '\blab\b' -CaseSensitive:$false`
2. `pnpm exec tsc --noEmit`
3. `pnpm run lint`
4. `pnpm run build`
