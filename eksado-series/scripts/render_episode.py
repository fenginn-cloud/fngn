"""Final video çıktıları: NO_SUBTITLES ve FINAL (ASS işlenmiş). Görüntü değiştirilmez; yalnızca Lanczos ile 1080x1920'ye ölçeklenir.
H.264 CRF 17, yuv420p, kaynak fps (episode.json fps, varsayılan 30), AAC 320k 48 kHz, faststart; süre kaynakla aynı. Kaynağın renk etiketleri korunur.
Kullanım: python3 render_episode.py <episode_klasörü> <font_klasörü> [--only=FINAL|NO_SUBTITLES]"""
import sys, json, subprocess
EP, FONTS = sys.argv[1:3]
cfg = json.load(open(f'{EP}/episode.json', encoding='utf-8')); E = cfg['episode']
src = f"{EP}/{cfg.get('source', 'input/source.mov')}"
pr = json.loads(subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries',
                                'stream=color_space,color_transfer,color_primaries,color_range,duration', '-of', 'json', src],
                               capture_output=True, text=True).stdout)['streams'][0]
col = []
for k, o in [('color_space', '-colorspace'), ('color_transfer', '-color_trc'), ('color_primaries', '-color_primaries'), ('color_range', '-color_range')]:
    if pr.get(k) and pr[k] != 'unknown': col += [o, pr[k]]
if '-colorspace' not in col: col += ['-colorspace', 'bt709', '-color_trc', 'bt709', '-color_primaries', 'bt709', '-color_range', 'tv']
scale = 'scale=1080:1920:flags=lanczos+accurate_rnd+full_chroma_int,setsar=1'
ass = f'{EP}/subtitles/EKSADO_EP{E:02d}_SUBTITLES.ass'
outs = [('NO_SUBTITLES', scale), ('FINAL', f"{scale},ass={ass}:fontsdir={FONTS}")]
if cfg.get('no_subtitles'): outs = [('FINAL', scale)]  # bölüm altyazısız teslim (ör. EP04 kullanıcı isteği)
ONLY = next((a.split('=', 1)[1] for a in sys.argv[3:] if a.startswith('--only=')), None)  # ör. --only=FINAL
if ONLY: outs = [o for o in outs if o[0] == ONLY]
for name, vf in outs:
    out = f'{EP}/output/EKSADO_EP{E:02d}_{name}.mp4'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-i', f'{EP}/output/EKSADO_EP{E:02d}_MASTER_AUDIO.wav',
                    '-map', '0:v:0', '-map', '1:a:0', '-vf', vf + ',format=yuv420p', '-r', str(cfg.get('fps', 30)), '-fps_mode', 'cfr',
                    '-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-profile:v', 'high', '-pix_fmt', 'yuv420p', *col,
                    '-c:a', 'aac', '-b:a', '320k', '-ar', '48000', '-ac', '2', '-t', str(cfg['duration']),
                    '-movflags', '+faststart', out], check=True)
    print('ok', out)
