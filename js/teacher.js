// Rajzolt tanar tablaval (SVG, ingyenes, a bongeszoben fut): besetal, beszed kozben mozog a szaja,
// odamegy a tablahoz, kezirassal felirja a lenyeget, bogret rajzol, ramutat egy sorra. Ha a hang megall, o is megall.
import { Shape } from './avatar.js';

const W = 640, H = 300;
const BOARD = { x: 16, y: 16, w: 440, h: 236 };
const LINE_Y = [58, 96, 134, 172, 210];
const REST_X = 560, ARM = 73, SHOULDER_Y = 133, SHOULDER_DX = -19;
const FONT = '"Caveat", "Segoe Print", "Comic Sans MS", cursive';

let fontAsked = false;
function LoadFont() {
    if (fontAsked) return;
    fontAsked = true;
    const l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = 'lib/caveat.css';
    document.head.appendChild(l);
}

// *szo* = piros kiemeles a tablan
function Tspans(text) {
    const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return text.split(/(\*[^*]+\*)/).map(p => p.startsWith('*') && p.endsWith('*') && p.length > 2
        ? `<tspan fill="#ffb0a3">${esc(p.slice(1, -1))}</tspan>` : esc(p)).join('');
}

// Lapos, rajzfilmes tanar: kulon reszekbol all (fej, arc, szaj, karok, kezek, labak), igy minden resze kulon mozog.
const SKIN = '#f3c6a2', SKIN2 = '#e3a983', HAIR = '#4a3426', HAIR2 = '#35241a', HAIR3 = '#6e4f3a';
const JK = '#3f6f9f', JK2 = '#355f89', JK3 = '#284a6d', TOP = '#f3f6fa', PANTS = '#3b3f4a', PANTS2 = '#30343e', SHOE = '#5a3a28', TIE = '#c0503f';

// kez formak: a csuklo a 0 0 pont, az ujjak +y fele mutatnak
const HANDS = `
  <rect x="-4.8" y="-3.5" width="9.6" height="4" rx="1.6" fill="${TOP}"/>
  <g class="h-open"><path d="M-4.2 0 C-4.9 4 -4.7 9.6 -2.9 12.3 C-1.3 14.3 2 14.3 3.4 12.5 C5 10 5 4 4.2 0 Z" fill="${SKIN}"/>
    <path d="M3.4 2.6 C7.2 3.2 8.4 6.4 6.8 7.9 C5.5 8.8 4 7.1 3.3 5.6 Z" fill="${SKIN}"/>
    <path d="M-1.3 8.8 L-1.4 12.6 M1.3 8.8 L1.3 12.6" stroke="${SKIN2}" stroke-width=".8" stroke-linecap="round"/></g>
  <g class="h-point"><rect x="-0.4" y="6" width="3.4" height="12.5" rx="1.7" fill="${SKIN}"/>
    <path d="M-4.4 0 L4.4 0 C5.6 3 5.6 7.5 3.6 9.2 C1.5 10.4 -1.5 10.4 -3.6 9.2 C-5.6 7.5 -5.6 3 -4.4 0 Z" fill="${SKIN}"/>
    <path d="M-3.2 6.5 Q-1.8 8 -0.6 6.8" stroke="${SKIN2}" stroke-width=".8" fill="none"/></g>
  <g class="h-chalk"><rect x="-1.7" y="5" width="3.4" height="11" rx="1" fill="#fbf8f0"/>
    <path d="M-4.4 0 L4.4 0 C5.6 3 5.6 7.5 3.6 9.2 C1.5 10.4 -1.5 10.4 -3.6 9.2 C-5.6 7.5 -5.6 3 -4.4 0 Z" fill="${SKIN}"/>
    <path d="M-3 6.4 L3 6.4" stroke="${SKIN2}" stroke-width=".8"/></g>
  <g class="h-fist"><path d="M-4.4 0 L4.4 0 C5.6 3 5.6 7.5 3.6 9.2 C1.5 10.4 -1.5 10.4 -3.6 9.2 C-5.6 7.5 -5.6 3 -4.4 0 Z" fill="${SKIN}"/>
    <path d="M-3 6.4 L3 6.4" stroke="${SKIN2}" stroke-width=".8"/></g>`;

function Leg(cls, sx, a, b) {
    // comb a csipotol a terdig, a terdnel kulon hajlo lab szar, cipo
    const s = sx < 0 ? 1 : -1;
    return `<g class="${cls}"><path d="M${sx - 6.5} 190 L${sx + 6.5} 190 L${sx + 5.4} 228 L${sx - 5.4} 228 Z" fill="${a}"/>
      <g class="shin"><path d="M${sx - 5.4} 226 L${sx + 5.4} 226 L${sx + 4.4} 254 L${sx - 4.4} 254 Z" fill="${b}"/>
      <path d="M${sx - 5 * s} 252 L${sx + 4.6 * s} 252 C${sx + 6 * s} 254 ${sx + 6.4 * s} 257 ${sx + 6 * s} 259.6 L${sx - 8.5 * s} 259.6 C${sx - 9 * s} 256 ${sx - 7.5 * s} 253 ${sx - 5 * s} 252 Z" fill="${SHOE}"/></g></g>`;
}

