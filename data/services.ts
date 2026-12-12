import type { Lang } from "./translations";

type Text = Record<Lang, string>;

export interface Service {
  name: Text;
  /** Only services on sale today are shown: set to false to hide one. */
  active: boolean;
}

export type ServiceGroupId =
  | "marketing"
  | "design"
  | "production"
  | "software"
  | "corporate";

export interface ServiceGroup {
  id: ServiceGroupId;
  title: Text;
  description: Text;
  services: Service[];
}

const on = (tr: string, en: string): Service => ({ name: { tr, en }, active: true });

export const serviceGroups: ServiceGroup[] = [
  {
    id: "design",
    title: { tr: "Tasarım ve Marka", en: "Design & Branding" },
    description: {
      tr: "Logodan ambalaja, markanızın her yerde aynı dili konuşmasını sağlayan tasarımlar.",
      en: "From logo to packaging: design that keeps your brand speaking one language everywhere.",
    },
    services: [
      on("Grafik tasarım", "Graphic design"),
      on("Kurumsal kimlik tasarımı", "Corporate identity"),
      on("Logo tasarımı", "Logo design"),
      on("Marka oluşturma", "Brand creation"),
      on("Marka danışmanlığı", "Brand consulting"),
      on("Reklam ve kampanya tasarımı", "Ad & campaign design"),
      on("Basılı materyal tasarımı", "Print design"),
      on("Ambalaj tasarımı", "Packaging design"),
    ],
  },
  {
    id: "marketing",
    title: { tr: "Dijital Pazarlama", en: "Digital Marketing" },
    description: {
      tr: "Sosyal medya, reklam ve içeriği tek plan içinde yönetiyoruz.",
      en: "Social media, ads and content managed under one plan.",
    },
    services: [
      on("Sosyal medya yönetimi", "Social media management"),
      on("Meta reklam yönetimi", "Meta ads management"),
      on("Google reklam yönetimi", "Google ads management"),
      on("Dijital pazarlama danışmanlığı", "Digital marketing consulting"),
      on("Sosyal medya hesap analizi", "Social media account audit"),
      on("İçerik stratejisi ve planlaması", "Content strategy & planning"),
      on("Rakip ve sektör analizi", "Competitor & industry analysis"),
    ],
  },
  {
    id: "software",
    title: { tr: "Yazılım ve Teknoloji", en: "Software & Technology" },
    description: {
      tr: "Web sitesinden mobil uygulamaya ve otomasyona, işinize uygun yazılımlar.",
      en: "From websites to mobile apps and automation: software that fits the way you work.",
    },
    services: [
      on("Web sitesi tasarımı", "Website design"),
      on("Web yazılım geliştirme", "Web development"),
      on("Mobil uygulama geliştirme", "Mobile app development"),
      on("Kuruma özel yazılım geliştirme", "Custom software development"),
      on("E-ticaret sistemleri", "E-commerce systems"),
      on("CRM sistemleri", "CRM systems"),
      on("İş süreçleri otomasyonu", "Business process automation"),
      on("Yapay zekâ entegrasyonları", "AI integrations"),
      on("WhatsApp otomasyonları", "WhatsApp automation"),
      on("Chatbot geliştirme", "Chatbot development"),
      on("NFC tabanlı sistemler", "NFC-based systems"),
      on("3D modelleme ve baskı", "3D modelling & printing"),
      on("Teknik destek ve bakım", "Technical support & maintenance"),
    ],
  },
  {
    id: "production",
    title: { tr: "Prodüksiyon", en: "Production" },
    description: {
      tr: "Fotoğraf, video, drone ve animasyonla markanızı anlatan içerikler.",
      en: "Photo, video, drone and animation content that tells your brand's story.",
    },
    services: [
      on("Profesyonel fotoğraf çekimi", "Professional photography"),
      on("Profesyonel video çekimi", "Professional videography"),
      on("Drone çekimi", "Drone footage"),
      on("Gayrimenkul çekimi", "Real estate shoots"),
      on("Ürün çekimi", "Product shoots"),
      on("Tanıtım filmi prodüksiyonu", "Promotional film production"),
      on("Reels ve kısa video üretimi", "Reels & short-form video"),
      on("Video kurgu ve post prodüksiyon", "Video editing & post-production"),
      on("Animasyon ve motion graphics", "Animation & motion graphics"),
      on("Yapay zekâ destekli içerik üretimi", "AI-assisted content production"),
      on("Yapay zekâ destekli seslendirme", "AI-assisted voice-over"),
    ],
  },
  {
    id: "corporate",
    title: { tr: "Dijital Kurumsal Hizmetler", en: "Digital Business Services" },
    description: {
      tr: "İşletmenizin internetteki temel altyapısını kurar ve yönetiriz.",
      en: "We set up and manage the essentials of your business online.",
    },
    services: [
      on("Google İşletme Profili yönetimi", "Google Business Profile management"),
      on("Arama motoru optimizasyonu (SEO)", "Search engine optimisation (SEO)"),
      on("Dijital itibar yönetimi", "Online reputation management"),
      on("Alan adı ve hosting yönetimi", "Domain & hosting management"),
      on("Kurumsal e-posta kurulumu", "Business email setup"),
    ],
  },
];

/** Groups with at least one active service, containing only active services. */
export const activeServiceGroups = serviceGroups
  .map((g) => ({ ...g, services: g.services.filter((s) => s.active) }))
  .filter((g) => g.services.length > 0);

export interface Product {
  name: string;
  description: Text;
  /** "hidden" is never rendered; "soon" gets a "coming soon" badge. */
  status: "live" | "soon" | "hidden";
  logo: { src: string; width: number; height: number };
  /** Product's own website. Without it the card links to the contact page. */
  url?: string;
}

export const products: Product[] = [
  {
    name: "Ofis Ekibi",
    logo: { src: "/products/ofis-ekibi.webp", width: 598, height: 160 },
    description: {
      tr: "NFC tabanlı personel, mesai, görev ve ofis yönetim sistemi.",
      en: "NFC-based staff, working hours, task and office management system.",
    },
    status: "live",
  },
  {
    name: "Kira Asistan",
    logo: { src: "/products/kira-asistan.webp", width: 667, height: 160 },
    description: {
      tr: "Gayrimenkul, kiracı, sözleşme ve kira takip sistemi.",
      en: "Property, tenant, contract and rent tracking system.",
    },
    status: "live",
    url: "https://kiraasist.fngn.com.tr",
  },
];

export const visibleProducts = products.filter((p) => p.status !== "hidden");

export const sectors: Text[] = [
  { tr: "Gayrimenkul", en: "Real estate" },
  { tr: "İnşaat", en: "Construction" },
  { tr: "Tiny House", en: "Tiny houses" },
  { tr: "Spor kulüpleri", en: "Sports clubs" },
  { tr: "Perakende", en: "Retail" },
  { tr: "Hizmet sektörü", en: "Service businesses" },
  { tr: "Kurumsal işletmeler", en: "Corporate companies" },
  { tr: "Küçük ve orta ölçekli işletmeler", en: "Small & medium-sized businesses" },
];
