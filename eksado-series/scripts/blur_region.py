"""Görüntüde gizlenmesi gereken bölgeyi (ör. telefon numarası) kare kare takip edip bulanıklaştırır; geri kalan kareler bit bit aynen geçer.
Takip: referans karedeki şablon (Y düzlemi) çok ölçekli matchTemplate ile ileri/geri izlenir; bulanıklık yumuşak kenarlı Gauss + pikselleştirme.
YUV420p üzerinde çalışır (renk dönüşümü yok); çıktı kayıpsız H.264 (qp 0), render_episode.py bunu kaynak olarak kullanır.
Ayar: episode.json -> "blur_regions": [{"t0","t1","ref_t","template":[x0,y0,x1,y1],"blur":[x0,y0,x1,y1]}]
Kullanım: python3 blur_region.py <episode_klasörü> <giriş.mp4> <çıkış.mp4>"""
import sys, json, subprocess
import numpy as np, cv2
EP, SRC, OUT = sys.argv[1:4]
cfg = json.load(open(f'{EP}/episode.json', encoding='utf-8')); R = cfg['blur_regions']
W, H = map(int, subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', SRC],
                               capture_output=True, text=True).stdout.strip().split(','))
FS = W * H * 3 // 2
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', SRC, '-f', 'rawvideo', '-pix_fmt', 'yuv420p', '-'], capture_output=True, check=True).stdout
N = len(raw) // FS; frames = [bytearray(raw[i * FS:(i + 1) * FS]) for i in range(N)]; del raw
Y = lambda f: np.frombuffer(bytes(f[:W * H]), np.uint8).reshape(H, W)
log = []
def blur_poly(i, poly, pad):
    """Dörtgen (eğik) maske ile bulanıklaştırma; anahtar karelerden doğrusal ara değerli konum."""
    f = frames[i]; out = bytearray(f); offs = [0, W * H, W * H * 5 // 4]
    for d, off in zip((1, 2, 2), offs):
        pw, ph = W // d, H // d
        p = np.frombuffer(f, np.uint8, pw * ph, off).reshape(ph, pw)
        pts = (np.array(poly) / d).astype(np.int32)
        x0, y0 = pts.min(0) - (pad + 8) // d; x1, y1 = pts.max(0) + (pad + 8) // d
        x0, y0 = max(0, x0), max(0, y0); x1, y1 = min(pw, x1), min(ph, y1)
        reg = p[y0:y1, x0:x1].astype(np.float32); h_, w_ = reg.shape
        m = np.zeros((h_, w_), np.uint8); cv2.fillPoly(m, [pts - [x0, y0]], 255)
        m = cv2.dilate(m, np.ones((2 * (pad // d) + 1, 2 * (pad // d) + 1), np.uint8))
        m = cv2.GaussianBlur(m.astype(np.float32) / 255, (5, 5), 0)
        sm = cv2.resize(cv2.resize(reg, (max(1, w_ // max(1, 6 // d)), max(1, h_ // max(1, 6 // d))), interpolation=cv2.INTER_AREA), (w_, h_))
        sm = cv2.GaussianBlur(sm, (0, 0), 5 / d)
        bl = (reg * (1 - m) + sm * m).round().clip(0, 255).astype(np.uint8)
        for row in range(h_):
            st = off + (y0 + row) * pw + x0; out[st:st + w_] = bl[row].tobytes()
    frames[i] = out

for r in R:
    if 'poly_keys' in r:  # anahtar kare + dörtgen maske (takip zor olan küçük/eğik bölgeler)
        ks = r['poly_keys']; tk = [k[0] for k in ks]
        for i in range(int(round(r['t0'] * 30)), min(N - 1, int(round(r['t1'] * 30))) + 1):
            t = i / 30; P = np.array([k[1] for k in ks], float)
            poly = [[np.interp(t, tk, P[:, c, 0]), np.interp(t, tk, P[:, c, 1])] for c in range(4)]
            blur_poly(i, poly, r.get('pad', 5))
        continue
    f0, f1, fr = int(round(r['t0'] * 30)), min(N - 1, int(round(r['t1'] * 30))), int(round(r['ref_t'] * 30))
    tx0, ty0, tx1, ty1 = r['template']; bx0, by0, bx1, by1 = r['blur']
    tpl = Y(frames[fr])[ty0:ty1, tx0:tx1].astype(np.float32); tw, th = tx1 - tx0, ty1 - ty0
    track = {fr: (tx0, ty0, 1.0)}
    for rng in (range(fr + 1, f1 + 1), range(fr - 1, f0 - 1, -1)):
        px, py, ps = tx0, ty0, 1.0
        for i in rng:
            g = Y(frames[i]).astype(np.float32); best = (-2, 0, 0, 1)
            for s in np.arange(ps - .04, ps + .0401, .01):
                t = cv2.resize(tpl, (max(8, int(tw * s)), max(8, int(th * s))))
                sx0, sy0 = max(0, int(px - 60)), max(0, int(py - 60)); sx1, sy1 = min(W, int(px + tw * s + 60)), min(H, int(py + th * s + 60))
                win = g[sy0:sy1, sx0:sx1]
                if win.shape[0] < t.shape[0] or win.shape[1] < t.shape[1]: continue
                m = cv2.matchTemplate(win, t, cv2.TM_CCOEFF_NORMED); _, v, _, loc = cv2.minMaxLoc(m)
                if v > best[0]: best = (v, sx0 + loc[0], sy0 + loc[1], s)
            if best[0] >= r.get('min_score', .6): v, px, py, ps = best  # zayıf eşleşmede (ekran kararıyor vb.) önceki konum korunur
            track[i] = (px, py, ps); log.append((i, round(best[0], 3)))
    pad = r.get('pad', 10)
    for i in range(f0, f1 + 1):
        px, py, s = track[i]
        x0 = int(px + (bx0 - tx0) * s) - pad; y0 = int(py + (by0 - ty0) * s) - pad
        x1 = int(px + (bx1 - tx0) * s) + pad; y1 = int(py + (by1 - ty0) * s) + pad
        x0, y0 = max(0, x0 & ~1), max(0, y0 & ~1); x1, y1 = min(W, (x1 + 1) & ~1), min(H, (y1 + 1) & ~1)
        if r.get('debug'): print('box', i, x0, y0, x1, y1)
        f = frames[i]
        planes = [(np.frombuffer(f, np.uint8, W * H, 0).reshape(H, W), 1),
                  (np.frombuffer(f, np.uint8, W * H // 4, W * H).reshape(H // 2, W // 2), 2),
                  (np.frombuffer(f, np.uint8, W * H // 4, W * H * 5 // 4).reshape(H // 2, W // 2), 2)]
        out = bytearray(f); offs = [0, W * H, W * H * 5 // 4]
        for (p, d), off in zip(planes, offs):
            a0, b0, a1, b1 = x0 // d, y0 // d, x1 // d, y1 // d
            reg = p[b0:b1, a0:a1].astype(np.float32); h_, w_ = reg.shape
            k = max(3, (int(16 / d) | 1))
            sm = cv2.resize(cv2.resize(reg, (max(1, w_ // (12 // d)), max(1, h_ // (12 // d))), interpolation=cv2.INTER_AREA), (w_, h_), interpolation=cv2.INTER_LINEAR)
            sm = cv2.GaussianBlur(sm, (k * 2 + 1, k * 2 + 1), 0)
            m = np.ones((h_, w_), np.float32); fe = max(2, 6 // d)
            for j in range(fe): v_ = (j + 1) / (fe + 1); m[j, :] = np.minimum(m[j, :], v_); m[-1 - j, :] = np.minimum(m[-1 - j, :], v_); m[:, j] = np.minimum(m[:, j], v_); m[:, -1 - j] = np.minimum(m[:, -1 - j], v_)
            blended = (reg * (1 - m) + sm * m).round().clip(0, 255).astype(np.uint8)
            pw = W // d
            for row in range(h_):
                st = off + (b0 + row) * pw + a0; out[st:st + w_] = blended[row].tobytes()
        frames[i] = out
p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'yuv420p', '-s', f'{W}x{H}', '-r', '30', '-i', '-',
                      '-c:v', 'libx264', '-qp', '0', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', OUT], stdin=subprocess.PIPE)
for f in frames: p.stdin.write(f)
p.stdin.close(); p.wait()
lo = sorted(log, key=lambda x: x[1])[:5]
print('kare', N, 'en düşük eşleşme skorları', lo)
