"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Monitor, Moon, Sun } from "lucide-react";
import type { ThemePreference } from "@/lib/theme";
import { cn } from "@/lib/utils";
import { useLanguage } from "./LanguageProvider";
import { useTheme } from "./ThemeProvider";

const options = [
  { value: "light", Icon: Sun },
  { value: "dark", Icon: Moon },
  { value: "system", Icon: Monitor },
] as const;

/** Off-screen logo variants are lazy; fetch them before the theme flips. */
function warmThemedImages() {
  document
    .querySelectorAll<HTMLImageElement>("img[data-themed]")
    .forEach((img) => {
      img.loading = "eager";
    });
}

export function ThemeSwitcher({ className }: { className?: string }) {
  const { t } = useLanguage();
  const { preference, setPreference } = useTheme();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const items = useRef<(HTMLButtonElement | null)[]>([]);
  const th = t.theme;

  // Move focus to the current choice when the menu opens.
  useEffect(() => {
    if (!open) return;
    items.current[options.findIndex((o) => o.value === preference)]?.focus();
    const onPointerDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const close = () => {
    setOpen(false);
    button.current?.focus({ preventScroll: true });
  };

  const choose = (value: ThemePreference) =>
    setPreference(value, button.current, close);

  const onMenuKeyDown = (e: KeyboardEvent) => {
    const n = options.length;
    const i = items.current.findIndex((el) => el === document.activeElement);
    const to = {
      ArrowDown: (i + 1) % n,
      ArrowUp: (i - 1 + n) % n,
      Home: 0,
      End: n - 1,
    }[e.key];
    if (to !== undefined) {
      e.preventDefault();
      items.current[to]?.focus();
    } else if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      close();
    } else if (e.key === "Tab") {
      setOpen(false);
    }
  };

  return (
    <div ref={root} className={cn("relative", className)}>
      <button
        ref={button}
        type="button"
        onClick={() => setOpen((v) => !v)}
        onPointerEnter={warmThemedImages}
        onFocus={warmThemedImages}
        aria-label={`${th.label}: ${th[preference]}`}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        className="theme-button relative flex h-10 w-10 items-center justify-center rounded-full border border-line text-foreground transition-[border-color,background-color,transform] duration-300 hover:bg-surface-2/60 active:scale-95"
      >
        {options.map(({ value, Icon }) => (
          <Icon
            key={value}
            aria-hidden="true"
            data-icon={value}
            className="theme-icon h-[1.05rem] w-[1.05rem]"
            strokeWidth={1.8}
          />
        ))}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id={menuId}
            role="menu"
            aria-label={th.label}
            onKeyDown={onMenuKeyDown}
            initial={reduce ? false : { opacity: 0, y: -6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "calc(100% - 20px) 0" }}
            className="absolute right-0 top-[calc(100%+10px)] z-10 w-44 rounded-2xl border border-line bg-card p-1.5 shadow-pop"
          >
            {options.map(({ value, Icon }, i) => {
              const active = preference === value;
              return (
                <button
                  key={value}
                  ref={(el) => {
                    items.current[i] = el;
                  }}
                  type="button"
                  role="menuitemradio"
                  aria-checked={active}
                  tabIndex={active ? 0 : -1}
                  onClick={() => choose(value)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors duration-200 hover:bg-surface-2",
                    active ? "font-medium text-foreground" : "text-muted hover:text-foreground",
                  )}
                >
                  <Icon aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
                  <span className="flex-1">{th[value]}</span>
                  {active && (
                    <Check aria-hidden="true" className="h-4 w-4 text-accent" />
                  )}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
