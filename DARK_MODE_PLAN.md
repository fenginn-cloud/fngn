# FNGN Digital: Koyu Tema Uygulama Planı

Durum: **onaylandı (19.12.2026)**. Bu aşamada site kodunda değişiklik yapılmadı. Tasarım kararları: [DARK_MODE_DESIGN_SYSTEM.md](DARK_MODE_DESIGN_SYSTEM.md)

## 1. Mevcut durum

| Konu | Bulgu |
|---|---|
| Altyapı | Next.js 14.2 (App Router, statik sayfalar), React 18, Tailwind 3.4, Framer Motion, lucide-react |
| Renk sistemi | Tailwind'de 8 isimli renk var ama **sabit hex**; `globals.css` aynı değerleri ikinci kez tanımlıyor |
| Dağınık renkler | `bg-white`, `text-white`, `bg-black/…` ve hex kodları 17 dosyada |
| Dil | TR/EN tarayıcı tarafında değişiyor, adres aynı. Blog yazısı detayı yalnızca Türkçe |
| Testler | Projede otomatik test yok; kontrol `lint`, `tsc` ve `build` ile |
| Yükleme ekranı | Sitede ayrı bir loading ekranı yok |

### Koyu temada bozulacak yerler

1. **14 logonun tamamı** koyu zeminde görünmüyor.
2. `bg-foreground text-white` kullanan butonlar (header butonu, + / − daireleri) beyaz üstüne beyaz olur.
3. Hero sayaçları, ürün kartları, header ve mobil menü sabit beyaz.
4. Hizmet illüstrasyonunun zemini sabit açık krem.

### Açık temada zaten var olan erişilebilirlik sorunları

| Sorun | Ölçüm | Gereken |
|---|---|---|
| Turuncu buton üstünde beyaz yazı | 3.51 | 4.5 |
| Turuncu bağlantı ve küçük yazılar | 3.2–3.5 | 4.5 |
| Form hata mesajı | 2.8 | 4.5 |
| Form alanı kenarlığı | yaklaşık 1.2 | 3 |
| Form alanlarında odak halkası kapatılmış | – | Görünür odak |
| "Open menu", "Skip to content", "Filter projects" yalnızca İngilizce | – | Seçili dil |

## 2. Onayınızı gerektiren kararlar

1. **Açık temada butonların turuncusu.** AA için yazılı turuncu alanlar `#E26205` yerine `#C05000` olmalı, turuncu yazılar da `#B04900`. Logo, rozetler, noktalar ve ikonlar aynı kalır. "Açık temayı bozma" ile "AA'ya uy" burada çelişiyor. **Önerim: uygulayalım.** Aksi halde açık tema bugünkü gibi kalır ve AA'yı geçmez.
2. **Koyu temada turuncu buton yazısı siyah.** Marka turuncusu aynen korunur ve 5.6:1 kontrast verir; beyaz yazı 3.5'te kalır. **Önerim: siyah yazı.**
3. **İlk ziyarette sistem teması.** İsteğinizin sonucu: cihazı koyu modda olan ziyaretçiler siteyi ilk kez koyu görecek.

## 3. Teknik yaklaşım

Yeni paket eklenmiyor.

**Token'lar.** `globals.css` içinde `:root` ve `[data-theme="dark"]` altında CSS değişkenleri; Tailwind renkleri `rgb(var(--…) / <alpha-value>)` biçiminde bunları okur, böylece `bg-accent/10` gibi kullanımlar çalışmaya devam eder.

**Parlamasız açılış.** `<head>` içine, sayfa çizilmeden önce çalışan çok kısa bir betik girer: kayıtlı seçimi veya sistem temasını okur, `<html>` üzerine `data-theme` ve `color-scheme` yazar. `<html>` etiketi `suppressHydrationWarning` alır; seçici, sunucuyla aynı ilk görünümü üretip tarayıcıda güncellenir.

**Tema yönetimi (`ThemeProvider`).**
- Seçim `localStorage` içinde `fngn-theme`: `light`, `dark` veya `system`. Depolama kapalıysa site yine çalışır.
- `system` modunda işletim sistemi değişikliği, ayrıca diğer açık sekmeler dinlenir.
- `theme-color` açıkta `#FFFFFF`, koyuda `#0A0A0B`; elle seçim sistem tercihini ezer ve sayfa geçişlerinden sonra korunur.

**Dairesel geçiş.** `document.startViewTransition` ve `::view-transition-new(root)` üzerinde `clip-path: circle()`. Art arda tıklamada önceki geçiş atlanır. API yoksa veya "hareketi azalt" açıksa doğrudan değişir.

**Logolar.** İki sürüm de HTML'de bulunur, CSS yalnızca doğru olanı gösterir; bu sayede tema JavaScript beklemeden doğru logoyla açılır. Ekran altındaki gizli sürümler `lazy` olduğundan indirilmemeli; ağ kayıtlarından doğrulanacak.

## 4. Uygulama adımları

