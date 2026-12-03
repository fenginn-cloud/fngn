"use client";

import { clients } from "@/data/site";
import { useLanguage } from "./LanguageProvider";
import { Reveal } from "./Reveal";

/**
 * Logo strip under the hero (reference layout). Brand names are set as text
 * until logo files are provided — no invented logo marks.
 */
export function ClientStrip() {
  const { t } = useLanguage();
  return (
    <section aria-labelledby="clients-title" className="py-12 sm:py-14">
      <div className="container-x">
        <h2 id="clients-title" className="sr-only">
          {t.agency.clientsLabel}
        </h2>
        <Reveal>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4 lg:flex lg:flex-wrap lg:items-center lg:justify-between lg:gap-x-8">
            {clients.map((name) => (
              <li
                key={name}
                className="whitespace-nowrap text-center text-base font-semibold tracking-tight text-foreground/75 transition-colors duration-300 hover:text-accent sm:text-lg lg:text-left"
              >
                {name}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
