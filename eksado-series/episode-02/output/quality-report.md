# EKSADO – Bölüm 2 "Şüphe" · Kalite Raporu

## Kaynak
1080×1920, 30 fps, 1356 kare, 45,2 sn, AAC stereo. Görüntü, sahne sırası ve geçişler değiştirilmedi.

## Metin kararları (kullanıcı onaylı)
- Senaryodaki replikler kullanıldı.
- Ağzın boşta oynadığı 3 yere videodaki replikler eklendi: L09 "Bu artık senin problemin.", L13 "Gizlice telefonla konuşuyordu.", L15 "Kim olduğunu söylersem bana inanmazsın." Bölüm cevap verilmeden bitiyor.
- L02: Kullanıcı düzeltmesiyle "Nasıl yani?".
- L14 "Kimi gördün?", videodaki "Kimdi?" ağız hareketine yerleştirildi.
- TTS'te "Los Angeles" → "Los Ancelıs" yazıldı; bu yalnızca telaffuz içindir, altyazıda doğru yazım var.

## Seslendirme
- **Model:** `eleven_v4`. Kullanıcı `multilingual_v2` ile karşılaştırıp seçti; dizinin kalıcı modeli.
- **Take'ler:** Duygu etiketli, replik başına 3 take.
- **Telaffuz kontrolü:** Her take Scribe ile dinlendi, hatalı okunan take'ler elendi. Seçilen 15 take'in hepsi hatasız. (L06'daki tek fark "Ancelıs/Angeles" yazımıdır.)
- **Hizalama:** Kelime düzeyinde, perde korumalı. Esnetme 0,75–1,35 ile sınırlı; bölüm 1'deki aşırı sıkıştırma ve bulanıklık giderildi.
- **Ölçüm:** Scribe ölçümü ve düzeltme turu (2 geçiş) yapıldı.
- **Telefon efekti yok:** Sahne 2'de iki karakter de kendi mekânında kamerada görünüyor.

| Replik | Karakter | Metin | Ses | En büyük kayma |
|---|---|---|---|---|
| L01 | Los Angeles | O çizimlere dışarıdan kimse ulaşamazdı. | Recep Sağlık | 80 ms |
| L02 | Abu Dabi | Nasıl yani? | Atakan | 20 ms |
| L03 | Los Angeles | Bunu yapan, aramızdan biri. | Recep Sağlık | 20 ms |
| L04 | Venedik | O zaman kimseye güvenemeyiz. | İrem | 0 ms |
| L05 | Shadow | Bir şeylerden şüpheleniyorlar mı? | Sefik | 40 ms |
| L06 | Gizemli | Evet. Los Angeles da işin içine girdi. | Agit Taşdemir | 60 ms |
| L07 | Shadow | O zaman acele etmeliyiz. | Sefik | 20 ms |
| L08 | Gizemli | Peki, şimdi ne yapacağız? | Agit Taşdemir | 80 ms |
| L09 | Shadow | Bu artık senin problemin. | Sefik | 60 ms |
| L10 | Pembe Köşk | Oslo, sana bir şey söylemem gerekiyor. | Fili | 40 ms |
| L11 | Oslo | Ne oldu? | Mert | 20 ms |
| L12 | Pembe Köşk | Dün gece fabrikada birini gördüm. | Fili | 0 ms |
| L13 | Pembe Köşk | Gizlice telefonla konuşuyordu. | Fili | 0 ms |
| L14 | Oslo | Kimi gördün? | Mert | 0 ms |
| L15 | Pembe Köşk | Kim olduğunu söylersem bana inanmazsın. | Fili | 20 ms |

**Senkron (76 çapa):**
- Ortalama -2.9 ms, ortalama mutlak fark 11.8 ms.
- 66/76 çapa ≤1 kare, 74/76 çapa ≤2 kare.
- En büyük fark 80 ms. Bunlar v4'ün uzun okuduğu ve esnetme sınırına takılan replikler (L01 sonu, L08).

## Ses
- Orijinal müzik, ortam sesleri, ayak sesleri ve şimşek korundu. Orijinal yapay zekâ konuşması MDX ile ayrıştırılıp çıkarıldı; arka plan, orijinal dengesinde kullanıldı.
- Master: −13,5 LUFS, −1,5 dBTP, 48 kHz.

## Altyazı
- Montserrat SemiBold, beyaz yazı, sıcak sarı vurgu.
- Zamanlama final sesin Scribe kelime zamanlarından alındı.
- Yüzleri ve isim levhalarını kapatmıyor (kontrol edildi).

## Açık noktalar
1. **Abu Dabi'nin sesi:** Orijinal Atakan sesi yalnızca eski ElevenLabs hesabında var. Bu bölümde geçici olarak "Atakan – Deep, Rich, Sophisticated" kullanıldı. Orijinal ses yeni hesaba taşınınca L02 yeniden üretilecek.
2. **Hesap değişikliği:** Yeni ElevenLabs hesabı Creator planında; kütüphane sesleri ve ticari kullanım açık.
