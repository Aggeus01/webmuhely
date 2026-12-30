// Egy rovid (3, 5 vagy 10 perces) kor osszeallitasa: mely szavak, melyik nyelvtani falat es milyen kerdesek jonnek. A kepernyok: js/views/quick.js.
// Falat = a reszletes lecke (data/lessons) egy darabja: egy-ket rovid magyarazat es a hozza tartozo kerdes, utana par uj feladat ugyanarrol.
// Az allapot (hol tart a falatokban, melyik szotema jon) a keszuleken van, es a js/sync.js viszi at a masikra.
import * as store from './store.js';
import { lessonOf } from './data/lessons/index.js';
import { STEPS, stepById } from './data/course.js';
import { makeOne, exKind } from './data/gramgen.js';
import { VOCAB_TOPICS, loadTopic } from './data/vocab/index.js';
import { loadStep } from './data/vocab/top/index.js';
import { sharesMeaning } from './data/vocab/meaning.js';
import { nextCourseStep } from './goal.js';
import { placementStart } from './placement.js';
import { isDue } from './srs.js';
import { DueWords, SrsOf, Blank } from './views/vocab.js';
import { readJson, shuffle, writeJson } from './util.js';

// mennyi fer bele: fresh = uj szo, due = ismetles, parts = nyelvtani falat, tasks = uj feladat falatonkent
// a 3 perces korben csak szo van (parts: 0)
export const SIZES = {
    3: { fresh: 5, due: 3, parts: 0, tasks: 0, points: 6 },
    5: { fresh: 5, due: 3, parts: 1, tasks: 4, points: 10 },
    10: { fresh: 8, due: 5, parts: 2, tasks: 5, points: 20 },
};
// becsult ido kepernyonkent (mp), a visszajelzes elolvasasaval egyutt
const SECONDS = { card: 12, word: 9, rule: 25, ask: 14, task: 18 };
export const minutesLeft = (screens) => Math.max(1, Math.round(screens.reduce((sum, s) => sum + SECONDS[s.type], 0) / 60));


// ---------- allapot ----------
const Key = () => 'lp_quick_v1_' + store.currentUser().id;
const Load = () => ({ parts: {}, topic: 0, ...readJson(Key()) });
const Save = (state) => writeJson(Key(), state);

// ---------- nyelvtan ----------
// a lecke kepernyoi falatokra bontva: a kerdesek utan kovetkezo magyarazat mar uj falat
function partsOf(stepId) {
    const parts = [];
    let part = null;
    for (const s of lessonOf(stepId)?.screens || []) {
        if (s.t === 'say') {
            if (!part || part.asks.length) parts.push(part = { says: [], asks: [] });
            part.says.push(s);
        } else if (part && s.t !== 'machine') part.asks.push(s);
    }
    return parts;
}

// a kovetkezo falat: a diak sajat utjan (szintfelmero, cel, szint) a kovetkezo lecke, amelyet itt meg nem nezett vegig
function NextPart(user, course, seen) {
    const done = { ...course };
    for (const s of STEPS) if ((seen[s.id] || 0) >= partsOf(s.id).length) done[s.id] = 100;
    const own = placementStart(user, done);
    const step = own && lessonOf(own.id) ? own : nextCourseStep(user.level, done);
    if (step) return { step, no: seen[step.id] || 0, of: partsOf(step.id).length };
    // mindent latott mar: barmelyik lecke johet ujra
    const any = shuffle(STEPS)[0], of = partsOf(any.id).length;
    return { step: any, no: Math.floor(Math.random() * of), of };
}

// rovid, telefonon is gyorsan megvalaszolhato feladatok a lecke temajabol
function Tasks(step, n) {
    const kinds = ['choice', 'order', 'fill', 'choice', 'order'], out = [], had = new Set();
    let miss = 0;           // ami tul hosszu vagy mar volt; negy sikertelen probalkozas utan masik fajta jon
    while (out.length < n && miss < 80) {
        const ex = makeOne(step.topics, kinds[(out.length + Math.floor(miss / 4)) % kinds.length]);
        const answer = ex && String(Array.isArray(ex.a) ? ex.a[0] : ex.a);
        if (!ex || ex.long || (ex.type === 'fill' && answer.length > 22) || (ex.type === 'order' && answer.split(' ').length > 9) || had.has(ex.q + answer)) { miss++; continue; }
        had.add(ex.q + answer);
        out.push({ type: 'task', ex, kind: exKind(ex) });
    }
    return out;
}

