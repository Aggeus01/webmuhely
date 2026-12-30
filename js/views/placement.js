// Gyors szintfelmero (kb. 3 perc): 8-14 kerdes, utana par sajat mondat (kihagyhato), vegul az AI ertekelese:
// mi a szinted, mivel kezdj, mit nezz at. Belepes nelkul is kitoltheto: a szintet akkor is megmondja, de nem ment semmit, es az AI sem ertekel. A kerdesek valasztasa: js/placementtest.js, az AI: js/placementai.js.
import * as store from '../store.js';
import { esc, levelBadge, speak } from '../ui.js';
import { setAiContext } from '../ai.js';
import { featureOn } from '../features.js';
import { ownWords } from '../ownwords.js';
import { activeGoal, goalText } from '../goal.js';
import { lastPlacement, addPlacement, choosePath, askedBefore, rememberAsked, levelProgress, progressBar } from '../placement.js';
import { examResults, levelHistory, historyHtml, changeText } from '../levelhistory.js';
import { createTest, suggest, MAX_QUESTIONS } from '../placementtest.js';
import { aiEvaluation } from '../placementai.js';
import { LEVELS, LEVEL_NAMES } from '../data/content.js';
import { SKILL_NAMES } from '../data/placement.js';
import { CEFR } from '../data/cefr.js';
import { stepById } from '../data/course.js';
import { unlockStep } from '../courseprogress.js';
import { askResume, dropPlace, keepPlace, savedPlace } from '../resume.js';
import { shuffle } from '../util.js';
import { placementStrengths } from '../examfit.js';
import { firstTipHtml } from './examfit.js';

export const START_LEVELS = [['A1', 'Teljesen kezdő vagyok', 'Most kezdem, vagy csak pár szót tudok.'], ['A2', 'Tanultam egy kicsit', 'Bemutatkozni, vásárolni már tudok.'],
    ['B1', 'Elboldogulok', 'Egyszerű beszélgetés, levél, utazás megy.'], ['B2', 'Elég jól tudok', 'Filmet, cikket nagyjából értek, folyékonyan beszélek.'],
    ['C1', 'Nagyon jól tudok', 'Nehéz szövegeket is értek, árnyaltan fogalmazok.']];
const SKILL_LINKS = {
    vocab: ['vocab', '#/vocab', 'Szavak témánként', 'a szókincs kérdésekben hibáztál'],
    reading: ['learn', '#/learn/reading', 'Rövid olvasmányok', 'az olvasott szöveg értése még nem biztos'],
    listening: ['listening', '#/listening', 'Hallás utáni értés', 'a hallott mondat értése még nem biztos'],
};

const Page = (title, body) => `<div class="lp-page lp-pl" data-noword>
    <div class="lp-section-title"><i class="fa-solid fa-ruler"></i>${title}</div>${body}</div>`;

// mi alapjan merunk: a KER szintjei; now: a diak szintje (kiemelve)
const LevelsHtml = (now = '') => `<details class="lp-box"${now ? '' : ' open'}><summary>Mi alapján mérünk?</summary>
    <p class="mt-2">A <b>KER</b> szerint: ez a közös európai szintrendszer, a nyelvvizsgák szintjei is ezt követik. Négy dolgot nézünk: nyelvtan, szókincs, olvasott és hallott szöveg értése, és ha írsz pár mondatot, azt is.</p>
    <ul class="lp-pl-levels">${LEVELS.map(l => `<li${l === now ? ' class="now" aria-current="true"' : ''}>${levelBadge(l)}<span>${CEFR[l].can}</span></li>`).join('')}</ul>
    <p class="small text-muted mb-0">Ez gyors, tájékoztató felmérés, nem hivatalos nyelvvizsga. A legfelső, C2 szintet nem méri.</p></details>`;

// a szintfelmeresek es a probavizsgak egyutt
async function History(user) {
    const [progress, results] = await Promise.all([store.progressList().catch(() => []), examResults()]);
    return { progress, history: levelHistory(user, progress, results) };
}

