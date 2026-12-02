"""Bölüm ses miksajı: Dialogue / Ambience / Music / SFX kökleri + Master (-14 LUFS, -1 dBTP, 48 kHz stereo).
Yerleşim episode-01/mix.json'dan okunur (sahne ortamları, efekt zamanları, orijinal arka plandan alınan dilimler).
Konuşma boyunca müzik ve ortam otomatik kısılır (ducking); konuşma bitince yumuşakça geri gelir.
Kullanım: python3 mix_episode.py <episode_klasörü>"""
import sys, json, subprocess
import numpy as np, soundfile as sf
EP = sys.argv[1]; SR = 48000
tl = json.load(open(f'{EP}/timeline.json', encoding='utf-8')); cfg = json.load(open(f'{EP}/mix.json', encoding='utf-8'))
N = int(round(tl['duration'] * SR)); E = tl['episode']
def load(p):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).astype(float)
def db(x): return 10 ** (x / 20)
def rms(x): return np.sqrt((x ** 2).mean() + 1e-12)
def fade(x, a, b):
    x = x.copy(); fa, fb = int(a * SR), int(b * SR)
    if fa: x[:fa] *= np.linspace(0, 1, fa)[:, None]
    if fb: x[-fb:] *= np.linspace(1, 0, fb)[:, None]
    return x
def loop_to(x, n, xf=1.0):  # döngüyü çapraz geçişle uzat
    out = x.copy(); f = int(xf * SR)
    while len(out) < n:
        r = np.linspace(0, 1, f)[:, None]
        out = np.concatenate([out[:-f], out[-f:] * (1 - r) + x[:f] * r, x[f:]])
    return out[:n]
def place(bus, x, t, gain_db=0.0):
    j = int(round(t * SR)); x = x[:max(0, N - j)]; bus[j:j + len(x)] += x * db(gain_db)

dlg = load(f'{EP}/output/EKSADO_EP{E:02d}_DIALOGUE.wav')[:N]
dlg = np.pad(dlg, ((0, N - len(dlg)), (0, 0)))
speech = np.zeros(N)
for l in tl['lines']: speech[int((l['orig_start'] - .1) * SR):int((l['orig_end'] + .15) * SR)] = 1
k = int(.3 * SR); duck = np.clip(np.convolve(speech, np.ones(k) / k, 'same'), 0, 1)[:, None]

# ---- Ambience: sahne başına döngü, sahne sınırlarında çapraz geçiş ----
amb = np.zeros((N, 2))
for a in cfg['ambience']:
    x = load(f"{EP}/{a['file']}"); x /= rms(x)
    s, e = a['start'], min(a['end'], tl['duration']); n = int((e - s) * SR)
    seg = fade(loop_to(x, n), a.get('fade_in', .6), a.get('fade_out', .6))
    place(amb, seg, s, a['gain_db'])
amb *= 1 - (1 - db(cfg['ambience_duck_db'])) * duck

# ---- Music ----
mus = load(f"{EP}/{cfg['music']['file']}"); mus = mus[:N]; mus = np.pad(mus, ((0, N - len(mus)), (0, 0)))
mus /= rms(mus[:int(30 * SR)]) + 1e-9
t = np.arange(N) / SR
auto = np.interp(t, *zip(*cfg['music']['automation']))[:, None]  # (zaman, dB) noktaları
mus *= db(auto) * (1 - (1 - db(cfg['music']['duck_db'])) * duck)
fo = int(cfg['music'].get('fade_out', .4) * SR); mus[-fo:] *= np.linspace(1, 0, fo)[:, None]

# ---- SFX ----
sfx = np.zeros((N, 2))
bg = load(f"{EP}/analysis/stems/background.wav")
for s in cfg['sfx']:
    if 'orig_slice' in s:  # orijinal videonun kendi efekti (konuşmasız arka plan kökünden)
        a, b = s['orig_slice']; x = bg[int(a * SR):int(b * SR)]
    else:
        x = load(f"{EP}/{s['file']}")
    if s.get('lowpass'):
        x = np.stack([np.convolve(x[:, c], np.ones(s['lowpass']) / s['lowpass'], 'same') for c in range(2)], 1)
    x = fade(x / (np.abs(x).max() + 1e-9), s.get('fade_in', .01), s.get('fade_out', .05))
    place(sfx, x, s['at'], s['gain_db'])

# ---- Seviye dengesi (konuşma anlarında RMS'e göre) ----
sp = speech > 0
ref = rms(dlg[sp])
mus *= ref * db(cfg['music']['under_dialogue_db']) / (rms(mus[sp]) + 1e-12)
amb *= ref * db(cfg['ambience_under_dialogue_db']) / (rms(amb[sp]) + 1e-12)
sfx *= ref * db(cfg['sfx_level_db'])
stems = {'DIALOGUE_STEM': dlg, 'AMBIENCE': amb, 'MUSIC': mus, 'SFX': sfx}
mix = sum(stems.values())
fi = int(.25 * SR); mix[:fi] *= np.linspace(0, 1, fi)[:, None]
fo = int(.35 * SR); mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
pre = f'{EP}/output/stems'; import os; os.makedirs(pre, exist_ok=True)
for k_, v in stems.items(): sf.write(f'{pre}/EKSADO_EP{E:02d}_{k_}.wav', v.astype(np.float32), SR, subtype='FLOAT')
sf.write(f'{pre}/premaster.wav', mix.astype(np.float32), SR, subtype='FLOAT')
# ---- Master: iki geçişli loudnorm (-14 LUFS, -1 dBTP) ----
m = subprocess.run(['ffmpeg', '-hide_banner', '-i', f'{pre}/premaster.wav', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'],
                   capture_output=True, text=True).stderr
js = json.loads(m[m.rindex('{'):m.rindex('}') + 1])
af = (f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={js['input_i']}:measured_TP={js['input_tp']}:measured_LRA={js['input_lra']}"
      f":measured_thresh={js['input_thresh']}:offset={js['target_offset']}:linear=true,alimiter=limit=0.85:attack=1:release=50:level=false,aresample=48000")
out = f'{EP}/output/EKSADO_EP{E:02d}_MASTER_AUDIO.wav'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{pre}/premaster.wav', '-af', af, '-ar', '48000', '-c:a', 'pcm_s24le', out], check=True)
os.remove(f'{pre}/premaster.wav')
r = subprocess.run(['ffmpeg', '-hide_banner', '-i', out, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
print(r[r.rindex('Summary:'):])
