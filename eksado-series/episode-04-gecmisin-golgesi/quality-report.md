# EKSADO – Bölüm 4 "Geçmişin Gölgesi" · Kalite Raporu

## Kaynak
- `input/ep04gg_source.mp4`: doğru montaj (1211_1.mp4). 1080×1920, 30 fps, 1574 kare, 52,467 sn.
- Daha önce gönderilen hatalı montajlı iki video bırakıldı. Zamanlamalar, ağız analizi, senkron ve altyazı bu videodan baştan çıkarıldı.
- Sahne 1 ve sahne 3–5'teki aynı ses ve metinli repliklerde, daha önce üretilip Scribe ile kontrol edilmiş eleven_v4 take'leri yeniden kullanıldı. Take seçimi yeni ağız zamanlarına göre yeniden yapıldı.
- Havana replikleri (L05, L07) yeni üretildi.
- Kesmeler (sn): 2.3, 15.07, 17.6, 19.77, 22.73, 24.87, 27.6, 33.23, 36.27, 38.23, 40.5, 44.57, 50.8.

## Görüntü
- Görüntüye yalnızca altyazı ve kapanış kartı eklendi.
- Çözünürlük, sahne sırası, kare sayısı ve süre değişmedi.
- Lip-sync modeli **kullanılmadı**.
- Çıktılar: 1080×1920, 30 fps, 52,467 sn, H.264 CRF 17, AAC 320 kbps 48 kHz.

## Diyaloglar
Metinler kullanıcının senaryosuyla birebir aynı.

| Replik | Karakter | Ses | Take | Metin | Ağız (sn) | En büyük fark |
|---|---|---|---|---|---|---|
| L01 | Gizemli Ses (telefonda) | Kerem | 1 | Geçmişin peşini bırakacağını mı sandın, Los Angeles? | 2.66–4.92 | 40 ms |
| L02 | Los Angeles | Recep Sağlık | 1 | Bunca yıl sonra ne istiyorsun? | 5.36–6.82 | 20 ms |
| L03 | Gizemli Ses (telefonda) | Kerem | 2 | Bazı şeylerin geçmişte kalması herkes için daha iyi olur. | 7.28–10.48 | 40 ms |
| L04 | Los Angeles | Recep Sağlık | 1 | Bu sefer işler eskisi gibi olmayacak. | 11.16–13.20 | 20 ms |
| L05 | Havana | Ecem | 1 | Los Angeles hakkında ne kadar şey biliyoruz? | 15.48–17.68 | 20 ms |
| L06 | Venedik | İrem | 2 | Neden sordun? | 18.52–19.22 | 0 ms |
| L07 | Havana | Ecem | 2 | Belki de yanlış yerde cevap arıyoruz. | 21.04–22.84 | 20 ms |
| L08 | Los Angeles | Recep Sağlık | 3 | Demek yeniden başladık… | 31.38–32.74 | 40 ms |
| L09 | Venedik | İrem | 2 | Seninle konuşmamız gerekiyor. | 36.72–38.24 | 20 ms |
| L10 | Los Angeles | Recep Sağlık | 3 | Seni dinliyorum. | 39.50–40.36 | 40 ms |
| L11 | Venedik | İrem | 1 | Çizimlerin çalınması hakkında bize söylemediğin bir şey var mı? | 41.16–44.38 | 60 ms |
| L12 | Los Angeles | Recep Sağlık | 2 | Venedik… Bu, Eksado'da ilk kez yaşanmıyor. | 47.14–51.04 | 20 ms |

- **Gizemli Ses:** EP04'teki telefondaki gizemli ses (Kerem). Hafif telefon efekti (`phone_light`) yalnızca bu seste var.
- **TTS yazımı:** "…" yerine nokta kullanıldı (v4 kuralı). "Eksado'da" TTS'e "Eksadoda" olarak verildi. Altyazıda doğru yazım var.
- **Telaffuz:** Scribe kontrolünde hata yok. "Exado", Scribe'ın Eksado yazımıdır.

## Senkron
- Rubber Band ile perde korunarak, kelime başları orijinal ağız hareketlerine çapalandı.
- Kapalı döngüyle bir düzeltme geçişi yapıldı.
- Sonuç (77 çapa):
  - En büyük fark 60 ms, ortalama mutlak fark 14.0 ms.
  - 62/77 çapa ≤1 kare, 77/77 çapa ≤2 kare.

## Miks
- **Orijinal konuşma:** MDX ile çıkarıldı. Final miks Scribe dökümünde yalnızca yeni replikler ve [telefon çalar] var; orijinal sese ait kelime yok.
- **Arka plan:** Orijinal müzik, ortam ve efektler korundu. Telefon zili konuşmasız anlardan geri alındı.
- **Gerilim müziği:** Konuşma altında −29 dB, ducking −2 dB.
- **Master:** −14,0 LUFS, −1,4 dBTP, 48 kHz stereo.

## Altyazı ve kapanış
- **Stil:** Önceki bölümlerle aynı. Montserrat SemiBold 70, beyaz, #FFC94A vurgu, kelime kelime animasyon.
- **Zamanlama:** Final diyaloğun Scribe kelime zamanları.
- **Yerleşim:** L12'nin ilk öbeği ("Venedik…") geniş planda Los Angeles isim levhasının üstüne alındı.
- **Kapanış kartı:**
  - 51,34 sn'de "DEVAM EDECEK…", 51,58 sn'de sarı "EKSADO TV".
  - Pop animasyonlu. Kart Venedik'in yüzünün altında, eşarp bölgesinde.
  - Yalnızca FINAL sürümde var.
- **Kontrol:** 16 karede yüzlerin, isim levhalarının ve logonun kapanmadığı görüldü.