function Eye(id, cx) {
    const s = cx < 0 ? -1 : 1;
    return `<g class="lp-tch-eye"><clipPath id="${id}e${s}"><ellipse cx="${cx}" cy="94" rx="3.5" ry="4"/></clipPath>
      <ellipse cx="${cx}" cy="94" rx="3.5" ry="4" fill="#fff"/>
      <g clip-path="url(#${id}e${s})"><g class="ir"><circle cx="${cx}" cy="94.4" r="2.7" fill="#6a3f24"/><circle cx="${cx}" cy="94.4" r="1.35" fill="#1d1410"/><circle cx="${cx + 0.9}" cy="93.2" r=".85" fill="#fff"/></g>
      <rect class="lp-tch-lid" x="${cx - 4}" y="89.6" width="8" height="0" fill="${SKIN}"/></g>
      <path class="lash" d="M${cx + 3.8 * s} 93 Q${cx} 88.9 ${cx - 3.8 * s} 91.6 " stroke="#2a1a12" stroke-width="1.3" fill="none" stroke-linecap="round"/></g>`;
}

// stage: sajat, nagy szinpad (js/methodstage.js): { W, H, back, x0 }; ilyenkor a hatteret es a tablat a hivo rajzolja
function Scene(id, stage) {
    const room = stage ? `${stage.back}<g class="lp-tch-ext"></g>` : `
      <rect width="${W}" height="${H}" fill="url(#${id}wall)"/>
      <rect y="262" width="${W}" height="38" fill="#c9a77c"/><rect y="262" width="${W}" height="3" fill="#b08d62"/>
      <rect x="${BOARD.x - 7}" y="${BOARD.y - 7}" width="${BOARD.w + 14}" height="${BOARD.h + 14}" rx="4" fill="#8a6a45"/>
      <rect x="${BOARD.x}" y="${BOARD.y}" width="${BOARD.w}" height="${BOARD.h}" fill="url(#${id}brd)"/>
      <rect x="${BOARD.x + 30}" y="${BOARD.y + BOARD.h + 4}" width="60" height="5" rx="2" fill="#efe9dd"/>`;
    return `<svg viewBox="0 0 ${stage ? stage.W : W} ${stage ? stage.H : H}" class="lp-tch-svg" aria-hidden="true">
      <defs>
        <linearGradient id="${id}wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4efe6"/><stop offset="1" stop-color="#e9e1d3"/></linearGradient>
        <linearGradient id="${id}brd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2f5a46"/><stop offset="1" stop-color="#244a39"/></linearGradient>
        <clipPath id="${id}mc"><path class="lp-tch-mclip" d=""/></clipPath>
      </defs>
      ${room}
      <g class="lp-tch-board" font-family='${FONT}' font-weight="600" fill="#f5f2ea"></g>
      <g class="lp-tch-man" transform="translate(${W + 80} 0)">
        <ellipse cx="0" cy="262" rx="27" ry="4" fill="rgba(0,0,0,.16)"/>
        ${Leg('lp-tch-leg2', 8, PANTS2, PANTS2)}
        ${Leg('lp-tch-leg1', -8, PANTS, PANTS)}
        <g class="lp-tch-upper">
          <path d="M-10 123 L10 123 L8.5 192 L-8.5 192 Z" fill="${TOP}"/>
          <path d="M-5.5 122 L0 126.5 L5.5 122 Z" fill="${SKIN}"/>
          <path d="M-2 128.5 L2 128.5 L3.4 158 L0 162 L-3.4 158 Z" fill="${TIE}"/><path d="M-2.8 124.5 L2.8 124.5 L2 129 L-2 129 Z" fill="#a8402f"/>
          <path d="M-7 122 L-0.5 126 L-4 131 L-9.5 125 Z" fill="#fff"/><path d="M7 122 L0.5 126 L4 131 L9.5 125 Z" fill="#fff"/>
          <path d="M-8 122 C-15 123 -21 125 -23.5 132 C-25.5 150 -24 178 -21 200 C-14 203 -6 203 0 202 L0 166 L-2.5 150 Z" fill="${JK}"/>
          <path d="M8 122 C15 123 21 125 23.5 132 C25.5 150 24 178 21 200 C14 203 6 203 0 202 L0 166 L2.5 150 Z" fill="${JK2}"/>
          <path d="M-23.5 132 C-25.5 150 -24 178 -21 200 L-17.5 200 C-20 178 -21.5 152 -20 135 Z" fill="${JK2}"/>
          <path d="M-8 122 L-2.5 150 L-11 139 L-8.5 131 L-11.5 127 Z" fill="${JK3}"/><path d="M8 122 L2.5 150 L11 139 L8.5 131 L11.5 127 Z" fill="${JK3}"/>
          <circle cx="0" cy="172" r="1.5" fill="${JK3}"/><circle cx="0" cy="184" r="1.5" fill="${JK3}"/>
          <path d="M-18 181 L-9 181 M9 181 L18 181" stroke="${JK3}" stroke-width="1.2" stroke-linecap="round"/>
          <g class="lp-tch-head">
            <path d="M-18.5 90 C-20.5 66 -10 58 0 58 C11 58 20.5 66 18.5 90 Z" fill="${HAIR2}"/>
            <path d="M-6.2 104 L6.2 104 L6.8 125 L-6.8 125 Z" fill="${SKIN}"/><path d="M-6.2 114 Q0 120 6.2 114 L6.4 118 Q0 123 -6.4 118 Z" fill="${SKIN2}"/>
            <ellipse cx="-17.3" cy="95" rx="3" ry="4.6" fill="${SKIN2}"/><ellipse cx="17.3" cy="95" rx="3" ry="4.6" fill="${SKIN2}"/>
            <path d="M-17 90 C-17 75 -10 68 0 68 C10 68 17 75 17 90 C17 103 13.5 111.5 6.5 115 C3 116.6 -3 116.6 -6.5 115 C-13.5 111.5 -17 103 -17 90 Z" fill="${SKIN}"/>
            <path d="M-15 102 C-13 111 -6 115.6 0 116 C6 115.6 13 111 15 102 C11 108.5 5.5 111 0 111 C-5.5 111 -11 108.5 -15 102 Z" fill="#7a6458" opacity=".13"/>
            <g class="lp-tch-face">
              <ellipse cx="-10.5" cy="103.5" rx="3" ry="1.7" fill="#ef8f80" opacity=".12"/><ellipse cx="10.5" cy="103.5" rx="3" ry="1.7" fill="#ef8f80" opacity=".12"/>
              ${Eye(id, -7)}${Eye(id, 7)}
              <path class="lp-tch-brow" d="M-11 86.6 Q-7 84 -3 85.6" stroke="${HAIR2}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
              <path class="lp-tch-brow" d="M3 85.6 Q7 84 11 86.6" stroke="${HAIR2}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
              <path d="M0.4 96.5 Q1.8 101.4 -0.4 102.6" stroke="#d9997a" stroke-width="1.1" fill="none" stroke-linecap="round"/>
              <g class="lp-tch-mouth">
                <path class="cav" d="" fill="#7a2730"/>
                <g clip-path="url(#${id}mc)"><rect class="teeth" x="-8" y="0" width="16" height="2.4" fill="#fff"/><ellipse class="tongue" cx="0" cy="0" rx="3" ry="2.2" fill="#e07a7a"/></g>
                <path class="lip" d="" stroke="#b66a60" stroke-width="1.4" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
              </g>
            </g>
            <path class="lp-tch-fringe" d="M-18 92 C-20.5 69 -9 59 2 59.5 C14 60 20.5 69 18 90 C17 82.5 15 78.5 12 76.5 C5 79 -4 78 -11 73.5 C-14 78 -16.5 84 -18 92 Z" fill="${HAIR}"/>
            <path d="M-17.6 86 L-15.6 86 L-15.4 97 L-17.2 96 Z M17.6 86 L15.6 86 L15.4 97 L17.2 96 Z" fill="${HAIR}"/>
            <path d="M-4 64 C3 61.5 10 63.5 14 68.5" stroke="${HAIR3}" stroke-width="1.5" fill="none" stroke-linecap="round" opacity=".9"/>
            <g class="lp-tch-bubble" opacity="0"><circle cx="30" cy="54" r="11" fill="#fff" stroke="#ccc"/><circle cx="21" cy="66" r="2.6" fill="#fff" stroke="#ccc"/><text x="30" y="59.5" text-anchor="middle" font-size="15" font-weight="700" fill="#d62f3a">?</text></g>
          </g>
          <g class="lp-tch-book"><g transform="rotate(-6)"><rect x="-3" y="-19" width="18" height="25" rx="1.5" fill="#e9a23b"/><rect x="13" y="-18" width="2.6" height="23" fill="#fbf3df"/><rect x="0" y="-14" width="10" height="2" rx="1" fill="#fff3d6" opacity=".8"/></g></g>
          <g class="lp-tch-arm2"><path class="upo" d="" stroke="${JK3}" stroke-width="12" stroke-linecap="round" fill="none"/><path class="loo" d="" stroke="${JK3}" stroke-width="11" stroke-linecap="round" fill="none"/><path class="up" d="" stroke="${JK2}" stroke-width="10" stroke-linecap="round" fill="none"/><path class="lo" d="" stroke="${JK2}" stroke-width="9" stroke-linecap="round" fill="none"/><g class="hd"><g transform="scale(-1 1)">${HANDS}</g></g></g>
          <path class="lp-tch-stick" d="" stroke="${stage ? '#8a5a2b' : '#e8c78f'}" stroke-width="2" stroke-linecap="round" fill="none"/>
          <g class="lp-tch-arm"><path class="upo" d="" stroke="${JK3}" stroke-width="12" stroke-linecap="round" fill="none"/><path class="loo" d="" stroke="${JK3}" stroke-width="11" stroke-linecap="round" fill="none"/><path class="up" d="" stroke="${JK}" stroke-width="10" stroke-linecap="round" fill="none"/><path class="lo" d="" stroke="${JK}" stroke-width="9" stroke-linecap="round" fill="none"/><g class="hd">${HANDS}</g></g>
        </g>
      </g>
    </svg>`;
}

