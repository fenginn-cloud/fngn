import type { Lang } from "./translations";

type Text = Record<Lang, string>;

export interface Service {
  name: Text;
  /** Only services that are on sale today are shown on the site. */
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
/** Planned or not yet confirmed: switch to `on(...)` to publish. */
const off = (tr: string, en: string): Service => ({ name: { tr, en }, active: false });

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
      off("Marka danışmanlığı", "Brand consulting"),
      on("Reklam ve kampanya tasarımı", "Ad & campaign design"),
      on("Basılı materyal tasarımı", "Print design"),
      on("Ambalaj tasarımı", "Packaging design"),
    ],
  },
  {
    id: "marketing",
    title: { tr: "Dijital Pazarlama", en: "Digital Marketing" },
    description: {
      tr: "Sosyal medyada düzenli ve planlı bir görünüm için içerik ve yönetim desteği.",
      en: "Content and management support for a consistent, planned social media presence.",
    },
    services: [
      on("Sosyal medya yönetimi", "Social media management"),
      off("Meta reklam yönetimi", "Meta ads management"),
      off("Google reklam yönetimi", "Google ads management"),
      off("Dijital pazarlama danışmanlığı", "Digital marketing consulting"),
      off("Sosyal medya hesap analizi", "Social media account audit"),
      on("İçerik stratejisi ve planlaması", "Content strategy & planning"),
      off("Rakip ve sektör analizi", "Competitor & industry analysis"),
    ],
  },
  {
    id: "software",
    title: { tr: "Yazılım ve Teknoloji", en: "Software & Technology" },
    description: {
      tr: "İşinize uygun, hızlı ve kullanımı kolay dijital çözümler.",
      en: "Fast, easy-to-use digital solutions that fit the way you work.",
    },
    services: [
      on("Web sitesi tasarımı", "Website design"),
      on("Web yazılım geliştirme", "Web development"),
      off("Mobil uygulama geliştirme", "Mobile app development"),
      off("Kuruma özel yazılım geliştirme", "Custom software development"),
      off("E-ticaret sistemleri", "E-commerce systems"),
      off("CRM sistemleri", "CRM systems"),
      off("İş süreçleri otomasyonu", "Business process automation"),
      off("Yapay zekâ entegrasyonları", "AI integrations"),
      off("WhatsApp otomasyonları", "WhatsApp automation"),
      off("Chatbot geliştirme", "Chatbot development"),
      off("NFC tabanlı sistemler", "NFC-based systems"),
      off("3D modelleme ve baskı", "3D modelling & printing"),
      off("Teknik destek ve bakım", "Technical support & maintenance"),
    ],
  },
  {
    id: "production",
    title: { tr: "Prodüksiyon", en: "Production" },
    description: {
      tr: "Markanızı hareketle ve görüntüyle anlatan içerikler.",
      en: "Content that tells your brand's story through image and motion.",
    },
    services: [
      off("Profesyonel fotoğraf çekimi", "Professional photography"),
      off("Profesyonel video çekimi", "Professional videography"),
      off("Drone çekimi", "Drone footage"),
      off("Gayrimenkul çekimi", "Real estate shoots"),
      off("Ürün çekimi", "Product shoots"),
      off("Tanıtım filmi prodüksiyonu", "Promotional film production"),
      off("Reels ve kısa video üretimi", "Reels & short-form video"),
      off("Video kurgu ve post prodüksiyon", "Video editing & post-production"),
      on("Animasyon ve motion graphics", "Animation & motion graphics"),
      off("Yapay zekâ destekli içerik üretimi", "AI-assisted content production"),
      off("Yapay zekâ destekli seslendirme", "AI-assisted voice-over"),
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
      off("Google İşletme Profili yönetimi", "Google Business Profile management"),
      off("Arama motoru optimizasyonu (SEO)", "Search engine optimisation (SEO)"),
      off("Dijital itibar yönetimi", "Online reputation management"),
      off("Alan adı ve hosting yönetimi", "Domain & hosting management"),
      off("Kurumsal e-posta kurulumu", "Business email setup"),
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
}

export const products: Product[] = [
  {
    name: "Ofis Ekibi",
    description: {
      tr: "NFC tabanlı personel, mesai, görev ve ofis yönetim sistemi.",
      en: "NFC-based staff, working hours, task and office management system.",
    },
    status: "hidden",
  },
  {
    name: "Kira Asistan",
    description: {
      tr: "Gayrimenkul, kiracı, sözleşme ve kira takip sistemi.",
      en: "Property, tenant, contract and rent tracking system.",
    },
    status: "hidden",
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
