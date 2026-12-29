// Nyelvtan tanfolyam: szintenkent (A1-C1) sorba rendezett lepesek. Minden lepes: magyarazat, aztan szakaszos,
// egyesevel jovo feladatok (felismeres -> kitoltes -> atalakitas -> szorend -> vegyes ismetles), amig tenyleg megy.
// A magyarazat kepernyonkent halad (lessonplay.js), az elejen az angol mondat egyenlete all (equation.js).
// Kesz lepeseknel idonkent ismetlo kor jon; ha az nem sikerul, a lepes visszaesik.
import { BankTiles } from './learn.js';
import * as store from '../store.js';
import { esc, toast, levelBadge } from '../ui.js';
import { backLink, goBack } from '../back.js';
import { eqLanding, viewEq, eqState } from './equation.js';
import { playLesson, cribHtml } from './lessonplay.js';
import { setAiContext, openAi } from '../ai.js';
import { logActivity } from '../activity.js';
import { moduleById } from '../modules.js';
import { makeOne, kindsOf } from '../data/gramgen.js';
import { STEPS, STAGES, MIN_ACC, TEST_N, TEST_PASS, REVIEW_DAYS, REVIEW_N, COURSE_LEVELS, stepById } from '../data/course.js';
import { ExerciseHtml, CheckExercises, OrderClicks } from './learn.js';

const LV = (l) => Math.max(0, COURSE_LEVELS.indexOf(l));
const Today = () => store.localDay();
const AddDays = (d, n) => { const x = new Date(d + 'T12:00:00'); x.setDate(x.getDate() + n); return x.toISOString().slice(0, 10); };
const Shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

