// Az adatlap "Egyeni elteres" resze: egy felhasznalonal felulirja, amit a szerepkore es a csomagja ad (menupontok, AI-keret).
import * as store from '../store.js';
import { esc, toast } from '../ui.js';
import { FEATURES, featureOn } from '../features.js';
import { modifyGate } from '../modify.js';
import { limitTable, readLimits } from './limits.js';
import { roleLimits } from './rolepanel.js';

// groups: a felhasznalo csoportjainak azonositoi
export async function drawPersonal(box, user, groups) {
    let own;
    try { own = await store.userSettingsGet(user.id); } catch (e) { box.innerHTML = `<p class="small text-danger">${esc(e.message)}</p>`; return; }
    const { app } = store.settingsNow(), count = Object.keys(own.modules || {}).length + Object.keys(own.ai || {}).length;
    const without = { modules: {}, packages: groups };
    box.innerHTML = `<details class="grp-own"><summary>Egyéni eltérés <em>${count ? `${count} beállítás` : 'nincs'}</em></summary><div data-form>
        <p class="small text-muted">Csak nála érvényes, és felülírja, amit a szerepköre és a csomagja ad.</p>
        <h4>Menüpontok</h4><table class="grp-limits"><tbody>${FEATURES.filter(f => !f.roles || f.roles.includes(user.role)).map(f => { const v = own.modules?.[f.id]; return `<tr><td>${esc(f.label)}</td><td><select class="form-select form-select-sm" data-menu="${f.id}" aria-label="${esc(f.label)}">
            <option value="">alapból: ${featureOn(f.id, user, app, without) ? 'látja' : 'nem látja'}</option><option value="1" ${v === true ? 'selected' : ''}>látja</option><option value="0" ${v === false ? 'selected' : ''}>nem látja</option></select></td></tr>`; }).join('')}</tbody></table>
        <h4>AI-keret naponta</h4>${limitTable(own.ai, { base: roleLimits(app, user.role) })}
        <button type="button" class="btn btn-sm btn-outline-secondary" data-reset>Minden eltérés törlése</button></div></details>`;
    const form = box.querySelector('[data-form]'), again = () => drawPersonal(box, user, groups).then(() => { box.querySelector('details').open = true; });
    form.querySelector('[data-reset]').addEventListener('click', () => {
        form.querySelectorAll('[data-limit], [data-menu]').forEach(i => { i.value = ''; });
        form.dispatchEvent(new Event('change', { bubbles: true }));
        toast('Kiürítve. A Mentés gombbal véglegesítsd.');
    });
    modifyGate(form, { resource: 'user_settings:' + user.id, label: 'Egyéni eltérés: ' + (user.full_name || user.email), onCancel: again, onSave: async () => {
        const modules = {};
        form.querySelectorAll('[data-menu]').forEach(s => { if (s.value) modules[s.dataset.menu] = s.value === '1'; });
        await store.userSettingsSave(user.id, readLimits(form), modules);
        await store.loadSettings(true);
        toast('Egyéni eltérés elmentve.');
        again();
    } });
}
