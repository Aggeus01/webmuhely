// Berendezes a szabaduloszobakhoz: falak, ajtok, ablakok, butorok, allatok, emberek rajza.
// Minden targy (x, y) pontja az alja kozepe (ahol all vagy ahova leteszik), k a meret szorzoja.
// A szoba 1200 x 700-as, a padlo 530-nal kezdodik.
import { N } from './kit.js';

export const at = (x, y, k, body) => `<g transform="translate(${x} ${y})${k === 1 ? '' : ` scale(${k})`}">${body}</g>`;
const box = (x, y, w, h, fill, r = 0, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${r ? ` rx="${r}"` : ''} ${more}/>`;
const dot = (x, y, r, fill, more = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${more}/>`;
const line = (d, c, w = 4, more = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
const shape = (d, fill, more = '') => `<path d="${d}" fill="${fill}" ${more}/>`;
const words = (x, y, size, fill, text, more = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="middle" font-family="Georgia, serif" font-weight="700" ${more}>${text}</text>`;
export const draw = { box, dot, line, shape, words };

// csak akkor latszik, ha a jelzo mar igaz (on), illetve amig nem igaz (off)
export const on = (flag, body) => `<g data-on="${flag}">${body}</g>`;
export const off = (flag, body) => `<g data-off="${flag}">${body}</g>`;

// ---------- fal es padlo ----------
const PATTERNS = {
    none: () => '',
    planks: c => N(17, i => box(i * 72 + 34, 16, 3, 514, c)),
    boards: c => N(9, i => box(0, i * 58 + 60, 1200, 3, c)),
    bricks: c => N(13, r => box(0, r * 40 + 16, 1200, 3, c) + N(13, i => box(i * 96 + (r % 2 ? 48 : 0), r * 40 + 16, 3, 40, c))),
    stripes: c => N(20, i => box(i * 60 + 14, 16, 26, 514, c)),
    stones: c => N(8, r => N(9, i => box(i * 144 - (r % 2 ? 70 : 0) + 4, r * 64 + 20, 136, 56, 'none', 10, `stroke="${c}" stroke-width="4"`))),
    panels: c => N(6, i => box(i * 200 + 12, 30, 176, 480, 'none', 12, `stroke="${c}" stroke-width="4"`) + [[26, 44], [174, 44], [26, 496], [174, 496]].map(([x, y]) => dot(i * 200 + x, y, 4, c)).join('')),
    dots: c => N(9, r => N(20, i => dot(i * 62 + (r % 2 ? 40 : 10), r * 58 + 46, 5, c))),
};
const FLOORS = {
    wood: c => line(N(4, i => `M0 ${566 + i * 38}h1200`) + N(12, i => `M${i * 110 + 30} 532v34M${i * 110 + 80} 566v38M${i * 110 + 10} 604v38M${i * 110 + 60} 642v38`), c, 2.5),
    tiles: c => line('M0 566h1200M0 616h1200' + N(17, i => `M${600 + (i - 8) * 74} 532L${600 + (i - 8) * 130} 700`), c, 2.5),
    metal: c => N(3, r => N(20, i => box(i * 62 + (r % 2 ? 30 : 0), 556 + r * 46, 26, 7, c, 3))),
    plain: () => '',
};
// kinezet: wall/wall2 szin fentrol lefele, mark: a minta szine
export function backdrop({ wall, wall2, pattern = 'none', mark = 'rgba(0,0,0,.12)', trim, floor, floor2, floorKind = 'wood', floorMark = 'rgba(0,0,0,.2)' }) {
    return `<defs><linearGradient id="escW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${wall}"/><stop offset="1" stop-color="${wall2}"/></linearGradient>
        <linearGradient id="escF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${floor}"/><stop offset="1" stop-color="${floor2 || floor}"/></linearGradient>
        <radialGradient id="escG"><stop offset="0" stop-color="#ffe2a0" stop-opacity=".6"/><stop offset="1" stop-color="#ffe2a0" stop-opacity="0"/></radialGradient></defs>
        ${box(0, 0, 1200, 532, 'url(#escW)')}${PATTERNS[pattern](mark)}${box(0, 0, 1200, 18, trim)}${box(0, 514, 1200, 18, trim)}
        ${box(0, 532, 1200, 168, 'url(#escF)')}${FLOORS[floorKind](floorMark)}`;
}
export const glow = (x, y, r = 150) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#escG)" pointer-events="none"/>`;
export const rug = (x, y, w, c, c2) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w * .17}" fill="${c}"/><ellipse cx="${x}" cy="${y}" rx="${w * .88}" ry="${w * .135}" fill="none" stroke="${c2}" stroke-width="5"/>`;

// ---------- amit az ablakon vagy a nyitott ajton at latni ----------
const VIEWS = {
    night: (w, h) => box(0, 0, w, h, '#1b2a52') + dot(w * .76, h * .24, h * .1, '#fdf0c4') + N(9, i => dot((i * 47 + 13) % w, (i * 31 + 9) % (h * .6), 1.8, '#fff')) + shape(`M0 ${h * .82}q${w * .3} ${-h * .2} ${w * .55} 0t${w * .45} ${-h * .06}V${h}H0Z`, '#101c38'),
    day: (w, h) => box(0, 0, w, h, '#a9d4ea') + dot(w * .78, h * .22, h * .1, '#ffe08a') + shape(`M0 ${h * .75}q${w * .3} ${-h * .24} ${w * .55} 0t${w * .45} ${-h * .08}V${h}H0Z`, '#6fae6d'),
    snow: (w, h) => box(0, 0, w, h, '#5f7fa8') + shape(`M0 ${h * .7}l${w * .25} ${-h * .4} ${w * .22} ${h * .3} ${w * .2} ${-h * .22} ${w * .33} ${h * .32}V${h}H0Z`, '#dfeaf5') + box(0, h * .8, w, h * .2, '#fff') + N(16, i => dot((i * 37 + 9) % w, (i * 53 + 7) % h, 2.6, '#fff')),
    sea: (w, h) => box(0, 0, w, h, '#8cc3da') + dot(w * .28, h * .26, h * .09, '#ffe9ae') + shape(`M0 ${h * .6}h${w}V${h}H0Z`, '#2f7796') + line(`M${w * .1} ${h * .74}q${w * .06} -6 ${w * .12} 0t${w * .12} 0M${w * .5} ${h * .84}q${w * .06} -6 ${w * .12} 0t${w * .12} 0`, '#8cc3da', 3),
    storm: (w, h) => box(0, 0, w, h, '#2b3a4a') + shape(`M0 ${h * .62}q${w * .12} ${-h * .16} ${w * .25} 0t${w * .25} 0 ${w * .25} 0 ${w * .25} 0V${h}H0Z`, '#1c4256') + line(N(12, i => `M${(i * 41 + 20) % w} ${(i * 29) % (h * .7)}l-6 16`), '#9db6c6', 2) + line(`M${w * .62} 4l${-w * .08} ${h * .22}h${w * .08}l${-w * .1} ${h * .24}`, '#ffe27a', 4),
    space: (w, h) => box(0, 0, w, h, '#0a1024') + N(26, i => dot((i * 61 + 17) % w, (i * 43 + 11) % h, i % 4 ? 1.5 : 2.6, '#fff')) + `<svg width="${w}" height="${h}">${dot(w * .7, h * 1.05, h * .55, '#2f7fb8')}${shape(`M${w * .5} ${h * .75}q${w * .1} ${-h * .12} ${w * .18} 0t${w * .16} ${h * .1}l-20 30-70-6Z`, '#5aa36a')}</svg>`,
    city: (w, h) => box(0, 0, w, h, '#26305a') + N(8, i => { const bh = h * (.35 + ((i * 37) % 50) / 100), bw = w / 8; return box(i * bw, h - bh, bw - 3, bh, '#121a35') + N(6, j => box(i * bw + 5 + (j % 2) * (bw / 2), h - bh + 8 + Math.floor(j / 2) * 18, bw / 5, 8, (i + j) % 3 ? '#ffd97a' : '#2b3866')); }),
    deep: (w, h) => box(0, 0, w, h, '#0f4a63') + shape(`M${w * .3} ${h * .5}c16-18 44-18 58 0l18-14v28l-18-14c-14 18-42 18-58 0Z`, '#e08a3c') + N(6, i => dot(w * .2 + i * w * .12, h * .8 - (i * 29) % (h * .6), 3 + i % 3, 'none', 'stroke="#9fd6e0" stroke-width="2"')),
    aurora: (w, h) => box(0, 0, w, h, '#0d1b38') + shape(`M0 ${h * .4}q${w * .25} ${-h * .4} ${w * .5} 0t${w * .5} ${-h * .1}v${h * .22}q${-w * .25} ${-h * .1} ${-w * .5} ${h * .1}t${-w * .5} ${-h * .02}Z`, '#4fe0a0', 'opacity=".55"') + N(10, i => dot((i * 47 + 13) % w, (i * 31 + 9) % (h * .7), 1.8, '#fff')) + shape(`M0 ${h * .82}q${w * .3} -14 ${w * .6} 0t${w * .4} -4V${h}H0Z`, '#dfeaf5'),
    runway: (w, h) => box(0, 0, w, h, '#e9a766') + box(0, 0, w, h * .4, '#7f8fc0') + shape(`M0 ${h * .62}h${w}V${h}H0Z`, '#4c6650') + shape(`M${w * .44} ${h * .62}h${w * .12}l${w * .16} ${h * .38}H${w * .28}Z`, '#3a414c') + line(`M${w * .5} ${h * .66}V${h}`, '#fff', 4, 'stroke-dasharray="10 12"'),
    hall: (w, h) => box(0, 0, w, h, '#f3e3bf') + shape(`M${w * .2} ${h * .12}h${w * .6}V${h * .8}H${w * .2}Z`, '#fff7e0') + shape(`M0 ${h}L${w * .2} ${h * .8}h${w * .6}L${w} ${h}Z`, '#c98a5a'),
    field: (w, h) => box(0, 0, w, h, '#bfe0f0') + dot(w * .3, h * .2, w * .1, '#ffe08a') + shape(`M0 ${h * .6}q${w * .5} ${-h * .1} ${w} 0V${h}H0Z`, '#7db95f') + shape(`M${w * .4} ${h}l${w * .08} ${-h * .4}h${w * .06}l${w * .16} ${h * .4}Z`, '#e8cf9a'),
    desert: (w, h) => box(0, 0, w, h, '#f6d58f') + dot(w * .3, h * .2, w * .1, '#fff3c9') + shape(`M${w * .35} ${h * .7}l${w * .3} ${-h * .22} ${w * .3} ${h * .22}Z`, '#cf9a4c') + box(0, h * .7, w, h * .3, '#e3b566'),
};
export const view = (name, w, h) => VIEWS[name](w, h);

export function windowAt(x, y, w, h, scenery, { frame = '#f1e3c6', bars = true, curtain, sill = true } = {}) {
    return `<g transform="translate(${x - w / 2} ${y - h})">${box(-12, -12, w + 24, h + 24, frame, 4)}${view(scenery, w, h)}
        ${bars ? box(w / 2 - 4, 0, 8, h, frame) + box(0, h / 2 - 4, w, 8, frame) : ''}${sill ? box(-22, h + 8, w + 44, 14, frame, 3) : ''}
        ${curtain ? shape(`M-30-20h54q8 ${h * .6} -34 ${h + 34}h-20ZM${w + 30}-20h-54q-8 ${h * .6} 34 ${h + 34}h20Z`, curtain) + box(-40, -30, w + 80, 13, '#c98a1b', 5) : ''}</g>`;
}
export function porthole(x, y, r, scenery, frame = '#c98a1b') {
    const id = 'ph' + Math.round(x) + Math.round(y);
    return `<clipPath id="${id}"><circle cx="${r}" cy="${r}" r="${r}"/></clipPath>${dot(x, y, r + 16, frame)}${dot(x, y, r + 5, 'rgba(0,0,0,.3)')}<g transform="translate(${x - r} ${y - r})" clip-path="url(#${id})">${view(scenery, r * 2, r * 2)}${line(`M${r * .4} ${r * .9}L${r * .9} ${r * .4}`, 'rgba(255,255,255,.5)', 6)}</g>
        ${N(8, i => dot(x + (r + 11) * Math.cos(i * Math.PI / 4), y + (r + 11) * Math.sin(i * Math.PI / 4), 3.4, 'rgba(0,0,0,.35)'))}`;
}

// ---------- ajtok: x a bal szel; nyitaskor a lap becsukodik oldalra, mogotte latszik, ami kint van ----------
const DOORS = {
    wood: (w, h, c, d) => box(0, 0, w, h, c) + N(3, i => box(w * (i + 1) / 4, 0, 3, h, d)) + box(6, h * .16, w - 12, 16, d, 3) + box(6, h * .78, w - 12, 16, d, 3) + dot(w - 26, h * .53, 11, '#e8b64c') + dot(w - 26, h * .53, 4, '#3b2413'),
    panel: (w, h, c, d) => box(0, 0, w, h, c) + [[.08, .34], [.5, .42]].map(([t, p]) => [0, 1].map(i => box(w * (.1 + i * .44), h * t, w * .36, h * p, 'none', 3, `stroke="${d}" stroke-width="5"`)).join('')).join('') + dot(w - 18, h * .47, 10, '#e8b64c'),
    steel: (w, h, c, d) => box(0, 0, w, h, c, 6) + box(12, 12, w - 24, h - 24, 'none', 6, `stroke="${d}" stroke-width="5"`) + dot(w / 2, h * .46, 34, 'none', `stroke="${d}" stroke-width="10"`) + line(`M${w / 2 - 34} ${h * .46}h68M${w / 2} ${h * .46 - 34}v68`, d, 8) + dot(w / 2, h * .46, 10, '#e8b64c') + N(5, i => dot(20, 40 + i * (h - 80) / 4, 5, d) + dot(w - 20, 40 + i * (h - 80) / 4, 5, d)),
    barn: (w, h, c, d) => box(0, 0, w, h, c) + N(5, i => box(w * (i + 1) / 6, 0, 3, h, d)) + line(`M8 8h${w - 16}v${h - 16}H8ZM8 ${h / 2}h${w - 16}M10 ${h - 12}L${w - 10} ${h / 2}M10 ${h / 2}L${w - 10} 12`, '#f3ead9', 11) + box(w - 40, h * .5 - 26, 26, 20, '#5b6670', 4) + line(`M${w - 35} ${h * .5 - 26}v-9a8 8 0 0 1 16 0v9`, '#5b6670', 5),
    glass: (w, h, c, d) => box(0, 0, w, h, d) + box(12, 14, w - 24, h * .6, c, 3, 'opacity=".85"') + line(`M28 ${h * .45}L${w * .55} 40`, 'rgba(255,255,255,.55)', 9) + box(w - 30, h * .4, 9, 90, '#e8e8e8', 4),
    stone: (w, h, c, d) => shape(`M0 ${h}V40Q${w / 2}-34 ${w} 40V${h}Z`, c) + line(`M14 ${h * .3}h${w - 28}M14 ${h * .7}h${w - 28}`, d, 5) + dot(w / 2, h * .5, 32, 'none', `stroke="${d}" stroke-width="6"`) + shape(`M${w / 2 - 22} ${h * .5}q22-22 44 0-22 22-44 0Z`, d) + dot(w / 2, h * .5, 7, '#e8b64c'),
};
export function door(x, { w = 164, h = 404, kind = 'panel', color = '#8a4b2a', dark = '#6a3519', frame = '#3d2115', out = 'day', sign = '', extra = '' } = {}) {
    const y = 532 - h;
    return `${box(x - 16, y - 16, w + 32, h + 16, frame, 3)}<g class="door-out"><g transform="translate(${x} ${y})">${view(out, w, h)}</g></g>
        <g class="door-leaf" style="transform-origin:${x}px 0"><g transform="translate(${x} ${y})">${DOORS[kind](w, h, color, dark)}${extra}</g></g>${sign ? box(x + w / 2 - sign.length * 7 - 10, y - 52, sign.length * 14 + 20, 32, '#fff7e0', 4) + words(x + w / 2, y - 29, 19, '#8f2f2c', sign) : ''}`;
}

// ---------- butorok ----------
export const table = (x, y, w, h, c = '#8a5232', d = '#5e3420') => box(x - w / 2, y - h, w, 15, c, 3) + box(x - w / 2 + 14, y - h + 15, 15, h - 15, d) + box(x + w / 2 - 29, y - h + 15, 15, h - 15, d);
export const desk = (x, y, w, h, c = '#8a5232', d = '#5e3420') => box(x - w / 2, y - h, w, 15, c, 3) + box(x - w / 2 + 8, y - h + 15, w * .3, h - 15, d) + box(x + w / 2 - w * .3 - 8, y - h + 15, w * .3, h - 15, d)
    + [-1, 1].map(s => N(2, i => box(x + s * (w * .35 - 8 + 0) - w * .13, y - h + 24 + i * (h - 26) / 2, w * .26, (h - 46) / 2, c, 3) + dot(x + s * (w * .35 - 8), y - h + 24 + (i + .5) * (h - 26) / 2 - 3, 4.5, '#e8b64c'))).join('');
export const shelf = (x, y, w, h, rows, c = '#7a4629', d = '#2b150c') => box(x - w / 2, y - h, w, h, c, 3) + N(rows, i => box(x - w / 2 + 12, y - h + 12 + i * (h - 12) / rows, w - 24, (h - 12) / rows - 12, d));
const SPINES = ['#6b4a5e', '#8c6a42', '#4f7f7a', '#a04038', '#566fa0', '#8a7a48', '#3c7d5a'];
export const books = (x, y, w, h, seed = 0) => N(Math.floor(w / 15), i => { const t = h * (.74 + ((i * 7 + seed * 3) % 5) * .06); return box(x + i * 15, y - t, 13, t, SPINES[(i * 3 + seed) % 7], 1) + box(x + i * 15 + 2, y - t + 8, 9, 2.5, '#e9d9a8'); });
export const chest = (x, y, w, c = '#8a4b2a', metal = '#c98a1b', flag = '') => { const h = w * .62, l = x - w / 2; return box(l, y - h * .6, w, h * .6, c, 3) + box(l + w * .12, y - h * .6, 9, h * .6, metal) + box(l + w * .82, y - h * .6, 9, h * .6, metal)
    + (flag ? on(flag, shape(`M${l + 6} ${y - h * .6}l-8 ${-h * .5}h${w + 4}l-8 ${h * .5}Z`, '#2b150c') + line(`M${l - 2} ${y - h * 1.1}h${w + 4}`, metal, 7)) : '')
    + `<g${flag ? ` data-off="${flag}"` : ''}>${shape(`M${l} ${y - h * .6}q0 ${-h * .4} ${w * .2} ${-h * .4}h${w * .6}q${w * .2} 0 ${w * .2} ${h * .4}Z`, c)}${line(`M${l} ${y - h * .6}h${w}`, metal, 6)}${box(x - 13, y - h * .68, 26, 30, metal, 4)}${dot(x, y - h * .68 + 13, 4.5, '#2b150c')}</g>`; };
export const crate = (x, y, w, h = w * .8, c = '#b98a52', d = '#8a6234', label = '') => box(x - w / 2, y - h, w, h, c) + line(`M${x - w / 2 + 4} ${y - h + 4}h${w - 8}v${h - 8}H${x - w / 2 + 4}Z`, d, 7) + (label ? words(x, y - h / 2 + 7, 20, '#4b2a1a', label) : line(`M${x - w / 2 + 8} ${y - 8}L${x + w / 2 - 8} ${y - h + 8}`, d, 7));
export const barrel = (x, y, k = 1, c = '#9b6340') => at(x, y, k, shape('M-38 0q-16-50 0-104h76q16 54 0 104Z', c) + line('M-44-28h88M-44-76h88', '#5b6670', 8) + line('M-14-102q-8 50 0 100M14-102q8 50 0 100', 'rgba(0,0,0,.2)', 3));
export const cabinet = (x, y, w, h, c = '#7d8894', d = '#4b5660', n = 4) => box(x - w / 2, y - h, w, h, c, 4) + N(n, i => box(x - w / 2 + 9, y - h + 10 + i * (h - 10) / n, w - 18, (h - 10) / n - 9, 'none', 3, `stroke="${d}" stroke-width="4"`) + box(x - 15, y - h + 10 + (i + .45) * (h - 10) / n, 30, 7, d, 3));
export const wardrobe = (x, y, w, h, c = '#7a4629', d = '#4b2a1a', flag = '', inside = '') => box(x - w / 2 - 8, y - h - 12, w + 16, 16, d, 3) + box(x - w / 2, y - h, w, h, c)
    + (flag ? on(flag, box(x - w / 2 + 10, y - h + 12, w - 20, h - 24, '#1d0f08') + inside) : '')
    + `<g${flag ? ` data-off="${flag}"` : ''}>${box(x - w / 2 + 10, y - h + 12, w / 2 - 13, h - 24, 'none', 3, `stroke="${d}" stroke-width="5"`)}${box(x + 3, y - h + 12, w / 2 - 13, h - 24, 'none', 3, `stroke="${d}" stroke-width="5"`)}${dot(x - 10, y - h / 2, 5, '#e8b64c')}${dot(x + 10, y - h / 2, 5, '#e8b64c')}</g>`;
export const safe = (x, y, w, h, c = '#7d8894', flag = '') => box(x - w / 2, y - h, w, h, '#4b5660', 6) + box(x - w / 2 + 9, y - h + 9, w - 18, h - 18, c, 4) + dot(x - w * .14, y - h / 2, h * .2, '#4b5660') + dot(x - w * .14, y - h / 2, h * .13, '#c9d1d8') + line(`M${x - w * .14} ${y - h * .62}v${h * .24}`, '#4b5660', 4) + box(x + w * .16, y - h * .62, w * .2, h * .24, '#20303a', 3) + (flag ? on(flag, box(x - w / 2 + 9, y - h + 9, w - 18, h - 18, '#141d24', 4)) : '');
export const bed = (x, y, w, c = '#2c7a6b', wood = '#7a4629') => box(x - w / 2 - 8, y - 150, 16, 150, wood, 4) + box(x + w / 2 - 8, y - 100, 16, 100, wood, 4) + box(x - w / 2, y - 46, w, 28, wood) + box(x - w / 2 + 6, y - 78, w - 12, 34, '#f4f0e6', 8) + box(x - w / 2 + 14, y - 104, w * .24, 36, '#fff', 12) + shape(`M${x - w * .18} ${y - 82}h${w * .66}v50H${x - w * .18}q-14-24 0-50Z`, c);
export const chair = (x, y, k = 1, c = '#a9403a', d = '#5e3420') => at(x, y, k, box(-34, -150, 68, 84, c, 10) + box(-40, -74, 80, 18, c, 6) + box(-36, -56, 9, 56, d) + box(27, -56, 9, 56, d));
export const armchair = (x, y, k = 1, c = '#2c7a6b', d = '#1c5147') => at(x, y, k, box(-70, -160, 140, 130, c, 34) + box(-54, -78, 108, 42, d, 12, 'opacity=".5"') + box(-88, -96, 34, 82, c, 16) + box(54, -96, 34, 82, c, 16) + box(-80, -30, 160, 18, d) + box(-70, -12, 12, 12, '#3d2115') + box(58, -12, 12, 12, '#3d2115'));
export const fireplace = (x, y, k = 1, c = '#cfc6b4', lit = true) => at(x, y, k, box(-100, -210, 200, 210, c) + box(-116, -226, 232, 20, '#e3dccb', 3) + shape('M-66 0v-110q66-50 132 0V0Z', '#1a0f0a') + (lit ? `<g class="esc-fire">${shape('M-34-10c-16-34 14-44 12-78 26 14 22 34 34 34 6-8 4-16 2-24 26 20 32 48 16 68Z', '#e8622c')}${shape('M-14-10c-8-20 12-26 12-42 16 14 24 28 12 42Z', '#ffc44d')}</g>` : '') + line('M-44-8h88', '#5a311d', 12));
export const ladder = (x, y, h, w = 46, c = '#a5703f') => line(`M${x - w / 2} ${y}V${y - h}M${x + w / 2} ${y}V${y - h}` + N(Math.floor(h / 40), i => `M${x - w / 2} ${y - 26 - i * 40}h${w}`), c, 8);

// ---------- kisebb targyak ----------
export const picture = (x, y, w, h, body = '', c = '#c98a1b') => box(x - w / 2 - 9, y - h - 9, w + 18, h + 18, c, 3) + `<svg x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}">${body}</svg>`;
export const landscape = (name, w, h) => view(name, w, h);
export const board = (x, y, w, h, lines, { c = '#fff7e0', ink = '#3b2413', frame = '#8a5232', size = 18, title = '' } = {}) => box(x - w / 2 - 7, y - h - 7, w + 14, h + 14, frame, 4) + box(x - w / 2, y - h, w, h, c)
    + (title ? words(x, y - h + size + 6, size, ink, title) : '') + N(lines, i => line(`M${x - w / 2 + 14} ${y - h + (title ? size + 24 : 18) + i * 15}h${(w - 28) * (i % 3 === 2 ? .6 : .95)}`, ink, 3, 'opacity=".55"'));
export const paper = (x, y, k = 1, c = '#fff7e0') => at(x, y, k, shape('M-34-4l10-40 52 6-8 42Z', c) + line('M-18-34l36 4M-20-24l36 4M-23-14l24 3', '#9a8765', 2.5));
export const envelope = (x, y, k = 1, c = '#fff3d6') => at(x, y, k, box(-34, -44, 68, 44, c, 3) + line('M-32-42 0-18 32-42', '#b59a62', 3) + dot(0, -18, 8, '#a32a22'));
export const book = (x, y, k = 1, c = '#a9403a') => at(x, y, k, shape('M-36 0l8-20h64l-8 20Z', c) + shape('M-34-2h60l2-6h-60Z', '#fff7e0'));
export const clock = (x, y, r, h = 10, m = 10, c = '#e8b64c') => dot(x, y, r + 6, c) + dot(x, y, r, '#fff7e0') + N(12, i => `<path d="M${x} ${y - r + 3}v${i % 3 ? 4 : 8}" stroke="#3b2413" stroke-width="2.5" transform="rotate(${i * 30} ${x} ${y})"/>`) + `<path d="M${x} ${y}V${y - r * .5}" stroke="#3b2413" stroke-width="5" stroke-linecap="round" transform="rotate(${h * 30 + m / 2} ${x} ${y})"/><path d="M${x} ${y}V${y - r * .75}" stroke="#3b2413" stroke-width="3" stroke-linecap="round" transform="rotate(${m * 6} ${x} ${y})"/>`;
export const lamp = (x, y, k = 1, c = '#c0392b') => glow(x, y - 70 * k, 150 * k) + at(x, y, k, box(-26, -7, 52, 7, '#c98a1b', 3) + box(-3, -54, 6, 48, '#c98a1b') + shape('M-24-104h48l18 52h-84Z', '#ffe3a0') + line('M-42-52h84', c, 5));
export const hanging = (x, y, k = 1, c = '#3a5a5a') => `${line(`M${x} 0V${y - 40 * k}`, '#26313a', 4)}${glow(x, y + 20, 170 * k)}` + at(x, y, k, shape('M-46 0q4-42 46-42t46 42Z', c) + `<ellipse cx="0" cy="1" rx="30" ry="8" fill="#fff3c9"/>`);
export const lantern = (x, y, k = 1) => glow(x, y - 30 * k, 120 * k) + at(x, y, k, box(-22, -8, 44, 8, '#5b6670', 2) + box(-18, -54, 36, 46, '#ffe08a', 4) + shape('M-24-54h48l-14-16h-20Z', '#5b6670') + line('M-10-70a10 10 0 0 1 20 0', '#5b6670', 4) + shape('M0-46c10 12 8 24 0 30-8-6-10-18 0-30Z', '#e8622c'));
export const candle = (x, y, k = 1) => glow(x, y - 44 * k, 70 * k) + at(x, y, k, shape('M-14-6h28l-5 6h-18Z', '#c98a1b') + box(-6, -36, 12, 30, '#f7ead0', 2) + shape('M0-56c8 9 6 16 0 19-6-3-8-10 0-19Z', '#f0a04b'));
export const phone = (x, y, k = 1, c = '#a9403a') => at(x, y, k, shape('M-34 0l8-32h52l8 32Z', c) + dot(0, -15, 11, '#fff7e0') + dot(0, -15, 4, c) + shape('M-40-34q0-16 16-16h48q16 0 16 16v8h-18v-9h-44v9h-18Z', c));
export const radio = (x, y, k = 1, c = '#b5532e') => at(x, y, k, box(-52, -60, 104, 60, c, 8) + dot(-24, -32, 19, '#f1e3c6') + line('M-34-38h20M-36-32h24M-34-26h20', c, 2.5) + box(4, -48, 38, 13, '#ffe3a0', 2) + dot(13, -18, 7, '#e8b64c') + dot(33, -18, 7, '#e8b64c') + line('M36-60l16-40', '#c9d1d8', 3));
export const plant = (x, y, k = 1, c = '#c4683f') => at(x, y, k, shape('M0-40C-10-90-46-96-62-84-52-60-30-42 0-40ZM0-40C10-96 46-104 64-88 52-62 30-42 0-40Z', '#3c8d5a') + shape('M0-40C-24-100-8-136 4-146 22-124 20-80 0-40Z', '#4fa56e') + shape('M-32-42h64L24 0h-48Z', c) + box(-36, -46, 72, 12, c));
export const mirror = (x, y, rx, ry, c = '#e0a93a') => `<ellipse cx="${x}" cy="${y}" rx="${rx + 9}" ry="${ry + 9}" fill="${c}"/><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#bcd6d9"/>` + line(`M${x - rx * .5} ${y - ry * .1}L${x + rx * .1} ${y - ry * .7}M${x - rx * .4} ${y + ry * .25}L${x + rx * .5} ${y - ry * .6}`, 'rgba(255,255,255,.65)', 6);
export const suitcase = (x, y, k = 1, c = '#3a6ea5') => at(x, y, k, line('M-16-62v-12h32v12', '#26313a', 6) + box(-50, -62, 100, 62, c, 8) + box(-34, -62, 7, 62, 'rgba(0,0,0,.25)') + box(27, -62, 7, 62, 'rgba(0,0,0,.25)') + box(-12, -38, 24, 16, '#e8b64c', 2));
export const bottle = (x, y, k = 1, c = '#3c8d5a') => at(x, y, k, shape('M-7-66h14v18l9 12V0h-32v-36l9-12Z', c) + box(-16, -28, 32, 16, '#fff7e0') + box(-8, -72, 16, 8, '#8a5232', 2));
export const bucket = (x, y, k = 1, c = '#7d8894') => at(x, y, k, line('M-26-50q26-44 52 0', '#4b5660', 4) + shape('M-30-50h60L22 0h-44Z', c) + box(-32, -54, 64, 8, '#4b5660', 3));
export const screen = (x, y, w, h, body = '', c = '#26313a', glass = '#0d2c3a') => box(x - w / 2, y - h, w, h, c, 8) + `<svg x="${x - w / 2 + 9}" y="${y - h + 9}" width="${w - 18}" height="${h - 18}">${box(0, 0, w, h, glass)}${body}</svg>`;
export const consoleDesk = (x, y, w, c = '#55666f', d = '#37444c') => shape(`M${x - w / 2} ${y}V${y - 70}l22-46h${w - 44}l22 46V${y}Z`, d) + shape(`M${x - w / 2 + 8} ${y - 72}l18-38h${w - 52}l18 38Z`, c) + N(Math.floor((w - 60) / 28), i => dot(x - w / 2 + 44 + i * 28, y - 98, 6, ['#e0503c', '#f0c25a', '#4fc98a', '#5b9bc9'][i % 4]) + box(x - w / 2 + 34 + i * 28, y - 86, 18, 7, '#c9d1d8', 2));
export const statue = (x, y, k = 1, c = '#d8d2c4', d = '#a9a294') => at(x, y, k, box(-44, -70, 88, 70, d) + box(-52, -80, 104, 14, c, 2) + shape('M-44-80q2-50 34-54v-20h20v20q32 4 34 54Z', c) + `<ellipse cx="0" cy="-176" rx="25" ry="31" fill="${c}"/>` + shape('M-28-182q-2-36 28-36t28 36q-12-18-28-18t-28 18Z', d) + line('M-11-176h6M5-176h6M-7-160q7 4 14 0', '#7d7668', 3));

// ---------- allatok ----------
export const parrot = (x, y, k = 1, c = '#d4483c', w = '#3a6ea5') => at(x, y, k, shape('M-8 6l-16 54 14-2 14-50Z', w) + shape('M-26-20c0-46 14-66 34-66s28 16 24 40c-4 34-18 56-34 56s-24-10-24-30Z', c) + shape('M-26-24c-8 20 0 40 18 42 8-18 6-38-2-52Z', w) + shape('M30-66q18 4 10 22-10-2-14-10Z', '#f0c25a') + dot(17, -66, 8, '#fff') + dot(19, -66, 3.6, '#17303f') + line('M-6 12v8M8 12v8', '#c98a1b', 4));
export const owl = (x, y, k = 1, c = '#8a6a4a') => at(x, y, k, shape('M-34 0c-10-60 0-94 34-94s44 34 34 94Z', c) + shape('M-28-84l-4-22 20 12ZM28-84l4-22-20 12Z', c) + `<ellipse cx="0" cy="-28" rx="20" ry="26" fill="#e3cfa8"/>` + dot(-13, -66, 14, '#fff3d6') + dot(13, -66, 14, '#fff3d6') + dot(-13, -66, 6, '#26190f') + dot(13, -66, 6, '#26190f') + shape('M-5-58h10l-5 11Z', '#e8a33c') + line('M-12 2v5M12 2v5', '#e8a33c', 5));
export const dog = (x, y, k = 1, c = '#b9824e', d = '#7a4f2a') => at(x, y, k, line('M58-54q26-8 22-34', c, 13) + shape('M-46-70h88q22 0 22 26V0H46v-30H-14V0h-20Z', c) + shape('M-76-120q0-24 34-24 32 0 32 30 0 40-30 40-14 0-20-10-24 0-26-14 0-8 10-10Z', c) + shape('M-28-142q24 6 18 46-20-4-22-34Z', d) + dot(-46, -118, 4.5, '#26190f') + `<ellipse cx="-78" cy="-106" rx="8" ry="6" fill="#26190f"/>` + line('M-68-92q10 6 20 0', '#26190f', 3) + box(-34, -78, 30, 8, '#c0392b', 3));
export const cow = (x, y, k = 1) => at(x, y, k, line('M98-96q22 10 14 56', '#f4efe6', 8) + box(-54, -46, 18, 46, '#f4efe6') + box(66, -46, 18, 46, '#f4efe6') + box(-24, -40, 16, 40, '#ddd6c8') + box(40, -40, 16, 40, '#ddd6c8') + box(-70, -124, 172, 86, '#f4efe6', 34) + shape('M-20-124q34 0 30 26t-40 16-20-40ZM58-104q30-10 38 16t-26 20-26-26Z', '#4b3a30') + `<ellipse cx="34" cy="-36" rx="20" ry="11" fill="#e9a3a0"/>` + box(-120, -158, 64, 74, '#f4efe6', 24) + `<ellipse cx="-88" cy="-94" rx="32" ry="20" fill="#e9a3a0"/>` + dot(-98, -96, 4, '#7a3c3c') + dot(-78, -96, 4, '#7a3c3c') + dot(-103, -128, 5, '#26190f') + dot(-73, -128, 5, '#26190f') + shape('M-120-146l-26-8 6 20ZM-56-146l26-8-6 20Z', '#4b3a30') + line('M-112-158q-10-8-6-20M-64-158q10-8 6-20', '#d9c79a', 7));
export const hen = (x, y, k = 1, c = '#f4efe6') => at(x, y, k, line('M-8 0v-20M10 0v-20', '#e8a33c', 5) + shape('M-44-62q10 30 40 30 38 0 36-40l-2-30q-20-8-26 14-26 14-48 26Z', c) + dot(20, -92, 15, c) + shape('M10-104q2-12 8-6 4-12 9-4 8-6 7 8Z', '#c0392b') + shape('M34-94l15 5-15 6Z', '#e8a33c') + dot(24, -95, 3, '#26190f') + shape('M30-84q8 8 0 13-6-5 0-13Z', '#c0392b'));
export const sheep = (x, y, k = 1) => at(x, y, k, box(-34, -34, 11, 34, '#3b3029') + box(26, -34, 11, 34, '#3b3029') + [[-34, -62, 24], [-10, -76, 27], [20, -74, 26], [40, -56, 22], [0, -48, 28], [-26, -46, 20], [28, -44, 20]].map(([a, b, r]) => dot(a, b, r, '#fbf7ee')).join('') + `<ellipse cx="-58" cy="-70" rx="17" ry="23" fill="#3b3029"/>` + dot(-63, -76, 3.4, '#fff') + dot(-52, -76, 3.4, '#fff') + dot(-56, -92, 13, '#fbf7ee'));
export const robot = (x, y, k = 1, c = '#8fb3c9', flag = '') => at(x, y, k, line('M0-168v-20', '#4b5660', 4) + dot(0, -192, 7, '#e0503c') + box(-36, -168, 72, 54, c, 10) + (flag ? off(flag, dot(-15, -142, 9, '#55666f') + dot(15, -142, 9, '#55666f')) + on(flag, dot(-15, -142, 9, '#8dffdf') + dot(15, -142, 9, '#8dffdf')) : dot(-15, -142, 9, '#8dffdf') + dot(15, -142, 9, '#8dffdf')) + line('M-14-124h28', '#26313a', 4) + box(-44, -108, 88, 72, c, 8) + box(-26, -94, 52, 30, '#26313a', 4) + N(3, i => dot(-14 + i * 14, -50, 5, ['#e0503c', '#f0c25a', '#4fc98a'][i])) + line('M-46-96q-22 14-16 44M46-96q22 14 16 44', '#4b5660', 9) + box(-32, -36, 20, 30, '#4b5660') + box(12, -36, 20, 30, '#4b5660') + box(-38, -8, 30, 8, '#26313a', 3) + box(8, -8, 30, 8, '#26313a', 3));

// ---------- emberek: fej es vall (160-as doboz), kerek hatter nelkul is hasznalhato ----------
const HAIR = {
    short: c => shape('M46 66c-4-34 14-46 34-46s40 10 34 46c-4-14-8-22-16-26-16 6-32 6-42 2-6 6-8 14-10 24Z', c),
    long: c => shape('M44 118c-10-30-8-98 36-98s46 68 36 98l-14-4c8-30 6-52-2-68-14 6-32 6-42 0-8 16-8 40 0 68Z', c),
    bun: c => dot(80, 18, 14, c) + shape('M48 66c-4-30 14-42 32-42s36 12 32 42c-6-16-14-22-32-22s-26 6-32 22Z', c),
    curly: c => [[50, 48], [58, 32], [74, 24], [92, 26], [106, 38], [112, 54], [48, 62]].map(([a, b]) => dot(a, b, 14, c)).join(''),
    bald: c => shape('M46 84c-8-20-2-34 4-38 0 12-2 20 0 34ZM114 84c8-20 2-34-4-38 0 12 2 20 0 34Z', c),
};
const EXTRA = {
    beard: c => shape('M48 80c0 30 14 44 32 44s32-14 32-44c-8 12-18 8-32 8s-24 4-32-8Z', c), moustache: () => shape('M58 92c8-9 18-6 22-1 4-5 14-8 22 1-8 5-16 4-22 0-6 4-14 5-22 0Z', '#4b2f1e'),
    glasses: () => `<g fill="none" stroke="#3b2b20" stroke-width="3"><circle cx="64" cy="72" r="12"/><circle cx="96" cy="72" r="12"/><path d="M76 72h8"/></g>`,
    cap: c => shape('M44 48q4-34 36-34t36 34Z', c) + box(40, 46, 88, 9, c, 4), hat: c => shape('M52 44q0-34 28-34t28 34Z', c) + `<ellipse cx="80" cy="46" rx="54" ry="9" fill="${c}"/>`,
    pirate: () => shape('M30 50q10-40 50-40t50 40q-50-18-100 0Z', '#26190f') + dot(80, 30, 7, '#fff') + shape('M84 62h26v16q-13 8-26 0Z', '#26190f') + line('M50 54l60 10', '#26190f', 3), helmet: () => `<circle cx="80" cy="74" r="56" fill="rgba(180,220,240,.28)" stroke="#e6edf2" stroke-width="8"/>`,
    crown: () => shape('M50 42l-4-28 18 14 16-20 16 20 18-14-4 28Z', '#f0c25a'), tie: c => shape('M74 122h12l6 38H68Z', c), scarf: c => box(56, 112, 48, 16, c, 8),
    headset: () => line('M46 74c-4-44 72-44 68 0', '#26313a', 6) + box(38, 66, 13, 26, '#26313a', 5) + box(109, 66, 13, 26, '#26313a', 5) + line('M46 92q6 16 24 14', '#26313a', 4), nose: () => dot(80, 82, 9, '#e0503c'),
};
export function face({ skin = '#f0c4a0', hair = 'short', hairColor = '#5a3a22', clothes = '#2f6b63', extra = {}, mood = 1, bg = '' } = {}) {
    return `${bg ? dot(80, 80, 78, bg) : ''}${hair === 'long' ? HAIR.long(hairColor) : ''}${shape('M22 160c4-34 26-46 58-46s54 12 58 46Z', clothes)}${shape('M66 104h28v18q-14 12-28 0Z', skin, 'stroke="rgba(0,0,0,.08)"')}
        ${shape('M48 70c0-30 14-42 32-42s32 12 32 42c0 28-14 46-32 46S48 98 48 70Z', skin)}${hair === 'long' ? shape('M48 68c-2-28 14-44 32-44s34 16 32 44c-6-14-14-22-24-26-10 10-28 12-34 14Z', hairColor) : hair ? HAIR[hair](hairColor) : ''}${extra.beard ? EXTRA.beard(extra.beard === true ? hairColor : extra.beard) : ''}
        ${dot(65, 73, 3.8, '#2b1a10')}${dot(95, 73, 3.8, '#2b1a10')}${line('M57 61q8-5 15 0M88 61q7-5 15 0', hairColor, 3.4)}${line('M80 76q6 10-1 11', 'rgba(120,60,30,.45)', 3)}${line(mood > 0 ? 'M69 98q11 9 22 0' : mood < 0 ? 'M69 102q11-8 22 0' : 'M70 99h20', '#a3392f', 3.4)}
        ${Object.entries(extra).filter(([k, v]) => k !== 'beard' && v).map(([k, v]) => EXTRA[k](v === true ? '#c0392b' : v)).join('')}`;
}
// a bevezeto es a zarokepernyo portreja
export const portrait = (look, bg = '#f1d9ae') => `<svg viewBox="0 0 160 160" class="esc-gp" aria-hidden="true">${typeof look === 'string' ? dot(80, 80, 78, bg) + look : face({ ...look, bg })}</svg>`;
export const person = (x, y, k, look) => at(x, y, k, `<g transform="translate(-80 -160)">${face(look)}</g>`);
export const framed = (x, y, k, look, bg = '#2f5b5a', c = '#c98a1b') => at(x, y, k, box(-82, -172, 164, 172, c, 4) + box(-70, -160, 140, 148, bg) + `<svg x="-70" y="-160" width="140" height="148" viewBox="10 12 140 148">${face(look)}</svg>`);

// ---------- a taska targyai (48-as ikonok) ----------
const ICONS = {
    key: c => `<g fill="none" stroke="${c}" stroke-width="5"><circle cx="15" cy="24" r="8"/><path d="M23 24h19M36 24v8M42 24v6"/></g>`,
    card: c => box(5, 12, 38, 25, c, 4) + box(5, 18, 38, 6, 'rgba(0,0,0,.45)') + box(10, 29, 14, 3, '#fff'),
    paper: c => shape('M11 4h20l8 8v32H11Z', c) + line('M17 18h16M17 25h16M17 32h10', '#8a7a58', 2.5), book: c => box(9, 6, 30, 36, c, 3) + box(14, 6, 3, 36, 'rgba(0,0,0,.25)') + box(21, 14, 13, 4, '#fff3d6'),
    coin: c => dot(24, 24, 17, c) + dot(24, 24, 12, 'none', 'stroke="rgba(0,0,0,.3)" stroke-width="2.5"') + words(24, 31, 18, 'rgba(0,0,0,.55)', '1'), bottle: c => at(24, 44, .56, bottle(0, 0, 1, c)),
    tool: c => line('M12 38 30 20', c, 7) + `<path d="M28 6a11 11 0 1 0 14 14l-8 2-6-6Z" fill="#7d8894"/>`, knife: c => shape('M6 26 34 8q6 8-4 16L12 34Z', '#c9d1d8') + line('M12 32 6 42', c, 8),
    rope: c => `<g fill="none" stroke="${c}" stroke-width="5"><ellipse cx="24" cy="24" rx="17" ry="13"/><ellipse cx="24" cy="24" rx="9" ry="6"/><path d="M38 32l6 10"/></g>`, gem: c => shape('M10 18 17 8h14l7 10-14 24Z', c) + line('M10 18h28M17 8l7 34 7-34', 'rgba(255,255,255,.6)', 2),
    food: c => dot(24, 27, 15, c) + line('M24 13q2-8 9-8', '#3c8d5a', 4), carrot: c => shape('M14 14q14-6 18 6L10 42Z', c) + line('M30 14 38 5M32 18l11-5', '#3c8d5a', 4), bone: c => line('M14 34 34 14', c, 8) + dot(11, 32, 6, c) + dot(16, 38, 6, c) + dot(32, 11, 6, c) + dot(38, 16, 6, c),
    battery: c => box(6, 15, 32, 18, c, 3) + box(38, 20, 5, 8, '#7d8894') + line('M12 24h8M16 20v8', '#fff', 3), fuse: c => box(10, 17, 28, 14, 'rgba(180,220,230,.8)', 3) + box(4, 16, 9, 16, c, 2) + box(35, 16, 9, 16, c, 2) + line('M13 24q5-6 11 0t11 0', '#4b5660', 2),
    lens: c => dot(20, 20, 14, '#bfe6ee', `stroke="${c}" stroke-width="5"`) + line('M31 31 43 43', c, 7), disc: c => dot(24, 24, 19, c) + dot(24, 24, 7, '#fff7e0') + dot(24, 24, 2.5, '#26313a'), tape: c => box(5, 12, 38, 25, c, 3) + dot(16, 23, 5.5, '#fff') + dot(32, 23, 5.5, '#fff') + box(12, 32, 24, 5, 'rgba(0,0,0,.3)'),
    gear: c => N(8, i => `<rect x="20.5" y="2" width="7" height="10" fill="${c}" transform="rotate(${i * 45} 24 24)"/>`) + dot(24, 24, 15, c) + dot(24, 24, 6, '#fff7e0'), hat: c => shape('M12 30q0-22 12-22t12 22Z', c) + `<ellipse cx="24" cy="32" rx="21" ry="5" fill="${c}"/>`,
    glove: c => shape('M14 42V22l-7-6 4-5 7 6V7h6v11h2V6h6v12h2V10h5v20l-5 12Z', c), stamp: c => box(12, 32, 24, 8, c, 2) + box(20, 18, 8, 15, '#8a5232') + dot(24, 13, 8, '#8a5232'), badge: c => shape('M24 4l6 6 9-1 0 9 5 6-5 6 0 9-9-1-6 6-6-6-9 1 0-9-5-6 5-6 0-9 9 1Z', c) + dot(24, 24, 9, '#fff7e0'),
    bulb: c => dot(24, 19, 14, c) + box(17, 32, 14, 9, '#7d8894', 2) + line('M19 20l5 5 5-5', '#c98a1b', 2.5), feather: c => shape('M8 42Q8 12 40 5q2 28-24 30Z', c) + line('M6 44 32 14', '#5a3a22', 2.5), mask: c => shape('M6 14q18-8 36 0 2 24-18 28Q4 38 6 14Z', c) + shape('M12 22q5-5 9 0-4 5-9 0ZM27 22q5-5 9 0-4 5-9 0Z', '#26190f') + line('M17 32q7 6 14 0', '#26190f', 3),
    magnet: c => `<path d="M12 40V22a12 12 0 0 1 24 0v18" fill="none" stroke="${c}" stroke-width="9"/>` + box(7, 34, 10, 8, '#c9d1d8') + box(31, 34, 10, 8, '#c9d1d8'), cup: c => shape('M8 14h26v16q0 10-10 10h-6Q8 40 8 30Z', c) + line('M34 19q10 0 8 8-2 6-9 5', c, 4), fish: c => shape('M6 24c7-11 21-12 29-1l9-8v18l-9-8c-8 11-22 10-29-1Z', c) + dot(14, 22, 2.2, '#17303f'),
    toy: c => dot(14, 13, 6, c) + dot(34, 13, 6, c) + dot(24, 20, 13, c) + dot(24, 36, 10, c) + dot(19, 18, 2, '#26190f') + dot(29, 18, 2, '#26190f') + dot(24, 24, 3, '#fff3d6'), ticket: c => shape('M4 14h40v7a4 4 0 0 0 0 7v7H4v-7a4 4 0 0 0 0-7Z', c) + line('M32 16v18', 'rgba(0,0,0,.4)', 2, 'stroke-dasharray="3 4"') + box(10, 21, 14, 4, 'rgba(0,0,0,.4)'),
};
export const icon = (kind, c = '#c98a1b') => `<svg viewBox="0 0 48 48">${ICONS[kind](c)}</svg>`;
