"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { categories, projects, type Category } from "@/data/projects";
import { localizeProject } from "@/data/projectsI18n";
import { SectionHeading } from "./SectionHeading";
import { WorkCard } from "./WorkCard";
import { useLanguage } from "./LanguageProvider";
import { cn } from "@/lib/utils";

type Filter = "All" | Category;

const filters: Filter[] = [
  "All",
  ...categories.filter((c) => projects.some((p) => p.category === c)),
];

export function SelectedWorks() {
  const { t, lang } = useLanguage();
  const [active, setActive] = useState<Filter>("All");

  const visible = useMemo(() => {
    const list =
      active === "All"
        ? projects
        : projects.filter((p) => p.category === active);
    return list.map((p) => localizeProject(p, lang));
  }, [active, lang]);

  const filterLabel = (filter: Filter) =>
    filter === "All" ? t.work.filterAll : t.categories[filter] ?? filter;

  return (
    <section id="work" className="relative pb-24 pt-[120px] sm:pt-[140px]">
      <div className="container-x">
        <SectionHeading title={t.work.title} description={t.work.description} />

        {/* filter bar */}
        <div
          className="mt-10 flex flex-wrap gap-2"
          role="tablist"
          aria-label={t.nav.filterProjects}
        >
          {filters.map((filter) => {
            const isActive = active === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(filter)}
                className={cn(
                  "relative rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-300",
                  isActive
                    ? "border-transparent text-on-accent"
                    : "border-line text-muted hover:border-foreground/40 hover:text-foreground",
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 rounded-full bg-accent-fill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{filterLabel(filter)}</span>
              </button>
            );
          })}
        </div>

        {/* grid */}
        <LayoutGroup>
          <motion.div
            layout
            className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {visible.map((project) => (
                <WorkCard key={project.slug} project={project} />
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>
      </div>
    </section>
  );
}
