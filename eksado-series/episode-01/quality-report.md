# EKSADO – Bölüm 1 "Gizli Anlaşma" · Kalite Raporu

## Kaynak doğrulama (ffprobe)
| | Brief | Gerçek dosya |
|---|---|---|
| Çözünürlük | 512×910 | **720×1280** (yüklenen dosya happyscribe ile yeniden sıkıştırılmış .mov) |
| FPS / kare | 30 / 1354 | 30 / 1354 ✓ |
| Süre | 45,133 sn | 45,133 sn video (kapsayıcı 45,139) ✓ |
| Ses | AAC 44,1 kHz stereo | AAC stereo ✓ |

## Görüntü
- Görüntüye yalnızca Lanczos ölçekleme (720×1280 → 1080×1920) ve altyazı uygulandı. Karakterler, yüzler, logolar, kamera, renk, sahne sırası değişmedi. Üretken upscale / lip-sync modeli **kullanılmadı**.
- Çıktılar: 1080×1920, 30 fps, 1354 kare, 45,133 sn, H.264 High CRF 17, yuv420p, AAC 320 kbps 48 kHz, faststart.

## Analiz
- Kesmeler (sn): 3.233, 7.033, 12.200, 15.067, 17.767, 19.933, 24.333, 30.083, 33.800, 37.267, 40.900, 44.800 (son: siyaha kesme).
- Şimşek: 28.633 sn (luma sıçraması, tepe 28.7). Orijinal videonun gök gürültüsü buna kilitli kullanıldı.
- Orijinal konuşma Scribe ile döküldü. Senaryodan farklar → **gerçek konuşma esas alındı**: "bunun **üzerine**" (senaryo: üzerinde), "**erişebiliyor**" (senaryo: erişebiliyordu), "**tanıtımı**" (senaryo: tanıtım). Detay: `timeline.json`.

## Seslendirme ve dudak senkronu (yöntem: yeni ElevenLabs TTS + kelime düzeyinde hizalama)
Tüm replikler **yeniden seslendirildi**. Orijinal yapay zekâ sesleri dönüştürülmedi; her replik ElevenLabs **eleven_v3 TTS** ile karakterin kendi sesinde, duygu etiketiyle **ayrı bir dosya** olarak üretildi. Her replik için 2 take üretildi; orijinal ağız hareketi süresine en yakın olan seçildi. L07 iki take'te de çok yavaştı (orijinalden 1,9 kat uzun), bu yüzden daha hızlı tempoyla yeniden üretildi.

Hizalama (`scripts/align_tts.py`):
1. Orijinal konuşmanın kelime zamanları (Scribe) hedef alındı.
2. TTS'in kelime zamanları kaynak alındı.
3. Replik, orijinaldeki duraklamalardan öbeklere bölündü. Her kelime başlangıcı orijinal kelime başlangıcına çapalandı.
4. Rubber Band ile **perde korunarak** esnetildi. Doğallık için kelime başına oran 0,55–1,9 ile sınırlandı.
5. Final ses Scribe ile ölçüldü. Ölçülen kaymalar çapalara geri beslendi (kapalı döngü, 2. geçiş) ve tekrar ölçüldü.

Görüntüye dokunan lip-sync modeli **kullanılmadı**.

| Replik | Karakter | Ses | Take | İlk kelime | Bitiş | En büyük kelime farkı | (1. geçiş) |
|---|---|---|---|---|---|---|---|
| L01 | Abu Dabi | Atakan | 2 | +0 | +0 | 20 ms (0.6 kare) | 100 ms |
| L02 | Oslo | Mert | 2 | +0 | -20 | 20 ms (0.6 kare) | 120 ms |
| L03 | Abu Dabi | Atakan | 1 | +0 | +0 | 40 ms (1.2 kare) | 120 ms |
| L04 | Gizemli | Agit | 1 | +0 | +0 | 0 ms (0.0 kare) | 80 ms |
| L05 | Shadow | Sefik | 1 | +0 | +0 | 60 ms (1.8 kare) | 180 ms |
| L06 | Gizemli | Agit | 1 | +0 | -40 | 40 ms (1.2 kare) | 180 ms |
| L07 | Shadow | Sefik | 3 | +0 | +0 | 100 ms (3.0 kare) | 220 ms |
| L08 | Venedik | İrem | 2 | +0 | +0 | 0 ms (0.0 kare) | 60 ms |
| L09 | Abu Dabi | Atakan | 1 | -20 | +0 | 20 ms (0.6 kare) | 120 ms |
| L10 | Oslo | Mert | 2 | +0 | +0 | 20 ms (0.6 kare) | 100 ms |
| L11 | Venedik | İrem | 1 | -20 | +0 | 20 ms (0.6 kare) | 140 ms |

**Sonuç (2. geçiş, 75 çapa = 64 kelime başı + 11 replik sonu):**
- Ortalama +6.1 ms, ortalama mutlak fark 11.5 ms.
- 67/75 çapa ≤1 kare, 74/75 çapa ≤2 kare.
- En büyük fark 100 ms. Bu fark yalnızca L07'deki "hiçbir" kelimesinde (3 kare). Bu kelimede TTS hecesi orijinalden 2,5 kat uzundu ve doğallık sınırı nedeniyle tam sıkıştırılmadı.
- Ölçüm çözünürlüğü (Scribe) 20 ms.

Ham TTS dosyaları ve kelime zamanları `dialogue/tts/` klasöründe. Hizalanmış replikler `dialogue/lines/Lxx_<karakter>.wav` dosyalarında.

