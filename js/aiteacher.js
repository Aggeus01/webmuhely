// AI tanar: ha a diaknak nincs (meg) tanara, az oldal maga ad neki heti hazi feladatot a szintje, a nyelvtani
// haladasa es a hibai alapjan, kovetI, mi keszult el, es az AI segitovel heti visszajelzest kerhet.
// A heti csomag a bongeszoben marad (localStorage), igy egesz heten ugyanaz; AI-koltseg csak a visszajelzesnel van.
import * as store from './store.js';
import { registerPlanSource } from './activity.js';
import { MODULES, moduleById } from './modules.js';
import { STEPS } from './data/course.js';
import { HM_TOPICS } from './data/hunmistakes.js';
import { oralId } from './data/oral.js';
import { activeGoal } from './goal.js';
import { LG_PER_LEVEL } from './data/listengen.js';

const LVS = ['A1', 'A2', 'B1', 'B2', 'C1'];
// szintenkent a mondatgyakorlo temai
const DRILL_BY_LEVEL = { A1: ['present-simple', 'to-be', 'can'], A2: ['past-simple', 'present-continuous', 'future'], B1: ['present-perfect', 'cond1', 'past-continuous'], B2: ['cond2', 'past-perfect', 'pres-perf-cont'], C1: ['cond3', 'mixed', 'past-perfect'] };

const Pick = (a, seed) => a.length ? a[Math.abs(seed) % a.length] : null;
const Hash = (s) => { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) | 0; return h; };

export function hasTeacher(user) { return !!user?.teacher_id; }
// az AI tanar csak diaknak jar, akinek nincs tanara
export function aiTeacherFor(user) { return !!user && user.role === 'student' && !hasTeacher(user); }

// a het hetfoje (helyi ido), ISO nap
export function weekStart(d = new Date()) {
    const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    x.setDate(x.getDate() - ((x.getDay() + 6) % 7));
    return store.localDay(x);
}
const Key = (user, ws) => `lp_aiteacher_${user.id}_${ws}`;

// a heti feladatcsomag (elso megnyitaskor osszerakja, utana ugyanaz marad a het vegeig)
export function aiWeek(user, progress, course) {
    const ws = weekStart();
    try { const old = JSON.parse(localStorage.getItem(Key(user, ws))); if (old?.items?.length) return old; } catch (e) { /* */ }
    const lv = LVS.includes(user.level) ? user.level : 'A1', li = LVS.indexOf(lv);
    const done = new Set(progress.map(p => p.module_id));
    const seed = Hash(user.id + ws);
    const due = new Date(ws + 'T23:59:00'); due.setDate(due.getDate() + 6);
    const items = [];
    // 1. nyelvtan: a kovetkezo lepes a tanfolyamban
    const step = STEPS.find(s => (course[s.id] || 0) < 100 && LVS.indexOf(s.level) <= li) || STEPS.find(s => (course[s.id] || 0) < 100);
    if (step) items.push({ kind: 'course', id: 'course:' + step.id, step: step.id, start: course[step.id] || 0, icon: 'fa-spell-check', title: 'Nyelvtan: ' + step.title, href: '#/course/' + step.id,
        why: (course[step.id] || 0) ? `Itt tartasz most (${course[step.id]}%). Jussunk el legalább ${Math.min(100, (course[step.id] || 0) + 25)}%-ig.` : 'Ez a következő lépésed a nyelvtan tanfolyamban: olvasd el részenként, aztán gyakorold.' });
    // 2. olvasas a sajat szinten, amit meg nem olvasott
    const reads = MODULES.filter(m => m.type === 'reading' && m.level === lv && !done.has(m.id));
    const r = Pick(reads, seed);
    if (r) items.push({ kind: 'mod', id: r.id, icon: 'fa-book-open', title: 'Olvasás: ' + r.title, href: r.href || '#/m/' + r.id, why: 'Olvasd el, és válaszolj a kérdésekre. Az ismeretlen szavakra koppints, és tedd a szószedetedbe.' });
    // 3. hallas
    let lg = null;
    for (let k = 0; k < 40 && !lg; k++) { const id = `lg-${lv.toLowerCase()}-${String(1 + Math.abs(seed + k * 13) % LG_PER_LEVEL).padStart(3, '0')}`; if (!done.has(id)) lg = moduleById(id); }
    if (lg) items.push({ kind: 'mod', id: lg.id, icon: 'fa-headphones', title: lg.title, href: lg.href, why: 'Először csak hallgasd meg, aztán válaszolj. Lassíthatod is.' });
    // 4. iras: egy level a sajat szintjeig
    const wr = MODULES.filter(m => m.type === 'writing' && LVS.indexOf(m.level) <= li && !done.has(m.id));
    const w = Pick(wr, seed >> 3);
    if (w) items.push({ kind: 'mod', id: w.id, icon: 'fa-envelope-open-text', title: 'Írás: ' + w.title, href: w.href || '#/m/' + w.id, why: 'Írd meg, és kérd az AI javítását: megmutatja a hibáidat és a jobb megoldást.' });
    // 5. tipikus magyar hibak, a szintnek megfeleloen
    const hms = HM_TOPICS.filter(t => LVS.indexOf(t.level) <= li);
    const hm = Pick(hms, seed >> 5);
    if (hm) items.push({ kind: 'mod', id: 'hm-' + hm.id, icon: 'fa-flag', title: 'Magyar hibák: ' + hm.name, href: '#/hm/' + hm.id, why: 'Legalább 10 mondat. Ezt a hibát a magyarok nagyon gyakran elkövetik.' });
    // 6. mondatgyakorlo
    const dt = Pick(DRILL_BY_LEVEL[lv], seed >> 7);
    const dm = moduleById('drill-' + dt);
    if (dm) items.push({ kind: 'mod', id: dm.id, icon: 'fa-infinity', title: dm.title, href: dm.href, why: 'Rakj össze legalább 10 mondatot, minél kevesebb hibával.' });
    // 7. szobeli az AI vizsgaztatonal, aki vizsgara keszul
    const goal = activeGoal(user);
    if (goal?.plans) { const fam = goal.family || 'ECL'; items.push({ kind: 'mod', id: oralId(fam, goal.level), icon: 'fa-user-tie', title: `Szóbeli: ${fam} ${goal.level}`, href: '#/oral', why: 'Csinálj végig egy teljes szóbelit az AI vizsgáztatóval, és nézd át, mit javasol.' }); }
    const week = { ws, due: due.toISOString(), level: lv, items };
    try { localStorage.setItem(Key(user, ws), JSON.stringify(week)); } catch (e) { /* */ }
    return week;
}

