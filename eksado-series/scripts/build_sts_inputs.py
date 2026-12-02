"""Ayrıştırılmış orijinal konuşmadan (vocals.wav) karakter başına STS giriş dosyası üretir.
Her karakterin replikleri arka arkaya, aralarında 0,4 sn sessizlikle dizilir; harita (map) dosyası
STS çıktısını geri replik dosyalarına bölmek için saklanır. Zamanlar timeline.json'dan okunur.
Kullanım: python3 build_sts_inputs.py <episode_klasörü>"""
import sys, json, os
import numpy as np, soundfile as sf
EP = sys.argv[1]; SR = 48000; PAD = .12; GAP = .4
tl = json.load(open(f'{EP}/timeline.json', encoding='utf-8'))
voc, sr = sf.read(f'{EP}/analysis/stems/vocals.wav'); assert sr == SR
voc = voc.mean(1)
out = f'{EP}/dialogue/sts_input'; os.makedirs(out, exist_ok=True)
maps = {}
for ch in sorted({l['character'] for l in tl['lines']}):
    parts, m, pos = [], [], 0
    for l in [l for l in tl['lines'] if l['character'] == ch]:
        a, b = l['orig_start'] - PAD, l['orig_end'] + PAD
        seg = voc[int(a * SR):int(b * SR)].copy(); f = int(.01 * SR)
        seg[:f] *= np.linspace(0, 1, f); seg[-f:] *= np.linspace(1, 0, f)
        parts += [seg, np.zeros(int(GAP * SR))]
        m.append({'id': l['id'], 'in_start': round(pos / SR, 4), 'in_end': round((pos + len(seg)) / SR, 4), 'video_start': round(a, 4)})
        pos += len(seg) + int(GAP * SR)
    x = np.concatenate(parts); x = x / (np.abs(x).max() + 1e-9) * 10 ** (-1 / 20)
    sf.write(f'{out}/{ch}.wav', x, SR, subtype='PCM_24'); maps[ch] = m
    print(ch, f'{len(x) / SR:.2f} s', len(m), 'replik')
json.dump(maps, open(f'{out}/map.json', 'w'), indent=1)
