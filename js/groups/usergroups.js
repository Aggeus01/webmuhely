// Az adatlap "Csomagok" resze: mit lat a felhasznalo; adas es elvetel egy gombbal, azonnal.
import * as store from '../store.js';
import { esc, toast } from '../ui.js';

// groups: minden csoport (store.groupList), changed(): a lista ujratoltese
export async function drawUserPackages(box, user, groups, changed) {
    const packages = groups.filter(g => g.kind === 'package'), may = store.hasRight('groups.give');
    let mine;
    const load = async () => { mine = await store.userGroups(user.id); };
    try { await load(); } catch (e) { box.innerHTML = `<p class="small text-danger">${esc(e.message)}</p>`; return; }
    const draw = () => {
        const has = packages.filter(g => mine.includes(g.id)), more = may ? packages.filter(g => !has.includes(g)) : [];
        box.innerHTML = `<h3>Csomagok</h3><p class="small text-muted">Ez dönti el, mit lát. Legalább egy mindig van neki.</p><ul class="grp-own-list">${has.map(g => `<li><b>${esc(g.name)}</b>${g.is_default ? '<small>alapcsomag</small>' : ''}${may && !(g.is_default && has.length === 1) ? `<button type="button" class="btn btn-sm btn-outline-secondary" data-group="${esc(g.id)}">Elveszem</button>` : ''}</li>`).join('')}</ul>
            ${more.length ? `<div class="grp-give">${more.map(g => `<button type="button" class="btn btn-sm btn-outline-secondary" data-group="${esc(g.id)}"><i class="fa-solid fa-plus"></i> ${esc(g.name)}</button>`).join('')}</div>` : ''}`;
    };
    box.onclick = async (e) => {
        const b = e.target.closest('[data-group]');
        if (!b) return;
        const g = packages.find(x => x.id === b.dataset.group), on = !mine.includes(g.id), last = !on && packages.filter(p => mine.includes(p.id)).length === 1;
        b.disabled = true;
        try {
            await store.groupSet([user.id], g.id, on);
            await load();       // az utolso csomag helyere az alapcsomag kerul
            toast(on ? `Megkapta: ${g.name}.` : last ? `${g.name} elvéve, az alapcsomagot kapta helyette.` : `${g.name} elvéve.`, 3500);
            draw(); changed();
        } catch (err) { b.disabled = false; toast(err.message, 5000); }
    };
    draw();
}
