"""STS çıktısının girişle zaman hizasını ve perdesini doğrular (zarf korelasyonu + F0 medyanı).
Kullanım: python3 check_sts.py <giriş.wav> <çıktı.mp3>"""
import sys, subprocess
import numpy as np
SR = 16000
def load(p):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).astype(float)
def env(x, h=160):  # 10 ms çerçeveler, dB
    n = len(x) // h; e = np.sqrt((x[:n * h].reshape(n, h) ** 2).mean(1) + 1e-10); return 20 * np.log10(e)
def f0(x):  # basit otokorelasyon perde tahmini (sesli çerçeveler)
    out = []; L = 640
    for i in range(0, len(x) - L, 320):
        f = x[i:i + L] * np.hanning(L)
        if np.sqrt((f ** 2).mean()) < 0.01: continue
        ac = np.correlate(f, f, 'full')[L - 1:]; lo, hi = SR // 400, SR // 60
        k = lo + np.argmax(ac[lo:hi])
        if ac[k] > .45 * ac[0]: out.append(SR / k)
    return np.median(out) if out else 0
a, b = load(sys.argv[1]), load(sys.argv[2])
ea, eb = env(a), env(b); n = min(len(ea), len(eb))
best = max(range(-30, 31), key=lambda s: np.corrcoef(ea[max(0, s):n + min(0, s)], eb[max(0, -s):n - max(0, s)])[0, 1])
va = ea > ea.max() - 35; vb = eb > eb.max() - 35
on = lambda v: np.flatnonzero(np.diff(v.astype(int)) == 1) * .01
print(f'süre giriş {len(a)/SR:.3f} çıkış {len(b)/SR:.3f} | en iyi kayma {best*10:+d} ms | F0 giriş {f0(a):.0f} Hz çıkış {f0(b):.0f} Hz')
print('giriş başlangıçları', np.round(on(va)[:12], 2)); print('çıkış başlangıçları', np.round(on(vb)[:12], 2))
