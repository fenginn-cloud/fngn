# EKSADO – Bölüm 3 "Geçmiş" · Kalite Raporu

## Kaynak (ffprobe)
- `input/ep03_source.mp4`: 1080×1920, 30 fps, 904 kare, 30,1 sn.
- Kesmeler (sn): 5.333, 7.933, 10.533, 15.067, 24.433, 28.300, 29.700.

## Görüntü
Görüntüye yalnızca altyazı eklendi. Kamera, renk, logolar, sahne sırası ve süre değişmedi. Görüntüyü değiştiren lip-sync modeli **kullanılmadı**.

Çıktılar: 1080×1920, 30 fps, 30,1 sn, H.264 CRF 17, AAC 320 kbps 48 kHz.

## Metin
Bu bölüm için senaryo verilmedi. Videodaki orijinal konuşma Scribe ile döküldü ve replikler birebir bu dökümden alındı. Konuşmacılar ağız hareketlerine ve diarizasyona göre atandı.

| Replik | Karakter | Ses | Metin |
|---|---|---|---|
| L01 | Havana | Ecem | Güvenlik kayıtlarını izledim. Çizimler çalınmadan önce sisteme giriş yapılmış. |
| L02 | Venedik | İrem | Kimin hesabından? |
| L03 | Havana | Ecem | Los Angeles'ın hesabından. |
| L04 | Los Angeles | Recep Sağlık | Demek yıllar önce başlayan mesele hâlâ kapanmamış. |
| L05 | Shadow (telefonda) | Sefik | Geçmişi kurcalamayı bırak. Yoksa herkes gerçeği öğrenir. |
| L06 | Los Angeles | Recep Sağlık | Beni de bulmuşlar. |

- **L05:** Kamera Los Angeles'ta. Tehdit eden ses telefonun karşı tarafından geliyor. Bu yüzden telefon efekti **yalnızca bu replikte** var.
- **L05 sesi:** Tehdit eden kişi için Shadow'un kilitli sesi (Sefik) kullanıldı. Bu bir varsayımdır ve değiştirilebilir.
- **Yeni karakter Havana:** Ecem sesi (PVbzZmwmdI99VcmuRK7G) seçildi ve `voice-profiles.json` dosyasında kilitlendi.

## Seslendirme ve senkron
Her replik ElevenLabs **eleven_v4** ile ayrı bir dosya olarak üretildi. Replik başına 3 take üretildi.

Her take Scribe ile dinlendi. Seçimde önce telaffuz hatası en az olan, sonra dudak zamanlamasına en uygun olan take tercih edildi.

Hizalama:
- Kelime başları orijinal kelime başlarına çapalandı.
- Rubber Band ile **perde korunarak** esnetildi. Oran sınırı 0,75–1,35. L03'te bu sınır 0,6'ya kadar açıldı.
- Ölçülen kaymalar kapalı döngüyle düzeltildi ve son ses Scribe ile yeniden ölçüldü.

| Replik | Take | İlk kelime | Bitiş | En büyük fark |
|---|---|---|---|---|
| L01 | 3 | 0 | 0 | 20 ms |
| L02 | 3 | 0 | +20 | 20 ms |
| L03 | 1 | −20 | +100 | 100 ms |
| L04 | 3 | 0 | +60 | 60 ms |
| L05 | 3 | +20 | 0 | 20 ms |
| L06 | 2 | 0 | 0 | 0 ms |

**Sonuç (37 çapa = 31 kelime başı ve 6 replik sonu):**
- Ortalama +1,1 ms, ortalama mutlak fark 9,7 ms.
- 34/37 çapa ≤1 kare, 36/37 çapa ≤2 kare.
- Final diyalogun Scribe dökümü metinle birebir aynı.

## Miks
- Orijinal yapay zekâ konuşması MDX ile ayrıştırılıp çıkarıldı.
- Orijinal müzik, ortam ve efektler (arka plan kökü) orijinal dengesinde korundu. Diyalog altında −27,1 dB, ducking −2 dB.
- Master: −14,1 LUFS, −1,5 dBTP, 48 kHz stereo.

## Altyazı
- Stil:
  - Montserrat SemiBold, beyaz yazı, ince kontur.
  - Sıcak sarı vurgu.
  - Reels güvenli alanı.
- Zamanlama: final sesin Scribe kelime zamanları.
- Kontrol: 6 karede yüzlerin, isim rozetlerinin (Havana / Venedik / Los Angeles) ve logonun kapanmadığı görüldü.

## Dikkat
1. **L03 sonu +100 ms (3 kare).** eleven_v4 "Los Angeles'ın hesabından" kısmını orijinalden yaklaşık %46 daha uzun okuyor. Sıkıştırma 0,6'ya kadar açıldı. Ses yine de 10,53 sn'deki kesmeden önce bitiyor.
2. **Abu Dabi'nin orijinal sesi (Atakan e9a1…):** Bu ses henüz yeni hesaba taşınmadı. Bu bölümde Abu Dabi konuşmadığı için etkisi yok.
