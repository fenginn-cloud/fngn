"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { track } from "@vercel/analytics";
import { site } from "@/data/site";
import { useLanguage } from "./LanguageProvider";
import { Counter } from "./Counter";
import {
  AccentArt,
  ArrowPill,
  GlobeArrow,
  Starburst,
  WorkspaceArt,
} from "./Decor";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const { t } = useLanguage();
  const h = t.hero;

  return (
    <section id="top" className="relative overflow-hidden pt-[112px] sm:pt-[128px]">
      <Starburst className="absolute -right-6 top-20 hidden h-56 w-56 md:block" />

      <div className="container-x relative">
        <h1 className="text-[2.35rem] leading-[1.08] sm:text-[3.4rem] lg:text-[4.1rem]">
          <span className="block overflow-hidden pb-[0.06em]">
            <motion.span
              className="block font-light"
              initial={{ y: "105%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, delay: 0.05, ease }}
            >
              {h.titleLight}
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-[0.08em]">
            <motion.span
              className="inline-flex flex-wrap items-center gap-x-[0.28em] font-semibold"
              initial={{ y: "105%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease }}
            >
              {h.titleBold}
              <GlobeArrow />
            </motion.span>
          </span>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-7 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
        >
          <p className="max-w-md text-sm leading-relaxed text-muted">
            {h.subhead}
          </p>
          <ArrowPill
            href="/iletisim"
            onClick={() => track("hero_get_in_touch")}
            className="self-start sm:self-auto"
          >
            {h.getInTouch}
          </ArrowPill>
        </motion.div>

        {/* Media row: one large + one small panel with stat cards */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.45, ease }}
          className="mt-9 grid grid-cols-1 gap-4 md:grid-cols-[1.85fr_1fr]"
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl dark:ring-1 dark:ring-line md:aspect-auto md:h-[400px]">
            {site.heroMedia.main ? (
              <Image
                src={site.heroMedia.main}
                alt={h.imageAlt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 65vw"
                className="object-cover"
              />
            ) : (
              <WorkspaceArt />
            )}
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl dark:ring-1 dark:ring-line md:aspect-auto md:h-[400px]">
            {site.heroMedia.side ? (
              <Image
                src={site.heroMedia.side}
                alt={h.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 35vw"
                className="object-cover"
              />
            ) : (
              <AccentArt />
            )}

            <div className="absolute left-4 top-4 flex flex-col gap-3 sm:left-5 sm:top-5">
              {t.agency.heroCards.map((card) => (
                <div
                  key={card.label}
                  className="w-36 rounded-2xl bg-card/95 px-4 py-3 shadow-card backdrop-blur"
                >
                  <div className="text-2xl font-semibold tracking-tight text-foreground">
                    <Counter value={card.value} suffix={card.suffix} />
                  </div>
                  <div className="mt-0.5 text-[0.7rem] text-muted">
                    {card.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
