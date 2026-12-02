"""Replik başına yeni ElevenLabs TTS üretimi + otomatik telaffuz kontrolü + take seçimi (doğrudan API).

API anahtarı koda yazılmaz: ortam değişkeni ELEVENLABS_API_KEY ya da bulut ortamında ağ vekilinin eklediği anahtar kullanılır.
Her replik için `takes` kadar eleven_v3 take üretilir (dialogue/tts/takes/). Her take Scribe (scribe_v1, tur) ile
dinlenir: yanlış/eksik okunan kelime sayısı (telaffuz hatası) ve Scribe'ın akustik kelime zamanları alınır.
Seçim: önce telaffuz hatası en az olan, sonra orijinal dudak zamanlamasına en az esnetme gerektiren take.
Çıktı: dialogue/tts/Lxx.mp3 + dialogue/tts/picks.json (align_tts.py girişi) + dialogue/tts/takes/report.json
Kullanım: python3 gen_tts.py <episode_klasörü> <voice-profiles.json> [replik_id ...]"""
import sys, os, json, base64, re, math, shutil, unicodedata, urllib.request, uuid
EP, VP = sys.argv[1:3]; ONLY = set(sys.argv[3:])
KEY = os.environ.get('ELEVENLABS_API_KEY') or 'proxy-injected'
API = 'https://api.elevenlabs.io/v1'
ep = json.load(open(f'{EP}/episode.json', encoding='utf-8')); prof = json.load(open(VP, encoding='utf-8'))
tl = {l['id']: l for l in json.load(open(f'{EP}/timeline.json', encoding='utf-8'))['lines']}
TD = f'{EP}/dialogue/tts'; TK = f'{TD}/takes'; os.makedirs(TK, exist_ok=True)

def post(path, body=None, files=None):
    h = {'xi-api-key': KEY}
    if files:
        b = uuid.uuid4().hex; parts = []
        for k, v in body.items(): parts.append(f'--{b}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode())
        for k, (fn, data) in files.items():
            parts.append(f'--{b}\r\nContent-Disposition: form-data; name="{k}"; filename="{fn}"\r\nContent-Type: audio/mpeg\r\n\r\n'.encode() + data + b'\r\n')
        data = b''.join(parts) + f'--{b}--\r\n'.encode(); h['Content-Type'] = f'multipart/form-data; boundary={b}'
    else:
        data = json.dumps(body).encode(); h['Content-Type'] = 'application/json'
    req = urllib.request.Request(API + path, data=data, headers=h, method='POST')
    with urllib.request.urlopen(req, timeout=300) as r: return json.loads(r.read())

def norm(w): return re.sub(r'[^\wçğıöşüâîû]', '', unicodedata.normalize('NFC', w).replace('İ', 'i').replace('I', 'ı').lower())

def edit(a, b):  # kelime dizisi düzenleme mesafesi + hizalama
    n, m = len(a), len(b); D = [[0] * (m + 1) for _ in range(n + 1)]
    for i in range(n + 1): D[i][0] = i
    for j in range(m + 1): D[0][j] = j
    for i in range(1, n + 1):
        for j in range(1, m + 1):
            D[i][j] = min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + (a[i - 1] != b[j - 1]))
    return D[n][m]

def tts_words(al):
    """with-timestamps karakter hizalamasından [etiket] dışı kelimeler."""
    ch, st, en = al['characters'], al['character_start_times_seconds'], al['character_end_times_seconds']
    out, cur, s0, inb = [], '', None, False
    for c, a, b in zip(ch, st, en):
        if c == '[': inb = True
        if inb:
            if c == ']': inb = False
            continue
        if c.isspace():
            if cur: out.append([cur, s0, e0]); cur = ''
            continue
        if not cur: s0 = a
        cur += c; e0 = b
    if cur: out.append([cur, s0, e0])
    return [w for w in out if norm(w[0])]

report = {}; picks = json.load(open(f'{TD}/picks.json', encoding='utf-8')) if os.path.exists(f'{TD}/picks.json') else {'lines': {}}
picks.pop('base', None)
for L in ep['lines']:
    k = L['id']
    if ONLY and k not in ONLY: continue
    ch = L['character']; p = prof[ch]; t = p['tts']; o = tl[k]['orig_words']
    text = L['tts_prompt']; target = [norm(w) for w in re.sub(r'\[[^\]]*\]', ' ', text).split() if norm(w)]
    assert len(target) == len(o), (k, target)
    cands = []
    for i, stab in enumerate(t['take_stabilities']):
        body = {'text': text, 'model_id': t['model_id'], 'language_code': t.get('language', 'tr'),
                'voice_settings': {'stability': stab, 'similarity_boost': t['similarity_boost'], 'style': t.get('style', 0), 'use_speaker_boost': True}}
        r = post(f"/text-to-speech/{p['voice_id']}/with-timestamps?output_format=mp3_44100_192", body)
        fn = f'{TK}/{k}_t{i + 1}.mp3'; audio = base64.b64decode(r['audio_base64']); open(fn, 'wb').write(audio)
        s = post('/speech-to-text', {'model_id': 'scribe_v1', 'language_code': 'tur', 'timestamps_granularity': 'word', 'tag_audio_events': 'false'},
                 {'file': (os.path.basename(fn), audio)})
        heard = [w for w in s['words'] if w.get('type') == 'word' and norm(w['text'])]
        err = edit(target, [norm(w['text']) for w in heard])
        if len(heard) == len(o):  # Scribe akustik zamanları (orijinalle aynı ölçüm yöntemi)
            words = [[w['text'], w['start'], w['end']] for w in heard]; src = 'scribe'
        else:
            words = tts_words(r['normalized_alignment'] if r.get('normalized_alignment') else r['alignment']); src = 'tts_alignment'
            if len(words) != len(o): words = None
        cost = 9e9
        if words:  # dudak zamanlamasına uyum: kelime ve aralık süre oranlarının log farkı
            c = 0
            for j in range(len(o)):
                c += abs(math.log(max(.03, words[j][2] - words[j][1]) / max(.03, o[j]['end'] - o[j]['start'])))
            c += 2 * abs(math.log((words[-1][2] - words[0][1]) / (o[-1]['end'] - o[0]['start'])))
            cost = c / len(o)
        cands.append({'take': i + 1, 'stability': stab, 'file': fn, 'heard': s['text'], 'errors': err, 'timing_cost': round(cost, 3),
                      'words': words, 'word_source': src})
        print(k, f't{i + 1}', f'stab={stab}', 'hata', err, 'zaman', round(cost, 3), '|', s['text'])
    best = min(cands, key=lambda c: (c['errors'], c['timing_cost']))
    shutil.copy(best['file'], f'{TD}/{k}.mp3')
    picks['lines'][k] = {'voice': p['voice_name'].split(' - ')[0], 'voice_id': p['voice_id'], 'take': best['take'], 'prompt': text,
                         'stability': best['stability'], 'pronunciation_errors': best['errors'], 'heard': best['heard'],
                         'word_source': best['word_source'], 'words': best['words']}
    report[k] = cands
    json.dump(picks, open(f'{TD}/picks.json', 'w'), ensure_ascii=False, indent=1)
old = json.load(open(f'{TK}/report.json')) if os.path.exists(f'{TK}/report.json') else {}
old.update(report); json.dump(old, open(f'{TK}/report.json', 'w'), ensure_ascii=False, indent=1)
