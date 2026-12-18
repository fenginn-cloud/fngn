# FNGN Dijital — Günlük Reels

Instagram (@fngndijital) için 1080×1920 bilgilendirici reels. Remotion ile kodlanmış, marka kiti `src/brand.tsx` içinde
(site ile aynı renkler: `#080808` zemin, `#E26205` turuncu; Bricolage Grotesque + Hanken Grotesk + Instrument Serif italik).

## Komutlar
```bash
npm install
npm run studio                       # canlı önizleme
npx remotion render src/index.ts Reel01-Dikkat out/fngn-reel-01-dikkat.mp4 --crf=18
```

## Müzik
ElevenLabs Music (`eleven_music_v2_5`) ile üretilen enstrümantal altlıklar: `public/music01.mp3` (Reel 01), `public/music02.mp3` (Reel 02).
Her reelde bir `musicVolume` zarfı var: girişte dolu, konuşma altında kısık (ducking), vurgu anından önce kısa sessizlik, outroda yükselir.
Render sonrası Instagram için ses seviyesi normalize edilir:
```bash
ffmpeg -i out/reel.mp4 -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=11 -c:a aac -b:a 192k final.mp4
```

## Yeni bir reel eklemek
1. Seslendirme: ElevenLabs, ses **Atakan – Deep, Warm & Confident** (`e9a1KJ0kRpwPORrz92UT`), model `eleven_v4`. MP3'ü `public/` içine koy.
2. Cümle zamanlarını ölç: `ffmpeg -i public/vo.mp3 -af silencedetect=n=-38dB:d=0.18 -f null -`
3. `src/reels/Reel01Dikkat.tsx`'i kopyala, `T` zaman tablosunu ve sahneleri güncelle, `src/Root.tsx`'e kaydet.
4. `Chrome` (üst marka bandı + ilerleme çubuğu) ve `Outro` (logo + CTA) her reelde ortak kalır.

## Reel 01 — "Dikkat pahalıdır"
Seslendirme metni:
> Dikkat... pahalıdır. Çünkü kitlenizin mesajınızı anlamaya çalışarak geçirdiği her saniye... kaybettiğiniz bir saniyedir.
> Müşteri kaybedersiniz. İvme kaybedersiniz. Fırsat kaybedersiniz. Pazarı kazanan markalar daha gürültülü değil.
> Daha net. Daha keskin. Daha bilinçli. Sürtünmeyi kaldırırlar. Anlaşılmayı hızlandırırlar. Kararı zahmetsiz kılarlar.
> Çünkü netlik bir avantaj değil... bir kaldıraçtır.

## Reel 02 — "Viral içeriğin formülü"
Kanca → Vaat → Değer → Açık Döngü 1 → Değer → Açık Döngü 2 → Değer → (Ama bir şey daha var…) → CTA → "Bunun ekran görüntüsünü al."

## Reel 03 — "Logonuz markanızın belki %10'u"
Renk → Yazı tipi → Şekiller → Fotoğraflar → Ses → Her yerde test. Örnek marka olarak FNGN'in kendi kimliği kullanılır.
Altyazı zamanları ElevenLabs Scribe ile çıkarılan kelime zamanlarından gelir (`W` dizisi).

## Reel 04 — "Bütün yolu görmen gerekmiyor"
Gece yolu (farlar 50 m gösterir) → Türkiye haritası Edirne→Kars (1.600 km = 32.000 × 50 m) → "Beklemeyi bırak" damgası → ışık huzmesinde adımlar → "50 metre yeterli."
Türkiye silüeti `src/reels/turkiye.ts` içinde, basitleştirilmiş koordinatlardan üretilmiştir (yaklaşık).

## Reel 05 — "Tavuk mu, yumurta mı?"
İllüstrasyonlu hikâye: paradoks döngüsü → Delil A (Andrew Chen, *The Cold Start Problem*, 2021) + boş parti →
Delil B (2016 Model 3 tanıtımı, 1 haftada 300.000+ kapora) → "Çok yakında" söz / "Şimdi satışta" yalan → rahatsız edici gerçek → "insanlarla başlayın".
Çizim kiti: `src/reels/illus.tsx` (tavuk, yumurta, döngü, maskot, kalabalık, araba, tabela, bilet…) sonraki hikâye reel'lerinde de kullanılabilir.