// kesz-e egy feladat: a het kezdete ota van rola haladas (a nyelvtannal: legalabb +25% a tanfolyamban)
export function aiItemDone(item, progress, course, ws) {
    if (item.kind === 'course') return (course[item.step] || 0) >= Math.min(100, item.start + 25);
    const from = new Date(ws + 'T00:00:00');
    return progress.some(p => p.module_id === item.id && new Date(p.completed_at) >= from);
}

export function aiScoreOf(item, progress) {
    const p = progress.find(x => x.module_id === item.id);
    return p ? p.score : null;
}

// a heti visszajelzeshez: mit csinalt a diak (ezt kapja az AI segito)
export function aiFeedbackPrompt(user, week, progress, course, mistakes) {
    const ws = week.ws;
    const lines = week.items.map(it => {
        const d = aiItemDone(it, progress, course, ws);
        const sc = it.kind === 'course' ? `${course[it.step] || 0}%` : (aiScoreOf(it, progress) != null ? aiScoreOf(it, progress) + '%' : '');
        return `- ${it.title}: ${d ? 'kész' : 'még nincs kész'}${sc ? ' (' + sc + ')' : ''}`;
    }).join('\n');
    const errs = (mistakes || []).slice(0, 8).map(m => `- ${m.wrong} → ${m.correct}${m.category ? ' (' + m.category + ')' : ''}`).join('\n');
    return `Te most a tanárom vagy (nincs emberi tanárom). A szintem: ${week.level}. Ez volt a heti házi feladatom és az eredményeim:\n${lines}\n${errs ? `\nA legutóbbi hibáim:\n${errs}\n` : ''}\nAdj rövid, kedves, de őszinte tanári visszajelzést magyarul: mi ment jól, min dolgozzak, és 3 konkrét tanács a következő hétre. A hibáimból magyarázz el egy szabályt egyszerűen, példával.`;
}

// a napi tervbe: az AI tanar kovetkezo, meg nem kesz feladata (a nyelvtant a terv maga is ajanlja)
registerPlanSource(({ user, progress }) => {
    if (!aiTeacherFor(user)) return null;
    let week; try { week = JSON.parse(localStorage.getItem(Key(user, weekStart()))); } catch (e) { return null; }
    const it = week?.items?.find(x => x.kind === 'mod' && !aiItemDone(x, progress, {}, week.ws));
    return it ? { id: 'aiteacher', icon: 'fa-robot', title: 'Házi az AI tanártól', sub: it.title, href: it.href, min: 15, done: false } : null;
});
