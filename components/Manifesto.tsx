"use client";

import { Fragment } from "react";
import { useLanguage } from "./LanguageProvider";
import { Counter } from "./Counter";
import { GlobeArrow } from "./Decor";
import { Reveal } from "./Reveal";

/** Agency statement with mixed weights + verified stats (reference §3). */
export function Manifesto() {
  const { t } = useLanguage();
  const a = t.agency;

  return (
    <section id="about" className="scroll-mt-24 py-16 sm:py-24">
      <div className="container-x">
        <Reveal>
          <p className="max-w-[60rem] text-[1.6rem] font-light leading-[1.3] tracking-[-0.02em] text-foreground sm:text-[2.1rem] lg:text-[2.45rem]">
            {a.manifesto.map((token, i) => (
              <Fragment key={i}>
                {token.dash ? (
                  <span
                    aria-hidden="true"
                    className="mx-[0.3em] inline-block h-[2px] w-[1.6em] translate-y-[-0.28em] bg-foreground align-middle"
                  />
                ) : token.icon ? (
                  <GlobeArrow />
                ) : token.bold ? (
                  <span className="font-medium">{token.text}</span>
                ) : (
                  <span>{token.text}</span>
                )}
              </Fragment>
            ))}
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <Reveal>
            <dl className="grid grid-cols-3 gap-6 sm:gap-14 lg:flex lg:gap-16">
              {a.stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="text-[1.9rem] font-medium tracking-tight sm:text-[2.4rem]">
                    <Counter value={s.value} suffix={s.suffix} />
                  </dd>
                  <dd className="mt-1 text-xs text-muted">{s.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-xs text-xs leading-relaxed text-muted">
              {a.statsText}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
