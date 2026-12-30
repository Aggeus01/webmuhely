// "Melyik nyelvvizsga való nekem?" (#/which): az ajanlott vizsga az erossegek alapjan. A szamitas: js/examfit.js, az AI: js/examfitai.js.
// Az ajanlas nem kotelezo: barmelyik vizsga valaszthato celnak.
import * as store from '../store.js';
import { esc, toast, levelBadge } from '../ui.js';
import { setAiContext } from '../ai.js';
import { featureOn, featureOfPath } from '../features.js';
import { activeGoal, goalText } from '../goal.js';
import { LEVELS } from '../data/content.js';
import { examsOf } from '../data/exams.js';
import { EXAM_FACTS, FIT_QUESTIONS, FIT_NAMES, FIT_PRACTICE, CHECKED, factsOf, atLevel } from '../data/examfit.js';
import { FIT_LEVELS, fitState, fitSave, gatherResults, recommend, recommendFor, strongerHalf, placementStrengths, targetOf } from '../examfit.js';
import { aiAdvice } from '../examfitai.js';

const STAGES = [['Első tipp', 'Még kevés a mért eredményed, ezért ez csak tipp.'], ['Alakul', 'Már vannak mért eredményeid, de még nem minden részből.'], ['Megalapozott', 'A mért eredményeidből számoltuk.']];
const LevelHu = { B1: 'alapfok', B2: 'középfok', C1: 'felsőfok' };
const RuleText = ({ total, min }) => (total === min ? `részenként ${min}%` : `összesen ${total}%${min ? `, részenként ${min}%` : ''}`);
const List = (items, icon) => items.length ? `<ul class="lp-fit-list">${items.map(t => `<li><i class="fa-solid ${icon}" aria-hidden="true"></i><span>${esc(t)}</span></li>`).join('')}</ul>` : '';

function Allowed(href) {
    const { app, mine } = store.settingsNow(), f = featureOfPath(href.slice(1));
    return !f || featureOn(f.id, store.currentUser(), app, mine);
}

const StageHtml = (stage) => `<div class="lp-fit-stage"><span class="lp-fit-dots" aria-hidden="true">${STAGES.map((_, i) => `<i class="${i <= stage ? 'on' : ''}"></i>`).join('')}</span><b>${STAGES[stage][0]}</b><small>${STAGES[stage][1]}</small></div>`;

function BestHtml(rec, goal) {
    if (!rec.known) return `<div class="lp-box lp-fit-best"><h3>Itt lesz az ajánlásod</h3><p class="mb-0">Válaszolj pár kérdésre, vagy töltsd ki a 3 perces ${Allowed('#/placement') ? '<a href="#/placement">szintfelmérőt</a>' : 'szintfelmérőt'}.</p></div>`;
    const { exam, why, watch } = rec.ranking[0];
    const mock = exam.mocks && Allowed('#/exams') && examsOf(exam.id, rec.target)[0];
    const chosen = goal?.family === exam.id && goal.level === rec.target;
    return `<div class="lp-box lp-fit-best">${StageHtml(rec.stage)}
        <h2>${esc(exam.id)} ${levelBadge(rec.target)}</h2>
        ${List(why, 'fa-check')}
        ${watch.length ? `<div class="lp-fit-watch"><b>Erre figyelj</b>${List(watch, 'fa-circle-exclamation')}</div>` : ''}
        ${rec.ties.length ? `<p class="mb-3">Nagyjából ugyanilyen jó választás: <b>${rec.ties.map(esc).join(', ')}</b>. Köztük dönthet az ár, a helyszín vagy az időpont.</p>` : ''}
        <div class="d-flex flex-wrap gap-2">
            ${chosen ? '<span class="btn btn-success disabled"><i class="fa-solid fa-check me-2"></i>Ez a célod</span>' : `<button class="btn btn-lp" data-goal="${esc(exam.id)}">Ezt választom</button>`}
            ${mock ? `<a class="btn btn-outline-secondary" href="#/exam/${mock.id}">Próbavizsga</a>` : ''}</div>
        ${goal?.plans && goal.family && !chosen ? `<p class="small text-muted mt-2 mb-0">A mostani célod: ${esc(goalText(goal))}. Ez marad, amíg nem választasz mást.</p>` : ''}</div>`;
}

