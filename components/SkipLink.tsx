"use client";

import { useLanguage } from "./LanguageProvider";

export function SkipLink() {
  const { t } = useLanguage();
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent-fill focus:px-5 focus:py-2 focus:text-sm focus:font-medium focus:text-on-accent"
    >
      {t.nav.skip}
    </a>
  );
}
