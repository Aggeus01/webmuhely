// A szavak magyarázata („Miért így?”) és a példamondat magyarul. Az általános szavaké szintenként egy fájl (a1.js … b2.js), a szakmai, utazós és más témák szavaié témánként egy (t/); csak az töltődik be, amelyik épp kell.
import { sharesMeaning } from '../../meaning.js';
import { cut, loadPath, plain } from '../index.js';
import { EXPLAINED_TOPICS } from './topics.js';

const FILES = { a1: () => import('./a1.js'), a2: () => import('./a2.js'), b1: () => import('./b1.js'), b2: () => import('./b2.js') };

// { szó: { why, exHu, ex?, gap? } } egy szinthez (a1 … b2) vagy egy témához
const loaded = {};
export function loadWhy(id) {
    return loaded[id] ??= (FILES[id] || (() => import(`./t/${id}.js`)))().then(({ LINES }) => new Map(LINES.trim().split('\n').map(line => {
        const [en, why, exHu, sentence] = line.split('|');
        return [en, { why, exHu, ...(sentence && { ex: plain(sentence), gap: cut(sentence) }) }];
    }))).catch(e => { delete loaded[id]; throw e; });
}

// Beleírja a szavakba a magyarázatukat. Bármelyik szó jöhet: a mai új szavak és a visszakérdezett régiek is;
// azonos alakú, de más jelentésű szó nem kap idegen magyarázatot. Ha nem töltődik be, a szó nélküle is tanulható.
export async function explain(words) {
    try {
        const byWord = new Map((await loadPath()).flatMap(s => s.words).map(w => [w.en, w]));
        await Promise.all(words.filter(w => !w.why).map(async (w) => {
            const own = byWord.get(w.en), general = own && sharesMeaning(own, w);
            if (general && own.stage === 'exam') return Object.assign(w, { why: own.why, exHu: own.exHu, ex: own.ex, gap: own.gap });
            if (general) return Object.assign(w, { ex: own.ex, gap: own.gap, ...(await loadWhy(own.stage)).get(w.en) });
            if (EXPLAINED_TOPICS.has(w.topic)) Object.assign(w, (await loadWhy(w.topic)).get(w.en));
        }));
    } catch (e) { console.error(e); }
    return words;
}
