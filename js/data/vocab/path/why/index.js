// A szavak magyarázata („Miért így?”) és a példamondat magyarul. Szintenként egy fájl (a1.js … b2.js), és csak az töltődik be, amelyik épp kell.
import { sharesMeaning } from '../../meaning.js';
import { cut, loadPath, plain } from '../index.js';

const FILES = { a1: () => import('./a1.js'), a2: () => import('./a2.js'), b1: () => import('./b1.js'), b2: () => import('./b2.js') };

// { szó: { why, exHu, ex?, gap? } } egy szakaszhoz
const loaded = {};
export function loadWhy(stage) {
    return loaded[stage] ??= FILES[stage]().then(({ LINES }) => new Map(LINES.trim().split('\n').map(line => {
        const [en, why, exHu, sentence] = line.split('|');
        return [en, { why, exHu, ...(sentence && { ex: plain(sentence), gap: cut(sentence) }) }];
    }))).catch(e => { delete loaded[stage]; throw e; });
}

// Beleírja a szavakba a magyarázatukat. Bármelyik szó jöhet: a mai új szavak és a visszakérdezett régiek is;
// azonos alakú, de más jelentésű szó nem kap idegen magyarázatot. Ha nem töltődik be, a szó nélküle is tanulható.
export async function explain(words) {
    try {
        const byWord = new Map((await loadPath()).flatMap(s => s.words).map(w => [w.en, w]));
        await Promise.all(words.filter(w => !w.why).map(async (w) => {
            const own = byWord.get(w.en);
            if (!own || !sharesMeaning(own, w)) return;
            const { why, exHu, ex, gap } = own.stage === 'exam' ? own : { ex: own.ex, gap: own.gap, ...(await loadWhy(own.stage)).get(w.en) };
            Object.assign(w, { why, exHu, ex, gap });
        }));
    } catch (e) { console.error(e); }
    return words;
}
