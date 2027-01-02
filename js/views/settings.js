// Admin > Beallitasok (#/settings): csak az egesz oldalra vonatkozo, kozos dolgok: AI-koltseg, kileptetes, jovahagyas, ejszakai gyartas.
// Ami szerepkorhoz, csomaghoz vagy egy felhasznalohoz tartozik, az a Csoportok fulon es az adatlapon van (js/views/groups.js).
// Minden doboznak ket fuggvenye van: a ...Box a HTML-t adja, a wire... a gombjait koti be. A nagyobb dobozok a js/settings/ mappaban vannak.
import * as store from '../store.js';
import { esc, toast } from '../ui.js';
import { setAiContext } from '../ai.js';
import { inAdmin } from './adminshell.js';
import { modifyGate } from '../modify.js';
import { IDLE_DEFAULTS } from '../idle.js';
import { AI_DEFAULTS } from '../settings/aimodes.js';
import { topUsers, usageBox } from '../settings/usage.js';
import { autogenBox, wireAutogen } from '../settings/autogen.js';

// ---------- automatikus kileptetes: ki, es hany perc utan (js/idle.js) ----------
const IDLE_ROWS = [['admin', 'Admin'], ['teacher', 'Tanár'], ['student', 'Diák, böngészőben'], ['app', 'Diák, telefonos appban']];
const IDLE_TIMES = [[15, '15 perc'], [30, '30 perc'], [60, '1 óra'], [120, '2 óra'], [240, '4 óra'], [480, '8 óra'], [1440, '1 nap'], [10080, '7 nap'], [43200, '30 nap'], [0, 'soha']];

const idleBox = ({ app }) => `<div class="lp-box" id="lp_g_idle"><h3 class="h6 fw-bold"><i class="fa-solid fa-user-lock text-danger me-1"></i>Automatikus kiléptetés</h3>
        <p class="small text-muted mb-2">Ennyi idő után lép ki az, aki nem használja az oldalt. Előtte egy perccel figyelmeztetjük, és visszalépés után ott folytatja, ahol abbahagyta. Vizsga, hallgatás és játék közben nem léptetünk ki senkit.</p>
        <div class="row g-2">${IDLE_ROWS.map(([k, n]) => { const v = Number(app.idle?.[k] ?? IDLE_DEFAULTS[k]); return `<div class="col-6 col-md-3"><label class="small fw-bold" for="lp_idle_${k}">${n}</label><select class="form-select form-select-sm" id="lp_idle_${k}" data-idle="${k}">${IDLE_TIMES.map(([m, t]) => `<option value="${m}" ${m === v ? 'selected' : ''}>${t}</option>`).join('')}</select></div>`; }).join('')}</div>
    </div>`;

function wireIdle(main, { again, done }) {
    modifyGate(main.querySelector('#lp_g_idle'), { resource: 'settings.idle', label: 'Beállítások › Automatikus kiléptetés', onCancel: again, onSave: async () => {
        const idle = Object.fromEntries([...main.querySelectorAll('[data-idle]')].map(s => [s.dataset.idle, Number(s.value)]));
        await store.appSettingsPatch({ idle }, { ai: AI_DEFAULTS });
        await store.loadSettings(true).catch(() => {});
        done('Kiléptetési idők elmentve.');
    } });
}

// ---------- havi koltsegplafon ----------
const budgetBox = ({ ai }) => `<div class="lp-box" id="lp_g_ai"><h3 class="h6 fw-bold"><i class="fa-solid fa-gauge text-danger me-1"></i>Havi költségplafon</h3>
        <p class="small text-muted mb-2">Ha az AI e havi költsége eléri, a hónap végéig szünetel. Hogy ki naponta hányszor használhatja az AI-t, azt a <a href="#/groups">Csoportoknál</a> állíthatod be.</p>
        <div class="d-flex flex-wrap align-items-center gap-2"><label class="small fw-bold" for="lp_budget">Plafon (USD):</label><input type="number" min="0" step="1" class="form-control form-control-sm" style="width:110px" id="lp_budget" value="${esc(ai.budget_usd)}"><span class="small text-muted">0 = nincs plafon</span></div>
    </div>`;

