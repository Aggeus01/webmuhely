// Nyelvtan roviden: a vegigvezetes minden resz utan megall, es par feladat jon (az utolso a nehezebb).
// Igy derul ki, mi megy mar, es mit erdemes ujra megnezni. A kepernyo: views/gramsum_practice.js
import { hungarian, meaning, tokens } from './equation.js';
import { mixTasks } from './gramsum_mix.js';
import { RULE_LINES } from './gramsum_ten.js';
import { threeTask } from './gramsum_three.js';
import { MISTAKE_LINES, mistakeIn, mistakeOf } from './gramsum_mistakes.js';
import { randomItem, shuffle } from '../util.js';

// ezt mondja a tanar: az elso megallonal, a kesobbieknel, es a 12 igeido 1. reszenek vegen. A hang mappaja: sum-megallo
export const STOP_LINES = [
    '[[b:Most te jössz!]] Itt álljunk meg egy kicsit, és gyakoroljunk! Tipikus hiba, hogy azt hisszük, már értjük. Amikor valaki elmondja, minden könnyűnek tűnik. Aztán jön egy nehezebb feladat, és kiderül, hogy mégsem láttuk át annyira. Semmi baj, ebben is segítek! Megmutatom, mi megy már szépen, és mi nem még.',
    '[[b:Most te jössz!]] Álljunk meg megint, és próbáld ki! Most derül ki, mi megy már szépen.',
];
export const COACH_LINES = [...STOP_LINES, ...MISTAKE_LINES, ...RULE_LINES];

const MAX_PART = 5, MAX_PICKS = 3, MAX_WORDS = 11;
// egy ful reszei nevvel egyutt (kulon is valaszthatok): hany cella utan alljon meg a tanar. A harom idos soroknal harmasaval, a csoportoknal csoportonkent (a hosszut ketteosztva).
export function partsOf(tb, walk) {
    const pieces = tb.groups
        ? tb.groups.flatMap(g => { const n = g.rows.length, k = Math.ceil(n / MAX_PART); return Array.from({ length: k }, (_, i) => ({ size: Math.floor(n * (i + 1) / k) - Math.floor(n * i / k), name: g.name + (k > 1 ? ` ${i + 1}.` : '') })); })
        : Array.from({ length: walk.length / 3 }, (_, i) => ({ size: 3, name: tb.partNames?.[i] || tb.label }));
    let from = 0;
    return pieces.map(({ size, name }) => { const part = { from, to: from + size - 1, name }; from += size; return part; });
}

