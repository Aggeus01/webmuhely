// Elso lepesek (#/start): 3 rovid kerdes az uj diaknak (szint, melyik vizsga, mikor), a vegen egyetlen nagy gomb.
// Kesobb is megnyithato a Kezdolaprol es a Beallitasokbol, ha valtozik a cel.
import { methodOfferHtml, methodOfferStart } from '../methodoffer.js';
import * as store from '../store.js';
import { esc, toast } from '../ui.js';
import { setAiContext } from '../ai.js';
import { featureOn } from '../features.js';
import { LEVELS } from '../data/content.js';
import { activeGoal, goalText, leftText, paceNote } from '../goal.js';
import { loadPlanCtx, nowCardHtml } from './today.js';
import { START_LEVELS } from './placement.js';
import { lastPlacement } from '../placement.js';
import { GivenName } from './home.js';

const FAMILIES = [
    ['ECL', 'Olvasás, írás, hallás, beszéd'],
    ['Origó', 'Hazai vizsga, a kétnyelvűben fordítás is van'],
    ['LanguageCert', 'Brit vizsga, írásbeli és szóbeli külön is'],
    ['BME', 'Hazai vizsga, szaknyelvi változata is van'],
    ['telc', 'Külön nyelvtan és szókincs rész is van'],
    ['Euroexam', 'Szinte végig használhatsz szótárat'],
    ['Cambridge', 'Nemzetközi vizsga, nem jár le'],
];
const EXAM_LV = { A1: 'kezdő', A2: 'alapszint', B1: 'alapfok', B2: 'középfok', C1: 'felsőfok' };
const WHEN = [[30, '1 hónapon belül', 'Naponta kapsz vizsgafeladatot is.'], [90, 'Kb. 3 hónap múlva', 'Kétnaponta jön vizsgafeladat.'],
    [180, 'Kb. fél év múlva', 'Nyugodt tempó, erős alapokkal.'], [365, 'Kb. egy év múlva', 'Bőven van idő, lépésről lépésre haladunk.'], [0, 'Még nem tudom', 'Később is megadhatod.']];

const AddDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return store.localDay(d); };

