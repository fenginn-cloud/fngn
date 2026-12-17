# EKSADO – Bölüm 9 · Kalite Raporu

## Kaynak
- `input/source.mp4`: 720×1280, 30 fps, 3006 kare, 100,2 sn.
- Kesmeler (sn): 1.20, 5.87, 6.73, 13.87, 17.80, 20.07, 25.87, 29.10, 33.93, 40.80, 45.10, 51.13, 53.80, 56.70, 63.67, 70.13, 70.70, 77.07, 77.87–78.43 (kaynaktaki ışık geçişi), 84.80, 88.93, 93.93, 97.73, 99.73.

## Görüntü
- Görüntü değiştirilmedi; Lanczos ile 1080×1920'ye ölçeklendi, 30 fps, kare sayısı ve süre aynı. Lip-sync modeli **kullanılmadı**.
- **Sahne geçişleri (kullanıcı isteği):** `scripts/scene_transitions.py` ile yalnızca mekân değişimlerine, kesme anı kaydırılmadan kısa geçiş eklendi. Diğer kareler birebir aynı (kayıpsız ara kaynak `input/source_tr.mp4`):
  - 17,80 sn: rakip ofis → kanıtlar, **karartma** (0,35 + 0,35 sn).
  - 70,13 sn: Eksado → Shadow tarafı, **karartma** (0,3 + 0,4 sn).
  - 78,43 sn'de kaynakta zaten ışık geçişi var; dokunulmadı.
- Başta görünen telefon ekranında numara yok (yalnızca saatler); bulanıklaştırma gerekmedi.
- Çıktılar: H.264 CRF 17, AAC 320 kbps 48 kHz.

## Diyaloglar
- Kullanıcı senaryo göndermedi; metinler orijinal videodaki konuşmanın Scribe dökümünden alındı, ekleme yapılmadı. Tek düzeltme bariz dil bilgisi: L02 "sunulmam" → "sunulması". Konuşmacılar görüntüden (ağız hareketi, isim etiketi, kesmeler) belirlendi.
- Sesler önceki bölümlerdeki yüzlerle aynı tutuldu: kara ev başlı trençkotlu = Gizemli (Agit), karavan başlı siyah-altın paltolu = Shadow (Sefik). Bu bölümde patron gibi konuşan kara ev başlı karakter; EP06'da ise patron replikleri karavan başlıdaydı. Sesler yüze göre seçildi.

| Replik | Karakter | Ses | Take | Metin | Ağız (sn) | En büyük fark |
|---|---|---|---|---|---|---|
| L01 | Gizemli (kara ev başlı, trençkotlu) | Agit | 3 | Havana ortadan kayboldu. Bütün dosyalar onların elinde. Bu iş nasıl bu noktaya geldi? | 1.80–6.26 | 0 ms |
| L02 | Shadow (karavan başlı, siyah-altın paltolu) | Sefik | 1 | Üretimdeki sorunlar devam ediyor. Bazı bağlantılar ve yalıtım detayları standartlarımızı karşılamıyor. Bu şekilde müşterilere sunulması doğru değil. | 6.92–14.04 | 20 ms |
| L03 | Gizemli (kara ev başlı, trençkotlu) | Agit | 2 | Şimdi bunları konuşmanın zamanı değil. Her şeyi kaybetmek üzereyiz. | 14.22–17.74 | 20 ms |
| L04 | Oslo | Mert | 1 | Dosya aktarım kayıtları, mesajlar ve ödeme belgeleri birbiriyle örtüşüyor. Bütün kanıtlar hazır. | 20.22–25.90 | 0 ms |
| L05 | Roma | Alp | 3 | Finansal hareketleri de dosyaya ekledim. | 26.42–29.00 | 0 ms |
| L06 | Abu Dabi | Atakan | 2 | Üretim karşılaştırmaları da tamamlandı. İki ürün arasındaki kalite farkı açıkça görülüyor. | 29.30–34.04 | 0 ms |
| L07 | Venedik | İrem | 2 | Bizim için mesele yalnızca çalınan bir tasarım değil, yıllardır verdiğimiz emeği ve müşterilerimizin güvenini korumak. | 34.30–40.78 | 20 ms |
| L08 | Los Angeles | Recep Sağlık | 1 | O hâlde geri adım atmıyoruz. Her şey belgeleriyle ortaya çıkacak. | 41.08–45.08 | 80 ms |
| L09 | Paris | Kardelen | 3 | Shadow'un tanıtımına rağmen müşterilerimizin ilgisi azalmadı. Aksine yeni taleplerimiz artıyor. | 45.40–51.18 | 20 ms |
| L10 | Abu Dabi | Atakan | 2 | Çünkü kaliteyi sadece anlatmıyoruz, üretiyoruz. | 54.02–56.62 | 0 ms |
| L11 | Paris | Kardelen | 2 | Ayrıca Venedik Hanım'ın liderliği ve kadın girişimci olarak başarısı hakkında da çok sayıda olumlu yorum geliyor. | 57.10–63.60 | 20 ms |
| L12 | Venedik | İrem | 1 | Bize güvenen herkese karşı sorumluluğumuz daha da büyük. Bu güveni asla boşa çıkarmayacağız. | 64.02–69.94 | 20 ms |
| L13 | Gizemli (kara ev başlı, trençkotlu) | Agit | 3 | Madem beni hukuki süreçle durdurmaya çalışıyorlar, ben de önce onların itibarını sarsacağım. | 70.96–76.86 | 0 ms |
| L14 | Paris | Kardelen | 3 | Venedik Hanım, Shadow yeni bir açıklama yayımladı. Tasarımın kendilerine ait olduğunu iddia ediyor. | 80.26–84.90 | 0 ms |
| L15 | Oslo | Mert | 2 | Bu belgeler doğru değil. İddialarını çürütecek kayıtlar elimizde. | 85.58–88.96 | 20 ms |
| L16 | Los Angeles | Recep Sağlık | 1 | Artık bu yalnızca bir tasarım meselesi değil, bizi kamuoyu önünde de hedef alıyor. | 89.48–94.04 | 20 ms |
| L17 | Venedik | İrem | 2 | O hâlde cevabımızı vereceğiz. Ama onların yöntemiyle değil, gerçeklerle. | 94.32–98.94 | 20 ms |

