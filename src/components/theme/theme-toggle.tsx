"use client";

import { Moon, Sun } from "lucide-react";
import { useAnimate } from "motion/react";

import { useTheme } from "@/components/theme/theme-provider";
import { Button } from "@/components/ui/button";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { duration, ease } from "@/lib/motion-tokens";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const nextTheme = theme === "dark" ? "light" : "dark";
  const [iconScope, animate] = useAnimate<HTMLSpanElement>();
  const reducedMotion = useReducedMotion();

  const handleClick = () => {
    toggleTheme();
    /* Icon morph (DESIGN.md §7) only on user toggles, never on first paint. */
    if (!reducedMotion) {
      animate(
        iconScope.current,
        { rotate: [-90, 0], scale: [0.6, 1], opacity: [0, 1] },
        { duration: duration.base, ease: ease.snappy },
      );
    }
  };

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className="size-11 rounded-pill"
      onClick={handleClick}
      aria-label={`Switch to ${nextTheme} theme`}
    >
      <span ref={iconScope} className="inline-flex">
        {/* Icons swap via the .dark class so the first paint is always correct. */}
        <Sun className="hidden size-5 dark:block" aria-hidden="true" />
        <Moon className="block size-5 dark:hidden" aria-hidden="true" />
      </span>
    </Button>
  );
}
