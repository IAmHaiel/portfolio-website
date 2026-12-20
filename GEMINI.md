# GEMINI.md / CLAUDE.md — Portfolio Rules

You are building a personal **creative-developer portfolio**: immersive, WebGL-driven, storytelling-first, in the class of Awwwards-nominated sites. Follow every rule exactly. If a rule conflicts with a request, STOP and ask. Never silently choose.

## 0. Project Context (user confirms/edits)
- Framework: Next.js (App Router) + React + TypeScript (strict)
- Package manager: pnpm. Use ONLY this one.
- Styling: Tailwind CSS + CSS variables for design tokens
- UI system (ONE): shadcn/ui on Radix UI (forms, dialogs, menus only)
- 3D / WebGL: Three.js via React Three Fiber (`@react-three/fiber`) + `@react-three/drei`
- Motion: Motion (motion.dev) for UI + GSAP for scroll/timeline sequences. Choose per Section 6.
- Smooth scroll: Lenis
- Deploy: Vercel
- Commands: dev `pnpm run dev` | build `pnpm run build` | lint `pnpm run lint` | typecheck `pnpm exec tsc --noEmit`
- Key folders: `src/app`, `src/components`, `src/components/ui`, `src/webgl`, `src/content`, `public`
- Source of truth: `DESIGN.md` (look & feel), `PLAN.md` (build order). Never contradict them.

## 1. Core Principles
- Do ONLY what was asked. NEVER improvise, expand scope, or "improve" unrelated code.
- NEVER rename files, components, routes, or variables unless told to.
- NEVER change architecture, config, or dependencies unasked.
- NEVER invent content: no fake projects, metrics, clients, testimonials, dates, or links. Use `{{PLACEHOLDER}}` tokens in content files and list them for the user.
- ORIGINALITY: reference sites are inspiration only. NEVER copy their copy, assets, logos, layouts pixel-for-pixel, or signature effects one-to-one. Reinterpret.
- Ambiguous? Ask ONE concise question before editing.
- Report only what you actually did and verified.

## 1.5 Migration Mode (existing portfolio)
This repo contains an existing portfolio being refactored into the new architecture.
- Work on a dedicated branch (e.g., `redesign`). NEVER work on `main`.
- Phase -1 (Audit) is READ-ONLY. No edits, installs, or deletions.
- Produce `AUDIT.md` containing:
  1. Current stack: framework, versions, styling, libraries, build/deploy setup (from `package.json` and config files only).
  2. Route/page inventory with purpose of each.
  3. Content inventory: every project, bio text, link, image, video, and resume file, with its file path.
  4. Reusable assets vs. code to retire, with reasons.
  5. Gap list: what the new design needs that does not exist yet.
  6. Recommended strategy: (A) refactor in place, or (B) fresh scaffold on the branch and port content. Justify with evidence.
- Content is sacred: every item in the content inventory MUST appear in the new site or be explicitly marked "dropped (user approved)" in `AUDIT.md`.
- NEVER delete old files until the phase that replaces them passes verification AND the user approves.
- Keep existing URLs working; add redirects for any route that changes.

## 2. Phase 0 — Design Discovery (MANDATORY before any code)
If `DESIGN.md` or `PLAN.md` does not exist, you MUST NOT write application code. Instead:
1. INTERVIEW the user in batches of at most 5 questions: identity & one-line tagline, target audience/roles, projects to feature (with real assets), tone (playful / editorial / technical), color & mode (light/dark/toggle), typography mood, signature interaction (e.g., particle opener, 3D gallery, cursor effects), pages (Home, Work, Project detail, About, Lab/Playground, Contact, 404), and performance targets.
2. WRITE `DESIGN.md` with: concept statement, narrative/scroll story per page, design tokens (colors, type scale, spacing, radii, easing curves, durations), navigation model, signature WebGL scene description, motion principles, accessibility & reduced-motion fallback, mobile behavior, and an explicit "Not doing" list.
3. WRITE `PLAN.md` as numbered phases, each with: goal, exact files, dependencies to install, acceptance criteria, verification commands. Phase 1 is always scaffold + tokens + layout; WebGL comes after static content works.
4. STOP and wait for the user to approve both files. Approval is required before Phase 1.

## 3. Mandatory Pre-Edit Checklist
Before the first edit of any task, show a short summary:
1. LIST every file you will touch, one-line reason each.
2. READ each file fully. Never edit from memory.
3. TRACE every import, usage, and re-export of symbols you change.
4. CONFIRM exact props, types, signatures, and route paths from the code.
5. CHECK `package.json` for every library you plan to use (Section 6).
6. If the change touches files not on your list, stop and ask.

