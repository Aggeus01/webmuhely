// Kifejezesek gyujtemenye. A jelentes, a kiejtes, a szint es az angol pelda a tematikus szokincsbol jon
// (js/data/vocab), igy semmi sincs ketszer felveve; itt a magyarazat van hozza. Uj kifejezes: eloszor a temafajlba
// kell egy sor, aztan ide a magyarazata a megfelelo csoport fajljaba (formatum: talk.js), es a helye a freq.js-be.
// Phrasal verbhoz eletszeru helyzet is kell a use.js-be, uj igehez alapjelentes a gloss.js-be.
import { loadTopic } from '../vocab/index.js';
import { freqOf } from './freq.js';

export const PHRASE_KINDS = [
    { id: 'talk', name: 'Beszélgetés' },
    { id: 'idioms', name: 'Szólások' },
    { id: 'combos', name: 'Szókapcsolatok' },
    { id: 'verbs', name: 'Phrasal verbs' },
];

// azonositashoz: kisbetu, zaro irasjel nelkul (a szoszedet kisbetuvel menti a szavakat)
export const phraseKey = (s) => String(s).toLowerCase().replace(/’/g, "'").replace(/[\s.,!?…]+$/, '').trim();

// a leggyakoribb van elol
const ByFreq = (a, b) => a.rank - b.rank;

const cache = new Map();
export function loadPhrases(kind) {
    if (!cache.has(kind)) {
        const p = Load(kind);
        cache.set(kind, p);
        p.catch(() => cache.delete(kind));
    }
    return cache.get(kind);
}

async function Load(kind) {
    const { RAW } = await import(`./${kind}.js`);
    const rows = [];
    let topic = '';
    for (const line of RAW.split('\n')) {
        const s = line.trim();
        if (!s) continue;
        if (s.startsWith('#')) { topic = s.slice(1).trim(); continue; }
        const [en, lit, why, exHu] = s.split('|').map(x => x.trim());
        rows.push({ en, lit, why, exHu, topic });
    }
    const topics = [...new Set(rows.map(r => r.topic))];
    const base = Object.fromEntries(await Promise.all(topics.map(async t => [t, new Map((await loadTopic(t)).map(w => [w.en, w]))])));
    return rows.filter(r => base[r.topic].has(r.en)).map(r => ({ ...base[r.topic].get(r.en), ...r, kind, ...freqOf(phraseKey(r.en)) })).sort(ByFreq);
}

export async function loadAllPhrases(kinds = PHRASE_KINDS.map(k => k.id)) {
    return (await Promise.all(kinds.map(loadPhrases))).flat().sort(ByFreq);
}