// belepve, ha mar van eredmenye: a szintje, a haladasa, es amit meg at kell neznie
async function MyLevelHtml(user) {
    const [course, { progress, history }] = await Promise.all([store.courseList().catch(() => ({})), History(user)]);
    if (!history.now) return '';
    const last = lastPlacement(user) || {}, p = levelProgress(user, course);
    const steps = [...new Set([last.start, ...(last.review || [])])].map(stepById).filter(Boolean);
    const since = progress.filter(t => t.module_id !== 'placement' && t.completed_at > history.now.date).length;
    const Pct = id => Math.min(100, course[id] || 0);
    return `<div class="lp-box"><h3>A szintem és a haladásom</h3>
        <div class="lp-pl-level mt-0">${levelBadge(user.level)} <span>${LEVEL_NAMES[user.level]}</span></div>
        ${historyHtml(history)}
        <h3 class="mt-3">Mennyit gyakoroltál?</h3>
        <div class="lp-pl-prog">${progressBar(p.pct)}<b>${p.pct}%</b></div>
        <p class="small text-muted">${p.done} lecke kész a szintedhez tartozó ${p.all} nyelvtani leckéből.${since ? ` Az utolsó mérés óta ${since} másik feladatot is megoldottál.` : ''}${p.pct >= 90 ? ' <b>Itt az ideje újra felmérni magad!</b>' : ''}</p>
        ${steps.length ? `<h3 class="mt-3">Ezt ajánlottam átnézésre</h3>${steps.map(s => Row(`#/course/${s.id}`, s.title, Pct(s.id) >= 100 ? 'Kész' : Pct(s.id) ? `${Pct(s.id)}%-nál tartasz` : 'Még nem kezdted el', s.id)).join('')}` : ''}</div>`;
}

const Row = (href, title, why, step) => `<a class="lp-pl-row" href="${href}" ${step ? `data-step="${step}"` : ''}><span><b>${esc(title)}</b>${why ? `<small>${esc(why)}</small>` : ''}</span><i class="fa-solid fa-chevron-right"></i></a>`;
// a felmeresen ajanlott lecke akkor is megnyilik, ha a sorrend szerint meg zarva lenne
const OpenSteps = (main) => main.querySelectorAll('[data-step]').forEach(a => a.addEventListener('click', () => unlockStep(a.dataset.step)));

export async function viewPlacement(main) {
    setAiContext('Szintfelmérő');
    const user = store.currentUser();
    const mine = user ? await MyLevelHtml(user) : '';
    main.innerHTML = Page('Gyors szintfelmérő', `${mine}<div class="lp-box">
        <p class="fs-5 mb-2"><b>3 perc</b>, és megtudod, mi a szinted, és mivel érdemes kezdened.${user ? '' : ' Belépés sem kell hozzá.'}</p>
        <ul class="lp-pl-steps">
            <li><b>Kb. 10 rövid kérdés.</b> Mindig a tudásodhoz igazodik a következő.</li>
            <li><b>Azonnal látod a szintedet,</b> és hogy mivel kezdj.</li>
            <li><b>Az AI is kiértékeli${user ? '' : ', ha belépsz'}:</b> írsz pár mondatot, és megmondja, mit nézz át.</li>
        </ul>
        <p class="small text-muted">Ha valamit nem tudsz, ne tippelj, nyomd meg a „Nem tudom” gombot. Így lesz pontos az eredmény.</p>
        <div class="d-flex flex-wrap gap-2">
            <button class="btn btn-lp btn-lg" id="lp_pl_go"><i class="fa-solid fa-play me-2"></i>${mine ? 'Új felmérés' : 'Kezdjük'}</button>
            ${mine ? '' : '<button class="btn btn-outline-secondary" id="lp_pl_zero">Teljesen kezdő vagyok</button>'}
        </div>
        ${user?.role === 'student' && user.only_assigned ? '<p class="small text-muted mt-3 mb-0">A szintedet a tanárod állítja be, de a teszt eredményét ő is látja.</p>' : ''}</div>${LevelsHtml(mine && user.level)}`);
    OpenSteps(main);
    main.querySelector('#lp_pl_go').addEventListener('click', () => Questions(main, createTest(askedBefore())));
    const old = savedPlace('placement', 7);
    if (old) askResume(main.querySelector('.lp-page > .lp-box'), { where: `szintfelmérő, ${old.answers.length} kérdésre már válaszoltál`,
        go: () => { const test = createTest(askedBefore()); test.restore(old); Questions(main, test); }, again: () => Questions(main, createTest(askedBefore())) });
    main.querySelector('#lp_pl_zero')?.addEventListener('click', () => Evaluate(main, { level: 'A1', answers: [], text: '' }));
}

