// Felhasznalo kivalasztasa keresessel, legordulo helyett: a szerver keres, egyszerre legfeljebb 8 talalat latszik.
// userPicker(doboz, { roles: ['teacher', 'admin'], label, none: 'Nincs tanár', onPick: (user | null) => {} })
import * as store from './store.js';
import { esc } from './ui.js';
import { debounce } from './util.js';

export const ROLE_HU = { student: 'diák', teacher: 'tanár', admin: 'admin' };

export function userPicker(box, { roles = [], label = 'Keresés név vagy e-mail szerint', none = '', onPick }) {
    box.innerHTML = `<div class="up"><input type="search" class="form-control form-control-sm" placeholder="${esc(label)}…" aria-label="${esc(label)}" autocomplete="off"><div class="up-list"></div></div>`;
    const input = box.querySelector('input'), list = box.querySelector('.up-list');
    let found = [], turn = 0;
    const search = async () => {
        const mine = ++turn;
        try {
            const { rows } = await store.adminUsers({ q: input.value, roles }, 'name', null, 8);
            if (mine !== turn) return;      // kozben mast irt be
            found = rows;
            list.innerHTML = (none && !input.value ? `<button type="button" data-none>${esc(none)}</button>` : '')
                + rows.map((u, i) => `<button type="button" data-i="${i}"><b>${esc(u.full_name || u.email)}</b><small>${esc(u.email || '')} · ${ROLE_HU[u.role]}</small></button>`).join('')
                || '<span class="small text-muted">Nincs találat.</span>';
        } catch (e) { if (mine === turn) list.innerHTML = `<span class="small text-danger">${esc(e.message)}</span>`; }
    };
    input.addEventListener('input', debounce(search, 250));
    input.addEventListener('focus', () => { if (!list.childElementCount) search(); });
    // a kereses nem modositas: a korulotte levo urlap (js/modify.js) ne vegye valtozasnak
    for (const ev of ['input', 'change']) input.addEventListener(ev, (e) => e.stopPropagation());
    list.addEventListener('click', (e) => {
        const b = e.target.closest('button');
        if (!b) return;
        list.innerHTML = ''; input.value = '';
        onPick(b.dataset.none === undefined ? found[+b.dataset.i] : null);
    });
}
