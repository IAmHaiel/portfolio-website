import Link from "next/link";
import { Download } from "lucide-react";

import type { NavItem } from "@/components/layout/header";
import type { ResumeLink, SocialLink } from "@/content/types";

type FooterProps = {
  brand: string;
  nav: NavItem[];
  socials: SocialLink[];
  resume: ResumeLink;
  copyright: string;
};

const footerLinkClass =
  "inline-flex min-h-11 items-center gap-2 text-sm text-text-secondary transition-colors duration-[var(--dur-fast)] ease-subtle hover:text-text-primary";

export function Footer({ brand, nav, socials, resume, copyright }: FooterProps) {
  return (
    <footer className="border-t border-subtle">
      <div className="container-editorial flex flex-col gap-8 py-12 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-3">
          <Link
            href="/"
            className="w-fit font-display text-heading-md font-semibold text-text-primary"
          >
            {brand}
            <span className="sr-only"> — Home</span>
          </Link>
          <p className="font-mono text-mono-sm text-text-muted uppercase">
            {copyright}
          </p>
        </div>

        <div className="flex flex-col gap-2 md:items-end">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={footerLinkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <a href={resume.href} download={resume.fileName} className={footerLinkClass}>
                  <Download className="size-4" aria-hidden="true" />
                  {resume.label}
                </a>
              </li>
            </ul>
          </nav>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {socials.map((social) => (
              <li key={social.platform}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={footerLinkClass}
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
