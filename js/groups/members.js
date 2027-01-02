// Csoportok > egy csomag vagy szerepkor tagjai: kereses barkire, adas es elvetel egy gombbal, azonnal. A szerver keres es lapoz.
import * as store from '../store.js';
import { esc, toast } from '../ui.js';
import { debounce } from '../util.js';
import { confirmAction } from '../views/adminuser.js';
import { untilText } from '../packages.js';

const PAGE = 25;
const Row = (u) => `<li data-id="${esc(u.id)}" class="${u.has ? 'grp-on' : ''}"><span><b>${esc(u.full_name || u.email)}</b><small>${esc(u.email || '')}${u.role === 'student' ? ` · ${esc(u.level)}` : ' · tanár'}${u.has && u.expires_at ? ` · ${untilText(u)}` : ''}</small></span>
    <button type="button" class="btn btn-sm ${u.has ? 'btn-outline-secondary' : 'btn-lp'}" data-set>${u.has ? 'Elveszem' : 'Odaadom'}</button></li>`;

// changed(kulonbseg): a tagok szama valtozott
export function drawMembers(box, group, changed) {
    const isPackage = group.kind === 'package', what = isPackage ? 'csomag' : 'szerepkör';
    box.innerHTML = `${isPackage ? '' : '<p class="grp-hint">Mindenkinek egy szerepköre van: aki ezt megkapja, annál az előző megszűnik.</p>'}
        <label class="grp-search"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i><input type="search" placeholder="Keress rá, akinek odaadnád" aria-label="Felhasználó keresése név vagy e-mail szerint" autocomplete="off"></label>
        ${isPackage && group.weeks ? `<label class="grp-check"><input type="checkbox" class="form-check-input" data-renew><span>Rendszeres előfizetésként adom<small>${group.weeks} hetente magától megújul, amíg le nem állítod az adatlapján. Pipa nélkül egyszeri: ${group.weeks} hét múlva lejár.</small></span></label>` : ''}
        <p class="grp-hint" data-title role="status"></p><ul class="grp-people"></ul><button type="button" class="btn btn-outline-secondary adm-more" data-more hidden>További ${PAGE}</button>
        ${isPackage ? '<div class="grp-all"><button type="button" class="btn btn-sm btn-outline-secondary" data-all>Minden mostani diák kapja meg</button><span>A később regisztrálók nem.</span></div>' : ''}`;
    const $ = (s) => box.querySelector(s), list = $('.grp-people'), input = $('[type=search]');
    let rows = [], turn = 0;
    const draw = () => {
        list.innerHTML = rows.map(Row).join('');
        $('[data-title]').textContent = input.value.trim() ? (rows.length ? 'Találatok' : 'Nincs ilyen felhasználó.') : rows.length ? `Akinél most megvan ez a ${what}` : `Ezt a ${what === 'csomag' ? 'csomagot' : 'szerepkört'} még senkinek nem adtad oda. Keress rá valakire fent.`;
    };
    const load = async (more = false) => {
        const mine = ++turn;
        try {
            const page = await store.groupUsers(group.id, input.value, more ? rows.at(-1)?.cursor : null, PAGE);
            if (mine !== turn || !box.isConnected) return;
            rows = more ? [...rows, ...page] : page;
            $('[data-more]').hidden = page.length < PAGE;
            draw();
        } catch (e) { if (mine === turn) $('[data-title]').textContent = e.message; }
    };
    input.addEventListener('input', debounce(() => load(), 250));
    const renew = $('[data-renew]');
    $('[data-more]').addEventListener('click', () => load(true));
    list.addEventListener('click', async (e) => {
        const b = e.target.closest('[data-set]');
        if (!b) return;
        const u = rows.find(x => x.id === b.closest('li').dataset.id), name = u.full_name || u.email;
        b.disabled = true;
        try {
            const n = await store.groupSet([u.id], group.id, !u.has, !u.has && renew?.checked ? 'renew' : null);
            u.has = !u.has;
            Object.assign(u, u.has && group.weeks ? { renews: !!renew?.checked, expires_at: new Date(Date.now() + group.weeks * 7 * 864e5).toISOString() } : { renews: false, expires_at: null });
            changed(u.has ? n : -n);
            toast(u.has ? `${name} megkapta: ${group.name}.` : `${name}: ${group.name} elvéve.`);
            draw();     // az elvett sor itt marad, igy egy teves kattintas rogton visszavonhato
        } catch (err) { b.disabled = false; toast(err.message, 5000); }
    });
    $('[data-all]')?.addEventListener('click', async (e) => {
        if (!await confirmAction({ title: 'Minden mostani diák megkapja', text: `A(z) „${group.name}” csomag minden mostani diákhoz bekerül. Egyenként bármikor elveheted.`, button: 'Odaadom mindenkinek', danger: false })) return;
        e.target.disabled = true;
        try { const n = await store.groupGiveAll(group.id); changed(n); toast(`${n} diák most kapta meg.`, 4000); await load(); } catch (err) { toast(err.message, 5000); }
        e.target.disabled = false;
    });
    load();
}
