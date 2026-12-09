import type { Lang } from "./translations";
import type { Project } from "./projects";

/** Turkish overrides for the translatable fields of each project. */
type ProjectTr = Pick<
  Project,
  "description" | "overview" | "challenge" | "solution" | "tags"
>;

const trBySlug: Record<string, ProjectTr> = {
  "curaprox-bosnian-limited-edition": {
    description:
      "CURAPROX için Bosna kültürel mirasını kutlayan sınırlı sayıda ambalaj konsepti.",
    overview:
      "CURAPROX için sınırlı sayıda ambalaj ve sanat yönetimi konsepti — Bosna kültürel mirasını, İsviçreli ağız bakımı ikonunun koleksiyonluk ve premium tasarım diline çevirmek.",
    challenge:
      "CURAPROX, cesur ve oyuncu tasarımıyla küresel çapta tanınır. Bosna'ya özel sınırlı seri, yerel mirası onurlandırırken hem tartışmasız CURAPROX kalmalı hem de turistik değil, koleksiyonluk hissettirmeliydi.",
    solution:
      "Bosna motiflerinden, el sanatından ve renginden beslenen rafine bir sistem — ambalaj, yüzey deseni ve lansman görsellerine uygulandı — ürünü saklamaya değer bir tasarım objesine dönüştürdü.",
    tags: ["Ambalaj", "Sınırlı Seri", "Sanat Yönetimi"],
  },
  "doga-real-estate-tourism": {
    description:
      "Doğadan beslenen bir gayrimenkul & turizm girişimi için marka ve pazarlama sistemi.",
    overview:
      "Doğa Real Estate & Tourism için eksiksiz bir marka ve pazarlama kiti — gayrimenkul yatırımını doğanın huzuruyla buluşturuyor.",
    challenge:
      "Doğa'nın, kalabalık bir gayrimenkul pazarında fark yaratırken hem yatırımcılara hem de yaşam tarzı alıcılarına hitap eden, doğa odaklı yumuşak bir vaadi iletmesi gerekiyordu.",
    solution:
      "Toprak tonları, akışkan formlar ve güçlü tipografiyle organik bir görsel dil kurduk; ilanlar, sosyal kampanyalar ve satış materyallerinde tutarlı, premium bir varlık oluşturduk.",
    tags: ["Marka", "Pazarlama", "Baskı"],
  },
  "talu-textile-social-media": {
    description:
      "Modern bir tekstil üreticisi için ölçeklenebilir bir sosyal içerik sistemi.",
    overview:
      "Talu Textile için uçtan uca bir sosyal medya tasarım sistemi — aylarca içeriğe ölçeklenen şablonlar, kampanyalar ve tanınabilir bir grid.",
    challenge:
      "Talu, görsel kimliği olmadan tutarsız paylaşımlar yapıyordu; bu da markayı unutulur ve üretimi yavaş kılıyordu.",
    solution:
      "Güçlü bir renk ve tipografi ritmine sahip modüler şablon sistemi, ekibin hızla markaya uygun paylaşımlar üretmesini sağladı ve tutarlı, premium bir akış oluşturdu.",
    tags: ["Sosyal", "Kampanya", "İçerik Sistemi"],
  },
  "woodora-brand-design": {
    description:
      "Premium bir ahşap ve iç mekan markası için sıcak, el işçiliğiyle örülmüş kimlik.",
    overview:
      "Woodora için eksiksiz bir kimlik — el işçiliği, sıcaklık ve doğal malzemeler üzerine kurulu bir markayı rafine bir görsel sisteme çevirdik.",
    challenge:
      "Woodora'nın, kategoride yaygın olan soğuk minimalizmden kaçınarak hem premium hem el yapımı hisseden bir kimliğe ihtiyacı vardı.",
    solution:
      "Özgün bir logotype, sıcak palet ve dokunsal dokular; ambalaj, tabela ve dijitalde el işçiliğini ve kaliteyi ifade ediyor.",
    tags: ["Kimlik", "Logo", "Kılavuz"],
  },
  "natural-skin-care-branding": {
    description:
      "Doğal bir cilt bakım serisi için temiz, botanik kimlik ve ambalaj.",
    overview:
      "Doğal bir cilt bakım serisi için botanik odaklı bir kimlik — ambalaj ve dijitalde temiz, sakin ve güven veren.",
    challenge:
      "Markanın hem bilimsel hem doğal hissetmesi; nazik, organik vaadini kaybetmeden rafta öne çıkması gerekiyordu.",
    solution:
      "Yumuşak nötr tonlar, zarif botanik işaretler ve cömert boşluk; ürün yelpazesine ölçeklenen güvenilir, premium bir his yaratıyor.",
    tags: ["Kimlik", "Ambalaj", "Güzellik"],
  },
  "real-estate-agent-logo": {
    description:
      "Bağımsız bir gayrimenkul danışmanı için ayırt edici kişisel logo sistemi.",
    overview:
      "Bağımsız bir gayrimenkul profesyoneli için kişisel marka işareti — kendinden emin, akılda kalıcı ve her temas noktasında esnek.",
    challenge:
      "Danışmanın, tabela, kartvizit ve sosyal avatarlarda küçük boyutlarda dahi çalışan; güven ve hırs aktaran bir işarete ihtiyacı vardı.",
    solution:
      "Geometrik bir monogram ve güçlü bir logotype, her ölçekte varlık sunarak eksiksiz bir kişisel kimliği taşıyor.",
    tags: ["Logo", "Kişisel Marka"],
  },
  "eksatent-portable-shelter": {
    description:
      "Taşınabilir, depreme dayanıklı bir barınak için ürün görselleri ve tanıtım tasarımları.",
    overview:
      "Taşınabilir ve depreme dayanıklı bir barınak olan Eksatent için 3D ürün görselleri ve tanıtım tasarımları.",
    challenge:
      "Teknik bir ürünün yapısını ve amacını ilk bakışta anlatan görsellere ihtiyacı vardı.",
    solution:
      "Barınağın sade 3D render'ları, ürünü ve kullanımını anlatan güçlü tanıtım panolarıyla bir araya getirildi.",
    tags: ["Ürün Görseli", "Tanıtım", "Sosyal Medya"],
  },
  "pav-visual-identity": {
    description: "İddialı bir marka için cesur, modern görsel kimlik sistemi.",
    overview:
      "PAV için eksiksiz bir görsel kimlik — kendinden emin, çağdaş ve her marka yüzeyinde ölçeklenebilir.",
    challenge:
      "PAV'ın, lansmandan itibaren oturmuş ve premium hisseden, gelecekteki büyümeye esnek bir kimliğe ihtiyacı vardı.",
    solution:
      "Ayırt edici bir işaret, disiplinli bir tipografi ölçeği ve güçlü bir renk hikâyesi; anında tanınabilen ve genişletilmesi kolay bir sistem yaratıyor.",
    tags: ["Kimlik", "Sistem", "Strateji"],
  },
  "hiddengarden-villas": {
    description:
      "Sapanca'da butik bir villa projesi için logo ve marka kimliği.",
    overview:
      "Hidden Garden Villa Sapanca için logo ve marka kimliği — kırtasiye ve marka temas noktalarına uygulanan rafine bir işaret ve görsel sistem.",
    challenge:
      "Sapanca'daki butik bir villa projesinin sakin, doğal ve premium hissettiren bir kimliğe ihtiyacı vardı.",
    solution:
      "Monogram tarzı bir işaret, koyu yeşil palet ve zarif tipografi; kartvizit ve marka materyallerine uygulandı.",
    tags: ["Logo", "Marka Kimliği", "Gayrimenkul"],
  },
  "amazon-listing-design": {
    description:
      "Amazon markaları için dönüşüm odaklı A+ içerik ve ilan görselleri.",
    overview:
      "Yüksek dönüşümlü Amazon ilan tasarımı — buy box'ı kazanmak için kurgulanmış A+ içerik, infografik ve görseller.",
    challenge:
      "Satıcılar, güçlü ürünlere rağmen daha iyi sunulan rakiplere dönüşüm kaybediyordu.",
    solution:
      "Fayda odaklı infografikler, temiz yaşam tarzı görselleri ve yapılandırılmış A+ modülleri, gezinenleri alıcıya çeviriyor.",
    tags: ["E-ticaret", "İçerik", "Dönüşüm"],
  },
  "hece-gayrimenkul-branding": {
    description: "Hece Group için güvenilir, premium bir gayrimenkul markası.",
    overview:
      "Hece Gayrimenkul için eksiksiz bir gayrimenkul markası — her temas noktasında güven, hırs ve premium hizmeti iletiyor.",
    challenge:
      "Hece'nin, Hece Group ekosistemi içinde güvenilirlik ve ölçek işaret eden bir gayrimenkul kimliğine ihtiyacı vardı.",
    solution:
      "Rafine bir işaret, yapılandırılmış bir sistem ve kendinden emin pazarlama materyalleri, Hece Gayrimenkul'ü premium bir pazar oyuncusu olarak konumluyor.",
    tags: ["Marka", "Gayrimenkul", "Sistem"],
  },
  "art-movements-poster-collection": {
    description:
      "Modern sanat akımlarını keşfeden anlatımcı bir poster & motion serisi.",
    overview:
      "Tarihi sanat akımlarını çağdaş ve kinetik bir bakışla yorumlayan kişisel bir poster ve motion serisi.",
    challenge:
      "Farklı sanat akımlarının ruhunu, tutarlı ama anlatımcı modern bir görsel seriye çevirmek.",
    solution:
      "Her parça, cesur editöryel düzeni motion çalışmalarıyla birleştirerek akımı kutluyor ve kişisel bir stili öne çıkarıyor.",
    tags: ["Poster", "Motion", "Editöryel"],
  },
};

/** Returns a project with locale-appropriate text fields. */
export function localizeProject(project: Project, lang: Lang): Project {
  if (lang === "en") return project;
  const tr = trBySlug[project.slug];
  if (!tr) return project;
  return { ...project, ...tr };
}
