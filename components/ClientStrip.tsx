"use client";

import { clients } from "@/data/site";
import { useLanguage } from "./LanguageProvider";
import { Reveal } from "./Reveal";
import { ThemedImage } from "./ThemedImage";

/** Client logos. Every file shares one 2:1 frame, so sizes stay balanced. */
export function ClientStrip() {
  const { t } = useLanguage();
  return (
    <section aria-labelledby="clients-title" className="py-14 sm:py-16">
      <div className="container-x">
        <h2
          id="clients-title"
          className="text-center text-sm font-medium text-muted"
        >
          {t.agency.clientsLabel}
        </h2>
        <Reveal>
          <ul className="mt-8 flex flex-wrap items-center justify-center gap-y-8 sm:gap-y-10">
            {clients.map((c) => (
              <li
                key={c.name}
                className="flex w-1/3 justify-center px-2 sm:w-1/4 sm:px-4 lg:w-1/6"
              >
                <ThemedImage
                  src={c.logo}
                  darkSrc={c.logo.replace("/clients/", "/clients/dark/")}
                  alt={c.name}
                  width={480}
                  height={240}
                  sizes="(max-width: 640px) 30vw, 160px"
                  className="h-auto w-full max-w-[10rem] opacity-70 transition-opacity duration-300 hover:opacity-100"
                />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
