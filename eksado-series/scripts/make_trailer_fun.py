"""Sempatik, konuşmasız fragman: vuruşa oturan kesmeler + ASS ile 'pop' animasyonlu yazılar + kapanış kartı + tek final cümlesi.
Görüntüler değiştirilmez (yalnızca 1080x1920 ölçek ve kesme); kapanış kartı arka planı bulanıklaştırılmış bölüm karesi.
Kullanım: python3 make_trailer_fun.py <trailer_klasörü>"""
import sys, os, json, subprocess, numpy as np, soundfile as sf
D = sys.argv[1].rstrip('/'); R = os.path.dirname(os.path.abspath(D)); cfg = json.load(open(f'{D}/trailer.json', encoding='utf-8'))
FPS, DUR, SR = cfg['fps'], cfg['duration'], 48000; FONTS = f'{R}/assets/fonts'; TMP = f'{D}/build'; os.makedirs(TMP, exist_ok=True)
V = 'scale=1080:1920:flags=lanczos,setsar=1,fps=30,format=yuv420p'; enc = ['-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-pix_fmt', 'yuv420p', '-an']
segs = []
for i, s in enumerate(cfg['shots']):
    o = f'{TMP}/s{i:02d}.mp4'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(s['in']), '-i', f"{R}/{s['src']}", '-vf', V, '-frames:v', str(int(round(s['dur'] * FPS))), *enc, o], check=True); segs.append(o)
ec = cfg['end_card']; o = f'{TMP}/end.mp4'
still = f'{TMP}/end_still.png'  # tek kare: arka plan videosu sahne değiştirmesin
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(ec['bg_in']), '-i', f"{R}/{ec['bg_src']}", '-frames:v', '1', '-vf', 'scale=1080:1920:flags=lanczos', still], check=True)
nf = int(round((DUR - ec['at']) * FPS))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-loop', '1', '-i', still, '-vf',
                f"scale=2160:3840,zoompan=z='1.0+0.0012*on':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={nf}:s=1080x1920:fps=30,gblur=sigma=12,eq=brightness=-0.08:saturation=1.1,format=yuv420p",
                '-frames:v', str(nf), *enc, o], check=True); segs.append(o)
open(f'{TMP}/list.txt', 'w').write(''.join(f"file '{os.path.abspath(p)}'\n" for p in segs))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', f'{TMP}/list.txt', *enc, f'{TMP}/cut.mp4'], check=True)
# ---- ASS yazılar ----
def ts(t): return f'{int(t // 3600)}:{int(t % 3600 // 60):02d}:{t % 60:05.2f}'
Y, W = r'{\c&H4AC9FF&}', r'{\c&HFFFFFF&}'
POP = r'{\fscx55\fscy55\t(0,130,\fscx112\fscy112)\t(130,230,\fscx100\fscy100)\fad(60,140)}'
ass = ["[Script Info]", "ScriptType: v4.00+", "PlayResX: 1080", "PlayResY: 1920", "WrapStyle: 2", "ScaledBorderAndShadow: yes", "",
       "[V4+ Styles]", "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding",
       "Style: Pop,Montserrat,100,&H00FFFFFF,&H00FFFFFF,&H00201010,&H64000000,-1,0,0,0,100,100,1,0,1,7,4,2,80,80,430,1",
       "Style: End,Montserrat,100,&H00FFFFFF,&H00FFFFFF,&H00201010,&H78000000,-1,0,0,0,100,100,2,0,1,8,5,5,60,60,0,1", "",
       "[Events]", "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text"]
for t in cfg['texts']:
    txt = t['ass'].replace(' / ', r'\N').replace('{Y}', Y).replace('{W}', W)
    ass.append(f"Dialogue: 0,{ts(t['t0'])},{ts(t['t1'])},Pop,,0,0,0,,{POP}{txt}")
