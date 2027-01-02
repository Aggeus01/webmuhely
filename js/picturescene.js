// A kepleiras sajat rajza: delutan a parkban. A reszei kiemelhetok: showPart(box, 'left') a tobbit elhalvanyitja.
// Reszek (data-part): sky, background, left, foreground, right; a 'whole' es az ures mindent mutat.
const Head = (x, y, r, hair, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f0c6a4"/><path d="M${x - r} ${y}a${r} ${r} 0 0 1 ${2 * r} 0q${-r * .5} ${-r * .55} ${-r} ${-r * .55}t${-r} ${r * .55}" fill="${hair}"/>${extra}`;
const Smile = (x, y) => `<circle cx="${x - 4}" cy="${y}" r="1.3" fill="#3a2a26"/><circle cx="${x + 4}" cy="${y}" r="1.3" fill="#3a2a26"/><path d="M${x - 4} ${y + 5}q4 3.5 8 0" fill="none" stroke="#3a2a26" stroke-width="1.4" stroke-linecap="round"/>`;
const Limb = (d, color, w = 9) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

const SKY = `<rect width="640" height="200" fill="#cfe6f4"/><circle cx="545" cy="50" r="25" fill="#f6c945"/>
    <g stroke="#f6c945" stroke-width="4" stroke-linecap="round"><path d="M545 10v-6M505 50h-8M585 50h8M517 22l-6-6M573 22l6-6M517 78l-6 6M573 78l6 6"/></g>
    <g fill="#fff"><ellipse cx="120" cy="48" rx="38" ry="12"/><ellipse cx="140" cy="38" rx="22" ry="13"/><ellipse cx="330" cy="36" rx="32" ry="9"/></g>`;
const BACK = `<path d="M0 165 90 88l58 50 72-76 92 84 66-50 92 62 70-44 100 62v30H0z" fill="#93a9b5"/><path d="m220 62-22 24 14-4 10 8 9-8 13 2z" fill="#fff"/>
    <path d="M0 168q160-16 320-6t320-2v60H0z" fill="#8fb58c"/><ellipse cx="325" cy="196" rx="235" ry="24" fill="#79b3d3"/><path d="M180 192h50M390 202h60M270 207h40" stroke="#b4d8ea" stroke-width="3" stroke-linecap="round"/>
    <path d="M318 190h54l-9 13h-37z" fill="#8a4b2a"/><path d="M343 190v-42l25 34h-25" fill="#fff" stroke="#8a4b2a" stroke-width="2"/>`;
const GRASS = '<path d="M0 205q140 16 320 12t320-10v193H0z" fill="#a9cd8d"/>';
const LEFT = `<rect x="38" y="150" width="17" height="112" rx="5" fill="#7b5236"/><g fill="#5f9657"><circle cx="46" cy="122" r="42"/><circle cx="18" cy="146" r="30"/><circle cx="78" cy="146" r="29"/></g>
    ${Limb('M116 268v32M130 268v32', '#f0c6a4', 8)}<path d="M108 300h12M126 300h12" stroke="#a30f2d" stroke-width="7" stroke-linecap="round"/><path d="M112 222h22l13 48h-46z" fill="#d9822b"/>${Limb('M132 230l26 12', '#f0c6a4', 7)}${Limb('M114 230l-16 20', '#f0c6a4', 7)}
    ${Head(123, 206, 15, '#6b3f22', '<path d="M109 205q-9 14-5 26" stroke="#6b3f22" stroke-width="6" fill="none" stroke-linecap="round"/>')}${Smile(125, 206)}
    <circle cx="172" cy="238" r="9" fill="#a30f2d"/>
    <g fill="#9a6a3f"><path d="M184 276q0-13 14-13h26q12 0 12 12v10h-52z"/><circle cx="186" cy="262" r="12"/><path d="M175 262l-9 4q0 6 8 6h8z"/></g>${Limb('M190 282v18M200 284v16M220 284v16M231 282v18', '#9a6a3f', 6)}${Limb('M235 268q12-6 10-18', '#9a6a3f', 6)}<path d="M192 252q9 3 6 17" stroke="#6b4526" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="183" cy="259" r="1.8" fill="#2a1318"/>`;
const FRONT = `<path d="M222 352h208l38 40H186z" fill="#fff"/><g fill="#a30f2d" opacity=".75"><path d="M222 352h35l-16 40h-55zM292 352h35v40h-43zM362 352h34l23 40h-49z"/></g>
    ${Limb('M262 352q32-6 30 14h-36', '#2f4a6b', 15)}<path d="M246 300q16-10 30 0l5 56h-40z" fill="#4c7fa8"/>${Limb('M271 310l26 20', '#f0c6a4', 8)}${Limb('M250 310l-9 36', '#4c7fa8', 9)}${Head(262, 282, 17, '#3a2a26')}${Smile(265, 282)}
    ${Limb('M386 354q-34-6-32 12h38', '#610313', 15)}<path d="M372 300q14-10 28 0l7 56h-40z" fill="#e7b93c"/>${Limb('M376 310l-26 18', '#f0c6a4', 8)}${Limb('M398 310l10 36', '#e7b93c', 9)}<path d="M368 282q0-20 18-20t19 20v26q-6 4-9-2v-22h-20z" fill="#8a4b2a"/>${Head(385, 283, 16, '#8a4b2a')}${Smile(382, 283)}
    <rect x="301" y="322" width="9" height="13" rx="2" fill="#fff" stroke="#8c99a1"/><rect x="340" y="320" width="9" height="13" rx="2" fill="#fff" stroke="#8c99a1"/>
    <path d="M306 350h40l-5 25h-30z" fill="#b98546"/><path d="M310 350q16-28 32 0" fill="none" stroke="#8a5c2b" stroke-width="4"/><path d="M308 358h36M310 367h32" stroke="#8a5c2b" stroke-width="2"/>`;
const RIGHT = `<rect x="594" y="150" width="15" height="112" rx="5" fill="#7b5236"/><g fill="#5f9657"><circle cx="602" cy="122" r="36"/><circle cx="626" cy="146" r="27"/><circle cx="578" cy="146" r="23"/></g>
    <g fill="#8a5c2b"><rect x="490" y="232" width="118" height="9" rx="3"/><rect x="490" y="247" width="118" height="9" rx="3"/><rect x="484" y="270" width="130" height="10" rx="3"/><rect x="494" y="278" width="8" height="32"/><rect x="596" y="278" width="8" height="32"/></g>
    ${Limb('M556 270h-28v36M566 272h-22v34', '#5b5f66', 12)}<path d="M518 308h12M534 308h12" stroke="#2a1318" stroke-width="7" stroke-linecap="round"/><path d="M546 220q14-9 27 0l4 54h-32z" fill="#4f7a5a"/>
    ${Head(557, 202, 15, '#dfe3e6', '<path d="M545 208q12 16 24 0l-3 11q-9 7-18 0z" fill="#dfe3e6"/>')}<g fill="none" stroke="#3a2a26" stroke-width="1.5"><circle cx="550" cy="202" r="4"/><circle cx="561" cy="202" r="4"/></g>
    ${Limb('M568 230l-10 20-18-2', '#4f7a5a', 8)}<path d="M512 224l16 5 16-5v32l-16 5-16-5z" fill="#fff" stroke="#8c99a1" stroke-width="1.5"/><path d="M528 229v32M516 233l8 3M516 240l8 3M516 247l8 3M532 236l8-3M532 243l8-3M532 250l8-3" stroke="#8c99a1" stroke-width="1.5"/>`;

const Part = (id, svg) => `<g data-part="${id}">${svg}</g>`;
export const sceneHtml = (title) => `<svg class="ps-scene" viewBox="0 0 640 400" role="img" aria-label="${title}">${Part('sky', SKY)}${Part('background', BACK)}${GRASS}${Part('left', LEFT)}${Part('right', RIGHT)}${Part('foreground', FRONT)}</svg>`;

export function showPart(box, part) {
    const all = !part || part === 'whole';
    box.querySelectorAll('[data-part]').forEach(g => g.classList.toggle('dim', !all && g.dataset.part !== part));
}
