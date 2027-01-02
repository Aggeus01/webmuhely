"""A nyelvtani leckek, a kifejezesek vegigvezetese es a Nyelvtan roviden oldal hangos magyarazata gepi hanggal: js/data/talks*.js, js/data/pairs/, js/data/phrases/walk.js es js/data/gramsum.js szovegebol mondatonkent egy mp3
(audio/lecke/<lepes>/<mondat-azonosito>.mp3) es a jegyzek (js/data/talk_ai.js). Ahol van sajat felvetel, az szol helyette.
Kell hozza: pip install supertonic faster-whisper soundfile scipy, valamint node es ffmpeg.
Futtatas a repo gyokerebol: python tools/lecke-hang.py [lepesek vesszovel, pl. ps,be,kif-get,sum-ido | all] [hang, pl. M1] [whisper modell]
Minden darabbol tobb felvetel keszul, a beszedfelismero visszahallgatja, es a legerthetobb marad.
A kesz darabok a gyorsitotarban maradnak (.cache/hang), igy egy atirt mondat utan csak azt gyartja ujra.
Tobb szalon: RESZ=0/2 es RESZ=1/2 kulon folyamatban, utana egy sima futtatas osszerakja.
"""
import hashlib, json, os, re, subprocess, sys
from difflib import SequenceMatcher
import numpy as np, soundfile as sf
from scipy.signal import resample_poly

STEPS_ARG = sys.argv[1] if len(sys.argv) > 1 else 'all'
VOICE = sys.argv[2] if len(sys.argv) > 2 else 'M1'
ASR = sys.argv[3] if len(sys.argv) > 3 else 'small'
SHARD, OF = (int(x) for x in os.environ.get('RESZ', '0/1').split('/'))
TAKES, TTS_STEPS = 4, 20
CACHE, OUTDIR, LIST = '.cache/hang', 'audio/lecke', 'js/data/talk_ai.js'
GAP, GAP_LANG = 0.3, 0.38
SLOW = 0.9  # az angol nyelvu magyarazat (en-...) kicsit lassabb, hogy a kezdo is kovesse
SAY = {}  # kiejtesi segedlet a hangnak (a feliratban az eredeti marad)
def Speakable(t):  # a hangmodell nem ismeri a magyar idezojeleket
    return t.translate({ord(c): None for c in '„”“«»'})

js = """
const R = '%s/js/';
const [t, b, c, p] = await Promise.all(['data/talks.js', 'data/talks_builders.js', 'data/talks_c1.js', 'talkparse.js'].map(f => import(R + f)));
const all = { ...t.TALKS, ...b.TALKS_B, ...c.TALKS_C1 };
const w = await import(R + 'data/phrases/walk.js');
Object.assign(all, (await import(R + 'data/pairs/index.js')).PAIR_TALKS);  // szoparok: to vagy for...
for (const [id, walk] of Object.entries(w.WALKS)) all[w.walkVoice(id)] = w.walkLines(walk);  // Kifejezesek, phrasal verbs
const pic = await import(R + 'data/picture.js');
all[pic.PICTURE_VOICE] = w.walkLines(pic.PICTURE_WALK);  // kepleiras vazlattal
const g = await import(R + 'data/gramsum.js');
for (const tb of g.TABLES) { const w = g.walkOf(tb); all['sum-' + tb.id] = [...w.map(x => g.talkLine(x)), ...w.map(x => '{' + g.sentence(x.cell) + '}')]; }  // Nyelvtan roviden: fulenkent, plusz a peldamondat a hangszoro gombhoz
all['sum-megallo'] = (await import(R + 'data/gramsum_practice.js')).COACH_LINES;  // amit a tanar gyakorlaskor mond
Object.assign(all, (await import(R + 'data/letterkit/talk.js')).LETTER_TALKS());  // leveliras: level-miert, level-<fajta>
all['level-gyakorlas'] = (await import(R + 'data/letterkit/practice_voice.js')).PRACTICE_LINES();  // amit a tanar gyakorlas kozben mond
const e = await import(R + 'data/gramsum_english/index.js'), out = {};
await e.loadEnglish(...e.ENGLISH_PARTS);
// a tanar angolul: ugyanazok a mondatok az angol parjukkal, kulon mappaban (en-<lepes>)
for (const [id, lines] of Object.entries(all)) {
    const said = [...new Set(p.Parse(lines).map(s => e.englishOf(p.spoken(s))).filter(Boolean))];
    if (id.startsWith('sum-') && said.length) out['en-' + id] = said.map(text => ({ key: p.segKey({ text }), parts: [{ lang: 'en', text }] }));
}
// levelirasnal ugyanigy; amit tobb fajtanal is elmond, az egyszer keszul el (en-level-shared)
const l = await import(R + 'data/letterkit/english/index.js'), folder = new URL('data/letterkit/english/', 'file://' + R), Voices = (text) => [...new Set(Object.values(text).filter(Boolean))].map(text => ({ key: p.segKey({ text }), parts: [{ lang: 'en', text }] }));
for (const id of ['level-shared', ...l.ENGLISH_LETTERS]) out['en-' + id] = Voices((await import(new URL(id.replace('level-', '') + '.js', folder))).TEXT);
for (const [id, lines] of Object.entries(all)) out[id] = p.Parse(lines).map(s => ({ key: p.segKey(s), parts: s.parts.filter(x => x.lang === 'hu' || x.lang === 'en').map(x => ({ lang: x.lang, text: x.text })) })).filter(s => s.parts.length);
console.log(JSON.stringify(out));
""" % os.getcwd()
steps = json.loads(subprocess.run(['node', '--input-type=module', '-e', js], capture_output=True, text=True, check=True).stdout)
want = list(steps) if STEPS_ARG == 'all' else STEPS_ARG.split(',')
os.makedirs(CACHE, exist_ok=True)
norm = lambda s: re.sub(r'[^\w ]', '', s.lower())
path = lambda p: f"{CACHE}/{VOICE}-{hashlib.sha1((p['lang'] + SAY.get(p['text'], p['text']) + ('' if p['speed'] == 1.0 else str(p['speed']))).encode()).hexdigest()[:12]}.wav"
todo, seen = [], set()
for sid in want:
    for s in steps[sid]:
        for p in s['parts']: p['speed'] = SLOW if sid.startswith('en-') else 1.0
        if os.path.exists(f"{OUTDIR}/{sid}/{s['key']}.mp3"): continue  # ez a mondat mar kesz
        for p in s['parts']:
            if path(p) not in seen: seen.add(path(p)); todo.append(p)
