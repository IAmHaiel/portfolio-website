"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";

import { ScrollCue } from "@/components/frame/scroll-cue";
import { SideNav } from "@/components/frame/side-nav";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { site } from "@/content/site";
import type { SocialPlatform } from "@/content/types";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { duration, ease } from "@/lib/motion-tokens";

/* DESIGN.md §2.1: Facebook stays on /about; the frame lists GitHub and LinkedIn. */
const FRAME_PLATFORMS: SocialPlatform[] = ["github", "linkedin"];

/* Elements the mobile-menu focus trap cycles through. */
const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/* Focusable menu elements that are actually rendered (not inside a collapsed group). */
function getFocusable(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
    (element) => element.getClientRects().length > 0,
  );
}

const linkClass =
  "underline-offset-4 transition-colors duration-[var(--dur-fast)] ease-ui hover:text-text-primary hover:underline";

function Separator() {
  return <span aria-hidden="true"> · </span>;
}

/* Top-left anchor: name → /about, role, and 1-click GitHub · LinkedIn · Email · Résumé. */
function IdentityBlock() {
  const socials = site.socials.filter((social) => FRAME_PLATFORMS.includes(social.platform));

  return (
    <div className="flex flex-col text-frame">
      <Link href="/about" className="w-fit font-medium text-text-primary underline-offset-4 hover:underline">
        {site.displayName} <span aria-hidden="true">→</span>
      </Link>
      <p className="text-text-muted">{site.role}</p>
      <p className="text-text-muted">
        {socials.map((social) => (
          <span key={social.platform}>
            <a href={social.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
              {social.label}
            </a>
            <Separator />
          </span>
        ))}
        <a href={`mailto:${site.email}`} className={linkClass}>
          {site.frameLabels.email}
        </a>
        <Separator />
        <a href={site.resume.href} download={site.resume.fileName} className={linkClass}>
          {site.frameLabels.resume}
        </a>
      </p>
    </div>
  );
}

/* Top-right anchor (desktop) and mobile-menu block: location, availability, affiliation. */
function StatusBlock({ align }: { align: "start" | "end" }) {
  return (
    <div className={`flex flex-col text-frame ${align === "end" ? "items-end text-right" : ""}`}>
      <p className="font-medium text-text-primary">{site.location}</p>
      <p className="text-text-muted">{site.availability}</p>
      <p className="text-text-muted">{site.affiliation}</p>
    </div>
  );
}

/*
 * DESIGN.md §2 fixed corner-anchored frame. Zero chrome: every block is plain
 * text on the page background. From `md` (768px) up the top and bottom blocks
 * are fixed to the viewport corners and the nav floats at the left edge; below
 * `md` the top and bottom blocks sit in the page flow so they never overlap
 * content, and the nav moves into a full-viewport text menu. That menu is a
 * modal dialog: it fades in/out (Motion), traps Tab / Shift+Tab, and closes on
 * Escape, returning focus to the `Menu` button.
 */
export function SiteFrame({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const closeMenu = () => setMenuOpen(false);

  const closeMenuAndRestoreFocus = () => {
    menuButtonRef.current?.focus();
    setMenuOpen(false);
  };

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        menuButtonRef.current?.focus();
        setMenuOpen(false);
        return;
      }
      if (event.key !== "Tab") return;

      const menu = menuRef.current;
      if (menu === null) return;
      /* Menu not rendered (e.g. resized past `md`): leave Tab alone. */
      const focusable = getFocusable(menu);
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      const outside = active === null || !menu.contains(active);

      if (event.shiftKey && (active === first || outside)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || outside)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <>
      <header className="pointer-events-none relative z-50 flex items-start justify-between gap-6 p-[var(--frame-margin)] md:fixed md:inset-x-0 md:top-0">
        <div className="pointer-events-auto">
          <IdentityBlock />
        </div>

        <div className="pointer-events-auto hidden md:block">
          <StatusBlock align="end" />
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          aria-expanded={menuOpen}
          aria-controls={menuId}
          onClick={() => setMenuOpen(true)}
          className="pointer-events-auto -mt-2 -mr-2 inline-flex min-h-11 shrink-0 items-center rounded-pill px-2 text-frame font-medium text-text-primary transition-colors duration-[var(--dur-fast)] ease-ui hover:bg-pill-hover md:hidden"
        >
          {site.frameLabels.menuOpen}
        </button>

        <AnimatePresence>
          {menuOpen ? (
            <motion.div
              key="mobile-menu"
              ref={menuRef}
              id={menuId}
              role="dialog"
              aria-modal="true"
              aria-label={site.frameLabels.menuOpen}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={reducedMotion ? { duration: 0 } : { duration: duration.base, ease: ease.ui }}
              className="pointer-events-auto fixed inset-0 z-50 flex flex-col gap-10 overflow-y-auto bg-canvas p-[var(--frame-margin)] md:hidden"
            >
              <div className="flex justify-end">
                <button
                  type="button"
                  autoFocus
                  onClick={closeMenuAndRestoreFocus}
                  className="-mt-2 -mr-2 inline-flex min-h-11 items-center rounded-pill px-2 text-frame font-medium text-text-primary transition-colors duration-[var(--dur-fast)] ease-ui hover:bg-pill-hover"
                >
                  {site.frameLabels.menuClose}
                </button>
              </div>
              <SideNav onNavigate={closeMenu} />
              <StatusBlock align="start" />
              <div className="-ml-2">
                <ThemeToggle />
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>

      <div className="pointer-events-auto fixed top-1/2 left-[var(--frame-margin)] z-40 hidden max-w-48 -translate-y-1/2 md:block">
        <SideNav />
      </div>

      {children}

      <footer className="pointer-events-none relative z-40 flex items-end justify-between gap-6 p-[var(--frame-margin)] md:fixed md:inset-x-0 md:bottom-0">
        <div className="pointer-events-auto -ml-2">
          <ThemeToggle />
        </div>

        {/* Fixed at every size so the cue also guides scrolling on mobile. */}
        <div className="pointer-events-none fixed bottom-[var(--frame-margin)] left-1/2 -translate-x-1/2">
          <ScrollCue />
        </div>

        <p className="pointer-events-auto text-right text-frame text-text-muted">
          {site.taglineLines[0]}
          <br />
          {site.taglineLines[1]}
        </p>
      </footer>
    </>
  );
}
