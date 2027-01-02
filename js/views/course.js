// Nyelvtani gyakorlok: szintenkent (A1-C1) sorba rendezett lepesek. Minden lepes: szakaszos,
// egyesevel jovo feladatok (felismeres -> kitoltes -> atalakitas -> szorend -> vegyes ismetles), amig tenyleg megy.
// Magyarazni a Nyelvtan roviden nagy tablaja magyaraz, onnan jon es oda visz vissza gomb (boardKeyOf).
// Amirol ott meg nincs szo (be, have got), az elott megmarad a kepernyonkenti lecke (lessonplay.js).
// Kesz lepeseknel idonkent ismetlo kor jon; ha az nem sikerul, a lepes visszaesik.
import { BankTiles, OrderClicks, ExerciseHtml, CheckExercises } from './learn.js';
import * as store from '../store.js';
import { esc, toast, levelBadge } from '../ui.js';
import { backLink, goBack } from '../back.js';
import { viewEq } from './equation.js';
import { cribHtml, playLesson } from './lessonplay.js';
import { setAiContext, openAi } from '../ai.js';
import { moduleById } from '../modules.js';
import { featureOn } from '../features.js';
import { boardKeyOf } from '../data/gramsum.js';
import { practiceHelp } from '../practicehelp.js';
import { makeOne } from '../data/gramgen.js';
import { STEPS, COURSE_LEVELS, stepById, TEST_N, TEST_PASS, REVIEW_N, MIN_ACC, REVIEW_DAYS } from '../data/course.js';
import { askResume, dropPlace, keepPlace, savedPlace } from '../resume.js';
import { shuffle } from '../util.js';
import { makeFresh } from '../freshtasks.js';
import { lockedNotice, mySteps, myTopic, topicLocked } from '../mypackages.js';
import { topicKey } from '../packages.js';
import { loadProgress, mergeFromServer, reviewDue, pctOf, isOpen, levelRank, stepState, stagesOf, ruleParts, stageDone, saveProgress, accuracy, addPoint, addAnswer, syncStep, today, addDays } from '../courseprogress.js';

const boardOn = (user) => { const { app, mine } = store.settingsNow(); return featureOn('gramsum', user, app, mine); };

