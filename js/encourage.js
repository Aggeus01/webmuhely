// Biztato, szemelyes ertesitesek szovege: mit csinalt meg a diak, mi van hatra, es hany % kell meg az alap- vagy kozepfokig.
// Az oldal elore megirja a kovetkezo honap uzeneteit (naponta egyet), mert ertesiteskor mar nincs nyitva:
//   lp_biztato = { uid, days: { 'EEEE-HH-NN': [cim, szoveg, 'quick' | 'words' | 'gram:<cella>'?] } }   (koppintasra az 5 perces kor, a mai szavak vagy annak a nyelvtannak a magyarazata jon)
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
import { paceOn, pathProgress, pathState } from './wordpath.js';
import { weakGrammar } from './weakgrammar.js';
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

// a napi szavak: hany szo jut arra a napra; aki napok ota kihagyja, annak kevesebb (js/wordpath.js, paceOn)
function WordsFor(num, { state, next }) {
    if (!next.length) return null;
    const n = paceOn(state, DayOf(num)), list = next.slice(0, Math.min(n, 4)).join(', ');
    if (n < state.n) return [`ma elég ${n} szó is`, `Kicsi lépés, de előre visz: ${list}. Pár perc, és megvan.`, 'words'];
    return [`${n} új szó vár rád mára`, `Mondatokban, magyarázattal: ${list}.`, 'words'];
}

// ami a gyakorlasnal nehezen ment: a tanar ujra elmondja (js/weakgrammar.js)
function ReviewFor(num, list) {
    const { key, name } = list[Math.floor(num / 2) % list.length];
    return ['van, amit érdemes átnézni', `Ez legutóbb nehezebben ment: „${name}”. Pár perc alatt újra elmondom, és utána könnyebb lesz.`, 'gram:' + key];
}

// aki par napja nem jart itt: az elso nap kevesebb szo, a masodik 5 perces javaslat, a harmadikon az, hol tart
function IdeaFor(away, ideas) {
    if (away % 3 !== 1 || !ideas.length) return null;
    return [...ideas[Math.floor(away / 3) % ideas.length], 'quick'];
}

// aki meg nem tanult: felvaltva 5 perces javaslat es biztatas a kezdesre
function FirstFor(num, ideas, todo) {
    if (num % 2 && ideas.length) return [...ideas[Math.floor(num / 2) % ideas.length], 'quick'];
    return [START[num % START.length], Sentences('Elég egy 5 perces kör.', todo)];
}

// a mai tennivalo: hany szo esedekes, es melyik lecke jon
function TodoText(due, next) {
    if (due) return `Ma ${due} szó vár rád${next ? `, és ez a lecke: ${next}` : ''}.`;
    return next ? `Ma ez jön: ${next}.` : 'Koppints a mai feladatodért.';
}

// egy nap uzenete: a cim naprol napra mas, a szoveg azt mondja el, mi van meg, es mi jon
// before: az elozo napi cim, hogy ne ismetlodjon egymas utan
function MessageFor(num, { last, next, path, dueAt, learned, ideas, words, review, examNum, examApprox }, before) {
    const left = examNum == null ? null : examNum - num;        // ennyi nap a vizsgaig
    if (left === 0) return ['ma van a vizsgád!', 'Sok sikert! Egy gyors bemelegítés még belefér.'];

    const gap = last ? num - last.num : null;                   // ennyi napja tanult utoljara
    const todo = TodoText(dueAt.filter(t => t <= (num + 0.5) * DAY).length, next);
    const way = path ? PathText(path) : '';
    const did = last?.did ? `${gap > 1 ? 'Legutóbb megvolt' : 'Megvolt'}: ${Cut(last.did, 50)}.` : '';
    const exam = left > 0 && left <= EXAM_NEAR ? [`${examApprox ? 'kb.' : 'még'} ${left} nap a vizsgáig`, Sentences(did, way || todo)] : null;
    if (exam && left <= EXAM_SOON) return exam;
    if (!last) return exam || FirstFor(num, ideas, todo);
    // a napi szavak: tanulas utan minden masodik nap, kihagyas utan minden harmadik
    const wordsToday = words && (gap < AWAY ? num % 2 === 0 : (gap - AWAY) % 3 === 0) && WordsFor(num, words);
    if (wordsToday && wordsToday[0] !== before) return wordsToday;
    // az atneznivalo nyelvtan: a szavakkal felvaltva, kihagyas utan a harmadik napon
    if (review?.length && (gap < AWAY ? num % 2 === 1 : (gap - AWAY) % 3 === 2)) return ReviewFor(num, review);
    const idea = IdeaFor(gap - AWAY, ideas);
    if (idea) return idea;

    const choices = [
        gap < AWAY && [`${gap ? 'tegnap' : 'ma'} ügyes voltál!`, Sentences(did, way || todo)],
        gap < AWAY && last.streak >= 2 && [`${last.streak} napja minden nap tanulsz!`, Sentences(did, way || todo)],
        gap >= AWAY && [BACK[num % BACK.length], Sentences(did, todo)],
        path?.pct >= 10 && [`${path.to} már ${path.pct}% megvan`, Sentences(did, todo)],
        learned >= 10 && [`már ${learned} szót megtanultál!`, Sentences(way, todo)],
        exam,
    ].filter(Boolean);
    const at = num % choices.length;
    return [...choices.slice(at), ...choices.slice(0, at)].find(([title]) => title !== before) || choices[at];
}

