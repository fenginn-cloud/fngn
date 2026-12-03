import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";
import {
  personSchema,
  organizationSchema,
  websiteSchema,
} from "@/lib/jsonld";
import { JsonLd } from "@/components/JsonLd";
import { LanguageProvider } from "@/components/LanguageProvider";
import { ConsentProvider } from "@/components/ConsentProvider";
import { CookieConsent } from "@/components/CookieConsent";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ChatAssistant } from "@/components/ChatAssistant";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { Analytics } from "@vercel/analytics/next";

// One grotesque family, contrast through weight (light vs. semibold) —
// matching the reference's typographic voice.
const sans = Hanken_Grotesk({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.brand} — ${site.roleTr} | Sakarya`,
    template: `%s — ${site.brand}`,
  },
  description: site.descriptionTr,
  applicationName: site.brand,
  authors: [{ name: site.fullName, url: site.url }],
  creator: site.fullName,
  publisher: site.brand,
  keywords: [
    // Brand & name
    "FNGN Digital",
    "FNGN Dijital",
    "FNGN",
    "Mahmud Feyzullah Engin",
    // Ajans
    "dijital reklam ajansı",
    "dijital ajans",
    "reklam ajansı",
    "Sakarya reklam ajansı",
    "Sakarya dijital ajans",
    // English
    "Digital Designer",
    "Creative Technologist",
    "UI/UX Design",
    "Web Design",
    "Brand Identity",
    "Social Media Design",
    "Real Estate Marketing",
    "Frontend Developer",
    // Türkçe
    "dijital tasarımcı",
    "marka kimliği tasarımı",
    "logo tasarımı",
    "sosyal medya tasarımı",
    "web tasarım",
    "web sitesi tasarımı",
    "gayrimenkul pazarlama",
    "gayrimenkul sosyal medya",
    "kreatif tasarımcı",
    "grafik tasarımcı",
    "freelance tasarımcı",
    // Coğrafi
    "Sakarya tasarımcı",
    "Sakarya sosyal medya ajansı",
    "İstanbul tasarımcı",
    "Türkiye",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    alternateLocale: ["en_US"],
    url: site.url,
    siteName: site.brand,
    title: `${site.brand} — ${site.roleTr}`,
    description: site.descriptionTr,
    // Social preview image is generated automatically by app/opengraph-image.tsx
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.brand} — ${site.roleTr}`,
    description: site.descriptionTr,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },
  // Favicon + apple icon are provided by app/icon.svg and app/apple-icon.tsx
  manifest: "/site.webmanifest",
  category: "business",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className={sans.variable}>
      <body className="bg-background text-foreground">
        <JsonLd data={personSchema()} />
        <JsonLd data={organizationSchema()} />
        <JsonLd data={websiteSchema()} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-5 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to content
        </a>
        <ConsentProvider>
          <LanguageProvider>
            {children}
            <WhatsAppButton />
            <ChatAssistant />
            <CookieConsent />
          </LanguageProvider>
          <GoogleAnalytics />
        </ConsentProvider>
        <Analytics />
      </body>
    </html>
  );
}