// ---------- 1. kerdesek ----------
function Questions(main, test) {
    const q = test.next();
    if (!q) {
        const done = { level: test.level(), points: test.points(), answers: test.answers };
        // az AI csak belepve ertekel, a vendeg rogton a szintjet latja
        if (!store.currentUser()) { Evaluate(main, { ...done, text: '' }); return; }
        rememberAsked(test.answers);
        OwnSentences(main, done);
        return;
    }
    const n = test.answers.length;
    const options = shuffle(q.o.map((text, i) => ({ text, i })));
    main.innerHTML = Page('Gyors szintfelmérő', `<div class="lp-box">
        <div class="small text-muted mb-1">${n + 1}. kérdés · ${SKILL_NAMES[q.skill]}</div>
        <div class="progress mb-3" style="height:6px"><div class="progress-bar bg-danger" style="width:${Math.round(n / MAX_QUESTIONS * 100)}%"></div></div>
        ${q.skill === 'reading' ? `<div class="lp-exam-text lp-en mb-3" style="max-height:none">${esc(q.text)}</div>` : ''}
        ${q.skill === 'listening' ? `<div class="text-center mb-3"><button class="btn btn-ink btn-lg" id="lp_pl_play"><i class="fa-solid fa-volume-high me-2"></i>Meghallgatom</button>
            <div><button class="btn btn-link btn-sm text-muted" id="lp_pl_mute">Most nem tudok hangot hallgatni</button></div></div>` : ''}
        <div class="lp-pl-q lp-en">${esc(q.q)}</div>
        <div class="lp-pl-answers">${options.map(x => `<button class="lp-pl-opt" data-pick="${x.i}"><span class="lp-en">${esc(x.text)}</span></button>`).join('')}</div>
        <button class="btn btn-link text-muted mt-2 px-0" data-pick="-1"><i class="fa-regular fa-circle-question me-1"></i>Nem tudom</button></div>`);
    window.scrollTo(0, 0);
    const Quiet = () => { if ('speechSynthesis' in window) speechSynthesis.cancel(); };
    main.querySelector('#lp_pl_play')?.addEventListener('click', () => speak(q.say, 0.9));
    main.querySelector('#lp_pl_mute')?.addEventListener('click', () => { Quiet(); test.skipSound(); Questions(main, test); });
    main.querySelectorAll('[data-pick]').forEach(b => b.addEventListener('click', () => {
        Quiet();
        test.answer(q, Number(b.dataset.pick));
        keepPlace('placement', test.save());
        Questions(main, test);
    }, { once: true }));
}

// ---------- 2. par sajat mondat (kihagyhato) ----------
function OwnSentences(main, { level, points, answers }) {
    const Done = text => Evaluate(main, { level, points, answers, text });
    if (store.isDemo() || !answers.length) { Done(''); return; }
    main.innerHTML = Page('Gyors szintfelmérő', `<div class="lp-box">
        <label class="lp-pl-q d-block" for="lp_pl_text">Írj 2–3 mondatot angolul: mit csináltál tegnap, és mit fogsz csinálni holnap?</label>
        <p class="small text-muted">Ebből látja az AI, hogyan fogalmazol. Nem baj, ha hibás, úgy írd, ahogy magadtól tudod.</p>
        <textarea class="form-control lp-en" id="lp_pl_text" rows="4" maxlength="600" lang="en" spellcheck="false" autocomplete="off" placeholder="Yesterday I…"></textarea>
        <div class="d-flex flex-wrap gap-2 mt-3">
            <button class="btn btn-lp btn-lg" id="lp_pl_send"><i class="fa-solid fa-wand-magic-sparkles me-2"></i>Kérem az értékelést</button>
            <button class="btn btn-outline-secondary" id="lp_pl_skip">Kihagyom</button></div></div>`);
    window.scrollTo(0, 0);
    const ta = main.querySelector('#lp_pl_text');
    ownWords(ta);
    main.querySelector('#lp_pl_send').addEventListener('click', () => Done(ta.value.trim()));
    main.querySelector('#lp_pl_skip').addEventListener('click', () => Done(''));
}

// ---------- 3. ertekeles ----------
async function Evaluate(main, { level, points = 0, answers, text }) {
    dropPlace('placement');
    const user = store.currentUser();
    main.innerHTML = Page('Gyors szintfelmérő', `<div class="lp-box text-center py-5" role="status" id="lp_pl_wait">
        <i class="fa-solid fa-spinner fa-spin fa-2x text-danger mb-3"></i><div class="fs-5">Kiértékelem a válaszaidat…</div><div class="small text-muted">Pár másodperc az egész.</div></div>`);
    window.scrollTo(0, 0);
    const course = user ? await store.courseList().catch(() => ({})) : {};
    const own = suggest(level, answers, course);
    const goal = activeGoal(user);
    const ai = user && answers.length ? await aiEvaluation({ level, answers, suggestion: own, text, goal: goal ? goalText(goal) : '' }) : null;
    const finalLevel = ai?.level || level;
    // ha az AI a mondatok alapjan mas szintet mondott, a sajat javaslat is ahhoz igazodjon
    const base = finalLevel === level ? own : suggest(finalLevel, answers, course);
    const result = {
        level: finalLevel, points: InLevel(points, finalLevel), answers, ai,
        start: ai?.start || base.start,
        review: ai?.review.length ? ai.review : base.review.map(step => ({ step, why: MistakeOf(step, answers) })),
        skills: base.skills,
    };
    result.review = result.review.filter(x => x.step !== result.start);
    // ha kozben elment az oldalrol, a szint akkor is mentodik, de a masik oldalt nem irjuk felul
    const stay = !!main.querySelector('#lp_pl_wait');
    const saved = await Save(user, result);
    result.change = user ? changeText((await History(user)).history) : '';
    if (stay && main.querySelector('#lp_pl_wait')) Result(main, result, saved);
}