## Reel 06 — "Kolay bir hayır değil, bir seçim sunun"
Minimal çizgi animasyon: "sadece bakıyorum" (sonuç ← sebep) → "Yardımcı olabilir miyim?" = izin sorusu → kolay "hayır" →
iki seçenek + "Hangisini seçerdiniz?" → cevap + neden → kapı değil ürün → DM'de "Fiyat ne?" → iki paket → Satış kuralı #1.
Zamanlar cümle düzeyinde, silencedetect ile ölçüldü (`PH` dizisi).

## Reel 07 — "Marka kimliği nedir?"
Buzdağı: %20 marka ifadesi (görünen) / %80 marka stratejisi (suyun altı) → süreç (Keşif → Strateji → Tasarım → Geliştirme → Yayın) →
strateji diyagramı → moodboard → logo yönleri → temas noktaları → "Strateji anlam verir, tasarım o anlamı iletir" → site telefonlu CTA.
Telefondaki görüntü yerel olarak çalıştırılan sitenin TR mobil ekran görüntüsüdür (`public/site/fngn-mobile-tr.jpg`); kişisel bilgi
içermemesi için "Hakkımda" bölümünden önce kırpılmıştır. Videolarda kişi adı kullanılmaz, yalnızca marka (FNGN Dijital).

## Reel 08 — "Yapay zekâ 5 dakikada site yapar mı?"
Müşteri "YZ 5 dakikada yapar" der → açıklama yerine tek soru: "Bu site işletmeniz için ne başarmalı?" → üretilen ≠ çalışan →
5 soru (hedef müşteri, form, ödeme, entegrasyon, bakım) + "gece 2'de telefonu kim açacak?" → YZ yardımcı olur ama sorumluluğu biri alır →
"Saat satmayın, sonucu satın: sonuç + sorumluluk" → yorum çağrısı. Örnek müşteri sitesi kurgusaldır ("Liman Mobilya").

## Reel 09 — "Az önce 8 saniye bir kaleme baktınız"
İlk 8,75 sn: referans videonun ağır çekim kalem çekimi (`public/ref/hook09.mp4`) — **kullanıcı, video sahibinden izin aldığını belirtti**.
İngilizce yazılar başlamadan (8,70 sn) kesilir; "1 frame to impact" etiketi Türkçe etiketle örtülür. Referansın sesi kullanılmaz.
İki "OBJECT" yazısı `tools/clean_hook09.py` ile kare kare boyanarak silindi (ham kareler stdin → stdout).
Referansın kendi zoom'u (8,7–9,4 sn) korunur; o karelerdeki İngilizce yazılar da aynı araçla silinir. 9,40 sn'deki zoom'lu kare
kalem/bıçak katmanlarına (`ref/pencil09.png`, `ref/knife09.png`) ayrılıp çarpmaya kadar tutulur; Türkçe yazı aradaki boşlukta. Sonrası tamamen FNGN: stilize kalem + gerçek süre sayacı,
parçalanma → telefon, "insanların kaydırıp geçemediği hareketli tasarımlar", FNGN kapanışı ve DM çağrısı ("HAREKET").

### Reel 10 — Kanca (`Reel10-Kanca`)
"Bu bir beklenti kancası." The three hook clips (`public/ref/hook10{a,b,c}.mp4`) are the reference's clean
segments, used as the user asked: audio removed, the source creator's watermark painted out with ffmpeg
`delogo` and covered by our FNGN handle chip. Music: `music10.mp3` (body twice + its final hit on the outro).
CTA "Yorumlara KANCA yaz" is backed by the 50-hook PDF: `node library/make_pdf.js out.pdf` (data in `library/hooks.json`).

### Reel 11 — Plan (`Reel11-Plan`)
"İki kahve markası. Aynı bütçe." Original motion design (cups, calendar and cards drawn in code); the reference
was only used for the story beats. VO `vo11.mp3` at 0.5s, music `music11.mp3` from 5s so its ending lands on the close.

### Reel 12 — Kanıt (`Reel12-Kanit`)
"Henüz hiç yorumun yok mu?" Original pictogram animation (clients, price tag, testimonial cards, proof box, stairs)
drawn in code with TL prices. VO `vo12.mp3` at 0.4s; music `music12.mp3` from 0 (its build lands on "Her satış…").

