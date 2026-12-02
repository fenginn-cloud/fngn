"""Kare kare video analizi: kamera kesmeleri (histogram + piksel farkı), parlaklık zirveleri (şimşek),
ağız bölgesi hareket enerjisi (dudak senkronu için). Çıktı: analysis/video_analysis.json
Kullanım: python3 scripts/analyze_video.py <video> <çıktı.json> [mouth_rois.json]"""
import sys, json
import cv2, numpy as np
VID, OUT = sys.argv[1:3]
ROIS = json.load(open(sys.argv[3])) if len(sys.argv) > 3 else []
cap = cv2.VideoCapture(VID); fps = cap.get(cv2.CAP_PROP_FPS)
prev_h = prev_g = None; rows = []; k = 0
while True:
    ok, fr = cap.read()
    if not ok: break
    hsv = cv2.cvtColor(fr, cv2.COLOR_BGR2HSV)
    h = cv2.calcHist([hsv], [0, 1, 2], None, [16, 8, 8], [0, 180, 0, 256, 0, 256]); cv2.normalize(h, h)
    g = cv2.cvtColor(cv2.resize(fr, (180, 320)), cv2.COLOR_BGR2GRAY).astype(np.float32)
    hd = 0 if prev_h is None else float(cv2.compareHist(prev_h, h, cv2.HISTCMP_BHATTACHARYYA))
    pd = 0 if prev_g is None else float(np.abs(g - prev_g).mean())
    row = {'f': k, 't': round(k / fps, 4), 'hist': round(hd, 4), 'pix': round(pd, 2), 'luma': round(float(g.mean()), 2)}
    for r in ROIS:  # ağız ROI'si: ilgili çekim aralığında kareler arası fark (dudak hareketi)
        if r['t0'] <= k / fps < r['t1']:
            x0, y0, x1, y1 = r['box']; H, W = fr.shape[:2]
            m = cv2.cvtColor(fr[int(y0*H):int(y1*H), int(x0*W):int(x1*W)], cv2.COLOR_BGR2GRAY).astype(np.float32)
            pm = row_prev_m.get(r['name']) if 'row_prev_m' in dir() else None
            row['mouth_' + r['name']] = 0.0 if pm is None or pm.shape != m.shape else round(float(np.abs(m - pm).mean()), 3)
            row_prev_m[r['name']] = m
    if 'row_prev_m' not in dir(): row_prev_m = {}
    rows.append(row); prev_h, prev_g = h, g; k += 1
cuts = [r['t'] for r in rows if r['hist'] > 0.35 or r['pix'] > 28]
json.dump({'fps': fps, 'frames': k, 'cuts': cuts, 'rows': rows}, open(OUT, 'w'))
print('kare', k, 'fps', fps); print('kesmeler', cuts)
flash = sorted(rows, key=lambda r: -r['luma'])[:1]
