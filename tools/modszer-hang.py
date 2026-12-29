"""A Londinium modszer bemutatojanak hangja: js/data/method.js szovegebol audio/modszer.mp3 es js/data/method_time.js.
Kell hozza: pip install supertonic faster-whisper soundfile scipy, valamint node es ffmpeg.
Futtatas a repo gyokerebol: python tools/modszer-hang.py [hang, pl. M1] [whisper modell]
Minden mondatbol tobb felvetel keszul, a beszedfelismero visszahallgatja, es a legerthetobb marad.
A kesz mondatok a gyorsitotarban maradnak (.cache/hang), igy egy atirt mondat utan csak azt gyartja ujra.
"""
import hashlib, json, os, re, subprocess, sys
from difflib import SequenceMatcher
import numpy as np, soundfile as sf
from scipy.signal import resample_poly

VOICE = sys.argv[1] if len(sys.argv) > 1 else 'M1'
ASR = sys.argv[2] if len(sys.argv) > 2 else 'small'
SHARD, OF = (int(x) for x in os.environ.get('RESZ', '0/1').split('/'))
TAKES, STEPS, FPS = 4, 20, 25
CACHE, OUT, TIMES = '.cache/hang', 'audio/modszer.mp3', 'js/data/method_time.js'
# rovid csend a mondatok, sorok es fejezetek kozott; EXTRA: ahol a tablan tortenik valami, ott tobb ido kell
GAP, GAP_LANG, GAP_LINE, GAP_CH = 0.3, 0.38, 0.6, 1.15
EXTRA = {('a1', 0): 0.15, ('b2', 1): 0.5, ('b4', 1): 0.5, ('c1', 0): 0.2, ('c4', 1): 1.6, ('q1', 1): 0.6, ('q2', 1): 0.4, ('e1', 1): 0.6, ('f4', 1): 1.6}
# kiejtesi segedlet a hangnak (a feliratban az eredeti marad)
SAY = {'Ott az -ed végződés.': 'Ott az é dé végződés.',
       'A LanguageCert vizsgán nincs nyelvtani teszt.': 'A lengvidzs szört vizsgán nincs nyelvtani teszt.',
       'Nulláról a B2, vagyis a középfok nagyjából ötszáz-hatszáz óra.': 'Nulláról a bé kettő, vagyis a középfok, nagyjából ötszáz-hatszáz óra.'}

js = "import('./js/data/method.js').then(m=>console.log(JSON.stringify(m.CHAPTERS.map(c=>c.lines.map(([id,t])=>[id,m.pieces(t)])))))"
chapters = json.loads(subprocess.run(['node', '--input-type=module', '-e', js.replace("import('./js", f"import('{os.getcwd()}/js")], capture_output=True, text=True, check=True).stdout)
os.makedirs(CACHE, exist_ok=True)
norm = lambda s: re.sub(r'[^\w ]', '', s.lower())
path = lambda p: f"{CACHE}/{VOICE}-{hashlib.sha1((p['lang'] + SAY.get(p['text'], p['text'])).encode()).hexdigest()[:12]}.wav"
todo = [p for c in chapters for _, ps in c for p in ps]
mine = [p for i, p in enumerate(todo) if i % OF == SHARD and not os.path.exists(path(p))]
if mine:
    from supertonic import TTS
    from faster_whisper import WhisperModel
    tts = TTS(); sr = tts.sample_rate; style = tts.get_voice_style(VOICE)
    asr = WhisperModel(ASR, device='cpu', compute_type='int8', cpu_threads=max(1, os.cpu_count() // OF))
    for p in mine:
        best = None
        for _ in range(TAKES):
            a = np.asarray(tts.synthesize(SAY.get(p['text'], p['text']), style, total_steps=STEPS, speed=1.0, lang=p['lang'])[0]).squeeze().astype('float32')
            loud = np.flatnonzero(np.abs(a) > 0.012)
            a = a[max(0, loud[0] - int(.03 * sr)): loud[-1] + int(.09 * sr)]
            heard = ' '.join(s.text for s in asr.transcribe(resample_poly(a, 160, sr // 100).astype('float32'), language=p['lang'], beam_size=2)[0])
            score = SequenceMatcher(None, norm(p['text']), norm(heard).strip()).ratio()
            if best is None or score > best[0] + 0.005: best = (score, a, heard)
            if score > 0.995: break
        sf.write(path(p), best[1], sr)
        print(f"{best[0]:.2f}  {p['text']}  |  {best[2].strip()}", flush=True)
if OF > 1: sys.exit()

parts, times, t, sr = [], {}, 0.4, sf.info(path(todo[0])).samplerate
parts.append(np.zeros(int(.4 * sr), 'float32'))
for ci, c in enumerate(chapters):
    for li, (lid, ps) in enumerate(c):
        times[lid] = []
        for i, p in enumerate(ps):
            a, _ = sf.read(path(p), dtype='float32')
            a = a * (0.09 / max(1e-4, np.sqrt((a[np.abs(a) > .01] ** 2).mean())))      # egyforma hangero
            n = int(.012 * sr); a[:n] *= np.linspace(0, 1, n); a[-n:] *= np.linspace(1, 0, n)
            t1 = t + len(a) / sr
            times[lid].append([round(t, 2), round(t1, 2)])
            last = i == len(ps) - 1
            gap = (GAP_CH if li == len(c) - 1 else GAP_LINE) if last else (GAP if ps[i + 1]['lang'] == p['lang'] else GAP_LANG)
            gap += EXTRA.get((lid, i), 0)
            parts += [a, np.zeros(int(gap * sr), 'float32')]
            t += (len(a) + int(gap * sr)) / sr
x = np.concatenate(parts)
sf.write(f'{CACHE}/teljes.wav', x, sr)
os.makedirs(os.path.dirname(OUT), exist_ok=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{CACHE}/teljes.wav', '-af', 'highpass=f=70,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=1.5,loudnorm=I=-16:TP=-1.5:LRA=8',
                '-ar', '44100', '-ac', '1', '-b:a', '96k', OUT], check=True)
h = sr // FPS
rms = np.array([np.sqrt((x[i:i + h] ** 2).mean()) for i in range(0, len(x), h)])
lev = np.clip(rms / np.percentile(rms[rms > .01], 92), 0, 1)
env = ''.join('0123456789abcdefghijklmnopqrstuvwxyz'[int(round(v * 35))] for v in lev)
ver = hashlib.sha1(open(OUT, 'rb').read()).hexdigest()[:8]
body = json.dumps({'file': f'{OUT}?v={ver}', 'dur': round(len(x) / sr, 2), 'fps': FPS, 'env': env, 'lines': times}, separators=(',', ':'))
open(TIMES, 'w').write('// Gepi fajl (tools/modszer-hang.py): a mondatok kezdete es vege masodpercben, env = hangero a szajmozgashoz.\nexport const METHOD_TIME = ' + body + ';\n')
print('kesz:', round(len(x) / sr, 1), 'mp,', os.path.getsize(OUT) // 1024, 'KB')
