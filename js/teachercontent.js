// Tanari tartalom: a tanarok altal irt tetelek (kozos bank, content_items) feldolgozasa es atalakitasa
// a modulok sajat formatumara. Egyszeru, sor alapu forrasformatumok, hogy telefonon is konnyu legyen irni:
//   Kerdes | *jo | rossz | rossz        -> feleletvalasztos (* = helyes)
//   Mondat ___ itt | =valasz / masik     -> kitoltos (minden elfogadhato valasz / jellel)
//   Allitas | igaz   (vagy: | hamis)     -> igaz/hamis
//   (utana opcionalisan: | ? magyarazat)
export function parseQuestions(src) {
    const out = [], errors = [];
    String(src || '').split('\n').forEach((raw, i) => {
        const line = raw.trim();
        if (!line || line.startsWith('//')) return;
        let parts = line.split('|').map(x => x.trim());
        let why = '';
        const wi = parts.findIndex(p => p.startsWith('?'));
        if (wi > 0) { why = parts[wi].slice(1).trim(); parts = parts.filter((_, k) => k !== wi); }
        const q = parts.shift();
        if (!q || !parts.length) { errors.push(`${i + 1}. sor: hiányzik a válasz („${line.slice(0, 40)}”)`); return; }
        if (parts.length === 1 && /^=/.test(parts[0])) {
            const a = parts[0].slice(1).split('/').map(x => x.trim()).filter(Boolean);
            if (!a.length) { errors.push(`${i + 1}. sor: üres válasz`); return; }
            out.push({ type: 'gap', q, a, why });
        } else if (parts.length === 1 && /^(igaz|hamis|true|false)$/i.test(parts[0])) {
            out.push({ type: 'tf', q, a: /^(igaz|true)$/i.test(parts[0]), why });
        } else {
            const a = parts.findIndex(p => p.startsWith('*'));
            if (a < 0) { errors.push(`${i + 1}. sor: jelöld *-gal a helyes választ`); return; }
            if (parts.length < 2) { errors.push(`${i + 1}. sor: legalább két lehetőség kell`); return; }
            out.push({ type: 'mc', q, o: parts.map(p => p.replace(/^\*/, '').trim()), a, why });
        }
    });
    return { items: out, errors };
}

// a meglevo AI-formatum (MockPartSchema items) es vissza
export const toAiItems = items => items.map(it => it.type === 'gap'
    ? { q: it.q, options: [], answer_index: -1, answers: it.a, explain_hu: it.why || '' }
    : it.type === 'tf'
        ? { q: it.q, options: ['True', 'False'], answer_index: it.a ? 0 : 1, answers: [], explain_hu: it.why || '' }
        : { q: it.q, options: it.o, answer_index: it.a, answers: [], explain_hu: it.why || '' });

// nyelvtani feladat a Grammar() nezet formatumara
export const toGrammarExercises = items => items.map(it => it.type === 'gap'
    ? { type: 'fill', q: it.q, a: it.a, hint: it.why || '' }
    : it.type === 'tf'
        ? { type: 'choice', q: it.q, options: ['True', 'False'], a: it.a ? 'True' : 'False' }
        : { type: 'choice', q: it.q, options: it.o, a: it.o[it.a] });

// parbeszed / monologus: "Nev: szoveg" sorok
export function parseScript(src) {
    const out = [];
    let last = 'Speaker';
    String(src || '').split('\n').forEach(raw => {
        const line = raw.trim();
        if (!line || line.startsWith('//')) return;
        const m = /^([A-Za-zÀ-ž][\w .'-]{0,30}):\s*(.+)$/.exec(line);
        if (m) { last = m[1].trim(); out.push({ speaker: last, line: m[2].trim() }); }
        else out.push({ speaker: last, line });
    });
    return out;
}

// szolista: "angol | magyar | példamondat" soronként (a kiejtést a gep adja, ha nincs)
export function parseWords(src) {
    return String(src || '').split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('//')).map(l => {
        const [en, hu = '', ex = '', ph = ''] = l.split('|').map(x => x.trim());
        return { en, hu, ex, ph };
    }).filter(w => w.en);
}

// reel drama: "## Helyszin" uj jelenet, "Nev: szoveg" sor, "Narrator: ..." narracio
const F_EMOJI = ['👩', '👩‍💼', '👵', '👧', '👩‍🍳', '👩‍🏫'], M_EMOJI = ['👨', '👨‍💼', '👴', '👦', '👨‍🍳', '🧔'];
const FEMALE = /^(anna|emma|sarah|lucy|kate|mary|julia|laura|sophie|olivia|amy|emily|helen|rachel|jane|lisa|grace|chloe|mia|zoe|eva|nora|claire|hannah|alice|ella|ruth|lily|mum|mother|woman|girl|queen|ms|mrs|miss)/i;
export function parseDrama(src) {
    const scenes = []; const names = [];
    String(src || '').split('\n').forEach(raw => {
        const line = raw.trim();
        if (!line || line.startsWith('//')) return;
        if (line.startsWith('##')) { scenes.push({ set: line.replace(/^#+\s*/, ''), lines: [] }); return; }
        if (!scenes.length) scenes.push({ set: '🎬', lines: [] });
        const m = /^([A-Za-zÀ-ž][\w .'-]{0,30}):\s*(.+)$/.exec(line);
        const who = m ? m[1].trim() : 'Narrator', text = m ? m[2].trim() : line;
        if (who !== 'Narrator' && !names.includes(who)) names.push(who);
        scenes[scenes.length - 1].lines.push([who, text]);
    });
    const cast = { Narrator: { g: 'f', e: '🎬' } };
    let fi = 0, mi = 0;
    names.forEach(n => { const f = FEMALE.test(n); cast[n] = { g: f ? 'f' : 'm', e: f ? F_EMOJI[fi++ % F_EMOJI.length] : M_EMOJI[mi++ % M_EMOJI.length] }; });
    return { scenes: scenes.filter(s => s.lines.length), cast };
}

// bankbol jovo reel tetel -> a Reels nezet formatuma
export function reelFromItem(it) {
    const d = it.data || {};
    const base = { id: 'tc-' + it.id, level: it.level, title: it.title, bg: d.bg || ['#343a40', '#111'], teacher: true };
    if (d.type === 'drama') { const p = parseDrama(d.src); return { ...base, type: 'drama', hook: d.hook || '', cast: p.cast, scenes: p.scenes, twist: d.twist || '', quiz: d.quiz || null, vocab: d.vocab || '' }; }
    if (d.type === 'mistakes') return { ...base, type: 'mistakes', items: String(d.src || '').split('\n').map(l => l.split('|').map(x => x.trim())).filter(x => x[0] && x[1]).map(([b, g, w]) => [b, g, w || '']) };
    return { ...base, type: d.type === 'idiom' ? 'idiom' : 'word', word: d.word || it.title, ph: d.ph || '', hu: d.hu || '', ex: String(d.ex || '').split('\n').map(x => x.trim()).filter(Boolean), note: d.note || '' };
}