function SkillsHtml(rec) {
    return `<div class="lp-box"><h3>Miben vagy erős?</h3>
        ${rec.skills.map(s => `<div class="lp-fit-skill"><span>${FIT_NAMES[s.id]}</span><span class="lp-lv-bar"><i style="width:${s.score}%"></i></span>
            <small>${s.n ? `${s.n} mérés` : s.told ? 'te mondtad' : 'még tipp'}</small></div>`).join('')}
        <p class="small text-muted mt-2 mb-0">A sáv azt mutatja, hol tarthatsz ${rec.target} szinten. Minél több feladatot oldasz meg, annál pontosabb.</p></div>`;
}

function PathHtml(rec, user) {
    const gap = LEVELS.indexOf(rec.target) - LEVELS.indexOf(user.level);
    const weak = [...rec.skills].sort((a, b) => a.score - b.score).slice(0, 2);
    const half = factsOf(rec.ranking[0].exam.id).abroad ? null : strongerHalf(rec.skills);
    const Link = id => { const [href, name] = FIT_PRACTICE[id]; return Allowed(href) ? `<a href="${href}">${name}</a>` : name; };
    const steps = [
        gap > 0 ? `Most ${user.level} szinten vagy, a cél ${rec.target}. Előbb a szintedet emeld a <a href="#/course">nyelvtani gyakorlókkal</a> és szavakkal.` : `A szinted már ${user.level}, úgyhogy a vizsgafeladatokra figyelhetsz.`,
        `Itt nyerhetsz most a legtöbbet: ${weak.map(s => `<b>${FIT_NAMES[s.id].toLowerCase()}</b> (${Link(s.id)})`).join(', ')}.`,
        half ? `Nálad most a <b>${half}</b> az erősebb. Az írásbeli és a szóbeli külön is letehető, ezért kezdheted azzal, a másikra pedig marad időd készülni.` : '',
        rec.missing.length ? `Ebből még nincs mért eredményed: ${rec.missing.map(id => `${FIT_NAMES[id].toLowerCase()} (${Link(id)})`).join(', ')}. Ha ezeket is megméred, pontosabb lesz az ajánlás.` : 'Írj meg egy teljes próbavizsgát, és csak akkor jelentkezz, ha kényelmesen a határ fölött vagy.',
    ].filter(Boolean);
    return `<div class="lp-box"><h3>A leggyorsabb utad</h3><ol class="lp-pl-steps mb-0">${steps.map(s => `<li>${s}</li>`).join('')}</ol></div>`;
}

function QuestionsHtml(answers) {
    const Option = (field, [value, label]) => `<button type="button" class="btn btn-sm ${answers[field] === value ? 'btn-ink' : 'btn-outline-secondary'}" data-field="${field}" data-value="${esc(value)}" aria-pressed="${answers[field] === value}">${esc(label)}</button>`;
    const done = FIT_QUESTIONS.filter(([id]) => answers[id]).length;
    const Row = (label, body) => `<div class="lp-fit-q"><span>${esc(label)}</span><div>${body}</div></div>`;
    return `<details class="lp-box" id="lp_fit_q" ${done < FIT_QUESTIONS.length ? 'open' : ''}><summary>Pár gyors kérdés rólad (${done}/${FIT_QUESTIONS.length})</summary>
        ${FIT_QUESTIONS.map(([id, q, options]) => Row(q, options.map(o => Option(id, o)).join(''))).join('')}
        ${Row('Volt már vizsgád, ami nem sikerült?', [['', 'Nem volt'], ...EXAM_FACTS.map(e => [e.id, e.id]), ['más', 'Más']].map(o => Option('failed', o)).join(''))}
        ${answers.failed ? Row('Melyik rész vitte el?', [...Object.entries(FIT_NAMES), ['', 'Nem tudom']].map(o => Option('failedSkill', o)).join('')) : ''}</details>`;
}

