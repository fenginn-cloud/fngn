"""Yeni ElevenLabs TTS repliklerini orijinal dudak hareketine hizalar (perde korumalı, kelime düzeyinde zaman haritası).

Her replik ayrı TTS dosyasıdır (dialogue/tts/Lxx.mp3, kelime zamanları dialogue/tts/picks.json).
1) Replik, orijinal konuşmadaki duraklamalardan (>0.15 s) öbeklere bölünür; her öbek kendi orijinal
   başlangıcına yerleştirilir, aradaki sessizlik orijinaldeki gibi korunur.
2) Öbek içinde her kelime başlangıcı orijinal kelime başlangıcına çapa olarak eşlenir ve
   Rubber Band (R2 motoru, --timemap; v3.3 R3 motoru zaman haritasında NaN veriyor) ile perde değişmeden esnetilir. Doğallık için kelime başına oran
   [MIN_R, MAX_R] aralığında sınırlanır; artan fark öbeğin geri kalanına dağıtılır.
3) Karakter işleme zinciri (voice-profiles.json -> post) uygulanır, seviye eşitlenir.
Çıktı: dialogue/lines/Lxx_<karakter>.wav, output/EKSADO_EPxx_DIALOGUE.wav, dialogue/tts/align_report.json
Kullanım: python3 align_tts.py <episode_klasörü> <voice-profiles.json>"""
import sys, json, os, subprocess, tempfile
import numpy as np, soundfile as sf
EP, VP = sys.argv[1:3]; SR = 48000
TTSDIR = sys.argv[3] if len(sys.argv) > 3 else 'tts'  # dialogue/<TTSDIR>/
MIN_R, MAX_R = 0.75, 1.35         # hedef/kaynak süre oranı sınırları (kelime başına)
GAP = 0.15                        # öbek ayırma eşiği (s)
PRE, TAIL = 0.04, 0.10            # öbek ön/arka payı (s)
tl = json.load(open(f'{EP}/timeline.json', encoding='utf-8')); prof = json.load(open(VP, encoding='utf-8'))
picks = json.load(open(f'{EP}/dialogue/{TTSDIR}/picks.json', encoding='utf-8'))['lines']
# Kapalı döngü düzeltmesi: son ses üzerinde Scribe ile ölçülen kelime kaymaları (ms) varsa çapalar ters yönde kaydırılır.
CP = f'{EP}/dialogue/{TTSDIR}/sync_correction.json'
CORR = json.load(open(CP)) if os.path.exists(CP) else {}
N = int(round(tl['duration'] * SR)); os.makedirs(f'{EP}/dialogue/lines', exist_ok=True); os.makedirs(f'{EP}/output', exist_ok=True)
TMP = tempfile.mkdtemp()

def load(p):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).astype(float)

def env_db(x, hop=240):
    n = len(x) // hop; e = np.sqrt((x[:n * hop].reshape(n, hop) ** 2).mean(1) + 1e-12)
    return 20 * np.log10(e / (e.max() + 1e-12)), hop

def refine(x, words):
    """İlk kelime başını ve son kelime sonunu enerjiden düzelt (TTS hizalaması kuyruğu fazla sayabiliyor)."""
    e, hop = env_db(x); t = np.arange(len(e)) * hop / SR
    w = [list(a) for a in words]
    s0 = w[0][1]; win = (t > s0 - .1) & (t < s0 + .12) & (e > -38)
    if win.any(): w[0][1] = float(t[win][0])
    last = w[-1]; act = np.where((t > last[1]) & (e > -36))[0]
    if len(act): last[2] = min(last[2], float(t[act[-1]] + hop / SR))
    return w

def solve(src, tgt, lo=None, hi=None):
    lo = MIN_R if lo is None else lo; hi = MAX_R if hi is None else hi
    """Çapa aralıklarının oranlarını sınırla; toplam hedef süreyi mümkün olduğunca koru."""
    ds, dt = np.diff(src), np.diff(tgt).astype(float); total = dt.sum()
    d = dt.copy()
    for _ in range(12):
        d = np.clip(d, ds * lo, ds * hi)
        free = (d > ds * lo + 1e-6) & (d < ds * hi - 1e-6); err = total - d.sum()
        if abs(err) < 1e-4 or not free.any(): break
        d[free] += err * d[free] / d[free].sum()
    return tgt[0] + np.concatenate([[0], np.cumsum(d)])

