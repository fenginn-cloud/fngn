# EKSADO – Bölüm 4 "Geçmişin Gölgesi" · Kalite Raporu

## Kaynak
- `input/ep04gg_source.mp4`, güncel video (4.bölüm_film_1_1.mp4): 1080×1920, 30 fps, 1612 kare, 53,733 sn.
- Önceki yükleme (1280×720 anamorfik) iptal edildi. Ona ait hiçbir dosya ve zamanlama kullanılmadı; analiz, seslendirme ve senkron bu videodan baştan yapıldı.
- Kesmeler (sn): 2.3, 15.07, 17.73, 18.83, 21.83, 26.13, 28.87, 34.5, 37.53, 39.5, 41.7, 45.83, 52.07.

## Görüntü
- Görüntüye yalnızca altyazı ve kapanış kartı eklendi.
- Çözünürlük, sahne sırası, kare sayısı ve süre değişmedi.
- Lip-sync modeli **kullanılmadı**.
- Çıktılar: 1080×1920, 30 fps, 53,733 sn, H.264 CRF 17, AAC 320 kbps 48 kHz.

## Diyaloglar
Metinler kullanıcının verdiği senaryoyla birebir aynı. Hiçbir replik eklenmedi, çıkarılmadı. Gerçek zamanlamalar orijinal konuşmanın Scribe kelime zamanlarından alındı.

| Replik | Karakter | Ses | Take | Metin | Ağız (sn) | En büyük fark |
|---|---|---|---|---|---|---|
| L01 | Gizemli Ses (telefonda) | Kerem | 1 | Geçmişin peşini bırakacağını mı sandın, Los Angeles? | 2.66–4.92 | 40 ms |
| L02 | Los Angeles | Recep Sağlık | 1 | Bunca yıl sonra ne istiyorsun? | 5.36–6.82 | 20 ms |
| L03 | Gizemli Ses (telefonda) | Kerem | 2 | Bazı şeylerin geçmişte kalması herkes için daha iyi olur. | 7.28–10.48 | 40 ms |
| L04 | Los Angeles | Recep Sağlık | 1 | Bu sefer işler eskisi gibi olmayacak. | 11.16–13.20 | 20 ms |
| L05 | Paris | Kardelen | 2 | Los Angeles hakkında ne kadar şey biliyoruz? | 15.52–17.72 | 20 ms |
| L06 | Venedik | İrem | 1 | Neden sordun? | 17.96–18.60 | 0 ms |
| L07 | Paris | Kardelen | 2 | Belki de yanlış yerde cevap arıyoruz. | 19.50–21.48 | 20 ms |
| L08 | Los Angeles | Recep Sağlık | 3 | Demek yeniden başladık… | 32.64–34.00 | 40 ms |
| L09 | Venedik | İrem | 2 | Seninle konuşmamız gerekiyor. | 37.98–39.52 | 0 ms |
| L10 | Los Angeles | Recep Sağlık | 3 | Seni dinliyorum. | 40.76–41.64 | 40 ms |
| L11 | Venedik | İrem | 1 | Çizimlerin çalınması hakkında bize söylemediğin bir şey var mı? | 42.44–45.66 | 20 ms |
| L12 | Los Angeles | Recep Sağlık | 2 | Venedik… Bu, Eksado'da ilk kez yaşanmıyor. | 48.42–52.32 | 20 ms |

- **Sahne 2 (L05, L07):** Senaryoda "Havana" yazıyor, ancak güncel videoda da ekranda konuşan karakter PARIS isim etiketli karakter (EP04'te tanıtılan Paris). Dudak ve görüntü uyumu için Paris'in kilitli sesi (Kardelen) kullanıldı. Havana sesi (Ecem) istenirse yalnızca bu iki replik değişir.
- **Gizemli Ses:** EP04'teki telefondaki gizemli ses (Kerem). Hafif telefon efekti (`phone_light`) yalnızca bu seste var.
- **TTS yazımı:** "…" yerine nokta kullanıldı (v4 kuralı). "Eksado'da" TTS'e "Eksadoda" olarak verildi. Altyazıda doğru yazım kullanıldı.

## Seslendirme ve senkron
- **Seslendirme:**
  - Her replik ElevenLabs eleven_v4 ile ayrı bir dosya olarak üretildi (3 take).
  - Her take Scribe ile dinlendi; 36 take'in hepsi doğru okundu.
  - "Exado" Scribe'ın Eksado yazımıdır; orijinal seste de aynı şekilde döküldü.
- **Hizalama:**
  - Rubber Band ile perde korunarak, kelime başları orijinal ağız hareketlerine çapalandı.
  - Kapalı döngüyle bir düzeltme geçişi yapıldı.
  - L10 kısa replik olduğu için oran sınırı 1,5'e çıkarıldı.
- **Sonuç (77 çapa):**
  - En büyük fark 40 ms, ortalama mutlak fark 12.2 ms.
  - 68/77 çapa ≤1 kare, 77/77 çapa ≤2 kare.

## Miks
- **Orijinal konuşma:** MDX ile ayrıştırılıp tamamen çıkarıldı.
- **Final miks kontrolü:** Scribe dökümünde yalnızca yeni replikler ve [telefon çalar] duyuluyor. Orijinal sese ait kelime (Geçmişimin / Sizi / Benden) yok, sesler üst üste binmiyor.
- **Arka plan:** Orijinal müzik, ortam ve efektler korundu. Telefon zili ve finaldeki iç çekme de konuşmasız anlardan geri alındı.
- **Gerilim müziği:** Konuşma altında −29 dB, ducking −2 dB. Orijinal dengeye yakın; konuşmayı bastırmıyor.
- **Master:** −14,0 LUFS, −1,5 dBTP, 48 kHz stereo.

## Altyazı ve kapanış
- **Stil:** Önceki bölümlerle aynı. Montserrat SemiBold 70 px, beyaz, sıcak sarı (#FFC94A) vurgu, kelime kelime belirme animasyonu, Reels güvenli alanı.
- **Zamanlama:** Final diyaloğun Scribe kelime zamanları.
- **Yerleşim:** L12'nin ilk öbeği ("Venedik…") geniş planda Los Angeles isim levhasını kapattığı için levhanın üstüne alındı (margin_v 630).
- **Kapanış kartı:**
  - 52,62 sn'de "DEVAM EDECEK…", 52,86 sn'de "EKSADO TV" (sarı).
  - Fragmandaki pop animasyonu kullanıldı. Kart Venedik'in yüzünün altında, eşarp bölgesinde.
  - Video süresi değişmedi.
- **Kontrol:** 16 karede yüzlerin, isim levhalarının ve logonun kapanmadığı görüldü.

## Not
- Önceki bölümlerin videolarında hazır bir "DEVAM EDECEK…" kartı yoktu. Bu kart, dizinin altyazı ve EKSADO TV fragman tasarım diliyle oluşturuldu.
- Kart yalnızca FINAL sürümde var. NO_SUBTITLES sürümü temiz.
