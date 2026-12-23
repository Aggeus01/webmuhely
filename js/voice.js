// Felolvasas tobb hanggal: brit / amerikai akcentus, ferfi / noi hang, sebesseg, mondatonkenti lejatszas.
// A hallas modul es a reels is ezt hasznalja. A bongeszo sajat hangjait valasztja (Web Speech API).
const FEMALE = /female|woman|zira|hazel|susan|libby|sonia|mia|maisie|kate|serena|stephanie|samantha|karen|moira|tessa|fiona|victoria|allison|ava|susan|joanna|kendra|kimberly|salli|amy|emma|aria|jenny|michelle|catherine|natasha|clara|nora|zoe|eva/i;
const MALE = /male|man\b|george|ryan|thomas|daniel|oliver|arthur|alfie|guy|david|mark|james|fred|alex|tom|aaron|matthew|justin|joey|brian|christopher|eric|roger|steffan|william|liam|guy/i;

export const ACCENTS = { GB: 'Brit', US: 'Amerikai' };

export function voicesFor(accent) {
    if (!('speechSynthesis' in window)) return [];
    const re = accent === 'US' ? /en[-_]US/i : /en[-_]GB/i;
    // a termeszetesebb hangok elore (Edge „Natural”, Android/Chrome Google)
    const nice = v => (/natural|neural|premium|enhanced/i.test(v.name) ? 0 : /google/i.test(v.name) ? 1 : 2);
    const all = [...speechSynthesis.getVoices()].sort((a, b) => nice(a) - nice(b));
    const vs = all.filter(v => re.test(v.lang));
    return vs.length ? vs : all.filter(v => /^en/i.test(v.lang));
}

function GenderOf(v) {
    const n = v.name.replace(/female/i, ' fem ');
    if (/female/i.test(v.name) || FEMALE.test(n)) return 'f';
    if (MALE.test(v.name)) return 'm';
    return '';
}

// beszelonkent mas hang: { nev: 'f'|'m' } -> { nev: {voice, pitch} }
export function castVoices(speakers, accent) {
    const vs = voicesFor(accent);
    const used = new Set();
    const cast = {};
    Object.entries(speakers).forEach(([name, g], i) => {
        let v = vs.find(x => GenderOf(x) === g && !used.has(x)) || vs.find(x => !used.has(x)) || vs[i % Math.max(1, vs.length)] || null;
        if (v) used.add(v);
        // ha nincs eleg kulon hang, a hangmagassaggal kulonboztetjuk meg
        const same = v && GenderOf(v) && GenderOf(v) !== g;
        cast[name] = { voice: v, pitch: same ? (g === 'f' ? 1.35 : 0.7) : (g === 'f' ? 1.05 : 0.95) + (i > 1 ? 0.12 : 0) };
    });
    return cast;
}

export function stopVoice() { if ('speechSynthesis' in window) speechSynthesis.cancel(); }

// egy mondat egy hanggal; Promise, ami a vegen teljesul
// onStart / onWord(szo, karakterpozicio) / onEnd: a beszelo avatar szajmozgasahoz
export function say(text, { voice = null, pitch = 1, rate = 0.95, accent = 'GB', onStart, onWord, onEnd } = {}) {
    return new Promise(resolve => {
        if (!('speechSynthesis' in window)) { resolve(); return; }
        const u = new SpeechSynthesisUtterance(text);
        u.lang = voice ? voice.lang : (accent === 'US' ? 'en-US' : 'en-GB');
        if (voice) u.voice = voice;
        u.pitch = pitch; u.rate = rate;
        let done = false;
        const end = () => { if (!done) { done = true; clearTimeout(t); onEnd && onEnd(); resolve(); } };
        u.onstart = () => onStart && onStart();
        u.onboundary = (e) => { if (onWord && (e.name === 'word' || !e.name)) { const rest = text.slice(e.charIndex); onWord((rest.match(/^[\w'’-]+/) || [''])[0], e.charIndex); } };
        // nehany bongeszo nem kuld onend-et: biztonsagi idozito
        const t = setTimeout(end, 2000 + text.length * 120 / rate);
        u.onend = end; u.onerror = end;
        speechSynthesis.speak(u);
    });
}

// sorok egymas utan; onLine(i) minden sor elott; a visszaadott fuggvennyel megallithato
export function playLines(lines, cast, { rate = 0.95, accent = 'GB', onLine, onEnd, from = 0, gap = 350 } = {}) {
    let stopped = false;
    stopVoice();
    (async () => {
        for (let i = from; i < lines.length; i++) {
            if (stopped) return;
            onLine && onLine(i);
            const [who, text] = lines[i];
            const c = cast[who] || {};
            await say(text, { voice: c.voice, pitch: c.pitch, rate, accent });
            if (stopped) return;
            await new Promise(r => setTimeout(r, gap));
        }
        if (!stopped) onEnd && onEnd();
    })();
    return () => { stopped = true; stopVoice(); };
}

// a hangok listaja nehany bongeszoben kesve toltodik be
export function voicesReady() {
    return new Promise(resolve => {
        if (!('speechSynthesis' in window)) { resolve(); return; }
        if (speechSynthesis.getVoices().length) { resolve(); return; }
        const h = () => { speechSynthesis.removeEventListener('voiceschanged', h); resolve(); };
        speechSynthesis.addEventListener('voiceschanged', h);
        setTimeout(resolve, 1500);
    });
}