// a kovetkezo honap uzenetei naponkent
export function BuildMessages(user, data) {
    const goal = activeGoal(user), exam = goal?.plans && daysLeft(goal) >= 0 && goal.date;
    const today = Num(store.localDay());
    const state = {
        last: LastStudy(data), next: Cut(NextTitle(user, data), 45),
        path: data.courseOn && !user.only_assigned ? Path(user, data.course) : null,
        dueAt: data.gloss.map(g => g.due_at ? Date.parse(g.due_at) : 0),
        learned: data.gloss.filter(g => (g.box || 0) >= LEARNED_BOX).length,
        ideas: data.ideas, words: data.words, review: data.review, examNum: exam ? Num(exam) : null, examApprox: !!goal?.approx,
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
    const words = featureOn('quick', user, app, mine) && featureOn('vocab', user, app, mine)
        ? await pathProgress().then(({ ahead }) => ({ state: pathState(), next: ahead.slice(0, 4).map(w => w.en) })).catch(() => null) : null;
    // a nagy tabla szovege nagy, ezert csak akkor toltjuk be, ha van mit atnezni
    const weak = featureOn('gramsum', user, app, mine) ? weakGrammar() : [];
    const review = weak.length ? await import('./data/gramsum.js').then(({ cellOf }) => weak.filter(cellOf).slice(0, 3)
        .map(key => ({ key, name: cellOf(key).cell.name[0].replace(/\?$/, '') }))).catch(() => []) : [];
    const Store = () => {
        const ideas = comebackIdeas(round, user.level);
        const messages = BuildMessages(user, { days, gloss, assignments, progress, courseRows, course, ideas, words, review, courseOn: featureOn('course', user, app, mine) });
        localStorage.setItem(KEY, JSON.stringify({ uid: user.id, days: messages }));
        document.dispatchEvent(new CustomEvent('lp:biztato'));
        return syncPush();
    };
    await Store();
    if (await refreshIdeas(round)) await Store();
}

// hova vigyen a mai ertesites: az 5 perces korre, a mai szavakra, egy nyelvtan magyarazatara, vagy sehova kulon ('')
export function todayOffer() {
    try {
        const saved = JSON.parse(localStorage.getItem(KEY));
        if (saved.uid !== store.currentUser().id) return '';
        const [what, cell] = (saved.days[store.localDay()][2] || '').split(':');
        return { quick: '#/quick/5', words: '#/quick/3', gram: '#/summary/' + cell }[what] || '';
    } catch (e) { return ''; }
}

let timer = 0;
const Run = () => { clearTimeout(timer); timer = 0; Save().catch(() => { /* nincs net: a kovetkezo alkalommal */ }); };
const Later = () => { clearTimeout(timer); timer = setTimeout(Run, 6000); };
export function initEncourage() {
    for (const e of ['lp:activity', 'lp:course', 'lp:weakgram', 'lp:auth-changed', 'lon:belepett']) document.addEventListener(e, Later);
    // bezaras elott meg elmentjuk, amit az imenti tanulas valtoztatott
    document.addEventListener('visibilitychange', () => { if (document.hidden && timer) Run(); });
    Later();
}