### Reel 13 — Yorgunluk (`Reel13-Yorgunluk`)
"Reklamın çalışıyordu. Sonra bir gün… birden durdu." Meta ad fatigue. Original pseudo-3D sphere field (audience)
projected with an orbit camera in SVG; new creatives fly out as new shapes. CTA "Yorumlara REKLAM yaz".
VO `vo13.mp3` at 0.6s; music `music13.mp3` placed at 1.5s so its build lands on "Çözüm…".

### Reel 14 — Tipo (`Reel14-Tipo`, `Reel14-Tipo-Sessiz`)
Kinetic typography show timed to the reference's song (`music14.mp3`, cut from the reference file). Only single key
words of the song are set; FNGN colours/fonts, the face section builds the real FNGN DIGITAL wordmark, FNGN end card.
`Reel14-Tipo-Sessiz` is the same video without music (to add the song from Instagram's own music library).

## Logo
`Logo` / `LogoBadge` in `src/brand.tsx` are the official FNGN DIGITAL wordmark (matched to the brand's logo file: navy `LOGO_NAVY` on light, white on dark, orange `LOGO_ORANGE` N, full-width DIGITAL with the orange underline).
Use them in every new reel; the shared `Outro` and `Chrome` already do. `FMark` is the old placeholder mark.

### Reel 15 — Disiplin (`Reel15-Disiplin`, `Reel15-Disiplin-Sessiz`)
Turkish version of a discipline edit, cut 1:1 to the reference's song (`music15.mp3`, from the reference file).
Typewriter questions + orange highlighter, handwritten card, black cards, two original ink illustrations
(`public/ref/ink15a.png`, `ink15b.png`, generated, not the reference's art), "DisiplinKazandırır" + FNGN logo.

### Reel 16 — Sistem (`Reel16-Sistem`)
"Siten yayında. Harika. Peki sen çevrimiçi değilken ne oluyor?" Editorial collage (paper, blurred shapes, B&W
cutouts `public/ref/sil16_*.png`, original generations). VO `vo16.mp3` at 0.4s; music `music16.mp3` from 1.26s
so its lift lands on "İşte biz bunu kuruyoruz".

### Reel 17 — İmparatorluk (`Reel17-Imparatorluk`, `Reel17-Imparatorluk-Sessiz`)
Agency promo, Turkish text on the beat, cut 1:1 to the reference's track (`music17.mp3`, from the reference file).
Yellow look → FNGN orange; growth card, pills, site mockup (our own site capture), data rows and FNGN logo reveal.
`Reel17-Imparatorluk-TR` is the version to post: the reference's instrumental with its English voice removed (`music17inst.mp3`, ElevenLabs stem separation) and a Turkish VO (`vo17c.mp3`, shared voice "Atakan - Rich, Charismatic & Deep", rewritten in natural Turkish; scenes are time-warped to the lines; `music17c.mp3` repeats 8.5–17.2s of the instrumental to cover 33s). The reference-music versions contain the English voice — don't post those.

### Reel 18 — Biz (`Reel18-Biz`)
"İşte biz buyuz." Agency intro timed to the reference's cuts. Music = the reference song with its English vocals
removed (`music18.mp3`, ElevenLabs stem separation); Turkish VO `vo18.mp3` (voice "Atakan - Rich, Charismatic & Deep")
placed on the timeline. Reference claims (clients on 3 continents, partner logos) replaced with general statements.

### Reel 19 — Konum (`Reel19-Konum`)
"Google İşletme Profilin hazır. Harika! Ama bu sadece ilk adımdı." Same structure as the reference, no presenter;
platforms adapted for Turkey (Apple Business Connect, Bing Places, Yandex Business, Şikayetvar). All illustrations
drawn in code. VO `vo19.mp3` (word times in `words19.ts`), read from phonetic Turkish spellings of the brand names
(Epıl Biznıs Konekt, Ayfon, Çet-Ci-Pi-Ti…) while captions show the real spelling; music `music19.mp3`. No spoken
"FNGN Dijital" at the end of reels — the end card shows the logo only.

### Reel 20 — Soru (`Reel20-Soru`)
"Bu basit SEO taktiği, sayfanı Google'ın ikinci sayfasından çıkarabilir." Search Console question filter
(regex `^(\S+\s+){7,}\S+$` for 8+ word queries) shown step by step on a Turkish Search Console UI drawn in code,
using a "Kombi Servisi" example site. Same light paper style as Reel 19, no presenter. VO `vo20.mp3` (word times in
`words20.ts`), music `music20.mp3`. Ends with a DM CTA and the logo only.

### Reel 21 — Kamera (`Reel21-Kamera`)
"Sitende bir güvenlik kamerası var, sadece hiç açmadın." Microsoft Clarity explained on an auto repair shop in
Sakarya: session recording player with an event list, rage click on a broken "Randevu Al" button, dashboard (sessions,
cities, time), heatmap + scroll depth, AI platform channel (ChatGPT/Gemini/Perplexity), free and works on any site.
Same light paper style, no presenter. CTA: comment "KAMERA". VO `vo21.mp3` (`words21.ts`), music `music21.mp3`.

### Reel 22 — Arama (`Reel22-Arama`)
"Google'da yeni birinci sıra bu." Getting a local service business named in Google's AI answer: 5 steps (AI can read
the site / robots.txt, business profile = site NAP, one page per service × district, reviews + replies + same details
on every directory, mentions) + the secret (AI audit scored out of 100) + comment "ARAMA" CTA. Orange grid background,
short caption chunks, and a talking sticker head: 6 still expressions in `public/avatar/` (closed, half, open, o,
blink, wow; chroma-keyed with a white outline) switched per frame by the VO loudness (`MOUTH22` in `words22.ts`).
VO `vo22.mp3`, music `music22.mp3`.

### Reel 23 — Liste (`Reel23-Liste`)
"Bir hizmet sitesinin müşteri getirmesi için ne gerekir?" Service page checklist on a roofing example in Adapazarı:
separate pages, H1 with service + area, explain the service, real photos/reviews (no stock), FAQ, URL/title/meta,
natural keywords, menu links, clear next step. Background tints green on "Yap" and red on "Yapma"; presenter is the
avatar head in a small circle with loudness-driven mouth (`MOUTH23`). CTA: comment "LİSTE". VO `vo23.mp3`, music
`music23.mp3`.

### Reel 30 — Marka filmi (Reel30-Marka)
Seslendirmesiz logo filmi (referans: logo inşa animasyonu). Eğik çalışma tahtası ve kolon ızgarası, FNGN harfleri kalem aracıyla nokta nokta çiziliyor ve dolduruluyor; beyaz zemin, siyahta tel kafes → parıltı vuruşu, 3B derinlikli yakınlaşma ve çapraz geçiş, tarayıcıda fngn.com.tr ve telefonda uygulama ikonu, hizmetler (web sitesi, SEO, Google Haritalar, marka & logo, sosyal medya) + "Hepsi tek amaç için: müşteri.", logo duvarı, dönen 3B logo etrafında maketler, harf harf yazılan logo + ışınsal patlama, kapanış kartı. Ses: `public/music30.mp3` (128 BPM, 1. saniyeden itibaren sürekli ritim, final vuruşu 16 sn) + üretilmiş efektler `public/r30_*.mp3` (tık, whoosh, vuruş, yükselme, klavye, ışıltı). Çıktı: `fngn-reel-30-marka.mp4` (20 sn).

### Reel 29 — Haritalar taktiği (Reel29-Harita)
"20 saniyede binlerce liralık Google Haritalar tavsiyesi." Hizmet işletmelerine: işi bitirince arabaya binmeden "klima servisi yakınımda" diye ara, reklamları geç, haritadaki ilk üçe bak; bu evi kazandın, yan komşu seni bulabiliyor mu? İlk üçte yoksan komşunun işi rakibe gidiyor; videoyu ekibine gönder, her işten sonra ilk üçün ekran görüntüsünü alsınlar. CTA "DM'den yaz" (profil incelemesi). Reel 19 görünümü (kâğıt zemin, turuncu serif anahtar kelimeler, halftone, sarsıntı), konuşan kafa yok, ~30 sn. Dosyalar: `words29.ts`, `public/vo29.mp3`, `public/music29.mp3`. Çıktı: `fngn-reel-29-harita.mp4`.

### Reel 28 — Sonuç (Reel28-Sonuc)
"Kimse aslında bir web sitesi istemez." İşletme sahiplerine: telefon, randevu, müşteri, satış, güven istersin; ajanslar sayfa/animasyon anlatır; diş hekimi gece yazı tipini değil boş randevuları düşünür; FNGN "ziyaretçi ne yapsın?" sorusundan başlar, siteyi o adıma göre kurar, sonucu satar. CTA "DM'den yaz". Koyu zemin, turuncu parıltı, anahtar kelimeler turuncu kutuda, halftone geçiş, konuşan kafa yok. Dosyalar: `words28.ts`, `public/vo28.mp3`, `public/music28.mp3`. Çıktı: `fngn-reel-28-sonuc.mp4`.

### Reel 27 — Sızıntı (Reel27-Sizinti)
"Diyelim ki bu hafta sitene 100 kişi girdi. Sadece üçü randevu aldı." Site = su kaçıran boru: ziyaretçiler akıyor, 4 sızıntı (belirsiz başlık, 9 linkli menü, gömülü fiyat, 10 soruluk form) çukura döküyor, her biri çözümüyle kapanıyor, aynı 100 kişi → 12 randevu. Sonu FNGN teklifi: "Sızıntısız siteyi biz kuralım", DM SIZINTI. Sızıntıda lacivert, çözümde açık zemin; halftone geçiş ve sarsıntı. Dosyalar: `words27.ts`, `public/vo27.mp3`, `public/music27.mp3`. Çıktı: `fngn-reel-27-sizinti.mp4`.

### Reel 26 — Liste, hızlı kurgu (Reel26-Liste)
Reel 23 ile aynı hizmet sayfası kontrol listesi; konuşan kafa yok, seslendirme sıkılaştırıldı (84 sn → 60 sn). Reel 19 görünümü: kâğıt zemin, kelime kelime bulanıktan netleşen altyazı, turuncu serif anahtar kelimeler, nokta (halftone) geçişleri, "yapma" damgalarında sarsıntı; referanstaki yap/yapma yeşil-kırmızı ton ve etiketler. Dosyalar: `words26.ts`, `public/vo26.mp3`, `public/music26.mp3`. Çıktı: `fngn-reel-26-liste-hizli.mp4`.

### Reel 25 — Yapay zekânın baktığı 30 yer (Reel25-Otuz)
"ChatGPT bir işletmeyi önermeden önce bu 30 yere bakıyor": Türkiye'ye uyarlanmış 30 maddelik liste okundukça doluyor; web sitesi sadece bir parça; CTA yorumlara GÖRÜNÜR; sonda yapay zekâya "Eksik olduğumuz her yeri bul." Koyu ızgara, yuvarlak avatar (MOUTH25). Dosyalar: `words25.ts`, `public/vo25.mp3`, `public/music25.mp3`. Çıktı: `fngn-reel-25-otuz.mp4`.

### Reel 24 — İletişim formunu sil (Reel24-Form)
"Sitendeki iletişim formunu sil": uzun formlar sürtünme yaratıp talep kaybettiriyor; yerine pencere/açılış/ölçü seçip fiyatı anında gösteren hesaplayıcı. Açık ızgaralı arka plan, sahneler arasında yer değiştiren yuvarlak avatar (MOUTH24). CTA: yorumlara DEMO. Dosyalar: `words24.ts`, `public/vo24.mp3`, `public/music24.mp3`. Çıktı: `fngn-reel-24-form.mp4`.

### Sunum — FNGN tanıtım filmi (`Sunum-FNGN`, 1920×1080, 86 s)
16:9 presentation film for client meetings: problem → "tek çatı altında" → 7 services (Marka, Web & Yazılım,
Sosyal Medya, Reklam, Fotoğraf & Video, Drone, Gayrimenkul) → numbers from the site → 13 client logos + RE/MAX Dream
quote → process → contact (fngn.com.tr, @fngndijital, hello@fngn.com.tr, WhatsApp +90 533 460 61 54).
Assets in `public/sunum/` (FNGN's own villa/drone footage, white client logos, VO, music); VO timings in `wordsSunum.ts`.
