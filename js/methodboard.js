// A Londinium modszer bemutatojanak tablarajzai. Minden fejezet egy fuggveny: felepiti a rajzot, es visszaad egy
// rajzolo fuggvenyt, ami a hang idejebol (t, masodperc) szamolja ki, mi hol tart. Ezert barhova lehet ugrani benne.
// A tabla sajat koordinatai: 440 x 290. T(sor, mondat) = mikor kezdodik a sor adott mondata, Z(sor, mondat) = mikor er veget.
const NS = 'http://www.w3.org/2000/svg';
export const BW = 440, BH = 290;
const SANS = '"Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif', HAND = '"Caveat", "Segoe Print", "Comic Sans MS", cursive';
// a feher tabla filctollszinei: a weboldal bordoja melle meleg es hideg szinek, mind jol olvashato feheren
const CHALK = '#3a141c', SOFT = '#85696f', RED = '#c4183a', GOLD = '#b25e00', MINT = '#1f7a46', PINK = '#a30f2d', SKY = '#2563a8', AMBER = '#f2b632';
// szinek a szerepekhez: ki, segedige, ige, tobbi
const ROLE = { who: ['#2f6fb7', '#fff'], aux: [RED, '#fff'], verb: ['#f2b632', '#23272b'], rest: ['#2f8f63', '#fff'], plain: ['#46525a', '#fff'], paper: ['#fff3cf', '#23272b'] };

let uid = 0;
const clamp = v => Math.max(0, Math.min(1, v));
const P = (t, at, d = 0.5) => clamp((t - at) / d);
const io = k => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
const out = k => 1 - Math.pow(1 - k, 3);
const pop = k => (k <= 0 ? 0 : k >= 1 ? 1 : 1 + 2.2 * Math.pow(k - 1, 3) + 1.2 * Math.pow(k - 1, 2));
const mix = (a, b, k) => a + (b - a) * k;

function El(parent, tag, attrs = {}, text) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (text !== undefined) e.textContent = text;
    parent.appendChild(e);
    return e;
}
const Set = (e, k, v) => { if (e['_' + k] !== v) { e['_' + k] = v; e.setAttribute(k, v); } };

let ctx = null;
function Measure(text, size, font = SANS, weight = 700) {
    ctx = ctx || document.createElement('canvas').getContext('2d');
    ctx.font = `${weight} ${size}px ${font}`;
    return ctx.measureText(text).width;
}

