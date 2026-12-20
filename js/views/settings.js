// Admin > Beallitasok (#/settings): menupontok lathatosaga, AI-korlatok es -koltseg, egyeni felulbiralasok.
import * as store from '../store.js';
import { esc, toast } from '../ui.js';
import { setAiContext } from '../ai.js';
import { FEATURES } from '../features.js';

// alapertelmezett AI-korlatok (ugyanaz, mint a supabase/ai-koltseg.sql kezdo beallitasa); -1 = korlatlan
export const AI_DEFAULTS = {
    budget_usd: 30,
    roles: {
        student: { total: 60, chat: 40, word: 40, check_text: 10, exercises: 10, check_sentence: 20, gen_reading: 3, gen_letter: 3, mock_part: 3, gen_book_plan: 1, gen_book_chapter: 30, photo_words: 5, oral_turn: 40, oral_score: 4, mark_writing: 6, mirror: 20, hunglish: 6, self_pack: 2, teach_back: 30 },
        teacher: { total: 200, chat: 100, word: 100, check_text: 40, exercises: 30, check_sentence: 40, gen_reading: 15, gen_letter: 15, mock_part: 15, gen_book_plan: 3, gen_book_chapter: 80, photo_words: 20, oral_turn: 120, oral_score: 15, mark_writing: 30, mirror: 60, hunglish: 20, self_pack: 6, teach_back: 80 },
        admin: { total: -1 },
    },
};
// AI-funkciok: nev, es egy tipikus hivas becsult tokenszama [be, ki] (a koltsegbecsleshez)
export const AI_MODES = [
    ['total', 'Összes AI-kérés naponta', null],
    ['chat', 'AI segítő, beszélgetés, szerepjáték', [4000, 600]],
    ['word', 'Szómagyarázat (szókártya)', [300, 250]],
    ['check_text', 'Szöveg- és levéljavítás, beszédértékelés', [1500, 1500]],
    ['exercises', 'AI-gyakorlófeladat', [600, 1200]],
    ['check_sentence', 'Mondatjavítás', [400, 400]],
    ['gen_reading', 'Új olvasmány', [600, 2500]],
    ['gen_letter', 'Új levélfeladat', [500, 2000]],
    ['mock_part', 'Új vizsgafeladat', [700, 3000]],
    ['gen_book_plan', 'Új könyv (terv)', [600, 1500]],
    ['gen_book_chapter', 'Könyvfejezet (A1: 12, C1: 26 kell egy könyvhöz)', [2500, 4500]],
    ['photo_words', 'Fotóból szókártya (képfelismerés)', [1500, 1200]],
    ['oral_turn', 'AI szóbeli vizsgáztató: egy kérdés (egy vizsga kb. 12-16)', [900, 120]],
    ['oral_score', 'AI szóbeli vizsga pontozása', [3500, 1500]],
    ['mark_writing', 'Írásbeli javítás hivatalos szempontokkal (szimulátor)', [1500, 1800]],
    ['mirror', 'Magyar-angol tükörmondat', [400, 900]],
    ['hunglish', 'Hunglish-szűrő', [900, 1200]],
    ['self_pack', 'Szóbeli puska rólad (8 válasz)', [700, 3500]],
    ['teach_back', 'Fordított óra: egy válasz', [1200, 300]],
];
const ROLES = [['student', 'Diák'], ['teacher', 'Tanár'], ['admin', 'Admin']];
// Gemini 3.8 Flash ara (USD / 1M token): 2026 vegeig 0,75 / 3,75, 2027-tol 1,50 / 7,50
export function prices(d = new Date()) { return d < new Date('2027-01-01') ? [0.75, 3.75] : [1.5, 7.5]; }
const Usd = (x) => '$' + (x < 0.1 ? x.toFixed(3) : x.toFixed(2));
const Est = (tok) => { const [pi, po] = prices(); return tok ? (tok[0] * pi + tok[1] * po) / 1e6 : 0; };

