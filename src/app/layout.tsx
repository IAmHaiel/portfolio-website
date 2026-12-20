import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import "./globals.css";

import { SiteFrame } from "@/components/frame/site-frame";
import { SkipLink } from "@/components/layout/skip-link";
import { SmoothScrollProvider } from "@/components/motion/smooth-scroll-provider";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { site } from "@/content/site";

/* DESIGN.md §4.2: Inter is the only UI font. */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const THEME_STORAGE_KEY = "rev-theme";

/* Runs before first paint: saved choice → OS preference → dark default. */
const themeScript = `(function(){try{var s=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY,
)});var t=s==="light"||s==="dark"?s:(window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark");document.documentElement.classList.toggle("dark",t==="dark");}catch(e){}})();`;

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: site.seo.defaultTitle,
    template: site.seo.titleTemplate,
  },
  description: site.seo.description,
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} dark h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col">
        <ThemeProvider storageKey={THEME_STORAGE_KEY}>
          <SmoothScrollProvider>
            <SkipLink />
            <SiteFrame>
              {/*
               * DESIGN.md §2 safe reading corridor: from `md` the fixed nav and
               * corner blocks are cleared; from `lg` (1024px) both sides keep
               * the specified 240px clearance.
               */}
              <main
                id="main-content"
                tabIndex={-1}
                className="flex-1 focus:outline-none md:py-24 md:pr-[var(--frame-margin)] md:pl-56 lg:px-60"
              >
                {children}
              </main>
            </SiteFrame>
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