| # | Adım | Dosyalar |
|---|---|---|
| 1 | Açık temanın referans ekran görüntüleri | Proje dışında |
| 2 | Token sistemi | `globals.css`, `tailwind.config.ts` |
| 3 | Tema altyapısı | yeni `ThemeProvider.tsx`, yeni `lib/theme.ts`, `layout.tsx` |
| 4 | Seçici, dairesel geçiş, TR/EN metinler | yeni `ThemeSwitcher.tsx`, `Navbar.tsx`, `translations.ts` |
| 5 | Logoların koyu sürümleri | `public/brand`, `public/products`, `public/clients`, `Logo`, `Products`, `ClientStrip`, `data/site.ts`, `data/services.ts` |
| 6 | Bileşenler | Aşağıdaki liste |
| 7 | Erişilebilirlik düzeltmeleri | `ContactForm`, `ChatAssistant`, `Navbar`, `SelectedWorks`, `layout.tsx` |
| 8 | Test, düzeltme, karşılaştırma görselleri | – |

**Bileşen listesi:** Navbar ve mobil menü, Footer, LanguageSwitcher, Hero, IntroVideo, ClientStrip, Manifesto, ServicesAccordion, Sectors, Products, WorksCarousel, WorkCard, SelectedWorks, CaseStudy, ProjectImage, Testimonials, Process, FAQ, CtaBanner, Contact, ContactForm, BlogList, blog detayı, PrivacyContent, 404, CookieConsent, ChatAssistant, WhatsAppButton, Decor; ayrıca kaydırma çubuğu, metin seçimi, hover ve odak durumları.

Çalışma `feature/dark-mode` dalında yapılır. Siz onaylamadan `main`'e birleştirilmez ve canlıya çıkmaz.

## 5. Test planı

**Ekran görüntüleri (Playwright).** 10 sayfa türü × 5 genişlik (390, 768, 1024, 1440, 1920) × 2 tema × 2 dil = 200 görüntü. Sayfalar: ana sayfa, işler, proje detayı, hizmetler, hakkımızda, blog, blog yazısı, iletişim, gizlilik, 404. Mobil menü, tema menüsü, çerez bildirimi, sohbet penceresi, form hatası ve video ayrıca çekilir.

**Otomatik kontroller**

| Kontrol | Başarı ölçütü |
|---|---|
| Kontrast (axe-core, iki tema) | AA ihlali yok |
| Açık tema, öncesi/sonrası | Yalnızca onaylanan renkler ve yeni buton farklı; düzen aynı |
| İlk çizim | Kayıtlı tema ilk karede doğru |
| Hydration | Konsolda uyarı yok |
| Yenileme, sistem değişikliği, ikinci sekme | Tema doğru |
| Geçiş | Layout shift 0; hızlı tıklamada takılma yok |
| Desteksiz tarayıcı, "hareketi azalt" | Anında geçiş |
| Performans | LCP ve CLS kötüleşmiyor (aynı makinede öncesi/sonrası) |
| `lint`, `tsc`, `build` | Hatasız |

**Tarayıcılar.** Chromium, Firefox ve WebKit motorları Playwright ile denenir. Gerçek Safari bu Windows bilgisayarda çalışmaz; WebKit yakın bir temsildir, yine de yayından önce bir iPhone'da kısa kontrol öneririm.

### Sonuç (19 Aralık 2026)

| Kontrol | Sonuç |
|---|---|
| 200 ekran görüntüsü | Konsol hatası ve yatay taşma yok |
| Açık tema, eski sürümle karşılaştırma | Yalnızca onaylanan turuncu tonları, yeni buton ve yerelleştirilen 404 farklı |
| axe-core, WCAG 2.2 AA (48 denetim) | İhlal yok |
| İlk çizim, yavaş ağ ve işlemcide 8 senaryo | Yanlış temalı kare yok |
| Davranış testleri | Chromium ve WebKit'te hatasız |
| Firefox | **Denenemedi.** Üç test sürümü de bu bilgisayarda açılmadı (Windows "yan yana yapılandırma" hatası). Geçiş desteği olmayan tarayıcı davranışı Chrome'da taklit edilerek doğrulandı |
| Geçiş | Layout shift 0. İşlemci 4 kat yavaşken 0,1–0,26 sn gecikmeyle başlıyor |
| Hız | Masaüstünde fark yok. Yavaş mobil benzetiminde Hizmetler sayfasının LCP değeri 3,24 sn'den 3,46 sn'ye çıktı: başlık JavaScript'ten sonra beliriyor ve sayfaya yaklaşık 6 kB JavaScript eklendi |

## 6. Riskler

| Risk | Önlem |
|---|---|
| Açık temanın istemeden değişmesi | 1. adımdaki görüntülerle karşılaştırma |
| Müşteri logosunun yanlış temsil edilmesi | Logolar yalnızca tek renge çevrilir, şekil değişmez; Kurtköy arması elle kontrol edilir |
| Eski telefonlarda geçişin takılması | CPU yavaşlatılarak ölçülür; gerekirse küçük ekranda süre kısalır |

## 7. Kapsam dışı, ama fark edildi

`public/site.webmanifest` içindeki kişisel unvan, onayla birlikte ajans tanımıyla değiştirildi.