## Seslendirme ve telaffuz
- Tüm replikler kilitli Voice ID'lerle eleven_v4'te ayrı birer dosya olarak üretildi (3 take), her take Scribe ile dinlendi; tempo orijinal konuşma hızına göre [fast-paced]/[quickly] etiketleriyle ayarlandı. "Hanım'ın" TTS'te "Hanımın" yazıldı; altyazıda doğru yazım.
- **L01 "Havana" (cümle başı):** 3 take'ten t3 doğru okundu ("Havana ortadan kayboldu").
- **L14 "Venedik Hanım":** t1'de "Vedika", t2'de "Benedict" duyuldu; t3 iki ek Scribe denemesinde de "Venedik Hanım" (elle seçildi).
- **L09 "Shadow'un":** işlenmiş seste t1'in "-un" eki kayboluyordu; t3 işlenmiş hâliyle 2/2 "Shadow'un" duyuldu, o kullanıldı.
- **Final kontrol:** Final miksin Scribe dökümü metinle kelime kelime birebir aynı (eşleşme 1,000; ek olarak yalnızca orijinal efekt etiketleri: telefon zili).

## Senkron
- Rubber Band ile perde korunarak kelime başları orijinal ağız hareketlerine çapalandı; kapalı döngüyle düzeltme geçişi yapıldı.
- Sonuç (208 çapa): ortalama mutlak fark 2,7 ms; 205/208 çapa ≤33 ms, 207/208 ≤67 ms. Ölçülen en büyük fark 80 ms (L08 "geri"). Enerji zarfı karşılaştırmasında gerçek fark ~30 ms çıktı; bu Scribe'ın kelime sınırı sapması.

## Miks
- Orijinal AI konuşmaları MDX ile ayrıldı, tüm replik anlarında kapatıldı; 89,1–89,4 sn'deki artık nefes de çıkarıldı. Kapatılmış vokal kökü Scribe ile dinlendi; geriye konuşma kalmadı.
- Orijinal müzik, ortam ve efektler (telefon zili, klavye, ışık geçişi) korundu. Müzik konuşma altında −18 dB (orijinal denge −16,5 dB; konuşmayı bastırmaması için biraz alçak), ducking −2 dB.
- Gerilim: rakip ofis krizi +1 dB, Shadow tarafının hamlesi +2 dB, Venedik'in final cümlesi +2 dB.
- **Master:** −14,0 LUFS, −1,5 dBTP, 48 kHz stereo.

## Altyazı ve kapanış
- **Stil:** Önceki bölümlerle aynı. Montserrat SemiBold 70, beyaz, #FFC94A vurgu, kelime kelime animasyon, Reels güvenli alanı. L01 ve L13 dram stilinde. Zamanlama final diyaloğun Scribe kelime zamanlarından.
- **İsim etiketleri:** L07, L12, L17 1–2. parça (560), L08 (760/600), L16 (960/800/800; Los Angeles'ın etiketi kamerayla yükseldiği için cümle 3 parçaya bölündü) satır bazında kaydırıldı. Her replikte 3 karede yüz ve etiketlerin kapanmadığı kontrol edildi.
- **Kapanış kartı:** 99,00 sn'de "DEVAM EDECEK…", 99,20 sn'de sarı "EKSADO TV", pop animasyonlu. Son altyazı kartla üst üste binmemesi için 99,0 sn'de kapanıyor. Yalnızca FINAL sürümde var.
