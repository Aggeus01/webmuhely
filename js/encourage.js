// Biztato, szemelyes ertesitesek szovege: mit csinalt meg a diak, mi van hatra, es hany % kell meg az alap- vagy kozepfokig.
// Az oldal elore megirja a kovetkezo honap uzeneteit (naponta egyet), mert ertesiteskor mar nincs nyitva:
//   lp_biztato = { uid, days: { 'EEEE-HH-NN': [cim, szoveg, 'quick'?] } }   ('quick': koppintasra az 5 perces kor indul)
// Ezt a js/sync.js felviszi a user_state tablaba, onnan kuldi a szerver (supabase/functions/emlekezteto);
// az onallo app a sajat peldanyat adja at a telefonnak (mobil/www/csere/reminder.js).
import * as store from './store.js';
import { STREAK_MIN } from './activity.js';
import { activeGoal, daysLeft, nextCourseStep } from './goal.js';
import { levelProgress, placementStart } from './placement.js';
import { featureOn } from './features.js';
import { moduleById } from './modules.js';
import { stepById } from './data/course.js';
import { LEVELS } from './data/content.js';
import { GivenName } from './views/home.js';
import { syncPush } from './sync.js';
import { nextRound, comebackIdeas, refreshIdeas } from './comeback.js';

export const KEY = 'lp_biztato';
const AHEAD = 30;                   // ennyi napra elore
const LEARNED_BOX = 2;              // ettol a doboztol szamit megtanultnak egy szo (mint a vizsgakeszultsegnel)
const GOOD_SCORE = 60;              // ennel gyengebb eredmenyt nem irunk ki
const AWAY = 2;                     // ennyi kihagyott nap utan az 5 perces kort ajanljuk
const EXAM_SOON = 14, EXAM_NEAR = 60;
const DAY = 86400000;
const EXAM_NAME = { B1: 'az alapfokig (B1)', B2: 'a középfokig (B2)', C1: 'a felsőfokig (C1)' };

const Num = (day) => Math.floor(Date.parse(day + 'T12:00:00Z') / DAY);
const DayOf = (num) => new Date(num * DAY).toISOString().slice(0, 10);
const Cut = (s, max) => s.length > max ? s.slice(0, max - 1).trimEnd() + '…' : s;
const Upper = (s) => s[0].toUpperCase() + s.slice(1);
const Sentences = (...parts) => parts.filter(Boolean).join(' ');

// ---------- a diak allasa ----------
// az utolso tanulasi nap: hanyadik nap, hany napos sorozat vegen, es mit csinalt meg aznap
function LastStudy({ days, progress, courseRows }) {
    const studied = new Set(days.filter(d => d.score >= STREAK_MIN).map(d => Num(d.day)));
    if (!studied.size) return null;
    const num = Math.max(...studied);
    let streak = 1;
    while (studied.has(num - streak)) streak++;
    const onDay = (rows) => rows.filter(r => r.completed_at && Num(store.localDay(new Date(r.completed_at))) === num);
    const lessons = onDay(courseRows).filter(r => r.score >= 100).map(r => stepById(r.id)?.title);
    const tasks = onDay(progress).filter(r => r.score >= GOOD_SCORE).sort((a, b) => b.score - a.score)
        .map(r => { const m = moduleById(r.module_id); return m && `${m.title} (${r.score}%)`; });
    return { num, streak, did: [...lessons, ...tasks].find(Boolean) || '' };
}

// az ut a kovetkezo vizsgaszintig: aki vizsgara keszul, annak a sajat celja, masnak az alapfok, utana a kozepfok
function Path(user, course) {
    const own = LEVELS.indexOf(user.level), goal = activeGoal(user);
    const wanted = goal?.plans ? LEVELS.indexOf(goal.level) : -1;
    for (let i = Math.max(own, wanted >= 0 ? wanted : LEVELS.indexOf('B1')); i < LEVELS.length; i++) {
        const p = levelProgress(user, course, LEVELS[i]);
        if (p.pct < 100) return { ...p, to: EXAM_NAME[LEVELS[i]] || `az ${LEVELS[i]} szintig` };
    }
    return null;
}

// a kovetkezo tennivalo neve: akinek a tanar oszt ki, annak a hazi feladat, masnak a tanfolyam kovetkezo leckeje
function NextTitle(user, { course, assignments, progress }) {
    const open = assignments.find(a => !progress.some(p => p.module_id === a.module_id && p.completed_at >= a.created_at));
    const homework = open && moduleById(open.module_id)?.title;
    if (homework || user.only_assigned) return homework || '';
    return (placementStart(user, course) || nextCourseStep(user.level, course))?.title || '';
}

// ---------- az uzenetek ----------
const START = ['kezdjük el ma?', 'jöhet az első feladat?', 'van ma pár perced angolra?'];       // aki meg nem tanult
const BACK = ['folytassuk, ahol abbahagytad?', 'van ma pár perced angolra?', 'jöhet a mai angol?']; // aki par napja nem jart itt
function PathText({ pct, done, all, to }) {
    if (pct >= 40) return `${Upper(to)} már csak ${100 - pct}% van hátra.`;
    return done ? `${Upper(to)} ${all} leckéből ${done} már megvan.` : '';
}

