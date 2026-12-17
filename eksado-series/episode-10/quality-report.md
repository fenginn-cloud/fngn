# EKSADO – Bölüm 10 (Sezon Finali) · Kalite Raporu

## Kaynak
- `input/source.mp4`: 720×1280, **60 fps**, 6311 kare, 105,183 sn.
- Kesmeler (sn): 4.95–6.40 (kaynaktaki kamera geçişi), 10.03, 13.98, 16.98, 25.05, 26.50, 31.92, 39.70, 41.70, 47.53, 48.70, 50.10, 50.42–50.75 (kaynaktaki kaydırma geçişi), 53.97, 57.75, 61.88, 67.17, 73.75, 80.13, 85.08, 88.83, 91.78, 99.62, 103.09.

## Görüntü
- Görüntü değiştirilmedi; Lanczos ile 1080×1920'ye ölçeklendi. **Kaynak 60 fps olduğu için çıkış da 60 fps**; kare sayısı ve süre aynı. Lip-sync modeli **kullanılmadı**.
- **Sahne geçişleri (kullanıcı isteği):** `scripts/scene_transitions.py` ile yalnızca mekân değişimlerine, içeriğe göre ve kesme anı kaydırılmadan geçiş eklendi. Diğer kareler birebir aynı (kayıpsız ara kaynak `input/source_tr.mp4`):
  - 25,05 sn: ofis → depo, **karartma** (çöküş sahnesine giriş).
  - 50,10 sn: depo → "yeni dönem" ofisi, **beyaz ışık patlaması**.
  - 80,13 sn: Los Angeles → kapı / İstanbul'un girişi, **yumuşak geçiş**.
  - 99,62 sn: Los Angeles → "Yeni bir dönem başlıyor" ekranı, **yumuşak geçiş**.
  - 103,09 sn: toplantı → final dış çekim, **yumuşak geçiş**.
  - Kaynakta zaten var olan geçişlere (4,95–6,40 ve 50,42–50,75) dokunulmadı.
- Çıktılar: H.264 CRF 17, AAC 320 kbps 48 kHz.

## Diyaloglar
- Kullanıcı senaryo göndermedi; metinler orijinal videodaki konuşmanın Scribe dökümünden alındı (değiştirilmedi, ekleme yok). Konuşmacılar görüntüden (ağız hareketi, isim etiketi, kesmeler) belirlendi.
- "Artık yeni hikâyemizi anlatma zamanı." repliği Venedik'in (85,08–88,83 sn'de ekranda, ağız hareketi). Yeni görünen **İstanbul** karakteri konuşmuyor; ona ses verilmedi.
- Depo sahnesi: kara ev başlı = Gizemli (Agit), karavan başlı = Shadow (Sefik); sesler yüzlere göre.

| Replik | Karakter | Ses | Take | Metin | Ağız (sn) | En büyük fark |
|---|---|---|---|---|---|---|
| L01 | Oslo | Mert | 3 | Los Angeles Bey, inceleme sonuçları geldi. Dosyaların izinsiz aktarılması ve tasarımların kullanılmasıyla ilgili kanıtlarımız doğrulandı. | 2.34–9.92 | 0 ms |
| L02 | Roma | Alp | 3 | Finansal kayıtlar ve işlem belgeleri de dosyaya eklendi. | 10.58–13.70 | 0 ms |
| L03 | Venedik | İrem | 1 | Peki bundan sonraki süreç? | 14.64–16.56 | 20 ms |
| L04 | Los Angeles | Recep Sağlık | 1 | Hukuki süreci başlattık. Bundan sonra karar ilgili mercilerin değerlendirmesiyle verilecek. | 17.60–23.58 | 0 ms |
| L05 | Gizemli (kara ev başlı, trençkotlu) | Agit | 3 | Her şey kontrolümüzden çıktı. Tasarım da bizim değil, üretim de istediğimiz gibi değil. | 27.00–31.86 | 20 ms |
| L06 | Shadow (karavan başlı, siyah-altın paltolu) | Sefik | 2 | Baştan beri üretim kalitesindeki sorunları söyledim. Görünüşü taklit edebilirsiniz ama emeği taklit edemezsiniz. | 32.40–39.80 | 20 ms |
| L07 | Gizemli (kara ev başlı, trençkotlu) | Agit | 1 | Hııı, yeter artık! | 40.08–41.22 | 20 ms |
| L08 | Shadow (karavan başlı, siyah-altın paltolu) | Sefik | 2 | Ben yalnızca müşterilere sunulabilecek doğru bir ürün üretmek istedim. | 42.46–47.40 | 0 ms |
| L09 | Paris | Kardelen | 1 | Yeni dönem için müşterilerden çok fazla talep geliyor. | 51.22–53.94 | 20 ms |
| L10 | Abu Dabi | Atakan | 3 | Üretim ekibi hazır. Kalitemizden ödün vermeden devam ediyoruz. | 54.36–57.74 | 0 ms |
| L11 | Roma | Alp | 2 | Yeni dönem bütçesi ve üretim planı da tamamlandı. | 58.74–61.52 | 40 ms |
| L12 | Oslo | Mert | 1 | Güvenlik sistemlerimizi de yeniledik. Artık tüm tasarım dosyaları daha sıkı korunuyor. | 62.34–67.18 | 0 ms |
| L13 | Venedik | İrem | 3 | Yaşadıklarımız bize çok şey öğretti. Bundan sonra daha güçlü, daha dikkatli ve daha kararlıyız. | 67.66–73.72 | 0 ms |
| L14 | Los Angeles | Recep Sağlık | 1 | İşte gerçek başarı budur. Zorluklardan sonra yeniden ayağa kalkabilmek. | 74.36–79.80 | 0 ms |
| L15 | Venedik | İrem | 2 | Artık yeni hikâyemizi anlatma zamanı. | 86.30–88.60 | 0 ms |
| L16 | Los Angeles | Recep Sağlık | 3 | Bu kez kimse bizim yerimize konuşamayacak. Ürettiğimiz her şeyin arkasında emeğimiz, kalitemiz ve imzamız var. | 92.30–99.62 | 20 ms |