// ---------- allapot (keszuleken reszletesen, a szerveren lepesenkent szazalekban) ----------
const Key = () => 'lp_course_v1_' + (store.currentUser()?.id || 'anon');
// a reszletes szabaly reszei (a <h4> cimek menten): a mentett haladas (s.g) ezekben szamol
export function Chunks(html) {
    const parts = String(html || '').split(/(?=<h4[ >])/).map(x => x.trim()).filter(Boolean);
    if (parts.length > 1 && !/^<h4/.test(parts[0])) parts.splice(0, 2, parts[0] + '\n' + parts[1]);
    return parts.length ? parts : [''];
}
function Load() { try { return JSON.parse(localStorage.getItem(Key())) || { steps: {} }; } catch (e) { return { steps: {} }; } }
function Save(st) { localStorage.setItem(Key(), JSON.stringify(st)); }
const S = (st, id) => (st.steps[id] = st.steps[id] || { st: {}, done: null, test: false, rv: null });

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
const Acc = (last) => (last && last.length ? last.filter(Boolean).length / last.length : 0);
const StageDone = (rec, stage) => !!rec && rec.ok >= stage.goal && (rec.last || []).length >= Math.min(10, stage.goal) && Acc(rec.last) >= MIN_ACC;
// egy szabad gyakorlo valasz beirasa a szakaszba; igaz, ha ezzel a szakasz most lett kesz
function AddAnswer(s, stage, good) {
    const r = s.st[stage.k] = s.st[stage.k] || { ok: 0, n: 0, last: [] };
    r.n++; if (good) r.ok++;
    r.last = [...(r.last || []), good].slice(-10);
    if (!StageDone(r, stage) || r.doneAt) return false;
    r.doneAt = Today();
    return true;
}
export function reviewDue(s) { return !!(s?.done && s.rv?.next && s.rv.next <= Today()); }
// elsajatitas szazalekban
export function pctOf(st, step) {
    const s = st.steps[step.id];
    if (!s) return 0;
    if (s.done || s.test) return reviewDue(s) ? 90 : 100;
    const stg = stagesOf(step);
    const sum = stg.reduce((a, g) => { const r = s.st[g.k]; if (!r) return a; const f = Math.min(1, r.ok / g.goal); return a + (StageDone(r, g) ? 1 : f * 0.95); }, 0);
    return Math.min(99, Math.round(100 * sum / stg.length));
}
// nyitva van-e a lepes: a sajat szintnel alacsonyabb szintek nyitva, kulonben az elozo lepesnek keszen kell lennie
function Open(st, step, user) {
    if (!user || user.role !== 'student') return true;
    if (LV(step.level) < LV(user.level)) return true;
    if (st.free?.[step.id]) return true; // a rovid attekintesbol nyitotta meg
    const own = st.steps[step.id]; // amit mar elkezdett, az nyitva marad
    if (own && (own.done || own.test || own.ls || own.g || Object.keys(own.st || {}).length)) return true;
    const i = STEPS.indexOf(step);
    if (i === 0) return true;
    const prev = STEPS.slice(0, i).reverse().find(x => !x.late), p = st.steps[prev.id];
    return !!(p && (p.done || p.test)) || LV(prev.level) < LV(user.level);
}
// a rovid attekintesbol (#/summary) barmelyik lecke megnyithato, es utana nyitva is marad
export function unlockStep(id) { const st = Load(); st.free = { ...st.free, [id]: 1 }; Save(st); }
// a szerverre a szazalekot mentjuk (mas eszkozon is latszik, a tanar is latja)
const sent = {};
async function Sync(st, step) {
    const p = pctOf(st, step);
    if (sent[step.id] != null && Math.abs(sent[step.id] - p) < 5 && p !== 100) return;
    sent[step.id] = p;
    try { await store.courseSave(step.id, p); } catch (e) { /* offline */ }
}
async function Merge(st) {
    try {
        const srv = await store.courseList();
        for (const [id, p] of Object.entries(srv)) {
            if (!stepById(id)) continue; // az egyenlet lepeseit az equation.js kezeli
            sent[id] = p;
            const s = S(st, id);
            if (p >= 100 && !s.done && !s.test) { s.test = true; s.done = s.done || Today(); s.rv = s.rv || { i: 0, next: AddDays(Today(), REVIEW_DAYS[0]) }; }
        }
        Save(st);
    } catch (e) { /* */ }
}
// az 5 perces kor valaszai (js/views/quick.js) ugyanabba a haladasba szamitanak: answers = [{ kind: 'choice' | 'fill' | 'order', good }]
export async function addQuickAnswers(step, answers) {
    const st = Load();
    await Merge(st);
    const s = S(st, step.id);
    if (s.done || s.test) return;
    // aki meg nem kezdte el a leckét, annak a lecke kesobb is a magyarazattal indul
    if (!Object.keys(s.st).length) s.quick = true;
    const stages = stagesOf(step);
    for (const a of answers) { const g = stages.find(x => x.k === a.kind); if (g) AddAnswer(s, g, a.good); }
    Save(st);
    // masik keszuleken lehet elorebb is: visszafele nem irunk
    if (pctOf(st, step) > (sent[step.id] || 0)) await Sync(st, step);
}
// pontok a napi celhoz: 10 helyes valaszonkent
let pend = 0;
function Point() { if (++pend >= 10) { pend = 0; logActivity('grammar', 5); } }