function AiHtml(st, rec) {
    if (store.isDemo()) return '';
    const a = st.ai;
    const result = a ? `<div class="lp-fit-ai"><p><b>Ebben vagy erős:</b> ${esc(a.strong)}</p>
        ${a.risk ? `<p><b>Ez viheti el a pontot:</b> ${esc(a.risk)}</p>` : ''}
        <p><b>${a.exam === rec.ranking[0].exam.id ? 'Az AI is ezt ajánlja' : 'Az AI inkább ezt ajánlja'}: ${esc(a.exam)}.</b> ${esc(a.why)}</p>
        ${a.plan.length ? `<ol>${a.plan.map(p => { const [href, name] = FIT_PRACTICE[p.skill] || []; return `<li>${esc(p.todo)}${href && Allowed(href) ? ` <a href="${href}">${name}</a>` : ''}</li>`; }).join('')}</ol>` : ''}</div>` : '';
    return `<div class="lp-box"><h3>Az AI segít kitalálni</h3>
        ${result}
        <label class="form-label" for="lp_fit_words">Írd le magyarul a saját szavaiddal: mi megy könnyen, mitől félsz, min csúsztál el eddig? Ki is hagyhatod.</label>
        <textarea class="form-control" id="lp_fit_words" rows="3" maxlength="800">${esc(st.words || '')}</textarea>
        <button class="btn btn-ink mt-2" id="lp_fit_ai"><i class="fa-solid fa-wand-magic-sparkles me-2"></i>${a ? 'Új elemzést kérek' : 'Elemezd, miben vagyok erős'}</button>
        <div id="lp_fit_msg" class="small mt-2" role="status"></div></div>`;
}

function CompareHtml(rec) {
    const Dict = e => !e.dict.length ? 'nincs' : `${e.dict.map(k => FIT_NAMES[k].toLowerCase()).join(', ')}${e.dictOne ? ' (egynyelvű)' : ''}`;
    return `<details class="lp-box" id="lp_fit_cmp"><summary>Mind a hét vizsga egymás mellett</summary>
        <div class="table-responsive mt-2"><table class="table table-sm align-middle lp-fit-table"><thead><tr><th>Vizsga</th><th>Siker</th><th>Nyelvtani rész</th><th>Két írás (${rec.target}, szó)</th><th>Szótár</th><th>Hallás</th><th>Szóbeli</th><th></th></tr></thead>
        <tbody>${EXAM_FACTS.map(e => `<tr><td><b>${esc(e.id)}</b><small>${esc(e.about)}</small></td><td>${RuleText(e.rule)}</td><td>${e.grammar ? 'van' : 'nincs'}</td><td>${e.letters[rec.target] || 'nézd meg a vizsgaközpontnál'}</td>
            <td>${Dict(e)}</td><td>${atLevel(e.hear, rec.target) ? `${atLevel(e.hear, rec.target)}×` : '–'}</td><td>${e.pair === null ? 'páros vagy egyéni' : e.pair ? 'páros' : 'egyéni'}${atLevel(e.prep, rec.target) ? `, ${atLevel(e.prep, rec.target)} perc felkészülés` : ''}</td>
            <td><button class="btn btn-sm btn-outline-secondary" data-goal="${esc(e.id)}">Ezt választom</button><a class="d-block small mt-1" href="${e.source}" target="_blank" rel="noopener">Leírás</a></td></tr>`).join('')}</tbody></table></div>
        <p class="small text-muted mb-0">Az Origónál és a BME-nél az egynyelvű vizsga adatai. Ellenőrizve: ${CHECKED}. Jelentkezés előtt nézd meg a vizsgaközpont friss leírását, mert a szabályok változhatnak. A vizsgák feladatai nem egyformán nehezek, ezért a százalékok nem hasonlíthatók össze pontosan.</p></details>`;
}

