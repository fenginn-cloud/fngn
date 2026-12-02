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

## Seslendirme ve dudak senkronu (v2: yeni sesler + otomatik telaffuz kontrolü)
v1 seslendirme beğenilmedi: telaffuz, ses kalitesi ve karakter yansıtma yetersizdi. Bu yüzden her şey baştan üretildi:
- **Yeni sesler:** ElevenLabs Türkçe ses kütüphanesinden, anlatıcı değil oyunculuk ve sohbet tonlu sesler seçildi (aşağıdaki tablo).
- **Yeni yönlendirme:** Her replik `eleven_v3` ile duygu etiketli olarak yeniden yazıldı (ör. `[stern, angry]`, `[whispering, nervous]`, `[quietly, sinister]`).
- **3 take:** stability 0.5 / 0.5 / 0.0 (en ifadeli).
- **Otomatik telaffuz kontrolü:** Her take Scribe ile dinlenip senaryoyla kelime kelime karşılaştırıldı. Hatalı okunan take'ler elendi. Örnekler: L04'te "çizimleri" yerine "cisimleri", L10'da "çizimlere" yerine "çizimleri", L07'de uzatılmış "Güzeeel".
- **Take seçimi:** Hatasız take'ler arasından orijinal dudak zamanlamasına en az esnetme gerektiren seçildi. **Seçilen 11 take'in hepsi 0 telaffuz hatalı.**
- **Daha doğru çapalar:** Hizalamada kaynak çapalar artık TTS'in tahmini değil, Scribe'ın akustik kelime zamanları. Orijinal de aynı yöntemle ölçüldü, sistematik kayma ortadan kalktı.
- **Doğallık sınırı:** Esnetme oranı 0,6–1,7 ile sınırlandı.
- **Daha hafif işleme:** Perde kaydırma kaldırıldı.
- **Ölçüm ve düzeltme:** Final diyalog Scribe API ile ölçüldü, kaymalar çapalara geri beslenip tekrar ölçüldü (2 geçiş).

| Replik | Karakter | Ses | Seçilen take (3 take'in hata sayısı) | İlk kelime | Bitiş | En büyük fark |
|---|---|---|---|---|---|---|
| L01 | Abu Dabi | Hasan Yasin | 2 (0/0/0) | +20 | +0 | 20 ms |
| L02 | Oslo | Yunus | 3 (0/0/0) | +0 | +0 | 20 ms |
| L03 | Abu Dabi | Hasan Yasin | 1 (0/0/0) | +20 | +0 | 20 ms |
| L04 | Gizemli | Can Seçkin | 2 (2/0/0) | +0 | +0 | 20 ms |
| L05 | Shadow | Emin | 2 (0/0/0) | +0 | +0 | 0 ms |
| L06 | Gizemli | Can Seçkin | 1 (0/0/0) | +40 | +0 | 40 ms |
| L07 | Shadow | Emin | 1 (0/1/0) | +20 | +0 | 20 ms |
| L08 | Venedik | Hurrem | 2 (0/0/0) | +0 | +0 | 20 ms |
| L09 | Abu Dabi | Hasan Yasin | 3 (0/0/0) | +0 | +0 | 0 ms |
| L10 | Oslo | Yunus | 3 (0/1/0) | +0 | +0 | 180 ms |
| L11 | Venedik | Hurrem | 3 (0/0/0) | +0 | +0 | 20 ms |

**Sonuç (75 çapa = 64 kelime başı + 11 replik sonu):**
- Ortalama -2.1 ms, ortalama mutlak fark 5.3 ms.
- **73/75 çapa ≤1 kare**, 74/75 çapa ≤2 kare.
- Tek aykırı değer L10 "sadece" (Scribe −180 ms). Sinyal incelendi: kelimeden önce 39,02–39,12 sn arası tam sessizlik var ve Scribe kelime başını sessizliğin başına koymuş. Gerçek akustik başlangıç 39,12, yani fark ≈ −60 ms (2 kare içinde).
- Final diyalogun Scribe dökümü senaryoyla **birebir aynı**. 64 kelimenin hepsi doğru duyuluyor, "tanıtımı" dahil.

Görüntüye dokunan lip-sync modeli kullanılmadı. Take'ler `dialogue/tts/takes/` klasöründe, seçimler `dialogue/tts/picks.json` dosyasında, hizalanmış replikler `dialogue/lines/` klasöründe.

## Sesler (v2)
| Karakter | Ses (voice_id) | Neden |
|---|---|---|
| Venedik (patron) | Hurrem – orta yaş aktris (TASY7VCrU29rEMoYFTGG) | Güçlü, kararlı kadın sesi; otorite ve öfke |
| Abu Dabi (yönetici) | Hasan Yasin (tILIOdKERNNbBHVEXk7I) | Doğal, sıcak sohbet tonu; gurur → şok geçişi |
| Oslo (teknik ekip) | Yunus – Charismatic (Q5n6GDIjpN0pLOlycRFT) | Genç, doğal İstanbul aksanı; endişe |
| Gizemli (hain) | Can Seçkin – Breathy (rSuyucEH95GpZEfLV0AM) | Genç, nefesli; fısıltı ve gerginlik |
| Shadow (rakip patron) | Emin – ürpertici gerilim sesi (2olWvHmrPO1obgZX9ivZ) | Soğuk, tehditkâr |

v1 sesleri (İrem, Atakan, Mert, Agit, Sefik) `voice-profiles.json` dosyasında `previous_voice` alanına kaydedildi. Ayarlar sonraki 9 bölümde aynen kullanılacak.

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
- **Master:** −14,0 LUFS, −1,4 dBTP, 48 kHz stereo ✓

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
1. L10 "sadece" için Scribe ölçümü sapmalı; sinyal incelemesine göre gerçek fark ≈ 2 kare (yukarıda).
2. Kullanıcı yakın şimşek, uzak gök gürültüsü ve final vuruşu SFX üretimlerini reddetti. Bunların yerine videonun kendi efektleri kullanıldı.
3. Yüklenen kaynak 720×1280 (brief'te 512×910 yazıyor); ölçekleme buna göre yapıldı.
4. Sesler kulakla kontrol edilmeli. Beğenilmeyen bir karakter için yalnızca o karakterin replikleri yeniden üretilebilir: `gen_tts.py ... Lxx`.

## ElevenLabs kredi tüketimi (bölüm toplamı ≈ 5.013)
| Kalem | Kredi |
|---|---|
| **v2: 11 replik × 3 take TTS + take başına Scribe + 2 final ölçümü (doğrudan API)** | **1.056** |
| v1 TTS (beğenilmedi) + 2 ölçüm | 1.964 |
| İlk deneme (STS dönüştürme, iptal) + ölçümü | 806 |
| Scribe – orijinal ses | 248 |
| SFX: 3 ortam + telefon + geçiş | 249 |
| Müzik (46 sn) | 690 |

Hesap kullanımı: 117.016 / 121.279 (kalan ≈ 4.263).
