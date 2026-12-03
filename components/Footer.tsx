"use client";

import Link from "next/link";
import { site } from "@/data/site";
import { useLanguage } from "./LanguageProvider";
import { useConsent } from "./ConsentProvider";
import { Logo } from "./Logo";
import { Starburst } from "./Decor";

const socials = [
  { label: "Instagram", href: site.socials.instagram },
  { label: "LinkedIn", href: site.socials.linkedin },
  { label: "Behance", href: site.socials.behance },
];

export function Footer() {
  const { t } = useLanguage();
  const { reset } = useConsent();
  const f = t.footer;

  const linkClass = "text-sm text-muted transition-colors hover:text-accent";
  const headingClass = "text-sm font-medium text-foreground";

  return (
    <footer className="relative overflow-hidden">
      <div className="container-x">
        <div className="hairline" />
        <div className="relative grid grid-cols-2 gap-10 py-14 sm:grid-cols-4 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <Starburst className="absolute left-[30%] top-6 hidden h-40 w-40 lg:block" />

          <div className="col-span-2 sm:col-span-4 lg:col-span-1">
            <Logo />
            <p className="mt-4 max-w-[16rem] text-xs leading-relaxed text-muted">
              {f.tagline}
            </p>
            <div className="mt-6 space-y-1.5 text-sm">
              <a href={`mailto:${site.email}`} className={`block ${linkClass}`}>
                {site.email}
              </a>
              <a href={`tel:${site.phoneHref}`} className={`block ${linkClass}`}>
                {site.phone}
              </a>
            </div>
          </div>

          <nav aria-label={f.navHeading}>
            <h3 className={headingClass}>{f.navHeading}</h3>
            <ul className="mt-5 space-y-3">
              {f.navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className={linkClass}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className={headingClass}>{f.companyHeading}</h3>
            <ul className="mt-5 space-y-3">
              <li>
                <Link href="/isler" className={linkClass}>
                  {t.agency.works.explore}
                </Link>
              </li>
              <li>
                <Link href="/gizlilik" className={linkClass}>
                  {f.privacy}
                </Link>
              </li>
              <li>
                <button type="button" onClick={reset} className={linkClass}>
                  {f.cookiePrefs}
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className={headingClass}>{f.connectHeading}</h3>
            <ul className="mt-5 space-y-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-line py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{f.rights}</p>
          <p>{site.location}</p>
        </div>
      </div>
    </footer>
  );
}
