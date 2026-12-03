# EKSADO – Bölüm 3 "Geçmiş" · Kalite Raporu (tam bölüm, 45,2 sn)

## Kaynak (ffprobe)
- `input/ep03_source.mp4`: 1080×1920, 30 fps, 1356 kare, 45,2 sn.
- Önceki yükleme (30,1 sn) eksikti. Tam bölümde başa 15,067 sn'lik bir depo sahnesi (Oslo ve Pembe Köşk) eklenmiş; geri kalan görüntü önceki sürümle birebir aynı.
- Kesmeler (sn): 9.033, 11.9, 15.067, 20.4, 23.0, 25.667, 30.133, 39.5, 43.367, 44.767.

## Görüntü
Görüntüye yalnızca altyazı eklendi. Kamera, renk, logolar, sahne sırası ve süre değişmedi. Görüntüyü değiştiren lip-sync modeli **kullanılmadı**.

Çıktılar: 1080×1920, 30 fps, 45,2 sn, H.264 CRF 17, AAC 320 kbps 48 kHz.

## Metin
Senaryo verilmedi; videodaki orijinal konuşma Scribe ile döküldü. Konuşmacılar ağız hareketlerine göre atandı.

Scribe düzeltmeleri:
- "Vendekin" / "Venelgi'nin" → **Venedik'in**
- "izlerdim" → **izledim**

| Replik | Karakter | Ses | Metin |
|---|---|---|---|
| L01 | Oslo | Mert | Yüzünü görebildin mi? |
| L02 | Pembe Köşk | Fili | Hayır ama Venedik'in odasından çıkıyordu. |
| L03 | Oslo | Mert | Venedik'in bundan haberi var mı? |
| L04 | Pembe Köşk | Fili | *(Hıh – kısa, gergin nefes sesi; sözsüz)* |
| L05 | Havana | Ecem | Güvenlik kayıtlarını izledim. Çizimler çalınmadan önce sisteme giriş yapılmış. |
| L06 | Venedik | İrem | Kimin hesabından? |
| L07 | Havana | Ecem | Los Angeles'ın hesabından. |
| L08 | Los Angeles | Recep Sağlık | Demek yıllar önce başlayan mesele hâlâ kapanmamış. |
| L09 | Shadow (telefonda) | Sefik | Geçmişi kurcalamayı bırak. Yoksa herkes gerçeği öğrenir. |
| L10 | Los Angeles | Recep Sağlık | Beni de bulmuşlar. |

- **L09:** Tehdit eden ses Los Angeles'ın telefonundan duyuluyor; telefon efekti **yalnızca bu replikte** var. Tehdit eden kişi için Shadow'un sesi kullanıldı. Bu bir varsayımdır ve değiştirilebilir.
- **L04:** Orijinalde 0,15 sn'lik bir "hıh" sesi var. Bu ses TTS ile üretildi, take içinden tek kısa "hı" kesilip ağız anına yerleştirildi. Altyazı yok ve kelime ölçümüne katılmadı.

## Seslendirme ve telaffuz
Tüm replikler ElevenLabs **eleven_v4** ile ayrı birer dosya olarak üretildi. Her take Scribe ile dinlendi; **telaffuz hatası olan hiçbir take seçilmedi.**

v4 kuralları (`voice-profiles.json → _v4_prompting`):
- Tempo etiketleri ([fast-paced] / [quickly]) kullanıldı. Yavaşlatan etiketler ve "..." kullanılmadı. Ham take'ler ağız süresinin %85–112'si, bu yüzden esnetme çok az.
- **"Venedik'in":** Oslo'nun sesi (Mert) kesme işaretli yazımı 6 take'in 5'inde bozdu ("Venüs'ün", "Veneti'nin", "Venedy'nin"). TTS metninde kesme işaretsiz "Venedikin" yazıldı; bu yazım 3 take'in üçünde de doğru okundu. Altyazıda doğru yazım kullanıldı.
- **"Los Angeles'ın":** Düz yazıldı; v4 doğru okuyor.
- L05–L10 için bir önceki düzeltmede üretilen temiz v4 take'leri kullanıldı (aynı görüntü), yeni zamanlara yeniden hizalandı.

## Dudak senkronu
Hizalama:
- Kelime başları orijinal kelime başlarına çapalandı.
- Rubber Band ile **perde korunarak** esnetildi. Oran sınırı 0,75–1,35; yalnızca L07'de alt sınır 0,7.
- Ölçülen kaymalar kapalı döngüyle bir kez düzeltildi, son ses Scribe ile yeniden ölçüldü.

| Replik | Take | İlk kelime | Bitiş | En büyük fark |
|---|---|---|---|---|
| L01 | 2 | 0 | +40 | 40 ms |
| L02 | 3 | 0 | 0 | 0 ms |
| L03 | 1 | 0 | 0 | 20 ms |
| L05 | 1 | 0 | 0 | 20 ms |
| L06 | 2 | 0 | 0 | 0 ms |
| L07 | 1 | +20 | 0 | 20 ms |
| L08 | 1 | 0 | 0 | 20 ms |
| L09 | 3 | 0 | 0 | 20 ms |
| L10 | 3 | 0 | 0 | 0 ms |

**Sonuç (53 çapa = 44 kelime başı ve 9 replik sonu):**
- Ortalama −2,2 ms, ortalama mutlak fark 5,3 ms, en büyük fark 40 ms.
- 52/53 çapa ≤1 kare, 53/53 çapa ≤2 kare.
- Final diyalogun Scribe dökümü metinle birebir aynı; yanlış duyulan kelime yok.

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
- Kontrol: 10 karede yüzlerin, isim levhalarının (Oslo / Pembe Köşk / Havana / Venedik / Los Angeles) ve logonun kapanmadığı görüldü.

## Dikkat
- **Abu Dabi'nin orijinal sesi (Atakan e9a1…):** Bu ses henüz yeni hesaba taşınmadı. Bu bölümde Abu Dabi konuşmuyor.
