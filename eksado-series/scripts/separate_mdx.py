"""Yerel (ücretsiz) kaynak ayrıştırma: UVR MDX-Net ONNX modelleriyle konuşma / arka plan.
Torch gerektirmez; STFT/ISTFT numpy ile (torch.stft center=True, periyodik Hann ile birebir).
Modeller (MIT/UVR açık modelleri) GitHub sürümünden indirilir ve önbelleğe alınır:
  https://github.com/TRvlvr/model_repo/releases/download/all_public_uvr_models/<model>.onnx
Kullanım: python3 separate_mdx.py <giriş_ses> <çıktı_klasörü> [model_klasörü]
Çıktı: vocals.wav (Kim_Vocal_2), background.wav (UVR-MDX-NET-Inst_HQ_3), 48 kHz stereo."""
import os, sys, subprocess, urllib.request
import numpy as np
import onnxruntime as ort
import soundfile as sf

SRC, OUT = sys.argv[1:3]
MD = sys.argv[3] if len(sys.argv) > 3 else os.path.expanduser('~/.cache/eksado-mdx')
os.makedirs(OUT, exist_ok=True); os.makedirs(MD, exist_ok=True)
URL = 'https://github.com/TRvlvr/model_repo/releases/download/all_public_uvr_models/'
# model: (n_fft, dim_f, dim_t, compensate, birincil kök)
MODELS = {'Kim_Vocal_2': (7680, 3072, 256, 1.009, 'vocals'),
          'UVR-MDX-NET-Inst_HQ_3': (6144, 3072, 256, 1.022, 'instrumental')}
SR, HOP = 44100, 1024

def load(p, sr):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-f', 'f32le', '-ac', '2', '-ar', str(sr), '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).T.astype(np.float64)  # [2, n]

def hann(n): return 0.5 - 0.5 * np.cos(2 * np.pi * np.arange(n) / n)  # periyodik

def stft(x, n_fft):  # x [2, L] -> [2, bins, frames] (center=True, reflect)
    w = hann(n_fft); p = n_fft // 2
    xp = np.pad(x, ((0, 0), (p, p)), mode='reflect')
    nfr = 1 + (xp.shape[1] - n_fft) // HOP
    idx = np.arange(n_fft)[None, :] + HOP * np.arange(nfr)[:, None]
    return np.fft.rfft(xp[:, idx] * w, axis=-1).transpose(0, 2, 1)

def istft(X, n_fft, length):  # X [2, bins, frames]
    w = hann(n_fft); p = n_fft // 2; nfr = X.shape[2]
    fr = np.fft.irfft(X.transpose(0, 2, 1), n=n_fft, axis=-1) * w
    L = n_fft + HOP * (nfr - 1); y = np.zeros((2, L)); ws = np.zeros(L)
    for i in range(nfr):
        y[:, i * HOP:i * HOP + n_fft] += fr[:, i]; ws[i * HOP:i * HOP + n_fft] += w ** 2
    y /= np.maximum(ws, 1e-8)
    return y[:, p:p + length]

def run(name, mix):
    n_fft, dim_f, dim_t, comp, _ = MODELS[name]
    path = os.path.join(MD, name + '.onnx')
    if not os.path.exists(path):
        print('indiriliyor', name); urllib.request.urlretrieve(URL + name + '.onnx', path)
    sess = ort.InferenceSession(path, providers=['CPUExecutionProvider'])
    chunk = HOP * (dim_t - 1); trim = n_fft // 2; gen = chunk - 2 * trim
    n = mix.shape[1]; pad = gen - n % gen
    xp = np.concatenate([np.zeros((2, trim)), mix, np.zeros((2, pad + trim))], 1)
    out = np.zeros((2, n + pad))
    bins = n_fft // 2 + 1
    for i in range(0, n + pad, gen):
        seg = xp[:, i:i + chunk]
        S = stft(seg, n_fft)[:, :dim_f]                                    # [2, dim_f, dim_t]
        inp = np.stack([S[0].real, S[0].imag, S[1].real, S[1].imag])[None].astype(np.float32)
        o = sess.run(None, {'input': inp})[0][0].astype(np.float64)        # [4, dim_f, dim_t]
        Y = np.zeros((2, bins, dim_t), complex)
        Y[0, :dim_f] = o[0] + 1j * o[1]; Y[1, :dim_f] = o[2] + 1j * o[3]
        out[:, i:i + gen] = istft(Y, n_fft, chunk)[:, trim:trim + gen]
    return out[:, :n] * comp

def save(p, x):
    tmp = p + '.44k.wav'; sf.write(tmp, x.T.astype(np.float32), SR, subtype='FLOAT')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tmp, '-af', 'aresample=48000:resampler=soxr', '-c:a', 'pcm_s24le', p], check=True)
    os.remove(tmp)

mix = load(SRC, SR)
voc = run('Kim_Vocal_2', mix)
ins = run('UVR-MDX-NET-Inst_HQ_3', mix)
save(os.path.join(OUT, 'vocals.wav'), voc)
save(os.path.join(OUT, 'background.wav'), ins)
save(os.path.join(OUT, 'background_residual.wav'), mix - voc)
def db(a): return 20 * np.log10(np.sqrt((a ** 2).mean()) + 1e-12)
print(f'mix {db(mix):.1f} dB | vocals {db(voc):.1f} dB | background {db(ins):.1f} dB')