// ---------- a nyelvtan oldala: egyenlet, aztan a reszletes leckek ----------
export async function viewCourse(main, stepId) {
    if (/^eq/.test(stepId || '')) return viewEq(main, stepId);
    if (stepId) return viewStep(main, stepId);
    setAiContext('Nyelvtan tanfolyam: szintenként sorba rendezett nyelvtani lépések, végtelen gyakorlással');
    const user = store.currentUser();
    const st = Load();
    await Merge(st);
    const eq = await eqState();
    let level = ''; // a megnyitott szint fule
    const Draw = () => {
        const due = STEPS.filter(s => reviewDue(st.steps[s.id]));
        const next = STEPS.find(s => pctOf(st, s) < 100 && !reviewDue(st.steps[s.id]) && Open(st, s, user));
        level = level || next?.level || (COURSE_LEVELS.includes(user?.level) ? user.level : 'A1');
        const need = STEPS.filter(s => LV(s.level) <= LV(level));
        const needPct = Math.round(need.reduce((a, s) => a + pctOf(st, s), 0) / need.length);
        const steps = STEPS.map(s => {
            const pct = pctOf(st, s), open = Open(st, s, user);
            const state = reviewDue(st.steps[s.id]) ? 'due' : pct >= 100 ? 'done' : s === next ? 'now' : !open ? 'lock' : pct > 0 ? 'part' : 'open';
            return { id: s.id, title: s.title, level: s.level, pct, state };
        });
        const go = pctOf(st, next || STEPS[0]) || st.steps[next?.id]?.ls ? 'Folytatom' : 'Kezdjük';
        const ICON = { done: 'fa-check', due: 'fa-rotate', lock: 'fa-lock', now: 'fa-play' };
        const WORD = { done: 'Kész', due: 'Ismétlés', lock: 'Zárva', now: 'Itt tartasz', open: '', part: '' };
        main.innerHTML = `<div class="lp-page lp-gr co">
            <h1>Nyelvtani leckék</h1>
            ${due.length ? `<div class="lp-gr-due"><i class="fa-solid fa-rotate me-2"></i><b>Ismétlés esedékes:</b> ${due.map(s => `<a href="#/course/${s.id}">${esc(s.title)}</a>`).join(', ')}</div>` : ''}
            <div id="lp_eq"></div>
            <div class="co-top"><h2>Részletes leckék</h2>${next ? `<a class="btn btn-ink" href="#/course/${next.id}">${go}: ${esc(next.title)}</a>` : ''}</div>
            <div class="gs-tabs co-tabs" role="tablist" aria-label="Szintek">${COURSE_LEVELS.map(l => { const ls = steps.filter(s => s.level === l); return `<button type="button" role="tab" data-level="${l}" aria-selected="${l === level}">${l}<small>${ls.filter(s => s.pct >= 100 || s.state === 'due').length} / ${ls.length} kész</small></button>`; }).join('')}</div>
            <ul class="co-list">${steps.filter(s => s.level === level).map(s => `<li class="${s.state}">${s.state === 'lock' ? '<button type="button" data-lock="1">' : `<a href="#/course/${s.id}">`}<span class="t">${esc(s.title)}</span><span class="s">${ICON[s.state] ? `<i class="fa-solid ${ICON[s.state]}" aria-hidden="true"></i>` : ''} ${WORD[s.state]}${s.pct && s.pct < 90 ? ` ${s.pct}%` : ''}</span>${s.state === 'lock' ? '</button>' : '</a>'}</li>`).join('')}</ul>
            <p class="co-pct"><b>${needPct}%</b> megvan abból, ami ${level[0] === 'A' ? 'az' : 'a'} ${level} szinthez kell.</p>
            <p class="lp-gr-p">Csak gyakorolnál valamit, sorrend nélkül? <a href="#/gram">Szabad gyakorlás bármelyik igeidőből</a>.</p>
            <div id="lp_learn_bank"></div>
        </div>`;
        eqLanding(main.querySelector('#lp_eq'), eq);
        main.querySelectorAll('[data-lock]').forEach(b => b.addEventListener('click', () => toast('Ez még zárva van. Előbb fejezd be az előző leckét, vagy írd meg ott a „Már tudom” tesztet.', 4000)));
        main.querySelectorAll('[data-level]').forEach(b => b.addEventListener('click', () => { level = b.dataset.level; Draw(); Bank(); main.querySelector(`[data-level="${level}"]`).focus({ preventScroll: true }); }));
    };
    // a tanarok altal irt nyelvtani feladatsorok (kozos bank)
    const Bank = () => store.progressList().then(pr => BankTiles(document.getElementById('lp_learn_bank'), 'grammar', new Map(pr.map(p => [p.module_id, p.score])), user)).catch(() => {});
    Draw();
    Bank();
}

