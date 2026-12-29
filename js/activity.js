// Napi aktivitas: pontok, sorozat (streak), napi terv, vizsgakeszultseg.
// A pontokat a store esemenyeibol szamoljuk (lecke kesz, szoismetles, gyakorlo), igy a tobbi oldalt nem kell modositani.
import * as store from './store.js';
import { moduleById, visibleModules, levelIndex } from './modules.js';
import { examsOf } from './data/exams.js';
import { LEVELS } from './data/content.js';
import { isDue } from './srs.js';
import { activeGoal, nextCourseStep, examPlanItem } from './goal.js';
import './sync.js';        // folytatas masik keszuleken
import { placementStart } from './placement.js';

export const DAILY_GOAL = 30;      // ennyi pont a napi cel
export const STREAK_MIN = 10;      // ennyi pont kell, hogy a nap beszamitson a sorozatba
const KIND_KEY = 'lp_day_kinds';

export function kindOf(moduleId) {
    const id = String(moduleId);
    if (id.startsWith('x-') || id.startsWith('xb-')) return 'exam';
    if (id.startsWith('drill-')) return 'drill';
    if (id.startsWith('verbs-')) return 'verbs';
    if (id.startsWith('listen-') || id.startsWith('l-') || id.startsWith('lg-') || id.startsWith('lx-')) return 'listening';
    if (id.startsWith('hm-')) return 'hunmistakes';
    if (id.startsWith('esc-')) return 'escape';
    if (id.startsWith('oral-')) return 'speaking';
    if (id === 'placement') return 'placement';
    const m = moduleById(id);
    return m ? m.type : 'other';
}
const POINTS = { exam: 20, drill: 5, verbs: 5, listening: 8, hunmistakes: 5, placement: 10, escape: 10, grammar: 10, reading: 10, writing: 12, speaking: 10, other: 5 };

// mai tevekenysegek fajtankent (ezen a keszuleken)
export function todayKinds() {
    let s; try { s = JSON.parse(localStorage.getItem(KIND_KEY)) || {}; } catch (e) { s = {}; }
    return s.day === store.localDay() && s.uid === (store.currentUser() || {}).id ? s.k || {} : {};
}
function AddKind(kind, n = 1) {
    const u = store.currentUser(); if (!u) return;
    const k = todayKinds();
    k[kind] = (k[kind] || 0) + n;
    localStorage.setItem(KIND_KEY, JSON.stringify({ day: store.localDay(), uid: u.id, k }));
}

async function Bump(kind, pts) {
    AddKind(kind);
    try { await store.dayBump(pts); } catch (e) { /* offline vagy nincs jog: nem baj */ }
    document.dispatchEvent(new CustomEvent('lp:activity', { detail: { kind } }));
}

// kozvetlen pontjovairas (pl. reels kviz), a store esemenyei nelkul
export function logActivity(kind, pts) { return Bump(kind, pts); }

export function initActivity() {
    document.addEventListener('lp:progress', e => {
        const id = String(e.detail.module_id);
        if (id.startsWith('day:')) return;
        const k = kindOf(id);
        Bump(k, POINTS[k] || 5);
    });
    document.addEventListener('lp:review', () => Bump('review', 1));
}

// ---------- sorozat ----------
export function streakInfo(days) {
    const map = new Map(days.map(d => [d.day, d.score]));
    const today = store.localDay();
    const dayStr = off => { const d = new Date(); d.setDate(d.getDate() - off); return store.localDay(d); };
    let cur = 0, off = (map.get(today) || 0) >= STREAK_MIN ? 0 : 1;
    while ((map.get(dayStr(off)) || 0) >= STREAK_MIN) { cur++; off++; }
    // leghosszabb sorozat
    let best = 0, run = 0, prev = null;
    for (const d of days.filter(x => x.score >= STREAK_MIN)) {
        const dt = new Date(d.day + 'T12:00:00');
        run = prev && (dt - prev) / 86400000 < 1.5 ? run + 1 : 1;
        best = Math.max(best, run); prev = dt;
    }
    const week = Array.from({ length: 7 }, (_, i) => { const ds = dayStr(6 - i); return { day: ds, score: map.get(ds) || 0 }; });
    return { current: cur, best: Math.max(best, cur), today: map.get(today) || 0, week };
}

