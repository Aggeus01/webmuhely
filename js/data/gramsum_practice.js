// Nyelvtan roviden: a vegigvezetes minden resz utan megall, es par feladat jon (az utolso a nehezebb).
// Igy derul ki, mi megy mar, es mit erdemes ujra megnezni. A kepernyo: views/gramsum_practice.js
import { hungarian, meaning, tokens } from './equation.js';
import { mixTasks } from './gramsum_mix.js';
import { threeTask } from './gramsum_three.js';
import { MISTAKE_LINES, mistakeOf } from './gramsum_mistakes.js';
import { orderMistake } from './gramsum_order.js';
import { RETRY_LINES, STOP_LINES } from './gramsum_stops.js';
import { basicTasks } from './gramsum_basics.js';
import { barePick } from './gramsum_bare.js';
import { futureOrder, futurePick } from './gramsum_future.js';
import { spanOrder, spanPick } from './gramsum_span.js';
import { WORD_LINES } from './gramsum_words.js';
import { signTask } from './gramsum_signs.js';
import { MORE } from './gramsum_more.js';
import { makeFresh, markSeen, pickFresh } from '../freshtasks.js';
import { randomItem, shuffle } from '../util.js';

// Egy feladat another() fuggvenye ugyanarrol a szabalyrol ad masik mondatot: hiba utan azzal probalkozhat ujra a diak.
// minden, amit a tanar a megalloknal mond; a hang mappaja: sum-megallo
export const COACH_LINES = [...STOP_LINES, ...RETRY_LINES, ...MISTAKE_LINES, ...WORD_LINES];