// ---------- egy lepes ----------
async function viewStep(main, id) {
    const step = stepById(id);
    if (!step) { location.hash = '#/course'; return; }
    const user = store.currentUser();
    const st = Load();
    await Merge(st);
    if (!Open(st, step, user)) { toast('Ez a lépés még zárva van: előbb az előzőt fejezd be.', 3500); location.hash = '#/course'; return; }
    const m = moduleById(step.lesson);
    const s = S(st, id);
    const stages = stagesOf(step);
    const idx = STEPS.indexOf(step);
    const nextStep = STEPS[idx + 1];
    const earlier = STEPS.slice(0, idx).filter(x => x.topics && x.id !== 'all').flatMap(x => x.topics);
    setAiContext(`Nyelvtan tanfolyam: ${step.title} (${step.en}, ${step.level})`, (m?.html || '').replace(/<[^>]+>/g, ' ').slice(0, 4000));

    const chunks = Chunks(m?.html);
    const guideOn = !s.done && !s.test && !s.gskip && (s.g || 0) < chunks.length && (s.quick || !Object.keys(s.st).length);
    let mode = reviewDue(s) ? 'review' : guideOn ? 'guide' : 'stage';
    let cur = stages.find(g => !StageDone(s.st[g.k], g))?.k || stages[stages.length - 1].k;
    let ex = null, answered = false, run = null; // run: teszt / ismetles {n, ok, total}
    let pool = [];

    const Pool = () => {
        if (!pool.length) pool = Shuffle((m?.exercises || []).map(e => ({ ...e })));
        return pool.pop();
    };
    const NewEx = () => {
        if (mode !== 'stage' || cur === 'mixed') {
            if (!step.topics) return Pool();
            const useEarlier = earlier.length && Math.random() < (mode === 'stage' ? 0.3 : 0.15);
            return makeOne(useEarlier ? earlier : step.topics, null);
        }
        if (cur === 'lesson') return Pool();
        return makeOne(step.topics, cur);
    };

    main.innerHTML = `<div class="lp-page" style="max-width:760px">
        ${backLink(/^\/course\/./, '#/course', 'Vissza a nyelvtanhoz')}
        <div class="d-flex flex-wrap align-items-center gap-2 mt-2 mb-2"><span class="lp-course-num">${idx + 1}</span>
            <h2 class="mb-0" style="font-weight:700;font-size:1.4rem">${esc(step.title)}</h2> <span class="text-muted">${esc(step.en)}</span> ${levelBadge(step.level)}</div>
        <div id="lp_cs_head"></div>
        <div class="lp-box" id="lp_cs_box"></div>
        <details class="lp-box" id="lp_cs_crib"><summary class="fw-bold"><i class="fa-solid fa-note-sticky me-1 text-danger"></i>Puska</summary>${cribHtml(step.id)}</details>
        <details class="lp-box lp-lesson lp-selectable" id="lp_cs_expl"><summary class="fw-bold"><i class="fa-solid fa-book-open me-1 text-danger"></i>Részletes szabály és hangos magyarázat</summary>
            <div class="my-3" id="lp_cs_talk"></div>${m?.html || ''}
            <button class="btn btn-sm btn-outline-secondary mt-2" id="lp_cs_ai"><i class="fa-solid fa-robot me-1"></i>Magyarázd el másképp</button></details>
        </div>`;
    const head = main.querySelector('#lp_cs_head'), box = main.querySelector('#lp_cs_box');
    // hangos magyarazat (es az admin felvevoje): csak kinyitaskor toltjuk be, hogy egy hiba itt ne akassza meg a leckét
    main.querySelector('#lp_cs_expl').addEventListener('toggle', () => {
        const el = main.querySelector('#lp_cs_talk');
        if (el.dataset.on) return;
        el.dataset.on = 1;
        Promise.all([import('../data/talks.js'), import('../talk.js')]).then(([t, p]) => p.mountTalk(el, t.talkOf(step.id), { board: step.en, stepId: step.id })).catch(() => {});
    });
    // a lecke kepernyonkent; s.ls = hol tart benne, s.g = a regi szamlalo (a mentett haladas miatt marad)
    const Guide = () => {
        mode = 'guide'; run = null;
        Head();
        box.innerHTML = '<div class="text-muted">Előbb nézzük át a leckét.</div>';
        const seen = (s.g || 0) >= chunks.length;
        playLesson(main, step, {
            start: seen ? 0 : s.ls || 0,
            onStep: (k) => { if (!seen) { s.ls = k; Save(st); } },
            onExit: () => goBack(/^\/course\/./, '#/course'),
            onTest: s.done || s.test ? null : () => Test(),
            onDone: () => { s.g = chunks.length; s.ls = 0; Save(st); mode = 'stage'; run = null; Next(); window.scrollTo(0, 0); },
        });
    };
    const Test = () => { mode = 'test'; run = { n: TEST_N, ok: 0, total: 0 }; Next(); };
    main.querySelector('#lp_cs_ai').addEventListener('click', () => openAi(`Magyarázd el nagyon egyszerűen, magyarul: ${step.title} (${step.en}). Hogyan képezzük (állító, tagadó, kérdő), mikor használjuk, és adj 5 hétköznapi példát fordítással.`));
    OrderClicks(box);

    const Head = () => {
        const p = pctOf(st, step);
        head.innerHTML = `<div class="lp-box py-2 mb-3"><div class="d-flex flex-wrap align-items-center gap-2 mb-1"><b>Elsajátítás: ${p}%</b>
                ${reviewDue(s) ? '<span class="badge text-bg-warning">ismétlés esedékes</span>' : s.done || s.test ? '<span class="badge text-bg-success">kész</span>' : ''}
                ${s.done && s.rv?.next && !reviewDue(s) ? `<span class="small text-muted">következő ismétlés: ${esc(s.rv.next)}</span>` : ''}</div>
            <div class="progress mb-2" style="height:10px"><div class="progress-bar ${p >= 100 ? 'bg-success' : 'bg-danger'}" style="width:${p}%"></div></div>
            <div class="d-flex flex-wrap gap-2"><button class="btn btn-sm btn-ink" data-guide="1"><i class="fa-solid fa-chalkboard-user me-1"></i>Lecke${(s.g || 0) >= chunks.length || s.gskip ? ' újra' : ''}</button>${stages.map((g, k) => {
                const r = s.st[g.k], dn = StageDone(r, g) || s.test;
                return `<button class="btn btn-sm ${mode === 'stage' && g.k === cur ? 'btn-ink' : dn ? 'btn-outline-success' : 'btn-outline-secondary'}" data-stage="${g.k}">${dn ? '<i class="fa-solid fa-check me-1"></i>' : ''}${k + 1}. ${esc(g.name)} <span class="opacity-75">${Math.min(r?.ok || 0, g.goal)}/${g.goal}</span></button>`;
            }).join('')}
            ${!(s.done || s.test) ? `<button class="btn btn-sm btn-outline-secondary ms-auto" id="lp_cs_test" title="${TEST_N} vegyes feladat; ${Math.round(TEST_PASS * 100)}%-tól késznek számít"><i class="fa-solid fa-forward me-1"></i>Már tudom: teszt</button>` : ''}</div></div>`;
        head.querySelectorAll('[data-stage]').forEach(b => b.addEventListener('click', () => { if (mode !== 'stage') { mode = 'stage'; run = null; } cur = b.dataset.stage; Next(); }));
        head.querySelector('[data-guide]').addEventListener('click', () => Guide());
        head.querySelector('#lp_cs_test')?.addEventListener('click', () => Test());
    };

    const Next = () => {
        Head();
        if (run && run.total >= run.n) return Finish();
        if (mode === 'review' && !run) run = { n: REVIEW_N, ok: 0, total: 0 };
        ex = NewEx();
        answered = false;
        if (!ex) { box.innerHTML = '<div class="text-muted">Ehhez a lépéshez még nincs feladat.</div>'; return; }
        const g = stages.find(x => x.k === cur), r = s.st[cur] || { ok: 0, last: [] };
        const top = mode === 'test' ? `<b><i class="fa-solid fa-forward me-1 text-danger"></i>Már tudom teszt</b> <span class="small text-muted">${run.total + 1}/${run.n} · ${Math.round(TEST_PASS * 100)}% kell</span>`
            : mode === 'review' ? `<b><i class="fa-solid fa-rotate me-1 text-warning"></i>Ismétlő kör</b> <span class="small text-muted">${run.total + 1}/${run.n} · 80% kell, hogy megmaradjon</span>`
            : `<b>${stages.indexOf(g) + 1}. ${esc(g.name)}</b> <span class="small text-muted">${esc(g.hu)}</span>
               <div class="small mt-1">Helyes: <b>${Math.min(r.ok, g.goal)}/${g.goal}</b> · utolsó 10: <b>${(r.last || []).length ? Math.round(Acc(r.last) * 100) + '%' : '–'}</b> (legalább ${Math.round(MIN_ACC * 100)}% kell)</div>`;
        box.innerHTML = `<div class="mb-2">${top}</div><div id="lp_cs_q">${ExerciseHtml(ex, 0, 1).replace('<b>1.</b> ', '')}</div>
            <div class="d-flex flex-wrap gap-2 mt-2"><button class="btn btn-lp" id="lp_cs_check">Ellenőrzés</button>
            <button class="btn btn-outline-secondary d-none" id="lp_cs_next">Következő <i class="fa-solid fa-arrow-right ms-1"></i></button>
            ${!step.topics && mode === 'stage' ? '<button class="btn btn-sm btn-outline-secondary ms-auto" id="lp_cs_more"><i class="fa-solid fa-wand-magic-sparkles me-1"></i>Új feladatok az AI-tól</button>' : ''}</div>
            <div class="small text-muted mt-2">Enter: ellenőrzés, aztán Enter: következő.</div>`;
        const inp = box.querySelector('input:not([type=hidden]):not([type=radio])');
        if (inp) inp.focus();
        box.querySelector('#lp_cs_check').addEventListener('click', Check);
        box.querySelector('#lp_cs_next').addEventListener('click', Next);
        box.querySelector('#lp_cs_more')?.addEventListener('click', More);
    };

    const Check = async () => {
        if (answered) return Next();
        const q = box.querySelector('#lp_cs_q');
        const val = (q.querySelector('input[name="ex0"]:checked') || q.querySelector('input[name="ex0"]:not([type=radio])'))?.value || '';
        if (!val) { toast('Előbb válaszolj.'); return; }
        answered = true;
        const r0 = await CheckExercises(q, [ex], 'nyelvtan: ' + step.en, null);
        const good = r0.ok === 1;
        if (good) Point();
        if (run) { run.total++; if (good) run.ok++; }
        else {
            const g = stages.find(x => x.k === cur);
            if (AddAnswer(s, g, good)) {
                const nx = stages.find(x => !StageDone(s.st[x.k], x));
                if (!nx) { Complete(); Save(st); Sync(st, step); return; }
                toast(`Szakasz kész: ${g.name}! Jön: ${nx.name}.`, 3000);
                cur = nx.k;
            }
        }
        Save(st); Sync(st, step);
        box.querySelector('#lp_cs_check').classList.add('d-none');
        const nb = box.querySelector('#lp_cs_next'); nb.classList.remove('d-none'); nb.focus();
        Head();
    };

    const Complete = () => {
        s.done = Today();
        s.rv = { i: 0, next: AddDays(Today(), REVIEW_DAYS[0]) };
        Save(st); Head();
        box.innerHTML = `<div class="text-center py-3"><div class="fs-1">🎉</div><h3 class="h5 fw-bold">Kész: ${esc(step.title)}</h3>
            <p class="small text-muted">${REVIEW_DAYS[0]} nap múlva jön egy rövid ismétlő kör, hogy tényleg megmaradjon.</p>
            ${nextStep ? `<a class="btn btn-lp" href="#/course/${nextStep.id}"><i class="fa-solid fa-arrow-right me-1"></i>Következő: ${esc(nextStep.title)}</a>` : '<a class="btn btn-lp" href="#/course">Vissza a tanfolyamhoz</a>'}
            <button class="btn btn-outline-secondary ms-2" id="lp_cs_again">Még gyakorlok</button></div>`;
        box.querySelector('#lp_cs_again').addEventListener('click', () => { mode = 'stage'; cur = stages.some(g => g.k === 'mixed') ? 'mixed' : stages[0].k; Next(); });
    };

    const Finish = () => {
        const acc = run.ok / run.total;
        let msg;
        if (mode === 'test') {
            if (acc >= TEST_PASS) { s.test = true; s.done = Today(); s.rv = { i: 0, next: AddDays(Today(), REVIEW_DAYS[0]) }; msg = `<b>${run.ok}/${run.total}</b> – szuper, ez megy! A lépés kész.`; }
            else msg = `<b>${run.ok}/${run.total}</b> – ehhez ${Math.ceil(TEST_PASS * run.n)} helyes kellett. Semmi gond: gyakoroljunk szakaszonként.`;
        } else {
            if (acc >= 0.8) { const i = Math.min((s.rv?.i || 0) + 1, REVIEW_DAYS.length - 1); s.rv = { i, next: AddDays(Today(), REVIEW_DAYS[i]) }; msg = `<b>${run.ok}/${run.total}</b> – megmaradt! Következő ismétlés: ${s.rv.next}.`; }
            else {
                s.done = null; s.test = false; s.rv = null;
                const g = stages[stages.length - 1]; const r = s.st[g.k] = s.st[g.k] || { ok: 0, n: 0, last: [] };
                r.ok = Math.floor(Math.min(r.ok, g.goal) / 2); r.last = []; r.doneAt = null;
                msg = `<b>${run.ok}/${run.total}</b> – ez kicsit megkopott. A „${esc(g.name)}” szakaszt újra kell erősíteni, utána megint kész lesz.`;
            }
        }
        Save(st); Sync(st, step);
        const ok = s.done || s.test;
        mode = 'stage'; run = null;
        cur = stages.find(g => !StageDone(s.st[g.k], g))?.k || stages[stages.length - 1].k;
        Head();
        box.innerHTML = `<div class="lp-tip">${msg}</div>
            ${ok && nextStep ? `<a class="btn btn-lp mt-2" href="#/course/${nextStep.id}"><i class="fa-solid fa-arrow-right me-1"></i>Következő: ${esc(nextStep.title)}</a>` : `<button class="btn btn-lp mt-2" id="lp_cs_go">Gyakorlás</button>`}`;
        box.querySelector('#lp_cs_go')?.addEventListener('click', Next);
    };

    const More = async () => {
        const b = box.querySelector('#lp_cs_more');
        if (store.isDemo()) { toast('Bemutató módban nincs AI.'); return; }
        b.disabled = true; b.innerHTML = '<i class="fa-solid fa-spinner fa-spin me-1"></i>Készül…';
        try {
            const r = await store.aiCall('exercises', { topic: m?.title || step.title, level: step.level, kind: 'fill', count: 8 });
            const add = (r.exercises || []).map(e => ({ type: 'fill', q: e.q, a: e.answers, explain: e.explain_hu }));
            pool.push(...add);
            toast(`${add.length} új feladat jött, keverve kapod őket.`);
        } catch (e) { toast(e.message, 4000); }
        b.disabled = false; b.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles me-1"></i>Új feladatok az AI-tól';
    };

    box.addEventListener('keydown', (e) => {
        if (e.key !== 'Enter') return;
        e.preventDefault();
        if (box.querySelector('#lp_cs_check') && !box.querySelector('#lp_cs_check').classList.contains('d-none')) Check();
        else if (answered) Next();
    });
    Head();
    if (mode === 'review') {
        box.innerHTML = `<div class="lp-tip"><i class="fa-solid fa-rotate me-1"></i><b>Ismétlés esedékes.</b> ${REVIEW_N} vegyes feladat: ha 80% megy, a lépés kész marad, és legközelebb ritkábban jön.</div>
            <button class="btn btn-lp mt-2" id="lp_cs_rv">Kezdjük</button> <button class="btn btn-outline-secondary mt-2" id="lp_cs_skip">Inkább csak gyakorlok</button>`;
        box.querySelector('#lp_cs_rv').addEventListener('click', Next);
        box.querySelector('#lp_cs_skip').addEventListener('click', () => { mode = 'stage'; Next(); });
    } else if (mode === 'guide') Guide();
    else Next();
}
