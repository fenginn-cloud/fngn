"use client";

import { forwardRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Project } from "@/data/projects";
import { ProjectImage } from "./ProjectImage";
import { ArrowUpRight } from "./icons";
import { useLanguage } from "./LanguageProvider";
import { cn } from "@/lib/utils";

/**
 * Reference-style work card: soft grey image panel, then title + category
 * with a round arrow button. Expects an already-localized project.
 */
export const WorkCard = forwardRef<
  HTMLDivElement,
  { project: Project; className?: string }
>(function WorkCard({ project, className }, ref) {
  const { t } = useLanguage();
  const href = `/work/${project.slug}`;

  return (
    <motion.article
      ref={ref}
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={cn("group", className)}
    >
      <Link
        href={href}
        className="block overflow-hidden rounded-2xl bg-surface dark:ring-1 dark:ring-line"
        aria-label={`${t.agency.works.viewProject}: ${project.title}`}
      >
        <ProjectImage
          src={project.thumbnail ?? project.coverImage}
          alt={project.title}
          title={project.title}
          accent={project.accent}
          className="relative aspect-[4/3] w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          sizes="(max-width: 640px) 85vw, (max-width: 1024px) 45vw, 30vw"
        />
      </Link>

      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="text-[1.05rem] font-medium leading-snug text-foreground">
            <Link href={href} className="transition-colors hover:text-accent-text">
              {project.title}
            </Link>
          </h3>
          <p className="mt-1 text-xs text-subtle">
            {t.categories[project.category] ?? project.category}
          </p>
        </div>
        <Link
          href={href}
          tabIndex={-1}
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-foreground/70 text-foreground transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent dark:border-control dark:group-hover:border-accent"
        >
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </motion.article>
  );
});