// passed: a falat megy, legkozelebb a kovetkezo jon; kulonben ugyanez ujra (egy kimaradt falatot nem lepunk at)
export function partDone({ step, no }, passed) {
    const state = Load();
    if (!passed || no !== (state.parts[step.id] || 0)) return;
    state.parts[step.id] = no + 1;
    Save(state);
}

// ---------- szavak ----------
const TopicsAt = (level) => VOCAB_TOPICS.filter(t => (t.counts[level] || 0) >= 5);
const TOP = { id: 'top', name: 'A legfontosabb szavak', emoji: '⭐' };
// a masik tema gomb: a legfontosabb szavakrol a temakra valt, utana temarol temara
export function nextTopic() { const state = Load(); if (state.byTopic) state.topic++; else state.byTopic = true; Save(state); }
export function backToTop() { Save({ ...Load(), byTopic: false }); }

// uj szavak a 3000 leggyakoribbbol, a diak szintjen, gyakorisagi sorrendben; null, ha ezek mar elfogytak
async function FreshTopWords(level, n, own) {
    const all = (await Promise.all([0, 1, 2].map(loadStep))).flat().filter(w => w.level === level);
    const words = all.filter(w => !SrsOf(w) && !own.has(w.en.toLowerCase())).slice(0, n);
    return words.length === n ? { topic: TOP, words, all } : null;
}

// uj szavak: eloszor a leggyakoribbak; ha azok elfogytak, vagy a diak masik temat kert, akkor a soron levo temabol, ami meg sem a szokartyakon, sem a sajat szoszedetben nem volt; ha keves maradt, a kovetkezo temaval potoljuk
async function FreshWords(level, n, glossary) {
    const topics = TopicsAt(level), own = new Set(glossary.map(g => g.word.toLowerCase())), words = [], pool = [];
    const top = Load().byTopic ? null : await FreshTopWords(level, n, own).catch(() => null);
    if (top) return top;
    let topic = null, after = 0;        // after: hany temaval jarunk a soron levo utan
    for (let k = 0; k < topics.length && words.length < n; k++) {
        const t = topics[(Load().topic + after) % topics.length];
        const all = (await loadTopic(t.id)).filter(w => w.level === level);
        const fresh = all.filter(w => !SrsOf(w) && !own.has(w.en.toLowerCase()) && !words.some(x => x.en === w.en)).slice(0, n - words.length);
        if (fresh.length) { topic ||= t; words.push(...fresh); pool.push(...all); after++; }
        else if (topic) after++;
        else Save({ ...Load(), topic: Load().topic + 1 });       // ez a tema mar elfogyott
    }
    if (topic) return { topic, words, all: pool };
    // minden szot latott mar ezen a szinten: ujra a sajat temajabol
    const t = topics[Load().topic % topics.length], all = (await loadTopic(t.id)).filter(w => w.level === level);
    return { topic: t, words: shuffle(all).slice(0, n), all };
}

// esedekes ismetles: a sajat szoszedet (g) es a temak szavai
function dueWords(glossary) {
    const own = glossary.filter(g => isDue(g) && g.meaning).map(g => ({ en: g.word, hu: g.meaning, ph: g.phonetic || '', ex: g.example || '', emoji: '', g }));
    const had = new Set(own.map(w => w.en.toLowerCase()));
    return [...own, ...DueWords().filter(w => !had.has(w.en.toLowerCase()))];
}

const SameMeaning = (a, b) => a.en.toLowerCase() === b.en.toLowerCase() || sharesMeaning(a, b);
// mode: hu = angol szo, magyar valaszok; en = magyar szo, angol valaszok; gap = hianyzo szo a mondatban
function WordQuestion(w, mode, pool) {
    const gap = mode === 'gap' ? Blank(w) : null;
    const others = [];
    for (const x of shuffle(pool)) if (others.length < 3 && ![w, ...others].some(y => SameMeaning(x, y))) others.push(x);
    return { type: 'word', w, mode: mode === 'gap' && gap?.hit.toLowerCase() !== w.en.toLowerCase() ? 'en' : mode, gap: gap?.text, opts: shuffle([w, ...others]) };
}

