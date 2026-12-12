# EKSADO – Bölüm 5 "Gerçeğin İzinde" · Kalite Raporu

## Kaynak
- `input/ep05_source.mp4`: 480×854, 30 fps, 1750 kare, 58,333 sn.
- Kesmeler (sn): 13.47, 16.13, 19.73, 22.13, 26.93, 32.57, 35.23, 37.8, 40.37, 42.87, 45.33, 48.4, 49.37, 52.17, 55.33, 57.57.

## Görüntü
- Görüntü değiştirilmedi. Önceki bölümlerle aynı biçimde Lanczos ile 1080×1920'ye ölçeklendi.
- Yalnızca altyazı ve kapanış kartı eklendi. Sahne sırası, kare sayısı ve süre aynı.
- Lip-sync modeli **kullanılmadı**.
- Çıktılar: H.264 CRF 17, AAC 320 kbps 48 kHz.

## Diyaloglar
Metinler kullanıcının senaryosuyla birebir aynı. Hanım ve Bey hitapları eksiksiz.

| Replik | Karakter | Ses | Take | Metin | Ağız (sn) | En büyük fark |
|---|---|---|---|---|---|---|
| L01 | Venedik | İrem | 3 | Ne demek istiyorsunuz, Los Angeles Bey? | 0.32–2.16 | 20 ms |
| L02 | Los Angeles | Recep Sağlık | 2 | Yıllar önce benim de çizimlerim çalındı, Venedik Hanım. Üstelik suç benim üzerime kaldı. | 2.80–7.90 | 40 ms |
| L03 | Venedik | İrem | 2 | Peki neden bugüne kadar sustunuz? | 8.48–9.98 | 20 ms |
| L04 | Los Angeles | Recep Sağlık | 1 | Çünkü elimde yeterli kanıt yoktu. | 11.62–13.28 | 20 ms |
| L05 | Venedik | İrem | 2 | Çizimleri alan başka biri… Los Angeles Bey suçsuz. | 23.32–26.84 | 20 ms |
| L06 | Venedik | İrem | 3 | Los Angeles Bey, kayıtları inceledim. Çizimlerin çalınmasıyla hiçbir ilginizin olmadığı kesinleşti. | 27.82–32.52 | 20 ms |
| L07 | Los Angeles | Recep Sağlık | 3 | Sonunda gerçek ortaya çıktı, Venedik Hanım. | 33.22–35.12 | 60 ms |
| L08 | Venedik | İrem | 2 | Sizden şüphelendiğim için özür dilerim. | 35.88–37.66 | 20 ms |
| L09 | Los Angeles | Recep Sağlık | 2 | Şimdi asıl suçluyu bulmamız gerekiyor. | 38.52–40.32 | 20 ms |
| L10 | Venedik | İrem | 1 | Los Angeles Bey'in suçsuz olduğu kesinleşti. | 40.64–42.74 | 20 ms |
| L11 | Havana | Ecem | b3 | Peki, diğer kullanıcı hesabının sahibini bulabildiniz mi? | 43.02–45.26 | 60 ms |
| L12 | Venedik | İrem | e1 | Havana Hanım, size başka bir hesaptan bahsetmemiştim. | 46.40–48.62 | 20 ms |

- **Sahne 2:** Güvenlik kamerası ve erişim kaydı görüntüleri sırasında (13,3–23,2 sn) seslendirme yok.
- **Sahne 4:** Havana'nın şaşkınlık tepkisinde konuşma yok.
- **Sahne 5:**
  - Orijinal videoda mesajı okuyan yapay zekâ sesi (52,4–57,1 sn) tamamen çıkarıldı.
  - Seslendirme ve konuşma altyazısı yok.
  - Zil/bildirim sesi ve gerilim atmosferi korundu.
- **TTS yazımı:** "…" yerine nokta kullanıldı. "Bey'in" TTS'e "Beyin" olarak verildi. Altyazıda doğru yazım ve noktalama var.

## Seslendirme ve telaffuz
- **Model ve kontrol:** Tüm replikler eleven_v4 ile ayrı birer dosya olarak üretildi. Her take Scribe ile dinlendi.
- **Tempo:** İlk take'ler ağız süresinin %125–150'si kadar uzundu. v4 kuralına göre [fast-paced] / [quickly] etiketleriyle yeniden üretildi.
- **"Havana" (L12):**
  - Venedik'in sesi hızlı tempoda "Havana"yı belirsiz okuyor. Tek başına dinletildiğinde Scribe orijinal videodaki "Havana Hanım"ı da "Havva/Hava" diye yazıyor.
  - Seçilen take, bağlam içinde (L10+L11 ardından) 2/2 "Havana Hanım" duyuldu. Final miksin Scribe dökümünde de "Havana Hanım" duyuluyor.
- **Hizalama düzeltmesi:** L02, L07 ve L12'de virgül duraksamasında öbek bölünmesi "Venedik"in V'sini ve "Havana"nın son hecesini kırpıyordu. `align_tts.py`'ye replik bazında `group_gap` ayarı eklendi; bu repliklerde isimler bölünmeden hizalanıyor.
- **Final kontrol:** Diyalog ve miksin Scribe dökümü metinle birebir aynı.

## Senkron
- Rubber Band ile perde korunarak, kelime başları orijinal ağız hareketlerine çapalandı.
- Kapalı döngüyle bir düzeltme geçişi yapıldı.
- Sonuç (96 çapa):
  - En büyük fark 60 ms, ortalama mutlak fark 11.0 ms.
  - 89/96 çapa ≤1 kare, 96/96 çapa ≤2 kare.

## Miks
- **Orijinal konuşma:** MDX ile çıkarıldı.
- **Arka plan:** Orijinal müzik, ortam, zil ve efektler korundu.
- **Gerilim müziği:** Konuşma altında −24 dB (orijinal denge −24,5 dB), ducking −2 dB.
- **Master:** −14,0 LUFS, −1,5 dBTP, 48 kHz stereo.

## Altyazı ve kapanış
- **Stil:** Önceki bölümlerle aynı. Montserrat SemiBold 70, beyaz, #FFC94A vurgu, kelime kelime animasyon. L12 dram stili.
- **Zamanlama:** Final diyaloğun Scribe kelime zamanları.
- **Kapanış kartı:**
  - 56,40 sn'de "DEVAM EDECEK…", 56,64 sn'de sarı "EKSADO TV".
  - Pop animasyonlu. Yalnızca FINAL sürümde var.
- **Kontrol:** 20 karede yüzlerin ve isim levhalarının kapanmadığı görüldü.