## Seslendirme ve telaffuz
- Tüm replikler kilitli Voice ID'lerle eleven_v4'te ayrı birer dosya olarak üretildi (3 take), her take Scribe ile dinlendi; tempo orijinal konuşma hızına göre ayarlandı.
- **L07 "Hııı, yeter artık!":** öfke nidası TTS'te seslendirildi. Nida kelime olarak ölçülmediği için senkron "Yeter artık!" üzerinden ölçüldü; altyazıda yalnızca "Yeter artık!" var.
- **L16 "Ürettiğimiz":** t1 işlenmiş seste "Ürettiğiniz" gibi duyuluyordu; t3 işlenmiş hâliyle 2/2 "Ürettiğimiz" duyuldu, o kullanıldı.
- **Final kontrol:** Final miksin Scribe dökümü metinle eşleşiyor (0,997). Tek fark, "Hııı" nidasının kelime olarak yazılmaması. Ek olarak yalnızca orijinal efekt etiketleri var (ayak, kapı, müzik).

## Senkron
- Rubber Band ile perde korunarak kelime başları orijinal ağız hareketlerine çapalandı; kapalı döngüyle düzeltme geçişleri yapıldı. L07'de kısa nida için sıkıştırma sınırı 0,45'e gevşetildi.
- Sonuç (168 çapa): en büyük fark 40 ms, ortalama mutlak fark 2,0 ms; 167/168 çapa ≤33 ms (≤2 kare @60 fps), 168/168 ≤67 ms.

## Miks
- Orijinal AI konuşmaları MDX ile ayrıldı, tüm replik anlarında kapatıldı; 16,95–17,5 ve 25,8–26,75 sn'deki AI nefesleri de çıkarıldı. Kapatılmış vokal kökü Scribe ile dinlendi; geriye yalnızca ayak sesleri kaldı.
- Orijinal müzik, ortam ve efektler (ayak sesleri, kapı) korundu. Müzik konuşma altında −21 dB (orijinal denge −21 dB), ducking −2 dB.
- Gerilim: depo çöküş sahnesi +2 dB, İstanbul'un gelişi ve final +2 dB.
- **Master:** −13,9 LUFS, −1,5 dBTP, 48 kHz stereo.

## Altyazı ve kapanış
- **Stil:** Önceki bölümlerle aynı. L07 ve L16 dram stilinde.
- **İsim etiketleri:** L03 (600), L04 2–3. parça (800/600), L12 2. parça (600), L13 (600), L14 (600), L15 (680), L16 (780) satır bazında kaydırıldı. Her replikte 3 karede yüz ve etiketlerin kapanmadığı kontrol edildi.
- **Kapanış kartı:** Sezon finali olsa da standart kapanış kullanıldı: 103,90 sn'de "DEVAM EDECEK…", 104,10 sn'de sarı "EKSADO TV", final dış çekim üzerinde pop animasyonlu. Yalnızca FINAL sürümde var.

## Teslim notu
- `EKSADO_EP10_FINAL.mp4` (111 MB) ve `EKSADO_EP10_NO_SUBTITLES.mp4` (108 MB) GitHub'ın 100 MB dosya sınırını aştığı için depoya eklenmedi; FINAL doğrudan iletildi. Her ikisi de `python3 scripts/render_episode.py episode-10 assets/fonts` ile aynen yeniden üretilebilir.
