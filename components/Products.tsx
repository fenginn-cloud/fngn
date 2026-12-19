"use client";

import Link from "next/link";
import { visibleProducts } from "@/data/services";
import { useLanguage } from "./LanguageProvider";
import { SectionHeading } from "./SectionHeading";
import { ThemedImage } from "./ThemedImage";
import { ArrowUpRight } from "./icons";
import { cn } from "@/lib/utils";

const linkClass =
  "mt-6 inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-accent-text";

/**
 * In-house software. Renders nothing until a product is "live" or "soon".
 * `joined` drops the top padding when it follows another grey section.
 */
export function Products({ joined = false }: { joined?: boolean }) {
  const { t, lang } = useLanguage();
  if (visibleProducts.length === 0) return null;
  const s = t.agency.services;
  return (
    <section
      id="products"
      className={cn("scroll-mt-20 bg-surface pb-20 sm:pb-28", !joined && "pt-20 sm:pt-28")}
    >
      <div className="container-x">
        <SectionHeading title={s.productsTitle} />
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {visibleProducts.map((p) => (
            <article key={p.name} className="rounded-3xl border border-line bg-card p-8 shadow-highlight">
              <div className="flex flex-wrap items-center gap-3">
                <h3>
                  <ThemedImage
                    src={p.logo.src}
                    darkSrc={p.logo.src.replace("/products/", "/products/dark/")}
                    alt={p.name}
                    width={p.logo.width}
                    height={p.logo.height}
                    sizes="240px"
                    className="h-12 w-auto"
                  />
                </h3>
                {p.status === "soon" ? (
                  <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent-text">
                    {s.soon}
                  </span>
                ) : null}
              </div>
              <p className="mt-5 text-[0.95rem] leading-relaxed text-muted">
                {p.description[lang]}
              </p>
              {p.url ? (
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener"
                  aria-label={`${p.name}: ${s.productVisit}`}
                  className={linkClass}
                >
                  {s.productVisit}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : (
                <Link
                  href="/iletisim"
                  aria-label={`${p.name}: ${s.productCta}`}
                  className={linkClass}
                >
                  {s.productCta}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
