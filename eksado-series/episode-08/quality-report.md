# EKSADO – Bölüm 8 · Kalite Raporu

## Kaynak
- `input/source.mp4`: 720×1280, **60 fps**, 5254 kare, 87,567 sn.
- Kesmeler (sn): 5.82, 7.23, 11.73, 16.73, 20.05, 21.47, 27.78, 30.87, 36.73, 39.20–39.83 (titreme), 46.93, 52.05, 55.18, 55.88, 63.25, 67.08, 71.20, 79.03, 82.03, 83.20, 84.50.

## Görüntü
- Görüntü değiştirilmedi; önceki bölümlerle aynı biçimde Lanczos ile 1080×1920'ye ölçeklendi. **Kaynak 60 fps olduğu için çıkış da 60 fps** (kare sayısı 5254, süre aynı); `render_episode.py` artık episode.json'daki fps'i kullanıyor.
- Yalnızca altyazı ve kapanış kartı eklendi. Sahne sırası ve süre aynı. Lip-sync modeli **kullanılmadı**.
- Çıktılar: H.264 CRF 17, AAC 320 kbps 48 kHz.

## Diyaloglar
- Kullanıcı senaryo göndermedi; metinler orijinal videodaki konuşmanın Scribe dökümünden alındı, ekleme/çıkarma yapılmadı. Konuşmacılar görüntüden (ağız hareketi, isim etiketi, kesmeler) belirlendi. "Havana Hanım gitmiş, telefonu da kapalı." repliğini telefonu elinde tutan Paris söylüyor (ağız hareketi), "Bizi yarı yolda bıraktı."yı Venedik.

| Replik | Karakter | Ses | Take | Metin | Ağız (sn) | En büyük fark |
|---|---|---|---|---|---|---|
| L01 | Paris | Kardelen | 1 | Son müşteri yorumlarına baktım. Herkes özellikle işçilikten, yalıtımdan ve kullanılan malzemelerin kalitesinden bahsediyor. | 0.42–6.38 | 20 ms |
| L02 | Paris | Kardelen | 1 | Bir müşteri şöyle yazmış: “Aylar geçmesine rağmen ilk günkü konforunu koruyor. İyi ki tercih etmişiz.” | 6.86–11.90 | 0 ms |
| L03 | Abu Dabi | Atakan | 3 | Çünkü biz yalnızca güzel görünen yapılar üretmiyoruz. Her ayrıntının arkasında emek ve kalite var. | 12.20–16.78 | 0 ms |
| L04 | Los Angeles | Recep Sağlık | 2 | İşte bizi taklit edemeyecekleri nokta tam olarak burası. | 17.10–20.00 | 0 ms |
| L05 | Paris | Kardelen | 1 | Venedik Hanım hakkında da çok güzel yorumlar var. Başarılı bir kadın girişimci olarak sektörde ortaya koyduğu vizyon takdir ediliyor. | 20.86–27.74 | 20 ms |
| L06 | Oslo | Mert | 1 | Sadece ürünlerimiz değil, yönetim anlayışımız da konuşuluyor. | 28.10–30.94 | 20 ms |
| L07 | Los Angeles | Recep Sağlık | 3 | Bir şirketin gücü onu yönetenlerin vizyonuyla büyür. Venedik bu başarının en önemli parçalarından biri. | 31.16–36.98 | 0 ms |
| L08 | Venedik | İrem | 3 | Bu başarı hepimizin emeği. | 37.46–39.20 | 20 ms |
| L09 | Oslo | Mert | 2 | Los Angeles Bey, dosyaların dışarı aktarıldığı hesabı ve kullanılan cihazı tespit ettim. İşlem Havana Hanım'ın bilgisayarından yapılmış. | 40.26–46.96 | 20 ms |
| L10 | Roma | Alp | 2 | Rakip firmayla bağlantılı ödeme kayıtları da aynı tarihlerle örtüşüyor. | 48.72–52.10 | 0 ms |
| L11 | Oslo | Mert | 3 | Tasarımları rakip firmaya gönderen kişi… Havana. | 52.62–55.60 | 0 ms |
| L12 | Los Angeles | Recep Sağlık | 1 | Demek ki aradığımız kişi en başından beri ekibimizin içindeymiş. | 58.16–62.80 | 40 ms |
| L13 | Paris | Kardelen | 2 | Havana Hanım gitmiş, telefonu da kapalı. | 64.96–67.02 | 21 ms |
| L14 | Venedik | İrem | 1 | Bizi yarı yolda bıraktı. | 69.52–70.78 | 0 ms |
| L15 | Los Angeles | Recep Sağlık | 2 | Artık elimizde yeterli kanıt var. Hiçbir kaydı kaybetmeyin. Bu konuyu hukuki sürece taşıyoruz. | 72.72–78.74 | 20 ms |

## Seslendirme ve telaffuz
- Tüm replikler kilitli Voice ID'lerle eleven_v4'te ayrı birer dosya olarak üretildi (3 take), her take Scribe ile dinlendi; tempo orijinal konuşma hızına göre [fast-paced]/[quickly] etiketleriyle ayarlandı.
- TTS'te tırnak işaretleri ve "…" okunmadı, "Hanım'ın" → "Hanımın" yazıldı; altyazıda doğru yazım ve noktalama var.
- **"Havana" (L13, Paris):** Tek başına dinletildiğinde Scribe "Havva/Havvan" yazıyor (orijinal seste de aynı). Bağlam testinde (L11+L12 ardından) tüm take'ler 2/2 "Havana Hanım" duyuldu; final miksin dökümünde de doğru.
- **Final kontrol:** Final miksin Scribe dökümü metinle kelime kelime birebir aynı.

## Senkron
- Rubber Band ile perde korunarak kelime başları orijinal ağız hareketlerine çapalandı; kapalı döngüyle bir düzeltme geçişi yapıldı.
- Sonuç (173 çapa): en büyük fark 60 ms, ortalama mutlak fark 4.1 ms; 168/173 çapa ≤33 ms, 173/173 ≤67 ms.

## Miks
- Orijinal AI konuşmaları MDX ile ayrıldı, tüm replik anlarında kapatıldı; Venedik'in orijinal iç çekişi (67,0–69,45 sn) da çıkarıldı. Sesler üst üste binmiyor.
- Orijinal müzik, ortam ve efektler (bildirim sesi dahil) korundu. Müzik konuşma altında −21 dB (orijinal denge −20 dB), ducking −2 dB.
- Gerilim: "Havana." açıklaması sonrası +3 dB, Havana'nın gidişi sahnesi +2 dB, hukuki süreç ve Gizemli finali +2 dB.
- **Master:** −14,0 LUFS, −1,5 dBTP, 48 kHz stereo.

## Altyazı ve kapanış
- **Stil:** Önceki bölümlerle aynı. Montserrat SemiBold 70, beyaz, #FFC94A vurgu, kelime kelime animasyon, Reels güvenli alanı; L11 ve L14 dram stili; uzun cümleler bölündü. Zamanlama final diyaloğun Scribe kelime zamanlarından.
- **İsim etiketleri:** L07 (380), L10 2. parça (380), L12 2. parça (640), L15 (720, LA'nın çenesiyle etiketi arası) satır bazında kaydırıldı. Her replikte 3 karede yüz ve etiketlerin kapanmadığı kontrol edildi.
- **Kapanış kartı:** 86,30 sn'de "DEVAM EDECEK…", 86,50 sn'de sarı "EKSADO TV", pop animasyonlu; Gizemli'nin final yakın planı ve karartma üzerinde. Yalnızca FINAL sürümde var.
