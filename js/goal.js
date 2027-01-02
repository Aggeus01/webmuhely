// A diak celja: miert tanul, melyik vizsgara, milyen szinten es mikorra keszul (az "Első lépések" kerdeseibol, #/start).
// goal = { family: 'ECL' | null, plans: true | false, level: 'B2', date: 'EEEE-HH-NN' | null, approx, test, skipped, set_at }
//   why: 'talk' (tarsalgas) | 'travel' | 'work' | 'exam', a regi valaszokban nincs; job, job_name: munkahoz a szakma (js/data/vocab/path/jobs.js)
//   auto: a vizsga szintjet mi javasoltuk, uj szintfelmeres utan igazodik; why_asked: egyszer mar megkerdeztuk a celjat
//   plans: vizsgazni szeretne (family lehet ures, ha meg nem dontott); test: elobb szintfelmerot ker
import * as store from './store.js';
import { LEVELS } from './data/content.js';
import { EXAMS, PRACTICE } from './data/exams.js';
import { jobById } from './data/vocab/path/jobs.js';
import { mySteps } from './mypackages.js';

const DAY = 86400000;
export const DayNumber = () => Math.floor(new Date(store.localDay() + 'T12:00:00').getTime() / DAY);

// kitoltott (nem kihagyott) cel, kulonben null
export function activeGoal(user) { const g = user && user.goal; return g && !g.skipped ? g : null; }

// uj diak: meg nem valaszolt a kerdesekre (es nem is hagyta ki), es meg semmit nem csinalt
export function needsStart(user, progress) { return !!user && user.role === 'student' && !user.goal && !progress.length; }

// aki meg a „Mi a célod?” kerdes elott valaszolt: egyszer nala is rakerdezunk (js/views/goalask.js)
export function needsWhy(user) { const g = activeGoal(user); return !!g && user.role === 'student' && !g.why && !g.why_asked; }

// melyik vizsgat javasoljuk annak, aki nem tudja, milyen szintut szeretne: a sajat szintje folotti elsot
export const suggestExam = (level) => ({ A1: 'B1', A2: 'B1', B1: 'B2', B2: 'B2' }[level] || 'C1');
export const jobName = (goal) => goal.job_name || jobById(goal.job).name;

export function daysLeft(goal) {
    if (!goal || !goal.date) return null;
    return Math.round((new Date(goal.date + 'T12:00:00') - new Date(store.localDay() + 'T12:00:00')) / DAY);
}

export function leftText(goal) {
    const d = daysLeft(goal);
    if (d == null) return '';
    if (d < 0) return 'a vizsga ideje elmúlt';
    if (d === 0) return 'ma van a vizsga, sok sikert!';
    if (goal.approx && d >= 45) return `kb. ${Math.round(d / 30)} hónap van hátra`;
    return `${goal.approx ? 'kb. ' : ''}${d} nap van hátra`;
}

export function goalText(goal) {
    if (!goal.plans) return { talk: 'Társalgás angolul', travel: 'Angol utazáshoz', work: goal.why === 'work' && `Angol a munkámhoz: ${jobName(goal)}` }[goal.why] || 'Tanulás vizsga nélkül';
    return goal.family ? `${goal.family} ${goal.level}` : `${goal.level} szintű nyelvvizsga`;
}

// milyen szintu szavakat erdemes tanulnia: a sajat szintje, es ha magasabb vizsgara keszul, az is
export function wordLevels(user) {
    const own = user?.level || 'A1', goal = activeGoal(user);
    return goal?.plans && LEVELS.indexOf(goal.level) > LEVELS.indexOf(own) ? [own, goal.level] : [own];
}

// oszinte figyelmeztetes, ha a cel tul messze van a hatralevo idohoz kepest
export function paceNote(goal, level) {
    const d = daysLeft(goal);
    if (!goal.plans || d == null || d < 0) return '';
    const gap = LEVELS.indexOf(goal.level) - LEVELS.indexOf(level);
    if ((gap >= 1 && d <= 45) || (gap >= 2 && d <= 200) || (gap >= 3 && d <= 400)) {
        return `${level} szintről ${goal.level} szintre ennyi idő alatt nagyon nehéz eljutni. Ha teheted, válassz későbbi időpontot vagy alacsonyabb szintet, de innen indulva is minden nap számít.`;
    }
    return '';
}

// kert-e szintfelmerot, es megirta-e azota
export function testPending(goal, progress) {
    return !!(goal && goal.test) && !progress.some(p => p.module_id === 'placement' && p.completed_at >= goal.set_at);
}

// a tanfolyam kovetkezo lepese: eloszor a sajat szint, utana az alatta maradt hianyok, vegul a kovetkezo szint
export function nextCourseStep(level, course) {
    const li = LEVELS.indexOf(level);
    const open = mySteps().filter(s => (course[s.id] || 0) < 100);
    const at = (i) => open.find(s => LEVELS.indexOf(s.level) === i);
    for (let i = li; i >= 0; i--) if (at(i)) return at(i);
    for (let i = li + 1; i < LEVELS.length; i++) if (at(i)) return at(i);
    return null;
}

// vizsgafeladat a napi tervbe: minel kozelebb a vizsga, annal gyakrabban
export function examPlanItem(goal, user, progress, kinds) {
    if (!goal || !goal.plans) return null;
    const d = daysLeft(goal);
    if (d != null && d < 0) return null;
    const every = d == null ? 7 : d <= 30 ? 1 : d <= 90 ? 2 : 4;
    const today = progress.some(p => /^x/.test(String(p.module_id)) && store.localDay(new Date(p.completed_at)) === store.localDay());
    const isDone = today || (kinds.exam || 0) > 0;
    if (!isDone && DayNumber() % every) return null;
    // kozel a vizsgahoz mar a vizsga szintjen gyakorol, elotte a sajatjan
    const near = d != null && d <= 60;
    const lv = near ? goal.level : LEVELS[Math.min(LEVELS.indexOf(user.level), LEVELS.indexOf(goal.level))];
    const done = new Set(progress.map(p => p.module_id));
    const fits = PRACTICE.filter(x => x.level === lv && ['reading', 'use', 'listening'].includes(x.skill) && !done.has(x.id));
    const own = fits.filter(x => x.exam === goal.family);
    const list = own.length ? own : fits;
    const x = list[DayNumber() % Math.max(1, list.length)] || EXAMS.find(e => e.level === lv && !done.has(e.id) && (!goal.family || e.exam === goal.family));
    if (!x) return null;
    return { id: 'exam', icon: 'fa-award', title: 'Vizsgafeladat', sub: isDone ? 'A mai vizsgafeladat kész' : x.title, href: `#/exam/${x.id}`, min: x.minutes || 15, done: isDone };
}
