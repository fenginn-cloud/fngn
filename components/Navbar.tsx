"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { track } from "@vercel/analytics";
import { Menu, X } from "lucide-react";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";
import { useLanguage } from "./LanguageProvider";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeSwitcher } from "./ThemeSwitcher";
import { Logo } from "./Logo";

export function Navbar() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
        scrolled || open
          ? "border-line bg-background/85 backdrop-blur-md"
          : "border-transparent bg-background",
      )}
    >
      <nav className="container-x flex h-[72px] items-center justify-between gap-3 sm:gap-6">
        <Link href="/" aria-label={`${site.brand} ${t.nav.home}`}>
          <Logo eager className="h-9 max-[359px]:h-8 lg:h-11" />
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {t.nav.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={cn(
                "text-[0.85rem] transition-colors hover:text-accent-text",
                isActive(link.href)
                  ? "font-medium text-foreground"
                  : "text-foreground/70",
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher />
          <ThemeSwitcher />
          <a
            href="/iletisim"
            onClick={() => track("nav_lets_talk")}
            className="whitespace-nowrap rounded-full bg-inverse px-5 py-2.5 text-[0.82rem] font-medium text-inverse-foreground transition-colors duration-300 hover:bg-accent-fill hover:text-on-accent"
          >
            {t.nav.letsTalk}
          </a>
        </div>

        <div className="flex items-center gap-1.5 min-[360px]:gap-2 lg:hidden">
          <LanguageSwitcher />
          <ThemeSwitcher />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-foreground"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-line bg-background lg:hidden"
          >
            <div className="container-x flex flex-col py-3">
              {t.nav.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={cn(
                    "border-b border-line py-4 text-lg last:border-b-0",
                    isActive(link.href) ? "text-accent-text" : "text-foreground",
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href="/iletisim"
                onClick={() => {
                  setOpen(false);
                  track("nav_lets_talk");
                }}
                className="btn-primary my-3 w-full"
              >
                {t.nav.letsTalk}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
