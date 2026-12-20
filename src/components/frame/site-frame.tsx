"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import Link from "next/link";

import { ScrollCue } from "@/components/frame/scroll-cue";
import { SideNav } from "@/components/frame/side-nav";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { site } from "@/content/site";
import type { SocialPlatform } from "@/content/types";

/* DESIGN.md §2.1: Facebook stays on /about; the frame lists GitHub and LinkedIn. */
const FRAME_PLATFORMS: SocialPlatform[] = ["github", "linkedin"];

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
 * content, and the nav moves into a full-viewport text menu.
 */
export function SiteFrame({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeMenu = () => setMenuOpen(false);

  const closeMenuAndRestoreFocus = () => {
    menuButtonRef.current?.focus();
    setMenuOpen(false);
  };

  return (
    <>
      <header className="pointer-events-none relative z-40 flex items-start justify-between gap-6 p-[var(--frame-margin)] md:fixed md:inset-x-0 md:top-0">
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

        {menuOpen ? (
          <div
            id={menuId}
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
          </div>
        ) : null}
      </header>

      <div className="pointer-events-auto fixed top-1/2 left-[var(--frame-margin)] z-40 hidden max-w-48 -translate-y-1/2 md:block">
        <SideNav />
      </div>

      {children}

      <footer className="pointer-events-none relative z-40 flex items-end justify-between gap-6 p-[var(--frame-margin)] md:fixed md:inset-x-0 md:bottom-0">
        <div className="pointer-events-auto -ml-2">
          <ThemeToggle />
        </div>

        <div className="absolute bottom-[var(--frame-margin)] left-1/2 hidden -translate-x-1/2 md:block">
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
