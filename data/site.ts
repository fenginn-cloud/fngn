export const site = {
  name: "FNGN",
  brand: "FNGN Digital",
  role: "Digital Advertising & Design Agency",
  roleTr: "Dijital Reklam & Tasarım Ajansı",
  url: "https://fngn.com.tr",
  domain: "fngn.com.tr",
  description:
    "FNGN Digital is a digital advertising and design agency in Sakarya, Türkiye — creating websites, brand identities, social media and digital marketing for brands, real estate projects and modern businesses.",
  descriptionTr:
    "FNGN Digital; markalar, gayrimenkul projeleri ve modern işletmeler için web sitesi, marka kimliği, sosyal medya ve dijital pazarlama çözümleri üreten dijital reklam ve tasarım ajansı. Sakarya, Türkiye.",
  email: "hello@fngn.com.tr",
  // Formspree endpoint for the contact form. Empty = fall back to mailto.
  formEndpoint: "https://formspree.io/f/maeqalzk",
  phone: "0533 460 61 54",
  phoneHref: "+905334606154",
  whatsapp: "905334606154", // same line as the phone
  location: "Sakarya, Türkiye",
  socials: {
    instagram: "https://www.instagram.com/fngndijital",
  },
  /**
   * Hero photos (reference layout: one large + one small image).
   * Drop files in /public/hero/ and set the paths, e.g. "/hero/team.jpg".
   * Left empty, branded placeholders are shown instead of stock photos.
   */
  heroMedia: {
    main: "/hero/main.webp",
    side: "/hero/side.webp",
  },
} as const;

/** Client & partner brands shown in the logo strip (names as they write them). */
export const clients = [
  "RE/MAX Dream",
  "Dream Residence",
  "Eksado",
  "Sapanca Kurtköyspor",
  "Hece Group",
  "Kartvizit.up",
  "Sapanca Realty",
  "Kent Emlak",
] as const;

export type Social = keyof typeof site.socials;

/**
 * Google Analytics 4 Measurement ID (format: "G-XXXXXXXXXX").
 * GA only loads AFTER the visitor accepts cookies (KVKK / GDPR opt-in).
 * Paste the ID below, or set NEXT_PUBLIC_GA_ID in Vercel env vars.
 */
export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID ?? "G-PLY1P3HJ8F";