// magneses szokartya; x, y a kozepe
function Tile(g, text, role = 'plain', size = 23, { tail = '' } = {}) {
    const [bg, fg] = ROLE[role];
    const w = Measure(text + tail, size) + size * 1.05, h = size * 1.72;
    const n = El(g, 'g', { opacity: 0 });
    El(n, 'rect', { x: -w / 2 + 1.5, y: -h / 2 + 3, width: w, height: h, rx: 7, fill: '#3a0510', opacity: 0.2 });
    const face = El(n, 'rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 7, fill: bg });
    El(n, 'rect', { x: -w / 2 + 1, y: -h / 2 + 1, width: w - 2, height: h * 0.42, rx: 6, fill: '#fff', opacity: 0.1 });
    const tx = El(n, 'text', { x: 0, y: size * 0.35, 'text-anchor': 'middle', 'font-family': SANS, 'font-weight': 700, 'font-size': size, fill: fg });
    const main = El(tx, 'tspan', {}, text);
    const tl = tail ? El(tx, 'tspan', {}, tail) : null;
    return {
        w, h, face, tail: tl,
        set({ x = 0, y = 0, s = 1, o = 1, r = 0 }) {
            Set(n, 'opacity', o.toFixed(2));
            Set(n, 'transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(1)}) scale(${Math.max(0.001, s).toFixed(3)})`);
        },
        // mondat elejen nagybetu, maskor kicsi
        cap(on) { const s = (on ? text[0].toUpperCase() : text[0].toLowerCase()) + text.slice(1); if (main.textContent !== s) main.textContent = s; },
        tailColor(c) { if (tl) Set(tl, 'fill', c); },
    };
}
// egy sorba rakja a kartyakat kozepre igazitva: visszaadja a kozeppontokat
const Row = (tiles, cx = BW / 2, gap = 8) => { const sum = tiles.reduce((a, t) => a + t.w, 0) + gap * (tiles.length - 1); let x = cx - sum / 2; return tiles.map(t => { const c = x + t.w / 2; x += t.w + gap; return c; }); };

// kezzel irt szoveg, balrol jobbra irodik; x a horgonypont
function Write(g, text, x, y, size = 26, { color = CHALK, anchor = 'middle' } = {}) {
    const id = 'mb' + (++uid), n = El(g, 'g');
    const r = El(El(n, 'clipPath', { id }), 'rect', { y: y - size, height: size * 1.5, width: 0, x: 0 });
    const tx = El(n, 'text', { x, y, 'text-anchor': anchor, 'font-family': HAND, 'font-weight': 600, 'font-size': size, fill: color, 'clip-path': `url(#${id})` }, text);
    // a dolt kezirasos betuk kilognak a sajat szelessegukbol: ennyi raadas kell, hogy a vago ne nyirja le a szeluket
    const PL = Math.max(4, size * 0.12), PR = Math.max(6, size * 0.4);
    let len = 0, x0 = 0;
    const api = {
        x: x, y: y - size * 0.3,
        set(k, o = 1) {
            if (k > 0) { len = tx.getComputedTextLength() || Measure(text, size, HAND, 600); x0 = anchor === 'middle' ? x - len / 2 : x; }
            Set(r, 'x', (x0 - PL).toFixed(1)); Set(r, 'width', (k <= 0 ? 0 : (len + PL + PR) * k).toFixed(1)); Set(n, 'opacity', o.toFixed(2));
            api.tip = [x0 + len * k, y - size * 0.25];
        },
        tip: [x, y],
    };
    return api;
}
// kezi rajz: vonalak, amelyek megrajzolodnak
function Draw(g, d, { color = CHALK, w = 2.6 } = {}) {
    const p = El(g, 'path', { d, pathLength: 1, 'stroke-dasharray': '1 1.2', 'stroke-dashoffset': 1.05, fill: 'none', stroke: color, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    return { set(k, o = 1) { Set(p, 'stroke-dashoffset', (1.05 * (1 - k)).toFixed(3)); Set(p, 'opacity', o.toFixed(2)); } };
}
const Move = (g, x, y, s = 1, r = 0, sx = 1) => Set(g, 'transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(1)}) scale(${(s * sx).toFixed(3)} ${s.toFixed(3)})`);

const DOG = 'M12 32 Q14 25 26 25 L50 25 Q55 23 56 14 Q58 6 68 7 L74 11 L86 14 Q90 18 85 22 L74 23 Q70 25 69 32 Q68 42 62 43 L62 60 L56 60 M54 44 L52 60 L47 60 M24 43 L22 60 L16 60 M32 43 L32 60 L27 60 M13 31 Q9 42 24 43 Q42 46 62 43 M13 30 Q3 26 6 13 M59 9 Q50 10 53 24 Q58 25 61 17';
const POST = 'M30 20 A9 9 0 1 1 48 20 A9 9 0 1 1 30 20 M27 15 L51 15 M30 14 Q30 5 39 5 Q48 5 48 14 M39 30 L39 32 M29 33 Q39 28 49 33 L50 62 L28 62 Z M29 35 L18 48 L24 55 M49 35 L60 46 L56 54 M33 62 L32 88 L26 88 M45 62 L46 88 L52 88 M46 32 L29 52 M20 50 L36 50 L36 64 L20 64 Z M20 50 L28 57 L36 50';

// ---------- Kezdokep: inditas elott ez all a tablan, a kozepen marad hely az Inditas gombnak ----------
export const COVER_BTN = [220, 166];
export function Cover(g, opt) {
    Write(g, `A ${opt.name} módszer`, 220, 48, 45, { color: '#610313' }).set(1);
    Draw(g, 'M84 60 Q220 53 356 61', { color: PINK, w: 2.4 }).set(1);
    const row = [Tile(g, 'I', 'who', 25), Tile(g, 'was', 'aux', 25), Tile(g, 'a teacher', 'rest', 25)], x = Row(row, 220, 26), SP = [82, 220, 358];
    row.forEach((tl, i) => tl.set({ x: x[i], y: 98 }));
    [0, 1].forEach(i => El(g, 'text', { x: x[i] + row[i].w / 2 + 13, y: 106, 'text-anchor': 'middle', 'font-family': SANS, 'font-size': 22, 'font-weight': 700, fill: SOFT }, '+'));
    Draw(g, 'M24 236 L414 236 M404 229 L416 236 L404 243' + SP.map(p => ` M${p} 229 L${p} 243`).join(''), { color: SOFT, w: 2.2 }).set(1);
    ['mögöttem', 'nálam', 'előttem'].forEach((s, i) => Write(g, s, SP[i], 270, 28, { color: i ? SOFT : RED }).set(1));
    El(g, 'circle', { cx: SP[0], cy: 236, r: 7, fill: RED });
}

// ---------- 1. Miert nehez? ----------
function Hard(g, T) {
    const NAMES = ['Present Perfect', 'do / does', 'was / were', 'have been', 'the / a', '-ing', 'used to', 'Past Simple', 'would', 'if', 'will', 'some / any'];
    const ROLES = ['aux', 'who', 'aux', 'verb', 'rest', 'verb', 'who', 'aux', 'rest', 'who', 'verb', 'rest'];
    const MESS = [[118, 74, -9], [318, 58, 7], [216, 118, -4], [86, 150, 11], [366, 128, -13], [276, 176, 9], [150, 202, -7], [340, 212, 6], [62, 226, -12], [226, 60, 14], [392, 182, 16], [232, 240, -5]];
    const tiles = NAMES.map((n, i) => Tile(g, n, ROLES[i], 19));
    const q = Write(g, '?!', 220, 168, 120, { color: RED });
    const title = Write(g, 'egy rendszer', 220, 44, 38, { color: GOLD });
    const lines = [Draw(g, 'M30 62 L410 62', { color: SOFT, w: 1.6 })];
    const t0 = T('a1', 1), tSnap = T('a3', 0) + 0.3, tQ = T('a2', 2);
    const cols = [82, 228, 362];
    return {
        update(t) {
            tiles.forEach((tl, i) => {
                const k = pop(P(t, t0 + i * 0.24, 0.45)), s = io(P(t, tSnap + i * 0.07, 0.9));
                const j = (1 - s) * k, wob = Math.sin(t * 1.7 + i * 2) * 2.4 * j, [mx, my, mr] = MESS[i];
                tl.set({ x: mix(mx + Math.cos(t * 1.1 + i) * 3 * j, cols[i % 3], s), y: mix(my + wob - 30 * (1 - k), 100 + Math.floor(i / 3) * 50, s), r: mix(mr + wob, 0, s), s: mix(0.6 + 0.4 * k, 1, s), o: k * mix(1, 0.42, P(t, tQ, 0.5) * (1 - s)) });
            });
            q.set(io(P(t, tQ + 0.2, 0.6)), 1 - P(t, tSnap, 0.4));
            title.set(io(P(t, tSnap + 1.1, 1))); lines[0].set(io(P(t, tSnap + 1.9, 0.6)));
        },
        acts: [[t0, T('a2', 1), 330, 150, 'stick'], [tSnap + 1, tSnap + 2.2, 320, 46, 'stick'], [T('a3', 2), T('a3', 2) + 1.6, 360, 150, 'stick']],
    };
}

// ---------- 2. A helyek ----------
function Places(g, T, Z) {
    const hu = El(g, 'g'), en = El(g, 'g'), pic = El(g, 'g');
    const h = [Tile(hu, 'A kutya', 'who', 22), Tile(hu, 'megharapta', 'verb', 22), Tile(hu, 'a postás', 'rest', 22, { tail: 't' })];
    const e = [Tile(en, 'The dog', 'who', 22), Tile(en, 'bit', 'verb', 22), Tile(en, 'the postman', 'rest', 22)];
    const hx = Row(h), hx2 = Row([h[2], h[1], h[0]]), ex = Row(e), ex2 = Row([e[2], e[1], e[0]]);
    const HY = 40, EY = 214, SX = [76, 205, 351], SW = [62, 57, 79];
    const dog = El(pic, 'g'), man = El(pic, 'g'), dd = Draw(dog, DOG), md = Draw(man, POST);
    const hit = El(pic, 'g'), star = Draw(hit, 'M0 -13 L4 -4 L13 -6 L6 2 L11 11 L1 7 L-6 13 L-6 4 L-14 1 L-6 -4 Z', { color: RED, w: 3 });
    const same = Write(g, 'ugyanaz történt', 356, 126, 25, { color: GOLD });
    const hop = Write(g, 'hoppá!', 372, 120, 34, { color: PINK });
    const tagN = Write(g, '↑ rag', 398, 84, 27, { color: PINK });
    const slots = [['ki?', 0], ['mit csinál?', 1], ['kit? mit?', 2]].map(([s, i]) => ({ i, w: Write(g, s, SX[i], 270, 30, { color: [SKY, GOLD, MINT][i] }), b: Draw(g, `M${SX[i] - SW[i]} 190 L${SX[i] + SW[i]} 190 L${SX[i] + SW[i]} 238 L${SX[i] - SW[i]} 238 Z`, { color: [SKY, GOLD, MINT][i], w: 2 }) }));
    const t1 = T('b1', 1), sw = T('b2', 0) + 0.3, t3 = T('b3', 2), sw2 = T('b4', 0) + 0.7, t5 = T('b5', 0), eng2 = T('b4', 1), end5 = Z('b5', 0);
    const bite1 = t1 + 1.4, bite2 = eng2 + 0.6;
    return {
        update(t) {
            const s = io(P(t, sw, 1)), arc = Math.sin(s * Math.PI) * 26, dimH = 1 - 0.65 * P(t, T('b3', 1), 0.6);
            const gone = P(t, t5, 0.5);
            h.forEach((tl, i) => { const k = pop(P(t, t1 - 0.5 + i * 0.3, 0.45)); tl.set({ x: mix(hx[i], [hx2[2], hx2[1], hx2[0]][i], s), y: HY + (i === 0 ? -arc : i === 2 ? arc : 0), s: 0.7 + 0.3 * k, o: k * dimH * (1 - gone) }); });
            const glow = P(t, T('b1', 0), 0.1) && (P(t, t1 + 1.6, 0.3) || 0);
            h[2].tailColor(glow > 0.5 ? (Math.sin(t * 6) > -0.2 || t > T('b3', 0) ? '#ffe08a' : '#fff') : '#fff');
            tagN.set(io(P(t, t1 + 1.7, 0.5)), 1 - P(t, sw - 0.2, 0.3));
            h[0].cap(s < 0.5); h[2].cap(s >= 0.5);
            const s2 = io(P(t, sw2, 1)), arc2 = Math.sin(s2 * Math.PI) * 26, slot = io(P(t, t5 + 0.1, 0.8));
            e.forEach((tl, i) => {
                const k = pop(P(t, t3 - 0.4 + i * 0.3, 0.45)), x1 = mix(ex[i], [ex2[2], ex2[1], ex2[0]][i], s2), back = SX[i];
                tl.set({ x: mix(x1, back, slot), y: EY + (i === 0 ? -arc2 : i === 2 ? arc2 : 0) - Math.sin(slot * Math.PI) * (i === 0 ? 24 : i === 2 ? -24 : 0), s: (0.7 + 0.3 * k) * mix(1, 0.86, slot), o: k });
            });
            e[0].cap(s2 < 0.5 || slot > 0.5); e[2].cap(s2 >= 0.5 && slot <= 0.5);
            // rajz: elobb a kutya harap, a csere utan a postas
            const dk = io(P(t, t1 - 0.3, 1.2)), rev = io(P(t, eng2 - 0.2, 0.6));
            const l1 = Math.sin(P(t, bite1, 0.7) * Math.PI) * 16, l2 = Math.sin(P(t, bite2, 0.7) * Math.PI) * 18;
            const l3 = Math.sin(P(t, T('b2', 1) + 0.9, 0.7) * Math.PI) * 16, l4 = Math.sin(P(t, t3 + 0.6, 0.7) * Math.PI) * 16;
            dd.set(dk, 1 - gone * 0); md.set(io(P(t, t1 + 0.3, 1.2)));
            Move(dog, 128 + l1 + l3 + l4 + Math.sin(l2) * 3, 98 - (l1 + l3 + l4) * 0.4, 0.95, -(l1 + l3 + l4) * 0.5);
            Move(man, 214 - l2 * 1.5, 72 + l2 * 0.5, 0.95, -l2 * 1.6 - (l1 + l3 + l4) * -0.35);
            const st = Math.max(Math.sin(P(t, bite1 + 0.25, 1.1) * Math.PI), Math.sin(P(t, T('b2', 1) + 1.15, 1.1) * Math.PI), Math.sin(P(t, t3 + 0.85, 1.1) * Math.PI), Math.sin(P(t, bite2 + 0.25, 1.3) * Math.PI));
            star.set(1, clamp(st * 1.6)); Move(hit, rev > 0.5 ? 170 : 226, rev > 0.5 ? 96 : 118, 0.6 + st * 0.6, 12);
            same.set(io(P(t, T('b2', 2) + 0.1, 0.8)), 1 - P(t, T('b3', 0), 0.4));
            hop.set(io(P(t, T('b4', 2), 0.45)), 1 - gone);
            slots.forEach(({ i, w, b }) => { const a = t5 + 1.7 + i * (Math.max(1.6, end5 - t5 - 2) / 3.1); b.set(io(P(t, a, 0.6))); w.set(io(P(t, a + 0.1, 0.6))); });
        },
        acts: [[t1, t1 + 1.4, hx[1], HY + 20, 'stick'], [T('b2', 2) + 1, T('b2', 2) + 3, hx2[0] + h[2].w / 2 - 12, HY + 18, 'stick'], [t3 - 0.6, Z('b3', 2), ex[1], EY - 16, 'stick'], [sw2 + 0.9, Z('b4', 1), ex2[1], EY - 16, 'stick'], [t5 + 1.6, end5, 351, 240, 'stick']],
    };
}

// ---------- 3. Az egyenlet ----------
function Equation(g, T, Z) {
    const SP = [82, 220, 358], AY = 206, Y = 66;
    const axis = Draw(g, 'M24 246 L414 246 M404 239 L416 246 L404 253', { color: SOFT, w: 2.2 });
    const marks = SP.map((x, i) => ({ d: Draw(g, `M${x} 239 L${x} 253`, { color: SOFT, w: 2.2 }), w: Write(g, ['mögöttem', 'nálam', 'előttem'][i], x, 278, 27, { color: SOFT }) }));
    const now = El(g, 'circle', { r: 7, cy: 246, fill: RED, opacity: 0 });
    const I = Tile(g, 'I', 'who', 28), A = Tile(g, 'a teacher', 'rest', 28);
    const op = ['was', 'am', 'will be'].map(w => Tile(g, w, 'aux', 28));
    const plus = [0, 1].map(() => El(g, 'text', { 'text-anchor': 'middle', 'font-family': SANS, 'font-size': 24, 'font-weight': 700, fill: SOFT, opacity: 0 }, '+'));
    const hu = ['Tanár vagyok.', 'Tanár voltam.', 'Tanár leszek.'].map(s => Write(g, s, 220, 130, 34, { color: CHALK }));
    const c1 = T('c1', 1), sA = T('c2', 0) + 0.7, sB = T('c3', 0) + 0.1, c4 = T('c4', 0);
    const pos = op.map(o => Row([I, o, A], 220, 26));
    // az elozo fejezet helyei osszeadaskent, ebbol lesz a mondat
    const spots = El(g, 'g'), sp = [Tile(spots, 'ki?', 'who', 23), Tile(spots, 'mit csinál?', 'verb', 23), Tile(spots, 'kit? mit?', 'rest', 23)], sx = Row(sp, 220, 24);
    [0, 1].forEach(i => El(spots, 'text', { x: sx[i] + sp[i].w / 2 + 12, y: Y + 8, 'text-anchor': 'middle', 'font-family': SANS, 'font-size': 24, 'font-weight': 700, fill: SOFT }, '+'));
    const rack = c1 + 1.6, fin = T('c4', 1);
    return {
        update(t) {
            Set(spots, 'opacity', (P(t, T('c1', 0) - 0.2, 0.4) * (1 - P(t, c1 - 0.5, 0.35))).toFixed(2)); sp.forEach((tl, i) => tl.set({ x: sx[i], y: Y }));
            const a = io(P(t, sA, 0.9)), b = io(P(t, sB, 0.9));
            // melyik ido van most a mondatban: 1 = am, 0 = was, 2 = will be; a vegen meg egyszer korbemegy
            const loop = [[fin - 0.1, 1], [fin + 1.1, 0], [fin + 2.3, 2]];
            const in_ = (i) => {
                let v = i === 1 ? 1 - a : i === 0 ? a * (1 - b) : b;
                loop.forEach(([at, w]) => { v = mix(v, w === i ? 1 : 0, io(P(t, at, 0.7))); });
                return v;
            };
            const w = op.map((_, i) => in_(i)), sum = w[0] + w[1] + w[2] || 1;
            const xs = [0, 1, 2].map(j => w.reduce((s, wi, i) => s + wi * pos[i][j], 0) / sum);
            const kI = pop(P(t, c1 - 0.3, 0.4)), kA = pop(P(t, c1 + 0.3, 0.4)), kO = pop(P(t, c1, 0.4));
            const keep = P(t, c4, 0.3) * (1 - P(t, Z('c4', 0) + 0.2, 0.4)), pul = 1 + 0.07 * Math.sin(t * 7) * keep;
            I.set({ x: xs[0], y: Y, s: (0.7 + 0.3 * kI) * pul, o: kI }); A.set({ x: xs[2], y: Y, s: (0.7 + 0.3 * kA) * pul, o: kA });
            op.forEach((o, i) => {
                const k = i === 1 ? kO : pop(P(t, sA - 1.2 + (i ? 0.25 : 0), 0.4));
                const lift = Math.sin(w[i] * Math.PI) * 24 * (i === 2 ? 1 : -1);
                o.set({ x: mix(SP[i], xs[1], w[i]) + lift, y: mix(AY, Y, w[i]), s: (0.6 + 0.4 * k) * mix(0.8, 1, w[i]), o: k * mix(0.75, 1, w[i]) });
            });
            const pk = P(t, c1 + 0.8, 0.4);
            plus.forEach((p, i) => { const l = i ? op : [I, I, I], ow = w.reduce((s, wi, k) => s + wi * op[k].w, 0) / sum; Set(p, 'x', (i ? xs[1] + ow / 2 + 13 : xs[1] - ow / 2 - 13).toFixed(1)); Set(p, 'y', Y + 8); Set(p, 'opacity', (pk * 0.9 * (l ? 1 : 0)).toFixed(2)); });
            hu[0].set(io(P(t, T('c1', 2), 0.6)), 1 - P(t, sA, 0.3)); hu[1].set(io(P(t, T('c2', 2), 0.6)), 1 - P(t, sB, 0.3)); hu[2].set(io(P(t, T('c3', 2), 0.6)), 1 - P(t, c4, 0.4));
            axis.set(io(P(t, rack - 0.6, 0.9)));
            marks.forEach((m, i) => { const at = [T('c2', 3), rack, T('c3', 3)][i]; m.d.set(P(t, rack + 0.2, 0.3)); m.w.set(io(P(t, i === 1 ? rack : at - 0.1, 0.6))); });
            Set(now, 'cx', (w.reduce((s, wi, i) => s + wi * SP[i], 0) / sum).toFixed(1)); Set(now, 'opacity', P(t, rack + 0.3, 0.4).toFixed(2));
            Set(now, 'r', (6.5 + Math.sin(t * 5)).toFixed(1));
        },
        acts: [[c1 - 0.2, Z('c1', 1), pos[1][1], Y + 24, 'stick'], [sA - 0.4, sA + 0.8, 82, AY, 'stick'], [T('c2', 3), Z('c2', 3), 82, 244, 'stick'], [sB - 0.2, sB + 0.8, 358, AY, 'stick'], [T('c3', 3), Z('c3', 3), 358, 244, 'stick'], [fin, Z('c4', 1), 220, Y + 26, 'stick']],
    };
}

// ---------- 4. Kerdes es tagadas ----------
function Ask(g, T, Z) {
    const S = 27, YQ = 66, YN = 194, LAB = 34;
    const You = Tile(g, 'You', 'who', S), are = Tile(g, 'are', 'aux', S), A1 = Tile(g, 'a teacher', 'rest', S), I = Tile(g, 'I', 'who', S), am = Tile(g, 'am', 'aux', S), not = Tile(g, 'not', 'paper', S), A2 = Tile(g, 'a teacher', 'rest', S);
    const from = Row([You, are, A1], 220, 12), to = Row([are, You, A1], 220, 12), n0 = Row([I, am, A2], 220, 12), n1 = Row([I, am, not, A2], 220, 12);
    const labQ = Write(g, 'kérdés', LAB + 22, 26, 27, { color: GOLD }), labN = Write(g, 'tagadás', LAB + 26, 154, 27, { color: PINK });
    const mark = Write(g, '?', to[2] + A1.w / 2 + 8, YQ + 17, 54, { color: GOLD, anchor: 'start' });
    const huQ = [Write(g, 'Tanár vagy.', 220, 116, 31), Write(g, 'Tanár vagy?', 220, 116, 31)], huN = [Write(g, 'Tanár vagyok.', 220, 244, 31), Write(g, 'Nem vagyok tanár.', 220, 244, 31)];
    const q = T('q1', 0), sw = T('q1', 1) + 0.7, n = T('q2', 0), ins = T('q2', 1) + 1.1, end = T('q3', 0);
    return {
        update(t) {
            const k = (at, i) => pop(P(t, at + i * 0.18, 0.4)), m = io(P(t, sw, 0.9)), arc = Math.sin(m * Math.PI) * 24, v = io(P(t, ins, 0.7));
            const hop = i => Math.sin(P(t, end + 0.5 + i * 0.16, 0.6) * Math.PI) * -7, put = (tl, x, y, a) => tl.set({ x, y, s: 0.7 + 0.3 * a, o: a });
            labQ.set(io(P(t, q, 0.5))); labN.set(io(P(t, n, 0.5)));
            put(You, mix(from[0], to[1], m), YQ - arc + hop(1), k(q - 0.3, 0)); put(are, mix(from[1], to[0], m), YQ + arc + hop(0), k(q - 0.3, 1)); put(A1, to[2], YQ + hop(2), k(q - 0.3, 2));
            You.cap(m < 0.5); are.cap(m > 0.5); mark.set(io(P(t, sw + 0.8, 0.4)));
            huQ[0].set(io(P(t, q + 0.4, 0.5)), 1 - P(t, sw, 0.3)); huQ[1].set(io(P(t, T('q1', 2) + 0.3, 0.6)));
            put(I, mix(n0[0], n1[0], v), YN + hop(3), k(n - 0.3, 0)); put(am, mix(n0[1], n1[1], v), YN + hop(4), k(n - 0.3, 1)); put(A2, mix(n0[2], n1[3], v), YN + hop(6), k(n - 0.3, 2));
            not.set({ x: n1[2], y: YN - 42 * (1 - v) + hop(5), s: 0.6 + 0.4 * v, o: v });
            huN[0].set(io(P(t, n + 0.4, 0.5)), 1 - P(t, ins, 0.3)); huN[1].set(io(P(t, T('q2', 2) + 0.3, 0.7)));
        },
        acts: [[sw - 0.4, Z('q1', 2), to[1], YQ + 26, 'stick'], [ins - 0.3, Z('q2', 2), n1[2], YN + 26, 'stick']],
    };
}

// ---------- 5. A segedigek ----------
function Helpers(g, T, Z) {
    const Y = 56, S = 27;
    const I = Tile(g, 'I', 'who', S), am = Tile(g, 'am', 'aux', S), have = Tile(g, 'have', 'aux', S), ing = Tile(g, 'cooking', 'verb', S), ed = Tile(g, 'cook', 'verb', S, { tail: 'ed' });
    const L = { a: Row([I, am, ing], 220, 10), b: Row([I, have, ed], 220, 10) };
    const hu = ['Főzök, éppen a közepén.', 'Megfőztem.'].map(s => Write(g, s, 220, 118, 33));
    const l1 = Write(g, 'nálam van', L.b[1] - 6, 22, 24, { color: PINK }), l2 = Write(g, 'kész', L.b[2] + 4, 22, 24, { color: GOLD });
    // az -ed vegzodes kiemelese a cooked kartya alatt
    const edW = Measure('ed', S), edX = L.b[2] + (ed.w - S * 1.05) / 2 - edW / 2, edLine = Draw(g, `M${edX - edW / 2} ${Y + 31} L${edX + edW / 2} ${Y + 31}`, { color: RED, w: 3.6 });
    const edTx = Write(g, '-ed végződés', edX, Y + 62, 33, { color: RED }), irr = Write(g, 'rendhagyó igék: később, együtt', 284, Y + 90, 24, { color: SOFT });
    // bevezeto: eddig a „mikor?” volt a kerdes
    const when = Write(g, 'mikor?', 220, 52, 38, { color: '#610313' }), three = ['mögöttem', 'nálam', 'előttem'].map((s, i) => Write(g, s, [92, 220, 348][i], 104, 32, { color: SOFT }));
    // fazek es a „hol tart” csik
    const pot = El(g, 'g', { transform: 'translate(52 154)' });
    const pd = Draw(pot, 'M10 34 L14 74 Q15 82 24 82 L76 82 Q85 82 86 74 L90 34 Z M10 44 Q-4 42 -2 54 Q0 60 12 56 M90 44 Q104 42 102 54 Q100 60 88 56', { w: 2.8 });
    const lid = El(pot, 'g'), ld = Draw(lid, 'M8 32 Q50 14 92 32 M44 21 Q44 12 50 12 Q56 12 56 21', { w: 2.8 });
    const steam = [30, 50, 70].map(x => El(pot, 'path', { d: `M${x} 8 q-6 -8 0 -15 q6 -7 0 -14`, fill: 'none', stroke: SOFT, 'stroke-width': 2.2, 'stroke-linecap': 'round', opacity: 0 }));
    const fire = El(pot, 'path', { d: 'M26 98 q4 -8 8 0 M42 98 q4 -9 8 0 M58 98 q4 -8 8 0', fill: 'none', stroke: '#e8702a', 'stroke-width': 3, 'stroke-linecap': 'round', opacity: 0 });
    const bar = Draw(g, 'M196 196 L396 196 Q406 196 406 206 L406 214 Q406 224 396 224 L196 224 Q186 224 186 214 L186 206 Q186 196 196 196 Z', { w: 2.4 });
    const fill = El(g, 'rect', { x: 191, y: 201, height: 18, rx: 6, width: 0, fill: AMBER });
    const tart = Write(g, 'hol tart?', 296, 186, 27, { color: SOFT }), half = Write(g, 'félig', 296, 252, 28, { color: GOLD }), done = Write(g, 'kész, és nálam van', 296, 252, 28, { color: MINT });
    const tick = Draw(g, 'M366 206 L376 216 L396 188', { color: CHALK, w: 5 });
    const d1 = T('d1', 2), sw = T('d2', 0) + 0.7, eA = T('d2e', 0), eB = T('d2e', 1);
    return {
        update(t) {
            const s = io(P(t, sw, 0.8)), base = 206 - 18;
            const k = i => pop(P(t, d1 - 0.4 + i * 0.25, 0.4)), w0 = T('d1', 0), wo = 1 - P(t, d1 - 0.8, 0.35);
            when.set(io(P(t, w0 + 0.1, 0.5)), wo); three.forEach((w, i) => w.set(io(P(t, w0 + 0.6 + i * 0.4, 0.5)), wo));
            I.set({ x: mix(L.a[0], L.b[0], s), y: Y, s: 0.7 + 0.3 * k(0), o: k(0) });
            am.set({ x: L.a[1], y: Y + 46 * s, s: 0.7 + 0.3 * k(1), o: k(1) * (1 - s) });
            have.set({ x: mix(L.a[1], L.b[1], s), y: Y - 46 * (1 - s), o: s });
            ing.set({ x: L.a[2], y: Y + 46 * s, s: 0.7 + 0.3 * k(2), o: k(2) * (1 - s) });
            ed.set({ x: L.b[2], y: Y - 46 * (1 - s), o: s });
            hu[0].set(io(P(t, T('d1', 3), 0.9)), 1 - P(t, sw, 0.3)); hu[1].set(io(P(t, T('d2', 2), 0.6)), 1 - P(t, eA, 0.3));
            ed.tailColor(t > eB - 0.2 ? RED : ROLE.verb[1]); edLine.set(io(P(t, eB - 0.2, 0.5))); edTx.set(io(P(t, eB, 0.8))); irr.set(io(P(t, T('d2e', 2) + 0.3, 1)));
            l1.set(io(P(t, T('d2', 3) + 1.1, 0.6))); l2.set(io(P(t, T('d2', 3), 0.5)));
            const pk = io(P(t, d1 - 0.6, 1.1)); pd.set(pk); ld.set(pk);
            const cooking = P(t, d1 + 0.4, 0.5) * (1 - s);
            Set(lid, 'transform', `translate(${(24 * s).toFixed(1)} ${(Math.abs(Math.sin(t * 9)) * -4 * cooking - 14 * s).toFixed(1)}) rotate(${(Math.sin(t * 11) * 2 * cooking + 24 * s).toFixed(1)} 50 30)`);
            steam.forEach((p, i) => { const f = (t * 0.7 + i / 3) % 1; Set(p, 'opacity', (cooking * Math.sin(f * Math.PI) * 0.9).toFixed(2)); Set(p, 'transform', `translate(0 ${(4 - f * 14).toFixed(1)})`); });
            Set(fire, 'opacity', (cooking * (0.7 + 0.3 * Math.sin(t * 13))).toFixed(2));
            bar.set(io(P(t, T('d1', 1) + 1.4, 0.8))); tart.set(io(P(t, T('d1', 1) + 0.9, 0.7)));
            Set(fill, 'width', (base * 1.106 * mix(0.5 * io(P(t, d1 + 0.5, 1.2)), 1, s)).toFixed(1)); Set(fill, 'fill', s > 0.6 ? '#4fb77c' : AMBER);
            half.set(io(P(t, T('d1', 3) + 0.6, 0.5)), 1 - s); done.set(io(P(t, T('d2', 3), 1.2))); tick.set(io(P(t, sw + 0.8, 0.4)));
        },
        acts: [[T('d1', 1) + 0.6, T('d1', 1) + 1.8, 330, 196, 'stick'], [T('d1', 3), Z('d1', 3), 296, 212, 'stick'], [sw - 0.3, sw + 0.9, L.b[2], Y + 24, 'stick'], [T('d2', 3), Z('d2', 3), 380, 210, 'stick'], [eB - 0.5, Z('d2e', 1), edX, Y + 34, 'stick']],
    };
}

// ---------- 6. A nevek ----------
function Names(g, T, Z) {
    const pre = Tile(g, 'Present', 'aux', 34), per = Tile(g, 'Perfect', 'verb', 34);
    const X = [118, 322];
    const ar = X.map(x => Draw(g, `M${x} 70 L${x} 94 M${x - 7} 86 L${x} 95 L${x + 7} 86`, { color: SOFT }));
    const m = [Write(g, 'jelen', X[0], 126, 38, { color: PINK }), Write(g, 'befejezett', X[1], 126, 38, { color: GOLD })];
    const w = [Write(g, 'itt van nálam', X[0], 162, 29), Write(g, 'kész van', X[1], 162, 29)];
    const I = Tile(g, 'I', 'who', 27), have = Tile(g, 'have', 'aux', 27), ed = Tile(g, 'cooked', 'verb', 27), r = Row([I, have, ed], 220, 14), Y = 232;
    const sum = Write(g, 'nem múlt, hanem jelen, csak már kész', 220, 282, 28, { color: '#610313' });
    const ln = [Draw(g, `M${X[0]} 174 Q${X[0]} 194 ${r[1] - 6} 206`, { color: PINK }), Draw(g, `M${X[1]} 174 Q${X[1]} 194 ${r[2] + 6} 206`, { color: GOLD })];
    const e0 = T('e1', 1), e1 = T('e1', 2), f = T('e2', 0), j = T('e2', 1), last = T('e2', 2);
    return {
        update(t) {
            const calm = P(t, e1, 0.5), sh = (1 - calm) * P(t, e0, 0.2), k = pop(P(t, e0 - 0.3, 0.4)), k2 = pop(P(t, e0, 0.4));
            const nz = i => Math.sin(t * 34 + i * 2) * 2.6 * sh;
            pre.set({ x: X[0] + nz(0), y: 41 + nz(1), r: nz(2) * 0.8, s: k * (1.12 - 0.12 * calm), o: Math.min(1, k) });
            per.set({ x: X[1] + nz(3), y: 41 + nz(4), r: nz(5) * 0.8, s: k2 * (1.12 - 0.12 * calm), o: Math.min(1, k2) });
            ar.forEach((a, i) => a.set(io(P(t, e1 + 0.3 + (1 - i) * 0.5, 0.4))));
            m[1].set(io(P(t, e1 + 0.7, 0.7))); m[0].set(io(P(t, e1 + 1.4, 0.5)));
            w[1].set(io(P(t, f + 0.9, 0.6))); w[0].set(io(P(t, j + 1, 0.8)));
            [I, have, ed].forEach((tl, i) => { const q = pop(P(t, T('e1', 0) - 0.4 + i * 0.12, 0.4)); const hot = i === 2 ? P(t, f, 0.3) * (1 - P(t, j, 0.3)) : i === 1 ? P(t, j, 0.3) * (1 - P(t, last, 0.3)) : 0; tl.set({ x: r[i], y: Y, s: (0.7 + 0.3 * q) * (1 + 0.08 * hot * Math.abs(Math.sin(t * 4))), o: q }); });
            ln[1].set(io(P(t, f + 0.6, 0.7))); ln[0].set(io(P(t, j + 0.6, 0.7))); sum.set(io(P(t, last, 1.8)));
        },
        acts: [[e0, Z('e1', 1), X[1], 66, 'stick'], [e1 + 0.5, Z('e1', 2), X[1], 130, 'stick'], [f + 0.4, Z('e2', 0), r[2], Y - 22, 'stick'], [j + 0.6, Z('e2', 1), r[1], Y - 22, 'stick']],
    };
}

// ---------- 7. Have vagy sima mult? Egyetlen kerdes dont ----------
function Past(g, T, Z) {
    const S = 20, XL = 112, XR = 328, ask = Write(g, 'Van most eredménye?', 220, 44, 42, { color: '#610313' }), un = Draw(g, 'M96 56 Q220 50 346 57', { color: PINK, w: 2.2 });
    const doubt = [Write(g, 'befejezett jelen', 220, 130, 44, { color: GOLD }), Write(g, 'vagy sima múlt?', 220, 186, 44, { color: PINK })];
    const cols = El(g, 'g'), mid = Draw(cols, 'M220 72 L220 280', { color: SOFT, w: 1.6 });
    const yes = Write(cols, 'igen', XL, 92, 32, { color: MINT }), no = Write(cols, 'nem, elmúlt', XR, 92, 32, { color: PINK });
    const Line = (parts, cx, y, size) => { const tl = parts.map(([w, r]) => Tile(cols, w, r, size)), x = Row(tl, cx, 6); return { set(t, at, hit, hi = 1) { tl.forEach((q, i) => { const k = pop(P(t, at - 0.2 + i * 0.22, 0.4)), b = i === hi && hit ? Math.sin(P(t, hit, 0.7) * Math.PI) * 0.13 : 0; q.set({ x: x[i], y, s: 0.6 + 0.4 * k + b, o: k }); }); }, x }; };
    const A = Line([['I', 'who'], ['have', 'aux'], ['cooked', 'verb']], XL, 122, S), B = Line([['I', 'who'], ['was', 'aux'], ['a child', 'rest']], XR, 122, S), C = Line([['I', 'who'], ['cooked', 'verb'], ['yesterday', 'rest']], XR, 224, 15.5);
    const huA = Write(cols, 'Megfőztem.', XL, 168, 29), huB = Write(cols, 'Gyerek voltam.', XR, 165, 27), huC = Write(cols, 'Tegnap főztem.', XR, 264, 27);
    // a masik ok a sima multra: kimondtuk, mikor volt
    const when = Write(cols, 'vagy megmondom, mikor', XR, 203, 26, { color: PINK });
    // gozolgo tanyer: ez az eredmeny
    const dish = El(cols, 'g', { transform: 'translate(62 192)' }), plate = Draw(dish, 'M4 34 L96 34 Q90 58 66 60 L34 60 Q10 58 4 34 Z M36 66 L64 66', { w: 2.8 }), food = Draw(dish, 'M16 33 Q24 18 36 26 Q46 12 58 24 Q72 16 84 33', { color: GOLD, w: 3 });
    const steam = [34, 50, 66].map(x => El(dish, 'path', { d: `M${x} 14 q-5 -6 0 -11 q5 -5 0 -10`, fill: 'none', stroke: SOFT, 'stroke-width': 2, 'stroke-linecap': 'round', opacity: 0 }));
    const here = Write(cols, 'itt a vacsora', XL, 282, 25, { color: MINT });
    const rule = Write(g, 'angol szabály, lefordítva', 220, 124, 34, { color: SOFT }), strike = Draw(g, 'M66 116 L376 110', { color: RED, w: 3.4 });
    const ours = Write(g, 'magyar gondolat', 220, 192, 40, { color: MINT }), ar = Draw(g, 'M220 204 L220 232 M211 223 L220 234 L229 223', { color: SOFT, w: 2.6 }), eng = Write(g, 'angol mondat', 220, 268, 40, { color: PINK });
    const q = T('h1', 1), a = T('h2', 0), b = T('h3', 0), c = T('h4', 0), z = T('h5', 0), us = T('h5', 1), end = T('h5', 2);
    return {
        update(t) {
            const co = 1 - P(t, z - 0.3, 0.4);
            Set(cols, 'opacity', co.toFixed(2));
            doubt.forEach((d, i) => d.set(io(P(t, T('h1', 0) + 0.3 + i * 1.1, 0.8)), 1 - P(t, a - 0.6, 0.3)));
            ask.set(io(P(t, q, 1.3))); un.set(io(P(t, q + 1.2, 0.6)));
            mid.set(io(P(t, a - 0.6, 0.6))); yes.set(io(P(t, T('h2', 2), 0.5))); no.set(io(P(t, T('h3', 2), 0.7)));
            A.set(t, a, T('h2', 3)); B.set(t, b, T('h3', 3)); C.set(t, c, T('h4', 4) + 0.2, 2); when.set(io(P(t, T('h4', 4), 1.1)));
            huA.set(io(P(t, T('h2', 1), 0.6))); huB.set(io(P(t, T('h3', 1), 0.7))); huC.set(io(P(t, T('h4', 1), 0.7)));
            const d = T('h2', 1) + 0.5, on = P(t, d + 0.8, 0.5);
            plate.set(io(P(t, d, 0.7))); food.set(io(P(t, d + 0.4, 0.7))); here.set(io(P(t, d + 0.5, 0.8)));
            steam.forEach((p, i) => { const f = (t * 0.6 + i / 3) % 1; Set(p, 'opacity', (on * Math.sin(f * Math.PI) * 0.8).toFixed(2)); Set(p, 'transform', `translate(0 ${(3 - f * 9).toFixed(1)})`); });
            rule.set(io(P(t, z + 0.6, 1.4))); strike.set(io(P(t, us - 0.3, 0.5)));
            ours.set(io(P(t, us + 0.5, 0.9))); ar.set(io(P(t, us + 1.4, 0.5))); eng.set(io(P(t, us + 1.8, 0.8)));
        },
        acts: [[q, Z('h1', 1), 330, 60, 'stick'], [a - 0.2, Z('h2', 0), A.x[1], 142, 'stick'], [T('h2', 2), Z('h2', 3), 150, 226, 'stick'], [b - 0.2, Z('h3', 0), B.x[1], 142, 'stick'], [c - 0.2, Z('h4', 1), 400, 250, 'stick'], [T('h4', 4) - 0.1, Z('h4', 4), 410, 206, 'stick'], [us + 0.4, us + 2, 330, 190, 'stick'], [end + 0.8, Z('h5', 2), 330, 60, 'stick']],
    };
}

// ---------- 8. A rendszer: a 12 igeido egy tablan ----------
function System(g, T, Z) {
    const X = [146, 258, 370], Y0 = 34, RH = 60, HEAD = ['mögöttem', 'nálam', 'előttem'];
    const ROWS = [['meg-', 'történik'], ['éppen', 'folyik'], ['már', 'kész'], ['egy ideje', 'tart']];
    const CELL = [['cooked', 'cook', 'will cook'], ['was|cooking', 'am|cooking', 'will be|cooking'], ['had|cooked', 'have|cooked', 'will have|cooked'], ['had been|cooking', 'have been|cooking', 'will have been|cooking']];
    const head = HEAD.map((h, i) => Write(g, h, X[i], 24, 27, { color: GOLD }));
    const rows = ROWS.map((r, i) => r.map((s, j) => Write(g, s, 6, Y0 + i * RH + 27 + j * 21, 23, { color: MINT, anchor: 'start' })));
    const grid = Draw(g, `M88 ${Y0} L434 ${Y0} M88 ${Y0 + RH} L434 ${Y0 + RH} M88 ${Y0 + 2 * RH} L434 ${Y0 + 2 * RH} M88 ${Y0 + 3 * RH} L434 ${Y0 + 3 * RH} M88 4 L88 ${Y0 + 4 * RH} M202 4 L202 ${Y0 + 4 * RH} M314 4 L314 ${Y0 + 4 * RH}`, { color: 'rgba(97,3,19,.28)', w: 1.6 });
    const cells = CELL.flatMap((r, i) => r.map((c, j) => {
        const n = El(g, 'g', { opacity: 0 }), p = c.split('|'), cy = Y0 + i * RH + RH / 2;
        const bg = El(n, 'rect', { x: X[j] - 52, y: cy - 25, width: 104, height: 50, rx: 7, fill: j === 1 ? '#f9dfe4' : '#f6f0f1' });
        p.forEach((s, k) => {
            const verb = k === p.length - 1, split = i === 0 && j === 2;
            const tx = El(n, 'text', { x: X[j], y: cy + (p.length === 1 ? 6 : k ? 17 : -3), 'text-anchor': 'middle', 'font-family': SANS, 'font-weight': 700, 'font-size': s.length > 12 ? 14.5 : 16, fill: verb && !split ? GOLD : PINK }, split ? '' : s);
            if (split) { El(tx, 'tspan', { fill: PINK }, 'will '); El(tx, 'tspan', { fill: GOLD }, 'cook'); }
        });
        return { n, bg, i, j, cy, at: 0 };
    }));
    const fly = [['Past Simple', 0], ['Present Perfect', 7], ['-ing', 4], ['will', 2]].map(([s, c], i) => ({ tl: Tile(g, s, 'paper', 20), c: cells[c], i, from: [[-60, 60], [500, 250], [220, 340], [500, -40]][i] }));
    const f1 = T('f1', 0), f2 = T('f2', 0), f2e = Z('f2', 0), f3 = T('f3', 0), f31 = T('f3', 1), f4 = T('f4', 1);
    const rAt = i => f2 + (f2e - f2) * [0.42, 0.56, 0.7, 0.84][i];
    return {
        update(t) {
            const d1 = Z('f1', 0) - f1;
            head.forEach((h, i) => h.set(io(P(t, f1 + d1 * (0.3 + i * 0.15), 0.6))));
            grid.set(io(P(t, Z('f1', 0), 1.6)));
            rows.forEach((r, i) => r.forEach((w, j) => w.set(io(P(t, rAt(i) + j * 0.25, 0.4)))));
            cells.forEach((c, k) => {
                const o = pop(P(t, f3 + 0.2 + k * 0.17, 0.35)), wave = P(t, f31, 0.1) * Math.max(0, Math.sin((t - f31) * 3 - (c.i + c.j) * 0.6)) * (1 - P(t, f4 - 0.4, 0.4));
                const mine = fly.find(f => f.c === c), land = mine ? P(t, f4 + 0.5 + mine.i * 0.45, 0.3) : 0;
                const s = 0.6 + 0.4 * o + 0.05 * wave;
                Set(c.n, 'opacity', Math.min(1, o).toFixed(2)); Set(c.n, 'transform', `translate(${(X[c.j] * (1 - s)).toFixed(2)} ${(c.cy * (1 - s)).toFixed(2)}) scale(${s.toFixed(3)})`);
                Set(c.bg, 'stroke', land ? GOLD : 'none'); Set(c.bg, 'stroke-width', (land * 3).toFixed(1));
            });
            fly.forEach(({ tl, c, i, from }) => { const a = T('f4', 0) + 0.2 + i * 0.25, k = out(P(t, a, 0.9)), l = io(P(t, f4 + i * 0.45, 0.6)); const hx = [110, 330, 200, 300][i], hy = [80, 130, 190, 230][i]; tl.set({ x: mix(mix(from[0], hx, k), X[c.j], l), y: mix(mix(from[1], hy, k), c.cy, l), r: [-8, 6, 10, -9][i] * (1 - l), s: mix(1.1, 0.35, l), o: k * (1 - P(t, f4 + 0.35 + i * 0.45, 0.25)) }); });
        },
        acts: [[f1 + 1, Z('f1', 0), 370, 20, 'stick'], [f31, Z('f3', 1), 340, 120, 'stick'], [f4, Z('f4', 1), 330, 190, 'stick']],
    };
}

// ---------- 9. A te vizsgad: mas vizsga mast ker, az erossegeidhez valasztunk ----------
function Exam(g, T) {
    const XL = 112, XR = 328, title = Write(g, 'Melyik vizsga való neked?', 220, 42, 38, { color: '#610313' }), un = Draw(g, 'M84 54 Q220 48 356 55', { color: PINK, w: 2.2 });
    const cols = El(g, 'g'), mid = Draw(cols, 'M220 72 L220 280', { color: SOFT, w: 1.6 });
    const telc = Tile(cols, 'telc', 'who', 25), lc = Tile(cols, 'LanguageCert', 'aux', 25);
    const w = (s, x, y, color) => Write(cols, s, x, y, 28, { color });
    const l = [w('van nyelvtani rész', XL, 158, MINT), w('rövidebb levelek', XL, 206, CHALK)];
    const r = [w('nincs nyelvtani teszt', XR, 158, PINK), w('hosszabb levelek', XR, 206, CHALK), w('50% minden részből', XR, 254, GOLD)];
    // sajat erossegek csikokkal, melloluk a hozza illo vizsga
    const own = El(g, 'g'), SK = [['nyelvtan', 0.9], ['olvasás', 0.7], ['írás', 0.45], ['hallás', 0.6], ['beszéd', 0.8]], BY = i => 92 + i * 34;
    const nm = SK.map(([s], i) => Write(own, s, 22, BY(i) + 9, 27, { anchor: 'start' }));
    const bars = SK.map(([, k], i) => { El(own, 'rect', { x: 116, y: BY(i) - 7, width: 130, height: 14, rx: 7, fill: '#f0dfe3' }); return El(own, 'rect', { x: 116, y: BY(i) - 7, width: 0, height: 14, rx: 7, fill: k > 0.65 ? '#4fb77c' : AMBER }); });
    const ar = Draw(own, 'M258 160 L292 160 M283 151 L294 160 L283 169', { color: SOFT, w: 2.8 }), mine = Tile(own, 'a te vizsgád', 'rest', 20), you = Write(own, 'a döntés a tiéd', 220, 276, 34, { color: PINK });
    const i2 = T('i2', 0), i3 = T('i3', 0), i5 = T('i5', 0);
    return {
        update(t) {
            title.set(io(P(t, T('i1', 0) + 0.3, 1.3))); un.set(io(P(t, T('i1', 0) + 1.5, 0.6)));
            Set(cols, 'opacity', (1 - P(t, i5 - 0.4, 0.4)).toFixed(2)); Set(own, 'opacity', P(t, i5 - 0.1, 0.4).toFixed(2));
            const a = pop(P(t, i2, 0.4)), b = pop(P(t, i3 + 0.2, 0.4));
            mid.set(io(P(t, i2 - 0.5, 0.6))); telc.set({ x: XL, y: 104, s: 0.6 + 0.4 * a, o: a }); lc.set({ x: XR, y: 104, s: 0.6 + 0.4 * b, o: b });
            l[0].set(io(P(t, i2 + 1, 0.9))); l[1].set(io(P(t, T('i3', 1) + 1.4, 0.8)));
            r[0].set(io(P(t, i3 + 1.3, 0.9))); r[1].set(io(P(t, T('i3', 1) + 0.4, 0.8))); r[2].set(io(P(t, T('i3', 1) + 4.2, 1)));
            nm.forEach((n, i) => n.set(io(P(t, i5 + i * 0.2, 0.5)))); bars.forEach((n, i) => Set(n, 'width', (130 * SK[i][1] * io(P(t, i5 + 0.3 + i * 0.2, 0.8))).toFixed(1)));
            const m = pop(P(t, i5 + 2.8, 0.45)); ar.set(io(P(t, i5 + 2.2, 0.6))); mine.set({ x: 366, y: 160, s: 0.6 + 0.4 * m, o: m });
            you.set(io(P(t, T('i5', 2), 0.9)));
        },
        acts: [[i2 + 0.8, i2 + 2.4, 200, 160, 'stick'], [T('i2', 1) + 0.3, T('i2', 1) + 1.6, 200, 112, 'stick'], [i3 + 1, i3 + 2.4, 418, 164, 'stick'], [T('i3', 1) + 4.2, T('i3', 1) + 5.8, 418, 258, 'stick'], [i5 + 2.6, i5 + 4, 366, 180, 'stick']],
    };
}

// ---------- 10. Mennyi ido? Ut az A1-tol a B2-ig, orakkal ----------
function Hours(g, T, Z) {
    const title = Write(g, 'Mennyi idő a középfok?', 220, 40, 38, { color: '#610313' }), un = Draw(g, 'M88 52 Q220 46 352 53', { color: PINK, w: 2.2 });
    const PT = [[58, 158], [166, 138], [274, 116], [382, 92]], LV = ['A1', 'A2', 'B1', 'B2'], HR = ['90–100', '180–200', '350–400', '500–600'];
    const road = Draw(g, 'M14 164 L58 158 L166 138 L274 116 L382 92', { color: SOFT, w: 3 });
    const tl = LV.map((s, i) => Tile(g, s, i === 3 ? 'aux' : 'who', 21)), hr = HR.map((s, i) => Write(g, `${s} óra`, PT[i][0], PT[i][1] + 38, 23, { color: i === 3 ? PINK : CHALK }));
    const walker = El(g, 'circle', { r: 6, fill: AMBER, stroke: '#fff', 'stroke-width': 1.5, opacity: 0 });
    const r1 = Write(g, 'napi 2,5 óra: kb. 7–8 hónap', 220, 230, 32, { color: MINT }), r2 = Write(g, 'napi 1 óra: másfél-két év', 220, 262, 28, { color: SOFT });
    const key = Write(g, 'megértés + gyakorlás', 220, 248, 44, { color: PINK });
    const src = El(g, 'text', { x: 220, y: 284, 'text-anchor': 'middle', 'font-family': SANS, 'font-size': 11, fill: SOFT, opacity: 0 }, 'Tájékoztató adat nulláról számolva (Cambridge English), egyénenként változik.');
    const k1 = T('k1', 0), h = T('k1', 1), k2 = T('k2', 0), k3 = T('k3', 0), len = Z('k2', 0) - k2;
    return {
        update(t) {
            title.set(io(P(t, k1 + 0.1, 1.2))); un.set(io(P(t, k1 + 1.2, 0.5))); road.set(io(P(t, k1 + 0.9, 1.6)));
            tl.forEach((q, i) => { const k = pop(P(t, k1 + 1.1 + i * 0.35, 0.4)), hot = i === 3 ? Math.sin(P(t, h + 0.8, 0.8) * Math.PI) * 0.18 : 0; q.set({ x: PT[i][0], y: PT[i][1], s: 0.6 + 0.4 * k + hot, o: k }); });
            hr.forEach((w, i) => w.set(io(P(t, h + 0.2 + i * 0.75, 0.7))));
            const go = P(t, k2 + 0.3, len) * 3, a = Math.min(2, Math.floor(go)), f = go - a;
            Set(walker, 'cx', mix(PT[a][0], PT[a + 1][0], f).toFixed(1)); Set(walker, 'cy', (mix(PT[a][1], PT[a + 1][1], f) - 25 - Math.abs(Math.sin(t * 5)) * 4).toFixed(1)); Set(walker, 'opacity', P(t, k2, 0.4).toFixed(2));
            const off = 1 - P(t, k3 - 0.2, 0.35);
            r1.set(io(P(t, k2 + len * 0.55, 1.4)), off); r2.set(io(P(t, T('k2', 1) + 0.2, 1.1)), off);
            key.set(io(P(t, k3 + 1.4, 1.4))); Set(src, 'opacity', P(t, h + 1, 0.6).toFixed(2));
        },
        acts: [[h + 1.6, h + 3.4, 382, 114, 'stick'], [k2 + len * 0.55, Z('k2', 0), 390, 224, 'stick'], [k3 + 1.6, k3 + 3.4, 380, 236, 'stick']],
    };
}

// ---------- 11. Kik allnak mogotte? A modszer embereke, az AI a gyakorlashoz jon hozza ----------
function Makers(g, T, Z) {
    const XL = 112, XR = 328, title = Write(g, 'Emberi módszer', 220, 42, 42, { color: '#610313' }), un = Draw(g, 'M108 54 Q220 48 332 55', { color: PINK, w: 2.2 });
    const man = Tile(g, 'szakemberek', 'who', 25), ai = Tile(g, 'AI', 'verb', 25), plus = El(g, 'text', { x: 246, y: 115, 'text-anchor': 'middle', 'font-family': SANS, 'font-size': 30, 'font-weight': 700, fill: SOFT, opacity: 0 }, '+');
    const list = (rows, x, color) => rows.map((s, i) => ({ tick: Draw(g, `M${x} ${153 + i * 40} l6 7 l11 -15`, { color, w: 3 }), text: Write(g, s, x + 25, 160 + i * 40, 26, { anchor: 'start' }) }));
    const left = list(['angoltanári diploma', 'külföldi tapasztalat', '20+ év tanítás'], 12, MINT), right = list(['végtelen gyakorlás', 'azonnali javítás'], 246, GOLD);
    const hu = Write(g, 'kifejezetten magyar anyanyelvűeknek', 220, 280, 29, { color: PINK });
    const m = T('m1', 1), len = Z('m1', 1) - m, own = T('m2', 0), help = T('m2', 1), helpLen = Z('m2', 1) - help;
    const show = (row, t, at) => { row.tick.set(io(P(t, at, 0.35))); row.text.set(io(P(t, at + 0.15, 0.7))); };
    return {
        update(t) {
            const a = pop(P(t, m, 0.4)), b = pop(P(t, help, 0.4));
            title.set(io(P(t, T('m1', 0) + 0.2, 1))); un.set(io(P(t, T('m1', 0) + 1.2, 0.5)));
            man.set({ x: XL, y: 105, s: 0.6 + 0.4 * a, o: a }); ai.set({ x: XR, y: 105, s: 0.6 + 0.4 * b, o: b }); Set(plus, 'opacity', P(t, help - 0.2, 0.3).toFixed(2));
            left.forEach((r, i) => show(r, t, m + len * [0.17, 0.42, 0.72][i])); hu.set(io(P(t, own + 0.2, 1.8)));
            right.forEach((r, i) => show(r, t, help + helpLen * [0.3, 0.76][i]));
        },
        acts: [[m + len * 0.17, m + len * 0.4, 205, 152, 'stick'], [m + len * 0.72, Z('m1', 1), 170, 234, 'stick'], [help + helpLen * 0.3, help + helpLen * 0.6, 400, 168, 'stick']],
    };
}

// ---------- 12. Londinium ----------
function Finale(g, T, Z, opt) {
    const card = El(g, 'g');
    El(card, 'rect', { x: -112, y: -92, width: 224, height: 188, rx: 4, fill: '#3a0510', opacity: 0.22, transform: 'translate(3 5)' });
    El(card, 'rect', { x: -112, y: -92, width: 224, height: 188, rx: 4, fill: '#fff', stroke: '#eadfe1' });
    const word = El(card, 'text', { x: 0, y: 12, 'text-anchor': 'middle', 'font-family': SANS, 'font-weight': 800, 'font-size': 32, 'letter-spacing': 1, fill: '#610313' }, opt.name.toUpperCase());
    const img = El(card, 'image', { x: -104, y: -86, width: 208, height: 176, href: opt.logo, preserveAspectRatio: 'xMidYMid meet', opacity: 0 });
    img.addEventListener('load', () => { img.setAttribute('opacity', 1); word.setAttribute('opacity', 0); });
    El(card, 'circle', { cx: 0, cy: -84, r: 5, fill: RED });
    const f = [Write(g, 'emberi', 52, 92, 36, { color: GOLD }), Write(g, 'végtelen', 386, 92, 34, { color: MINT })];
    const f2 = [Write(g, 'módszer', 52, 122, 30, { color: GOLD }), Write(g, 'gyakorlás', 386, 122, 30, { color: MINT })];
    const u = [Draw(g, 'M14 132 Q52 127 90 133', { color: GOLD, w: 2 }), Draw(g, 'M350 132 Q388 127 426 133', { color: MINT, w: 2 })];
    const s1 = Write(g, 'Értsd meg a rendszert, és váljon', 220, 240, 32), s2 = Write(g, 'magabiztossá az angol nyelvhasználatod!', 220, 274, 32, { color: GOLD });
    const g1 = T('g1', 0), g11 = T('g1', 1), g2 = T('g2', 0), d2 = Z('g2', 0) - g2;
    return {
        update(t) {
            const k = pop(P(t, g1, 0.7));
            Move(card, 220, 108 - 60 * (1 - out(P(t, g1, 0.7))), 0.6 + 0.4 * k, -6 * (1 - k) + Math.sin(t * 1.3) * 0.6); Set(card, 'opacity', Math.min(1, k * 1.2).toFixed(2));
            [g11 + 0.4, mix(g11, Z('g1', 1), 0.66)].forEach((at, i) => { f[i].set(io(P(t, at, 0.5))); f2[i].set(io(P(t, at + 0.45, 0.5))); u[i].set(io(P(t, at + 0.9, 0.4))); });
            s1.set(io(P(t, g2, d2 * 0.42))); s2.set(io(P(t, g2 + d2 * 0.42, d2 * 0.5)));
        },
        acts: [[g1 + 0.4, g11 + 0.2, 320, 130, 'stick'], [mix(g11, Z('g1', 1), 0.66), Z('g1', 1), 388, 134, 'stick']],
    };
}

export const SCENES = [Hard, Places, Equation, Ask, Helpers, Names, Past, System, Exam, Hours, Makers, Finale];
