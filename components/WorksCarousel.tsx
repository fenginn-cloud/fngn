"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { featuredProjects } from "@/data/projects";
import { localizeProject } from "@/data/projectsI18n";
import { useLanguage } from "./LanguageProvider";
import { SectionHeading } from "./SectionHeading";
import { ArrowPill } from "./Decor";
import { WorkCard } from "./WorkCard";

/** "Our awesome works": horizontally scrolling cards bleeding off the right edge. */
export function WorksCarousel() {
  const { t, lang } = useLanguage();
  const w = t.agency.works;
  const track = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <section id="work" className="scroll-mt-20 py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          title={w.title}
          action={
            <div className="flex items-center gap-3">
              <div className="hidden gap-2 md:flex">
                <button
                  type="button"
                  onClick={() => scrollBy(-1)}
                  aria-label={t.nav.previousProjects}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-foreground transition-colors hover:border-accent hover:text-accent-text"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollBy(1)}
                  aria-label={t.nav.nextProjects}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-foreground transition-colors hover:border-accent hover:text-accent-text"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
              <ArrowPill href="/isler">{w.explore}</ArrowPill>
            </div>
          }
        />
      </div>

      <div
        ref={track}
        className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 pl-5 pr-5 scroll-pl-5 sm:pl-8 sm:pr-8 sm:scroll-pl-8 lg:pl-[max(2.5rem,calc((100vw-1200px)/2+2.5rem))] lg:scroll-pl-[max(2.5rem,calc((100vw-1200px)/2+2.5rem))]"
      >
        {featuredProjects.map((p) => (
          <WorkCard
            key={p.slug}
            project={localizeProject(p, lang)}
            className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[40%]"
          />
        ))}
      </div>
    </section>
  );
}
