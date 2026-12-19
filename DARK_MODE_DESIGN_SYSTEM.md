# FNGN Digital: Koyu Tema Tasarım Sistemi

Durum: **onaylandı (19.12.2026)**. Kontrast değerleri WCAG 2.2 formülüyle hesaplandı; kodda uygulandıktan sonra gerçek sayfalarda yeniden ölçülecek.

## 1. Tasarım fikri: "Karanlık stüdyo"

Açık tema bir galeri duvarı gibi: beyaz zemin, siyah tipografi. Koyu tema aynı mekânın ışıkları kısılmış hali. Arayüz geri çekilir, iki şey ışık alır: **portföy görselleri** ve **FNGN turuncusu**. Tanıtım videosu da (siyah zemin, turuncu logo) bu dünyaya ait olduğu için koyu temada sayfayla bütünleşir.

- Derinlik gölgeden değil, **yüzey basamaklarından ve 1 px kenarlıktan** gelir.
- Turuncu yalnızca eylem ve vurgu içindir; zemin rengi veya parıltı olarak yayılmaz.
- Tipografi, boşluk, köşe yarıçapı ve sayfa düzeni iki temada aynıdır.

## 2. Referanslardan çıkarılanlar

Siteler 1440 px genişlikte açılıp hesaplanan renkleri okundu.

| Site | Gözlem | FNGN'de karşılığı |
|---|---|---|
| Linear | Zemin `#08090A`, metin `#F7F8F8`, ikincil metin `#8A8F98`; yüzeyler %5–8 beyaz | Saf siyah yerine `#0A0A0B`, dört basamaklı yüzey |
| Vercel | Zemin `#000`, metin `#EDEDED` ve `#A1A1A1`; ana buton açık renk dolgu; müşteri logoları tek renk beyaz | Header butonu koyu temada açık dolguya döner; logolar açık tek renk |
| Raycast | Zemin `#07080A`; menü çubuğu ince kenarlıkla ayrılıyor, tek vurgu rengi var | Kenarlıkla ayrım, tek vurgu: turuncu |
| Awwwards (koyu site seçkisi) | Güçlü örneklerde renk arayüzden değil işin kendisinden geliyor | Portföy görselleri özgün renginde, arayüz nötr |

Alınmayanlar: mavi tonlu griler, büyük ışık patlamaları, cam efektli yüzen menü.

## 3. Renk token'ları

Renkler `globals.css` içinde tek yerde tanımlanır, Tailwind bu değişkenleri okur. Bileşenlerde hex kodu kalmaz (istisnalar: bölüm 7).

### Yüzeyler

| Token | Açık | Koyu | Kullanım |
|---|---|---|---|
| `background` | `#FFFFFF` | `#0A0A0B` | Sayfa zemini |
| `surface` | `#F5F5F3` | `#111113` | Gri bölüm bantları |
| `raised` | `#F5F5F3` | `#18181B` | Beyaz zemindeki kutular: iletişim satırları, blog kartları, form alanları |
| `card` | `#FFFFFF` | `#18181B` | Bant üstündeki kartlar: ürünler, yorumlar, hero sayaçları |
| `surface-2` | `#ECECE9` | `#222225` | Hover yüzeyi |
| `inverse` | `#0B0B0B` | `#F5F5F7` | Header butonu, + / − daireleri |
| `media` | `#0B0B0B` | `#0B0B0B` | Video çerçevesi, temadan bağımsız |

`raised` ve `card` ayrı, çünkü açık temada biri gri biri beyaz. Tek token kullanılsaydı açık tema değişirdi.

### Metin

| Token | Açık | Koyu | Koyu kontrast (zemin / bant / kart / hover) |
|---|---|---|---|
| `foreground` | `#0B0B0B` | `#F5F5F7` | 18.2 / 17.3 / 16.3 / 14.6 |
| `muted` (açıklama metni) | `#6B6B6B` | `#A1A1AA` | 7.7 / 7.4 / 6.9 / 6.2 |
| `subtle` (tarih, sıra no) | `#6B6B6B` | `#888892` | 5.6 / 5.4 / 5.0 / 4.5 |
| `inverse-foreground` | `#FFFFFF` | `#0A0A0B` | 18.2 |
| `danger` | `#B91C1C` | `#F87171` | 7.2 / – / 6.4 / – |

### Kenarlık

| Token | Açık | Koyu | Kullanım |
|---|---|---|---|
| `line` | siyah %10 | `#29292E` | Ayraçlar, kart çerçevesi (dekoratif) |
| `control` | `#858581` | `#6B6B76` | Form alanları ve çerçeveli butonlar. Koyuda en düşük 3.02:1 |
| `focus` | `#E26205` | `#F27A1F` | Klavye odak halkası: 2 px, 2 px boşluklu |

### Marka turuncusu

| Token | Açık | Koyu | Kontrast |
|---|---|---|---|
| `accent` (rozet, nokta, ikon) | `#E26205` | `#E26205` | Marka rengi iki temada aynı |
| `accent-fill` (yazılı buton, aktif filtre) | `#C05000` | `#E26205` | Üstündeki yazıyla 4.8 / 5.6 |
| `accent-fill-hover` | `#A84600` | `#F27A1F` | 5.9 / 7.1 |
| `on-accent` (turuncu üstü yazı) | `#FFFFFF` | `#0A0A0B` | – |
| `accent-text` (turuncu yazı, bağlantı) | `#B04900` | `#F27A1F` | Açıkta en düşük 4.5, koyuda en düşük 4.8 |