export async function viewExamFit(main) {
    setAiContext('Melyik nyelvvizsga való nekem?');
    const user = store.currentUser();
    main.innerHTML = '<div class="lp-page lp-fit"><div class="lp-box text-center text-muted"><i class="fa-solid fa-spinner fa-spin me-2"></i>Összeszedem az eredményeidet…</div></div>';
    const box = main.firstElementChild;
    const results = await gatherResults();
    if (!box.isConnected) return;
    const st = fitState();

    function Draw() {
        const rec = recommendFor(user, results, st), goal = activeGoal(user);
        const open = box.querySelector('#lp_fit_cmp')?.open, asking = box.querySelector('#lp_fit_q')?.open;
        box.innerHTML = `<div class="lp-section-title"><i class="fa-solid fa-signs-post"></i>Melyik nyelvvizsga való nekem?</div>
            <p class="lp-fit-lead">Nem minden vizsga ugyanazt kéri. Ha az erősségeidre építesz, hamarabb meglehet. Ez javaslat, a döntés a tiéd.</p>
            <div class="lp-st-lv mb-3" role="group" aria-label="A vizsga szintje">${FIT_LEVELS.map(l => `<button type="button" class="btn btn-sm ${l === rec.target ? 'btn-ink' : 'btn-outline-secondary'}" data-target="${l}" aria-pressed="${l === rec.target}">${l}<small>${LevelHu[l]}</small></button>`).join('')}</div>
            <div class="lp-fit-grid"><div>${QuestionsHtml(st.answers)}</div>
            <div>${BestHtml(rec, goal)}${AiHtml(st, rec)}${rec.known ? SkillsHtml(rec) + PathHtml(rec, user) : ''}</div></div>
            ${CompareHtml(rec)}`;
        if (open) box.querySelector('#lp_fit_cmp').open = true;
        if (asking) box.querySelector('#lp_fit_q').open = true;
        Bind(rec, goal);
    }

    // a valasz utan ugyanoda kerul vissza a kurzor, hogy billentyuzettel is vegig lehessen menni
    function Keep(selector) { fitSave(st); Draw(); box.querySelector(selector)?.focus({ preventScroll: true }); }

    function Bind(rec, goal) {
        const on = (sel, fn) => box.querySelectorAll(sel).forEach(b => b.addEventListener('click', () => fn(b)));
        on('[data-target]', b => { st.target = b.dataset.target; delete st.ai; Keep(`[data-target="${st.target}"]`); });
        on('[data-field]', b => {
            const { field, value } = b.dataset;
            if (value) st.answers[field] = value; else delete st.answers[field];
            if (field === 'failed') delete st.answers.failedSkill;
            delete st.ai;      // a regi elemzes mar nem ezekre a valaszokra szol
            Keep(`[data-field="${field}"][data-value="${value}"]`);
        });
        on('[data-goal]', async b => {
            await store.goalSave({ ...(goal || { date: null, approx: false }), why: goal?.why || 'exam', plans: true, family: b.dataset.goal, level: rec.target, set_at: goal?.set_at || new Date().toISOString() });
            localStorage.setItem('lp_target_level', rec.target);
            toast(`A célod: ${b.dataset.goal} ${rec.target}`);
            if (box.isConnected) Draw();
        });
        box.querySelector('#lp_fit_words')?.addEventListener('input', e => { st.words = e.target.value; fitSave(st); });
        on('#lp_fit_ai', async b => {
            const msg = box.querySelector('#lp_fit_msg'), asked = JSON.stringify([st.answers, st.target]);
            b.disabled = true;
            msg.textContent = 'Az AI végignézi az eredményeidet…';
            try {
                const advice = await aiAdvice({ rec, answers: st.answers, words: st.words || '', user });
                if (asked !== JSON.stringify([st.answers, st.target])) return;     // kozben mast valaszolt
                st.ai = advice;
                fitSave(st);
                if (box.isConnected) Draw();
            } catch (e) { if (msg.isConnected) { msg.innerHTML = `<span class="text-danger">${esc(e.message)}</span>`; b.disabled = false; } }
        });
    }
    Draw();
}

// a szintfelmero eredmenye alatt: egy elso tipp; vendegnek is, de az o eredmenyet nem mentjuk
export function firstTipHtml({ user, level, points, answers }) {
    if (!answers.length || (user && !Allowed('#/which'))) return '';
    const rec = recommend({ target: targetOf(user, level), strengths: placementStrengths(answers, points), answers: user ? fitState().answers : {} });
    const { exam, why } = rec.ranking[0];
    return `<div class="lp-box lp-fit-tip"><h3>Melyik nyelvvizsga illene hozzád?</h3>
        <p class="mb-1"><b>Első tipp: ${esc(exam.id)} ${rec.target}.</b> ${esc(why[0] || exam.about)}</p>
        <p class="small text-muted mb-2">Ez még csak tipp pár kérdésből. A biztosabb ajánlás a megoldott feladataidból és próbavizsgáidból jön.</p>
        <a class="btn btn-outline-secondary" href="${user ? '#/which' : '#/login'}">${user ? 'Pontosítom pár kérdéssel' : 'Belépek, és pontosítom'}</a></div>`;
}
