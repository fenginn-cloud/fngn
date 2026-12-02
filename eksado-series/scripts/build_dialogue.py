"""STS çıktılarını karakter işleme zinciriyle işler, repliklere böler ve video zamanına yerleştirir.
Çıktı: dialogue/lines/Lxx_<karakter>.wav (her replik ayrı) + output/EKSADO_EPxx_DIALOGUE.wav
Kullanım: python3 build_dialogue.py <episode_klasörü> <voice-profiles.json>"""
import sys, json, os, subprocess
import numpy as np, soundfile as sf
EP, VP = sys.argv[1:3]; SR = 48000
tl = json.load(open(f'{EP}/timeline.json', encoding='utf-8')); prof = json.load(open(VP, encoding='utf-8'))
maps = json.load(open(f'{EP}/dialogue/sts_input/map.json'))
N = int(round(tl['duration'] * SR)); os.makedirs(f'{EP}/dialogue/lines', exist_ok=True); os.makedirs(f'{EP}/output', exist_ok=True)
def chain(p):
    f = []
    if p.get('pitch_semitones'): f.append(f"rubberband=pitch={2 ** (p['pitch_semitones'] / 12):.5f}:formant=preserved:pitchq=quality")
    f.append(f"highpass=f={p['highpass_hz']}:poles=2")
    if p.get('lowpass_hz'): f.append(f"lowpass=f={p['lowpass_hz']}")
    if p.get('lowshelf'): f.append(f"lowshelf=f={p['lowshelf'][0]}:g={p['lowshelf'][1]}")
    f.append('afftdn=nr=6:nf=-50')
    if p.get('presence_db'): f.append(f"equalizer=f=3200:t=q:w=1.2:g={p['presence_db']}")
    f.append(f"deesser=i={p['deess']}:m=0.5:f=0.5")
    f.append(f"acompressor=threshold=-22dB:ratio={p['comp_ratio']}:attack=8:release=120:makeup=2")
    return ','.join(f)
dlg = np.zeros(N); report = []
for ch, m in maps.items():
    proc = f'{EP}/dialogue/sts_output/{ch}_proc.wav'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{EP}/dialogue/sts_output/{ch}.mp3', '-af', chain(prof[ch]['post']),
                    '-ar', str(SR), '-ac', '1', '-c:a', 'pcm_f32le', proc], check=True)
    x, _ = sf.read(proc)
    for e in m:
        seg = x[int(e['in_start'] * SR):int(e['in_end'] * SR)].copy(); f = int(.015 * SR)
        seg[:f] *= np.linspace(0, 1, f); seg[-f:] *= np.linspace(1, 0, f)
        l = next(l for l in tl['lines'] if l['id'] == e['id'])
        sf.write(f"{EP}/dialogue/lines/{e['id']}_{ch}.wav", seg, SR, subtype='PCM_24')
        j = int(round(e['video_start'] * SR)); seg = seg[:N - j]; dlg[j:j + len(seg)] += seg
        report.append((e['id'], ch, e['video_start'], len(seg) / SR))
dlg *= 10 ** (-6 / 20) / (np.abs(dlg).max() + 1e-9)
sf.write(f"{EP}/output/EKSADO_EP{tl['episode']:02d}_DIALOGUE.wav", np.stack([dlg, dlg], 1), SR, subtype='PCM_24')
for r in sorted(report): print(*r)
