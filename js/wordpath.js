// Szótanulás a középfokig: hány szó jut egy napra, melyik szavak jönnek, és milyen sorrendben kérdezünk. Képernyők: js/views/quick.js (tempó, 5 és 10 perces kör), dailywords.js (a mai szavak).
// Az út szavait a js/data/vocab/path/ adja, a megtanult szavak a témákkal közös ismétlőben vannak (lp_vocab_srs, js/views/vocab.js).
import * as store from './store.js';
import { goalPack } from './data/vocab/path/goalwords.js';
import { loadPath, lessonText, STAGES } from './data/vocab/path/index.js';
import { bareWord, sharesMeaning } from './data/vocab/meaning.js';
import { DueWords, wordProgress } from './views/vocab.js';
import { activeGoal } from './goal.js';
import { readJson, shuffle, writeJson } from './util.js';

export const PACES = [3, 4, 5, 6, 10];      // ennyi új szó választható egy napra
const STEPS = [1, 2, ...PACES];             // aki kihagy, annak ezeken lépünk vissza, akár egyetlen szóig
const SKIPPED = 2, STEADY = 3;              // ennyi kihagyott naponként egy lépéssel kevesebb; ennyi egymás utáni nap után újra több
const START = { A1: 'a1', A2: 'a2' };       // B1-től a vizsgaszavakkal kezd, aki vizsgázni szeretne
const talkOnly = () => activeGoal(store.currentUser())?.plans === false;        // csak társalogni szeretne, vizsga nélkül

// ---------- tempó és a mai nap ----------
// { n: választott napi szószám, from: melyik szakasztól, last: az utolsó tanult nap, got: azon a napon ennyi új szó, pace: aznapi tempó, run: hány napja egyfolytában }
const Key = () => 'lp_wordpath_' + store.currentUser().id;
const dayNumber = (day) => Math.round(Date.parse(day + 'T12:00:00Z') / 864e5);

// az adott napra járó szószám: ha napokig kimaradt, kevesebb, hogy könnyű legyen visszatérni, aztán lassan vissza a választottig
export function paceOn(s, day) {
    if (!s.last) return s.n;
    const missed = dayNumber(day) - dayNumber(s.last) - 1, at = STEPS.indexOf(s.pace);
    if (missed >= SKIPPED) return STEPS[Math.max(0, at - Math.floor(missed / SKIPPED))];
    return missed === 0 && s.run >= STEADY && s.pace < s.n ? STEPS[at + 1] : s.pace;
}
// todo: ennyi új szó van még hátra mára; want: ennyit adunk a következő alkalommal
export function pathState() {
    const s = { n: 5, from: START[store.currentUser().level] || (talkOnly() ? 'a2' : 'exam'), ...readJson(Key()) }, day = store.localDay();
    const pace = paceOn(s, day), got = s.last === day ? s.got : 0, todo = Math.max(0, pace - got);
    return { ...s, pace, got, todo, want: todo || pace };
}
const save = (change) => writeJson(Key(), { ...readJson(Key()), ...change });
export const setPace = (n) => save({ n, pace: n, run: 0 });
export const setStart = (from) => save({ from });
// egy alkalom vége: words új szó lett meg
export function countToday(words) {
    const old = readJson(Key()) || {}, s = pathState(), day = store.localDay();
    const run = old.last === day ? s.run : old.last && dayNumber(day) - dayNumber(old.last) === 1 ? s.run + 1 : 1;
    save({ last: day, got: s.got + words, pace: s.pace, run });
}

export const minutesFor = (words) => Math.max(2, Math.round(words * 0.7 + 0.5));

// ---------- hol tart ----------
// a már gyakorolt szavak; ugyanaz a szó egy másik témából is számít, ha a jelentése közös
// box: csak az számít, ami legalább ebben a dobozban van; 1-től legutóbb helyesen tudta
function seenCheck(box = 0) {
    const seen = new Map();
    for (const { w, b } of wordProgress()) if (b >= box) { const k = bareWord(w.en); seen.set(k, [...(seen.get(k) || []), w]); }
    return (w) => (seen.get(bareWord(w.en)) || []).some(x => x.topic === w.topic || sharesMeaning(x, w));
}
// a megtanult szavak száma, és a következő kerek szám, ameddig a sikercsík tart
const MILESTONES = [5, 10, 25, 50, 75, 100, 150, 200, 300, 400, 500, 750, 1000, 1500, 2000, 2500, 3000];
export function milestone(done) {
    const next = MILESTONES.find(m => m > done) || done, reached = MILESTONES.findLast(m => m <= done) || 0;
    return { next, reached };
}
// a célhoz tartozó csomag (szakma, utazás, társalgás) azok nélkül, amelyeket a vizsgaszavak bővebben tanítanak; null, ha nincs ilyen cél
async function ownPack() {
    const [pack, path] = await Promise.all([goalPack(activeGoal(store.currentUser())), loadPath()]);
    if (!pack) return null;
    const exam = new Set(path.find(s => s.id === 'exam').words.map(w => bareWord(w.en)));
    return { ...pack, words: pack.words.filter(w => !exam.has(bareWord(w.en))) };
}
// minden szó, ami sorra kerülhet; elöl a célhoz tartozók
export async function allWords() {
    const [pack, path] = await Promise.all([ownPack(), loadPath()]);
    return [...(pack?.words || []), ...path.flatMap(s => s.words)];
}
// felváltva egy a célhoz, egy az útról: így a szakma mellett az alapszavak is haladnak
const alternate = (a, b) => Array.from({ length: Math.max(a.length, b.length) }, (_, i) => [a[i], b[i]]).flat().filter(Boolean);
// { own: { name, total, done, right } | null (a célhoz tartozó csomag), stages: [{ …, total, done, right }] (right: ennyit tudott legutóbb helyesen), left: ennyi szó van hátra a választott szakasztól, ahead: ezek a szavak, sorrendben }
export async function pathProgress(from = pathState().from) {
    const [path, pack] = await Promise.all([loadPath(), ownPack()]), seen = seenCheck(), right = seenCheck(1);
    const at = STAGES.findIndex(s => s.id === from);
    // társalgáshoz előbb a hétköznapi szavak kellenek, a vizsgaszavak csak a végén
    const rest = path.slice(at), order = talkOnly() && from !== 'exam' ? [...rest.filter(s => s.id !== 'exam'), ...rest.filter(s => s.id === 'exam')] : rest;
    const inPack = new Set(pack?.words.map(w => bareWord(w.en)));
    const ahead = alternate((pack?.words || []).filter(w => !seen(w)), order.flatMap(s => s.words).filter(w => !inPack.has(bareWord(w.en)) && !seen(w)));
    const count = (s) => ({ ...s, total: s.words.length, done: s.words.filter(seen).length, right: s.words.filter(right).length });
    const known = new Set([...path.flatMap(s => s.words), ...(pack?.words || [])].filter(seen).map(w => bareWord(w.en))).size;
    return { own: pack && count(pack), stages: path.map(count), ahead, left: ahead.length, known };
}
// mikor ér a végére ezzel a tempóval
export function finishDate(left, pace, start = new Date()) {
    const d = new Date(start);
    d.setDate(d.getDate() + Math.ceil(left / pace));
    return d;
}