def stretch(x, src, tgt):
    """x: öbek sesi (src[0]=0). src/tgt saniye çapaları -> rubberband zaman haritası."""
    i, o, m = f'{TMP}/i.wav', f'{TMP}/o.wav', f'{TMP}/map.txt'
    sf.write(i, x, SR, subtype='FLOAT')
    with open(m, 'w') as f:
        for a, b in list(zip(src, tgt - tgt[0]))[:-1]: f.write(f'{int(round(a * SR))} {int(round(b * SR))}\n')
    dur = tgt[-1] - tgt[0]
    subprocess.run(['rubberband', '-q', '--timemap', m, '-D', f'{dur:.5f}', i, o], check=True)
    y, _ = sf.read(o); return y if y.ndim == 1 else y.mean(1)

def chain(p):
    f = []
    if p.get('pitch_semitones'): f.append(f"rubberband=pitch={2 ** (p['pitch_semitones'] / 12):.5f}:formant=preserved:pitchq=quality")
    f.append(f"highpass=f={p['highpass_hz']}:poles=2")
    if p.get('lowpass_hz'): f.append(f"lowpass=f={p['lowpass_hz']}")
    if p.get('lowshelf'): f.append(f"lowshelf=f={p['lowshelf'][0]}:g={p['lowshelf'][1]}")
    if p.get('presence_db'): f.append(f"equalizer=f=3200:t=q:w=1.2:g={p['presence_db']}")
    f.append(f"deesser=i={p['deess']}:m=0.5:f=0.5")
    f.append(f"acompressor=threshold=-22dB:ratio={p['comp_ratio']}:attack=8:release=120:makeup=2")
    return ','.join(f)

def process(x, p):
    i, o = f'{TMP}/c_in.wav', f'{TMP}/c_out.wav'
    pad = int(.3 * SR); sf.write(i, np.concatenate([x, np.zeros(pad)]), SR, subtype='FLOAT')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', i, '-af', chain(p), '-ar', str(SR), '-ac', '1', '-c:a', 'pcm_f32le', o], check=True)
    y, _ = sf.read(o); return y[:len(x)]

