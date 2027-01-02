// A nyelvtan tanfolyam haladasa: melyik lepes nyitott, hany szazalek, mikor jon az ismetles, mentes es egyeztetes a szerverrel.
import * as store from './store.js';
import { logActivity } from './activity.js';
import { moduleById } from './modules.js';
import { kindsOf } from './data/gramgen.js';
import { COURSE_LEVELS, STAGES, MIN_ACC, STEPS, stepById, REVIEW_DAYS } from './data/course.js';
import { readJson } from './util.js';
import { myTopic } from './mypackages.js';

export const levelRank = (l) => Math.max(0, COURSE_LEVELS.indexOf(l));
export const today = () => store.localDay();
export const addDays = (d, n) => { const x = new Date(d + 'T12:00:00'); x.setDate(x.getDate() + n); return x.toISOString().slice(0, 10); };

// ---------- allapot (keszuleken reszletesen, a szerveren lepesenkent szazalekban) ----------
const Key = () => 'lp_course_v1_' + (store.currentUser()?.id || 'anon');
// a reszletes szabaly reszei (a <h4> cimek menten): a mentett haladas (s.g) ezekben szamol
export function ruleParts(html) {
    const parts = String(html || '').split(/(?=<h4[ >])/).map(x => x.trim()).filter(Boolean);
    if (parts.length > 1 && !/^<h4/.test(parts[0])) parts.splice(0, 2, parts[0] + '\n' + parts[1]);
    return parts.length ? parts : [''];
}
export const loadProgress = () => readJson(Key()) || { steps: {} };
export function saveProgress(st) { localStorage.setItem(Key(), JSON.stringify(st)); }
export const stepState = (st, id) => (st.steps[id] = st.steps[id] || { st: {}, done: null, test: false, rv: null });

// a lepes szakaszai (a feladatfajtak a temaktol fuggnek; tema nelkuli lepesnel a lecke sajat feladatai)
const kindCache = {};
export function stagesOf(step) {
    if (!step.topics) {
        const m = moduleById(step.lesson);
        const n = (m?.exercises || []).length;
        return [{ k: 'lesson', name: 'Gyakorlás', hu: 'A lecke feladatai keverve, amíg hibátlanul mennek.', goal: Math.max(12, n * 2) }];
    }
    const kinds = kindCache[step.id] || (kindCache[step.id] = kindsOf(step.topics));
    return STAGES.filter(s => s.k === 'mixed' || kinds.includes(s.k));
}
export const accuracy = (last) => (last && last.length ? last.filter(Boolean).length / last.length : 0);
export const stageDone = (rec, stage) => !!rec && rec.ok >= stage.goal && (rec.last || []).length >= Math.min(10, stage.goal) && accuracy(rec.last) >= MIN_ACC;
// egy szabad gyakorlo valasz beirasa a szakaszba; igaz, ha ezzel a szakasz most lett kesz
export function addAnswer(s, stage, good) {
    const r = s.st[stage.k] = s.st[stage.k] || { ok: 0, n: 0, last: [] };
    r.n++; if (good) r.ok++;
    r.last = [...(r.last || []), good].slice(-10);
    if (!stageDone(r, stage) || r.doneAt) return false;
    r.doneAt = today();
    return true;
}
export function reviewDue(s) { return !!(s?.done && s.rv?.next && s.rv.next <= today()); }
// elsajatitas szazalekban
export function pctOf(st, step) {
    const s = st.steps[step.id];
    if (!s) return 0;
    if (s.done || s.test) return reviewDue(s) ? 90 : 100;
    const stg = stagesOf(step);
    const sum = stg.reduce((a, g) => { const r = s.st[g.k]; if (!r) return a; const f = Math.min(1, r.ok / g.goal); return a + (stageDone(r, g) ? 1 : f * 0.95); }, 0);
    return Math.min(99, Math.round(100 * sum / stg.length));
}
// nyitva van-e a lepes: a sajat szintnel alacsonyabb szintek nyitva, kulonben az elozo lepesnek keszen kell lennie
export function isOpen(st, step, user) {
    if (!user || user.role !== 'student') return true;
    if (levelRank(step.level) < levelRank(user.level)) return true;
    if (st.free?.[step.id]) return true; // a rovid attekintesbol nyitotta meg
    const own = st.steps[step.id]; // amit mar elkezdett, az nyitva marad
    if (own && (own.done || own.test || own.ls || own.g || Object.keys(own.st || {}).length)) return true;
    const i = STEPS.indexOf(step);
    if (i === 0) return true;
    const prev = STEPS.slice(0, i).reverse().find(x => !x.late && myTopic(x.id));       // ami nincs a csomagjaban, az nem allithatja meg
    if (!prev) return true;
    const p = st.steps[prev.id];
    return !!(p && (p.done || p.test)) || levelRank(prev.level) < levelRank(user.level);
}
// a rovid attekintesbol (#/summary) barmelyik lecke megnyithato, es utana nyitva is marad
export function unlockStep(id) { const st = loadProgress(); st.free = { ...st.free, [id]: 1 }; saveProgress(st); }
// a szerverre a szazalekot mentjuk (mas eszkozon is latszik, a tanar is latja)
const sent = {};
export async function syncStep(st, step) {
    const p = pctOf(st, step);
    if (sent[step.id] != null && Math.abs(sent[step.id] - p) < 5 && p !== 100) return;
    sent[step.id] = p;
    try { await store.courseSave(step.id, p); } catch (e) { /* offline */ }
}
export async function mergeFromServer(st) {
    try {
        const srv = await store.courseList();
        for (const [id, p] of Object.entries(srv)) {
            if (!stepById(id)) continue; // az egyenlet lepeseit az equation.js kezeli
            sent[id] = p;
            const s = stepState(st, id);
            if (p >= 100 && !s.done && !s.test) { s.test = true; s.done = s.done || today(); s.rv = s.rv || { i: 0, next: addDays(today(), REVIEW_DAYS[0]) }; }
        }
        saveProgress(st);
    } catch (e) { /* */ }
}
// az 5 perces kor valaszai (js/views/quick.js) ugyanabba a haladasba szamitanak: answers = [{ kind: 'choice' | 'fill' | 'order', good }]
export async function addQuickAnswers(step, answers) {
    const st = loadProgress();
    await mergeFromServer(st);
    const s = stepState(st, step.id);
    if (s.done || s.test) return;
    // aki meg nem kezdte el a leckét, annak a lecke kesobb is a magyarazattal indul
    if (!Object.keys(s.st).length) s.quick = true;
    const stages = stagesOf(step);
    for (const a of answers) { const g = stages.find(x => x.k === a.kind); if (g) addAnswer(s, g, a.good); }
    saveProgress(st);
    // masik keszuleken lehet elorebb is: visszafele nem irunk
    if (pctOf(st, step) > (sent[step.id] || 0)) await syncStep(st, step);
}
// pontok a napi celhoz: 10 helyes valaszonkent
let pend = 0;
export function addPoint() { if (++pend >= 10) { pend = 0; logActivity('grammar', 5); } }
