// Kesz mondatok magyar forditassal, szint szerint (a Haztomb mondatos jatekahoz). Kulon mondatlista nincs: a tematikus
// szotar mondataibol, a kifejezesek es a sokjelentesu igek peldaibol es az utazos mondatokbol all ossze.
import { loadTopic } from './vocab/index.js';

// a szotar temai, amelyekben teljes mondatok is vannak; uj ilyen temat ide is fel kell venni
const TOPICS = 'mind feelphr weekend hairdresser neighbours talk introductions questions likes phone restaurant doctor pharmacy hotel inshop supermarket directions airport train interview opinions advice smalltalk invitations hosting apologies comfort requests permission reactions fillers recipe shopping market payments weatherphr carrental garage hungary classroom techhelp tickets police letters meetings presentations negotiation emails oralexam complaints customerservice travelproblems homerepair clock'.split(' ');
const MAX = 62;     // ennel hosszabb mondat telefonon mar nem fer ki

const Full = (en, hu) => /^[A-Z][^„”"]*[.?!]$/.test(en) && /^[A-ZÁÉÍÓÖŐÚÜŰ][^„”"]*[.?!]$/.test(hu) && !/\.\.|…|→| – /.test(en + hu)
    && en.length <= MAX && hu.length <= MAX && en.split(' ').length > 2;

const cache = new Map();
// { en, hu, ph, level, topic, ex, own }: own = a szotar sajat sora, igy az ismetlesbe is mehet
export function loadSentences(level) {
    if (!cache.has(level)) {
        const p = Load(level);
        cache.set(level, p);
        p.catch(() => cache.delete(level));
    }
    return cache.get(level);
}
async function Load(level) {
    const [{ loadAllPhrases }, { useOf }, { BASE_VERBS }, travel, gram, ...topics] = await Promise.all([import('./phrases/index.js'), import('./phrases/use.js'), import('./phrases/base.js'), import('./travel.js'), import('./gramsum_c1.js'), ...TOPICS.map(loadTopic)]);
    const out = [], seen = new Set();
    const Add = (s) => {
        const k = s.en.toLowerCase().replace(/[^a-z ]/g, '');
        if (s.level !== level || !s.hu || seen.has(k) || !Full(s.en, s.hu)) return;
        seen.add(k);
        out.push(s);
    };
    topics.flat().forEach(w => Add({ ...w, ex: '', own: true }));
    for (const p of await loadAllPhrases()) {
        Add({ en: p.ex || '', hu: p.exHu || '', ph: '', level: p.level, topic: p.topic, ex: '' });
        const u = useOf.get(p.en);
        if (u) Add({ en: u.ex, hu: u.exHu, ph: '', level: p.level, topic: p.topic, ex: '' });
    }
    for (const v of BASE_VERBS) for (const s of v.senses) Add({ en: s.ex, hu: s.exHu, ph: '', level: s.level, topic: v.v1, ex: '' });
    // az utazos mondatok a kezdoknek valok: a rovidebb A1, a hosszabb A2
    for (const s of travel.SENTENCES) Add({ en: s.en, hu: s.hu, ph: '', level: s.en.split(' ').length < 6 ? 'A1' : 'A2', topic: s.pattern.place.id, ex: '' });
    // a felso ket szinten a nyelvtani attekinto peldai is johetnek
    const Examples = (x) => (!x || typeof x !== 'object' ? [] : Array.isArray(x.ex) ? [x.ex] : Object.values(x).flatMap(Examples));
    for (const [l, g] of [['B2', gram.B2_GROUPS], ['C1', gram.C1_GROUPS]]) for (const [en, hu] of Examples(g)) Add({ en, hu, ph: '', level: l, topic: 'grammar', ex: '' });
    return out;
}