mine = [p for i, p in enumerate(todo) if i % OF == SHARD and not os.path.exists(path(p))]
if mine:
    from supertonic import TTS
    from faster_whisper import WhisperModel
    tts = TTS(intra_op_num_threads=max(1, os.cpu_count() // OF)); sr = tts.sample_rate; style = tts.get_voice_style(VOICE)
    asr = WhisperModel(ASR, device='cpu', compute_type='int8', cpu_threads=max(1, os.cpu_count() // OF))
    for n, p in enumerate(mine):
        best = None
        for _ in range(TAKES):
            a = np.asarray(tts.synthesize(Speakable(SAY.get(p['text'], p['text'])), style, total_steps=TTS_STEPS, speed=p['speed'], lang=p['lang'])[0]).squeeze().astype('float32')
            loud = np.flatnonzero(np.abs(a) > 0.012)
            if not len(loud): continue
            a = a[max(0, loud[0] - int(.03 * sr)): loud[-1] + int(.09 * sr)]
            heard = ' '.join(s.text for s in asr.transcribe(resample_poly(a, 160, sr // 100).astype('float32'), language=p['lang'], beam_size=2)[0])
            score = SequenceMatcher(None, norm(p['text']), norm(heard).strip()).ratio()
            if best is None or score > best[0] + 0.005: best = (score, a, heard)
            if score > 0.995: break
        sf.write(path(p), best[1], sr)
        print(f"{n + 1}/{len(mine)} {best[0]:.2f}  {p['text']}  |  {best[2].strip()}", flush=True)
if OF > 1: sys.exit()

# mondatonkent egy mp3: a darabok rovid szunettel, egyforma hangerovel
done = {}
if os.path.exists(LIST):
    m = re.search(r'TALK_AI = (\{.*\});', open(LIST).read())
    if m: done = {k: v.split(',') for k, v in json.loads(m.group(1)).items()}
for sid in want:
    os.makedirs(f'{OUTDIR}/{sid}', exist_ok=True)
    keys = []
    for s in steps[sid]:
        out = f"{OUTDIR}/{sid}/{s['key']}.mp3"
        keys.append(s['key'])
        if os.path.exists(out): continue
        sr = sf.info(path(s['parts'][0])).samplerate
        chunks = [np.zeros(int(.05 * sr), 'float32')]
        for i, p in enumerate(s['parts']):
            a, _ = sf.read(path(p), dtype='float32')
            a = a * (0.09 / max(1e-4, np.sqrt((a[np.abs(a) > .01] ** 2).mean())))
            k = int(.012 * sr); a[:k] *= np.linspace(0, 1, k); a[-k:] *= np.linspace(1, 0, k)
            chunks.append(a)
            if i < len(s['parts']) - 1: chunks.append(np.zeros(int((GAP if s['parts'][i + 1]['lang'] == p['lang'] else GAP_LANG) * sr), 'float32'))
        chunks.append(np.zeros(int(.1 * sr), 'float32'))
        sf.write(f'{CACHE}/mondat.wav', np.clip(np.concatenate(chunks), -1, 1), sr)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{CACHE}/mondat.wav', '-af', 'highpass=f=70,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=1.5,volume=1.6,alimiter=limit=0.9',
                        '-ar', '24000', '-ac', '1', '-b:a', '48k', out], check=True)
    # regi, mar nem hasznalt mondatok torlese
    for f in os.listdir(f'{OUTDIR}/{sid}'):
        if f[:-4] not in keys: os.remove(f'{OUTDIR}/{sid}/{f}')
    done[sid] = keys
body = json.dumps({k: ','.join(v) for k, v in sorted(done.items())}, separators=(',', ':'))
open(LIST, 'w').write('// Gepi fajl (tools/lecke-hang.py): leckenkent azok a mondatok, amelyekhez van gepi hang (audio/lecke/<lepes>/<kulcs>.mp3).\nexport const TALK_AI = ' + body + ';\n')
size = sum(os.path.getsize(os.path.join(d, f)) for d, _, fs in os.walk(OUTDIR) for f in fs)
print('kesz:', len(done), 'lecke,', size // 1024, 'KB osszesen')
