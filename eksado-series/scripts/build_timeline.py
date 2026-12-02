"""timeline.json üretir: video analizi (kesmeler, şimşek) + orijinal sesin Scribe kelime zamanları + senaryo.
Her repliğe orijinal konuşmanın kelime zamanları atanır (kelimeler sırayla, senaryodaki kelime sayısına göre).
Kullanım: python3 build_timeline.py <episode_klasörü>"""
import sys, json
EP = sys.argv[1]
cfg = json.load(open(f'{EP}/episode.json', encoding='utf-8'))
va = json.load(open(f'{EP}/analysis/video_analysis.json'))
sw = [w for w in json.load(open(f'{EP}/analysis/scribe_original_words.json', encoding='utf-8'))['words'] if w['type'] == 'word']
fix = cfg['word_fixes']; fps = cfg['fps']
cuts = sorted(c for c in va['cuts'] if not any(abs(c - l) < .2 for l in cfg['lightning']) and not (30.08 < c < 30.11))
# Senaryo cümle sonlarına göre Scribe kelimelerini repliklere böl (her replik bitişi '.', '?', '!' ile biten n. cümle)
i = 0; lines = []
for l in cfg['lines']:
    nsent = sum(l['script'].count(p) for p in '.?!')
    words = []
    while nsent:
        w = sw[i]; i += 1
        t = fix.get(w['text'], w['text'])
        words.append({'text': t, 'start': w['start'], 'end': w['end']})
        if t[-1] in '.?!': nsent -= 1
    sp = ' '.join(w['text'] for w in words)
    shot = max([0] + [c for c in cuts if c <= words[0]['start']])
    lines.append({**l, 'spoken_text': sp, 'orig_start': words[0]['start'], 'orig_end': words[-1]['end'],
                  'start_frame': int(round(words[0]['start'] * fps)), 'end_frame': int(round(words[-1]['end'] * fps)),
                  'shot_start': shot, 'orig_words': words})
pauses = [{'after': a['id'], 'before': b['id'], 'start': a['orig_end'], 'end': b['orig_start'], 'dur': round(b['orig_start'] - a['orig_end'], 3)}
          for a, b in zip(lines, lines[1:])]
tl = {'episode': cfg['episode'], 'title': cfg['title'], 'fps': fps, 'frames': va['frames'], 'duration': cfg['duration'],
      'source': 'input/source.mov', 'cuts': cuts, 'lightning': cfg['lightning'], 'end_accent': cfg['end_accent'],
      'scenes': cfg['scenes'], 'text_decisions': cfg['text_decisions'], 'lines': lines, 'pauses': pauses}
json.dump(tl, open(f'{EP}/timeline.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
for l in lines: print(l['id'], l['character'], f"{l['orig_start']:.2f}-{l['orig_end']:.2f}", f"f{l['start_frame']}-{l['end_frame']}", l['spoken_text'])
