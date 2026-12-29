// Admin > Beallitasok: egyeni beallitas egy felhasznalonak (felhasznalonkent kulon zar).
import * as store from '../store.js';
import { esc, toast } from '../ui.js';
import { FEATURES } from '../features.js';
import { modifyGate } from '../modify.js';
import { userPicker } from '../userpicker.js';
import { AI_MODES, limitOf } from './aimodes.js';

export const personalBox = () => `<div class="lp-box"><h3 class="h6 fw-bold"><i class="fa-solid fa-user-pen text-danger me-1"></i>Egyéni beállítás egy felhasználónak</h3>
        <p class="small text-muted mb-2">Felülírja a szerepköre szerinti beállítást (pl. egy diák több könyvet írathat, vagy nem látja a Reels-t). Itt adhatod meg az előfizetési csomagját is. Keresd meg a felhasználót, aztán Módosítás.</p>
        <div class="mb-2" style="max-width:340px" id="lp_ou"></div>
        <div id="lp_g_ou" class="d-none border rounded p-2"><div id="lp_oed"></div></div>
    </div>`;

export function wirePersonal(main, { app, ai, again, done }) {
    const ed = main.querySelector('#lp_oed'), ouPick = main.querySelector('#lp_ou'), ouBox = main.querySelector('#lp_g_ou');
    const plans = app.plans || [], defaultPlan = plans.find(p => p.id === app.default_plan) || plans[0];
    let ouUser = null, ouSave = null;
    modifyGate(ouBox, {
        resource: () => ouUser ? 'user_settings:' + ouUser.id : '',
        label: () => 'Egyéni beállítás: ' + (ouUser?.full_name || ''),
        onStart: () => { ouPick.hidden = true; },
        onEnd: () => { ouPick.hidden = false; },
        onCancel: again,
        onSave: async () => { await ouSave(); },
    });
    userPicker(ouPick, { roles: ['student', 'teacher'], onPick: async (u) => {
        let o;
        try { o = await store.userSettingsGet(u.id); } catch (e) { toast(e.message, 5000); return; }
        ouUser = u;
        ouBox.classList.remove('d-none');
        const role = u.role === 'teacher' ? 'teacher' : 'student';
        const roleOn = (id) => (app.modules?.[role]?.[id] !== false);
        ed.innerHTML = `<div class="small fw-bold mb-2">${esc(u.full_name || u.email)}</div>
            ${plans.length ? `<label class="small d-block mb-3" style="max-width:340px">Előfizetési csomag<select class="form-select form-select-sm" data-oplan><option value="">alapértelmezett (${esc(defaultPlan.name)})</option>${plans.map(p => `<option value="${esc(p.id)}" ${o.plan === p.id ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}</select></label>` : ''}
            <div class="row g-3"><div class="col-md-6"><div class="small fw-bold mb-1">Menüpontok</div>
                <table class="table table-sm small mb-0"><tbody>${FEATURES.filter(f => !f.roles || f.roles.includes(role)).map(f => `<tr><td>${esc(f.label)}</td><td style="width:170px"><select class="form-select form-select-sm" data-om="${f.id}">
                    <option value="" ${typeof o.modules?.[f.id] !== 'boolean' ? 'selected' : ''}>szerepkör szerint (${roleOn(f.id) ? 'be' : 'ki'})</option>
                    <option value="1" ${o.modules?.[f.id] === true ? 'selected' : ''}>be</option><option value="0" ${o.modules?.[f.id] === false ? 'selected' : ''}>ki</option></select></td></tr>`).join('')}</tbody></table></div>
            <div class="col-md-6"><div class="small fw-bold mb-1">AI-keret naponta (üres = szerepkör szerint)</div>
                <table class="table table-sm small mb-0"><tbody>${AI_MODES.map(([k, n]) => `<tr><td>${esc(n)}</td><td style="width:120px"><input type="number" min="-1" class="form-control form-control-sm" data-oa="${k}" value="${o.ai?.[k] ?? ''}" placeholder="${ai.roles[role][k] ?? 'korlátlan'}"></td></tr>`).join('')}</tbody></table></div></div>
            <div class="mt-2"><button class="btn btn-outline-secondary btn-sm" id="lp_o_reset">Minden mező vissza a szerepkör szerintire</button></div>`;
        ouSave = async () => {
            const aiO = {}, modO = {};
            ed.querySelectorAll('[data-oa]').forEach(i => { if (String(i.value).trim() !== '') aiO[i.dataset.oa] = limitOf(i.value); });
            ed.querySelectorAll('[data-om]').forEach(s => { if (s.value !== '') modO[s.dataset.om] = s.value === '1'; });
            const plan = ed.querySelector('[data-oplan]');
            await store.userSettingsSave(u.id, aiO, modO, plan ? plan.value || null : o.plan);
            done('Elmentve: ' + (u.full_name || u.email));
        };
        ed.querySelector('#lp_o_reset').addEventListener('click', () => {
            ed.querySelectorAll('[data-oa]').forEach(i => { i.value = ''; });
            ed.querySelectorAll('[data-om]').forEach(s => { s.value = ''; });
            ed.dispatchEvent(new Event('change', { bubbles: true }));
            toast('Visszaállítva. A Mentés gombbal véglegesítsd.');
        });
    } });
}
