"""Final diyalogu Scribe (doğrudan API) ile dinleyip her kelimenin başlangıcını orijinal dudak zamanlamasıyla karşılaştırır.
--correct: ölçülen kaymaları dialogue/tts/sync_correction.json'a birikimli yazar (align_tts.py bir sonraki çalışmada uygular).
Çıktı: analysis/scribe_final_dialogue_words.json, analysis/sync_report.json, timeline.json (final_words, sync)
Kullanım: python3 measure_sync.py <episode_klasörü> [--correct]"""
import sys, os, json, subprocess, statistics, uuid, urllib.request
EP = sys.argv[1]; CORRECT = '--correct' in sys.argv
TTSDIR = next((a.split('=', 1)[1] for a in sys.argv[2:] if a.startswith('--tts=')), 'tts')
KEY = os.environ.get('ELEVENLABS_API_KEY') or 'proxy-injected'
tp = f'{EP}/timeline.json'; tl = json.load(open(tp, encoding='utf-8'))
mp3 = f'{EP}/analysis/final_dialogue_for_scribe.mp3'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f"{EP}/output/EKSADO_EP{tl['episode']:02d}_DIALOGUE.wav", '-ac', '1', '-b:a', '128k', mp3], check=True)
b = uuid.uuid4().hex; f = {'model_id': 'scribe_v1', 'language_code': 'tur', 'timestamps_granularity': 'word', 'tag_audio_events': 'false'}
body = b''.join(f'--{b}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode() for k, v in f.items())
body += f'--{b}\r\nContent-Disposition: form-data; name="file"; filename="d.mp3"\r\nContent-Type: audio/mpeg\r\n\r\n'.encode() + open(mp3, 'rb').read() + f'\r\n--{b}--\r\n'.encode()
req = urllib.request.Request('https://api.elevenlabs.io/v1/speech-to-text', data=body, method='POST',
                             headers={'xi-api-key': KEY, 'Content-Type': f'multipart/form-data; boundary={b}'})
s = json.loads(urllib.request.urlopen(req, timeout=300).read())
ws = [w for w in s['words'] if w.get('type') == 'word']
# sözsüz replikler (nonverbal: nefes, mırıltı) ölçülmez; o pencerede duyulan kelimeler atılır
NV = [(l['orig_start'] - .2, l['orig_end'] + .4) for l in tl['lines'] if l.get('nonverbal')]
ws = [w for w in ws if not any(a <= w['start'] <= b for a, b in NV)]
print('Scribe:', s['text'])
# unheard_words: Scribe'ın kelime saymadığı nidalar (ör. 'Hııı'); ölçülmez, ofset 0 kabul edilir
UH = lambda l: set(l.get('unheard_words', []))
n_exp = sum(len(l['orig_words']) - len(UH(l)) for l in tl['lines'] if not l.get('nonverbal')); assert len(ws) == n_exp, (len(ws), n_exp)
json.dump({'words': ws}, open(f'{EP}/analysis/scribe_final_dialogue_words.json', 'w'), ensure_ascii=False)
picks = json.load(open(f'{EP}/dialogue/{TTSDIR}/picks.json', encoding='utf-8'))['lines']
cp = f'{EP}/dialogue/{TTSDIR}/sync_correction.json'; corr = json.load(open(cp)) if os.path.exists(cp) else {'pass': 0}
i = 0; allo = []; rep = {}
for l in tl['lines']:
    if l.get('nonverbal'):
        l['dialogue_file'] = f"dialogue/lines/{l['id']}_{l['character']}.wav"; l['sync'] = {'nonverbal': True}; continue
    n = len(l['orig_words']); uh = UH(l); nh = n - len(uh); it = iter(ws[i:i + nh]); i += nh
    fw = [None if k in uh else next(it) for k in range(n)]
    ow = [o for k, o in enumerate(l['orig_words']) if k not in uh]
    offa = [None if a is None else round((a['start'] - o['start']) * 1000) for a, o in zip(fw, l['orig_words'])]
    fw = [a for a in fw if a is not None]; offs = [x for x in offa if x is not None]
    endo = round((fw[-1]['end'] - l['orig_end']) * 1000)
    l['final_words'] = [{'text': o.get('text'), 'heard': a['text'], 'start': a['start'], 'end': a['end']} for a, o in zip(fw, ow)]
    l['final_start'], l['final_end'] = fw[0]['start'], fw[-1]['end']
    pk = picks[l['id']]
    l['sync'] = {'method': f"ElevenLabs TTS {pk.get('model', 'eleven_v4')} (yeni seslendirme) + kelime düzeyinde Rubber Band zaman haritası",
                 'word_start_offsets_ms': offs, 'end_offset_ms': endo, 'max_abs_ms': max(map(abs, offs + [endo])),
                 'mean_ms': round(sum(offs) / len(offs), 1), 'max_abs_frames': round(max(map(abs, offs + [endo])) / 33.333, 2),
                 'voice': pk['voice'], 'tts_take': pk['take'], 'measurement': f"Scribe v1 API (20 ms), geçiş {corr.get('pass', 0) + 1}"}
    l['dialogue_file'] = f"dialogue/lines/{l['id']}_{l['character']}.wav"
    allo += offs + [endo]; rep[l['id']] = l['sync']
    print(l['id'], offs, 'son', endo, 'max', l['sync']['max_abs_ms'])
    if CORRECT:
        c = corr.get(l['id'], {'starts': [0] * n, 'end': 0})
        corr[l['id']] = {'starts': [a + (b_ or 0) for a, b_ in zip(c['starts'], offa)], 'end': c['end'] + endo}
summ = {'max_abs_ms': max(map(abs, allo)), 'mean_ms': round(statistics.mean(allo), 1), 'mean_abs_ms': round(statistics.mean(map(abs, allo)), 1),
        'within_1_frame': sum(abs(a) <= 34 for a in allo), 'within_2_frames': sum(abs(a) <= 67 for a in allo), 'anchors': len(allo)}
print(summ)
tl['sync_summary'] = summ; json.dump(tl, open(tp, 'w'), ensure_ascii=False, indent=1)
json.dump({'summary': summ, 'scribe_text': s['text'], 'lines': rep}, open(f'{EP}/analysis/sync_report.json', 'w'), ensure_ascii=False, indent=1)
if CORRECT:
    corr['pass'] = corr.get('pass', 0) + 1; corr['_note'] = 'Scribe ölçümlerinin birikimli toplamı (ms); align_tts.py çapaları bu kadar erkene alır'
    json.dump(corr, open(cp, 'w'), ensure_ascii=False, indent=1)
