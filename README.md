# FNGN Digital — fngn.com.tr

Website of **FNGN Digital**, a digital advertising and design agency in Sakarya, Türkiye.

| | |
| --- | --- |
| Framework | Next.js 14 (App Router) + TypeScript |
| Styling | Tailwind CSS · Framer Motion |
| Hosting | Vercel (auto-deploys from `main`) |
| Languages | Turkish (default) / English |

## Local development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (also regenerates the image manifest)
npm run lint
```

## Where things live

```
app/                 routes: home, /isler, /work/[slug], /blog, /gizlilik
components/          UI sections (Hero, ServicesAccordion, WorksCarousel, …)
data/site.ts         brand, contact details, socials, hero image paths, client list
data/translations.ts all site copy, Turkish + English
data/projects.ts     case studies (+ data/projectsI18n.ts for Turkish text)
data/posts.ts        blog posts
public/projects/     project images, one folder per project slug
```

## Updating content

- **Contact details, socials, client names:** `data/site.ts`
- **Any text on the site:** `data/translations.ts` (edit both `en` and `tr`)
- **Hero photos:** put files in `public/hero/` and set `heroMedia` in `data/site.ts`
- **Project images:** drop `cover.jpg` and `gallery-1.jpg`, `gallery-2.jpg`, … into
  `public/projects/<slug>/`. They are picked up automatically on the next build.
- **Blog posts:** add an entry to `data/posts.ts`

## Integrations

- **Analytics:** Vercel Web Analytics (cookieless) + Google Analytics 4, which loads only
  after the visitor accepts cookies (KVKK / GDPR opt-in).
- **Contact form:** Formspree endpoint in `data/site.ts` (`formEndpoint`).
- **SEO:** metadata in `app/layout.tsx`, structured data in `lib/jsonld.ts`,
  `/sitemap.xml` and `/robots.txt` are generated.

## Deploy

Push to `main` → Vercel builds and publishes to fngn.com.tr. Other branches get a
Vercel preview URL.
