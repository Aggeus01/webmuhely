// Az adatlap "Csomagok" resze: mit lat a felhasznalo, es meddig. Adas, elvetel, hosszabbitas azonnal ervenyes.
// Ha a csomagnak van idotartama, itt dol el, hogy az elofizetes egyszeri (a vegen lejar) vagy rendszeres (magatol megujul).
import * as store from '../store.js';
import { esc, toast } from '../ui.js';
import { priceText, untilText } from '../packages.js';

const Btn = (act, g, text, style = 'btn-outline-secondary') => `<button type="button" class="btn btn-sm ${style}" data-act="${act}" data-group="${esc(g.id)}">${text}</button>`;

// groups: minden csoport (store.groupList), changed(): a lista ujratoltese
export async function drawUserPackages(box, user, groups, changed) {
    const packages = groups.filter(g => g.kind === 'package' && !g.for_admins), may = store.hasRight('groups.give');
    let mine;       // csomag azonositoja -> a tagsag sora
    const load = async () => { mine = new Map((await store.userGroups(user.id)).map(m => [m.group_id, m])); };
    try { await load(); } catch (e) { box.innerHTML = `<p class="small text-danger">${esc(e.message)}</p>`; return; }
    let asking = null;      // ennel a csomagnal valasztunk: egyszeri vagy rendszeres
    const Mine = (g, only) => {
        const m = mine.get(g.id), timed = m?.expires_at;
        return `<li><div><b>${esc(g.name)}</b><small>${g.for_teachers ? 'a tanár szerepkörrel jár' : g.is_default ? 'alapcsomag' : timed ? untilText(m) : ''}</small></div>${!may || g.for_teachers ? '' : `<div class="grp-own-act">${timed && g.weeks ? Btn(m.renews ? 'once' : 'renew', g, m.renews ? 'Leállítom' : 'Legyen rendszeres') + Btn('extend', g, `+ ${g.weeks} hét`) : ''}${g.is_default && only ? '' : Btn('take', g, 'Elveszem')}</div>`}</li>`;
    };
    const draw = () => {
        const own = packages.filter(g => mine.has(g.id)), has = own.length ? own : packages.filter(g => g.is_default), more = may ? packages.filter(g => !has.includes(g) && !g.for_teachers) : [];
        box.innerHTML = `<h3>Csomagok</h3><p class="small text-muted">Ez dönti el, mit lát. Legalább egy mindig van neki.</p><ul class="grp-own-list">${has.map(g => Mine(g, has.length === 1)).join('')}</ul>
            ${more.length ? `<div class="grp-give">${more.map(g => Btn(g.weeks ? 'ask' : 'give', g, `<i class="fa-solid fa-plus"></i> ${esc(g.name)}`)).join('')}</div>` : ''}
            ${asking ? `<div class="grp-ask" role="group" aria-label="${esc(asking.name)}"><p><b>${esc(asking.name)}</b>, ${priceText(asking)}</p>${Btn('once', asking, `Egyszeri: ${asking.weeks} hét múlva lejár`, 'btn-lp')}${Btn('renew', asking, 'Rendszeres: magától megújul', 'btn-lp')}${Btn('cancel', asking, 'Mégse')}</div>` : ''}`;
    };
    const DONE = { give: 'Megkapta', once: 'Megkapta, egyszeri', renew: 'Rendszeres előfizetés', extend: 'Meghosszabbítva' };
    box.onclick = async (e) => {
        const b = e.target.closest('[data-act]');
        if (!b) return;
        const g = packages.find(x => x.id === b.dataset.group), { act } = b.dataset, had = mine.has(g.id);
        if (act === 'ask' || act === 'cancel') { asking = act === 'ask' ? g : null; draw(); box.querySelector('.grp-ask .btn')?.focus(); return; }
        b.disabled = true;
        try {
            await store.groupSet([user.id], g.id, act !== 'take', ['once', 'renew', 'extend'].includes(act) ? act : null);
            const last = act === 'take' && mine.size === 1;
            await load();       // az utolso csomag helyere az alapcsomag kerul
            toast(last ? `${g.name} elvéve, az alapcsomagot kapta helyette.` : act === 'take' ? `${g.name} elvéve.` : act === 'once' && had ? `${g.name}: a megújítás leállítva, a végén lejár.` : `${DONE[act]}: ${g.name}.`, 3500);
            asking = null;
            draw(); changed();
        } catch (err) { b.disabled = false; toast(err.message, 5000); }
    };
    draw();
}