export function createTeacher(el, { title = '', stage = null } = {}) {
    LoadFont();
    const id = 'tc' + Math.random().toString(36).slice(2, 7);
    el.innerHTML = `<div class="lp-tch">${Scene(id, stage)}</div>`;
    const svg = el.querySelector('svg'), q = s => svg.querySelector(s), qa = s => [...svg.querySelectorAll(s)];
    // nagy szinpadon a tanar meretezheto: sc = nagyitas, oy = ennyivel lejjebb all, restX = az alaphelye
    const sc = stage ? stage.scale : 1, oy = stage ? stage.ground - 260 * sc : 0, restX = stage ? stage.rest : REST_X, off = stage ? stage.W : W;
    const stick = q('.lp-tch-stick');
    let aim = null; // { x, y, mode: 'chalk' | 'point' | 'stick', at }: a szinpad mondja meg, hova nyuljon es hol alljon
    const man = q('.lp-tch-man'), arm = q('.lp-tch-arm'), arm2 = q('.lp-tch-arm2'), head = q('.lp-tch-head'), face = q('.lp-tch-face');
    const leg1 = q('.lp-tch-leg1'), leg2 = q('.lp-tch-leg2'), shin1 = leg1.querySelector('.shin'), shin2 = leg2.querySelector('.shin');
    const board = q('.lp-tch-board'), bubble = q('.lp-tch-bubble'), book = q('.lp-tch-book'), fringe = q('.lp-tch-fringe');
    const irises = qa('.lp-tch-eye .ir'), lids = qa('.lp-tch-lid'), lashes = qa('.lp-tch-eye .lash'), brows = qa('.lp-tch-brow');
    const cav = q('.lp-tch-mouth .cav'), lip = q('.lp-tch-mouth .lip'), mclip = q('.lp-tch-mclip'), teeth = q('.lp-tch-mouth .teeth'), tongue = q('.lp-tch-mouth .tongue');
    // kez tartas: nyitott tenyer, mutatoujj, kreta, ököl
    const Pose = (g, name) => {
        if (g._pose === name) return;
        g._pose = name;
        g.querySelectorAll('.h-open,.h-point,.h-chalk,.h-fist').forEach(h => h.style.display = h.classList.contains('h-' + name) ? '' : 'none');
    };
    // ket izuletes kar: a kez celpontjabol szamolja a konyok helyet
    const UP = 37, LO = 36;
    const Arm = (g, sx, sy, hx, hy, elbowDown = 1) => {
        let dx = hx - sx, dy = hy - sy, d = Math.hypot(dx, dy);
        const max = UP + LO - 0.5;
        if (d > max) { hx = sx + dx / d * max; hy = sy + dy / d * max; dx = hx - sx; dy = hy - sy; d = max; }
        d = Math.max(d, 8);
        const a = Math.atan2(dy, dx), cb = Math.max(-1, Math.min(1, (UP * UP + d * d - LO * LO) / (2 * UP * d)));
        const b = Math.acos(cb);
        const e1 = [sx + Math.cos(a + b) * UP, sy + Math.sin(a + b) * UP], e2 = [sx + Math.cos(a - b) * UP, sy + Math.sin(a - b) * UP];
        const e = elbowDown === 0 ? ((e1[0] - e2[0]) * Math.sign(sx || 1) > 0 ? e1 : e2) : ((e1[1] - e2[1]) * elbowDown > 0 ? e1 : e2);
        const du = `M${sx.toFixed(1)} ${sy.toFixed(1)} L${e[0].toFixed(1)} ${e[1].toFixed(1)}`, dl = `M${e[0].toFixed(1)} ${e[1].toFixed(1)} L${hx.toFixed(1)} ${hy.toFixed(1)}`;
        g.querySelector('.up').setAttribute('d', du); g.querySelector('.upo').setAttribute('d', du);
        g.querySelector('.lo').setAttribute('d', dl); g.querySelector('.loo').setAttribute('d', dl);
        const ang = Math.atan2(hy - e[1], hx - e[0]) * 180 / Math.PI;
        g.querySelector('.hd').setAttribute('transform', `translate(${hx.toFixed(1)} ${hy.toFixed(1)}) rotate(${(ang - 90).toFixed(1)})`);
        return [hx, hy];
    };
    const S1 = [SHOULDER_DX, SHOULDER_Y], S2 = [19, SHOULDER_Y];
    const REST1 = [-24, 203], BOOK = [7, 171];
    let hand = REST1.slice(), hand2 = BOOK.slice();
    // arc allapot, puhan kozelit a celhoz
    const ex = { smile: 0.8, browL: 0, browR: 0, lookX: 0, lookY: 0, turn: 0, tilt: 0, squint: 0 };

    let x = off + 80 * sc, targetX = x, walkPhase = 0, alive = true, frozen = true;
    let amp = null, ampW = 0, open = 0, wide = 1, talk = null, think = false, walkAmt = 0;
    let lines = [], writing = null, queue = Promise.resolve(), pointing = null, gen = 0;
    let nextBlink = performance.now() + 2000, blinkT = -1, last = performance.now();

    // a tabla elso sora: a lecke cime
    const Line = (i, text, cls = '') => {
        const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        const cid = `${id}c${i}_${gen}`;
        g.innerHTML = `<clipPath id="${cid}"><rect x="0" y="${LINE_Y[i] - 34}" width="0" height="46"/></clipPath>
            <text x="${BOARD.x + 22}" y="${LINE_Y[i]}" font-size="${i === 0 && cls === 'title' ? 34 : 32}" clip-path="url(#${cid})" ${cls === 'title' ? 'fill="#ffe08a"' : ''}>${Tspans(text)}</text>`;
        board.appendChild(g);
        const rect = g.querySelector('rect'), t = g.querySelector('text');
        // ha nem fer ki a tablara, kisebb betuvel irja
        try {
            const max = BOARD.w - 40, len = t.getComputedTextLength();
            if (len > max) t.setAttribute('font-size', Math.max(15, Math.floor(Number(t.getAttribute('font-size')) * max / len)));
        } catch (e) { /* meg nincs a lapon */ }
        return { g, rect, t, text };
    };
    const Width = (ln) => { try { return Math.min(BOARD.w - 30, ln.t.getComputedTextLength() + 8); } catch (e) { return 200; } };

    // letorles: csak a cim marad fent
    function Clear() {
        gen++; board.innerHTML = ''; lines = []; pointing = null; cups = 0;
        if (writing) { const r = writing.res; writing = null; r(); }
        if (title) { const ln = Line(0, title, 'title'); ln.rect.setAttribute('width', BOARD.x + BOARD.w); lines.push(ln); }
    }
    // azonnal felrajzolja a sorokat (ugraskor)
    function Restore(list) {
        Clear();
        list.forEach(c => { if (c.clr) { Clear(); return; } if (c.cup) { if (cups < CUP_X.length) CupSet(CupEl(cups++, c.cup, c.text), 1); return; } if (c.text[0] === '@') return; if (lines.length >= LINE_Y.length) Clear(); const ln = Line(lines.length, c.text); ln.rect.setAttribute('width', BOARD.x + BOARD.w); lines.push(ln); });
    }
    function Write(text, ms, isTitle = false) {
        if (text[0] === '@') return;    // a jegyzetsorok csak a nagy tablan fernek el (tenseboard.js)
        const myGen = gen;
        queue = queue.then(() => new Promise(res => {
            if (myGen !== gen) return res();
            if (lines.length >= LINE_Y.length) Clear();
            const i = lines.length, ln = Line(i, text, isTitle ? 'title' : '');
            lines.push(ln);
            const w = Width(ln), x0 = BOARD.x + 22;
            writing = { ln, i, w, x0, done: 0, dur: Math.max(600, ms), res, gen: gen };
        }));
        return queue;
    }
    // bogre rajz: tele / felig / ures, alatta felirat (pl. I do / I am / I have)
    const CUP_X = [60, 195, 330], CUP_Y = 116, LEVEL = { full: 1, half: 0.5, empty: 0 };
    let cups = 0;
    function CupEl(slot, level, label) {
        const x = CUP_X[slot], y = CUP_Y, h = 66, lv = LEVEL[level] ?? 0;
        const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        const cid = `${id}cup${slot}_${gen}`;
        const body = `M${x} ${y} L${x + 5} ${y + h} L${x + 51} ${y + h} L${x + 56} ${y}`;
        g.innerHTML = `<clipPath id="${cid}"><path d="${body} Z"/></clipPath>
            <rect class="tea" x="${x}" y="${y + h - (h - 8) * lv}" width="56" height="${(h - 8) * lv + 2}" fill="#d9963f" opacity="0" clip-path="url(#${cid})"/>
            <path class="ln" d="${body} M${x + 56} ${y + 14} C${x + 76} ${y + 14} ${x + 76} ${y + 46} ${x + 53} ${y + 46}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" fill="none" stroke="#f5f2ea" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
            <text x="${x + 28}" y="${y + h + 30}" text-anchor="middle" font-size="24" opacity="0">${Tspans(label)}</text>`;
        board.appendChild(g);
        return { tea: g.querySelector('.tea'), ln: g.querySelector('.ln'), txt: g.querySelector('text'), x, y, h };
    }
    function CupSet(c, k) {
        c.ln.setAttribute('stroke-dashoffset', (1 - Math.min(1, k / 0.6)).toFixed(3));
        c.tea.setAttribute('opacity', Math.max(0, (k - 0.6) / 0.25).toFixed(2));
        c.txt.setAttribute('opacity', k >= 0.9 ? 1 : 0);
    }
    function Cup(level, label, ms = 1800) {
        const myGen = gen;
        queue = queue.then(() => new Promise(res => {
            if (myGen !== gen || cups >= CUP_X.length) return res();
            const c = CupEl(cups++, level, label);
            writing = { done: 0, dur: ms, res, gen, custom: (k) => { CupSet(c, k); const a = Math.min(1, k / 0.6) * Math.PI; return [c.x + 28 + Math.cos(a) * 28, c.y + 10 + Math.sin(a) * 50]; } };
        }));
        return queue;
    }
    function Point(n) { if (lines[n]) pointing = { i: n, until: performance.now() + 2600 }; }

    // szaj: nyitas (o), szelesseg (w, kerek O hangnal keskeny), mosoly (s)
    function Mouth(o, w, s) {
        const cy = 108.6, hw = 5.4 * w, cyc = cy - s * 1.1;
        if (o < 0.07) {
            const mid = cy + s * 1.3;
            lip.setAttribute('d', `M${-hw} ${cyc.toFixed(2)} Q0 ${(mid + s * 1.2).toFixed(2)} ${hw} ${cyc.toFixed(2)}`);
            cav.setAttribute('d', ''); mclip.setAttribute('d', '');
            teeth.setAttribute('height', 0); tongue.setAttribute('ry', 0);
            return;
        }
        const top = cy - 0.8 - o * 1.6 + s * 0.6, bot = cy + 1 + o * 7.2;
        const d = `M${-hw} ${cyc.toFixed(2)} Q0 ${(top - 1).toFixed(2)} ${hw} ${cyc.toFixed(2)} Q0 ${(bot + 1.2).toFixed(2)} ${-hw} ${cyc.toFixed(2)} Z`;
        cav.setAttribute('d', d); mclip.setAttribute('d', d); lip.setAttribute('d', d);
        teeth.setAttribute('y', (top - 1.6).toFixed(2)); teeth.setAttribute('height', w > 0.85 ? 2.6 : 1.6);
        tongue.setAttribute('cy', (bot + 0.4).toFixed(2)); tongue.setAttribute('rx', (hw * 0.62).toFixed(2)); tongue.setAttribute('ry', (1 + o * 1.8).toFixed(2));
    }
    const Ease = (cur, to, k) => cur + (to - cur) * k;

    function Frame(now) {
        if (!alive) return;
        if (!document.body.contains(el)) { alive = false; return; }
        const dt = Math.min(0.05, (now - last) / 1000); last = now;
        let reach = null; // a kreta / mutatoujj hegye
        if (!frozen) {
            if (writing) {
                if (writing.gen !== gen) { writing.res(); writing = null; }
                else if (writing.custom) {
                    writing.done = Math.min(1, writing.done + dt * 1000 / writing.dur);
                    reach = writing.custom(writing.done);
                    if (writing.done >= 1) { const r = writing.res; writing = null; r(); }
                } else {
                    writing.done = Math.min(1, writing.done + dt * 1000 / writing.dur);
                    const px = writing.x0 + writing.w * writing.done;
                    writing.ln.rect.setAttribute('width', px + 4);
                    reach = [px, LINE_Y[writing.i] - 8 + Math.sin(writing.done * 60) * 2];
                    if (writing.done >= 1) { const r = writing.res; writing = null; r(); }
                }
            } else if (pointing && now < pointing.until && lines[pointing.i]) {
                const ln = lines[pointing.i];
                reach = [BOARD.x + 22 + Width(ln) + 6, LINE_Y[pointing.i] - 8];
            } else pointing = null;
            if (aim && aim.mode) reach = [aim.x, aim.y];
        }
        // hova alljon: a celpont jobb oldalara, hogy a karja elerje
        if (stage) { if (!frozen) targetX = aim && aim.at ? aim.at : restX; }
        else if (reach) {
            const dy = reach[1] - SHOULDER_Y;
            const dx = Math.sqrt(Math.max(0, ARM * ARM * 0.9 - dy * dy)) || 20;
            targetX = reach[0] + dx - SHOULDER_DX;
        } else if (targetX < W) targetX = REST_X;
        if (!frozen || targetX > off) {
            const d = targetX - x, sp = (writing ? 300 : 200) * sc * dt;
            if (Math.abs(d) > 0.5) { x += Math.sign(d) * Math.min(Math.abs(d), sp); walkPhase += dt * 8.5; }
        }
        const moving = Math.abs(targetX - x) > 1.5;
        walkAmt = Ease(walkAmt, moving ? 1 : 0, Math.min(1, dt * 8));
        if (!moving && walkAmt < 0.02) walkPhase = 0;
        // jaras: a comb leng, a terd hajlik, a test kicsit himbalozik
        const sw = Math.sin(walkPhase) * 15 * walkAmt;
        const k1 = Math.max(0, Math.sin(walkPhase + 1.2)) * 22 * walkAmt, k2 = Math.max(0, -Math.sin(walkPhase + 1.2)) * 22 * walkAmt;
        leg1.setAttribute('transform', `rotate(${sw.toFixed(1)} -8 192)`);
        leg2.setAttribute('transform', `rotate(${(-sw).toFixed(1)} 8 192)`);
        shin1.setAttribute('transform', `rotate(${(-k1).toFixed(1)} -8 227)`);
        shin2.setAttribute('transform', `rotate(${k2.toFixed(1)} 8 227)`);
        const bob = -Math.abs(Math.sin(walkPhase)) * 3 * walkAmt + Math.sin(now / 900) * 0.6;
        const lean = Math.sign(targetX - x) * -2 * walkAmt;
        man.setAttribute('transform', `translate(${x.toFixed(1)} ${(oy + bob).toFixed(1)}) ${sc === 1 ? '' : `scale(${sc}) `}rotate(${lean.toFixed(2)} 0 260)`);

        // jobb kar: ir, mutat, gesztikulal, gondolkodik (kez az allan), vagy lazan lelog
        const talking = talk && !frozen;
        let hT, pose = 'open', elbow = 0, spd = 7;
        if (reach) {
            const lx = (reach[0] - x) / sc, ly = (reach[1] - oy - bob) / sc, mode = aim && aim.mode;
            const dx = lx - S1[0], dy = ly - S1[1], d = Math.hypot(dx, dy) || 1, tip = mode === 'stick' ? Math.max(62, d - 58) : writing || mode === 'chalk' ? 14 : 16;
            hT = [lx - dx / d * tip, ly - dy / d * tip];
            pose = mode === 'stick' ? 'fist' : writing || mode === 'chalk' ? 'chalk' : 'point'; elbow = 1; spd = 14;
        } else if (think && !frozen) {
            hT = [-4, 131]; pose = 'fist'; elbow = 1;
        } else if (talking) {
            const g = Math.sin(now / 640), g2 = Math.sin(now / 410 + 1);
            hT = [-38 + g * 5, 160 + g2 * 6]; pose = 'open'; elbow = 1;
        } else {
            hT = [REST1[0] + Math.sin(walkPhase) * 5 * walkAmt, REST1[1]]; pose = 'open';
        }
        const kk = Math.min(1, dt * spd);
        hand[0] = Ease(hand[0], hT[0], kk); hand[1] = Ease(hand[1], hT[1], kk);
        Arm(arm, S1[0], S1[1], hand[0], hand[1], elbow);
        Pose(arm, pose);
        // mutatopalca: a keztol a celpontig, csak amikor a kar mar arra nyul
        if (stage) {
            const on = reach && aim && aim.mode === 'stick';
            const lx = on ? (reach[0] - x) / sc - hand[0] : 0, ly = on ? (reach[1] - oy - bob) / sc - hand[1] : 0, l = Math.hypot(lx, ly) || 1, len = Math.min(l, 190);
            stick.setAttribute('d', on ? `M${(hand[0] - lx / l * 9).toFixed(1)} ${(hand[1] - ly / l * 9).toFixed(1)} L${(hand[0] + lx / l * len).toFixed(1)} ${(hand[1] + ly / l * len).toFixed(1)}` : '');
        }
        // bal kar: konyvet tart, beszed kozben neha megemeli
        const b2 = talking ? Math.sin(now / 900) : 0;
        const h2t = [BOOK[0] + b2 * 2, BOOK[1] - Math.max(0, b2) * 5 - Math.abs(Math.sin(walkPhase)) * 2 * walkAmt];
        hand2[0] = Ease(hand2[0], h2t[0], Math.min(1, dt * 5)); hand2[1] = Ease(hand2[1], h2t[1], Math.min(1, dt * 5));
        Arm(arm2, S2[0], S2[1], hand2[0], hand2[1], 0);
        Pose(arm2, 'fist');
        book.setAttribute('transform', `translate(${hand2[0].toFixed(1)} ${hand2[1].toFixed(1)})`);

        // szaj
        let to = [0.03, 1];
        if (amp !== null && !frozen) {
            to = amp > 0.02 ? [Math.min(1, amp * 5), ampW || 0.95 + 0.15 * Math.sin(now / 90)] : [0.03, 1];
        } else if (talking) {
            const pos = talk.pos + (now - talk.t) / 1000 * 13 * talk.rate;
            to = pos >= talk.text.length ? [0.03, 1] : Shape(talk.text[Math.floor(pos)]);
            if (to[0] > 0.1) to[0] *= 0.85 + 0.2 * Math.sin(now / 45);
        }
        open = Ease(open, to[0], 0.42); wide = Ease(wide, to[1], 0.32);
        // arckifejezes: mosoly, szemoldok, tekintet, fejfordulas
        const tgt = {
            smile: think ? -0.2 : reach ? 0.35 : talking ? 0.45 : 0.9,
            browL: think ? -2.4 : talking && open > 0.5 ? -0.9 : 0,
            browR: think ? -0.6 : talking && open > 0.5 ? -0.9 : 0,
            lookX: reach ? -2 : think ? 1.3 : 0, lookY: reach ? -0.6 : think ? -1.4 : 0,
            turn: reach ? -2.6 : think ? 1.2 : talking ? Math.sin(now / 1500) * 0.8 : 0,
            tilt: (reach ? -5 : 0) + (think ? 6 : 0) + (talking ? Math.sin(now / 760) * 2.5 : 0),
            squint: !talking && !reach && !think ? 0.18 : 0,
        };
        const ke = Math.min(1, dt * 6);
        for (const k in ex) ex[k] = Ease(ex[k], tgt[k], ke);
        Mouth(open, wide, Math.max(-0.3, ex.smile * (1 - open)));
        head.setAttribute('transform', `rotate(${ex.tilt.toFixed(2)} 0 120)`);
        face.setAttribute('transform', `translate(${ex.turn.toFixed(2)} 0)`);
        fringe.setAttribute('transform', `translate(${(ex.turn * 0.4).toFixed(2)} 0)`);
        brows[0].setAttribute('transform', `translate(0 ${ex.browL.toFixed(2)})`);
        brows[1].setAttribute('transform', `translate(0 ${ex.browR.toFixed(2)})`);
        // pislogas
        if (blinkT < 0 && now > nextBlink) blinkT = now;
        let lid = 1;
        if (blinkT >= 0) { const k = (now - blinkT) / 90; lid = k < 1 ? 1 - k : k < 2 ? k - 1 : 1; if (k >= 2) { blinkT = -1; nextBlink = now + 2200 + Math.random() * 3200; } }
        const shut = Math.max(1 - lid, ex.squint);
        irises.forEach(e => e.setAttribute('transform', `translate(${ex.lookX.toFixed(2)} ${ex.lookY.toFixed(2)})`));
        lids.forEach(r => r.setAttribute('height', (8.6 * shut).toFixed(2)));
        lashes.forEach(l => l.setAttribute('transform', `translate(0 ${(shut * 4.6).toFixed(2)})`));
        bubble.setAttribute('opacity', think ? 1 : 0);
        requestAnimationFrame(Frame);
    }
    requestAnimationFrame(Frame);
    Clear();

    return {
        enter() { frozen = false; if (x > off) targetX = restX; },
        // nagy szinpad: a rajzolo reteg, a celpont, es azonnali beallas (ugraskor)
        ext: () => q('.lp-tch-ext'),
        aim(a) { aim = a; },
        stand(at = restX) { x = targetX = at; walkAmt = 0; },
        freeze(on) { frozen = on; if (on) { talk = null; think = false; } },
        speak(text, rate = 1) { talk = { text, pos: 0, t: performance.now(), rate }; },
        word(i) { if (talk) { talk.pos = i; talk.t = performance.now(); } },
        quiet() { talk = null; amp = null; },
        // sajat hangfelvetelnel a hangero mozgatja a szajat
        level(v, w = 0) { amp = v; ampW = w; talk = talk || { text: ' ', pos: 0, t: performance.now(), rate: 1 }; },
        think(on) { think = on; },
        write: Write,
        cup: Cup,
        point: Point,
        clear: Clear,
        restore: Restore,
        lineCount: () => lines.length,
        destroy() { alive = false; },
    };
}
