"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { flushSync } from "react-dom";
import {
  applyTheme,
  readPreference,
  resolveTheme,
  THEME_STORAGE_KEY,
  type ThemePreference,
} from "@/lib/theme";

interface ViewTransitionLike {
  finished: Promise<void>;
  skipTransition: () => void;
}
type DocumentWithViewTransition = Document & {
  startViewTransition?: (update: () => void) => ViewTransitionLike;
};

interface ThemeContextValue {
  preference: ThemePreference;
  /**
   * `origin` is the element the circular reveal grows from; `onApply` runs in
   * the same frame as the theme change.
   */
  setPreference: (
    next: ThemePreference,
    origin?: HTMLElement | null,
    onApply?: () => void,
  ) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  // Same first render as the server; the real value is read after hydration.
  // Visuals never wait for this: they follow the attributes on <html>.
  const [preference, setState] = useState<ThemePreference>("system");
  const running = useRef<ViewTransitionLike | null>(null);

  useEffect(() => {
    const sync = () => {
      const pref = readPreference();
      setState(pref);
      applyTheme(pref);
    };
    const initial = readPreference();
    setState(initial);
    // The system theme can change between first paint and hydration.
    if (
      document.documentElement.getAttribute("data-theme") !==
      resolveTheme(initial)
    ) {
      applyTheme(initial);
    }

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystem = () => {
      if (readPreference() === "system") applyTheme("system");
    };
    const onStorage = (e: StorageEvent) => {
      if (e.key === THEME_STORAGE_KEY || e.key === null) sync();
    };
    // Pages restored by the back button keep their old DOM.
    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted) sync();
    };

    media.addEventListener("change", onSystem);
    window.addEventListener("storage", onStorage);
    window.addEventListener("pageshow", onPageShow);
    return () => {
      media.removeEventListener("change", onSystem);
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, []);

  const setPreference = useCallback<ThemeContextValue["setPreference"]>(
    (next, origin, onApply) => {
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        /* ignore */
      }

      const commit = () => {
        flushSync(() => {
          setState(next);
          onApply?.();
        });
        applyTheme(next);
      };

      const doc = document as DocumentWithViewTransition;
      const current = document.documentElement.getAttribute("data-theme");
      const unchanged = current === resolveTheme(next);
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      running.current?.skipTransition();
      if (unchanged || reduced || !doc.startViewTransition) {
        commit();
        return;
      }

      const box = origin?.getBoundingClientRect();
      const x = box ? box.left + box.width / 2 : window.innerWidth / 2;
      const y = box ? box.top + box.height / 2 : 0;
      const radius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );

      // The circle is a CSS animation (globals.css) fed by these variables.
      // Do not move it to element.animate(): Chrome 158 crashes the tab when a
      // transition is interrupted while such an animation is running.
      const { style } = document.documentElement;
      style.setProperty("--reveal-x", `${x}px`);
      style.setProperty("--reveal-y", `${y}px`);
      style.setProperty("--reveal-r", `${radius}px`);

      const transition = doc.startViewTransition(commit);
      running.current = transition;
      transition.finished
        .catch(() => {})
        .finally(() => {
          if (running.current === transition) running.current = null;
        });
    },
    [],
  );

  return (
    <ThemeContext.Provider value={{ preference, setPreference }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return ctx;
}
