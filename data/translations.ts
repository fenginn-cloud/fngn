export type Lang = "en" | "tr";

export interface RichToken {
  text?: string;
  bold?: boolean;
  icon?: boolean;
  dash?: boolean;
}

export interface HeadlineToken {
  text: string;
  accent?: boolean;
}

const en = {
  nav: {
    links: [
      { label: "Work", href: "/#work" },
      { label: "Services", href: "/#services" },
      { label: "About", href: "/#about" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/#contact" },
    ],
    letsTalk: "Let's talk",
    home: "home",
  },
  hero: {
    titleLight: "We turn your ideas into",
    titleBold: "Digital Experiences",
    subhead:
      "FNGN Digital creates websites, brand identities, social media and digital marketing for brands, real estate projects and modern businesses.",
    getInTouch: "Let's talk",
    imageAlt: "FNGN Digital work",
  },
  agency: {
    heroCards: [
      { value: 100, suffix: "+", label: "Web projects" },
      { value: 20, suffix: "+", label: "Brand identities" },
    ],
    clientsLabel: "Brands we work with",
    manifesto: [
      { text: "Driven by " },
      { text: "creativity", bold: true },
      { dash: true },
      { text: " shaped by " },
      { text: "innovation, FNGN Digital", bold: true },
      { text: " turns your ideas into " },
      { icon: true },
      { text: " powerful digital solutions.", bold: true },
    ] as RichToken[],
    stats: [
      { value: 50, suffix: "+", label: "Design projects" },
      { value: 100, suffix: "+", label: "Web projects" },
      { value: 1000, suffix: "+", label: "Social media designs" },
    ],
    statsText:
      "We are a creative studio focused on turning ideas into compelling digital experiences — solutions that don't just look good, but deliver results.",
    services: {
      title: "Our creative expertise",
      description:
        "Strategy, design and technology under one roof — built to bring your brand measurable results.",
      items: [
        {
          title: "Web Design & Development",
          description:
            "Fast, user-friendly websites that capture your brand's essence and turn visitors into customers.",
        },
        {
          title: "Social Media & Digital Marketing",
          description:
            "Content systems, campaigns and ad creatives that grow your reach and engagement.",
        },
        {
          title: "Branding & Identity",
          description:
            "Logo, colour, typography and guidelines that give your brand a distinct, lasting identity.",
        },
        {
          title: "UI/UX Design",
          description:
            "Clear, intuitive interfaces and product flows built around real user behaviour.",
        },
        {
          title: "Real Estate Marketing",
          description:
            "Project, residence and listing campaigns that sell the experience, not just the property.",
        },
        {
          title: "Motion Graphics & Video",
          description:
            "Kinetic typography and animation that tell your brand's story in motion.",
        },
      ],
    },
    works: {
      title: "Our featured work",
      explore: "Explore more",
      viewProject: "View project",
    },
    cta: {
      light: "TRANSFORM YOUR",
      boldA: "VISION INTO",
      boldB: "REALITY",
      text: "Ready to elevate your brand? Let's bring your vision to life with solutions that drive results.",
      button: "Let's talk",
    },
  },
  footer: {
    tagline: "We craft work that doesn't just look good — it performs.",
    navHeading: "Quick links",
    navLinks: [
      { label: "Work", href: "/#work" },
      { label: "Services", href: "/#services" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/#contact" },
    ],
    companyHeading: "Company",
    connectHeading: "Social media",
    rights: "© 2026 FNGN Digital. All rights reserved.",
    privacy: "Privacy & Cookies",
    cookiePrefs: "Cookie settings",
  },
  work: {
    eyebrow: "Selected Works",
    title: "A curated body of design, brand and digital work.",
    description:
      "Filter by discipline to explore case studies across branding, product, real estate and more.",
    filterAll: "All",
    viewCaseStudy: "View Case Study",
    behance: "Behance",
  },
  process: {
    eyebrow: "Process",
    title: "A clear path from idea to launch.",
    description:
      "A focused four-step method that keeps work strategic, considered and on time.",
    items: [
      {
        step: "01",
        title: "Discover",
        description:
          "Deep research into goals, audience and market to define the strategic foundation.",
      },
      {
        step: "02",
        title: "Design",
        description:
          "Concepts, systems and high-fidelity design that translate strategy into form.",
      },
      {
        step: "03",
        title: "Build",
        description:
          "Production-grade development and asset delivery, faithful to the design vision.",
      },
      {
        step: "04",
        title: "Launch",
        description:
          "Refinement, handoff and launch support — built to perform from day one.",
      },
    ],
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's build work that performs as beautifully as it looks.",
    description:
      "Have a project, a brand or a product in mind? We'd love to hear about it. Reach out through any channel below.",
    startProject: "Start a project",
    labels: {
      email: "Email",
      phone: "Phone",
      instagram: "Instagram",
      linkedin: "LinkedIn",
      behance: "Behance",
    },
    copy: "Copy",
    form: {
      name: "Your name",
      email: "Your email",
      message: "Tell me about your project",
      submit: "Send message",
      sending: "Sending…",
      success: "Thanks! Your message is on its way — we'll reply soon.",
      error: "Something went wrong. Please email hello@fngn.com.tr instead.",
    },
  },
  consent: {
    title: "We value your privacy",
    text: "We use cookies to measure site traffic with Google Analytics and improve your experience. Analytics only runs if you accept. You can change your choice anytime.",
    accept: "Accept",
    reject: "Reject",
    learnMore: "Learn more",
  },
  privacy: {
    title: "Privacy & Cookie Policy",
    updated: "Last updated: 16 October 2026",
    backHome: "Back home",
    sections: [
      {
        heading: "Who we are",
        body: "This website (fngn.com.tr) is operated by Mahmud Feyzullah Engin (FNGN), the data controller. For any request you can reach us at hello@fngn.com.tr.",
      },
      {
        heading: "What data we collect",
        body: "We do not ask for personal data to browse this site. We collect anonymous, aggregated usage statistics (pages viewed, approximate country, device type, referring site) to understand how the site is used.",
      },
      {
        heading: "Cookies & analytics",
        body: "Vercel Web Analytics runs without cookies and does not identify you. Google Analytics is only loaded after you click “Accept”, and sets cookies to measure visits with an anonymised IP address. If you click “Reject”, no analytics cookies are set.",
      },
      {
        heading: "Legal basis (KVKK / GDPR)",
        body: "Analytics cookies are processed based on your explicit consent, in line with Türkiye's KVKK (Law No. 6698) and the GDPR. Cookieless, aggregated measurement is used for our legitimate interest in operating the site.",
      },
      {
        heading: "Your rights",
        body: "Under KVKK Article 11 and the GDPR you may ask what data is processed, request correction or deletion, and withdraw consent at any time via the “Cookie settings” link in the footer. To exercise your rights, email hello@fngn.com.tr.",
      },
      {
        heading: "Contact",
        body: "Mahmud Feyzullah Engin — Sakarya, Türkiye — hello@fngn.com.tr",
      },
    ],
  },
  caseStudy: {
    allWork: "All Work",
    overview: "Overview",
    challenge: "Challenge",
    solution: "Solution",
    toolsUsed: "Tools Used",
    results: "Results",
    gallery: "Gallery",
    galleryNote: {
      pre: "Gallery is image-ready — drop files in",
      mid: "and list them in",
      post: ".",
    },
    nextProject: "Next Project",
    meta: {
      client: "Client",
      year: "Year",
      discipline: "Discipline",
      role: "Role",
      roleValue: "Design & Direction",
    },
    viewOnBehance: "View on Behance",
  },
  categories: {
    Branding: "Branding",
    "UI/UX": "UI/UX",
    "Social Media": "Social Media",
    "Real Estate": "Real Estate",
    Motion: "Motion",
    "Web Design": "Web Design",
  } as Record<string, string>,
  switcher: { label: "Language", en: "EN", tr: "TR" },
  whatsapp: {
    aria: "Message on WhatsApp",
    label: "WhatsApp",
    message: "Hi Mahmud, I'd like to talk about a project with you.",
  },
  testimonials: {
    eyebrow: "Testimonials",
    title: "What clients say.",
    description:
      "A few words from the brands and teams I've worked with.",
    items: [
      {
        name: "RE/MAX Dream",
        field: "Real Estate",
        quote:
          "Since we started working with FNGN Dijital, our social media has taken on a far more professional and corporate look. A team that understands the dynamics of real estate and adds value to our brand with creative ideas and quality content.",
      },
      {
        name: "Sapanca Realty",
        field: "Real Estate",
        quote:
          "Having our brand represented correctly in the digital world mattered to us. FNGN Dijital delivered work that met our expectations with original designs, compelling content and great attention to detail. They bring a professional approach at every stage.",
      },
      {
        name: "Kent Emlak",
        field: "Real Estate",
        quote:
          "On social media it's not only about being visible, but about building a trustworthy brand identity. FNGN Dijital carried our corporate presence onto digital platforms with content suited to our sector and a modern design approach. A team that does its work with care.",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Frequently asked questions.",
    description: "Everything you might want to know before we start.",
    items: [
      {
        q: "Which services do you offer?",
        a: "Brand identity, web design & development, UI/UX, social media design and real estate marketing — handled end to end, from strategy to delivery.",
      },
      {
        q: "How does a project work?",
        a: "Four clear steps: Discover, Design, Build, Launch. We start with a short conversation about your goals, then share a plan, timeline and quote before any work begins.",
      },
      {
        q: "How long does a project take?",
        a: "A logo or identity is roughly 1–2 weeks, a website around 2–4 weeks, and social media is ongoing monthly support. The exact timing depends on the scope.",
      },
      {
        q: "Which languages do you work in?",
        a: "We work in Turkish (native level) and English (C1 · Advanced), comfortably with both local and international clients.",
      },
      {
        q: "Do you work remotely?",
        a: "Yes — we're based in Sakarya, Türkiye and work with clients across Türkiye and abroad, fully remotely.",
      },
      {
        q: "How do I get a quote or start?",
        a: "Message us on WhatsApp or email hello@fngn.com.tr with a few words about your project. We'll reply with the next steps and a tailored quote.",
      },
    ],
  },
  blog: {
    eyebrow: "Blog",
    title: "Notes on design, brand & marketing.",
    description:
      "Practical thoughts on branding, social media and digital — for brands and real estate.",
    readMore: "Read",
    backToBlog: "All posts",
    minRead: "min read",
    backHome: "Back home",
  },
  assistant: {
    aria: "Open chat",
    title: "FNGN Assistant",
    subtitle: "Typically replies in minutes",
    greeting:
      "Hi! 👋 How can we help? Pick a question below, or reach us directly.",
    quick: "Quick questions",
    whatsapp: "Chat on WhatsApp",
    email: "Send an email",
    close: "Close",
  },
};

export type Dict = typeof en;

const tr: Dict = {
  nav: {
    links: [
      { label: "İşler", href: "/#work" },
      { label: "Hizmetler", href: "/#services" },
      { label: "Hakkımızda", href: "/#about" },
      { label: "Blog", href: "/blog" },
      { label: "İletişim", href: "/#contact" },
    ],
    letsTalk: "İletişime Geç",
    home: "ana sayfa",
  },
  hero: {
    titleLight: "Fikirlerinizi dijital deneyimlere",
    titleBold: "dönüştürüyoruz",
    subhead:
      "FNGN Digital olarak markalar, gayrimenkul projeleri ve modern işletmeler için web sitesi, marka kimliği, sosyal medya ve dijital pazarlama çözümleri üretiyoruz.",
    getInTouch: "İletişime Geç",
    imageAlt: "FNGN Digital çalışmaları",
  },
  agency: {
    heroCards: [
      { value: 100, suffix: "+", label: "Web projesi" },
      { value: 20, suffix: "+", label: "Marka kimliği" },
    ],
    clientsLabel: "Birlikte çalıştığımız markalar",
    manifesto: [
      { text: "Yaratıcılıkla", bold: true },
      { text: " beslenen" },
      { dash: true },
      { text: " yenilikle", bold: true },
      { text: " şekillenen " },
      { text: "FNGN Digital,", bold: true },
      { text: " fikirlerinizi " },
      { icon: true },
      { text: " güçlü dijital çözümlere", bold: true },
      { text: " dönüştürür." },
    ],
    stats: [
      { value: 50, suffix: "+", label: "Tasarım projesi" },
      { value: 100, suffix: "+", label: "Web projesi" },
      { value: 1000, suffix: "+", label: "Sosyal medya tasarımı" },
    ],
    statsText:
      "Fikirleri etkileyici dijital deneyimlere dönüştürmeye odaklanan bir kreatif stüdyoyuz. Sadece iyi görünen değil, sonuç da getiren çözümler tasarlıyoruz.",
    services: {
      title: "Yaratıcı uzmanlıklarımız",
      description:
        "Strateji, tasarım ve teknolojiyi tek çatı altında birleştirerek markanıza ölçülebilir sonuçlar sağlıyoruz.",
      items: [
        {
          title: "Web Tasarım & Geliştirme",
          description:
            "Markanızın özünü yansıtan, ziyaretçiyi müşteriye dönüştüren hızlı ve kullanıcı dostu web siteleri.",
        },
        {
          title: "Sosyal Medya & Dijital Pazarlama",
          description:
            "İçerik sistemleri, kampanyalar ve reklam görselleriyle erişiminizi ve etkileşiminizi büyütüyoruz.",
        },
        {
          title: "Marka Kimliği",
          description:
            "Logo, renk, tipografi ve kılavuzlarla markanıza ayırt edici ve kalıcı bir kimlik kazandırıyoruz.",
        },
        {
          title: "UI/UX Tasarımı",
          description:
            "Gerçek kullanıcı davranışına dayanan sade, sezgisel arayüzler ve ürün akışları kurguluyoruz.",
        },
        {
          title: "Gayrimenkul Pazarlama",
          description:
            "Proje, rezidans ve ilan kampanyalarıyla mülkü değil, deneyimi satan pazarlama üretiyoruz.",
        },
        {
          title: "Hareketli Grafik & Video",
          description:
            "Kinetik tipografi ve animasyonla markanızın hikâyesini hareketle anlatıyoruz.",
        },
      ],
    },
    works: {
      title: "Öne çıkan işlerimiz",
      explore: "Tümünü gör",
      viewProject: "Projeyi incele",
    },
    cta: {
      light: "VİZYONUNUZU",
      boldA: "GERÇEĞE",
      boldB: "DÖNÜŞTÜRELİM",
      text: "Markanızı bir üst seviyeye taşımaya hazır mısınız? Vizyonunuzu sonuç getiren çözümlerle birlikte hayata geçirelim.",
      button: "Hadi konuşalım",
    },
  },
  footer: {
    tagline: "Sadece iyi görünen değil, sonuç getiren işler üretiyoruz.",
    navHeading: "Hızlı Linkler",
    navLinks: [
      { label: "İşler", href: "/#work" },
      { label: "Hizmetler", href: "/#services" },
      { label: "Blog", href: "/blog" },
      { label: "İletişim", href: "/#contact" },
    ],
    companyHeading: "Kurumsal",
    connectHeading: "Sosyal Medya",
    rights: "© 2026 FNGN Digital. Tüm hakları saklıdır.",
    privacy: "Gizlilik & Çerezler",
    cookiePrefs: "Çerez ayarları",
  },
  work: {
    eyebrow: "Seçili İşler",
    title: "Tasarım, marka ve dijital işlerden özenle seçilmiş bir derleme.",
    description:
      "Marka, ürün, gayrimenkul ve daha fazlasındaki vaka çalışmalarını keşfetmek için disipline göre filtrele.",
    filterAll: "Tümü",
    viewCaseStudy: "Vaka Çalışmasını Gör",
    behance: "Behance",
  },
  process: {
    eyebrow: "Süreç",
    title: "Fikirden yayına net bir yol.",
    description:
      "İşi stratejik, özenli ve zamanında tutan, dört adımlı odaklı bir yöntem.",
    items: [
      {
        step: "01",
        title: "Keşfet",
        description:
          "Stratejik temeli belirlemek için hedef, kitle ve pazara dair derin araştırma.",
      },
      {
        step: "02",
        title: "Tasarla",
        description:
          "Stratejiyi forma dönüştüren konseptler, sistemler ve yüksek çözünürlüklü tasarım.",
      },
      {
        step: "03",
        title: "İnşa Et",
        description:
          "Tasarım vizyonuna sadık, üretim seviyesinde geliştirme ve materyal teslimi.",
      },
      {
        step: "04",
        title: "Yayınla",
        description:
          "İnce ayar, teslim ve yayın desteği — ilk günden performans için kurgulandı.",
      },
    ],
  },
  contact: {
    eyebrow: "İletişim",
    title: "Göründüğü kadar iyi performans gösteren işler üretelim.",
    description:
      "Aklında bir proje, marka ya da ürün mü var? Duymak isteriz. Aşağıdaki kanallardan birinden bize ulaş.",
    startProject: "Projeye başla",
    labels: {
      email: "E-posta",
      phone: "Telefon",
      instagram: "Instagram",
      linkedin: "LinkedIn",
      behance: "Behance",
    },
    copy: "Kopyala",
    form: {
      name: "Adın",
      email: "E-posta adresin",
      message: "Projenden kısaca bahset",
      submit: "Mesaj gönder",
      sending: "Gönderiliyor…",
      success: "Teşekkürler! Mesajın yola çıktı — en kısa sürede döneceğiz.",
      error: "Bir şeyler ters gitti. Bunun yerine hello@fngn.com.tr adresine yazabilirsin.",
    },
  },
  consent: {
    title: "Gizliliğinize önem veriyoruz",
    text: "Site trafiğini Google Analytics ile ölçmek ve deneyiminizi iyileştirmek için çerez kullanıyoruz. Analitik yalnızca kabul ederseniz çalışır. Tercihinizi istediğiniz zaman değiştirebilirsiniz.",
    accept: "Kabul Et",
    reject: "Reddet",
    learnMore: "Detaylı bilgi",
  },
  privacy: {
    title: "Gizlilik & Çerez Politikası",
    updated: "Son güncelleme: 16 Ekim 2026",
    backHome: "Ana sayfaya dön",
    sections: [
      {
        heading: "Biz kimiz",
        body: "Bu web sitesi (fngn.com.tr) veri sorumlusu Mahmud Feyzullah Engin (FNGN) tarafından işletilmektedir. Her türlü talebiniz için hello@fngn.com.tr adresinden bize ulaşabilirsiniz.",
      },
      {
        heading: "Hangi verileri topluyoruz",
        body: "Siteyi gezmek için sizden kişisel veri istemiyoruz. Sitenin nasıl kullanıldığını anlamak amacıyla anonim ve toplu kullanım istatistikleri (görüntülenen sayfalar, yaklaşık ülke, cihaz türü, yönlendiren site) topluyoruz.",
      },
      {
        heading: "Çerezler & analitik",
        body: "Vercel Web Analytics çerez kullanmaz ve sizi tanımlamaz. Google Analytics yalnızca siz “Kabul Et” dedikten sonra yüklenir ve ziyaretleri anonimleştirilmiş IP adresiyle ölçmek için çerez kullanır. “Reddet” derseniz hiçbir analitik çerez yerleştirilmez.",
      },
      {
        heading: "Hukuki dayanak (KVKK / GDPR)",
        body: "Analitik çerezler, 6698 sayılı KVKK ve GDPR uyarınca açık rızanıza dayanılarak işlenir. Çerezsiz ve toplu ölçüm, siteyi işletmeye yönelik meşru menfaatimiz kapsamında kullanılır.",
      },
      {
        heading: "Haklarınız",
        body: "KVKK 11. madde ve GDPR kapsamında; hangi verilerin işlendiğini öğrenme, düzeltilmesini veya silinmesini isteme ve rızanızı dilediğiniz zaman geri çekme hakkınız vardır. Rızanızı footer'daki “Çerez ayarları” bağlantısından geri çekebilirsiniz. Haklarınızı kullanmak için hello@fngn.com.tr adresine yazın.",
      },
      {
        heading: "İletişim",
        body: "Mahmud Feyzullah Engin — Sakarya, Türkiye — hello@fngn.com.tr",
      },
    ],
  },
  caseStudy: {
    allWork: "Tüm İşler",
    overview: "Genel Bakış",
    challenge: "Zorluk",
    solution: "Çözüm",
    toolsUsed: "Kullanılan Araçlar",
    results: "Sonuçlar",
    gallery: "Galeri",
    galleryNote: {
      pre: "Galeri görsele hazır — dosyaları şuraya koy:",
      mid: "ve şurada listele:",
      post: ".",
    },
    nextProject: "Sonraki Proje",
    meta: {
      client: "Müşteri",
      year: "Yıl",
      discipline: "Disiplin",
      role: "Rol",
      roleValue: "Tasarım & Yönetim",
    },
    viewOnBehance: "Behance'te Gör",
  },
  categories: {
    Branding: "Marka",
    "UI/UX": "UI/UX",
    "Social Media": "Sosyal Medya",
    "Real Estate": "Gayrimenkul",
    Motion: "Motion",
    "Web Design": "Web Tasarımı",
  },
  switcher: { label: "Dil", en: "EN", tr: "TR" },
  whatsapp: {
    aria: "WhatsApp'tan yaz",
    label: "WhatsApp",
    message: "Merhaba Mahmud, sizinle bir proje hakkında konuşmak istiyorum.",
  },
  testimonials: {
    eyebrow: "Referanslar",
    title: "Müşteriler ne diyor.",
    description:
      "Birlikte çalıştığım markalardan ve ekiplerden birkaç söz.",
    items: [
      {
        name: "RE/MAX Dream",
        field: "Gayrimenkul",
        quote:
          "FNGN Dijital ile çalışmaya başladığımızdan bu yana sosyal medya hesaplarımız çok daha profesyonel ve kurumsal bir görünüme kavuştu. Gayrimenkul sektörünün dinamiklerini anlayan, yaratıcı fikirleri ve kaliteli içerikleriyle markamıza değer katan bir ekip.",
      },
      {
        name: "Sapanca Realty",
        field: "Gayrimenkul",
        quote:
          "Markamızın dijital dünyada doğru şekilde temsil edilmesi bizim için önemliydi. FNGN Dijital, özgün tasarımları, etkileyici içerikleri ve detaylara verdiği önemle beklentilerimizi karşılayan bir çalışma ortaya koydu. Her aşamada profesyonel bir yaklaşım sergiliyorlar.",
      },
      {
        name: "Kent Emlak",
        field: "Gayrimenkul",
        quote:
          "Sosyal medyada yalnızca görünür olmak değil, güven veren bir marka kimliği oluşturmak da önemli. FNGN Dijital, sektörümüze uygun içerikleri ve modern tasarım anlayışıyla kurumsal duruşumuzu dijital platformlara başarıyla taşıdı. İşini özenle yapan bir ekip.",
      },
    ],
  },
  faq: {
    eyebrow: "SSS",
    title: "Sıkça sorulan sorular.",
    description: "Başlamadan önce merak edebileceğin her şey.",
    items: [
      {
        q: "Hangi hizmetleri sunuyorsunuz?",
        a: "Marka kimliği, web tasarımı & geliştirme, UI/UX, sosyal medya tasarımı ve gayrimenkul pazarlama — stratejiden teslime kadar uçtan uca.",
      },
      {
        q: "Bir proje nasıl ilerliyor?",
        a: "Dört net adım: Keşfet, Tasarla, İnşa Et, Yayınla. Önce hedeflerini kısa bir görüşmeyle konuşuruz; işe başlamadan önce sana plan, zaman çizelgesi ve teklif sunarız.",
      },
      {
        q: "Bir proje ne kadar sürer?",
        a: "Logo veya kimlik yaklaşık 1–2 hafta, web sitesi 2–4 hafta civarı, sosyal medya ise aylık süren bir destektir. Net süre işin kapsamına göre değişir.",
      },
      {
        q: "Hangi dillerde çalışıyorsunuz?",
        a: "Türkçe (ana dil) ve İngilizce (C1 · İleri) — hem yerel hem uluslararası müşterilerle rahatça çalışıyoruz.",
      },
      {
        q: "Uzaktan çalışıyor musunuz?",
        a: "Evet — Sakarya, Türkiye merkezliyiz ve Türkiye'nin her yerinden ve yurt dışından müşterilerle tamamen uzaktan çalışıyoruz.",
      },
      {
        q: "Nasıl teklif alırım veya başlarım?",
        a: "WhatsApp'tan yaz ya da hello@fngn.com.tr adresine projenden kısaca bahset. Sana sonraki adımları ve sana özel bir teklifi iletelim.",
      },
    ],
  },
  blog: {
    eyebrow: "Blog",
    title: "Tasarım, marka ve pazarlama üzerine notlar.",
    description:
      "Markalar ve gayrimenkul için marka, sosyal medya ve dijital üzerine pratik yazılar.",
    readMore: "Oku",
    backToBlog: "Tüm yazılar",
    minRead: "dk okuma",
    backHome: "Ana sayfaya dön",
  },
  assistant: {
    aria: "Sohbeti aç",
    title: "FNGN Asistan",
    subtitle: "Genellikle dakikalar içinde yanıt",
    greeting:
      "Merhaba! 👋 Nasıl yardımcı olabiliriz? Aşağıdan bir soru seç ya da doğrudan bize ulaş.",
    quick: "Hızlı sorular",
    whatsapp: "WhatsApp'tan yaz",
    email: "E-posta gönder",
    close: "Kapat",
  },
};

export const dictionaries: Record<Lang, Dict> = { en, tr };
