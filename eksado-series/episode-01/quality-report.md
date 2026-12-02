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

## Dudak senkronu (yöntem: ElevenLabs Speech-to-Speech)
Orijinal konuşma yerel MDX modeliyle ayrıştırılıp her karakterin replikleri `eleven_multilingual_sts_v2` ile karakter sesine dönüştürüldü. Böylece orijinal hece ritmi, duraksamalar, vurgu ve ağız kapanışları korundu. Zaman esnetme gerekmedi.

Doğrulama: STS çıktıları zarf korelasyonu ile 0 ms kayma. Final diyalog Scribe ile yeniden döküldü ve 64 kelimenin tamamı orijinalle karşılaştırıldı:

| Replik | Karakter | Başlangıç farkı | Bitiş farkı | En büyük kelime farkı |
|---|---|---|---|---|
| L01 | Abu Dabi | +20 ms | +20 ms | 40 ms |
| L02 | Oslo | +20 | +40 | 20 |
| L03 | Abu Dabi | +20 | +40 | 40 |
| L04 | Gizemli | +19 | +20 | 20 |
| L05 | Shadow | +40 | +40 | 40 |
| L06 | Gizemli | +20 | +40 | 40 |
| L07 | Shadow | +20 | +20 | 20 |
| L08 | Venedik | +20 | +20 | 20 |
| L09 | Abu Dabi | 0 | +20 | 20 |
| L10 | Oslo | +20 | −40 | 20 |
| L11 | Venedik | +20 | +20 | 40 |

Ortalama +22 ms, en fazla 40 ms = **≤1,2 kare** (hedef 1–2 kare ✓). Scribe çözünürlüğü 20 ms olduğundan sabit +20 ms ölçüm sapması içindedir.

## Sesler
| Karakter | Ses (voice_id) | İşleme |
|---|---|---|
| Venedik | İrem – Authoritarian (uvU9jrgGLWNPeNA4NgNT) | EQ, de-esser, komp. |
| Abu Dabi | Atakan – Deep, Warm & Confident (e9a1KJ0kRpwPORrz92UT) | −2 yarım ton (formant korumalı), alçak raf +2 dB → daha tok |
| Oslo | Mert – Calm and Articulate (c5tto6xUVjDFIgUHBmVF) | +1 yarım ton, daha yumuşak EQ |
| Gizemli | Agit Taşdemir (qLctY6uJSzrtjp23kPzO) | −0,5 yarım ton + bant daraltma (kimlik gizleme, robotik değil) |
| Shadow | Sefik – deep baritone (anu8LIf3pYhCJFkcpxzg) | alçak raf +2,5 dB |

Ölçülen perde medyanları: Shadow ~92 Hz < Gizemli ~118 < Abu Dabi ~131 < Oslo ~146 < Venedik ~229 Hz. Beş ses ayrı tını ve perde bandında.
Model değerlendirmesi: Eleven v3 ve Multilingual v2 TTS dudak ritmini birebir tutturamaz (yalnızca süre eşleştirilebilir). STS orijinal performansı koruduğu için tercih edildi. TTS yedek ayarları `voice-profiles.json` içinde.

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
- **Master:** −14,1 LUFS, −1,5 dBTP, 48 kHz stereo ✓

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
- Zamanlama: final seslendirmenin Scribe kelime zamanları kullanıldı.
- Türkçe karakterlerin tamamı doğrulandı.

## Çözülemeyen / dikkat edilecek noktalar
1. **Telaffuz riski:** Final diyalogda Scribe üç kelimeyi farklı duydu:
   - "İstediğin" → "İstedin"
   - "tanıtımı" → "tanım"
   - "çizimlere" → "çözümleri"

   Orijinal konuşma da bu hecelerde hızlı ve belirsizdi. STS bu belirsizliği taşıyor olabilir. Bu üç kelime kulakla kontrol edilmeli. Gerekirse yalnızca ilgili replik (L04, L06, L10) yeniden dönüştürülür: STS ~95–132 kredi.
2. Kullanıcı yakın şimşek, uzak gök gürültüsü ve final vuruşu SFX üretimlerini reddetti. Bunların yerine videonun kendi efektleri kullanıldı.
3. Yüklenen kaynak 720×1280 (brief'te 512×910 yazıyor); ölçekleme buna göre yapıldı.

## ElevenLabs kredi tüketimi (bölüm toplamı ≈ 1.993)
| Kalem | Kredi |
|---|---|
| Scribe – orijinal ses | 248 |
| Scribe – final diyalog | 248 |
| STS (5 karakter) | 124 + 132 + 95 + 113 + 94 = 558 |
| SFX: 3 ortam + telefon + geçiş | 100 + 67 + 67 + 7 + 8 = 249 |
| Müzik (46 sn) | 690 |

Hesap kullanımı: 112.003 → 113.996 / 121.279.