// ---------- napi terv ----------
// mas modulok (hallas, magyar hibak) ide regisztralhatnak sajat javaslatot
const SOURCES = [];
export function registerPlanSource(fn) { SOURCES.push(fn); }

function DayNumber() { return Math.floor(new Date(store.localDay() + 'T12:00:00').getTime() / 86400000); }
const TodayDone = (progress, pred) => progress.some(p => store.localDay(new Date(p.completed_at)) === store.localDay() && pred(p));

export function buildPlan(ctx) {
    const { user, gloss, progress, assignments } = ctx;
    const kinds = todayKinds();
    const done = new Map(progress.map(p => [p.module_id, p.score]));
    const visible = visibleModules(user, assignments);
    const goal = activeGoal(user);
    const items = [];
    // 1. tanar altal kiosztott, meg kesz nincs
    const hwOpen = assignments.map(a => ({ a, m: moduleById(a.module_id), p: progress.find(p => p.module_id === a.module_id) }))
        .filter(x => x.m && !(x.p && new Date(x.p.completed_at) >= new Date(new Date(x.a.created_at).getTime() - 60000)))
        .sort((x, y) => String(x.a.due_at || '9').localeCompare(String(y.a.due_at || '9')));
    const hw = hwOpen[0];
    if (hw) items.push({ id: 'hw', icon: 'fa-thumbtack', title: 'Házi feladat' + (hwOpen.length > 1 ? ` (+${hwOpen.length - 1})` : ''), sub: hw.m.title + (hw.a.due_at ? ` · határidő: ${new Date(hw.a.due_at).toLocaleDateString('hu-HU', { month: 'short', day: 'numeric' })}` : ''), href: hw.m.href || `#/m/${hw.m.id}`, min: 15, done: false });
    // 2. szoismetles
    const due = gloss.filter(isDue).length;
    if (due || kinds.review) items.push({ id: 'review', icon: 'fa-repeat', title: 'Szóismétlés', sub: due ? `${due} szó vár rád` : 'Minden esedékes szó kész', href: '#/review', min: Math.min(15, Math.max(3, Math.ceil(due / 3))), done: !due || (kinds.review || 0) >= Math.min(due + (kinds.review || 0), 10) });
    // 3. uj nyelvtani lecke (vagy a mai, ha mar kesz)
    const gToday = progress.find(p => store.localDay(new Date(p.completed_at)) === store.localDay() && kindOf(p.module_id) === 'grammar');
    // a szintfelmero utan valasztott ut jon; akinek van celja, annak utana a tanfolyam kovetkezo lepese, a sajat szintjetol indulva
    const step = !user.only_assigned && ctx.course ? placementStart(user, ctx.course) || (goal ? nextCourseStep(user.level, ctx.course) : null) : null;
    const next = gToday ? moduleById(gToday.module_id) : visible.find(m => m.type === 'grammar' && !done.has(m.id));
    if (step) items.push({ id: 'lesson', icon: 'fa-spell-check', title: 'Nyelvtan', sub: step.title, href: `#/course/${step.id}`, min: 15, done: !!gToday || (kinds.grammar || 0) > 0 });
    else if (next) items.push({ id: 'lesson', icon: 'fa-spell-check', title: 'Nyelvtani lecke', sub: next.title, href: `#/m/${next.id}`, min: 15, done: !!gToday });
    // vizsgafeladat a celvizsgahoz
    const ex = examPlanItem(goal, user, progress, kinds);
    if (ex) items.push(ex);
    // 4. tobbi forras (hallas, magyar hibak...)
    for (const fn of SOURCES) { try { const it = fn(ctx, kinds); if (it) items.push(it); } catch (e) { /* */ } }
    // 5. olvasas a sajat szinten, naponta mas
    const rToday = progress.find(p => store.localDay(new Date(p.completed_at)) === store.localDay() && kindOf(p.module_id) === 'reading');
    const reads = visible.filter(m => m.type === 'reading' && m.level === user.level && !done.has(m.id));
    const r = rToday ? moduleById(rToday.module_id) : reads[DayNumber() % Math.max(1, reads.length)];
    if (r) items.push({ id: 'reading', icon: 'fa-book-open', title: 'Olvasás', sub: r.title, href: `#/m/${r.id}`, min: 10, done: !!rToday });
    // 6. mondatgyakorlo, ha meg van hely
    if (items.length < 5) items.push({ id: 'drill', icon: 'fa-infinity', title: 'Mondatgyakorló', sub: '10 mondat', href: '#/drill', min: 5, done: (kinds.drill || 0) >= 1 });
    return items.slice(0, 5);
}

