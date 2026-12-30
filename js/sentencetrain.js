// A mondat mint vonat: minden szo egy kocsi, a szine a szerepe (js/data/sentence_roles.js, css/structure.css).
import { esc } from './ui.js';
import { ROLES } from './data/sentence_roles.js';

// wagons: [{ role, word, name?, note?, maybe? }]; name: a szerep neve, ha itt mas (FOIGE), maybe: elmaradhat, ezert zarojeles
export function trainHtml(wagons, label = '') {
    return `<ol class="train"${label ? ` aria-label="${esc(label)}"` : ''}>${wagons.map(({ role, word, name = ROLES[role] || '', note = '', maybe = false }) =>
        `<li data-role="${role}"${maybe ? ' class="maybe"' : ''}><small>${maybe ? `(${esc(name)})` : esc(name) || '&nbsp;'}</small><b lang="en">${esc(word)}</b>${note ? `<i>${esc(note)}</i>` : ''}</li>`).join('')}</ol>`;
}
