// Admin > Beallitasok (#/settings): menupontok lathatosaga, AI-korlatok es -koltseg, egyeni felulbiralasok.
// Minden doboznak ket fuggvenye van: a ...Box a HTML-t adja, a wire... a gombjait koti be. A nagyobb dobozok a js/settings/ mappaban vannak.
import * as store from '../store.js';
import { esc, toast } from '../ui.js';
import { setAiContext } from '../ai.js';
import { FEATURES } from '../features.js';
import { modifyGate } from '../modify.js';
import { IDLE_DEFAULTS } from '../idle.js';
import { AI_DEFAULTS, AI_MODES, ROLES, Est, Usd, limitOf } from '../settings/aimodes.js';
import { usageBox } from '../settings/usage.js';
import { autogenBox, wireAutogen } from '../settings/autogen.js';
import { plansBox, wirePlans } from '../settings/plans.js';
import { personalBox, wirePersonal } from '../settings/personal.js';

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

// ---------- AI-keretek ----------
const limitsBox = ({ ai }) => `<div class="lp-box" id="lp_g_ai"><h3 class="h6 fw-bold"><i class="fa-solid fa-gauge text-danger me-1"></i>AI-keretek (naponta, fejenként)</h3>
        <p class="small text-muted mb-2">Üres mező vagy -1 = korlátlan, 0 = tiltva. Ha valaki eléri a keretét, kedves üzenetet kap, és másnap folytathatja. A „kb. ár” egy átlagos kérés becsült költsége.</p>
        <div class="d-flex align-items-center gap-2 mb-2"><label class="small fw-bold" for="lp_budget">Havi költségplafon (USD):</label><input type="number" min="0" step="1" class="form-control form-control-sm" style="width:110px" id="lp_budget" value="${esc(ai.budget_usd)}"><span class="small text-muted">0 = nincs plafon</span></div>
        <div class="table-responsive"><table class="table table-sm align-middle small mb-2"><thead><tr><th>Funkció</th><th>kb. ár / db</th>${ROLES.map(([, n]) => `<th style="width:110px">${n}</th>`).join('')}</tr></thead><tbody>
            ${AI_MODES.map(([k, n, tok]) => `<tr><td>${esc(n)}</td><td class="text-muted">${tok ? Usd(Est(tok)) : ''}</td>${ROLES.map(([r]) => `<td><input type="number" min="-1" class="form-control form-control-sm" data-ai="${r}.${k}" value="${ai.roles[r][k] ?? ''}" placeholder="korlátlan"></td>`).join('')}</tr>`).join('')}
        </tbody></table></div>
        <div class="small text-muted mb-2">Egy AI-könyv A1-en (12 fejezet, 10 000 szó) kb. ${Usd(Est([700, 1800]) + 12 * Est([2200, 1700]))}, C1-en (26 fejezet, 60 000 szó) kb. ${Usd(Est([700, 2200]) + 26 * Est([3000, 3600]))}, egy olvasmány kb. ${Usd(Est([600, 2500]))}, egy szövegjavítás kb. ${Usd(Est([1500, 1500]))}. Egy szó jelentése csak egyszer kerül pénzbe: utána a közös szótárból jön.</div>
    </div>`;