// ---------- vizsgakeszultseg ----------
export const EXAM_FAMILIES = ['LanguageCert', 'ECL', 'Origó', 'BME', 'Cambridge'];
const VOCAB_TARGET = { A1: 150, A2: 400, B1: 800, B2: 1500, C1: 2500 };

export function examsFor(family, level) { return examsOf(family, level); }

// 50% probavizsga, 25% nyelvtan, 15% szokincs, 10% olvasas/iras gyakorlat a szinten
export function readiness(family, level, ctx) {
    const { progress, gloss } = ctx;
    const score = new Map(progress.map(p => [p.module_id, p.score]));
    // ha ennek a vizsganak nincs meg probavizsgaja ezen a szinten, a tobbi resz aranyosan szamit
    const exams = examsFor(family, level);
    const mock = exams.length ? Math.max(0, ...exams.map(e => score.get(e.id) || 0)) : null;
    const gram = (ctx.modules || []).filter(m => m.type === 'grammar' && levelIndex(m.level) <= levelIndex(level));
    const gramPct = gram.length ? gram.reduce((a, m) => a + (score.get(m.id) || 0), 0) / gram.length : 0;
    const learned = gloss.filter(g => (g.box || 0) >= 2).length;
    const vocabPct = Math.min(100, learned / VOCAB_TARGET[level] * 100);
    const practiced = (ctx.modules || []).filter(m => ['reading', 'writing', 'listening'].includes(m.type) && m.level === level && score.has(m.id)).length
        + Math.min(3, [...score.keys()].filter(k => String(k).startsWith('lg-' + level.toLowerCase() + '-')).length);
    const practicePct = Math.min(100, practiced / 6 * 100);
    const parts = [
        mock == null
            ? { k: 'Próbavizsga', pct: null, w: 0, tip: '', href: '#/exams', missing: true }
            : { k: 'Próbavizsga', pct: Math.round(mock), w: 50, tip: mock ? (mock < 60 ? 'Írd meg újra a próbavizsgát, és nézd át a hibáidat.' : '') : 'Írj egy próbavizsgát: ez mutatja meg legjobban, hol tartasz.', href: `#/exam/${(exams.find(e => !score.has(e.id)) || exams[0]).id}` },
        { k: 'Nyelvtan', pct: Math.round(gramPct), w: 25, tip: 'Végezd el a szintedig tartó nyelvtani leckéket.', href: '#/learn/grammar' },
        { k: 'Szókincs', pct: Math.round(vocabPct), w: 15, tip: `Gyűjts és ismételj szavakat (cél: ${VOCAB_TARGET[level]} megtanult szó).`, href: '#/review' },
        { k: 'Olvasás, írás, hallás', pct: Math.round(practicePct), w: 10, tip: `Olvass, hallgass és írj ${level} szintű feladatokat.`, href: '#/learn/reading' },
    ];
    const used = parts.filter(p => p.pct != null);
    const wsum = used.reduce((a, p) => a + p.w, 0);
    const pct = Math.round(used.reduce((a, p) => a + p.pct * p.w, 0) / wsum);
    const weakest = used.filter(p => p.pct < 85).sort((a, b) => (a.pct - 70) * a.w - (b.pct - 70) * b.w)[0];
    const label = pct >= 85 ? 'Készen állsz!' : pct >= 70 ? 'Majdnem kész' : pct >= 40 ? 'Jó úton jársz' : 'Még az elején';
    return { family, level, pct, parts, label, tip: weakest, examId: exams[0] ? exams[0].id : null, mock, noMock: mock == null };
}

export function targetLevel(user) {
    const saved = localStorage.getItem('lp_target_level');
    if (saved && LEVELS.includes(saved)) return saved;
    const g = activeGoal(user);
    if (g && g.plans && LEVELS.includes(g.level)) return g.level;
    const i = levelIndex(user.level);
    return LEVELS[Math.max(2, Math.min(4, i + 1))]; // alapbol a kovetkezo szint, legalabb B1
}
