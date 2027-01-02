// Pipas fa a Csoportok oldalhoz (tananyag, menupontok, jogok). Egy elem: { key, label, en, icon, kids }.
// checkTree(doboz, { kids, isOn(key), onToggle(key, be), search, id }) -> { refresh, setOpen }
// Mappanal latszik, hany resze van benne (3/24), felig teli mappan vonal all. Hogy mi van bepipalva, azt az isOn mondja meg.
import { esc } from '../ui.js';

const opened = {};      // fankent a nyitott mappak; ujrarajzolaskor is megmarad
const leaves = (n) => (n.kids ? n.kids.flatMap(leaves) : [n]);

const Row = (n, open) => `<li data-key="${esc(n.key)}"><div class="grp-row" data-drag="${esc(n.key)}">
    ${n.kids ? `<button type="button" class="grp-fold" data-free data-fold aria-expanded="${open.has(n.key)}" aria-label="${esc(n.label)}: kinyitás, becsukás"><i class="fa-solid fa-chevron-right"></i></button>` : '<span class="grp-fold"></span>'}
    <label><input type="checkbox" class="form-check-input" data-part="${esc(n.key)}"><i class="fa-solid ${n.icon || (n.kids ? 'fa-folder' : 'fa-key')}" aria-hidden="true"></i><span>${esc(n.label)}${n.en ? ` <small>${esc(n.en)}</small>` : ''}</span></label>
    ${n.kids ? '<em></em>' : ''}</div>${n.kids ? `<ul ${open.has(n.key) ? '' : 'hidden'}>${n.kids.map(k => Row(k, open)).join('')}</ul>` : ''}</li>`;

export function checkTree(box, { kids, isOn, onToggle, search = 'Keresés', id }) {
    const open = opened[id] = opened[id] || new Set();
    box.innerHTML = `<div class="grp-tree"><label class="grp-search"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i><input type="search" data-free placeholder="${esc(search)}" aria-label="${esc(search)}" autocomplete="off"></label>
        <ul>${kids.map(k => Row(k, open)).join('')}</ul><p class="grp-none" hidden>Nincs ilyen rész.</p></div>`;
    const items = new Map([...box.querySelectorAll('li[data-key]')].map(li => [li.dataset.key, li]));
    const refresh = () => {
        const Mark = (n) => {
            const li = items.get(n.key), input = li.querySelector('input'), all = leaves(n), on = all.filter(x => isOn(x.key)).length;
            input.checked = on === all.length; input.indeterminate = on > 0 && on < all.length;
            li.classList.toggle('grp-on', on > 0);
            if (n.kids) { li.querySelector('em').textContent = `${on}/${all.length}`; n.kids.forEach(Mark); }
        };
        kids.forEach(Mark);
    };
    const setOpen = (li, on) => { const list = li.querySelector(':scope > ul'); if (list) { list.hidden = !on; li.querySelector('[data-fold]').setAttribute('aria-expanded', on); } };
    // kereses: a talalatok es a mappaik latszanak; a mappa nevere kereses a teljes mappat adja
    const find = (q) => {
        const Show = (n, parentHit) => {
            const li = items.get(n.key), hit = parentHit || `${n.label} ${n.en || ''}`.toLowerCase().includes(q), below = (n.kids || []).map(k => Show(k, hit)).some(Boolean);
            li.hidden = !(hit || below);
            if (n.kids) setOpen(li, q ? below && !hit || open.has(n.key) : open.has(n.key));
            return hit || below;
        };
        box.querySelector('.grp-none').hidden = kids.map(k => Show(k, false)).some(Boolean);
    };
    box.querySelector('[type=search]').addEventListener('input', (e) => { e.stopPropagation(); find(e.target.value.trim().toLowerCase()); });
    box.addEventListener('click', (e) => {
        const b = e.target.closest('[data-fold]');
        if (!b) return;
        const li = b.closest('li'), on = b.getAttribute('aria-expanded') !== 'true';
        if (on) open.add(li.dataset.key); else open.delete(li.dataset.key);
        setOpen(li, on);
    });
    box.addEventListener('change', (e) => { const key = e.target.dataset?.part; if (key) { onToggle(key, e.target.checked); refresh(); } });
    refresh();
    return { refresh };
}
