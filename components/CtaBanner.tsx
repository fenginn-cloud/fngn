"use client";

import { track } from "@vercel/analytics";
import { site } from "@/data/site";
import { useLanguage } from "./LanguageProvider";
import { ArrowPill, GlobeArrow } from "./Decor";
import { Reveal } from "./Reveal";

/** Closing call-to-action in the reference's oversized uppercase style. */
export function CtaBanner() {
  const { t } = useLanguage();
  const c = t.agency.cta;
  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(t.whatsapp.message)}`;

  return (
    <section className="py-20 sm:py-28">
      <div className="container-x">
        <Reveal>
          <h2 className="text-[2.3rem] uppercase leading-[1.02] tracking-[-0.03em] sm:text-[3.6rem] lg:text-[4.6rem]">
            <span className="block font-light">{c.light}</span>
            <span className="flex flex-wrap items-center gap-x-[0.25em] font-semibold">
              {c.boldA}
              <GlobeArrow className="h-[0.6em] w-[0.6em]" />
              {c.boldB}
            </span>
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-sm text-sm leading-relaxed text-muted">{c.text}</p>
            <ArrowPill
              href={wa}
              external
              onClick={() => track("cta_whatsapp")}
              className="self-start sm:self-auto"
            >
              {c.button}
            </ArrowPill>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
