// Az adatlap "Csomagok" resze: mit lat a felhasznalo, es meddig. Adas, elvetel, hosszabbitas azonnal ervenyes.
// Itt dol el, mennyi idore kapja, es hogy az elofizetes egyszeri (a vegen lejar) vagy rendszeres (magatol megujul).
import * as store from '../store.js';
import { esc, toast } from '../ui.js';
import { isTimed, untilText } from '../packages.js';
import { readTerm, termFields, wireTerm } from './term.js';

const Btn = (act, g, text, style = 'btn-outline-secondary') => `<button type="button" class="btn btn-sm ${style}" data-act="${act}" data-group="${esc(g.id)}">${text}</button>`;

// groups: minden csoport (store.groupList), changed(): a lista ujratoltese
export async function drawUserPackages(box, user, groups, changed) {
    const packages = groups.filter(g => g.kind === 'package' && !g.for_admins), may = store.hasRight('groups.give');
    let mine;       // csomag azonositoja -> a tagsag sora
    const load = async () => { mine = new Map((await store.userGroups(user.id)).map(m => [m.group_id, m])); };
    try { await load(); } catch (e) { box.innerHTML = `<p class="small text-danger">${esc(e.message)}</p>`; return; }
    let asking = null;      // ennel a csomagnal valasztunk idotartamot; extend: a meglevot hosszabbitjuk
    let extend = false;
    const Mine = (g, only) => {
        const m = mine.get(g.id), timed = m?.expires_at;
        return `<li><div><b>${esc(g.name)}</b><small>${g.for_teachers ? 'a tanár szerepkörrel jár' : g.is_default ? 'alapcsomag' : timed ? untilText(m) : 'nem jár le'}</small></div>${!may || g.for_teachers ? '' : `<div class="grp-own-act">${timed ? Btn(m.renews ? 'once' : 'renew', g, m.renews ? 'Leállítom' : 'Legyen rendszeres') + Btn('longer', g, 'Hosszabbítom') : isTimed(g) ? Btn('ask', g, 'Időtartam') : ''}${g.is_default && only ? '' : Btn('take', g, 'Elveszem')}</div>`}</li>`;
    };
    const draw = () => {
        const own = packages.filter(g => mine.has(g.id)), has = own.length ? own : packages.filter(g => g.is_default), more = may ? packages.filter(g => !has.includes(g) && !g.for_teachers) : [];
        box.innerHTML = `<h3>Csomagok</h3><p class="small text-muted">Ez dönti el, mit lát. Legalább egy mindig van neki.</p><ul class="grp-own-list">${has.map(g => Mine(g, has.length === 1)).join('')}</ul>
            ${more.length ? `<div class="grp-give">${more.map(g => Btn(isTimed(g) ? 'ask' : 'give', g, `<i class="fa-solid fa-plus"></i> ${esc(g.name)}`)).join('')}</div>` : ''}
            ${asking ? `<div class="grp-ask" role="group" aria-label="${esc(asking.name)}"><p><b>${esc(asking.name)}</b>${extend ? ' hosszabbítása' : ''}</p>${termFields(asking)}<div>${Btn('give', asking, extend ? 'Hosszabbítom' : 'Odaadom', 'btn-lp')} ${Btn('cancel', asking, 'Mégse')}</div></div>` : ''}`;
        if (!asking) return;
        wireTerm(box);
        // hosszabbitaskor az elofizetes fajtaja marad
        if (extend) { box.querySelector('[data-renew]').closest('label').remove(); box.querySelector('[data-term] [value=""]').remove(); }
    };
    box.onclick = async (e) => {
        const b = e.target.closest('[data-act]');
        if (!b) return;
        const g = packages.find(x => x.id === b.dataset.group), { act } = b.dataset;
        if (['ask', 'longer', 'cancel'].includes(act)) { asking = act === 'cancel' ? null : g; extend = act === 'longer'; draw(); box.querySelector('[data-term]')?.focus(); return; }
        const term = act === 'give' && g !== asking ? {} : act === 'give' && extend ? { weeks: Number(box.querySelector('[data-term]').value), mode: 'extend' } : act === 'give' ? readTerm(box) : act === 'take' ? {} : { mode: act };
        b.disabled = true;
        try {
            await store.groupSet([user.id], g.id, act !== 'take', term);
            const last = act === 'take' && mine.size === 1;
            await load();       // az utolso csomag helyere az alapcsomag kerul
            toast(last ? `${g.name} elvéve, az alapcsomagot kapta helyette.` : act === 'take' ? `${g.name} elvéve.` : act === 'once' ? `${g.name}: a megújítás leállítva, a végén lejár.` : act === 'renew' ? `${g.name}: mostantól magától megújul.` : extend ? `${g.name} meghosszabbítva.` : `Megkapta: ${g.name}.`, 3500);
            asking = null; extend = false;
            draw(); changed();
        } catch (err) { b.disabled = false; toast(err.message, 5000); }
    };
    draw();
}
