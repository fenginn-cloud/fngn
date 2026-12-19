import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";
import {
  organizationSchema,
  websiteSchema,
} from "@/lib/jsonld";
import { JsonLd } from "@/components/JsonLd";
import { LanguageProvider } from "@/components/LanguageProvider";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SkipLink } from "@/components/SkipLink";
import { themeInitScript } from "@/lib/theme";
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
  authors: [{ name: site.brand, url: site.url }],
  creator: site.brand,
  publisher: site.brand,
  keywords: [
    // Brand & name
    "FNGN Digital",
    "FNGN Dijital",
    "FNGN",
    // Ajans
    "dijital reklam ajansı",
    "dijital ajans",
    "reklam ajansı",
    "Sakarya reklam ajansı",
    "Sakarya dijital ajans",
    // English
    "Digital agency Türkiye",
    "Web Design",
    "Brand Identity",
    "Social Media Management",
    "Video Production",
    "Custom Software",
    // Türkçe
    "marka kimliği tasarımı",
    "logo tasarımı",
    "grafik tasarım",
    "ambalaj tasarımı",
    "sosyal medya yönetimi",
    "Meta reklam yönetimi",
    "Google reklam yönetimi",
    "web sitesi tasarımı",
    "mobil uygulama geliştirme",
    "özel yazılım geliştirme",
    "drone çekimi",
    "gayrimenkul çekimi",
    "tanıtım filmi",
    "SEO",
    "gayrimenkul pazarlama",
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
    <html lang="tr" className={sans.variable} suppressHydrationWarning>
      <head>
        {/* Sets the theme before first paint (no flash) and owns theme-color. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="bg-background text-foreground">
        <JsonLd data={organizationSchema()} />
        <JsonLd data={websiteSchema()} />
        <ConsentProvider>
          <LanguageProvider>
            <ThemeProvider>
              <SkipLink />
              {children}
              <WhatsAppButton />
              <ChatAssistant />
              <CookieConsent />
            </ThemeProvider>
          </LanguageProvider>
          <GoogleAnalytics />
        </ConsentProvider>
        <Analytics />
      </body>
    </html>
  );
}