// ---------- a gyakorlok listaja ----------
export async function viewCourse(main, stepId) {
    if (stepId && topicLocked(main, stepId, '#/course')) return;
    if (/^eq/.test(stepId || '')) return viewEq(main, stepId);
    if (stepId) return viewStep(main, stepId);
    setAiContext('Nyelvtan tanfolyam: szintenként sorba rendezett nyelvtani lépések, végtelen gyakorlással', '', 'Nyelvtani gyakorlók');
    const user = store.currentUser();
    const st = loadProgress();
    await mergeFromServer(st);
    let level = ''; // a megnyitott szint fule
    const Draw = () => {
        const due = mySteps().filter(s => reviewDue(st.steps[s.id]));
        const next = mySteps().find(s => pctOf(st, s) < 100 && !reviewDue(st.steps[s.id]) && isOpen(st, s, user));
        level = level || next?.level || (COURSE_LEVELS.includes(user?.level) ? user.level : 'A1');
        const need = STEPS.filter(s => levelRank(s.level) <= levelRank(level));
        const needPct = Math.round(need.reduce((a, s) => a + pctOf(st, s), 0) / need.length);
        const steps = STEPS.map(s => {
            const pct = pctOf(st, s), open = isOpen(st, s, user);
            const state = !myTopic(s.id) ? 'shut' : reviewDue(st.steps[s.id]) ? 'due' : pct >= 100 ? 'done' : s === next ? 'now' : !open ? 'lock' : pct > 0 ? 'part' : 'open';
            return { id: s.id, title: s.title, level: s.level, pct, state };
        });
        const go = pctOf(st, next || STEPS[0]) || st.steps[next?.id]?.ls ? 'Folytatom' : 'Kezdjük';
        const ICON = { done: 'fa-check', due: 'fa-rotate', lock: 'fa-lock', shut: 'fa-lock', now: 'fa-play' };
        const WORD = { done: 'Kész', due: 'Ismétlés', lock: 'Zárva', shut: 'Nincs a csomagodban', now: 'Itt tartasz', open: '', part: '' };
        main.innerHTML = `<div class="lp-page lp-gr co">
            <h1>Nyelvtani gyakorlók</h1>
            ${due.length ? `<div class="lp-gr-due"><i class="fa-solid fa-rotate me-2"></i><b>Ismétlés esedékes:</b> ${due.map(s => `<a href="#/course/${s.id}">${esc(s.title)}</a>`).join(', ')}</div>` : ''}
            <div class="co-top"><p class="lp-gr-p">Feladatok és tesztek, sorban.${boardOn(user) ? ' Ha valami még nem világos, a <a href="#/summary">Nyelvtan röviden</a> nagy tábláján elmagyarázza a tanár.' : ''}</p>${next ? `<a class="btn btn-ink" href="#/course/${next.id}">${go}: ${esc(next.title)}</a>` : ''}</div>
            <div class="gs-tabs co-tabs" role="tablist" aria-label="Szintek">${COURSE_LEVELS.map(l => { const ls = steps.filter(s => s.level === l); return `<button type="button" role="tab" data-level="${l}" aria-selected="${l === level}">${l}<small>${ls.filter(s => s.pct >= 100 || s.state === 'due').length} / ${ls.length} kész</small></button>`; }).join('')}</div>
            <ul class="co-list">${steps.filter(s => s.level === level).map(s => `<li class="${s.state}">${s.state === 'lock' ? '<button type="button" data-lock="1">' : s.state === 'shut' ? `<button type="button" data-shut="${s.id}">` : `<a href="#/course/${s.id}">`}<span class="t">${esc(s.title)}</span><span class="s">${ICON[s.state] ? `<i class="fa-solid ${ICON[s.state]}" aria-hidden="true"></i>` : ''} ${WORD[s.state]}${s.pct && s.pct < 90 ? ` ${s.pct}%` : ''}</span>${['lock', 'shut'].includes(s.state) ? '</button>' : '</a>'}</li>`).join('')}</ul>
            <p class="co-pct"><b>${needPct}%</b> megvan abból, ami ${level[0] === 'A' ? 'az' : 'a'} ${level} szinthez kell.</p>
            <p class="lp-gr-p">Csak gyakorolnál valamit, sorrend nélkül? <a href="#/gram">Szabad gyakorlás bármelyik igeidőből</a>.</p>
            <div id="lp_learn_bank"></div>
        </div>`;
        main.querySelectorAll('[data-lock]').forEach(b => b.addEventListener('click', () => toast('Ez még zárva van. Előbb fejezd be az előző leckét, vagy írd meg ott a „Már tudom” tesztet.', 4000)));
        main.querySelectorAll('[data-shut]').forEach(b => b.addEventListener('click', () => lockedNotice(topicKey(b.dataset.shut))));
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
    const st = loadProgress();
    await mergeFromServer(st);
    if (!isOpen(st, step, user)) { toast('Ez a lépés még zárva van: előbb az előzőt fejezd be.', 3500); location.hash = '#/course'; return; }
    const m = moduleById(step.lesson);
    const s = stepState(st, id);
    const stages = stagesOf(step);
    const idx = STEPS.indexOf(step);
    const nextStep = STEPS.slice(idx + 1).find(x => myTopic(x.id));
    const earlier = STEPS.slice(0, idx).filter(x => x.topics && x.id !== 'all' && myTopic(x.id)).flatMap(x => x.topics);
    setAiContext(`Nyelvtan tanfolyam: ${step.title} (${step.en}, ${step.level})`, (m?.html || '').replace(/<[^>]+>/g, ' ').slice(0, 4000));

    const chunks = ruleParts(m?.html);
    const board = boardOn(user) ? boardKeyOf(id) : '';
    const boardLink = (cls, text) => `<a class="btn btn-sm ${cls}" href="#/summary/${board}"><i class="fa-solid fa-chalkboard-user me-1"></i>${text}</a>`;
    const guideOn = !board && !s.done && !s.test && !s.gskip && (s.g || 0) < chunks.length && (s.quick || !Object.keys(s.st).length);
    const help = practiceHelp(boardKeyOf(id), { id, title: step.title, page: (m?.html || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').slice(0, 4000), replay: true });
    let mode = reviewDue(s) ? 'review' : guideOn ? 'guide' : 'stage';
    let cur = stages.find(g => !stageDone(s.st[g.k], g))?.k || stages[stages.length - 1].k;
    let ex = null, answered = false, said = '', run = null; // run: teszt / ismetles {n, ok, total}
    let pool = [];

    const Pool = () => {
        if (!pool.length) pool = shuffle((m?.exercises || []).map(e => ({ ...e })));
        return pool.pop();
    };
    const Fresh = (make) => makeFresh(make, e => `${e.q}|${e.a}`);   // ugyanaz a mondat ne jojjon vissza
    const NewEx = () => {
        if (mode !== 'stage' || cur === 'mixed') {
            if (!step.topics) return Pool();
            const useEarlier = earlier.length && Math.random() < (mode === 'stage' ? 0.3 : 0.15);
            return Fresh(() => makeOne(useEarlier ? earlier : step.topics, null));
        }
        if (cur === 'lesson') return Pool();
        return Fresh(() => makeOne(step.topics, cur));
    };

    main.innerHTML = `<div class="lp-page" style="max-width:760px">
        ${backLink(/^\/course\/./, '#/course', 'Vissza a nyelvtanhoz')}
        <div class="d-flex flex-wrap align-items-center gap-2 mt-2 mb-2"><span class="lp-course-num">${idx + 1}</span>
            <h2 class="mb-0" style="font-weight:700;font-size:1.4rem">${esc(step.title)}</h2> <span class="text-muted">${esc(step.en)}</span> ${levelBadge(step.level)}</div>
        <div id="lp_cs_head"></div>
        <div class="lp-box" id="lp_cs_box"></div>
        <details class="lp-box" id="lp_cs_crib"><summary class="fw-bold"><i class="fa-solid fa-note-sticky me-1 text-danger"></i>Puska</summary>${cribHtml(step.id)}</details>
        <details class="lp-box lp-lesson lp-selectable" id="lp_cs_expl"><summary class="fw-bold"><i class="fa-solid fa-book-open me-1 text-danger"></i>Részletes szabály${board ? '' : ' és hangos magyarázat'}</summary>
            <div class="my-3" id="lp_cs_talk"></div>${m?.html || ''}
            <button class="btn btn-sm btn-outline-secondary mt-2" id="lp_cs_ai"><i class="fa-solid fa-robot me-1"></i>Magyarázd el másképp</button></details>
        </div>`;
    const head = main.querySelector('#lp_cs_head'), box = main.querySelector('#lp_cs_box');
    // hangos magyarazat (es az admin felvevoje): csak kinyitaskor toltjuk be, hogy egy hiba itt ne akassza meg a leckét
    if (!board) main.querySelector('#lp_cs_expl').addEventListener('toggle', () => {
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
            onStep: (k) => { if (!seen) { s.ls = k; saveProgress(st); } },
            onExit: () => goBack(/^\/course\/./, '#/course'),
            onTest: s.done || s.test ? null : () => Test(),
            onDone: () => { s.g = chunks.length; s.ls = 0; saveProgress(st); mode = 'stage'; run = null; Next(); window.scrollTo(0, 0); },
        });
    };
    const placeId = 'run:' + id;     // a felbehagyott teszt vagy ismetlo kor; a tobbi feladat haladasa az s-ben van
    const Test = () => { mode = 'test'; run = { n: TEST_N, ok: 0, total: 0 }; Next(); };
    main.querySelector('#lp_cs_ai').addEventListener('click', () => openAi(`Magyarázd el nagyon egyszerűen, magyarul: ${step.title} (${step.en}). Hogyan képezzük (állító, tagadó, kérdő), mikor használjuk, és adj 5 hétköznapi példát fordítással.`));
    OrderClicks(box);

    const Head = () => {
        const p = pctOf(st, step);
        head.innerHTML = `<div class="lp-box py-2 mb-3"><div class="d-flex flex-wrap align-items-center gap-2 mb-1"><b>Elsajátítás: ${p}%</b>
                ${reviewDue(s) ? '<span class="badge text-bg-warning">ismétlés esedékes</span>' : s.done || s.test ? '<span class="badge text-bg-success">kész</span>' : ''}
                ${s.done && s.rv?.next && !reviewDue(s) ? `<span class="small text-muted">következő ismétlés: ${esc(s.rv.next)}</span>` : ''}</div>
            <div class="progress mb-2" style="height:10px"><div class="progress-bar ${p >= 100 ? 'bg-success' : 'bg-danger'}" style="width:${p}%"></div></div>
            <div class="d-flex flex-wrap gap-2">${board ? boardLink('btn-ink', 'Magyarázat a nagy táblán') : `<button class="btn btn-sm btn-ink" data-guide="1"><i class="fa-solid fa-chalkboard-user me-1"></i>Lecke${(s.g || 0) >= chunks.length || s.gskip ? ' újra' : ''}</button>`}${stages.map((g, k) => {
                const r = s.st[g.k], dn = stageDone(r, g) || s.test;
                return `<button class="btn btn-sm ${mode === 'stage' && g.k === cur ? 'btn-ink' : dn ? 'btn-outline-success' : 'btn-outline-secondary'}" data-stage="${g.k}">${dn ? '<i class="fa-solid fa-check me-1"></i>' : ''}${k + 1}. ${esc(g.name)} <span class="opacity-75">${Math.min(r?.ok || 0, g.goal)}/${g.goal}</span></button>`;
            }).join('')}
            ${!(s.done || s.test) ? `<button class="btn btn-sm btn-outline-secondary ms-auto" id="lp_cs_test" title="${TEST_N} vegyes feladat; ${Math.round(TEST_PASS * 100)}%-tól késznek számít"><i class="fa-solid fa-forward me-1"></i>Már tudom: teszt</button>` : ''}</div></div>`;
        head.querySelectorAll('[data-stage]').forEach(b => b.addEventListener('click', () => { if (mode !== 'stage') { mode = 'stage'; run = null; } cur = b.dataset.stage; Next(); }));
        head.querySelector('[data-guide]')?.addEventListener('click', () => Guide());
        head.querySelector('#lp_cs_test')?.addEventListener('click', () => Test());
    };

    const Next = () => {
        Head();
        if (run && run.total >= run.n) return Finish();
        if (mode === 'review' && !run) run = { n: REVIEW_N, ok: 0, total: 0 };
        ex = NewEx();
        answered = false; said = '';
        if (!ex) { box.innerHTML = '<div class="text-muted">Ehhez a lépéshez még nincs feladat.</div>'; return; }
        const g = stages.find(x => x.k === cur), r = s.st[cur] || { ok: 0, last: [] };
        const top = mode === 'test' ? `<b><i class="fa-solid fa-forward me-1 text-danger"></i>Már tudom teszt</b> <span class="small text-muted">${run.total + 1}/${run.n} · ${Math.round(TEST_PASS * 100)}% kell</span>`
            : mode === 'review' ? `<b><i class="fa-solid fa-rotate me-1 text-warning"></i>Ismétlő kör</b> <span class="small text-muted">${run.total + 1}/${run.n} · 80% kell, hogy megmaradjon</span>`
            : `<b>${stages.indexOf(g) + 1}. ${esc(g.name)}</b> <span class="small text-muted">${esc(g.hu)}</span>
               <div class="small mt-1">Helyes: <b>${Math.min(r.ok, g.goal)}/${g.goal}</b> · utolsó 10: <b>${(r.last || []).length ? Math.round(accuracy(r.last) * 100) + '%' : '–'}</b> (legalább ${Math.round(MIN_ACC * 100)}% kell)</div>`;
        box.innerHTML = `<div class="mb-2">${top}</div><div id="lp_cs_q">${ExerciseHtml(ex, 0, 1).replace('<b>1.</b> ', '')}</div>
            <div class="d-flex flex-wrap gap-2 mt-2"><button class="btn btn-lp" id="lp_cs_check">Ellenőrzés</button>
            <button class="btn btn-outline-secondary d-none" id="lp_cs_next">Következő <i class="fa-solid fa-arrow-right ms-1"></i></button><span class="d-none" id="lp_cs_why">${board ? boardLink('btn-outline-secondary', 'Nem értem, magyarázd el') : ''}</span><span class="${run ? 'd-none' : ''}" id="lp_cs_ask">${help.button}</span>
            ${!step.topics && mode === 'stage' ? '<button class="btn btn-sm btn-outline-secondary ms-auto" id="lp_cs_more"><i class="fa-solid fa-wand-magic-sparkles me-1"></i>Új feladatok az AI-tól</button>' : ''}</div>
            <div class="small text-muted mt-2">Enter: ellenőrzés, aztán Enter: következő.</div>
            <div id="lp_cs_offer"></div>`;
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
        answered = true; said = val;
        const r0 = await CheckExercises(q, [ex], 'nyelvtan: ' + step.en, null);
        const good = r0.ok === 1;
        box.querySelector('#lp_cs_why').classList.toggle('d-none', good);
        box.querySelector('#lp_cs_ask').classList.remove('d-none');
        box.querySelector('#lp_cs_offer').innerHTML = mode === 'test' ? '' : help.offer(good);      // a teszt közben nem szólunk közbe
        if (good) addPoint();
        if (run) { run.total++; if (good) run.ok++; if (run.total < run.n) keepPlace(placeId, { ...run, mode }); else dropPlace(placeId); }
        else {
            const g = stages.find(x => x.k === cur);
            if (addAnswer(s, g, good)) {
                const nx = stages.find(x => !stageDone(s.st[x.k], x));
                if (!nx) { Complete(); saveProgress(st); syncStep(st, step); return; }
                toast(`Szakasz kész: ${g.name}! Jön: ${nx.name}.`, 3000);
                cur = nx.k;
            }
        }
        saveProgress(st); syncStep(st, step);
        box.querySelector('#lp_cs_check').classList.add('d-none');
        const nb = box.querySelector('#lp_cs_next'); nb.classList.remove('d-none'); nb.focus();
        Head();
    };

    const Complete = () => {
        s.done = today();
        s.rv = { i: 0, next: addDays(today(), REVIEW_DAYS[0]) };
        saveProgress(st); Head();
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
            if (acc >= TEST_PASS) { s.test = true; s.done = today(); s.rv = { i: 0, next: addDays(today(), REVIEW_DAYS[0]) }; msg = `<b>${run.ok}/${run.total}</b> – szuper, ez megy! A lépés kész.`; }
            else msg = `<b>${run.ok}/${run.total}</b> – ehhez ${Math.ceil(TEST_PASS * run.n)} helyes kellett. Semmi gond: gyakoroljunk szakaszonként.`;
        } else {
            if (acc >= 0.8) { const i = Math.min((s.rv?.i || 0) + 1, REVIEW_DAYS.length - 1); s.rv = { i, next: addDays(today(), REVIEW_DAYS[i]) }; msg = `<b>${run.ok}/${run.total}</b> – megmaradt! Következő ismétlés: ${s.rv.next}.`; }
            else {
                s.done = null; s.test = false; s.rv = null;
                const g = stages[stages.length - 1]; const r = s.st[g.k] = s.st[g.k] || { ok: 0, n: 0, last: [] };
                r.ok = Math.floor(Math.min(r.ok, g.goal) / 2); r.last = []; r.doneAt = null;
                msg = `<b>${run.ok}/${run.total}</b> – ez kicsit megkopott. A „${esc(g.name)}” szakaszt újra kell erősíteni, utána megint kész lesz.`;
            }
        }
        saveProgress(st); syncStep(st, step);
        const ok = s.done || s.test;
        mode = 'stage'; run = null;
        cur = stages.find(g => !stageDone(s.st[g.k], g))?.k || stages[stages.length - 1].k;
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

    box.addEventListener('click', (e) => {
        const b = e.target.closest('[data-help]');
        if (b?.dataset.help === 'ask') help.ask({ ask: ex.q, good: [ex.a].flat()[0], said, why: ex.explain || ex.hint || '' });
        if (b?.dataset.help === 'replay') Guide();
    });
    box.addEventListener('keydown', (e) => {
        if (e.key !== 'Enter' || e.target.closest('[data-help], a')) return;
        e.preventDefault();
        if (box.querySelector('#lp_cs_check') && !box.querySelector('#lp_cs_check').classList.contains('d-none')) Check();
        else if (answered) Next();
    });
    Head();
    const old = savedPlace(placeId);
    if (old && (old.mode === 'review' ? mode === 'review' : !s.done && !s.test)) {
        ({ mode } = old); run = { n: old.n, ok: old.ok, total: old.total };
        Next();
        askResume(box, { where: `${mode === 'test' ? 'Már tudom teszt' : 'ismétlő kör'}, ${run.total + 1} / ${run.n}`, again: () => { dropPlace(placeId); run = { n: old.n, ok: 0, total: 0 }; Next(); } });
    } else if (mode === 'review') {
        box.innerHTML = `<div class="lp-tip"><i class="fa-solid fa-rotate me-1"></i><b>Ismétlés esedékes.</b> ${REVIEW_N} vegyes feladat: ha 80% megy, a lépés kész marad, és legközelebb ritkábban jön.</div>
            <button class="btn btn-lp mt-2" id="lp_cs_rv">Kezdjük</button> <button class="btn btn-outline-secondary mt-2" id="lp_cs_skip">Inkább csak gyakorlok</button>`;
        box.querySelector('#lp_cs_rv').addEventListener('click', Next);
        box.querySelector('#lp_cs_skip').addEventListener('click', () => { mode = 'stage'; Next(); });
    } else if (mode === 'guide') Guide();
    else Next();
}
