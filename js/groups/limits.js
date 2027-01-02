// Egy csomag napi, fejenkenti AI-keretenek tablazata.
import { esc } from '../ui.js';
import { AI_DEFAULTS, AI_MODES, Est, Usd, limitOf } from '../settings/aimodes.js';

// amit a csomagnal meg nem allitottak be, ott a gyari diak-keret ervenyes (a szerveren is: supabase/functions/ai)
export const packageLimits = (ai) => ({ ...AI_DEFAULTS.roles.student, ...ai });

export const limitTable = (own) => `<table class="grp-limits"><thead><tr><th>Funkció</th><th class="grp-price">kb. ár / db</th><th>Naponta</th></tr></thead><tbody>
    ${AI_MODES.map(([k, name, tokens]) => `<tr><td>${esc(name)}</td><td class="grp-price">${tokens ? Usd(Est(tokens)) : ''}</td>
        <td><input type="number" min="0" inputmode="numeric" class="form-control form-control-sm" data-limit="${k}" value="${own[k] >= 0 ? own[k] : ''}" placeholder="korlátlan" aria-label="${esc(name)}"></td></tr>`).join('')}</tbody></table>`;

// az ures mezo korlatlan (-1)
export const readLimits = (box) => Object.fromEntries([...box.querySelectorAll('[data-limit]')].map(i => [i.dataset.limit, limitOf(i.value)]));
