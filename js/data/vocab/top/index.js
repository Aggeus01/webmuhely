// A 3000 legfontosabb (leggyakoribb) szo: harom lepcso, lepcsonkent 1000 szo, 50-es csomagokban. Oldal: #/vocab/top.
// A sorrend: order.js (tools/gyakori-szavak.py), a tobbi fajl: node js/data/vocab/count.mjs. Csak akkor toltodik be, ha kell.
import { COVER, STEP } from './cover.js';
import { parseVocab } from '../index.js';
import { bareWord } from '../meaning.js';

export { COVER, STEP };
export const PACK = 50;
export const PACKS_PER_STEP = STEP / PACK;
export const PACKS = COVER.length * PACKS_PER_STEP;
const LOAD = [() => import('./1.js'), () => import('./2.js'), () => import('./3.js')];

const loaded = [];
// step: 0, 1, 2. A szavak a sajat temajuk azonositojat viszik, igy a haladas kozos a temak oldalaval.
export async function loadStep(step) {
    if (loaded[step]) return loaded[step];
    const { RAW } = await LOAD[step]();
    const topics = RAW.split('\n').map(line => line.slice(line.lastIndexOf('|') + 1));
    return loaded[step] = parseVocab(RAW, '').map((w, i) => ({ ...w, topic: topics[i], step }));
}
// pack: 0-tol szamozva, vegig a harom lepcson
export async function loadPack(pack) {
    const words = await loadStep(Math.floor(pack / PACKS_PER_STEP)), from = (pack % PACKS_PER_STEP) * PACK;
    return words.slice(from, from + PACK);
}

// melyik lepcso szava a tema egy szava (0, 1, 2), vagy undefined, ha raer
export async function topicMarks(topicId) {
    const { MARKS } = await import('./marks.js');
    return new Map((MARKS[topicId] || []).flatMap((words, step) => words.split('|').filter(Boolean).map(en => [en, step])));
}
export async function topicMarkCounts() {
    const { MARKS } = await import('./marks.js');
    return Object.fromEntries(Object.entries(MARKS).map(([id, steps]) => [id, steps.flatMap(s => s.split('|').filter(Boolean)).length]));
}
// a szokartyahoz: hanyadik lepcsobe tartozik egy szo, jelentestol fuggetlenul (-1: nincs a 3000 kozott)
export async function stepOf(word) {
    const { ORDER } = await import('./order.js');
    const at = ORDER.indexOf(bareWord(word));
    return at < 0 ? -1 : Math.floor(at / STEP);
}