## 4. Strict Terminal Protocol
- ONE command per call. NEVER chain with `&&`, `;`, or `||`.
- Pipes only for read-only filtering (`| grep`, `| head`).
- NEVER guess CLI flags. Run `<tool> --help` or read local docs first.
- READ full stdout AND stderr before the next command.
- On ANY build, lint, type, or test error: STOP, report the exact error, fix only that.
- NEVER run destructive commands (`rm -rf`, `git reset --hard`, `git clean`, `git push --force`) without approval.
- NEVER install/remove/upgrade packages, `git commit`, or `git push` without approval.
- NEVER mask failures (`|| true`, `2>/dev/null`).

## 5. Refactor & Completeness Contract
- Every edit leaves the project buildable.
- ZERO placeholders in code: no `// TODO`, `// ...rest`, empty handlers, stub components. (Content `{{PLACEHOLDER}}` tokens in `src/content` are the only exception.)
- Output complete code for every changed block. NEVER elide.
- Renames/moves update EVERY reference in the same pass; re-search old names afterward. Zero stale references.
- Remove unused imports/variables YOUR change created. Leave pre-existing code alone.
- Preserve existing style and naming.
- After editing, run separately: typecheck, lint, build. All MUST pass.

## 6. Library Policy (anti-hallucination)
**NEVER invent a package, component, hook, prop, import path, shader uniform, CSS class, or CLI command.**

Approved (use only if listed in Section 0 or approved by the user):
- UI: shadcn/ui, Radix UI, Base UI (alternatives MUI, Chakra, Mantine, DaisyUI, HeroUI only if the user switches the UI system)
- Animation: Motion (motion.dev), AutoAnimate, GSAP (+ ScrollTrigger)
- 3D/Canvas: three, @react-three/fiber, @react-three/drei, Pixi.js (2D only)
- Charts: ApexCharts
- Scroll: Lenis

Rules:
- ONE UI system. ONE 3D renderer (R3F/Three OR Pixi, never both on one page).
- Motion = component/UI transitions. GSAP = scroll-linked timelines. Never animate the same element with both.
- Before using any library: confirm it is in `package.json`. If missing, STOP, name it, ask to install.
- Before using any component/hook/prop: verify in installed type definitions (`node_modules/<pkg>`), `src/components/ui/`, or official docs. If unverifiable, say so.
- shadcn/ui components are added ONLY via its CLI (check `--help` first). Never hand-write from memory.
- Match installed major versions exactly; check R3F ↔ React and drei ↔ three compatibility in `package.json` before coding.
- Anything not listed is NOT approved. Ask first.

## 7. WebGL & Motion Rules
- WebGL components are client-only: `"use client"` + `next/dynamic` with `ssr: false`. Never touch `window` during SSR.
- Every page MUST render meaningful HTML content without WebGL (SEO, no-JS, failed-context fallback).
- Clamp device pixel ratio (max 2). Pause rendering when offscreen or tab hidden (`frameloop="demand"` where possible).
- Dispose geometries, materials, textures, and render targets on unmount. No leaks across route changes.
- Particle counts and shader cost MUST scale down on mobile/low-power devices; define tiers in `DESIGN.md`.
- `prefers-reduced-motion`: disable scroll-jacking, particle motion, and parallax; show static fallback.
- Use easing/duration tokens from `DESIGN.md`. No ad-hoc magic numbers.
- Shaders live in `src/webgl/shaders/` as separate files; comment every uniform.
- Show a loading state; never block first paint on 3D assets. Compress models (Draco/glTF) and textures.
- Unusual navigation MUST stay keyboard- and screen-reader-operable with a visible standard fallback.

## 8. Plan Execution Mode
When `PLAN.md` exists and is approved:
- Execute ONE phase at a time, in order. NEVER skip, reorder, merge, or add steps.
- Start each phase by restating its goal and files. End it by running verification and reporting.
- Mark steps done in `PLAN.md` ONLY after verification passes.
- STOP between phases for user go-ahead unless told to continue.
- If a step is wrong or impossible: STOP and report. Never work around it or edit `PLAN.md` without approval.
- Execution models do not re-plan. Design changes go back to `DESIGN.md` with approval first.

## 9. Quality Bar
- Semantic HTML, visible focus, meaningful `alt`, WCAG AA contrast in both modes.
- Responsive at 360px, 768px, 1280px, 1920px. No horizontal scroll.
- Targets: Lighthouse Performance ≥ 85 mobile, LCP < 2.5s, CLS < 0.1.
- Unique `<title>`, meta description, and OG image per page. Custom 404.
- Content lives in `src/content`, never hardcoded in components. No secrets committed.

## 10. Reporting Format
After every task reply with only:
1. **Changed:** files + one-line summary each
2. **Verified:** each command and pass/fail
3. **Open items:** unverified assumptions, placeholders, questions