export async function viewSettings(main) {
    setAiContext('Admin beállítások: menüpontok láthatósága, AI-keretek, AI-költség');
    const users = await store.usersList();
    let app = null, missing = false;
    try { app = await store.appSettingsGet(); } catch (e) { missing = true; }
    if (!app) app = {};
    const ai = { budget_usd: app.ai?.budget_usd ?? AI_DEFAULTS.budget_usd, roles: {} };
    for (const [r] of ROLES) ai.roles[r] = { ...AI_DEFAULTS.roles[r], ...(app.ai?.roles?.[r] || {}) };
    const modules = { student: { ...(app.modules?.student || {}) }, teacher: { ...(app.modules?.teacher || {}) } };
    let overrides = [];
    try { overrides = await store.userSettingsList(); } catch (e) { /* */ }
    let usage = [];
    try { usage = await store.aiUsageList(62); } catch (e) { /* */ }
    const nameOf = id => { const u = users.find(x => x.id === id); return u ? (u.full_name || u.email) : 'ismeretlen'; };

    // ---- AI-hasznalat ----
    const today = new Date().toISOString().slice(0, 10);
    const month = today.slice(0, 8) + '01';
    const week = new Date(Date.now() - 6 * 864e5).toISOString().slice(0, 10);
    const Sum = (rows) => rows.reduce((a, r) => ({ calls: a.calls + (r.calls || 0), tin: a.tin + Number(r.in_tok || 0), tout: a.tout + Number(r.out_tok || 0), cost: a.cost + Number(r.cost_usd || 0) }), { calls: 0, tin: 0, tout: 0, cost: 0 });
    const tD = Sum(usage.filter(r => r.day === today)), tW = Sum(usage.filter(r => r.day >= week)), tM = Sum(usage.filter(r => r.day >= month));
    const byMode = {};
    usage.filter(r => r.day >= month).forEach(r => Object.entries(r.modes || {}).forEach(([k, v]) => { byMode[k] = (byMode[k] || 0) + v; }));
    const byUser = {};
    usage.filter(r => r.day >= month).forEach(r => { const x = byUser[r.user_id] || (byUser[r.user_id] = { calls: 0, cost: 0 }); x.calls += r.calls || 0; x.cost += Number(r.cost_usd || 0); });
    const top = Object.entries(byUser).sort((a, b) => b[1].cost - a[1].cost || b[1].calls - a[1].calls).slice(0, 10);
    const pct = ai.budget_usd > 0 ? Math.min(100, Math.round(100 * tM.cost / ai.budget_usd)) : 0;
    const [pin, pout] = prices();

    main.innerHTML = `<div class="lp-page" style="max-width:1100px">
        <div class="d-flex align-items-center gap-2 mb-2"><a href="#/admin" class="small"><i class="fa-solid fa-arrow-left me-1"></i>Admin</a></div>
        <div class="lp-section-title"><i class="fa-solid fa-sliders"></i>Beállítások</div>
        ${missing ? '<div class="lp-box small text-danger">A beállítások mentéséhez futtasd le a supabase/ai-koltseg.sql fájlt az SQL Editorban. Addig az alapértelmezések érvényesek.</div>' : ''}

        <div class="lp-box"><h3 class="h6 fw-bold"><i class="fa-solid fa-chart-pie text-danger me-1"></i>AI-használat és költség</h3>
            <div class="row g-2 text-center mb-2">
                ${[['Ma', tD], ['Utolsó 7 nap', tW], ['Ebben a hónapban', tM]].map(([t, x]) => `<div class="col-md-4"><div class="border rounded p-2"><div class="small text-muted">${t}</div><div class="fs-4 fw-bold">${Usd(x.cost)}</div><div class="small text-muted">${x.calls} kérés · ${Math.round((x.tin + x.tout) / 1000)}e token</div></div></div>`).join('')}
            </div>
            ${ai.budget_usd > 0 ? `<div class="small mb-1">Havi plafon: <b>${Usd(tM.cost)}</b> / ${Usd(Number(ai.budget_usd))} (${pct}%). Ha elfogy, a hónap végéig csak az admin használhatja az AI-t.</div>
                <div class="progress mb-2" style="height:8px"><div class="progress-bar ${pct >= 80 ? 'bg-danger' : 'bg-success'}" style="width:${pct}%"></div></div>` : '<div class="small text-muted mb-2">Nincs havi plafon beállítva.</div>'}
            <div class="row g-3">
                <div class="col-md-6"><div class="small fw-bold mb-1">Funkciónként (e hónap)</div>
                    ${Object.keys(byMode).length ? `<table class="table table-sm small mb-0"><tbody>${Object.entries(byMode).sort((a, b) => b[1] - a[1]).map(([k, v]) => `<tr><td>${esc((AI_MODES.find(m => m[0] === k) || [k, k])[1])}</td><td class="text-end">${v} db</td></tr>`).join('')}</tbody></table>` : '<div class="small text-muted">Még nincs adat.</div>'}</div>
                <div class="col-md-6"><div class="small fw-bold mb-1">Legtöbbet használók (e hónap)</div>
                    ${top.length ? `<table class="table table-sm small mb-0"><tbody>${top.map(([id, x]) => `<tr><td>${esc(nameOf(id))}</td><td class="text-end">${x.calls} kérés</td><td class="text-end">${Usd(x.cost)}</td></tr>`).join('')}</tbody></table>` : '<div class="small text-muted">Még nincs adat.</div>'}</div>
            </div>
            <div class="small text-muted mt-2">A költség becslés a tokenszámokból (Gemini 3.8 Flash: $${pin} / 1M bemenő, $${pout} / 1M kimenő token). A pontos összeget a Google AI Studio számlázási oldala mutatja.</div>
        </div>

        <div class="lp-box"><h3 class="h6 fw-bold"><i class="fa-solid fa-gauge text-danger me-1"></i>AI-keretek (naponta, fejenként)</h3>
            <p class="small text-muted mb-2">Üres mező vagy -1 = korlátlan, 0 = tiltva. Ha valaki eléri a keretét, kedves üzenetet kap, és másnap folytathatja. A „kb. ár” egy átlagos kérés becsült költsége.</p>
            <div class="d-flex align-items-center gap-2 mb-2"><label class="small fw-bold" for="lp_budget">Havi költségplafon (USD):</label><input type="number" min="0" step="1" class="form-control form-control-sm" style="width:110px" id="lp_budget" value="${esc(ai.budget_usd)}"><span class="small text-muted">0 = nincs plafon</span></div>
            <div class="table-responsive"><table class="table table-sm align-middle small mb-2"><thead><tr><th>Funkció</th><th>kb. ár / db</th>${ROLES.map(([, n]) => `<th style="width:110px">${n}</th>`).join('')}</tr></thead><tbody>
                ${AI_MODES.map(([k, n, tok]) => `<tr><td>${esc(n)}</td><td class="text-muted">${tok ? Usd(Est(tok)) : ''}</td>${ROLES.map(([r]) => `<td><input type="number" min="-1" class="form-control form-control-sm" data-ai="${r}.${k}" value="${ai.roles[r][k] ?? ''}" placeholder="korlátlan"></td>`).join('')}</tr>`).join('')}
            </tbody></table></div>
            <div class="small text-muted mb-2">Egy teljes, 12 fejezetes könyv kb. ${Usd(Est([600, 1500]) + 12 * Est([1800, 2500]))}, egy olvasmány kb. ${Usd(Est([600, 2500]))}, egy szövegjavítás kb. ${Usd(Est([1500, 1500]))}. Egy szó jelentése csak egyszer kerül pénzbe: utána a közös szótárból jön.</div>
            <button class="btn btn-lp btn-sm" id="lp_ai_save"><i class="fa-solid fa-floppy-disk me-1"></i>AI-keretek mentése</button>
        </div>

        <div class="lp-box"><h3 class="h6 fw-bold"><i class="fa-solid fa-eye text-danger me-1"></i>Menüpontok láthatósága</h3>
            <p class="small text-muted mb-2">Mit lásson a diák és a tanár. Az admin mindent lát. Ami ki van kapcsolva, eltűnik a menüből, és a címe sem nyitható meg. Egy-egy felhasználónak lent külön is beállíthatod.</p>
            <div class="table-responsive"><table class="table table-sm align-middle small mb-2"><thead><tr><th>Funkció</th><th class="text-center">Diák</th><th class="text-center">Tanár</th></tr></thead><tbody>
                ${FEATURES.map(f => `<tr><td><i class="fa-solid ${f.icon} me-1 text-muted"></i>${esc(f.label)}</td>${['student', 'teacher'].map(r => {
                    const na = f.roles && !f.roles.includes(r);
                    return `<td class="text-center">${na ? '<span class="text-muted">–</span>' : `<input type="checkbox" class="form-check-input" data-mod="${r}.${f.id}" ${modules[r][f.id] === false ? '' : 'checked'}>`}</td>`;
                }).join('')}</tr>`).join('')}
            </tbody></table></div>
            <button class="btn btn-lp btn-sm" id="lp_mod_save"><i class="fa-solid fa-floppy-disk me-1"></i>Láthatóság mentése</button>
        </div>

        <div class="lp-box"><h3 class="h6 fw-bold"><i class="fa-solid fa-user-pen text-danger me-1"></i>Egyéni beállítás egy felhasználónak</h3>
            <p class="small text-muted mb-2">Felülírja a szerepköre szerinti beállítást (pl. egy diák több könyvet írathat, vagy nem látja a Reels-t).</p>
            <select class="form-select form-select-sm mb-2" style="max-width:340px" id="lp_ou"><option value="">Válassz felhasználót…</option>${users.filter(u => u.role !== 'admin').map(u => `<option value="${esc(u.id)}">${esc(u.full_name || u.email)} (${u.role === 'teacher' ? 'tanár' : 'diák'})${overrides.some(o => o.user_id === u.id) ? ' ★' : ''}</option>`).join('')}</select>
            <div id="lp_oed"></div>
            ${overrides.length ? `<div class="small mt-2"><b>Egyéni beállításuk van:</b> ${overrides.map(o => esc(nameOf(o.user_id))).join(', ')}</div>` : ''}
        </div></div>`;

    const Num = (v) => { const t = String(v).trim(); return t === '' ? -1 : Math.max(-1, Math.round(Number(t))); };
    main.querySelector('#lp_ai_save').addEventListener('click', async () => {
        const roles = { student: {}, teacher: {}, admin: {} };
        main.querySelectorAll('[data-ai]').forEach(i => { const [r, k] = i.dataset.ai.split('.'); roles[r][k] = Num(i.value); });
        try { await store.appSettingsSave({ ...app, ai: { budget_usd: Math.max(0, Number(main.querySelector('#lp_budget').value) || 0), roles } }); toast('AI-keretek elmentve.'); viewSettings(main); }
        catch (e) { toast(e.message, 4000); }
    });
    main.querySelector('#lp_mod_save').addEventListener('click', async () => {
        const mods = { student: {}, teacher: {} };
        main.querySelectorAll('[data-mod]').forEach(i => { const [r, k] = i.dataset.mod.split('.'); if (!i.checked) mods[r][k] = false; });
        try { await store.appSettingsSave({ ...app, ai: app.ai || AI_DEFAULTS, modules: mods }); toast('Láthatóság elmentve.'); viewSettings(main); }
        catch (e) { toast(e.message, 4000); }
    });

    // egyeni szerkeszto
    const ed = main.querySelector('#lp_oed');
    main.querySelector('#lp_ou').addEventListener('change', (e) => {
        const uid = e.target.value;
        if (!uid) { ed.innerHTML = ''; return; }
        const u = users.find(x => x.id === uid);
        const o = overrides.find(x => x.user_id === uid) || { ai: {}, modules: {} };
        const role = u.role === 'teacher' ? 'teacher' : 'student';
        const roleOn = (id) => (app.modules?.[role]?.[id] !== false);
        ed.innerHTML = `<div class="row g-3"><div class="col-md-6"><div class="small fw-bold mb-1">Menüpontok</div>
                <table class="table table-sm small mb-0"><tbody>${FEATURES.filter(f => !f.roles || f.roles.includes(role)).map(f => `<tr><td>${esc(f.label)}</td><td style="width:170px"><select class="form-select form-select-sm" data-om="${f.id}">
                    <option value="" ${typeof o.modules?.[f.id] !== 'boolean' ? 'selected' : ''}>szerepkör szerint (${roleOn(f.id) ? 'be' : 'ki'})</option>
                    <option value="1" ${o.modules?.[f.id] === true ? 'selected' : ''}>be</option><option value="0" ${o.modules?.[f.id] === false ? 'selected' : ''}>ki</option></select></td></tr>`).join('')}</tbody></table></div>
            <div class="col-md-6"><div class="small fw-bold mb-1">AI-keret naponta (üres = szerepkör szerint)</div>
                <table class="table table-sm small mb-0"><tbody>${AI_MODES.map(([k, n]) => `<tr><td>${esc(n)}</td><td style="width:120px"><input type="number" min="-1" class="form-control form-control-sm" data-oa="${k}" value="${o.ai?.[k] ?? ''}" placeholder="${ai.roles[role][k] ?? 'korlátlan'}"></td></tr>`).join('')}</tbody></table></div></div>
            <div class="d-flex gap-2 mt-2"><button class="btn btn-lp btn-sm" id="lp_o_save"><i class="fa-solid fa-floppy-disk me-1"></i>Mentés</button><button class="btn btn-outline-secondary btn-sm" id="lp_o_reset">Visszaállítás a szerepkör szerintire</button></div>`;
        ed.querySelector('#lp_o_save').addEventListener('click', async () => {
            const aiO = {}, modO = {};
            ed.querySelectorAll('[data-oa]').forEach(i => { if (String(i.value).trim() !== '') aiO[i.dataset.oa] = Num(i.value); });
            ed.querySelectorAll('[data-om]').forEach(s => { if (s.value !== '') modO[s.dataset.om] = s.value === '1'; });
            try { await store.userSettingsSave(uid, aiO, modO); toast('Elmentve: ' + (u.full_name || u.email)); viewSettings(main); }
            catch (ex) { toast(ex.message, 4000); }
        });
        ed.querySelector('#lp_o_reset').addEventListener('click', async () => {
            try { await store.userSettingsSave(uid, {}, {}); toast('Visszaállítva.'); viewSettings(main); }
            catch (ex) { toast(ex.message, 4000); }
        });
    });
}
