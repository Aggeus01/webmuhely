// Kezdolapi "Ma" blokk: napi terv, sorozat, napi cel, vizsgakeszultseg vizsgankent.
import * as store from '../store.js';
import { esc, levelBadge } from '../ui.js';
import { MODULES } from '../modules.js';
import { featureOn, featureOfPath } from '../features.js';
import { activeGoal, goalText, leftText, daysLeft, testPending, needsStart } from '../goal.js';
import { LEVELS } from '../data/content.js';
import { DAILY_GOAL, STREAK_MIN, streakInfo, buildPlan, readiness, EXAM_FAMILIES, targetLevel } from '../activity.js';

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
        ? { icon: 'fa-ruler', title: 'Szintfelmérő', sub: 'Megnézzük, honnan érdemes indulnod', href: '#/placement', min: 10 }
        : plan.find(p => !p.done);
    return { plan, doneN, next };
}

// #/ma: a napi emlekezteto ertesites ide visz, es rogton a kovetkezo mai feladat nyilik meg
export async function viewNow() {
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
        : '<a href="#/start"><i class="fa-solid fa-bullseye me-1"></i>Válaszolj 3 kérdésre, és a célodhoz igazítom</a>'}</div>`;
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

export async function renderToday(el, ctx) {
    const user = store.currentUser();
    const days = await store.dayList().catch(() => []);
    const st = streakInfo(days);
    const plan = buildPlan({ ...ctx, user });
    const doneN = plan.filter(p => p.done).length;
    const goalPct = Math.min(100, Math.round(st.today / DAILY_GOAL * 100));
    const lv = targetLevel(user);
    const full = { ...ctx, modules: MODULES };
    const ready = EXAM_FAMILIES.map(f => readiness(f, lv, full)).filter(Boolean);
    const maxWeek = Math.max(DAILY_GOAL, ...st.week.map(d => d.score));
    el.innerHTML = `
    <div class="row g-3 mb-3">
      <div class="col-lg-7"><div class="lp-box h-100 mb-0">
        <div class="d-flex align-items-center mb-2"><h3 class="mb-0 me-auto"><i class="fa-solid fa-calendar-check text-danger me-2"></i>Mai terved</h3>
          <span class="small text-muted">${doneN}/${plan.length} kész · kb. ${plan.filter(p => !p.done).reduce((a, p) => a + (p.min || 0), 0)} perc van hátra</span></div>
        ${doneN === plan.length && plan.length ? '<div class="lp-tip"><i class="fa-solid fa-trophy me-1"></i>Mára mindent megcsináltál. Szuper! Ha van kedved, gyakorolj még a mondatgyakorlóval.</div>' : ''}
        <div class="lp-plan">${plan.map(p => `<a class="lp-plan-item ${p.done ? 'done' : ''}" href="${p.href}">
            <span class="lp-plan-check"><i class="fa-solid ${p.done ? 'fa-check' : p.icon}"></i></span>
            <span class="flex-grow-1"><b>${esc(p.title)}</b><small>${esc(p.sub || '')}</small></span>
            <span class="small text-muted text-nowrap">${p.done ? 'kész' : `${p.min} perc`}</span></a>`).join('')}</div>
      </div></div>
      <div class="col-lg-5"><div class="lp-box h-100 mb-0">
        <div class="d-flex align-items-center gap-3">
          <div class="lp-streak ${st.current ? 'on' : ''}"><i class="fa-solid fa-fire"></i><b>${st.current}</b><small>nap</small></div>
          <div class="flex-grow-1">
            <div class="fw-bold">${st.current ? `${st.current} napos sorozat!` : 'Kezdj egy sorozatot ma!'}</div>
            <div class="small text-muted">${st.today >= STREAK_MIN ? 'A mai nap már beszámít.' : `Még ${STREAK_MIN - st.today} pont, és a mai nap is beszámít.`} Legjobb: ${st.best} nap.</div>
            <div class="small mt-2">Napi cél: <b>${st.today}/${DAILY_GOAL}</b> pont</div>
            <div class="progress" style="height:8px"><div class="progress-bar ${goalPct >= 100 ? 'bg-success' : 'bg-danger'}" style="width:${goalPct}%"></div></div>
          </div>
        </div>
        <div class="lp-week mt-3">${st.week.map(d => { const dt = new Date(d.day + 'T12:00:00'); return `<div title="${d.day}: ${d.score} pont"><span style="height:${Math.round(d.score / maxWeek * 100)}%" class="${d.score >= STREAK_MIN ? 'ok' : ''}"></span><small>${DOW[dt.getDay()]}</small></div>`; }).join('')}</div>
        <a class="btn btn-sm btn-outline-secondary mt-2" href="#/report"><i class="fa-solid fa-chart-line me-1"></i>Heti jelentés</a>
        <div class="small text-muted mt-2">Pont jár minden leckéért (10), ismételt szóért (1), 10 gyakorló mondatért (5), próbavizsgáért (20).</div>
      </div></div>
    </div>
    <div class="lp-box">
      <div class="d-flex flex-wrap align-items-center gap-2 mb-2"><h3 class="mb-0 me-auto"><i class="fa-solid fa-bullseye text-danger me-2"></i>Mennyire állsz készen a vizsgára?</h3>
        <div class="btn-group btn-group-sm">${LEVELS.map(l => `<button class="btn ${l === lv ? 'btn-ink' : 'btn-outline-secondary'}" data-tlv="${l}">${l}</button>`).join('')}</div></div>
      <div class="lp-ready">${ready.map(r => `<details class="lp-ready-row"><summary>
            <span class="lp-ready-name">${esc(r.family)}</span>
            <span class="progress flex-grow-1" style="height:10px"><span class="progress-bar ${r.pct >= 70 ? 'bg-success' : r.pct >= 40 ? 'bg-warning' : 'bg-danger'}" style="width:${Math.max(2, r.pct)}%"></span></span>
            <b class="lp-ready-pct">${r.pct}%</b><span class="small text-muted d-none d-sm-inline lp-ready-lbl">${r.label}</span></summary>
            <div class="lp-ready-parts">${r.noMock ? `<div class="small text-muted mb-1"><i class="fa-solid fa-circle-info me-1"></i>${esc(r.family)} ${r.level} próbavizsga még készül, addig a többi rész alapján számolunk.</div>` : ''}${r.parts.filter(p => p.pct != null).map(p => `<a href="${p.href}" class="d-flex gap-2 align-items-center small"><span style="width:130px">${p.k}</span>
                <span class="progress flex-grow-1" style="height:6px"><span class="progress-bar bg-secondary" style="width:${p.pct}%"></span></span><span style="width:40px" class="text-end">${p.pct}%</span></a>`).join('')}
            ${r.tip && r.tip.tip ? `<div class="lp-tip small mb-0 mt-2"><b>Ezzel javíthatsz a legtöbbet:</b> ${esc(r.tip.tip)} <a href="${r.tip.href}">Indulás</a></div>` : ''}
            </div></details>`).join('') || `<div class="small text-muted">Ezen a szinten (${levelBadge(lv)}) nincs még próbavizsgánk.</div>`}</div>
      <div class="small text-muted mt-2">Számítás: próbavizsga legjobb eredménye 50%, nyelvtani leckék 25%, megtanult szavak 15%, olvasás, írás, hallás 10% (ha még nincs próbavizsga az adott szinten, a többi rész számít). Nyelvvizsgán általában 60% kell a sikerhez.</div>
    </div>`;
    el.querySelectorAll('[data-tlv]').forEach(b => b.addEventListener('click', () => { localStorage.setItem('lp_target_level', b.dataset.tlv); renderToday(el, ctx); }));
}