## Sesler (yeni TTS, eleven_v3)
| Karakter | Ses (voice_id) | Duygu etiketleri | İşleme |
|---|---|---|---|
| Venedik | İrem – Authoritarian (uvU9jrgGLWNPeNA4NgNT) | [serious, stern] / [controlled anger] | EQ, presence +1,5, de-esser, komp. |
| Abu Dabi | Atakan – Deep, Warm & Confident (e9a1KJ0kRpwPORrz92UT) | [proudly] [relaxed] / [confident, smiling] / [shocked, angry] | alçak raf +2 dB |
| Oslo | Mert – Calm and Articulate (c5tto6xUVjDFIgUHBmVF) | [worried, thoughtful] / [worried, confused] | yumuşak EQ |
| Gizemli | Agit Taşdemir (qLctY6uJSzrtjp23kPzO) | [whispers, nervous] / [whispers, hurried] | −0,5 yarım ton + bant daraltma (kimlik gizleme, robotik değil) |
| Shadow | Sefik – Turkish Narrator (anu8LIf3pYhCJFkcpxzg) | [cold, slow] / [menacing, quietly] [fast] | alçak raf +2,5 dB |

Beş ses beş ayrı konuşmacı. Ses kimlikleri, ayarlar ve işleme zinciri `voice-profiles.json` dosyasında. Sonraki 9 bölümde aynen kullanılacak.

## Orijinal seslerin temizliği
Final miksajda orijinal konuşma kanalı **hiç kullanılmadı**. Orijinal arka plandan yalnızca konuşmasız anlardan 3 efekt dilimi alındı:
- S1 gök gürültüsü (13.62–15.05)
- şimşek gök gürültüsü (28.56–30.5)
- final vuruşu (44.66–45.13)

Bu anlarda ayrıştırılmış konuşma seviyesi −50 dB ve altında.

## Ses tasarımı ve miks
- **Ortam (ElevenLabs SFX v3):**
  - S1: fabrikada yağmur, uzak makine, rüzgâr.
  - S2: cama vuran yoğun yağmur.
  - S3: ofis oda sesi ve çok düşük fabrika.
  - Sahne geçişlerinde çapraz geçiş var.
- **Telefon:** Sahne 2'de iki karakter de kendi mekânında, kamerada konuşuyor. Kural gereği iki sese de telefon filtresi uygulanmadı. Yalnızca 15.2 sn'de hafif bir telefon bağlantı efekti var.
- **Müzik:** Özgün, ElevenLabs Music v2.5 enstrümantal, telifsiz. Gerilim 41 sn'ye kadar yükseliyor, son replik neredeyse sessizlikte, ardından vuruş geliyor.
- **Ducking:** müzik −6 dB, ortam −5 dB.
- **İşleme:** EQ, de-esser, kompresör, hafif gürültü azaltma, limiter, fade.
- **Master:** −13,9 LUFS, −1,5 dBTP, 48 kHz stereo ✓

## Altyazı
- Font ve stil:
  - Montserrat SemiBold, 70 px (dramatik replik 82 px).
  - Beyaz yazı, ince koyu kontur, yumuşak gölge.
  - Sıcak sarı vurgu (#FFC94A).
- Animasyon:
  - Hızlı fade-in ve %96→100 ölçek.
  - Kelimeler söylendiği anda belirginleşir.
  - "aramızda bir hain var." yavaşça %104'e büyür.
- Yerleşim:
  - Alt kenar 1500 px'de (Reels güvenli alanı).
  - Venedik geniş planında masa plakası ve isim rozeti kapanmasın diye yukarıda.
- Zamanlama: yeni TTS seslendirmesinin Scribe kelime zamanları kullanıldı.
- Türkçe karakterlerin tamamı doğrulandı.

## Çözülemeyen / dikkat edilecek noktalar
1. **L07 "hiçbir": +100 ms (3 kare).** TTS bu kelimeyi orijinalden çok daha uzun söylüyor. Tam sıkıştırma sesi yapay yapacağı için sınırda bırakıldı. Diğer 74 çapanın tamamı 2 kare içinde.
2. **Scribe'ın farklı duyduğu kelimeler (final diyalog):**
   - "tanıtımı" → "tanıtım" (L06).
   - "modelimiz!" → "modelimiz." (yalnızca noktalama).

   Altyazıda senaryodaki doğru metin kullanıldı. L06 kulakla kontrol edilmeli; gerekirse yalnızca bu replik yeniden üretilir (~70 kredi).
3. Kullanıcı yakın şimşek, uzak gök gürültüsü ve final vuruşu SFX üretimlerini reddetti. Bunların yerine videonun kendi efektleri kullanıldı.
4. Yüklenen kaynak 720×1280 (brief'te 512×910 yazıyor); ölçekleme buna göre yapıldı.

## ElevenLabs kredi tüketimi (bölüm toplamı ≈ 3.957)
| Kalem | Kredi |
|---|---|
| Scribe – orijinal ses | 248 |
| **TTS eleven_v3 – 11 replik × 2 take** | **≈ 1.302** |
| **TTS – L07 yeniden üretim (2 take)** | **166** |
| **Scribe – final diyalog senkron ölçümü (2 geçiş)** | **496** |
| SFX: 3 ortam + telefon + geçiş | 249 |
| Müzik (46 sn) | 690 |
| İlk deneme (STS dönüştürme, kullanıcı isteğiyle iptal) + ölçümü | 558 + 248 |

Hesap kullanımı: 112.003 → 115.960 / 121.279 (kalan ≈ 5.319).
