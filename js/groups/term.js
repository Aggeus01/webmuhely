// Mennyi idore kapja meg valaki a csomagot: ugyanaz a valaszto az adatlapon, a csomag tagjainal es a kijelolteknel.
// Hogy egy elofizetes magatol megujul-e, azt majd a fizetes donti el (store.groupSet, mode: 'renew'), itt nem valaszthato.
import { esc } from '../ui.js';
import { isTimed, priceText, termsOf } from '../packages.js';

export const termFields = (group) => `<div class="grp-term"><label>Mennyi időre<select class="form-select" data-term>${termsOf(group).map(([n, name]) => `<option value="${n}">${name}, ${priceText(group, n)}</option>`).join('')}<option value="">nem jár le</option></select></label></div>`;

// box: amiben a termFields all. { weeks, mode } a store.groupSet-nek; { } = nem jar le
export function readTerm(box) {
    const weeks = Number(box.querySelector('[data-term]')?.value) || null;
    return weeks ? { weeks, mode: 'once' } : {};
}

// ugyanez felugro ablakban; null = megse. Aminek nincs idotartama, annal nem kerdez
export function askTerm(group, title) {
    if (!isTimed(group)) return Promise.resolve({});
    return new Promise((resolve) => {
        const d = document.createElement('dialog');
        d.className = 'grp-termbox';
        d.innerHTML = `<form method="dialog"><h2>${esc(title)}</h2>${termFields(group)}<div><button class="btn btn-lp" value="ok">Odaadom</button> <button class="btn btn-outline-secondary" value="">Mégse</button></div></form>`;
        d.addEventListener('close', () => { const t = d.returnValue === 'ok' ? readTerm(d) : null; d.remove(); resolve(t); });
        document.body.append(d);
        d.showModal();
    });
}
