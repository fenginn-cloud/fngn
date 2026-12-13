# EKSADO – Bölüm 5 "Görünenin Ardındaki Gerçek" · Kalite Raporu

## Kaynak
- `input/ep05b_source.mp4`: 720×1280, 30 fps, 2258 kare, 75,267 sn.
- Kesmeler (sn): 4.27, 11.03, 15.07, 20.80, 23.93, 30.1–31.17 (titreme), 32.97, 34.83, 39.83, 42.37, 45.13, 48.0, 50.0, 52.3, 54.8, 60.2, 68.0, 71.93, 74.93 (siyah).

## Görüntü
- Görüntü değiştirilmedi; önceki bölümlerle aynı biçimde Lanczos ile 1080×1920'ye ölçeklendi.
- Yalnızca altyazı ve kapanış kartı eklendi. Sahne sırası, kare sayısı ve süre aynı.
- Lip-sync modeli **kullanılmadı**.
- Çıktılar: H.264 CRF 17, AAC 320 kbps 48 kHz.

## Diyaloglar
Metinler kullanıcının senaryosuyla birebir aynı; ekleme/çıkarma yok. Sesler kilitli Voice ID'lerle (Venedik İrem, Los Angeles Recep Sağlık, Oslo Mert, Abu Dabi Atakan, Havana Ecem).