// ---------- a 12 igeido felepitese: mas ige, mas szemely, hogy ne lehessen a tablarol leolvasni ----------
const ROWS = ['simple', 'cont', 'perf', 'pc'], TIMES = ['past', 'pres', 'will'];
// A magyar mondatbol is ki kell derulnie, melyik igeido kell: "Takarítjuk a konyhát" onmagaban szokas is, es most is lehet.
// Ezert mindegyik kap egy idot vagy egy helyzetet: [magyar eleje, angol eleje, angol vege]
const FRAMES = {
    'simple-pres': ['Minden szombaton', '', 'every Saturday'], 'simple-past': ['Tegnap', '', 'yesterday'], 'simple-will': ['Holnap', '', 'tomorrow'],
    'cont-pres': ['Most', '', 'now'], 'cont-past': ['Tegnap hatkor', '', 'at six yesterday'], 'cont-will': ['Holnap hatkor', '', 'at six tomorrow'],
    'perf-pres': ['Kész is van,', '', ''], 'perf-past': ['Mire Anna hazaért,', 'When Anna came home,', ''], 'perf-will': ['Holnap hatra már', '', 'by six tomorrow'],
    'pc-pres': ['Már két órája', '', 'for two hours'], 'pc-past': ['Amikor Anna hazaért, már két órája', 'When Anna came home,', 'for two hours'], 'pc-will': ['Amikor Anna hazaér, már két órája', 'When Anna comes home,', 'for two hours'],
};
const keyOf = (s) => `${s.a}-${s.t}`, lower = (x) => x[0].toLowerCase() + x.slice(1);
// she csak ott van, ahol az alakja nem uj (jelenben cooks, has kellene), es Annaval sem lehet osszekeverni
const WITH_SHE = ['simple-past', 'simple-will', 'cont-past', 'cont-will', 'perf-will'];
const Sentence = (key) => { const [a, t] = key.split('-'); return { voice: 'act', t, a, w: randomItem(WITH_SHE.includes(key) ? [1, 2, 2, 3, 4] : [1, 3, 4]), v: randomItem([1, 2]), op: 0 }; };
// a motor sajat idohatarozoi (akkor, addigra, egy ideje) helyett a keret all, es nem kell a hangsulyos "ők" sem
const Ask = (s) => `${FRAMES[keyOf(s)][0]} ${lower(hungarian(s)).replace(/^(akkor|addigra) /, '').replace(/^(ők|ő) /, '').replace(/^(ők |ő )?(már )?egy ideje /, '')}`;
// egy mondat a feladat idohatarozojaval: a rossz valaszok is ugyanazt kapjak, igy az ido dont
const Words = (s, before) => tokens(s).map((t, i) => (i || !before ? t.x : lower(t.x)));
const Framed = (s, [, before, after]) => [before, ...Words(s, before), after].filter(Boolean).join(' ') + '.';
function Pick(entry, s, others) {
    const frame = FRAMES[entry.key];
    const choices = shuffle([s, ...others]), options = choices.map(x => Framed(x, frame));
    return { kind: 'pick', key: entry.key, ask: Ask(s), good: Framed(s, frame), why: meaning(s), options, mistake: (k) => mistakeOf(Words(choices[k]), Words(s), s) };
}
function Build(entry, s, others) {
    const frame = FRAMES[entry.key], words = Words(s, frame[1]), extra = [];
    for (const word of shuffle(others).flatMap(x => Words(x, frame[1]))) if (extra.length < 3 && !words.includes(word) && !extra.includes(word)) extra.push(word);
    return { kind: 'order', key: entry.key, ask: Ask(s), good: Framed(s, frame), before: frame[1], after: frame[2], words, tiles: shuffle([...words, ...extra]), mistake: (said) => mistakeOf(said, words, s), why: `${meaning(s)} A sorrend mindig ugyanaz: ki, segédigék, ige, a többi.` };
}
// a cella probamondata ket valasszal: itt a jelentes dont, nem a felepites
const TestPick = ({ key, cell: c }) => ({ kind: 'pick', key, ask: c.test[0], good: c.test[1], why: c.why, options: shuffle([c.test[1], c.test[2]]), mistake: () => mistakeIn(c.test[2]) });
function BuildTasks(entries) {
    const row = ROWS.indexOf(entries[0].key.split('-')[0]), mixed = shuffle(entries), last = randomItem(entries);
    const OtherTimes = (s) => TIMES.filter(t => t !== s.t).map(t => ({ ...s, t }));
    const OtherRows = (s) => shuffle(ROWS.slice(0, row)).slice(0, 2).map(a => ({ ...s, a }));   // csak amit mar vettunk
    const [a, , c] = mixed.map(e => Sentence(e.key)), hard = Sentence(last.key);
    // a "holnap hatra megírják" mellett a sima will is elmegy, ezert ott csak az idok kozul kell valasztani
    const three = entries.some(e => e.cell.three) ? [threeTask()] : [];
    return [Pick(mixed[0], a, OtherTimes(a)), TestPick(mixed[1]), ...three, Pick(mixed[2], c, row && mixed[2].key !== 'perf-will' ? OtherRows(c) : OtherTimes(c)), Build(last, hard, [...OtherTimes(hard), ...OtherRows(hard)])];
}
// ---------- a tobbi ful: a cellak probamondatai osszekeverve, a vegen egy egesz mondatot kell kirakni ----------
const Split = (en) => en.replace(/[.!?]+$/, '').split(' ');
const Single = (en) => !/[.!?] /.test(en) && Split(en).length <= MAX_WORDS && Split(en).length > 3;
function CellTasks(entries) {
    const picks = shuffle(entries).slice(0, MAX_PICKS).map(TestPick);
    const [hard] = shuffle(entries.filter(e => Single(e.cell.yes[0])));
    if (!hard) return picks;
    const [good, ask] = hard.cell.yes, words = Split(good);
    return [...picks, { kind: 'order', key: hard.key, ask, good, words, tiles: shuffle(words), mistake: () => 'order', why: hard.cell.why }];
}
export const tasksOf = (tb, entries) => (tb.id === 'ido' ? BuildTasks(entries) : tb.id === 'keveres' ? mixTasks(entries[0].key === tb.list[0].id) : CellTasks(entries));
