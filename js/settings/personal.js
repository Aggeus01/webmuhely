// Admin > Beallitasok: egyeni beallitas egy felhasznalonak (felhasznalonkent kulon zar).
import * as store from '../store.js';
import { esc, toast } from '../ui.js';
import { FEATURES } from '../features.js';
import { modifyGate } from '../modify.js';
import { AI_MODES, limitOf } from './aimodes.js';

export const personalBox = ({ users, overrides, nameOf }) => `<div class="lp-box"><h3 class="h6 fw-bold"><i class="fa-solid fa-user-pen text-danger me-1"></i>Egyéni beállítás egy felhasználónak</h3>
        <p class="small text-muted mb-2">Felülírja a szerepköre szerinti beállítást (pl. egy diák több könyvet írathat, vagy nem látja a Reels-t). Válaszd ki a felhasználót, aztán Módosítás.</p>
        <select class="form-select form-select-sm mb-2" style="max-width:340px" id="lp_ou"><option value="">Válassz felhasználót…</option>${users.filter(u => u.role !== 'admin').map(u => `<option value="${esc(u.id)}">${esc(u.full_name || u.email)} (${u.role === 'teacher' ? 'tanár' : 'diák'})${overrides.some(o => o.user_id === u.id) ? ' ★' : ''}</option>`).join('')}</select>
        <div id="lp_g_ou" class="d-none border rounded p-2"><div id="lp_oed"></div></div>
        ${overrides.length ? `<div class="small mt-2"><b>Egyéni beállításuk van:</b> ${overrides.map(o => esc(nameOf(o.user_id))).join(', ')}</div>` : ''}
    </div>`;

export function wirePersonal(main, { app, ai, users, overrides, again, done }) {
    const ed = main.querySelector('#lp_oed'), ouSel = main.querySelector('#lp_ou'), ouBox = main.querySelector('#lp_g_ou');
    let ouSave = null;
    modifyGate(ouBox, {
        resource: () => ouSel.value ? 'user_settings:' + ouSel.value : '',
        label: () => 'Egyéni beállítás: ' + ((users.find(x => x.id === ouSel.value) || {}).full_name || ''),
        onStart: () => { ouSel.disabled = true; },
        onEnd: () => { ouSel.disabled = false; },
        onCancel: again,
        onSave: async () => { await ouSave(); },
    });
    ouSel.addEventListener('change', (e) => {
        const uid = e.target.value;
        ouBox.classList.toggle('d-none', !uid);
        if (!uid) { ed.innerHTML = ''; return; }
        const u = users.find(x => x.id === uid);
        const o = overrides.find(x => x.user_id === uid) || { ai: {}, modules: {} };
        const role = u.role === 'teacher' ? 'teacher' : 'student';
        const roleOn = (id) => (app.modules?.[role]?.[id] !== false);
        ed.innerHTML = `<div class="small fw-bold mb-2">${esc(u.full_name || u.email)}</div><div class="row g-3"><div class="col-md-6"><div class="small fw-bold mb-1">Menüpontok</div>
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
            await store.userSettingsSave(uid, aiO, modO, o.plan);
            done('Elmentve: ' + (u.full_name || u.email));
        };
        ed.querySelector('#lp_o_reset').addEventListener('click', () => {
            ed.querySelectorAll('[data-oa]').forEach(i => { i.value = ''; });
            ed.querySelectorAll('[data-om]').forEach(s => { s.value = ''; });
            ed.dispatchEvent(new Event('change', { bubbles: true }));
            toast('Visszaállítva. A Mentés gombbal véglegesítsd.');
        });
    });
}
