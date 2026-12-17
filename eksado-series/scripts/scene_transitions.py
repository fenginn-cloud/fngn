"""Sahne geçişleri: kesme anlarına içeriğe uygun kısa geçiş efekti uygular.

Kullanım: python3 scripts/scene_transitions.py <bölüm_klasörü> <girdi.mp4> <çıktı.mp4>
Ayarlar episode.json "transitions" listesinde:
  {"t": kesme_saniyesi, "type": "dip_black|flash_white|zoom_blur|dissolve", "out": s, "in": s}
  out = kesmeden önceki efekt süresi, in = kesmeden sonraki efekt süresi.

Süre, kare sayısı, fps ve kesme anları değişmez; yalnızca kesmenin çevresindeki
birkaç kare işlenir, diğer kareler bayt bayt aynı kalır. YUV420p üzerinde çalışır,
çıktı kayıpsız H.264 (qp 0); render_episode.py bunu kaynak olarak kullanır.
"""
import json
import subprocess
import sys

import cv2
import numpy as np

EP, SRC, OUT = sys.argv[1:4]
cfg = json.load(open(f'{EP}/episode.json'))
trs = cfg.get('transitions', [])

probe = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height,r_frame_rate',
                        '-of', 'csv=p=0', SRC], capture_output=True, text=True, check=True).stdout.strip().split(',')
W, H = int(probe[0]), int(probe[1])
num, den = map(int, probe[2].split('/'))
FPS = num / den
FS = W * H * 3 // 2



def reader():
    pr = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', SRC, '-f', 'rawvideo', '-pix_fmt', 'yuv420p', '-'], stdout=subprocess.PIPE)
    while True:
        f = pr.stdout.read(FS)
        if len(f) < FS:
            break
        yield f
    pr.wait()


# Bellek için iki geçiş: önce yalnızca geçişlerin çevresindeki kareler okunur, işlenip
# yerine konur; ikinci geçişte video akış hâlinde yazılır.
need = set()
for tr in trs:
    c = int(round(tr['t'] * FPS))
    need.update(range(c - max(1, int(round(tr.get('out', 0.25) * FPS))), c + max(1, int(round(tr.get('in', 0.25) * FPS)))))
frames = {}
N = 0
for i, f in enumerate(reader()):
    N = i + 1
    if i in need:
        frames[i] = f

def split(f):
    a = np.frombuffer(f, np.uint8)
    return [a[:W * H].reshape(H, W).astype(np.float32),
            a[W * H:W * H * 5 // 4].reshape(H // 2, W // 2).astype(np.float32),
            a[W * H * 5 // 4:].reshape(H // 2, W // 2).astype(np.float32)]


def join(p):
    return b''.join(np.clip(np.rint(x), 0, 255).astype(np.uint8).tobytes() for x in p)


def ease(x):
    return x * x * (3 - 2 * x)


def toward(p, y, w):
    """Kareyi düz bir renge (y; renk düzlemleri nötr) doğru w oranında karıştırır."""
    return [p[0] * (1 - w) + y * w, p[1] * (1 - w) + 128 * w, p[2] * (1 - w) + 128 * w]


def zoom(pl, s):
    h, w = pl.shape
    M = cv2.getRotationMatrix2D((w / 2, h / 2), 0, s)
    return cv2.warpAffine(pl, M, (w, h), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)


def zoom_blur(p, w):
    """İleri doğru hızlı yaklaşma + radyal hareket bulanıklığı + hafif ışık."""
    s0 = 1 + 0.18 * w
    taps = [s0 * (1 + 0.10 * w * k / 5) for k in range(6)]
    out = [sum(zoom(pl, s) for s in taps) / len(taps) for pl in p]
    return toward(out, 235, 0.35 * w)


def mix(a, b, w):
    return [x * (1 - w) + y * w for x, y in zip(a, b)]


changed = set()
for tr in trs:
    c = int(round(tr['t'] * FPS))          # kesmeden sonraki ilk kare
    no = max(1, int(round(tr.get('out', 0.25) * FPS)))
    ni = max(1, int(round(tr.get('in', 0.25) * FPS)))
    typ = tr['type']
    a_last, b_first = split(frames[c - 1]), split(frames[c])
    for k in range(no):                    # kesme öncesi: c-no .. c-1
        i = c - no + k
        w = ease((k + 1) / (no + (0 if typ == 'dip_black' else 1)))
        p = split(frames[i])
        if typ == 'dip_black':
            p = toward(p, 16, w)
        elif typ == 'flash_white':
            p = toward(p, 235, w ** 1.5)
        elif typ == 'zoom_blur':
            p = zoom_blur(p, w)
        elif typ == 'dissolve':
            p = mix(p, b_first, 0.5 * w)
        frames[i] = join(p)
        changed.add(i)
    for k in range(ni):                    # kesme sonrası: c .. c+ni-1
        i = c + k
        w = ease(1 - k / ni)
        p = split(frames[i])
        if typ == 'dip_black':
            p = toward(p, 16, w)
        elif typ == 'flash_white':
            p = toward(p, 235, w)
        elif typ == 'zoom_blur':
            p = zoom_blur(p, w)
        elif typ == 'dissolve':
            p = mix(p, a_last, 0.5 * w)
        frames[i] = join(p)
        changed.add(i)
    print(f"{typ:12s} t={tr['t']:.3f} kare {c - no}..{c + ni - 1}")

p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'yuv420p', '-s', f'{W}x{H}', '-r', probe[2], '-i', '-',
                      '-c:v', 'libx264', '-qp', '0', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', OUT], stdin=subprocess.PIPE)
for i, f in enumerate(reader()):
    p.stdin.write(frames.get(i, f))
p.stdin.close()
p.wait()
print(f'kare {N}, işlenen {len(changed)}, çıktı {OUT}')