// ---------- a kor ----------
// { topic, parts: [{ step, no, of }], fresh, screens: [{ type: 'card' | 'word' | 'rule' | 'ask' | 'task', … }] }
export async function buildRound(minutes, { words = true, grammar = true } = {}) {
    const size = SIZES[minutes], user = store.currentUser();
    const [glossary, course] = await Promise.all([store.glossaryList().catch(() => []), store.courseList().catch(() => ({}))]);
    const round = { minutes, topic: null, parts: [], fresh: [], screens: [] };
    const again = [];
    let tasks = size.tasks;
    if (words) {
        const { topic, words: fresh, all } = await FreshWords(user.level, size.fresh, glossary);
        round.topic = topic; round.fresh = fresh;
        const due = shuffle(dueWords(glossary)).slice(0, size.due);
        if (!due.length) tasks++;       // nincs mit ismetelni: tobb ido jut a nyelvtanra
        round.screens.push(...due.map(w => ({ ...WordQuestion(w, 'hu', all), last: true })));
        // eloszor megmutatjuk, rogton rakerdezunk, es a kor vegen megegyszer, mas formaban
        round.newWords = [...fresh.map(w => ({ type: 'card', w })), ...shuffle(fresh).map(w => WordQuestion(w, 'hu', all))];
        again.push(...shuffle(fresh).map((w, i) => ({ ...WordQuestion(w, i % 2 ? 'gap' : 'en', all), last: true })));
    }
    if (grammar && size.parts) {
        const seen = { ...Load().parts };
        for (let k = 0; k < size.parts; k++) {
            const part = NextPart(user, course, seen);
            seen[part.step.id] = part.no + 1;
            round.parts.push(part);
        }
    }
    round.screens.push(...(round.newWords || []));
    for (const part of round.parts) {
        const { says, asks } = partsOf(part.step.id)[part.no];
        const list = [{ type: 'rule', says }, ...asks.map(ask => ({ type: 'ask', ask })), ...Tasks(part.step, tasks)];
        round.screens.push(...list.map((s, i) => ({ ...s, part, rule: says[says.length - 1], partEnd: i === list.length - 1 })));
    }
    round.screens.push(...again);
    delete round.newWords;
    return round;
}

// felbehagyott kor mentese es visszaallitasa: egy szo tobb kepernyon is szerepel, ezert a szavak es a falatok kulon listaban vannak, a kepernyok a sorszamukat tudjak
export function packRound(round) {
    const words = [...new Set([...round.fresh, ...round.screens.flatMap(s => [s.w, ...(s.opts || [])]).filter(Boolean)])];
    const screens = round.screens.map(s => ({ ...s, w: s.w && words.indexOf(s.w), opts: s.opts?.map(w => words.indexOf(w)), part: s.part && round.parts.indexOf(s.part) }));
    return { minutes: round.minutes, words, fresh: round.fresh.length, parts: round.parts.map(p => ({ ...p, step: p.step.id })), screens };
}
export function unpackRound({ minutes, words, fresh, parts, screens }) {
    const own = parts.map(p => ({ ...p, step: stepById(p.step) }));
    if (own.some(p => !p.step)) return null;        // a lecke azota megszunt
    const back = screens.map(s => ({ ...s, ...(s.w != null && { w: words[s.w] }), ...(s.opts && { opts: s.opts.map(i => words[i]) }), ...(s.part != null && { part: own[s.part] }) }));
    return { minutes, fresh: words.slice(0, fresh), parts: own, screens: back, words };
}

// a kezdokepernyohoz es az ertesiteshez: mi jon a kovetkezo korben; n: ennyi uj szot mutat belole
export async function previewRound(n = 1) {
    const user = store.currentUser();
    const [glossary, course] = await Promise.all([store.glossaryList().catch(() => []), store.courseList().catch(() => ({}))]);
    const { topic, words } = await FreshWords(user.level, n, glossary);
    return { topic, words, part: NextPart(user, course, Load().parts), due: dueWords(glossary).length };
}
