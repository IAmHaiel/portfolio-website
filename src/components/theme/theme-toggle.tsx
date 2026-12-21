"use client";

import { useTheme } from "@/components/theme/theme-provider";

/*
 * DESIGN.md §2.1 bottom-left `Mode` switch: plain text label, hairline track,
 * sliding dot. `aria-checked` is true in dark mode. The dot position is driven
 * by the `.dark` class (not React state) so the first paint is always correct.
 */
export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      role="switch"
      aria-checked={theme === "dark"}
      onClick={toggleTheme}
      className="inline-flex min-h-11 items-center gap-3 rounded-pill px-2 text-frame font-normal text-text-muted transition-colors duration-[var(--dur-fast)] ease-ui hover:bg-pill-hover hover:text-text-primary"
    >
      Mode
      <span
        aria-hidden="true"
        className="relative inline-flex h-4 w-7 items-center rounded-pill ring-1 ring-guide-line ring-inset"
      >
        <span className="absolute left-[3px] size-2.5 rounded-pill bg-dot-active transition-transform duration-[var(--dur-base)] ease-ui dark:translate-x-3" />
      </span>
    </button>
  );
}
