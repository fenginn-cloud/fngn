"""ASS (animasyonlu) + SRT altyazı üretir. Zamanlar: final ElevenLabs diyaloğunun Scribe kelime zaman damgaları.
Görünen metin episode.json 'subtitle' alanından: '|' = yeni altyazı öbeği, '/' = satır sonu, *kelime* = sıcak sarı vurgu.
Görünen kelimeler ile Scribe kelimeleri sırayla birebir eşlenir (sayı tutmazsa hata verir).
Kullanım: python3 make_subtitles.py <episode_klasörü>"""
import sys, json
EP = sys.argv[1]
cfg = json.load(open(f'{EP}/episode.json', encoding='utf-8')); st = cfg['subtitle_style']
sw = [w for w in json.load(open(f'{EP}/analysis/scribe_final_dialogue_words.json', encoding='utf-8'))['words'] if w['type'] == 'word']
E = cfg['episode']; DUR = cfg['duration']
def ts_ass(t): t = max(0, t); return f'{int(t // 3600)}:{int(t % 3600 // 60):02d}:{t % 60:05.2f}'
def ts_srt(t): ms = int(round(t * 1000)); return f'{ms // 3600000:02d}:{ms % 3600000 // 60000:02d}:{ms % 60000 // 1000:02d},{ms % 1000:03d}'
def bgr(h): h = h.lstrip('#'); return f'&H{h[4:6]}{h[2:4]}{h[0:2]}&'.upper()
ACC = bgr(st['accent'])
chunks = []; i = 0
for l in cfg['lines']:
    if not l.get('subtitle'): continue  # sözsüz replik (nefes/mırıltı): altyazı yok
    for pi, part in enumerate(l['subtitle'].split('|')):
        rows = [r.split() for r in part.strip().split('/')]
        words = []
        for r, row in enumerate(rows):
            for k, tok in enumerate(row):
                w = sw[i]; i += 1
                words.append({'text': tok.strip('*'), 'hl': tok.startswith('*'), 'start': w['start'], 'end': w['end'], 'br': r > 0 and k == 0, 'heard': w['text']})
        chunks.append({'line': l['id'], 'words': words, 'mv': (lambda m: m[pi] if isinstance(m, list) else m)(l.get('subtitle_layout', {}).get('margin_v', st['margin_v'])), 'drama': l['id'] in st['drama_lines']})
assert i == len(sw), f'kelime sayısı tutmuyor: {i} / {len(sw)}'
for k, c in enumerate(chunks):
    c['start'] = c['words'][0]['start'] - .08
    nxt = chunks[k + 1]['words'][0]['start'] - .1 if k + 1 < len(chunks) else DUR
    c['end'] = min(c['words'][-1]['end'] + (.55 if not c['drama'] else .3), nxt, DUR - .02)
    if cfg.get('end_card') and c['start'] < cfg['end_card'][0]['t0']:  # kapanış kartıyla üst üste binmesin
        c['end'] = min(c['end'], max(cfg['end_card'][0]['t0'] - .02, c['words'][-1]['end'] + .05))
hdr = f"""[Script Info]
Title: EKSADO EP{E:02d} – {cfg['title']}
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 2
ScaledBorderAndShadow: yes
YCbCr Matrix: TV.709

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Dialog,{st['font']},{st['size']},&H00FFFFFF,&H00FFFFFF,&H28101010,&H96000000,0,0,0,0,100,100,0.5,0,1,3.2,2.2,2,{st['margin_lr']},{st['margin_lr']},{st['margin_v']},1
Style: End,{st['font'].split()[0]},100,&H00FFFFFF,&H00FFFFFF,&H00201010,&H78000000,-1,0,0,0,100,100,2,0,1,7,4,5,60,60,0,1
Style: Drama,{st['font']},{st['drama_size']},&H00FFFFFF,&H00FFFFFF,&H20101010,&H80000000,0,0,0,0,100,100,1,0,1,3.6,2.8,2,{st['margin_lr']},{st['margin_lr']},{st['margin_v']},1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
ev, srt = [], []
for n, c in enumerate(chunks, 1):
    dur_ms = int((c['end'] - c['start']) * 1000)
    head = '{\\fad(110,140)\\fscx96\\fscy96\\t(0,170,\\fscx100\\fscy100)}'
    if c['drama']: head = '{\\fad(110,260)\\fscx95\\fscy95\\t(0,170,\\fscx100\\fscy100)\\t(170,' + str(dur_ms) + ',\\fscx104\\fscy104)}'
    body = []
    for w in c['words']:
        t0 = int((w['start'] - c['start']) * 1000); t1 = t0 + 90
        end_col = f'\\1c{ACC}' if w['hl'] else ''
        tag = f'{{\\1c&HFFFFFF&\\1a&H55&\\t({t0},{t1},\\1a&H00&{end_col})}}'  # renk her kelimede sıfırlanır
        body.append(('\\N' if w['br'] else (' ' if body else '')) + tag + w['text'])
    style = 'Drama' if c['drama'] else 'Dialog'
    ev.append(f"Dialogue: 0,{ts_ass(c['start'])},{ts_ass(c['end'])},{style},{c['line']},0,0,{c['mv']},,{head}{''.join(body)}")
    txt = ''.join(('\n' if w['br'] else (' ' if j else '')) + w['text'] for j, w in enumerate(c['words']))
    srt.append(f"{n}\n{ts_srt(c['start'])} --> {ts_srt(c['end'])}\n{txt}\n")
# Kapanış kartı (episode.json 'end_card'): DEVAM EDECEK… / EKSADO TV, fragmandaki pop animasyonu (yalnız ASS/FINAL)
POP = r'{\fscx55\fscy55\t(0,130,\fscx112\fscy112)\t(130,230,\fscx100\fscy100)\fad(60,0)}'
for t in cfg.get('end_card', []):
    col = f'{{\\1c{ACC}}}' if t.get('color') == 'Y' else ''
    ev.append(f"Dialogue: 1,{ts_ass(t['t0'])},{ts_ass(DUR)},End,end_card,0,0,0,,{{\\pos(540,{t['y']})\\fs{t['size']}}}{POP}{col}{t['text']}")
out = f'{EP}/subtitles/EKSADO_EP{E:02d}_SUBTITLES'
open(out + '.ass', 'w', encoding='utf-8').write(hdr + '\n'.join(ev) + '\n')
open(out + '.srt', 'w', encoding='utf-8').write('\n'.join(srt))
json.dump(chunks, open(f'{EP}/subtitles/chunks.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
for c in chunks: print(f"{c['start']:6.2f}-{c['end']:6.2f}", ' '.join(w['text'] for w in c['words']), '| duyulan:', ' '.join(w['heard'] for w in c['words']))
