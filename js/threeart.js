// Harom idovonal egymas alatt (was cooking, had cooked, cooked): Anna erkezese mindegyiken ugyanott all, a fozes elotte, kozben vagy utana van.
// A nagy tabla (tenseboard.js) soronkent rajzolja ki, a lap egyben (views/gramsum_tense.js). Szoveg: data/gramsum_three.js
import { THREE } from './data/gramsum_three.js';
import { timeColor } from './timecolors.js';

const PAST = timeColor('past'), INK = '#2b2226', SOFT = '#74666b', ANNA_X = 330, TOP = 84, STEP = 112;
export const THREE_SIZE = [600, TOP + STEP * 3 - 6];
const SHAPES = {
    during: `<rect x="${ANNA_X - 100}" y="-13" width="200" height="26" rx="13" fill="${PAST}" opacity=".85"/>`,
    before: `<circle cx="${ANNA_X - 150}" r="17" fill="${PAST}"/><path d="M${ANNA_X - 158} 0l6 7 11-13" fill="none" stroke="#fff" stroke-width="4"/>`,
    after: `<circle cx="${ANNA_X + 150}" r="17" fill="${PAST}"/>`,
};
export const threeFrame = () => `<text x="0" y="24" font-size="31" fill="${PAST}">${THREE.ask}</text><text x="${ANNA_X}" y="62" font-size="26" fill="${INK}" text-anchor="middle">${THREE.event}</text>
    <path d="M${ANNA_X} 72V${THREE_SIZE[1]}" stroke="${INK}" stroke-width="4" stroke-dasharray="9 8"/>`;
export function threeRow(n) {
    const { en, hu, place } = THREE.rows[n];
    return `<g transform="translate(0 ${TOP + STEP * n + 72})"><path d="M10 0H586M575-9L587 0L575 9" fill="none" stroke="#9aa1a8" stroke-width="4"/>${SHAPES[place]}
        <text x="0" y="-30" font-size="36" fill="${INK}">${en}</text><text x="${ANNA_X + 16}" y="-30" font-size="27" fill="${SOFT}">${hu}</text></g>`;
}
