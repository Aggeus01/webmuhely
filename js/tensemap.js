// Mind a 12 igeido egyetlen idovonalon: a harom idopont oszlopaiban (akkor, most, majd) egymas alatt latszik a negy nezet,
// igy szemmel osszehasonlithato, mi a kulonbseg. Ablakban nyilik a Nyelvtan roviden oldalrol (views/gramsum.js), koppintasra odavisz.
import { esc } from './ui.js';
import { timeColor } from './timecolors.js';

const COLUMNS = ['past', 'pres', 'will'], PLACES = { past: ['mögöttem', 'akkor'], pres: ['nálam', 'most'], will: ['előttem', 'majd akkor'] };
const ROWS = [['simple', 'megtörténik'], ['cont', 'éppen folyik'], ['perf', 'addigra kész'], ['pc', 'egy ideje tart']];
// w: a rajz szelessege, step: egy sor magassaga, r: a jelek felmagassaga; telefonon keskenyebb, es az angol szoveg ket sorba torik
const WIDE = { w: 1000, x: [260, 540, 820], reach: 90, top: 74, step: 116, r: 13, font: 20, number: 17, wrap: false };
const NARROW = { w: 360, x: [62, 180, 298], reach: 42, top: 60, step: 122, r: 9, font: 14.5, number: 13, wrap: true };

const Tick = (x, y, k) => `<path d="M${x - 6 * k} ${y}l${5 * k} ${5 * k} ${8 * k}-${10 * k}" fill="none" stroke="#fff" stroke-width="${3 * k}"/>`;
function shape(row, t, x, y, { reach, r }) {
    const color = timeColor(t), Dot = (cx, size = r) => `<circle cx="${cx}" cy="${y}" r="${size}" fill="${color}"/>`;
    const Bar = (from, to) => `<rect x="${from}" y="${y - r * 0.8}" width="${to - from}" height="${r * 1.6}" rx="${r * 0.8}" fill="${color}"/>`;
    if (row === 'simple') return t === 'pres' ? [-1, -0.5, 0, 0.5, 1].map(k => Dot(x + reach * 0.8 * k, r * 0.7)).join('') : Dot(x);
    if (row === 'cont') return Bar(x - reach * 0.6, x + reach * 0.6);
    if (row === 'pc') return Bar(x - reach, x);
    const from = x - reach * 0.85, end = x - 3;
    return `${Dot(from)}${Tick(from, y, r / 14)}<path d="M${from + r + 5} ${y}H${end}M${end - 8} ${y - 7}L${end} ${y}L${end - 8} ${y + 7}" fill="none" stroke="${color}" stroke-width="3"/>`;
}
const Sentence = (cell) => cell.parts.filter(p => p.col !== 'R').map(p => p.x).join(' ');
// ket sor: az ige kulon, elotte a segito szavak
const Lines = (text, wrap) => { const words = text.split(' '), cut = Math.ceil(words.length / 2); return wrap && words.length > 3 ? [words.slice(0, cut).join(' '), words.slice(cut).join(' ')] : [text]; };

