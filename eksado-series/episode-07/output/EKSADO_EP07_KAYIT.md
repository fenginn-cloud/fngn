# EKSADO – Bölüm 7 · Kalite Raporu

## Kaynak
- `input/source.mp4`: 1080×1920, 30 fps, 1848 kare, 61,60 sn.
- Kesmeler (sn): 4.90, 7.90, 13.53, 18.73, 21.66, 26.52, 31.56, 36.26, 41.32, 46.55, 51.28, 55.35, 58.08, 61.28 (siyah).

## Görüntü
- **Telefon numarası bulanıklaştırıldı (kullanıcı isteği):** Yakın plan telefon ekranı (36,25–41,27 sn) kare kare şablon takibiyle; masadaki telefon (58,58–61,25 sn, kamera yaklaşıyor, numara eğik) anahtar kareli eğik maskeyle. Mesaj metni ve ekranın geri kalanı değişmedi; diğer tüm kareler bit bit aynı (`scripts/blur_region.py`, kayıpsız ara dosya `input/source_blur.mp4`, depoya eklenmedi; `python3 scripts/blur_region.py episode-07 episode-07/input/source.mp4 episode-07/input/source_blur.mp4` ile yeniden üretilir).
- Bunun dışında görüntü değiştirilmedi; yalnızca altyazı ve kapanış kartı eklendi. Sahne sırası, kare sayısı ve süre aynı.
- Lip-sync modeli **kullanılmadı**.
- Çıktılar: H.264 CRF 17, AAC 320 kbps 48 kHz, 1080×1920, 30 fps.

## Diyaloglar

| Replik | Karakter | Ses | Take | Metin | Ağız (sn) | En büyük fark |
|---|---|---|---|---|---|---|
| L01 | Oslo | Mert | 2 | Los Angeles Bey, bir şey daha buldum. İstanbul modelinin üretim dosyalarına erişilen tarihi tespit ettim. | 1.14–5.60 | 40 ms |
| L02 | Los Angeles | Recep Sağlık | 3 | Peki kim erişmiş? | 6.08–7.16 | 0 ms |
| L03 | Oslo | Mert | 3 | Dosyalara yetkili bir kullanıcı hesabından giriş yapılmış. Üstelik bu erişim rakip firmanın tanıtımından hemen önce gerçekleşmiş. | 8.00–13.60 | 0 ms |
| L04 | Roma | Alp | 3 | Bu durumda mali kayıtlarımızı da kontrol etmemiz gerekiyor. Belki başka bilgiler de dışarı aktarılmıştır. | 14.06–18.82 | 80 ms |
| L05 | Abu Dabi | Atakan | 3 | Üretim bölümündeki dosyaları yeniden kontrol edeceğim. | 19.46–21.62 | 0 ms |
| L06 | Paris | Kardelen | 1 | Ben de müşteri tarafındaki gelişmeleri takip edeceğim. Rakip firmanın tanıtımından sonra gelen tepkileri öğrenmemiz gerekiyor. | 21.82–26.54 | 20 ms |
| L07 | Venedik | İrem | 3 | Demek ki artık yalnızca tasarımlarımız değil, bütün sistemimizi korumalıyız. | 26.80–31.42 | 20 ms |
| L08 | Gizemli Ses (telefon mesajı) | Kerem | 3 | Dosyalarla ilgili araştırma ilerliyor. Artık daha dikkatli olmalısın. | 36.70–41.24 | 40 ms (ekranda konuşan yok) |
| L09 | Venedik | İrem | lead6 | Havana Hanım, sizinle konuşmamız gerekiyor. | 48.92–51.44 | 0 ms |
| L10 | Havana | Ecem | 3 | Elbette Venedik Hanım. Bir sorun mu var? | 53.16–55.38 | 0 ms |

## Seslendirme ve telaffuz
- Tüm replikler kilitli Voice ID'lerle eleven_v4'te ayrı birer dosya olarak üretildi (3 take), her take Scribe ile dinlendi; tempo orijinal konuşma hızına göre [fast-paced]/[quickly] etiketleriyle ayarlandı.
- Kullanıcı senaryo göndermedi; metinler orijinal videodaki konuşmanın Scribe dökümünden alındı. Tek düzeltme dilbilgisi: "bütün sistemimize korunmalıyız" → "bütün sistemimizi korumalıyız".
- **Roma (yeni karakter):** Projede sesi yoktu. Yeni ses oluşturulmadı; hesapta kayıtlı, başka karaktere atanmamış Türkçe erkek sesi **Alp – Deep & Cinematic Baritone** (`HV5rAif1q1ITHdvxqyMw`) atandı ve `voice-profiles.json`'a kilitli olarak eklendi.
- **Telefon mesajı (L08):** Orijinalde mesaj seslendirilmemiş. EP05'teki uygulamayla aynı şekilde ekrandaki metin ("Dosyalarla ilgili araştırma ilerliyor. Artık daha dikkatli olmalısın.") gizemli telefon sesiyle (Kerem, hafif telefon efekti) seslendirildi ve altyazılandı; telefon yakın planına (36,7–41,2 sn) yerleştirildi.
- **"Havana" (L09):** Venedik'in sesi cümle başında "Havva/Havanna" okuyordu; "Evet." giriş kelimesiyle üretilip giriş kelimesi kırpıldı (metin değişmedi). Final miksin dökümünde 3/3 "Havana Hanım".
- **Final kontrol:** Diyalog ve final miksin Scribe dökümü metinle birebir aynı.

## Senkron
- Rubber Band ile perde korunarak kelime başları orijinal ağız hareketlerine çapalandı; kapalı döngüyle bir düzeltme geçişi yapıldı.
- Sonuç (108 çapa): en büyük fark 80 ms, ortalama mutlak fark 6.9 ms; 101/108 çapa ≤1 kare, 107/108 ≤2 kare.

## Miks
- Orijinal AI konuşmaları MDX ile ayrıldı, tüm replik anlarında kapatıldı; ayrıca orijinal nefes/tepki sesleri (0–1,0; 5,6–6,0; 41,4–43,2; 55,4–56,8; 58,4–59,5 sn) çıkarıldı. Sesler üst üste binmiyor.
- Orijinal müzik, ortam ve efektler (mesaj bildirimi, kapı tıklaması, titreşim) korundu. Müzik konuşma altında −21 dB (orijinal denge −21 dB), ducking −2 dB.
- Mesaj seslendirmesi sırasında gerilim müziği −16 dB kısıldı (mesaj anlaşılır), hemen sonra geri geliyor; final titreşim/gerilim +2 dB.
- **Master:** −14,0 LUFS, −1,5 dBTP, 48 kHz stereo.

## Altyazı ve kapanış
- **Stil:** Önceki bölümlerle aynı. Montserrat SemiBold 70, beyaz, #FFC94A vurgu, kelime kelime animasyon, Reels güvenli alanı; uzun cümleler bölündü. Zamanlama final diyaloğun Scribe kelime zamanlarından.
- **İsim etiketleri:** L01 son parça (620), L02 (600), L04 (390), L09 2. parça (560), L10 (540) satır bazında kaydırıldı.
- **Kapanış kartı:** 60,00 sn'de "DEVAM EDECEK…", 60,20 sn'de sarı "EKSADO TV", masadaki telefon çekimi ve finaldeki karartma üzerinde.
- Pop animasyonlu kapanış yalnızca FINAL sürümde var. Her replikte 3 karede yüzlerin ve isim etiketlerinin kapanmadığı kontrol edildi.
