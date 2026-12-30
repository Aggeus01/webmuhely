// Kezdolapi "Ma" blokk: napi terv, a het pontjai; es a vizsgakeszultseg vizsgankent.
import * as store from '../store.js';
import { esc, levelBadge } from '../ui.js';
import { MODULES } from '../modules.js';
import { featureOn, featureOfPath } from '../features.js';
import { todayOffer } from '../encourage.js';
import { activeGoal, goalText, leftText, daysLeft, testPending, needsStart } from '../goal.js';
import { LEVELS } from '../data/content.js';
import { pathState } from '../wordpath.js';
import { DAILY_GOAL, STREAK_MIN, streakInfo, todayKinds, buildPlan, readiness, EXAM_FAMILIES, targetLevel } from '../activity.js';

const DOW = ['V', 'H', 'K', 'Sz', 'Cs', 'P', 'Sz'];

// minden, ami a napi tervhez kell
export async function loadPlanCtx() {
    const [gloss, assignments, progress, mistakes, course] = await Promise.all([
        store.glossaryList(), store.assignmentsFor(), store.progressList(), store.mistakeList(), store.courseList().catch(() => ({})),
    ]);
    return { gloss, assignments, progress, mistakes, course };
}

// a mai terv es benne a kovetkezo feladat (next: ures, ha mara minden kesz)
function NowTask(ctx) {
    const user = store.currentUser();
    const { app, mine } = store.settingsNow();
    const on = (href) => { const f = featureOfPath(href.slice(1)); return !f || featureOn(f.id, user, app, mine); };
    const plan = buildPlan({ ...ctx, user }).filter(p => on(p.href));
    const doneN = plan.filter(p => p.done).length;
    const next = testPending(activeGoal(user), ctx.progress) && on('#/placement')
        ? { icon: 'fa-ruler', title: 'Szintfelmérő', sub: 'Megnézzük, mivel érdemes kezdened', href: '#/placement', min: 3 }
        : plan.find(p => !p.done);
    return { plan, doneN, next };
}

// #/ma: a napi emlekezteto ertesites ide visz, es rogton a kovetkezo mai feladat nyilik meg (vagy a mai szavak, az 5 perces kor, egy atneznivalo nyelvtan, ha azt ajanlotta)
export async function viewNow() {
    const offer = todayOffer();
    if (offer) { location.replace(offer); return; }
    const ctx = await loadPlanCtx();
    const { next } = needsStart(store.currentUser(), ctx.progress) ? {} : NowTask(ctx);
    location.replace(next ? next.href : '#/');
}

// "Ma ezt csináld": egyetlen nagy gomb, mindig a mai terv kovetkezo feladatara visz
export function nowCardHtml(ctx, { goalLine = true } = {}) {
    const goal = activeGoal(store.currentUser());
    const { plan, doneN, next } = NowTask(ctx);
    const over = goal && goal.plans && daysLeft(goal) != null && daysLeft(goal) < 0;
    const line = !goalLine ? '' : `<div class="lp-now-goal">${goal
        ? `<i class="fa-solid fa-bullseye me-1"></i>${esc(goalText(goal))}${leftText(goal) ? ` · ${leftText(goal)}` : ''} · <a href="#/start">${over ? 'Új cél megadása' : 'Módosítás'}</a>`
        : '<a href="#/start"><i class="fa-solid fa-bullseye me-1"></i>Mondd el, mi a célod, és ahhoz igazítom</a>'}</div>`;
    if (!next) return `<section class="lp-now done">
        <div class="lp-now-over">Mára kész vagy</div>
        <div class="lp-now-title"><i class="fa-solid fa-trophy me-2"></i>Szuper, mindent megcsináltál!</div>
        <a class="btn btn-outline-light mt-3" href="#/drill">Van még kedvem: mondatgyakorló</a>${line}</section>`;
    return `<section class="lp-now">
        <a class="lp-now-btn" href="${next.href}">
            <span class="lp-now-ico"><i class="fa-solid ${next.icon}"></i></span>
            <span class="flex-grow-1"><span class="lp-now-over">Ma ezt csináld</span>
                <span class="lp-now-title">${esc(next.title)}</span>
                <span class="lp-now-sub">${esc(next.sub || '')} · kb. ${next.min} perc</span></span>
            <i class="fa-solid fa-arrow-right lp-now-go"></i></a>
        ${doneN ? `<div class="lp-now-goal"><i class="fa-solid fa-check me-1"></i>Mai feladatok: ${doneN}/${plan.length} kész</div>` : ''}${line}</section>`;
}

