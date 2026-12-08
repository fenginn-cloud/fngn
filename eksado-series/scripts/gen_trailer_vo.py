"""Fragman anlatıcı sesi: cümle başına 3 take (eleven_v4), Scribe telaffuz kontrolü, hedef süreye en yakın hatasız take.
API anahtarı koda yazılmaz (ortam değişkeni ya da ağ vekili).
Kullanım: python3 gen_trailer_vo.py <trailer_klasörü>  (trailer.json: voice_id, phrases[{id, text, say, target_s}])"""
import sys, os, json, base64, re, uuid, urllib.request, unicodedata, subprocess
D = sys.argv[1]; cfg = json.load(open(f'{D}/trailer.json', encoding='utf-8'))
KEY = os.environ.get('ELEVENLABS_API_KEY') or 'proxy-injected'; API = 'https://api.elevenlabs.io/v1'
ONLY = set(sys.argv[2:])
def post(path, body, files=None):
    h = {'xi-api-key': KEY}
    if files:
        b = uuid.uuid4().hex
        data = b''.join(f'--{b}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode() for k, v in body.items())
        data += f'--{b}\r\nContent-Disposition: form-data; name="file"; filename="a.mp3"\r\nContent-Type: audio/mpeg\r\n\r\n'.encode() + files + f'\r\n--{b}--\r\n'.encode()
        h['Content-Type'] = f'multipart/form-data; boundary={b}'
    else: data = json.dumps(body).encode(); h['Content-Type'] = 'application/json'
    return json.loads(urllib.request.urlopen(urllib.request.Request(API + path, data=data, headers=h), timeout=300).read())
norm = lambda w: re.sub(r'[^\wçğıöşüâîû]', '', unicodedata.normalize('NFC', w).replace('İ', 'i').replace('I', 'ı').lower())
def dur(fn):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', fn, '-af', 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse',
                          '-f', 'f32le', '-ac', '1', '-ar', '48000', '-'], capture_output=True).stdout
    return len(raw) / 4 / 48000
picks = json.load(open(f'{D}/vo/picks.json')) if os.path.exists(f'{D}/vo/picks.json') else {}
for p in cfg['phrases']:
    if ONLY and p['id'] not in ONLY: continue
    target = [norm(w) for w in p['text'].split() if norm(w)]; cands = []
    for i, st in enumerate([0.5, 0.45, 0.55]):
        r = post(f"/text-to-speech/{cfg['voice_id']}?output_format=mp3_44100_192",
                 {'text': p['say'], 'model_id': 'eleven_v4', 'language_code': 'tr',
                  'voice_settings': {'stability': st, 'similarity_boost': 0.8, 'style': 0, 'use_speaker_boost': True}}) if False else None
        req = urllib.request.Request(f"{API}/text-to-speech/{cfg['voice_id']}?output_format=mp3_44100_192",
            data=json.dumps({'text': p['say'], 'model_id': 'eleven_v4', 'language_code': 'tr',
                             'voice_settings': {'stability': st, 'similarity_boost': 0.8, 'style': 0, 'use_speaker_boost': True}}).encode(),
            headers={'xi-api-key': KEY, 'Content-Type': 'application/json'})
        audio = urllib.request.urlopen(req, timeout=300).read(); fn = f"{D}/takes/{p['id']}_t{i+1}.mp3"; open(fn, 'wb').write(audio)
        s = post('/speech-to-text', {'model_id': 'scribe_v1', 'language_code': 'tur', 'tag_audio_events': 'false'}, audio)
        heard = [norm(w['text']) for w in s['words'] if w.get('type') == 'word' and norm(w['text'])]
        n, m = len(target), len(heard); E = [[0]*(m+1) for _ in range(n+1)]
        for a in range(n+1): E[a][0] = a
        for b in range(m+1): E[0][b] = b
        for a in range(1, n+1):
            for b in range(1, m+1): E[a][b] = min(E[a-1][b]+1, E[a][b-1]+1, E[a-1][b-1]+(target[a-1] != heard[b-1]))
        d = dur(fn); cands.append({'take': i+1, 'stability': st, 'file': fn, 'heard': s['text'], 'errors': E[n][m], 'dur': round(d, 2)})
        print(p['id'], f't{i+1}', 'hata', E[n][m], 'süre', round(d, 2), 'hedef', p['target_s'], '|', s['text'])
    best = min(cands, key=lambda c: (c['errors'], abs(c['dur'] - p['target_s'])))
    import shutil; shutil.copy(best['file'], f"{D}/vo/{p['id']}.mp3")
    picks[p['id']] = {**best, 'say': p['say']}
    json.dump(picks, open(f'{D}/vo/picks.json', 'w'), ensure_ascii=False, indent=1)