for t in cfg['end_texts']:
    col = Y if t['color'] == 'Y' else W
    ass.append(f"Dialogue: 1,{ts(t['t0'])},{ts(DUR)},End,,0,0,0,,{{\\pos(540,{t['y']})\\fs{t['size']}}}{POP}{col}{t['text']}")
open(f'{TMP}/texts.ass', 'w', encoding='utf-8').write('\n'.join(ass) + '\n')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{TMP}/cut.mp4', '-vf', f"ass={TMP}/texts.ass:fontsdir={FONTS},fade=t=in:st=0:d=0.2,fade=t=out:st={DUR - 0.2}:d=0.2", *enc, f'{TMP}/video.mp4'], check=True)
# ---- ses ----
N = int(DUR * SR)
def load(p, ss=0, d=None):
    a = ['ffmpeg', '-v', 'error', '-ss', str(ss), '-i', p] + (['-t', str(d)] if d else []) + ['-vn', '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-']
    return np.frombuffer(subprocess.run(a, capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).astype(float)
def fade(x, fi=.01, fo=.05):
    a, b = int(fi * SR), int(fo * SR)
    if a: x[:a] *= np.linspace(0, 1, a)[:, None]
    if b: x[-b:] *= np.linspace(1, 0, b)[:, None]
    return x
def place(bus, x, t, g=0.0):
    j = int(round(t * SR)); x = x[:max(0, N - j)]; bus[j:j + len(x)] += x * 10 ** (g / 20)
rms = lambda x: np.sqrt((x ** 2).mean()) + 1e-12
vo = np.zeros((N, 2)); speech = np.zeros(N)
for v in cfg['vo']:
    o_ = f'{TMP}/vo.wav'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f"{D}/vo/{v['id']}.mp3", '-af', 'highpass=f=90,equalizer=f=3200:t=q:w=1.2:g=1.5,deesser=i=0.3,acompressor=threshold=-20dB:ratio=2.5:attack=6:release=120:makeup=2',
                    '-ar', str(SR), '-ac', '2', o_], check=True)
    x, _ = sf.read(o_); x = x / rms(x) * 10 ** (-19 / 20); place(vo, x, v['at']); j = int(v['at'] * SR); speech[j:j + len(x)] = 1
k = int(.2 * SR); duck = np.clip(np.convolve(speech, np.ones(k) / k, 'same'), 0, 1)[:, None]
m = cfg['music']; mus = load(f"{R}/{m['file']}", m['in'], DUR); mus = np.pad(mus, ((0, max(0, N - len(mus))), (0, 0)))[:N]
mus = mus / rms(mus[:int(11 * SR)]) * 10 ** (m['level_db'] / 20) * (1 - (1 - 10 ** (m['duck_db'] / 20)) * duck)
fx = np.zeros((N, 2))
for s in cfg['sfx']:
    x = load(f"{R}/{s['file']}", s['in'], s['dur']); x = fade(x / rms(x) * 10 ** (-20 / 20), .05, s.get('fade_out', .1)); place(fx, x, s['at'], s['gain_db'])
mix = vo + mus + fx
sf.write(f'{TMP}/premaster.wav', mix.astype(np.float32), SR, subtype='FLOAT')
out = f'{D}/output'; os.makedirs(out, exist_ok=True)
ln = subprocess.run(['ffmpeg', '-hide_banner', '-i', f'{TMP}/premaster.wav', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
j = json.loads(ln[ln.rindex('{'):])
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{TMP}/premaster.wav', '-af',
                f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true,alimiter=limit=0.84:level=false",
                '-ar', str(SR), '-ac', '2', '-c:a', 'pcm_s24le', f'{out}/EKSADO_FRAGMAN_AUDIO.wav'], check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{TMP}/video.mp4', '-i', f'{out}/EKSADO_FRAGMAN_AUDIO.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
                '-c:a', 'aac', '-b:a', '320k', '-ar', str(SR), '-t', str(DUR), '-movflags', '+faststart', f'{out}/EKSADO_FRAGMAN.mp4'], check=True)
print('ok', f'{out}/EKSADO_FRAGMAN.mp4')