// ha az AI a szomszed szintet allapitotta meg, a pontszam is annak a savjaba keruljon
function InLevel(points, level) {
    const from = LEVELS.indexOf(level) * 20;
    return Math.max(from, Math.min(from + (level === 'C1' ? 20 : 19), points));
}

function MistakeOf(step, answers) {
    const miss = answers.find(a => !a.ok && a.q.step === step.id);
    return miss ? `itt hibáztál: ${miss.q.q.replace('___', '…')}` : 'ezen a szinten ez is kell';
}

async function Save(user, { level, points, answers, start, review }) {
    if (!user) return '';      // a vendeg eredmenyet nem mentjuk
    await addPlacement(user, { level, points, date: new Date().toISOString(), start: start?.id || null, review: review.map(x => x.step.id), path: 'level', strengths: placementStrengths(answers, points) });
    if (start) unlockStep(start.id);
    try { await store.progressSet('placement', LEVELS.indexOf(level) * 20 + 20); } catch (e) { /* nem kritikus */ }
    if (user.level === level) return 'Ez a szint van beállítva nálad, a tananyag már ehhez igazodik. Az eredményt a profilodhoz mentettem.';
    try {
        await store.userUpdate(user.id, { level });
        document.dispatchEvent(new CustomEvent('lp:glossary-changed'));
        return 'Beállítottam a szintedet, a tananyag és a napi terv ehhez igazodik. Az eredményt a profilodhoz mentettem.';
    } catch (e) { return 'A szintedet a tanárod állítja be, de ő is látja ezt az eredményt.'; }
}

function Result(main, { level, points, answers, ai, start, review, skills, change }, saved) {
    const user = store.currentUser();
    if (!user) { GuestResult(main, { level, points, answers, start, review }); return; }
    const { app, mine } = store.settingsNow();
    const on = id => featureOn(id, user, app, mine);
    const lessons = on('course');
    const wrong = answers.filter(a => !a.ok);
    const more = skills.map(k => SKILL_LINKS[k]).filter(l => on(l[0]));
    main.innerHTML = `<div class="lp-page lp-pl">
        <div class="lp-section-title"><i class="fa-solid fa-ruler"></i>Az eredményed</div>
        <div class="lp-box">
            <div class="lp-pl-level mt-0">${levelBadge(level)} <span>${LEVEL_NAMES[level]}</span></div>
            ${change ? `<p class="lp-lv-change mt-2 mb-1">${esc(change)}.</p>` : ''}
            <p class="mt-2 mb-1">${esc(ai ? ai.why : CEFR[level].can)}</p>
            ${ai?.good ? `<p class="mb-1"><i class="fa-solid fa-check text-success me-2"></i>${esc(ai.good)}</p>` : ''}
            <p class="small text-muted mb-0">${saved}${ai || !answers.length || store.isDemo() ? '' : ' Az AI most nem válaszolt, ezért ez az eredmény csak a kérdésekből készült.'}</p>
        </div>
        ${start && lessons ? `<section class="lp-now"><a class="lp-now-btn" href="#/course/${start.id}" data-path="level">
            <span class="lp-now-ico"><i class="fa-solid fa-flag-checkered"></i></span>
            <span class="flex-grow-1"><span class="lp-now-over">Ezzel kezdd</span><span class="lp-now-title">${esc(start.title)}</span>
                <span class="lp-now-sub">${esc(ai?.startWhy || 'Innen érdemes továbblépned a szinteden.')}</span></span>
            <i class="fa-solid fa-arrow-right lp-now-go"></i></a></section>
        <a class="lp-box lp-pl-alt" href="#/course/basics" data-path="basics"><span><b>Vagy előbb az alapok, gyorsan</b>
            <small>2–3 alkalom alatt átnézed az alapokat a Londinium módszerrel. Amit már tudsz, a helyére kerül, és olyat is hallhatsz, amit eddig nem mondtak el.</small></span>
            <i class="fa-solid fa-arrow-right"></i></a>` : ''}
        ${firstTipHtml({ user, level, points, answers })}
        ${(review.length && lessons) || more.length ? `<div class="lp-box"><h3>Ezt érdemes átnézned</h3>
            ${lessons ? review.map(x => Row(`#/course/${x.step.id}`, x.step.title, x.why, x.step.id)).join('') : ''}
            ${more.map(([, href, title, why]) => Row(href, title, why)).join('')}</div>` : ''}
        ${ai?.fixes.length ? `<div class="lp-box"><h3>A mondataidból</h3>${ai.fixes.map(f => `<div class="lp-ex bad"><div class="lp-en"><s class="text-danger">${esc(f.wrong)}</s></div>
            <div class="lp-en"><b class="text-success">${esc(f.right)}</b></div>${f.why ? `<div class="small">${esc(f.why)}</div>` : ''}</div>`).join('')}</div>` : ''}
        ${wrong.length ? `<details class="lp-box"><summary>A hibás válaszaid (${wrong.length})</summary>${wrong.map(WrongHtml).join('')}</details>` : ''}
        ${LevelsHtml(level)}
        <div class="d-flex flex-wrap gap-2"><a class="btn btn-outline-secondary" href="#/">Kezdőlap</a>
            <button class="btn btn-outline-secondary" id="lp_pl_again"><i class="fa-solid fa-rotate me-1"></i>Újra</button></div></div>`;
    window.scrollTo(0, 0);
    OpenSteps(main);
    // a valasztott utat a napi terv is koveti
    main.querySelectorAll('[data-path]').forEach(a => a.addEventListener('click', () => choosePath(user, a.dataset.path)));
    main.querySelector('#lp_pl_again').addEventListener('click', () => viewPlacement(main));
}

