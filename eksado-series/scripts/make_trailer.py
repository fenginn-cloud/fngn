"""Spoiler'sız fragman montajı: bölüm kaynaklarından planlar + kapanış kartı + anlatıcı + müzik/efekt, -14 LUFS.
Görüntüler değiştirilmez; yalnızca 1080x1920'ye ölçeklenir ve kesilir. Kullanım: python3 make_trailer.py <trailer_klasörü>"""
import sys, os, json, subprocess, numpy as np, soundfile as sf
D = sys.argv[1]; R = os.path.dirname(os.path.abspath(D.rstrip('/'))); cfg = json.load(open(f'{D}/trailer.json', encoding='utf-8'))
FPS, DUR, SR = cfg['fps'], cfg['duration'], 48000; FONTS = f'{R}/assets/fonts'; TMP = f'{D}/build'; os.makedirs(TMP, exist_ok=True)
V = 'scale=1080:1920:flags=lanczos,setsar=1,fps=30,format=yuv420p'
enc = ['-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-pix_fmt', 'yuv420p', '-an']
segs = []
for i, s in enumerate(cfg['shots']):
    o = f'{TMP}/s{i:02d}.mp4'; n = int(round(s['dur'] * FPS))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(s['in']), '-i', f"{R}/{s['src']}", '-vf', V, '-frames:v', str(n), *enc, o], check=True); segs.append(o)
ec = cfg['end_card']; n = int(round((DUR - ec['at']) * FPS)); o = f'{TMP}/end.mp4'
dt = []
for k, t in enumerate(ec['texts']):
    tf = f'{TMP}/t{k}.txt'; open(tf, 'w', encoding='utf-8').write(t['text']); t0 = t['t'] - ec['at']
    a = f"if(lt(t,{t0}),0,min(1,(t-{t0})/0.35))"
    dt.append(f"drawtext=fontfile={FONTS}/{t['font']}:textfile={tf}:fontsize={t['size']}:fontcolor={t['color']}:x=(w-text_w)/2:y={t['y']}:alpha='{a}':shadowcolor=black@0.6:shadowx=0:shadowy=4")
vf = f"{V},gblur=sigma=18,eq=brightness=-0.10:saturation=0.85,drawbox=x=390:y=968:w=300:h=4:color=0xFFC94A@1:t=fill:enable='gte(t,{ec['texts'][1]['t'] - ec['at']})'," + ','.join(dt) + f",fade=t=out:st={DUR - ec['at'] - 0.25}:d=0.25"
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(ec['bg_in']), '-i', f"{R}/{ec['bg_src']}", '-vf', vf, '-frames:v', str(n), *enc, o], check=True); segs.append(o)
open(f'{TMP}/list.txt', 'w').write(''.join(f"file '{os.path.abspath(p)}'\n" for p in segs))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', f'{TMP}/list.txt', '-vf', 'fade=t=in:st=0:d=0.35', *enc, f'{TMP}/video.mp4'], check=True)
# ---- ses ----
N = int(DUR * SR)
def load(p, ss=0, d=None):
    a = ['ffmpeg', '-v', 'error', '-ss', str(ss), '-i', p] + (['-t', str(d)] if d else []) + ['-f', 'f32le', '-ac', '2', '-ar', str(SR), '-']
    return np.frombuffer(subprocess.run(a, capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).astype(float)
def place(bus, x, t, g=0.0):
    j = int(round(t * SR)); x = x[:max(0, N - j)]; bus[j:j + len(x)] += x * 10 ** (g / 20)
def fade(x, fi=.01, fo=.05):
    a, b = int(fi * SR), int(fo * SR)
    if a: x[:a] *= np.linspace(0, 1, a)[:, None]
    if b: x[-b:] *= np.linspace(1, 0, b)[:, None]
    return x
rms = lambda x: np.sqrt((x ** 2).mean()) + 1e-12
vo = np.zeros((N, 2)); speech = np.zeros(N)
for v in cfg['vo']:
    i_, o_ = f'{TMP}/vo_in.wav', f'{TMP}/vo_out.wav'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f"{D}/vo/{v['id']}.mp3", '-af',
                    'highpass=f=60,lowshelf=f=120:g=2,equalizer=f=3000:t=q:w=1.2:g=1.5,deesser=i=0.3,acompressor=threshold=-20dB:ratio=3:attack=6:release=120:makeup=2',
                    '-ar', str(SR), '-ac', '2', o_], check=True)
    x, _ = sf.read(o_); x = x / rms(x) * 10 ** (-20 / 20); place(vo, x, v['at'])
    j = int(v['at'] * SR); speech[j:j + len(x)] = 1
k = int(.25 * SR); duck = np.clip(np.convolve(speech, np.ones(k) / k, 'same'), 0, 1)[:, None]
m = cfg['music']; mus = load(f"{R}/{m['file']}", m['in'], DUR); mus = np.pad(mus, ((0, max(0, N - len(mus))), (0, 0)))[:N]
mus = fade(mus / rms(mus) * 10 ** (m['level_db'] / 20), .4, .3) * (1 - (1 - 10 ** (m['duck_db'] / 20)) * duck)
fx = np.zeros((N, 2))
for s in cfg['sfx']:
    x = load(f"{R}/{s.get('file') or s['stem']}", s['in'], s['dur'])
    x = fade(x / (np.abs(x).max() + 1e-9) * 0.5, .01, s.get('fade_out', .05)); place(fx, x, s['at'], s['gain_db'])
mix = vo + mus + fx
for k_, v_ in {'VO': vo, 'MUSIC': mus, 'SFX': fx}.items(): sf.write(f'{TMP}/{k_}.wav', v_.astype(np.float32), SR, subtype='FLOAT')
sf.write(f'{TMP}/premaster.wav', mix.astype(np.float32), SR, subtype='FLOAT')
out = f"{D}/output"; os.makedirs(out, exist_ok=True)
ln = subprocess.run(['ffmpeg', '-hide_banner', '-i', f'{TMP}/premaster.wav', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
j = json.loads(ln[ln.rindex('{'):])
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{TMP}/premaster.wav', '-af',
                f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true,alimiter=limit=0.84:level=false",
                '-ar', str(SR), '-ac', '2', '-c:a', 'pcm_s24le', f'{out}/EKSADO_FRAGMAN_AUDIO.wav'], check=True)
sf.write(f'{out}/EKSADO_FRAGMAN_VO.wav', vo.astype(np.float32), SR, subtype='PCM_24')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{TMP}/video.mp4', '-i', f'{out}/EKSADO_FRAGMAN_AUDIO.wav', '-map', '0:v', '-map', '1:a',
                '-c:v', 'copy', '-c:a', 'aac', '-b:a', '320k', '-ar', str(SR), '-t', str(DUR), '-movflags', '+faststart', f'{out}/EKSADO_FRAGMAN.mp4'], check=True)
print('ok', f'{out}/EKSADO_FRAGMAN.mp4')