function wireBudget(main, { again, done }) {
    modifyGate(main.querySelector('#lp_g_ai'), { resource: 'settings.ai', label: 'Beállítások › Havi költségplafon', onCancel: again, onSave: async () => {
        const fresh = await store.appSettingsGet(), ai = { ...AI_DEFAULTS, ...(fresh?.ai || {}) };
        await store.appSettingsPatch({ ai: { ...ai, budget_usd: Math.max(0, Number(main.querySelector('#lp_budget').value) || 0) } });
        done('Költségplafon elmentve.');
    } });
}

// ---------- tanari anyagok jovahagyasa ----------
const approvalBox = ({ app }) => `<div class="lp-box" id="lp_g_tc"><h3 class="h6 fw-bold"><i class="fa-solid fa-chalkboard-user text-danger me-1"></i>Tanári anyagok jóváhagyása</h3>
        <p class="small text-muted mb-2">A tanárok a Szerkesztőben bármikor új anyagot vehetnek fel (szólista, nyelvtan, olvasmány, hallás, levél, vizsgafeladat, reel, könyv). Alapból ezek jóváhagyásra várnak, és a Közös feladatbankban hagyhatod jóvá őket. Ha megbízol a tanáraidban, itt beállíthatod, hogy az anyaguk rögtön megjelenjen.</p>
        <div class="form-check form-switch mb-2"><input class="form-check-input" type="checkbox" id="lp_tc_auto" ${app.content?.teacher_autoapprove ? 'checked' : ''}><label class="form-check-label" for="lp_tc_auto">A tanárok anyaga jóváhagyás nélkül, rögtön megjelenik</label></div>
    </div>`;

function wireApproval(main, { app, again, done }) {
    modifyGate(main.querySelector('#lp_g_tc'), { resource: 'settings.content', label: 'Beállítások › Tanári anyagok jóváhagyása', onCancel: again, onSave: async () => {
        const on = main.querySelector('#lp_tc_auto').checked;
        const fresh = await store.appSettingsGet().catch(() => null);
        await store.appSettingsPatch({ content: { ...((fresh || app).content || {}), teacher_autoapprove: on } }, { ai: AI_DEFAULTS });
        done(on ? 'Elmentve: a tanárok anyaga rögtön megjelenik.' : 'Elmentve: a tanárok anyaga jóváhagyásra vár.');
    } });
}

// ---------- az oldal ----------
export const viewSettings = inAdmin('settings', drawSettings);
async function drawSettings(main) {
    setAiContext('Admin beállítások: AI-költség, automatikus kiléptetés, jóváhagyás');
    let app = null, missing = false;
    try { app = await store.appSettingsGet(); } catch (e) { missing = true; }
    if (!app) app = {};
    const ai = { budget_usd: app.ai?.budget_usd ?? AI_DEFAULTS.budget_usd };
    let usage = [];
    try { usage = await store.aiUsageList(62); } catch (e) { /* */ }
    const names = await store.userNames(topUsers(usage).map(([id]) => id)).catch(() => ({}));
    const page = { app, ai, usage, names, again: () => drawSettings(main), done: (msg) => { toast(msg); drawSettings(main); } };

    main.innerHTML = `<div class="lp-page" style="max-width:1100px">
        <div class="lp-section-title"><i class="fa-solid fa-sliders"></i>Beállítások</div>
        ${missing ? '<div class="lp-box small text-danger">A beállítások most nem menthetők. Szólj az oldal fejlesztőjének (hibakód: DB-ai-koltseg). Addig az alapértelmezések érvényesek.</div>' : ''}

        ${[usageBox, budgetBox, idleBox, approvalBox, autogenBox].map(box => box(page)).join('\n')}
        </div>`;
    [wireBudget, wireIdle, wireAutogen, wireApproval].forEach(wire => wire(main, page));
}