// belepes nelkul: a szint es a javaslat latszik, a leckek es az AI-ertekeles belepes utan
function GuestResult(main, { level, points, answers, start, review }) {
    const topics = [start, ...review.map(x => x.step)].filter(Boolean).slice(0, 4);
    const wrong = answers.filter(a => !a.ok);
    main.innerHTML = Page('Az eredményed', `<div class="lp-box">
            <div class="lp-pl-level mt-0">${levelBadge(level)} <span>${LEVEL_NAMES[level]}</span></div>
            <p class="mt-2 mb-0">${esc(CEFR[level].can)}</p></div>
        <div class="lp-box"><h3>Ezzel érdemes kezdened</h3><ol class="lp-pl-steps">${topics.map(s => `<li>${esc(s.title)}</li>`).join('')}</ol></div>
        ${firstTipHtml({ user: null, level, points, answers })}
        <section class="lp-now"><a class="lp-now-btn" href="#/login"><span class="lp-now-ico"><i class="fa-solid fa-wand-magic-sparkles"></i></span>
            <span class="flex-grow-1"><span class="lp-now-over">Belépés, regisztráció</span><span class="lp-now-title">Belépve az AI is kiértékel</span>
                <span class="lp-now-sub">Megmondja, mit nézz át, az eredményed a profilodban marad, és látod, mennyit haladsz. Ezt a mostanit nem mentettük el.</span></span>
            <i class="fa-solid fa-arrow-right lp-now-go"></i></a></section>
        ${wrong.length ? `<details class="lp-box"><summary>A hibás válaszaid (${wrong.length})</summary>${wrong.map(WrongHtml).join('')}</details>` : ''}
        ${LevelsHtml(level)}
        <button class="btn btn-outline-secondary" id="lp_pl_again"><i class="fa-solid fa-rotate me-1"></i>Újra</button>`);
    window.scrollTo(0, 0);
    main.querySelector('#lp_pl_again').addEventListener('click', () => viewPlacement(main));
}

function WrongHtml({ q, pick }) {
    return `<div class="lp-ex bad"><div class="small text-muted">${levelBadge(q.level)} ${SKILL_NAMES[q.skill]}</div>
        ${q.text ? `<div class="small lp-en mb-1">${esc(q.text)}</div>` : ''}${q.say ? `<div class="small lp-en mb-1"><i class="fa-solid fa-volume-high me-1"></i>„${esc(q.say)}”</div>` : ''}
        <div class="lp-en">${esc(q.q)}</div>
        <div class="small">${pick >= 0 ? `Te: <span class="text-danger">${esc(q.o[pick])}</span> · ` : ''}Helyes: <b class="text-success">${esc(q.o[q.a])}</b></div></div>`;
}
