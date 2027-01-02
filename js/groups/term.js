// Mennyi idore kapja meg valaki a csomagot, es magatol megujul-e: ugyanaz a valaszto az adatlapon, a csomag tagjainal es a kijelolteknel.
import { esc } from '../ui.js';
import { WEEKS, isTimed, priceText } from '../packages.js';

export const termFields = (group) => `<div class="grp-term"><label>Mennyi időre<select class="form-select" data-term>${WEEKS.map(([n, name]) => `<option value="${n}">${name}, ${priceText(group, n)}</option>`).join('')}<option value="">nem jár le</option></select></label>
    <label>Előfizetés<select class="form-select" data-renew><option value="once">egyszeri, lejár</option><option value="renew">rendszeres, megújul</option></select></label></div>`;

// box: amiben a termFields all. Ami nem jar le, annal nincs mit megujitani
export function wireTerm(box) {
    const term = box.querySelector('[data-term]'), renew = box.querySelector('[data-renew]');
    term?.addEventListener('change', () => { renew.disabled = !term.value; });
}
// { weeks, mode } a store.groupSet-nek; { } = nem jar le
export function readTerm(box) {
    const weeks = Number(box.querySelector('[data-term]')?.value) || null;
    return weeks ? { weeks, mode: box.querySelector('[data-renew]').value } : {};
}

// ugyanez felugro ablakban; null = megse. Ami nem jar le (alapcsomag), annal nem kerdez
export function askTerm(group, title) {
    if (!isTimed(group)) return Promise.resolve({});
    return new Promise((resolve) => {
        const d = document.createElement('dialog');
        d.className = 'grp-termbox';
        d.innerHTML = `<form method="dialog"><h2>${esc(title)}</h2>${termFields(group)}<div><button class="btn btn-lp" value="ok">Odaadom</button> <button class="btn btn-outline-secondary" value="">Mégse</button></div></form>`;
        d.addEventListener('close', () => { const t = d.returnValue === 'ok' ? readTerm(d) : null; d.remove(); resolve(t); });
        document.body.append(d);
        wireTerm(d);
        d.showModal();
    });
}