// akinek most csak par perce van: rovid kor (js/views/quick.js); ez van a kezdolapon legfelul, es egy koppintassal indul
// words: lathatja-e a szavakat (#/quick/3: a mai szavak)
export function quickCardHtml(words = true) {
    const done = todayKinds().quick, { todo } = words ? pathState() : {};
    return `<section class="lp-qk-home"><i class="fa-solid fa-mug-hot" aria-hidden="true"></i>
        <span><b>${done ? 'Van még 5 perced?' : 'Van 5 perced? Tanulj egy kicsit! 😃'}</b><small>${words ? `${todo ? `Ma ${todo} új szó vár, mondatokban,` : 'A mai szavaid megvannak! 🎉 Jöhet pár újabb'} és egy falat nyelvtan.` : 'Egy falat nyelvtan, magyarázattal.'}</small></span>
        <a class="btn btn-lp" href="#/quick/5">Igen, kezdjük!</a>
        <span class="more">${words ? '<a href="#/quick/3">Csak a mai szavak</a>' : ''}<a href="#/quick/10">10 percem van</a></span></section>`;
}

// a nagy gomb alatt: a mai terv tobbi resze, es a het egy pillantasra
export function todayHtml(ctx, days) {
    const user = store.currentUser();
    const { app, mine } = store.settingsNow();
    const on = (id) => featureOn(id, user, app, mine);
    const { plan, doneN, next } = NowTask(ctx);
    const rest = plan.filter(p => p !== next);      // a kovetkezo mar a nagy gombon van
    const st = streakInfo(days);
    const maxWeek = Math.max(DAILY_GOAL, ...st.week.map(d => d.score));
    const goal = activeGoal(user);
    const ready = on('predict') ? AllReady(ctx, targetLevel(user)) : [];
    const exam = ready.find(r => goal && r.family === goal.family) || [...ready].sort((a, b) => b.pct - a.pct)[0];
    return `<div class="row g-3">
      ${rest.length ? `<div class="col-lg-7"><div class="lp-box h-100 mb-0">
        <div class="d-flex align-items-center mb-2"><h3 class="mb-0 me-auto"><i class="fa-solid fa-calendar-check text-danger me-2"></i>${next ? 'Utána ezek jönnek' : 'Mai terved'}</h3>
          <span class="small text-muted">${doneN}/${plan.length} kész</span></div>
        <div class="lp-plan">${rest.map(p => `<a class="lp-plan-item ${p.done ? 'done' : ''}" href="${p.href}">
            <span class="lp-plan-check"><i class="fa-solid ${p.done ? 'fa-check' : p.icon}"></i></span>
            <span class="flex-grow-1"><b>${esc(p.title)}</b><small>${esc(p.sub || '')}</small></span>
            <span class="small text-muted text-nowrap">${p.done ? 'kész' : `${p.min} perc`}</span></a>`).join('')}</div>
      </div></div>` : ''}
      <div class="col-lg-5"><div class="lp-box h-100 mb-0">
        <div class="d-flex align-items-center mb-3"><h3 class="mb-0 me-auto"><i class="fa-solid fa-chart-column text-danger me-2"></i>Az elmúlt 7 nap</h3>
          <span class="small text-muted">${st.week.reduce((a, d) => a + d.score, 0)} pont</span></div>
        <div class="lp-week">${st.week.map(d => { const dt = new Date(d.day + 'T12:00:00'); return `<div title="${d.day}: ${d.score} pont"><span style="height:${Math.round(d.score / maxWeek * 100)}%" class="${d.score >= STREAK_MIN ? 'ok' : ''}"></span><small>${DOW[dt.getDay()]}</small></div>`; }).join('')}</div>
        <div class="small text-muted mt-2">${st.today >= STREAK_MIN ? 'A mai nap már beszámít a sorozatodba.' : `Még ${STREAK_MIN - st.today} pont, és a mai nap is beszámít a sorozatodba.`}</div>
        ${exam ? `<a class="lp-home-exam" href="#/predict"><span class="d-flex"><b class="me-auto">Vizsgakészültség: ${esc(exam.family)} ${exam.level}</b><b>${exam.pct}%</b></span>
            <span class="progress" style="height:8px"><span class="progress-bar ${ReadyColor(exam.pct)}" style="width:${Math.max(2, exam.pct)}%"></span></span></a>` : ''}
      </div></div>
    </div>`;
}

