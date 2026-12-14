# EKSADO – Bölüm 6 · Kalite Raporu

## Kaynak
- `input/source.mp4`: 1080×1920, 30 fps, 1803 kare, 60,10 sn.
- Kesmeler (sn): 7.73, 11.87, 20.07–21.30 (titreme), 25.10, 28.93, 31.30, 34.73, 38.50, 40.10–40.83 (sahne geçişi), 46.03, 48.00, 51.83, 55.83, 57.80, 59.40.

## Görüntü
- Görüntü değiştirilmedi; kaynak zaten 1080×1920. Yalnızca altyazı ve kapanış kartı eklendi. Sahne sırası, kare sayısı ve süre aynı.
- Lip-sync modeli **kullanılmadı**.
- Çıktılar: H.264 CRF 17, AAC 320 kbps 48 kHz, 1080×1920, 30 fps.

## Diyaloglar

| Replik | Karakter | Ses | Take | Metin | Ağız (sn) | En büyük fark |
|---|---|---|---|---|---|---|
| L01 | Oslo | Mert | 2 | Los Angeles Bey, karşılaştırmayı tamamladım. Rakip firmanın tanıttığı model, İstanbul'un tasarımının birebir kopyası. | 0.70–7.72 | 0 ms |
| L02 | Venedik | İrem | 2 | Yani bizim modelimizi alıp kendi ürünleriymiş gibi tanıttılar. | 8.32–11.88 | 20 ms |
| L03 | Paris | Kardelen | 1 | Bu durum müşterilerimizin gözünde de bizi zor durumda bırakabilir. İnsanlar hangisinin orijinal olduğunu sorgulamaya başlayacak. | 12.36–19.96 | 20 ms |
| L04 | Venedik | İrem | 1 | Dış görünüşü kopyalamışlar ama kullandıkları malzemeler aynı değil. Yalıtım ve bağlantı noktaları üretim standartlarımızın gerisinde. | 20.66–25.20 | 40 ms |
| L05 | Los Angeles | Recep Sağlık | 3 | Maliyet kayıtlarını da inceledim. Aynı kaliteyi sunmaları mümkün görünmüyor. Bazı malzemelerde ciddi farklılıklar var. | 25.30–29.60 | 20 ms |
| L06 | Oslo | Mert | 2 | Peki müşteriler bu farkı nasıl anlayacak? | 29.84–31.36 | 0 ms |
| L07 | Paris | Kardelen | 3 | Gerçek kalite yalnızca fotoğraflarda belli olmaz. Üretimde, kullanımda ve zamanla kendini gösterir. | 31.54–35.24 | 20 ms |
| L08 | Abu Dabi | Atakan | 1 | Üstelik üretim detaylarımızın bazılarını da ele geçirmişler. Bu bilgiler sıradan bir tanıtım dosyasında bulunmuyor. | 36.06–40.14 | 20 ms |
| L09 | Shadow (rakip firma patronu) | Sefik | 1 | Sonunda İstanbul modelini de geride bıraktık. Artık piyasada bizim ürünümüz konuşulacak. | 41.24–46.14 | 20 ms |
| L10 | Gizemli (trençkotlu) | Agit | 2 | Ama üretimde bazı eksikliklerimiz var. Malzemeler ve işçilik orijinaliyle aynı değil. | 46.54–52.00 | 20 ms |
| L11 | Shadow (rakip firma patronu) | Sefik | 1 | Kimse bunları fark etmez. Önemli olan önce piyasaya çıkmak. | 52.38–55.92 | 0 ms |
| L12 | Gizemli (trençkotlu) | Agit | 1 | Peki ya kalite? | 56.36–57.64 | 0 ms |
| L13 | Shadow (rakip firma patronu) | Sefik | 2 | Sen sadece işini yap! | 58.22–59.38 | 0 ms |

## Seslendirme ve telaffuz
- Tüm replikler kilitli Voice ID'lerle eleven_v4'te ayrı birer dosya olarak üretildi (3 take), her take Scribe ile dinlendi; tempo orijinal konuşma hızına göre [fast-paced]/[quickly] etiketleriyle ayarlandı.
- Kullanıcı senaryo göndermedi; metinler orijinal videodaki konuşmanın Scribe dökümünden alındı, ekleme/çıkarma yapılmadı. Konuşmacılar görüntüden (ağız hareketi, isim etiketi, kesmeler) belirlendi.
- Depo sahnesindeki iki karakter EP01–03'teki gibi: kara ev başlı trençkotlu = **Gizemli** (Agit, kimlik gizleyen işleme), rakip firma patronu = **Shadow** (Sefik).
- **Hızlı replikler (L04–L08):** Orijinal AI sesi bu replikleri ≈10 hece/sn hızında konuşuyor; eleven_v4 en hızlı etiketlerle bile ağız süresinin 1,4–1,6 katı uzunlukta okuyor (v4 `speed` ayarını uygulamıyor). Dudak senkronu için bu 5 replikte perde korumalı sıkıştırma sınırı 0,60'a açıldı. Final miksin Scribe dökümünde tüm kelimeler doğru duyuluyor.
- L13 sonundaki "!" TTS'te nokta ile okundu; altyazıda ünlem korunuyor.
- **Final kontrol:** Diyalog ve final miksin Scribe dökümü metinle birebir aynı.

## Senkron
- Rubber Band ile perde korunarak kelime başları orijinal ağız hareketlerine çapalandı; kapalı döngüyle bir düzeltme geçişi yapıldı.
- Sonuç (148 çapa): en büyük fark 60 ms, ortalama mutlak fark 5 ms; 145/148 çapa ≤1 kare, 148/148 ≤2 kare.

## Miks
- Orijinal AI konuşmaları MDX ile ayrıldı, tüm replik anlarında kapatıldı; ayrıca orijinal nefes sesleri (55,9–56,4 ve 59,4–60,1 sn) çıkarıldı. Sesler üst üste binmiyor.
- Orijinal müzik, ortam ve geçiş efektleri korundu. Müzik konuşma altında −21 dB (orijinal denge −21 dB), ducking −2 dB.
- Gerilim: depo sahnesi (40,1 sn→) +2 dB, final +3 dB.
- **Master:** −14,0 LUFS, −1,5 dBTP, 48 kHz stereo.

## Altyazı ve kapanış
- **Stil:** Önceki bölümlerle aynı. Montserrat SemiBold 70, beyaz, #FFC94A vurgu, kelime kelime animasyon, Reels güvenli alanı; uzun cümleler bölündü. Zamanlama final diyaloğun Scribe kelime zamanlarından.
- **İsim etiketi:** L02'nin 2. parçası 520 margin_v ile yukarı alındı.
- **Kapanış kartı:** 59,42 sn'de "DEVAM EDECEK…", 59,60 sn'de sarı "EKSADO TV" (son replik 59,38'de bitiyor; video 60,10'da bitiyor).
- Pop animasyonlu kapanış yalnızca FINAL sürümde var. Her replikte 3 karede yüzlerin ve isim etiketlerinin kapanmadığı kontrol edildi.