// egy nap uzenete: a cim naprol napra mas, a szoveg mindig azt mondja el, mi van meg, es mi jon
// before: az elozo napi cim, hogy ne ismetlodjon egymas utan
function MessageFor(num, s, before) {
    const gap = s.last ? num - s.last.num : null;
    const due = s.dueAt.filter(t => t <= (num + 0.5) * DAY).length;
    const left = s.examNum == null ? null : s.examNum - num;
    if (left === 0) return ['ma van a vizsgád!', 'Sok sikert! Egy gyors bemelegítés még belefér.'];

    const todo = due ? `Ma ${due} szó vár rád${s.next ? `, és ez a lecke: ${s.next}` : ''}.` : s.next ? `Ma ez jön: ${s.next}.` : 'Koppints a mai feladatodért.';
    const path = s.path ? PathText(s.path) : '';
    const did = s.last?.did ? `${gap > 1 ? 'Legutóbb megvolt' : 'Megvolt'}: ${Cut(s.last.did, 50)}.` : '';
    const exam = left > 0 && left <= EXAM_NEAR ? [`${s.examApprox ? 'kb.' : 'még'} ${left} nap a vizsgáig`, Sentences(did, path || todo)] : null;
    if (exam && left <= EXAM_SOON) return exam;
    if (!s.last) {
        const first = num % 2 && s.ideas.length ? [...s.ideas[Math.floor(num / 2) % s.ideas.length], 'quick'] : null;
        return exam || first || [START[num % START.length], Sentences('Elég egy 5 perces kör.', todo)];
    }

    // aki par napja nem jart itt: 5 perces javaslat, minden harmadik nap pedig az, hol tart
    const away = gap - AWAY, idea = away >= 0 && away % 3 < 2 && s.ideas.length ? s.ideas[(away - Math.floor(away / 3)) % s.ideas.length] : null;
    if (idea) return [...idea, 'quick'];

    const choices = [
        gap <= 1 && [`${gap ? 'tegnap' : 'ma'} ügyes voltál!`, Sentences(did, path || todo)],
        gap <= 1 && s.last.streak >= 2 && [`${s.last.streak} napja minden nap tanulsz!`, Sentences(did, path || todo)],
        gap >= 3 && [BACK[num % BACK.length], Sentences(did, todo)],
        s.path?.pct >= 10 && [`${s.path.to} már ${s.path.pct}% megvan`, Sentences(did, todo)],
        s.learned >= 10 && [`már ${s.learned} szót megtanultál!`, Sentences(path, todo)],
        exam,
        gap === 2 && ['jöhet a mai angol?', Sentences(did, path || todo)],
    ].filter(Boolean);
    const at = num % choices.length, order = [...choices.slice(at), ...choices.slice(0, at)];
    return order.find(([title]) => title !== before) || order[0];
}

export function buildMessages(user, data) {
    const goal = activeGoal(user), exam = goal?.plans && daysLeft(goal) >= 0 && goal.date;
    const today = Num(store.localDay());
    const state = {
        last: LastStudy(data), next: Cut(NextTitle(user, data), 45),
        path: data.courseOn && !user.only_assigned ? Path(user, data.course) : null,
        dueAt: data.gloss.map(g => g.due_at ? Date.parse(g.due_at) : 0),
        learned: data.gloss.filter(g => (g.box || 0) >= LEARNED_BOX).length,
        ideas: data.ideas || [], examNum: exam ? Num(exam) : null, examApprox: !!goal?.approx,
    };
    const name = GivenName(user);
    const messages = {};
    let before = '';
    for (let num = today; num < today + AHEAD; num++) {
        const [title, body, ...quick] = MessageFor(num, state, before);
        messages[DayOf(num)] = [name ? `${name}, ${title}` : Upper(title), Cut(body, 170), ...quick];
        before = title;
    }
    return messages;
}

// ---------- frissites ----------
async function Save() {
    const user = store.currentUser();
    if (!user || store.isDemo()) return;
    const [days, gloss, assignments, progress, courseRows] = await Promise.all([
        store.dayList(), store.glossaryList(), store.assignmentsFor(), store.progressList(), store.courseRows(),
    ]);
    if (store.currentUser()?.id !== user.id) return;
    const { app, mine } = store.settingsNow();
    const course = Object.fromEntries(courseRows.map(r => [r.id, r.score]));
    const round = await nextRound().catch(() => null);
    const Store = () => {
        const ideas = comebackIdeas(round, user.level);
        const messages = buildMessages(user, { days, gloss, assignments, progress, courseRows, course, ideas, courseOn: featureOn('course', user, app, mine) });
        localStorage.setItem(KEY, JSON.stringify({ uid: user.id, days: messages }));
        document.dispatchEvent(new CustomEvent('lp:biztato'));
        return syncPush();
    };
    await Store();
    if (await refreshIdeas(round)) await Store();
}

// a mai ertesites az 5 perces kort ajanlotta-e
export function todayIsQuick() {
    try { const m = JSON.parse(localStorage.getItem(KEY)); return m.uid === store.currentUser().id && m.days[store.localDay()][2] === 'quick'; }
    catch (e) { return false; }
}

let timer = 0;
const Run = () => { clearTimeout(timer); timer = 0; Save().catch(() => { /* nincs net: a kovetkezo alkalommal */ }); };
const Later = () => { clearTimeout(timer); timer = setTimeout(Run, 6000); };
export function initEncourage() {
    for (const e of ['lp:activity', 'lp:course', 'lp:auth-changed', 'lon:belepett']) document.addEventListener(e, Later);
    // bezaras elott meg elmentjuk, amit az imenti tanulas valtoztatott
    document.addEventListener('visibilitychange', () => { if (document.hidden && timer) Run(); });
    Later();
}