function wireLimits(main, { again, done }) {
    modifyGate(main.querySelector('#lp_g_ai'), { resource: 'settings.ai', label: 'Beállítások › AI-keretek', onCancel: again, onSave: async () => {
        const roles = { student: {}, teacher: {}, admin: {} };
        main.querySelectorAll('[data-ai]').forEach(i => { const [r, k] = i.dataset.ai.split('.'); roles[r][k] = limitOf(i.value); });
        await store.appSettingsPatch({ ai: { budget_usd: Math.max(0, Number(main.querySelector('#lp_budget').value) || 0), roles } });
        done('AI-keretek elmentve.');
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

// ---------- menupontok lathatosaga ----------
function menuBox({ app }) {
    const modules = { student: { ...(app.modules?.student || {}) }, teacher: { ...(app.modules?.teacher || {}) } };
    return `<div class="lp-box" id="lp_g_mod"><h3 class="h6 fw-bold"><i class="fa-solid fa-eye text-danger me-1"></i>Menüpontok láthatósága szerepkör szerint</h3>
        <p class="small text-muted mb-2">Mit lásson a diák és a tanár. Az admin mindent lát. Ami ki van kapcsolva, eltűnik a menüből, és a címe sem nyitható meg. Egy-egy felhasználónak lent külön is beállíthatod.</p>
        <div class="table-responsive"><table class="table table-sm align-middle small mb-2"><thead><tr><th>Funkció</th><th class="text-center">Diák</th><th class="text-center">Tanár</th></tr></thead><tbody>
            ${FEATURES.map(f => `<tr><td><i class="fa-solid ${f.icon} me-1 text-muted"></i>${esc(f.label)}</td>${['student', 'teacher'].map(r => {
                const na = f.roles && !f.roles.includes(r);
                return `<td class="text-center">${na ? '<span class="text-muted">–</span>' : `<input type="checkbox" class="form-check-input" data-mod="${r}.${f.id}" ${modules[r][f.id] === false ? '' : 'checked'}>`}</td>`;
            }).join('')}</tr>`).join('')}
        </tbody></table></div>
    </div>`;
}

function wireMenu(main, { again, done }) {
    modifyGate(main.querySelector('#lp_g_mod'), { resource: 'settings.modules', label: 'Beállítások › Menüpontok láthatósága', onCancel: again, onSave: async () => {
        const mods = { student: {}, teacher: {} };
        main.querySelectorAll('[data-mod]').forEach(i => { const [r, k] = i.dataset.mod.split('.'); if (!i.checked) mods[r][k] = false; });
        await store.appSettingsPatch({ modules: mods }, { ai: AI_DEFAULTS });
        done('Láthatóság elmentve.');
    } });
}

// ---------- az oldal ----------
export async function viewSettings(main) {
    setAiContext('Admin beállítások: menüpontok láthatósága, AI-keretek, AI-költség');
    const users = await store.usersList();
    let app = null, missing = false;
    try { app = await store.appSettingsGet(); } catch (e) { missing = true; }
    if (!app) app = {};
    const ai = { budget_usd: app.ai?.budget_usd ?? AI_DEFAULTS.budget_usd, roles: {} };
    for (const [r] of ROLES) ai.roles[r] = { ...AI_DEFAULTS.roles[r], ...(app.ai?.roles?.[r] || {}) };
    let overrides = [];
    try { overrides = await store.userSettingsList(); } catch (e) { /* */ }
    let usage = [];
    try { usage = await store.aiUsageList(62); } catch (e) { /* */ }
    const nameOf = id => { const u = users.find(x => x.id === id); return u ? (u.full_name || u.email) : 'ismeretlen'; };
    const page = { app, ai, users, overrides, usage, nameOf, again: () => viewSettings(main), done: (msg) => { toast(msg); viewSettings(main); } };

    main.innerHTML = `<div class="lp-page" style="max-width:1100px">
        <div class="d-flex align-items-center gap-2 mb-2"><a href="#/admin" class="small"><i class="fa-solid fa-arrow-left me-1"></i>Admin</a></div>
        <div class="lp-section-title"><i class="fa-solid fa-sliders"></i>Beállítások</div>
        ${missing ? '<div class="lp-box small text-danger">A beállítások most nem menthetők. Szólj az oldal fejlesztőjének (hibakód: DB-ai-koltseg). Addig az alapértelmezések érvényesek.</div>' : ''}

        ${[usageBox, idleBox, limitsBox, plansBox, approvalBox, autogenBox, menuBox, personalBox].map(box => box(page)).join('\n')}
        </div>`;
    [wireLimits, wireIdle, wireMenu, wireAutogen, wireApproval, wirePlans, wirePersonal].forEach(wire => wire(main, page));
}