dlg = np.zeros(N); report = {}
for l in tl['lines']:
    k, ch = l['id'], l['character']
    if k not in picks: print(k, ch, 'ATLANDI: TTS yok'); continue
    pk = picks[k]; post = prof[ch]['post']
    x = load(f'{EP}/dialogue/{TTSDIR}/{k}.mp3'); w = refine(x, pk['words'])
    c = CORR.get(k, {}); cs = c.get('starts', [0] * len(l['orig_words'])); ce = c.get('end', 0)
    o = [dict(ow, start=ow['start'] - cs[j] / 1000) for j, ow in enumerate(l['orig_words'])]
    o[-1]['end'] -= ce / 1000
    assert len(w) == len(o), k
    # öbeklere böl
    groups, cur = [], [0]
    for j in range(1, len(w)):
        gp = l.get('group_gap', GAP)  # replik bazında: virgül duraksamasında bölmeyi engelle (kelime başı/sonu kırpılmasın)
        if o[j]['start'] - o[j - 1]['end'] > gp or w[j][1] - w[j - 1][2] > gp: groups.append(cur); cur = [j]
        else: cur.append(j)
    groups.append(cur)
    line_t0 = o[0]['start'] - PRE; out = np.zeros(int((o[-1]['end'] - line_t0 + 1.0) * SR)); mapped = []
    for g in groups:
        a, b = g[0], g[-1]
        nxt = w[b + 1][1] if b + 1 < len(w) else len(x) / SR
        s_beg, s_end = max(0, w[a][1] - PRE), min(nxt - .01, w[b][2] + TAIL)
        src = np.array([s_beg] + [w[j][1] for j in g] + [w[b][2], s_end])
        tgt = np.array([o[a]['start'] - PRE] + [o[j]['start'] for j in g] + [o[b]['end'], o[b]['end'] + (s_end - w[b][2])])
        keep = np.concatenate([[True], np.diff(src) > .005]); src, tgt = src[keep], tgt[keep]
        tgt = solve(src, tgt, l.get('min_ratio'), l.get('max_ratio'))  # replik bazında sınır (timeline.json)
        seg = x[int(s_beg * SR):int(s_end * SR)]
        y = stretch(seg, src - s_beg, tgt)
        f = int(.008 * SR); y[:f] *= np.linspace(0, 1, f); y[-f * 3:] *= np.linspace(1, 0, f * 3)
        j0 = int(round((tgt[0] - line_t0) * SR)); out[j0:j0 + len(y)] += y[:len(out) - j0]
        for j, t_ in zip(g, tgt[1:1 + len(g)]): mapped.append((l['orig_words'][j]['start'] - cs[j] / 1000, float(t_)))
        mapped.append((o[b]['end'], float(tgt[1 + len(g)])))  # düzeltilmiş hedefe göre plan
    out = out[:int((max(t for _, t in mapped) - line_t0 + TAIL + .05) * SR)]
    # seviye: konuşma RMS'ini karakter hedefine getir, sonra işleme zinciri
    act = np.abs(out) > np.abs(out).max() * .05
    out *= 10 ** (post.get('level_db', -20) / 20) / (np.sqrt((out[act] ** 2).mean()) + 1e-12)
    out = process(out, post)
    PHONE = {'phone': 'highpass=f=320:poles=2,highpass=f=320:poles=2,lowpass=f=3400:poles=2,lowpass=f=3400:poles=2,'
                      'equalizer=f=1700:t=q:w=1:g=5,asoftclip=type=tanh:param=1.6,acompressor=threshold=-20dB:ratio=4:attack=3:release=60,'
                      'aecho=0.8:0.3:12:0.12',
             # hafif telefon: dar bant ama anlaşılır; doyum ve oda yankısı yok (EP04 kullanıcı isteği)
             'phone_light': 'highpass=f=300:poles=2,highpass=f=300:poles=2,lowpass=f=4500:poles=2,lowpass=f=4500:poles=2,'
                            'equalizer=f=1800:t=q:w=1:g=3,acompressor=threshold=-22dB:ratio=3:attack=4:release=80'}
    if l.get('fx') in PHONE:  # yalnızca karşı taraftan telefonda duyulan ses
        i_, o_ = f'{TMP}/ph_in.wav', f'{TMP}/ph_out.wav'; sf.write(i_, out, SR, subtype='FLOAT')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', i_, '-af', PHONE[l['fx']], '-ar', str(SR), '-ac', '1', '-c:a', 'pcm_f32le', o_], check=True)
        y_, _ = sf.read(o_); y_ = y_[:len(out)]
        out = y_ * (np.sqrt((out ** 2).mean()) / (np.sqrt((y_ ** 2).mean()) + 1e-12)) * 10 ** (-1.5 / 20)
    sf.write(f'{EP}/dialogue/lines/{k}_{ch}.wav', out, SR, subtype='PCM_24')
    j = int(round(line_t0 * SR)); dlg[j:j + len(out)] += out[:N - j]
    offs = [round((t - want) * 1000) for want, t in mapped]
    report[k] = {'character': ch, 'voice': pk['voice'], 'take': pk['take'], 'groups': len(groups),
                 'tts_speech_s': round(w[-1][2] - w[0][1], 3), 'orig_speech_s': round(o[-1]['end'] - o[0]['start'], 3),
                 'planned_anchor_offsets_ms': offs, 'planned_max_abs_ms': max(abs(v) for v in offs)}
    print(k, ch, f"tts {report[k]['tts_speech_s']}s -> orig {report[k]['orig_speech_s']}s", 'planned offsets ms', offs)
dlg *= 10 ** (-6 / 20) / (np.abs(dlg).max() + 1e-9)
sf.write(f"{EP}/output/EKSADO_EP{tl['episode']:02d}_DIALOGUE.wav", np.stack([dlg, dlg], 1), SR, subtype='PCM_24')
json.dump(report, open(f'{EP}/dialogue/{TTSDIR}/align_report.json', 'w'), ensure_ascii=False, indent=1)