const AllReady = (ctx, lv) => EXAM_FAMILIES.map(f => readiness(f, lv, { ...ctx, modules: MODULES })).filter(Boolean);
const ReadyColor = (pct) => pct >= 70 ? 'bg-success' : pct >= 40 ? 'bg-warning' : 'bg-danger';

// vizsgakeszultseg mind az 5 vizsgara (a "Mi lesz a jegyem?" oldalon)
export function renderReadiness(el, ctx) {
    const lv = targetLevel(store.currentUser());
    const ready = AllReady(ctx, lv);
    el.innerHTML = `
    <div class="lp-box">
      <div class="d-flex flex-wrap align-items-center gap-2 mb-2"><h3 class="mb-0 me-auto"><i class="fa-solid fa-bullseye text-danger me-2"></i>Mennyire állsz készen a vizsgára?</h3>
        <div class="btn-group btn-group-sm">${LEVELS.map(l => `<button class="btn ${l === lv ? 'btn-ink' : 'btn-outline-secondary'}" data-tlv="${l}">${l}</button>`).join('')}</div></div>
      <div class="lp-ready">${ready.map(r => `<details class="lp-ready-row"><summary>
            <span class="lp-ready-name">${esc(r.family)}</span>
            <span class="progress flex-grow-1" style="height:10px"><span class="progress-bar ${ReadyColor(r.pct)}" style="width:${Math.max(2, r.pct)}%"></span></span>
            <b class="lp-ready-pct">${r.pct}%</b><span class="small text-muted d-none d-sm-inline lp-ready-lbl">${r.label}</span></summary>
            <div class="lp-ready-parts">${r.noMock ? `<div class="small text-muted mb-1"><i class="fa-solid fa-circle-info me-1"></i>${esc(r.family)} ${r.level} próbavizsga még készül, addig a többi rész alapján számolunk.</div>` : ''}${r.parts.filter(p => p.pct != null).map(p => `<a href="${p.href}" class="d-flex gap-2 align-items-center small"><span style="width:130px">${p.k}</span>
                <span class="progress flex-grow-1" style="height:6px"><span class="progress-bar bg-secondary" style="width:${p.pct}%"></span></span><span style="width:40px" class="text-end">${p.pct}%</span></a>`).join('')}
            ${r.tip && r.tip.tip ? `<div class="lp-tip small mb-0 mt-2"><b>Ezzel javíthatsz a legtöbbet:</b> ${esc(r.tip.tip)} <a href="${r.tip.href}">Indulás</a></div>` : ''}
            </div></details>`).join('') || `<div class="small text-muted">Ezen a szinten (${levelBadge(lv)}) nincs még próbavizsgánk.</div>`}</div>
      <div class="small text-muted mt-2">Számítás: próbavizsga legjobb eredménye 50%, nyelvtani leckék 25%, megtanult szavak 15%, olvasás, írás, hallás 10% (ha még nincs próbavizsga az adott szinten, a többi rész számít). Nyelvvizsgán általában 60% kell a sikerhez.</div>
    </div>`;
    el.querySelectorAll('[data-tlv]').forEach(b => b.addEventListener('click', () => { localStorage.setItem('lp_target_level', b.dataset.tlv); renderReadiness(el, ctx); }));
}
