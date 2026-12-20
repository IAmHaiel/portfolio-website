"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type Theme = "light" | "dark";

type ThemeContextValue = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((listener) => listener());
}

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  notify();
}

function readStoredTheme(storageKey: string): Theme | null {
  try {
    const stored = window.localStorage.getItem(storageKey);
    return stored === "light" || stored === "dark" ? stored : null;
  } catch {
    return null;
  }
}

function getSnapshot(): Theme {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

/* Server HTML always ships with the dark class (DESIGN.md §4.1 default). */
function getServerSnapshot(): Theme {
  return "dark";
}

type ThemeProviderProps = {
  children: ReactNode;
  storageKey: string;
};

export function ThemeProvider({ children, storageKey }: ThemeProviderProps) {
  const subscribe = useCallback(
    (listener: () => void) => {
      listeners.add(listener);

      /* Follow OS changes only while the visitor has no saved preference. */
      const media = window.matchMedia("(prefers-color-scheme: light)");
      const handleSystemChange = () => {
        if (readStoredTheme(storageKey) === null) {
          applyTheme(media.matches ? "light" : "dark");
        }
      };
      media.addEventListener("change", handleSystemChange);

      return () => {
        listeners.delete(listener);
        media.removeEventListener("change", handleSystemChange);
      };
    },
    [storageKey],
  );

  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setTheme = useCallback(
    (next: Theme) => {
      applyTheme(next);
      try {
        window.localStorage.setItem(storageKey, next);
      } catch {
        /* Storage unavailable (private mode): theme still applies for this visit. */
      }
    },
    [storageKey],
  );

  const toggleTheme = useCallback(() => {
    setTheme(getSnapshot() === "dark" ? "light" : "dark");
  }, [setTheme]);

  const value = useMemo(
    () => ({ theme, setTheme, toggleTheme }),
    [theme, setTheme, toggleTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (context === null) {
    throw new Error("useTheme must be used inside <ThemeProvider>.");
  }
  return context;
}