## 4. Verdiğiniz palette yapılan iki düzeltme

Sekiz rengin yedisi aynen kullanılıyor.

1. **Muted `#85858F` → `#888892`.** Hover yüzeyinde 4.34:1 kalıyordu, AA sınırı 4.5. Gözle ayırt edilmeyecek kadar küçük bir fark, sonuç 4.52.
2. **Border `#29292E` form alanlarında kullanılmıyor.** Yüzeylerle kontrastı 1.1–1.4; ayraç olarak ideal, ama bir giriş alanının sınırı için AA 3:1 istiyor. Bu yüzden `control` eklendi.

## 5. Derinlik ve ışık

| Öğe | Açık | Koyu |
|---|---|---|
| Kart | Yumuşak gölge | Gölge yok; 1 px `line` ve üst kenarda %4 beyaz iç çizgi |
| Açılır katman (sohbet, çerez, tema menüsü) | Yumuşak gölge | `line` ve tek koyu gölge |
| Buton hover parıltısı | Var | Yok; dolgu bir ton açılır |
| WhatsApp / sohbet parıltısı | Var | Yaklaşık yarıya iner |
| Yıldız çizimi | Siyah %7 | Beyaz %6 |
| Hizmet illüstrasyonunun zemini (`--art`) | Açık şeftali geçişi | Sağ üstten gelen sönük turuncu ışık, `#2A1C12` → `#18181B` |
| Header | Beyaz %85, blur | Zemin %82, blur, altta `line` |

## 6. Logolar

Mevcut logoların hepsi koyu renkli olduğu için koyu zeminde kayboluyor (14 dosya test edildi). `invert` filtresi yok; koyu tema için ayrı dosya üretilir, açık tema dosyalarına dokunulmaz.

| Logo | Koyu tema sürümü |
|---|---|
| FNGN Digital | Lacivert harfler `#F5F5F7`; turuncu N ve alt çizgi aynı |
| Ofis Ekibi, Kira Asistan | Tek renk açık sürüm |
| 10 müşteri logosu | Tek renk açık sürüm; %70 opaklık, hover'da %100 |
| **Sapanca Kurtköy** | Özel sürüm. Düz beyaza çevrilince kurt yüzü negatife dönüyor; armanın içi açık renkle doldurulur, çizgiler koyu kalır |

Ertemel Investment logosu düşük çözünürlüklü; iki temada da diğerlerinden soluk kalır. SVG veya PDF gelirse düzelir.

## 7. Temayla değişmeyenler

- Portföy görselleri, hero görselleri, video: filtre ve karartma yok. Siyah zeminli kapaklar sayfaya karışmasın diye koyu temada 1 px çerçeve alır. Proje sayfasındaki kapağın yan boşlukları koyu temada tam siyahtır, böylece siyah görselle arasında dikiş görünmez.
- WhatsApp yeşili `#25D366` (koyu ikonla 10:1).
- Sosyal paylaşım görseli ve favicon.
- Proje görseli eksik olduğunda çıkan illüstrasyondaki "kağıt" beyazı.

## 8. Tema seçici

- Header'da TR/EN'in yanında 40×40 px, ince çerçeveli **tek yuvarlak buton**; seçili modu gösterir (lucide `Sun`, `Moon`, `Monitor`). İkon değişirken kısa bir dönme ve ölçek geçişi yapar.
- Tıklanınca üç seçenekli küçük menü açılır: Açık / Koyu / Sistem (Light / Dark / System). Seçili olan işaretlidir.
- **Neden üç parçalı sabit düğme değil?** 390 px'te logo, TR/EN ve menü butonunun yanına sığmıyor. Tek buton her genişlikte aynı yerde durur ve dairesel geçişe net bir başlangıç noktası verir.
- Klavye: Enter/Space açar, oklar gezdirir, Esc kapatır ve odak butona döner. Ekran okuyucu seçili modu TR ve EN okur.

## 9. Geçiş animasyonu

Yeni tema, butonun merkezinden ekranın en uzak köşesine kadar büyüyen daireyle açılır. Süre 580 ms, eğri `cubic-bezier(0.4, 0, 0.2, 1)`. Sitenin diğer animasyonlarındaki eğri bilinçli olarak kullanılmadı: çok hızlı başladığı için daire görülmeden ekran dolardı.

**Teknik uyarı.** Daire, `globals.css` içindeki `theme-reveal` CSS animasyonudur; merkez ve yarıçap `--reveal-x`, `--reveal-y`, `--reveal-r` değişkenleriyle verilir. `element.animate()` ile yapılmamalı: geçiş yarıda kesildiğinde (hızlı art arda tıklama, pencere boyutu değişimi) Chrome 158 sekmeyi çökertiyor.

Sayfa içeriği hareket etmez; tarayıcı eski ve yeni görünümün anlık görüntülerini kullanır, bu yüzden layout shift oluşmaz. Desteklemeyen tarayıcıda ve "hareketi azalt" açıkken tema anında değişir.
