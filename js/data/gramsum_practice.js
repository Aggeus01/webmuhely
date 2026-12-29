// Nyelvtan roviden: a vegigvezetes minden resz utan megall, es par feladat jon (az utolso a nehezebb).
// Igy derul ki, mi megy mar, es mit erdemes ujra megnezni. A kepernyo: views/gramsum_practice.js
import { english, hungarian, meaning, tokens } from './equation.js';
import { randomItem, shuffle } from '../util.js';

// ezt mondja a tanar: az elso megallonal, a kesobbieknel, es a 12 igeido 1. reszenek vegen. A hang mappaja: sum-megallo
export const STOP_LINES = [
    '[[b:Most te jössz!]] Itt álljunk meg egy kicsit, és gyakoroljunk! Tipikus hiba, hogy azt hisszük, már értjük. Amikor valaki elmondja, minden könnyűnek tűnik. Aztán jön egy nehezebb feladat, és kiderül, hogy mégsem láttuk át annyira. Semmi baj, ebben is segítek! Megmutatom, mi megy már szépen, és mi nem még.',
    '[[b:Most te jössz!]] Álljunk meg megint, és próbáld ki! Most derül ki, mi megy már szépen.',
    'Ennyi az egész: két csere. Most nézzük meg, melyik mikor kell!',
];

const MAX_PART = 5, MAX_PICKS = 3, MAX_WORDS = 11;
// egy ful reszei: hany cella utan alljon meg a tanar. A harom idos soroknal harmasaval, a csoportoknal csoportonkent (a hosszut ketteosztva).
export function partsOf(tb, walk) {
    const sizes = tb.groups
        ? tb.groups.flatMap(g => { const n = g.rows.length, k = Math.ceil(n / MAX_PART); return Array.from({ length: k }, (_, i) => Math.floor(n * (i + 1) / k) - Math.floor(n * i / k)); })
        : Array(walk.length / 3).fill(3);
    let from = 0;
    return sizes.map(n => { const part = { from, to: from + n - 1 }; from += n; return part; });
}

// ---------- a 12 igeido felepitese: mas ige, mas szemely, hogy ne lehessen a tablarol leolvasni ----------
const ROWS = ['simple', 'cont', 'perf', 'pc'], TIMES = ['past', 'pres', 'will'];
// jelenben nincs ő (cooks, has), mert azt itt meg nem vettuk
const Sentence = (key) => { const [a, t] = key.split('-'); return { voice: 'act', t, a, w: randomItem(t === 'pres' ? [1, 3, 4] : [1, 2, 3, 4]), v: randomItem([1, 2]), op: 0 }; };
const Pick = (entry, s, others) => ({ kind: 'pick', key: entry.key, ask: hungarian(s), good: english(s), why: meaning(s), options: shuffle([s, ...others].map(english)) });
function BuildTasks(entries) {
    const row = ROWS.indexOf(entries[0].key.split('-')[0]), [first, second, third] = shuffle(entries);
    const OtherTimes = (s) => TIMES.filter(t => t !== s.t).map(t => ({ ...s, t }));
    const OtherRows = (s) => shuffle(ROWS.slice(0, row)).slice(0, 2).map(a => ({ ...s, a }));   // csak amit mar vettunk
    const a = Sentence(first.key), b = Sentence(second.key), c = Sentence(third.key), hard = Sentence(randomItem(entries).key);
    const words = tokens(hard).map(t => t.x), extra = [];
    for (const s of shuffle([...OtherTimes(hard), ...OtherRows(hard)])) for (const t of tokens(s)) if (extra.length < 3 && !words.includes(t.x) && !extra.includes(t.x)) extra.push(t.x);
    return [Pick(first, a, OtherTimes(a)), Pick(second, b, OtherTimes(b)), Pick(third, c, row ? OtherRows(c) : OtherTimes(c)),
        { kind: 'order', key: entries.find(e => e.key === `${hard.a}-${hard.t}`).key, ask: hungarian(hard), good: english(hard), words, tiles: shuffle([...words, ...extra]), end: '.', why: meaning(hard) + ' A sorrend mindig ugyanaz: ki, segédigék, ige, a többi.' }];
}
// ---------- a tobbi ful: a cellak probamondatai osszekeverve, a vegen egy egesz mondatot kell kirakni ----------
const Words = (en) => en.replace(/[.!?]+$/, '').split(' ');
const Single = (en) => !/[.!?] /.test(en) && Words(en).length <= MAX_WORDS && Words(en).length > 3;
function CellTasks(entries) {
    const picks = shuffle(entries).slice(0, MAX_PICKS).map(({ key, cell: c }) => ({ kind: 'pick', key, ask: c.test[0], good: c.test[1], why: c.why, options: shuffle([c.test[1], c.test[2]]) }));
    const [hard] = shuffle(entries.filter(e => Single(e.cell.yes[0])));
    if (!hard) return picks;
    const [good, ask] = hard.cell.yes, words = Words(good);
    return [...picks, { kind: 'order', key: hard.key, ask, good, words, tiles: shuffle(words), end: good.at(-1), why: hard.cell.why }];
}
export const tasksOf = (tb, entries) => (tb.id === 'ido' ? BuildTasks(entries) : CellTasks(entries));