const MAX_PART = 5, MAX_PICKS = 3, MAX_WORDS = 11, DRILL_ORDERS = 2;
// egy ful reszei nevvel egyutt (kulon is valaszthatok): hany cella utan alljon meg a tanar. A harom idos soroknal harmasaval, a csoportoknal csoportonkent (a hosszut ketteosztva).
export function partsOf(tb, walk) {
    const pieces = tb.groups
        ? tb.groups.flatMap(g => { const n = g.rows.length, k = Math.ceil(n / MAX_PART); return Array.from({ length: k }, (_, i) => ({ size: Math.floor(n * (i + 1) / k) - Math.floor(n * i / k), name: g.name + (k > 1 ? ` ${i + 1}.` : '') })); })
        : tb.list ? [{ size: walk.length, name: tb.label }]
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
const Sentence = (key) => { const [a, t] = key.split('-'); return makeFresh(() => ({ voice: 'act', t, a, w: randomItem(WITH_SHE.includes(key) ? [1, 2, 2, 3, 4] : [1, 3, 4]), v: randomItem([0, 1, 2]), op: 0 }), Ask); };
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
const OtherTimes = (s) => TIMES.filter(t => t !== s.t).map(t => ({ ...s, t }));
const OtherRows = (s) => shuffle(ROWS.slice(0, ROWS.indexOf(s.a))).slice(0, 2).map(a => ({ ...s, a }));   // csak amit mar vettunk
const PickOne = (entry, rivals) => { const s = Sentence(entry.key); return { ...Pick(entry, s, rivals(s)), another: () => PickOne(entry, rivals) }; };
const BuildOne = (entry) => { const s = Sentence(entry.key); return { ...Build(entry, s, [...OtherTimes(s), ...OtherRows(s)]), another: () => BuildOne(entry) }; };
// a "holnap hatra megírják" mellett a sima will is elmegy, ezert ott csak az idok kozul kell valasztani
const byRows = (entry) => !entry.key.startsWith('simple') && entry.key !== 'perf-will';
// again: ujramagyarazas utan jon, csak az elrontott cellakbol, es masfajta feladatokkal kezd
function BuildTasks(entries, again) {
    const mixed = shuffle(entries), three = entries.some(e => e.cell.three) ? [threeTask()] : [];
    const since = entries.find(e => e.key === 'pc-pres'), span = since ? [spanPick(since), spanOrder(since)] : [];     // for vagy since
    const will = entries.find(e => e.key === 'simple-will'), future = will ? [barePick(will), futurePick(will)] : [];     // will + szotari alak, es will vagy going to
    const basics = basicTasks(entries);
    if (again) { const [a, b = a] = mixed; return [signTask(a), BuildOne(a), ...basics, ...three, ...span, ...future, ...(will ? [futureOrder(will)] : []), signTask(b), BuildOne(b)]; }
    const [a, b, c] = mixed;
    return [PickOne(a, OtherTimes), signTask(b), PickOne(c, byRows(c) ? OtherRows : OtherTimes), ...basics, ...three, ...span, ...future, BuildOne(randomItem(entries))];
}
// ---------- a tobbi ful: a cellak probamondatai osszekeverve, a vegen egy egesz mondatot kell kirakni ----------
const Split = (en) => en.replace(/[.!?]+$/, '').split(' ');
const Single = (en) => !/[.!?] /.test(en) && Split(en).length <= MAX_WORDS && Split(en).length > 2;
// amelyik parnak ugyanaz a jelentese, vagy a magyarbol nem derul ki a kulonbseg, ott a ket ag kozott nem lehet valasztani
const SAME = ['alfront', 'hadi', 'desp', 'sosuch', 'tofv', 'redrel', 'shortv', 'rep', 'whatc'];
function PickCell(entry) {
    const { key, cell: c } = entry;
    const pairs = [c.test, ...(MORE[key] || [])].map(p => [...p, `wrong-${key}`]);
    if (!SAME.includes(key)) pairs.push([c.yes[1], c.yes[0], c.no[2], `meaning-${key}`]);
    const [ask, good, bad, mistake] = pickFresh(pairs, p => p[1]);
    return { kind: 'pick', key, ask, good, why: c.why, options: shuffle([good, bad]), mistake: () => mistake, another: () => PickCell(entry) };
}
function OrderCell(entry) {
    const { key, cell: c } = entry;
    const list = [[c.yes[1], c.yes[0]], c.test, ...(MORE[key] || []).filter(p => !p[3])].filter(([, en]) => Single(en));
    if (!list.length) return null;
    const [ask, good] = pickFresh(list, p => p[1]), words = Split(good);
    return { kind: 'order', key, ask, good, words, tiles: shuffle(words), mistake: (said) => orderMistake(key, said, words), another: () => (new Set(list.map(p => p[1])).size > 1 ? OrderCell : PickCell)(entry), why: c.why };
}
// az elso ket fulon a sok gyakorlas a cel: minden cellabol jon egy valasztos, es ket kirakos a vegen
function DrillTasks(entries) {
    return [...shuffle(entries).map(PickCell), ...shuffle(entries).slice(0, DRILL_ORDERS).map(OrderCell)];
}
// again: a sorrendesek jonnek elore, es keves cellanal is meglegyen a harom feladat
function CellTasks(entries, again) {
    const mixed = shuffle(entries);
    if (again) return [...mixed.slice(0, 2).map(OrderCell).filter(Boolean), ...[...mixed, ...mixed].slice(0, Math.min(MAX_PICKS, mixed.length + 1)).map(PickCell)];
    const picks = mixed.slice(0, MAX_PICKS).map(PickCell);
    for (const entry of shuffle(entries)) { const task = OrderCell(entry); if (task) return [...picks, task]; }
    return picks;
}
// hiba utan masik mondat ugyanarrol a szabalyrol
export function anotherOf(task) { markSeen(task.ask, task.good); return task.another(); }
// a tabla alatti proba masodik mondata, ha az elso nem sikerult
export const anotherPick = (tb, entry) => (entry.key === 'simple-will' ? futurePick(entry) : tb.id === 'ido' ? PickOne(entry, OtherTimes) : PickCell(entry));
export const tasksOf = (tb, entries, again = false) => (tb.id === 'ido' ? BuildTasks(entries, again) : tb.id === 'keveres' ? mixTasks(entries[0].key === tb.list[0].id) : ['szerk', 'alap'].includes(tb.id) && !again ? DrillTasks(entries) : CellTasks(entries, again));