// ---------- egy alkalom ----------
export const dueForToday = (n) => shuffle(DueWords()).slice(0, n < 5 ? 3 : 5);

// három jó megkülönböztethető rossz válasz a valódi mellé
export function meaningOptions(w, pool) {
    const others = [];
    for (const x of shuffle(pool)) if (others.length < 3 && ![w, ...others].some(y => y.hu === x.hu || bareWord(y.en) === bareWord(x.en) || sharesMeaning(x, y))) others.push(x);
    return shuffle([w, ...others]);
}

// Kérdések sorban: { t: 'due' | 'card' | 'pick' | 'recall' | 'text', w vagy lesson }.
// Új szó: hármasával megmutatjuk és felismeri, a végén mindet előhívja. Amit már tud, azt csak előhívatjuk.
export async function buildQueue(words, known, due) {
    const fresh = words.filter(w => !known.has(w)), queue = due.map(w => ({ t: 'due', w }));
    for (let i = 0; i < fresh.length;) {
        const size = fresh.length - i === 4 ? 2 : 3, group = fresh.slice(i, i + size);
        queue.push(...group.map(w => ({ t: 'card', w })), ...shuffle(group).map(w => ({ t: 'pick', w })));
        i += size;
    }
    queue.push(...shuffle(words).map(w => ({ t: 'recall', w })));
    // ha egy vizsgalecke mind az öt szava megvan, jöhet a szövege
    const seen = seenCheck(), exam = (await loadPath()).find(s => s.id === 'exam').words;
    for (const id of new Set(words.map(w => w.lesson).filter(Boolean)))
        if (exam.filter(w => w.lesson === id).every(w => words.includes(w) || seen(w))) queue.push({ t: 'text', lesson: id });
    return queue;
}

// az elrontott kérdés három másik után újra jön, de a szövegek elé
export function askAgain(queue, at, item) {
    const text = queue.findIndex((q, i) => i > at && q.t === 'text');
    queue.splice(Math.min(at + 4, text < 0 ? queue.length : text), 0, { ...item, again: true });
}

// jó-e a beírt szó: a mondatba illő alak kell, de a szótári alakot is elfogadjuk ('base'), az amerikai -ize írásmóddal együtt
const form = (s) => s.toLowerCase().replace(/[’`]/g, "'").replace(/\s+/g, ' ').trim().replace(/[.!?]+$/, '').replace(/iz(e[sd]?|ing)$/, 'is$1');
export function checkWord(w, typed) {
    const got = form(typed);
    if (got === form(w.gap?.hit || w.en)) return 'good';
    return got === form(w.en) || got === form(bareWord(w.en)) ? 'base' : 'bad';
}

// ---------- félbehagyott alkalom ----------
export function packSession({ words, known, due, queue, ...rest }) {
    return { ...rest, words: words.map(w => w.en), known: [...known].map(w => w.en), due: due.map(({ gap, ...w }) => w),
        queue: queue.map(({ w, ...q }) => ({ ...q, ...(w && { k: words.includes(w) ? words.indexOf(w) : -1 - due.indexOf(w) }) })) };
}
export async function unpackSession(saved) {
    const all = new Map((await allWords()).reverse().map(w => [w.en, w]));       // azonos szónál a célhoz tartozó marad
    const words = saved.words.map(en => all.get(en));
    if (words.some(w => !w) || saved.queue.some(q => q.lesson && !lessonText(q.lesson))) return null;       // azóta változott a szólista
    return { ...saved, words, known: new Set(saved.known.map(en => all.get(en))), queue: saved.queue.map(({ k, ...q }) => ({ ...q, ...(k != null && { w: k < 0 ? saved.due[-1 - k] : words[k] }) })) };
}
