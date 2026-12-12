"use client";

import { sectors } from "@/data/services";
import { useLanguage } from "./LanguageProvider";
import { SectionHeading } from "./SectionHeading";

export function Sectors() {
  const { t, lang } = useLanguage();
  return (
    <section id="sectors" className="py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading title={t.agency.services.sectorsTitle} />
        <ul className="mt-10 grid grid-cols-1 gap-x-8 border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {sectors.map((s) => (
            <li
              key={s.en}
              className="border-b border-line py-5 text-[1.05rem] font-medium text-foreground"
            >
              {s[lang]}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
