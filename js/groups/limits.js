// Napi, fejenkenti AI-keret tablazata: szerepkornel, csomagnal es egy felhasznalo egyeni elteresenel is ez latszik.
import { esc } from '../ui.js';
import { AI_MODES, Est, Usd, limitOf } from '../settings/aimodes.js';

const Text = (v) => (v === undefined || v === null || v < 0 ? 'korlátlan' : String(v));
// own: a megadott keretek; base: ami uresen hagyva ervenyes (ha van); price: a becsult ar is latsszon
export const limitTable = (own, { base = null, price = false } = {}) => `<table class="grp-limits"><thead><tr><th>Funkció</th>${price ? '<th class="grp-price">kb. ár / db</th>' : ''}<th>Naponta</th></tr></thead><tbody>
    ${AI_MODES.map(([k, name, tokens]) => `<tr><td>${esc(name)}</td>${price ? `<td class="grp-price">${tokens ? Usd(Est(tokens)) : ''}</td>` : ''}
        <td><input type="number" min="-1" inputmode="numeric" class="form-control form-control-sm" data-limit="${k}" value="${own?.[k] ?? ''}" placeholder="${base ? Text(base[k]) : 'korlátlan'}" aria-label="${esc(name)}"></td></tr>`).join('')}</tbody></table>`;

// keepEmpty: az ures mezo is keret (korlatlan); kulonben az ures mezo azt jelenti, hogy nincs kulon megadva
export function readLimits(box, keepEmpty = false) {
    const out = {};
    box.querySelectorAll('[data-limit]').forEach(i => { if (keepEmpty || i.value.trim() !== '') out[i.dataset.limit] = limitOf(i.value); });
    return out;
}
