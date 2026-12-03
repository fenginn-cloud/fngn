# EKSADO Animasyon Dizisi – Post Prodüksiyon Hattı

Her bölüm için aynı, tekrar çalıştırılabilir akış. Karakter sesleri `characters/voice-profiles.json` dosyasında sabittir ve 10 bölüm boyunca aynen kullanılır.

## Kalıcı karakter sesleri (kullanıcı onaylı — değiştirilmez)
| Karakter | Ses | voice_id |
|---|---|---|
| Venedik | İrem – Authoritarian | uvU9jrgGLWNPeNA4NgNT |
| Abu Dabi | Atakan – Deep, Warm & Confident (geçici: Atakan – Deep, Rich, Sophisticated) | e9a1KJ0kRpwPORrz92UT (geçici GYYjvYBUewPSDNmt60NS) |
| Los Angeles | Recep Sağlık – Mature, Deep and Clear | QAABwpMjK3YR9pYW5FDO |
| Pembe Köşk | Fili – Warm Turkish Female | FDs1ZX5J4e4f2c2erxtW |
| Oslo | Mert – Calm and Articulate | c5tto6xUVjDFIgUHBmVF |
| Gizemli | Agit Taşdemir | qLctY6uJSzrtjp23kPzO |
| Shadow | Sefik – Turkish Narrator | anu8LIf3pYhCJFkcpxzg |

Seslendirme tarzı, etiketler ve EP01 örnek promptları: `characters/voice-profiles.json` (`delivery_style`, `ep01_prompts`). Referans bölüm: EP01 (commit a243d90).

**TTS modeli: `eleven_v4`** (EP02 itibarıyla kalıcı, kullanıcı kararı). Abu Dabi'nin orijinal sesi (Atakan e9a1KJ0kRpwPORrz92UT) yalnızca eski ElevenLabs hesabında; yeni hesapta geçici olarak "Atakan – Deep, Rich, Sophisticated" (GYYjvYBUewPSDNmt60NS) kullanılıyor.

## Akış (bölüm klasörü: `episode-XX/`)
1. `input/source.mov` kaynak videoyu koy; `episode.json` dosyasına senaryo replikleri, duygular, altyazı öbekleri (`|` öbek, `/` satır, `*vurgu*`) yazılır.
2. `python3 scripts/analyze_video.py ...` → kesmeler, şimşek (luma sıçraması), kare analizi (`analysis/video_analysis.json`).
3. Orijinal ses → ElevenLabs Scribe (kelime zamanları) → `analysis/scribe_original_words.json`.
4. `python3 scripts/build_timeline.py episode-XX` → `timeline.json` (replik başı/sonu, kare numaraları, duraksamalar).
5. `python3 scripts/separate_mdx.py <ses> episode-XX/analysis/stems` → konuşma / arka plan ayrıştırma (yerel, ücretsiz, UVR MDX ONNX).
6. `python3 scripts/gen_tts.py episode-XX characters/voice-profiles.json [Lxx ...]` → her replik için yeni ElevenLabs **eleven_v3 TTS** (episode.json `tts_prompt`, duygu etiketli, 3 take). Her take Scribe ile dinlenir; telaffuz hatası en az ve dudak zamanlamasına en uygun take seçilir → `dialogue/tts/Lxx.mp3` + `picks.json`. API anahtarı `ELEVENLABS_API_KEY` ortam değişkeninden ya da bulut ortamının ağ sırrından alınır, koda yazılmaz.
7. `python3 scripts/align_tts.py episode-XX characters/voice-profiles.json` → perde korumalı kelime düzeyinde hizalama + karakter zinciri → `dialogue/lines/` + `output/..._DIALOGUE.wav`. Sonra `python3 scripts/measure_sync.py episode-XX --correct` ile ölçülür, 7. adım bir kez daha çalıştırılır ve `measure_sync.py episode-XX` ile son ölçüm alınır. Gereksinim: `rubberband-cli`.
8. Ortam/müzik/efekt (ElevenLabs SFX + Music) `ambience/ music/ sfx/` altına; yerleşim `mix.json`. `python3 scripts/mix_episode.py episode-XX` → kökler + `MASTER_AUDIO.wav` (-14 LUFS / -1.5 dBTP).
9. Final diyalog → Scribe → `analysis/scribe_final_dialogue_words.json`; `python3 scripts/make_subtitles.py episode-XX` → ASS + SRT.
10. `python3 scripts/render_episode.py episode-XX assets/fonts` → `FINAL.mp4` ve `NO_SUBTITLES.mp4` (Lanczos 1080x1920, CRF 17, AAC 320k).

## Önbellek / kredi
Üretilen tüm ElevenLabs çıktıları ilgili klasörlerde saklanır; dosya varsa yeniden üretilmez. API anahtarı yalnızca `ELEVENLABS_API_KEY` ortam değişkeninden okunur (`.env.example`).

## Gereksinimler
ffmpeg (libass, rubberband), Python 3: numpy, scipy, soundfile, onnxruntime, opencv-python-headless. Font: Montserrat (OFL) `assets/fonts/`.