export async function viewStart(main) {
    setAiContext('Első lépések: szint, vizsga, időpont');
    const user = store.currentUser();
    const old = activeGoal(user);
    const { app, mine } = store.settingsNow();
    const canTest = featureOn('placement', user, app, mine);
    const lockedLevel = user.role === 'student' && user.only_assigned; // ilyenkor a szintet a tanar allitja be
    const a = { level: user.level, test: false, plans: true, family: null, examLevel: old?.level || 'B2', date: null, approx: false };
    const steps = lockedLevel || (!old && lastPlacement(user)) ? ['exam', 'when'] : ['level', 'exam', 'when'];
    let pos = 0;

    const Opt = (attr, title, sub, on = false) => `<button type="button" class="lp-pl-opt ${on ? 'on' : ''}" ${attr}><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</button>`;

    function Draw() {
        const st = steps[pos];
        const body = {
            level: () => `<h1 class="lp-st-q">Mennyire tudsz most angolul?</h1>
                <div class="lp-pl-start">${canTest ? Opt('data-level="?"', 'Nem tudom, mérjétek fel', '3 perces teszt: az AI megmondja a szintedet, és hogy mivel kezdj.') : ''}
                ${START_LEVELS.map(([lv, t, d]) => Opt(`data-level="${lv}"`, t, d, !!old && lv === user.level)).join('')}
</div>`,
            exam: () => `<h1 class="lp-st-q">Melyik vizsgára készülsz?</h1>
                <div class="small fw-bold mb-1">Milyen szintű vizsga?</div>
                <div class="lp-st-lv mb-3" role="group" aria-label="A vizsga szintje">${LEVELS.map(l => `<button type="button" class="btn btn-sm ${l === a.examLevel ? 'btn-ink' : 'btn-outline-secondary'}" data-elv="${l}" aria-pressed="${l === a.examLevel}">${l}<small>${EXAM_LV[l]}</small></button>`).join('')}</div>
                <div class="lp-pl-start">${FAMILIES.map(([f, d]) => Opt(`data-family="${f}"`, f, d, old?.family === f)).join('')}
                ${Opt('data-family="?"', 'Még nem döntöttem el', 'A végén segítünk kiválasztani, melyik illik hozzád.')}
                ${Opt('data-family=""', 'Nem vizsgázom', 'Csak meg szeretnék tanulni angolul.')}</div>`,
            when: () => `<h1 class="lp-st-q">Mikor vizsgázol?</h1>
                <div class="lp-pl-start">${WHEN.map(([n, t, d]) => Opt(`data-when="${n}"`, t, d)).join('')}</div>
                <form id="lp_st_date" class="d-flex flex-wrap align-items-end gap-2 mt-3">
                    <div><label class="form-label small mb-1" for="lp_st_d">Tudod a pontos napot?</label>
                    <input class="form-control" type="date" id="lp_st_d" min="${store.localDay()}" value="${old?.date && !old.approx && old.date >= store.localDay() ? old.date : ''}" required></div>
                    <button class="btn btn-ink">Ez a nap</button></form>`,
        }[st]();
        main.innerHTML = `<div class="lp-page lp-st" data-noword>
            <div class="lp-box">
                <div class="d-flex align-items-center small text-muted mb-2"><span class="me-auto">${pos === 0 && !old ? `Szia, ${esc(GivenName(user))}! ` : ''}${pos + 1}. kérdés a ${steps.length}-${steps.length === 2 ? 'ből' : 'ból'}</span>
                    <button type="button" class="btn btn-link btn-sm text-muted p-0" id="lp_st_skip">${user.goal ? 'Mégse' : 'Most kihagyom'}</button></div>
                <div class="progress mb-4" style="height:6px"><div class="progress-bar bg-danger" style="width:${Math.round((pos + 1) / steps.length * 100)}%"></div></div>
                ${body}
                ${pos ? '<button type="button" class="btn btn-link text-muted px-0 mt-3" id="lp_st_back"><i class="fa-solid fa-arrow-left me-1"></i>Vissza</button>' : ''}
            </div></div>`;
        window.scrollTo(0, 0);
        const on = (sel, fn) => main.querySelectorAll(sel).forEach(b => b.addEventListener('click', () => fn(b)));
        on('#lp_st_back', () => { pos--; Draw(); });
        on('#lp_st_skip', Skip);
        on('[data-level]', b => { a.test = b.dataset.level === '?'; a.level = a.test ? user.level : b.dataset.level; pos++; Draw(); });
        on('[data-elv]', b => { a.examLevel = b.dataset.elv; Draw(); });
        on('[data-family]', b => {
            const f = b.dataset.family;
            a.plans = f !== ''; a.family = f && f !== '?' ? f : null;
            if (!a.plans) { a.date = null; a.approx = false; Finish(); return; }
            pos++; Draw();
        });
        on('[data-when]', b => { const n = Number(b.dataset.when); a.date = n ? AddDays(n) : null; a.approx = !!n; Finish(); });
        main.querySelector('#lp_st_date')?.addEventListener('submit', (e) => { e.preventDefault(); a.date = main.querySelector('#lp_st_d').value; a.approx = false; Finish(); });
    }

    async function Skip() {
        if (!user.goal) await store.goalSave({ skipped: true, set_at: new Date().toISOString() });
        location.hash = '#/';
    }

    async function Finish() {
        main.innerHTML = '<div class="lp-page lp-st"><div class="lp-box text-center text-muted"><i class="fa-solid fa-spinner fa-spin me-2"></i>Összeállítom a mai tervedet…</div></div>';
        if (!lockedLevel && !a.test && a.level !== user.level) {
            try { await store.userUpdate(user.id, { level: a.level }); document.dispatchEvent(new CustomEvent('lp:glossary-changed')); }
            catch (e) { toast('A szintedet nem sikerült elmenteni: ' + e.message, 4000); }
        }
        const goal = { plans: a.plans, family: a.family, level: a.examLevel, date: a.date, approx: a.approx, test: a.test, set_at: new Date().toISOString() };
        await store.goalSave(goal);
        if (a.plans) localStorage.setItem('lp_target_level', a.examLevel);
        const ctx = await loadPlanCtx();
        const note = a.test ? '' : paceNote(goal, user.level);
        const left = leftText(goal);
        main.innerHTML = `<div class="lp-page lp-st">
            <div class="text-center mb-3"><h1 class="lp-st-q mb-1">Kész is vagyunk!</h1>
                <p class="text-muted mb-0">A célod: <b>${esc(goalText(goal))}</b>${left ? ` · ${left}` : ''}</p></div>
            ${note ? `<div class="lp-tip">${esc(note)}</div>` : ''}
            <div class="lp-now-row">${nowCardHtml(ctx, { goalLine: false })}${methodOfferHtml()}</div>
            ${a.plans && !a.family && featureOn('examfit', user, app, mine) ? '<a class="lp-box lp-pl-alt" href="#/which"><span><b>Melyik nyelvvizsga való nekem?</b><small>Pár gyors kérdés, és ajánlunk egyet az erősségeid alapján.</small></span><i class="fa-solid fa-arrow-right"></i></a>' : ''}
            <p class="text-center small text-muted">Ezt a gombot minden nap megtalálod a <a href="#/">Kezdőlapon</a>. Mindig a következő feladatodhoz visz.</p></div>`;
        methodOfferStart();
        window.scrollTo(0, 0);
    }

    Draw();
}
