// Haztomb: a tabla szabalyai es a formak osztasa. A tabla (b) 64 mezo: 0 = ures, 1-6 = szin, 7 = romos haz.
import { randomItem, shuffle } from '../util.js';

const EASY = ['X', 'XX', 'X/X', 'XXX', 'XXX', 'X/X/X', 'XX/XX', 'XX/XX', 'XX/X.', 'XX/.X', 'X./XX', '.X/XX'];
const MID = ['XXX/.X.', '.X./XXX', 'X./XX/X.', '.X/XX/.X', 'XX./.XX', '.XX/XX.', 'X../XXX', 'XXX/X..', 'XX/X./X.', '.X/.X/XX', 'XXXX', 'X/X/X/X', 'XXX/XXX', 'XX/XX/XX'];
const HARD = ['XXXXX', 'X/X/X/X/X', 'XXX/XXX/XXX', 'X../X../XXX', 'XXX/..X/..X', '.X./XXX/.X.'];

export const Cells = (s) => s.split('/').flatMap((r, y) => [...r].flatMap((c, x) => (c === 'X' ? [[y, x]] : [])));
export const Size = (s) => [s.split('/').length, s.split('/')[0].length];
export const Fits = (b, s, y, x) => Cells(s).every(([r, c]) => y + r >= 0 && y + r < 8 && x + c >= 0 && x + c < 8 && !b[(y + r) * 8 + x + c]);
export const Spots = (b, s) => { const o = []; for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) if (Fits(b, s, y, x)) o.push([y, x]); return o; };
export const Lay = (b, s, y, x, k) => { b = [...b]; Cells(s).forEach(([r, c]) => { b[(y + r) * 8 + x + c] = k; }); return b; };
export function FullLines(b) {
    const out = [];
    for (let i = 0; i < 8; i++) {
        const row = Array.from({ length: 8 }, (_, j) => i * 8 + j), col = Array.from({ length: 8 }, (_, j) => j * 8 + i);
        if (row.every(k => b[k])) out.push(row);
        if (col.every(k => b[k])) out.push(col);
    }
    return out;
}
export const Wipe = (b) => { const l = FullLines(b); b = [...b]; l.flat().forEach(k => { b[k] = 0; }); return b; };
export const Zone = (y, x) => { const o = []; for (let r = y - 1; r < y + 2; r++) for (let c = x - 1; c < x + 2; c++) if (r >= 0 && r < 8 && c >= 0 && c < 8) o.push(r * 8 + c); return o; };
// romos haz helye: veletlen ures mezo, ami nem tolt ki sort (-1, ha nincs ilyen)
export const RUIN = 7;
export const RuinSpot = (b) => { const free = b.map((v, k) => (v ? -1 : k)).filter(k => k >= 0 && !FullLines(b.map((v, j) => (j === k ? RUIN : v))).length); return free.length ? randomItem(free) : -1; };
// lerakhato-e mind a harom valamilyen sorrendben (nehany veletlen probaval)
function CanPlaceAll(b, shapes) {
    for (let t = 0; t < 12; t++) {
        let d = b, ok = true;
        for (const s of shuffle(shapes)) {
            const p = Spots(d, s);
            if (!p.length) { ok = false; break; }
            d = Wipe(Lay(d, s, ...randomItem(p), 1));
        }
        if (ok) return true;
    }
    return false;
}
// jo valasz utan a harom forma biztosan lerakhato; rossz utan az egyik nehez, de legalabb egy elfer
export function Deal(b, good) {
    const tight = b.filter(Boolean).length > 34;
    const Draw = () => (Math.random() < (tight ? .75 : .5) ? randomItem(EASY) : Math.random() < .85 ? randomItem(MID) : randomItem(HARD));
    let shapes = null;
    for (let t = 0; t < 60 && !shapes; t++) {
        const a = good ? [Draw(), Draw(), Draw()] : shuffle([randomItem(HARD), Draw(), Draw()]);
        if (good ? CanPlaceAll(b, a) : a.some(s => Spots(b, s).length)) shapes = a;
    }
    const colors = shuffle([1, 2, 3, 4, 5, 6]);
    return (shapes || [randomItem(EASY), 'XX', 'X']).map((s, i) => ({ s, k: colors[i] }));
}
