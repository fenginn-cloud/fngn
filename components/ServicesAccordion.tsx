"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BriefcaseBusiness,
  Clapperboard,
  CodeXml,
  Megaphone,
  Minus,
  Palette,
  Plus,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { SectionHeading } from "./SectionHeading";
import { Starburst } from "./Decor";
import { ArrowUpRight } from "./icons";
import { activeServiceGroups, type ServiceGroupId } from "@/data/services";
import { cn } from "@/lib/utils";

const icons: Record<ServiceGroupId, LucideIcon> = {
  marketing: Megaphone,
  design: Palette,
  production: Clapperboard,
  software: CodeXml,
  corporate: BriefcaseBusiness,
};

const reveal = {
  initial: { height: 0, opacity: 0 },
  animate: { height: "auto", opacity: 1 },
  exit: { height: 0, opacity: 0 },
  transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
} as const;

function ServiceArt({ Icon }: { Icon: LucideIcon }) {
  return (
    <div className="relative aspect-[4/3] w-full max-w-[17rem] overflow-hidden rounded-2xl bg-art dark:ring-1 dark:ring-inset dark:ring-line">
      <svg
        viewBox="0 0 200 200"
        className="absolute -right-10 -top-10 h-48 w-48 text-accent/25"
        fill="none"
        stroke="currentColor"
        aria-hidden="true"
      >
        <circle cx="100" cy="100" r="92" strokeDasharray="2 7" />
        <circle cx="100" cy="100" r="60" />
      </svg>
      <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl bg-card text-accent shadow-card">
        <Icon className="h-7 w-7" />
      </span>
      <a
        href="/iletisim"
        aria-label="İletişim / Contact"
        className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-inverse text-inverse-foreground transition-colors hover:bg-accent hover:text-on-accent"
      >
        <ArrowUpRight className="h-4 w-4" />
      </a>
    </div>
  );
}

function ServiceList({ names }: { names: string[] }) {
  return (
    <ul className="mt-4 space-y-2">
      {names.map((name) => (
        <li key={name} className="flex gap-2.5 text-[0.9rem] leading-snug text-foreground">
          <span aria-hidden="true" className="mt-[0.45em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
          {name}
        </li>
      ))}
    </ul>
  );
}

export function ServicesAccordion() {
  const { t, lang } = useLanguage();
  const s = t.agency.services;
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="services"
      className="relative scroll-mt-20 overflow-hidden bg-surface py-20 sm:py-28"
    >
      <Starburst className="absolute right-[18%] top-10 hidden h-44 w-44 lg:block" />
      <div className="container-x relative">
        <SectionHeading title={s.title} description={s.description} />

        <ul className="mt-14 border-t border-line">
          {activeServiceGroups.map((group, i) => {
            const isOpen = open === i;
            const Icon = icons[group.id];
            const title = group.title[lang];
            const description = group.description[lang];
            const names = group.services.map((x) => x.name[lang]);
            const num = String(i + 1).padStart(2, "0");
            const toggle = () => setOpen(isOpen ? null : i);
            return (
              <li
                key={group.id}
                className="grid grid-cols-[2.5rem_1fr_2rem] items-start gap-x-4 border-b border-line py-7 md:grid-cols-[3.5rem_1.25fr_1.5fr_1.5fr_2rem] md:gap-x-8"
              >
                <span className="pt-0.5 text-sm italic text-subtle">{num}</span>

                <button
                  type="button"
                  onClick={toggle}
                  className="text-left text-[1.05rem] font-medium text-foreground transition-colors hover:text-accent-text"
                >
                  {title}
                </button>

                {/* Desktop: col 3 = art when open, description when closed */}
                <div className="hidden md:block">
                  <AnimatePresence initial={false} mode="wait">
                    {isOpen ? (
                      <motion.div key="art" {...reveal} className="overflow-hidden">
                        <ServiceArt Icon={Icon} />
                      </motion.div>
                    ) : (
                      <motion.p
                        key="desc"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="text-[0.8rem] leading-relaxed text-muted"
                      >
                        {description}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                {/* Desktop: col 4 = description when open */}
                <div className="hidden md:block">
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <p className="text-[0.85rem] leading-relaxed text-muted">
                          {description}
                        </p>
                        <ServiceList names={names} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <button
                  type="button"
                  onClick={toggle}
                  aria-expanded={isOpen}
                  aria-label={title}
                  className={cn(
                    "flex h-7 w-7 items-center justify-center justify-self-end rounded-full transition-colors duration-300",
                    isOpen
                      ? "bg-accent text-on-accent"
                      : "bg-inverse text-inverse-foreground hover:bg-accent hover:text-on-accent",
                  )}
                >
                  {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                </button>

                {/* Mobile: expanded content under the row */}
                <div className="col-span-3 md:hidden">
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div {...reveal} className="overflow-hidden">
                        <div className="space-y-4 pt-5">
                          <p className="text-sm leading-relaxed text-muted">
                            {description}
                          </p>
                          <ServiceList names={names} />
                          <ServiceArt Icon={Icon} />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
