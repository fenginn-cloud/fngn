"use client";

import Link from "next/link";
import { ArrowUpRight } from "./icons";
import { useLanguage } from "./LanguageProvider";

export function NotFoundContent() {
  const { t } = useLanguage();
  const n = t.notFound;
  return (
    <main id="main" className="flex min-h-[100svh] items-center justify-center px-6">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[120px]" />
      </div>
      <div className="text-center">
        <p className="font-display text-[22vw] font-bold leading-none tracking-tightest text-foreground/5 dark:text-foreground/10 sm:text-[12rem]">
          404
        </p>
        <h1 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
          {n.title}
        </h1>
        <p className="mx-auto mt-3 max-w-md text-muted">
          {n.text}
        </p>
        <Link href="/" className="btn-primary mt-8 group">
          {n.cta}
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </main>
  );
}
