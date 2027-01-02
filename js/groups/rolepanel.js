// Csoportok > az oldal harom alap szerepkore. Ezek nem szerkeszthetok; aki mast kezelhet, annak uj szerepkor keszul (js/rights.js).
import { esc } from '../ui.js';
import { RIGHTS } from '../rights.js';

const teaching = RIGHTS.find(g => g.key === 'r:teach').kids.map(r => r.label);
export const ROLES = [
    ['student', 'Diák', 'fa-graduation-cap', ['Tanul. Az Adminban semmit nem kezelhet.']],
    ['teacher', 'Tanár', 'fa-chalkboard-user', teaching],
    ['admin', 'Admin', 'fa-user-shield', ['Mindent kezelhet, és minden tananyagot lát, csomag nélkül is. Ezt nem lehet szűkíteni, így senki nem zárhatja ki magát.']],
];

export function drawRole(box, role) {
    const can = ROLES.find(r => r[0] === role)[3];
    box.innerHTML = `<ul class="grp-can">${can.map(t => `<li><i class="fa-solid fa-check" aria-hidden="true"></i>${esc(t)}</li>`).join('')}</ul>
        <p class="grp-hint">${role === 'admin' ? '' : 'Hogy a tananyagból mit lát, azt egyedül az előfizetési csomagja dönti el. '}A szerepkört a felhasználó adatlapján állíthatod be.</p>`;
}
