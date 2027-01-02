// A szintfelmeres eredmenye: hol taroljuk, mit kovetkezik belole a napi tervre, es mennyit haladt azota a diak.
// Belepve a fiokhoz kotve marad (store.placementSave), a legujabb elol:
//   { level, date, points: 0-100 (js/levelhistory.js), start: az ajanlott elso lecke, review: [leckek], path: 'level' = a szintjen kezd | 'basics' = elobb az alapok }
// Belepes nelkul semmit nem mentunk: a vendeg csak megnezi az eredmenyet.
import * as store from './store.js';
import { esc, levelBadge } from './ui.js';
import { STEPS, stepById } from './data/course.js';
import { activeGoal, suggestExam } from './goal.js';
import { nextBasics } from './data/basics.js';
import { readJson, writeJson } from './util.js';
import { myTopic } from './mypackages.js';

const ASKED_KEY = 'lp_placement_asked';
const KEEP = 8;

export const placements = (user) => user?.placement || [];
export const lastPlacement = (user) => placements(user)[0] || null;
// a korabbiakbol csak az eredmeny kell; az elso mindig megmarad, ahhoz merjuk a haladast
export const addPlacement = async (user, rec) => {
    const older = placements(user).map(({ level, date, points }) => ({ level, date, points }));
    // aki rank bizta a vizsga szintjet, annak a celja is az uj eredmenyhez igazodik
    const goal = activeGoal(user);
    if (goal?.auto) await store.goalSave({ ...goal, level: suggestExam(rec.level) });
    return store.placementSave([rec, ...(older.length < KEEP ? older : [...older.slice(0, KEEP - 2), older.at(-1)])]);
};
// a valasztott ut (path) a legutobbi eredmenyhez
export const choosePath = (user, path) => {
    const [last, ...older] = placements(user);
    if (last && last.path !== path) return store.placementSave([{ ...last, path }, ...older]);
};

// a feltett kerdesek, hogy a kovetkezo felmeres masokkal kezdjen
export const askedBefore = () => readJson(ASKED_KEY) || [];
export const rememberAsked = (answers) => writeJson(ASKED_KEY, answers.map(a => a.q.q));

// ---------- mi jon ezutan, es hol tart ----------
const Done = (course, id) => (course[id] || 0) >= 100;

// a valasztott ut kovetkezo lepese a napi tervhez: az alapok kovetkezo resze, vagy az ajanlott elso lecke, amig nincs kesz
export function placementStart(user, course) {
    const last = lastPlacement(user);
    const basics = last?.path === 'basics' ? nextBasics(e => Done(course, e.id)) : null;
    if (basics) return basics;
    const step = last && last.level === user.level && stepById(last.start);
    return step && !Done(course, step.id) && myTopic(step.id) ? step : null;
}

// haladas a szinten: a szint nyelvtani leckei es amit a felmeres atnezesre ajanlott; to: eddig a szintig (alapbol a sajatja)
export function levelProgress(user, course, to = user.level) {
    const last = lastPlacement(user);
    const extra = last ? [last.start, ...(last.review || [])] : [];
    const steps = STEPS.filter(s => (s.level >= user.level && s.level <= to) || extra.includes(s.id));
    const pct = Math.round(steps.reduce((sum, s) => sum + Math.min(100, course[s.id] || 0), 0) / steps.length);
    return { pct, done: steps.filter(s => Done(course, s.id)).length, all: steps.length };
}

export const progressBar = (pct) => `<span class="lp-lv-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="Haladás a szinteden"><i style="width:${pct}%"></i></span>`;

// ---------- vekony sav a feladatok folott: a szinted es a haladasod ----------
const STUDY = /^\/(course|summary|gram|drill|m|listening|learn|verbs|hm|errors)(\/|$)/;
export async function drawLevelStrip(user, path) {
    const old = document.getElementById('lp_lv_strip');
    if (!lastPlacement(user) || !STUDY.test(path)) { old?.remove(); return; }
    let course;
    try { course = await store.courseList(); } catch (e) { return; }
    // kozben masik oldalra lephetett vagy kilephetett
    if (store.currentUser()?.id !== user.id || !STUDY.test(location.hash.slice(1))) return;
    const p = levelProgress(user, course);
    const strip = document.getElementById('lp_lv_strip') || document.createElement('a');
    strip.id = 'lp_lv_strip';
    strip.href = '#/placement';
    strip.title = 'A szintfelmérőd eredménye és a haladásod';
    strip.innerHTML = `${levelBadge(user.level)}<span>${p.done}/${p.all} lecke</span>${progressBar(p.pct)}<b>${esc(p.pct)}%</b>`;
    if (!strip.isConnected) document.getElementById('lp_main').before(strip);
}
