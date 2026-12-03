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

**2. sürüm (telaffuz düzeltmesi).** İlk sürümde v4 replikleri ağız süresinden %7–54 uzun okudu (yavaşlatan duygu etiketleri ve "..." yüzünden; v4'te `speed` etkisiz). Ağza oturtmak için %25–35 sıkıştırma gerekti ve bu telaffuzu bozdu. "Los Ancelıs'ın" yazımı da "Losan Çelison" gibi duyuldu.
- Yeni prompt'larda tempo etiketleri ([fast-paced] / [quickly]) kullanıldı. Yavaşlatan etiketler ve "..." kaldırıldı. Ham take'ler artık ağız süresinin %94–108'i.
- L03'te düz yazım "Los Angeles'ın" seçildi; v4 bunu doğru okuyor (3 yazım denendi).
- Yeni seslendirme `dialogue/tts_v2/` klasöründe, ilk sürüm `dialogue/tts/` klasöründe. Kurallar `voice-profiles.json → _v4_prompting` altında.

Her take Scribe ile dinlendi. Seçimde önce telaffuz hatası en az olan, sonra dudak zamanlamasına en uygun olan take tercih edildi.

Hizalama:
- Kelime başları orijinal kelime başlarına çapalandı.
- Rubber Band ile **perde korunarak** esnetildi. Oran sınırı 0,75–1,35. Yalnızca L03'te alt sınır 0,7.
- Ölçülen kaymalar kapalı döngüyle düzeltildi ve son ses Scribe ile yeniden ölçüldü.

| Replik | Take | İlk kelime | Bitiş | En büyük fark |
|---|---|---|---|---|
| L01 | 1 | 0 | 0 | 20 ms |
| L02 | 2 | 0 | 0 | 0 ms |
| L03 | 1 | +20 | +100 | 100 ms |
| L04 | 1 | 0 | 0 | 20 ms |
| L05 | 3 | 0 | 0 | 20 ms |
| L06 | 3 | +20 | 0 | 20 ms |

**Sonuç (37 çapa = 31 kelime başı ve 6 replik sonu):**
- Ortalama −1,6 ms, ortalama mutlak fark 9,2 ms.
- 36/37 çapa ≤1 kare.
- Final diyalogun Scribe dökümü metinle birebir aynı.

## Miks
- Orijinal yapay zekâ konuşması MDX ile ayrıştırılıp çıkarıldı.
- Orijinal müzik, ortam ve efektler (arka plan kökü) orijinal dengesinde korundu. Diyalog altında −27,1 dB, ducking −2 dB.
- Master: −14,0 LUFS, −1,5 dBTP, 48 kHz stereo.

## Altyazı
- Stil:
  - Montserrat SemiBold, beyaz yazı, ince kontur.
  - Sıcak sarı vurgu.
  - Reels güvenli alanı.
- Zamanlama: final sesin Scribe kelime zamanları.
- Kontrol: 6 karede yüzlerin, isim rozetlerinin (Havana / Venedik / Los Angeles) ve logonun kapanmadığı görüldü.

## Dikkat
1. **L03 sonu +100 ms (3 kare).** "hesabından" kelimesinin son hecesi orijinalden uzun. Telaffuzu bozmamak için daha fazla sıkıştırılmadı.
2. **Abu Dabi'nin orijinal sesi (Atakan e9a1…):** Bu ses henüz yeni hesaba taşınmadı. Bu bölümde Abu Dabi konuşmadığı için etkisi yok.
