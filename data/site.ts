export const site = {
  name: "FNGN",
  brand: "FNGN Digital",
  role: "Digital Advertising & Design Agency",
  roleTr: "Dijital Reklam & Tasarım Ajansı",
  url: "https://fngn.com.tr",
  domain: "fngn.com.tr",
  description:
    "FNGN Digital is a digital advertising and design agency in Sakarya, Türkiye — delivering design, digital marketing, production and software for brands, real estate projects and modern businesses.",
  descriptionTr:
    "FNGN Digital; markalar, gayrimenkul projeleri ve modern işletmeler için tasarım, dijital pazarlama, prodüksiyon ve yazılım çözümleri üreten dijital reklam ve tasarım ajansı. Sakarya, Türkiye.",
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

/**
 * Client logos for the reference strip: 480x240 transparent files in
 * /public/clients, all drawn at the same visual size.
 */
export const clients = [
  { name: "RE/MAX Dream", logo: "/clients/remax-dream.webp" },
  { name: "Dream Residence", logo: "/clients/dream-residence.webp" },
  { name: "Eksado", logo: "/clients/eksado.webp" },
  { name: "Sapanca Kurtköy Spor Kulübü", logo: "/clients/sapanca-kurtkoy.webp" },
  { name: "Hece Group", logo: "/clients/hece-group.webp" },
  { name: "Sapanca Realty", logo: "/clients/sapanca-realty.webp" },
  { name: "Kent Emlak", logo: "/clients/kent-emlak.webp" },
  { name: "Hidden Garden Villa Sapanca", logo: "/clients/hidden-garden.webp" },
  { name: "Stone House Sapanca", logo: "/clients/stone-house.webp" },
  { name: "Enjoy Life Sapanca", logo: "/clients/enjoy-life.webp" },
  { name: "Ertemel Investment", logo: "/clients/ertemel-investment.webp" },
] as const;

export type Social = keyof typeof site.socials;

/**
 * Google Analytics 4 Measurement ID (format: "G-XXXXXXXXXX").
 * GA only loads AFTER the visitor accepts cookies (KVKK / GDPR opt-in).
 * Paste the ID below, or set NEXT_PUBLIC_GA_ID in Vercel env vars.
 */
export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID ?? "G-PLY1P3HJ8F";