export function tenseMap(walk, current, size) {
    const { w, x, top, step, r, font, number, wrap } = size, bottom = top + step * ROWS.length;
    const RowY = (k) => top + step * k + (wrap ? 46 : 38), under = r + font * 2.85;    // under: a felirat alja, az idopont szaggatott vonala ott folytatodik
    const Column = (t, n) => `<rect x="${x[n] - (x[1] - x[0]) / 2 + 3}" y="0" width="${x[1] - x[0] - 6}" height="${bottom}" rx="10" fill="${timeColor(t)}" opacity=".06"/>
        <g text-anchor="middle" fill="${timeColor(t)}"><text x="${x[n]}" y="${font + 4}" font-size="${font}" font-weight="700">${PLACES[t][0]}</text><text x="${x[n]}" y="${font * 2 + 4}" font-size="${font * 0.85}">${PLACES[t][1]}</text></g>
        <path d="${ROWS.map((_, k) => `M${x[n]} ${k ? RowY(k - 1) + under : top}V${RowY(k) + r + 2}`).join('')}" stroke="${timeColor(t)}" stroke-width="2" stroke-dasharray="5 5"/>`;
    const Item = ([row], k) => COLUMNS.map((t, n) => {
        const key = `${row}-${t}`, at = walk.findIndex(entry => entry.key === key), y = RowY(k), lines = Lines(Sentence(walk[at].cell), wrap);
        const half = (x[1] - x[0]) / 2 - 6, name = `${at + 1}. ${walk[at].cell.name[0]}`;
        return `<g data-key="${key}" role="button" tabindex="0" aria-label="${esc(name)}: ${esc(Sentence(walk[at].cell))}"${key === current ? ' aria-current="true"' : ''}>
            <rect class="hit" x="${x[n] - half}" y="${y - r - 10}" width="${half * 2}" height="${step - (wrap ? 34 : 20)}" rx="8" stroke="${timeColor(t)}"/>
            ${shape(row, t, x[n], y, size)}<g text-anchor="middle" font-size="${font}">${lines.map((line, m) => `<text x="${x[n]}" y="${y + r + font * (1.35 + m * 1.2)}">${m ? '' : `<tspan fill="${timeColor(t)}" font-weight="700" font-size="${number}">${at + 1}.</tspan> `}<tspan lang="en">${esc(line)}</tspan></text>`).join('')}
            ${wrap ? '' : `<text x="${x[n]}" y="${y + r + font * 2.45}" font-size="16" fill="#59626a">${esc(walk[at].cell.name[0])}</text>`}</g></g>`;
    }).join('');
    const Label = ([, label], k) => (wrap ? `<text x="8" y="${top + step * k + 24}" font-size="14" font-weight="700">${label}</text>` : `<text x="4" y="${top + step * k + 44}" font-size="17" font-weight="700">${label}</text>`);
    const Axis = (_, k) => { const y = RowY(k); return `<path d="M${x[0] - (x[1] - x[0]) / 2 + 8} ${y}H${w - 16}" stroke="#c9ced4" stroke-width="2"/>`; };
    // a kozos idovonal: egyetlen nyil a harom idoponttal, ehhez viszonyul mind a negy sor
    const line = top - 4, left = x[0] - (x[1] - x[0]) / 2 + 4;
    const common = `<path d="M${left} ${line}H${w - 6}M${w - 16} ${line - 7}L${w - 5} ${line}L${w - 16} ${line + 7}" fill="none" stroke="#2a1318" stroke-width="3"/>${COLUMNS.map((t, n) => `<circle cx="${x[n]}" cy="${line}" r="7" fill="#fff" stroke="${timeColor(t)}" stroke-width="4"/>`).join('')}`;
    return `<svg viewBox="0 0 ${w} ${bottom + 4}" role="group" aria-label="Mind a 12 igeidő egy idővonalon">${COLUMNS.map(Column).join('')}${common}${ROWS.map(Axis).join('')}${ROWS.map(Label).join('')}${ROWS.map(Item).join('')}</svg>`;
}
// walk: a 12 cella a tanar sorrendjeben; pick: a valasztott igeido kulcsa
export function openTenseMap(walk, current, pick) {
    const box = document.createElement('dialog');
    box.className = 'gs-mapbox';
    box.setAttribute('aria-labelledby', 'map_title');
    box.innerHTML = `<header><h2 id="map_title">Mind a 12 igeidő egy idővonalon</h2><button type="button" class="btn-close" aria-label="Bezárás"></button></header>
        <p>Függőlegesen nézd: ugyanaz az időpont, négyféleképpen. Koppints arra, amelyik érdekel.</p>
        ${tenseMap(walk, current, matchMedia('(min-width: 768px)').matches ? WIDE : NARROW)}`;
    const Pick = (e) => { const item = e.target.closest('[data-key]'); if (item) { box.close(); pick(item.dataset.key); } else if (e.target === box || e.target.closest('.btn-close')) box.close(); };
    box.addEventListener('click', Pick);
    box.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.dataset.key) { e.preventDefault(); Pick(e); } });
    const Leave = () => box.close();       // vissza gombra a lap valt, az ablak ne maradjon ott
    window.addEventListener('hashchange', Leave, { once: true });
    box.addEventListener('close', () => { window.removeEventListener('hashchange', Leave); box.remove(); });
    document.body.append(box);
    box.showModal();
}