| Replik | Karakter | Ses | Take | Metin | Ağız (sn) | En büyük fark |
|---|---|---|---|---|---|---|
| L01 | Venedik | İrem | 2 | Los Angeles Bey, tasarımlarımızı bizden önce tanıttılar. Peki bunu nasıl başardılar? | 0.40–5.22 | 20 ms |
| L02 | Los Angeles | Recep Sağlık | 3 | Bir tasarımı kopyalamak kolaydır, Venedik Hanım. Ama o tasarımın arkasındaki emeği kopyalamak o kadar kolay değildir. | 5.58–11.24 | 60 ms |
| L03 | Oslo | Mert | 2 | Bence asıl araştırmamız gereken şey, üretim detaylarına nasıl ulaştıkları. | 11.42–15.04 | 80 ms |
| L04 | Abu Dabi | Atakan | 2 | Dış görünüşümüzü taklit etmiş olabilirler. Peki kullandığımız malzemeleri ve üretim standartlarımızı da biliyorlar mı? | 15.42–20.82 | 60 ms |
| L05 | Venedik | İrem | 2 | Rakip model dışarıdan tamamen bizimle aynı görünüyor. | 21.22–23.94 | 20 ms |
| L06 | Los Angeles | Recep Sağlık | 3 | Bir Tiny House’un kalitesi yalnızca dış görünüşünden ibaret değildir. Malzeme, yalıtım ve işçilik bir bütündür. | 24.22–30.12 | 20 ms |
| L07 | Oslo | Mert | 3 | Bir dakika! Burada önemli bir farklılık var. | 31.04–33.22 | 20 ms |
| L08 | Venedik | İrem | 3 | Ne buldunuz Oslo Bey? | 33.82–34.86 | 20 ms |
| L09 | Oslo | Mert | 3 | Dış tasarımı kopyalamışlar ama üretim detaylarında aynı başarıyı gösterememişler. | 35.20–39.86 | 20 ms |
| L10 | Abu Dabi | Atakan | 3 | Yani görüntü aynı, kalite aynı değil. | 40.24–42.46 | 20 ms |
| L11 | Los Angeles | Recep Sağlık | 2 | İşte bunu kanıtlamamız gerekiyor. | 43.02–45.04 | 0 ms |
| L12 | Venedik | İrem | lead1 | Havana Hanım, üretim dosyalarımızın güvenliğini yeniden kontrol etmemiz gerekiyor. | 46.58–50.30 | 20 ms |
| L13 | Havana | Ecem | 2 | Bir sorun mu var Venedik Hanım? | 51.10–52.26 | 40 ms |
| L14 | Venedik | İrem | 1 | Üretim sırlarımızın da tehlikede olduğunu düşünüyoruz. | 52.66–55.00 | 0 ms |
| L15 | Havana | Ecem | 1 | Umarım düşündüğünüzden daha büyük bir sorunla karşı karşıya değilizdir. | 56.80–59.82 | 20 ms |
| L16 | Los Angeles | Recep Sağlık | 3 | Bir modeli taklit edebilirler. Ama yılların tecrübesini, emeğini ve kalitesini asla kopyalayamazlar. | 61.52–67.86 | 20 ms ("asla" Scribe'da 320 ms ölçüldü; enerji başlangıcı 66,58 sn, orijinal 66,64 sn: ölçüm hatası) |
| L17 | Oslo | Mert | 2 | Los Angeles Bey… Sanırım bir şey buldum. | 70.06–72.04 | 20 ms |

## Seslendirme ve telaffuz
- Tüm replikler eleven_v4 ile ayrı birer dosya olarak üretildi (3 take), her take Scribe ile dinlendi; tempo [fast-paced]/[quickly] etiketleriyle ağız süresine yaklaştırıldı.
- **"Havana" (L12):** Cümle başında hızlı tempoda İrem "Havva/Havvan" okuyordu (bağlam testinde de). Replik "Evet." giriş kelimesiyle üretildi ve giriş kelimesi sessizlik noktasından kırpıldı; metin değişmedi. Kırpılmış dosyada ve final miksin dökümünde "Havana Hanım" duyuluyor.
- **Hizalama:** Virgülden sonra isim gelen L02, L13 (`group_gap` 0,45) ve L12 (0,3) isimler kırpılmadan hizalandı.
- **Final kontrol:** Diyalog ve final miksin Scribe dökümü metinle birebir aynı ("Tiny House'un" Scribe'da küçük harfle yazılıyor).

## Senkron
- Rubber Band ile perde korunarak kelime başları orijinal ağız hareketlerine çapalandı; kapalı döngüyle bir düzeltme geçişi yapıldı.
- Sonuç (168 çapa): ortalama mutlak fark 11.1 ms; 151/168 çapa ≤1 kare, 165/168 ≤2 kare.
- Ölçülen en büyük fark (320 ms) L16 "asla" kelimesinde Scribe ölçüm hatası; dalga formunda kelime 66,58 sn'de başlıyor (orijinal 66,64). Gerçek en büyük fark L03 sonunda 80 ms.

## Miks
- Orijinal AI konuşmaları MDX ile ayrıldı ve tüm replik anlarında kapatıldı; Oslo'nun finaldeki orijinal "Hıh?" tepkisi de çıkarıldı. Sesler üst üste binmiyor.
- Orijinal müzik, ortam ve efektler (arka plan kökü) korundu. Müzik konuşma altında −19 dB (orijinal denge −16 dB), ducking −2 dB.
- **Gerilim:** Havana'nın duraksaması (55,0–56,8 sn) +3 dB; Oslo'nun keşfi (68,0 sn → son) +2 dB, son replikten sonra +3 dB.
- **Master:** −14,0 LUFS, −1,5 dBTP, 48 kHz stereo.

## Altyazı ve kapanış
- **Stil:** Önceki bölümlerle aynı. Montserrat SemiBold 70, beyaz, #FFC94A vurgu, kelime kelime animasyon, Reels güvenli alanı. L15 ve L17 dram stili. Uzun cümleler bölündü.
- **İsim etiketleri:** L05, L06 (margin_v 380), L08 (620), L14 (680), L15 (560/420), L16 (420/760/760) satır bazında kaydırıldı; yüz ve isim etiketleri kapanmıyor (her replikte 3 kare kontrol edildi).
- **Kapanış kartı:** 73,95 sn'de "DEVAM EDECEK…", 74,15 sn'de sarı "EKSADO TV", pop animasyonlu; finaldeki karartmaya kadar ekranda. Yalnızca FINAL sürümde var.
