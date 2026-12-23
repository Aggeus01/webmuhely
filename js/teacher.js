// Rajzolt tanar tablaval (SVG, ingyenes, a bongeszoben fut): besetal, beszed kozben mozog a szaja,
// odamegy a tablahoz, kezirassal felirja a lenyeget, bogret rajzol, ramutat egy sorra. Ha a hang megall, o is megall.
import { Shape } from './avatar.js';

const W = 640, H = 300;
const BOARD = { x: 16, y: 16, w: 440, h: 236 };
const LINE_Y = [58, 96, 134, 172, 210];
const REST_X = 560, ARM = 84, SHOULDER_Y = 132, SHOULDER_DX = -15;
const FONT = '"Caveat", "Segoe Print", "Comic Sans MS", cursive';

let fontAsked = false;
function LoadFont() {
    if (fontAsked) return;
    fontAsked = true;
    const l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Caveat:wght@600&display=swap';
    document.head.appendChild(l);
}

// *szo* = piros kiemeles a tablan
function Tspans(text) {
    const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return text.split(/(\*[^*]+\*)/).map(p => p.startsWith('*') && p.endsWith('*') && p.length > 2
        ? `<tspan fill="#d62f3a">${esc(p.slice(1, -1))}</tspan>` : esc(p)).join('');
}

function Scene(id) {
    return `<svg viewBox="0 0 ${W} ${H}" class="lp-tch-svg" aria-hidden="true">
      <defs>
        <linearGradient id="${id}wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4efe6"/><stop offset="1" stop-color="#e9e1d3"/></linearGradient>
        <linearGradient id="${id}skin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6d0ae"/><stop offset="1" stop-color="#e1a985"/></linearGradient>
        <linearGradient id="${id}hair" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6b4a33"/><stop offset="1" stop-color="#3b281c"/></linearGradient>
        <linearGradient id="${id}jacket" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4f7390"/><stop offset="1" stop-color="#3f5f78"/></linearGradient>
        <linearGradient id="${id}jacket2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3f5f78"/><stop offset="1" stop-color="#2f4a60"/></linearGradient>
        <linearGradient id="${id}pants" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a3f4a"/><stop offset="1" stop-color="#2a2e36"/></linearGradient>
        <linearGradient id="${id}pants2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a2e36"/><stop offset="1" stop-color="#20232a"/></linearGradient>
        <linearGradient id="${id}brd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2f5a46"/><stop offset="1" stop-color="#244a39"/></linearGradient>
      </defs>
      <rect width="${W}" height="${H}" fill="url(#${id}wall)"/>
      <rect y="262" width="${W}" height="38" fill="#c9a77c"/><rect y="262" width="${W}" height="3" fill="#b08d62"/>
      <rect x="${BOARD.x - 7}" y="${BOARD.y - 7}" width="${BOARD.w + 14}" height="${BOARD.h + 14}" rx="4" fill="#8a6a45"/>
      <rect x="${BOARD.x}" y="${BOARD.y}" width="${BOARD.w}" height="${BOARD.h}" fill="url(#${id}brd)"/>
      <rect x="${BOARD.x + 30}" y="${BOARD.y + BOARD.h + 4}" width="60" height="5" rx="2" fill="#efe9dd"/>
      <g class="lp-tch-board" font-family='${FONT}' font-weight="600" fill="#f5f2ea"></g>
      <g class="lp-tch-man" transform="translate(${W + 80} 0)">
        <ellipse cx="0" cy="263" rx="30" ry="4.5" fill="rgba(0,0,0,.18)"/>
        <g class="lp-tch-legs">
          <g class="lp-tch-leg2"><path d="M2 196 L14 196 L13 254 L4 254 Z" fill="url(#${id}pants2)"/><path d="M3 252 L15 252 C21 252 24 256 24 260 L3 261 Z" fill="#3b2a20"/></g>
          <g class="lp-tch-leg1"><path d="M-14 196 L-2 196 L-4 254 L-13 254 Z" fill="url(#${id}pants)"/><path d="M-14 252 L-3 252 C2 252 5 256 5 261 L-16 261 Z" fill="#4a3427"/></g>
        </g>
        <g class="lp-tch-upper">
          <g class="lp-tch-arm2"><path class="up" d="" stroke="url(#${id}jacket2)" stroke-width="11" stroke-linecap="round" fill="none"/><path class="lo" d="" stroke="#3c5a73" stroke-width="10" stroke-linecap="round" fill="none"/><ellipse class="hd" rx="5" ry="6" fill="#e9b892"/></g>
          <path d="M-20 128 C-24 150 -22 178 -18 200 L18 200 C22 178 24 150 20 128 C10 121 -10 121 -20 128 Z" fill="#dfe8f1"/>
          <path d="M-5 124 L0 134 L5 124 L3 200 L-3 200 Z" fill="#a33a3a"/>
          <path d="M-21 128 C-26 152 -24 180 -19 202 L-6 202 L-4 160 L-9 126 Z" fill="url(#${id}jacket)"/>
          <path d="M21 128 C26 152 24 180 19 202 L6 202 L4 160 L9 126 Z" fill="url(#${id}jacket2)"/>
          <path d="M-9 126 L-4 160 L-11 140 Z" fill="#2f4a60"/><path d="M9 126 L4 160 L11 140 Z" fill="#2f4a60"/>
          <rect x="-18" y="194" width="36" height="5" fill="#2b2b2b"/><rect x="-3" y="194" width="6" height="5" fill="#b9a57a"/>
          <g class="lp-tch-head"><g transform="translate(0 119) scale(1.14) translate(0 -112)">
            <path d="M-5.5 104 L5.5 104 L6 124 C2 127 -2 127 -6 124 Z" fill="#dba67f"/>
            <ellipse cx="-14.5" cy="90" rx="3" ry="5" fill="#e3ad87"/><ellipse cx="14.5" cy="90" rx="3" ry="5" fill="#e3ad87"/>
            <path d="M-14 84 C-14 68 -8 62 0 62 C8 62 14 68 14 84 C14 98 9 109 0 110 C-9 109 -14 98 -14 84 Z" fill="url(#${id}skin)"/>
            <path d="M-11 100 C-7 108 7 108 11 100 C9 106 5 110 0 110 C-5 110 -9 106 -11 100 Z" fill="rgba(90,60,40,.14)"/>
            <path d="M-15 82 C-17 64 -6 56 2 57 C12 57 17 65 15 82 C14 74 12 70 8 68 C2 71 -6 70 -11 68 C-13 72 -14 76 -15 82 Z" fill="url(#${id}hair)"/>
            <path d="M-6 61 C-1 59 6 60 9 63" stroke="#7a5a42" stroke-width="1.2" fill="none" opacity=".7"/>
            <path class="lp-tch-brow" d="M-10.5 77.5 Q-7 75.5 -3 77" stroke="#3e2b1f" stroke-width="1.8" fill="none" stroke-linecap="round"/>
            <path class="lp-tch-brow" d="M3 77 Q7 75.5 10.5 77.5" stroke="#3e2b1f" stroke-width="1.8" fill="none" stroke-linecap="round"/>
            <g class="lp-tch-eyes">
              <g class="lp-tch-eye"><ellipse cx="-6.5" cy="82.5" rx="3.3" ry="2.2" fill="#fff"/><circle class="ir" cx="-6.5" cy="82.5" r="1.6" fill="#5a7a4a"/><circle class="ir" cx="-6.5" cy="82.5" r=".8" fill="#111"/></g>
              <g class="lp-tch-eye"><ellipse cx="6.5" cy="82.5" rx="3.3" ry="2.2" fill="#fff"/><circle class="ir" cx="6.5" cy="82.5" r="1.6" fill="#5a7a4a"/><circle class="ir" cx="6.5" cy="82.5" r=".8" fill="#111"/></g>
              <rect class="lp-tch-lid" x="-10.5" y="79.5" width="8" height="0" fill="#e3ad87"/><rect class="lp-tch-lid" x="2.5" y="79.5" width="8" height="0" fill="#e3ad87"/>
            </g>
            <g fill="none" stroke="#2d2d2d" stroke-width=".9" opacity=".85"><rect x="-11" y="79" width="9" height="7" rx="2.5"/><rect x="2" y="79" width="9" height="7" rx="2.5"/><path d="M-2 82 Q0 81 2 82"/></g>
            <path d="M0 84 C-0.5 89 -2.2 92 -2.4 93.5 C-1 94.6 1 94.6 2.2 93.6" stroke="#c48a66" stroke-width="1.1" fill="none" stroke-linecap="round"/>
            <g class="lp-tch-mouth"><path class="cav" d="" fill="#6e2a2a"/><path class="lip" d="" fill="#c0716a"/></g>
            <g class="lp-tch-bubble" opacity="0"><circle cx="26" cy="54" r="11" fill="#fff" stroke="#ccc"/><circle cx="17" cy="66" r="2.6" fill="#fff" stroke="#ccc"/><text x="26" y="59.5" text-anchor="middle" font-size="15" font-weight="700" fill="#d62f3a">?</text></g>
          </g></g>
          <g class="lp-tch-arm"><path class="up" d="" stroke="url(#${id}jacket)" stroke-width="11" stroke-linecap="round" fill="none"/><path class="lo" d="" stroke="#46677f" stroke-width="10" stroke-linecap="round" fill="none"/><ellipse class="hd" rx="5" ry="6" fill="#efc39e"/><rect class="lp-tch-pen" x="-1.5" y="-12" width="3.5" height="11" rx="1.5" fill="#f5f2ea"/></g>
        </g>
      </g>
    </svg>`;
}

export function createTeacher(el, { title = '' } = {}) {
    LoadFont();
    const id = 'tc' + Math.random().toString(36).slice(2, 7);
    el.innerHTML = `<div class="lp-tch">${Scene(id)}</div>`;
    const svg = el.querySelector('svg'), q = s => svg.querySelector(s);
    const man = q('.lp-tch-man'), arm = q('.lp-tch-arm'), head = q('.lp-tch-head'), mouth = q('.lp-tch-mouth');
    const leg1 = q('.lp-tch-leg1'), leg2 = q('.lp-tch-leg2'), board = q('.lp-tch-board'), bubble = q('.lp-tch-bubble'), pen = q('.lp-tch-pen');
    const arm2 = q('.lp-tch-arm2'), eyes = [...svg.querySelectorAll('.lp-tch-eye .ir')], lids = [...svg.querySelectorAll('.lp-tch-lid')];
    const cav = q('.lp-tch-mouth .cav'), lip = q('.lp-tch-mouth .lip'), brows = [...svg.querySelectorAll('.lp-tch-brow')];
    // ket izuletes kar: a kez celpontjabol szamolja a konyok helyet
    const UP = 40, LO = 44;
    const Arm = (g, sx, sy, hx, hy, elbowDown = 1) => {
        let dx = hx - sx, dy = hy - sy, d = Math.hypot(dx, dy);
        const max = UP + LO - 0.5;
        if (d > max) { hx = sx + dx / d * max; hy = sy + dy / d * max; dx = hx - sx; dy = hy - sy; d = max; }
        d = Math.max(d, 8);
        const a = Math.atan2(dy, dx), cb = Math.max(-1, Math.min(1, (UP * UP + d * d - LO * LO) / (2 * UP * d)));
        const b = Math.acos(cb);
        const e1 = [sx + Math.cos(a + b) * UP, sy + Math.sin(a + b) * UP], e2 = [sx + Math.cos(a - b) * UP, sy + Math.sin(a - b) * UP];
        const e = elbowDown === 0 ? ((e1[0] - e2[0]) * Math.sign(sx || 1) > 0 ? e1 : e2) : ((e1[1] - e2[1]) * elbowDown > 0 ? e1 : e2);
        g.querySelector('.up').setAttribute('d', `M${sx.toFixed(1)} ${sy.toFixed(1)} L${e[0].toFixed(1)} ${e[1].toFixed(1)}`);
        g.querySelector('.lo').setAttribute('d', `M${e[0].toFixed(1)} ${e[1].toFixed(1)} L${hx.toFixed(1)} ${hy.toFixed(1)}`);
        const ang = Math.atan2(hy - e[1], hx - e[0]) * 180 / Math.PI;
        g.querySelector('.hd').setAttribute('transform', `translate(${hx.toFixed(1)} ${hy.toFixed(1)}) rotate(${(ang - 90).toFixed(1)})`);
        const pn = g.querySelector('.lp-tch-pen');
        if (pn) pn.setAttribute('transform', `translate(${hx.toFixed(1)} ${hy.toFixed(1)}) rotate(${(ang + 90).toFixed(1)})`);
    };
    let hand = [-21, 212], handT = [-21, 212], hand2 = [21, 212];

    let x = W + 80, targetX = W + 80, walkPhase = 0, alive = true, frozen = true;
    let amp = null, open = 0, wide = 1, talk = null, think = false;
    let lines = [], writing = null, queue = Promise.resolve(), pointing = null, gen = 0;
    let nextBlink = performance.now() + 2000, blinkT = -1, last = performance.now();

    // a tabla elso sora: a lecke cime
    const Line = (i, text, cls = '') => {
        const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        const cid = `${id}c${i}_${gen}`;
        g.innerHTML = `<clipPath id="${cid}"><rect x="0" y="${LINE_Y[i] - 34}" width="0" height="46"/></clipPath>
            <text x="${BOARD.x + 22}" y="${LINE_Y[i]}" font-size="${i === 0 && cls === 'title' ? 30 : 27}" clip-path="url(#${cid})" ${cls === 'title' ? 'fill="#ffe08a"' : ''}>${Tspans(text)}</text>`;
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
        list.forEach(c => { if (c.clr) { Clear(); return; } if (c.cup) { if (cups < CUP_X.length) CupSet(CupEl(cups++, c.cup, c.text), 1); return; } if (lines.length >= LINE_Y.length) Clear(); const ln = Line(lines.length, c.text); ln.rect.setAttribute('width', BOARD.x + BOARD.w); lines.push(ln); });
    }
    function Write(text, ms, isTitle = false) {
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

    function Mouth(o, w) {
        const cx = 0, cy = 99.5, hw = 4.6 * w;
        const top = cy - 0.6 - o * 1.4, bot = cy + 0.6 + o * 5;
        const c = `M${cx - hw} ${cy} Q${cx} ${top - 0.6} ${cx + hw} ${cy} Q${cx} ${bot + 1} ${cx - hw} ${cy} Z`;
        cav.setAttribute('d', c);
        lip.setAttribute('d', `M${cx - hw - 0.6} ${cy} Q${cx - hw / 2} ${top - 1.6} ${cx} ${top - 0.8} Q${cx + hw / 2} ${top - 1.6} ${cx + hw + 0.6} ${cy} Q${cx} ${top + 0.4} ${cx - hw - 0.6} ${cy} Z M${cx - hw - 0.6} ${cy} Q${cx} ${bot + 1.2} ${cx + hw + 0.6} ${cy} Q${cx} ${bot + 3.6} ${cx - hw - 0.6} ${cy} Z`);
    }

    function Frame(now) {
        if (!alive) return;
        if (!document.body.contains(el)) { alive = false; return; }
        const dt = Math.min(0.05, (now - last) / 1000); last = now;
        let reach = null; // a toll / mutatoujj celpontja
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
                    reach = [px, LINE_Y[writing.i] - 8];
                    if (writing.done >= 1) { const r = writing.res; writing = null; r(); }
                }
            } else if (pointing && now < pointing.until && lines[pointing.i]) {
                const ln = lines[pointing.i];
                reach = [BOARD.x + 22 + Width(ln) + 6, LINE_Y[pointing.i] - 8];
            } else pointing = null;
        }
        // hova alljon: a celpont jobb oldalara, hogy a karja elerje
        if (reach) {
            const dy = reach[1] - SHOULDER_Y;
            const dx = Math.sqrt(Math.max(0, ARM * ARM * 0.92 - dy * dy)) || 20;
            targetX = reach[0] + dx - SHOULDER_DX;
        } else if (targetX < W) targetX = REST_X;
        if (!frozen || targetX > W) {
            const d = targetX - x, sp = (writing ? 340 : 230) * dt;
            if (Math.abs(d) > 0.5) { x += Math.sign(d) * Math.min(Math.abs(d), sp); walkPhase += dt * 9; }
            else walkPhase *= 0.85;
        }
        const moving = Math.abs(targetX - x) > 1.5;
        const swing = moving ? Math.sin(walkPhase) * 16 : 0;
        leg1.setAttribute('transform', `rotate(${swing.toFixed(1)} -8 198)`);
        leg2.setAttribute('transform', `rotate(${(-swing).toFixed(1)} 8 198)`);
        const bob = moving ? Math.abs(Math.sin(walkPhase)) * -3 : Math.sin(now / 600) * 0.8;
        man.setAttribute('transform', `translate(${x.toFixed(1)} ${bob.toFixed(1)})`);
        // kar: a celpont fele, kulonben lelog, beszed kozben neha gesztikulal
        // kar: a kez a celpont fele, kulonben lelog, beszed kozben gesztikulal
        if (reach) { handT = [reach[0] - x, reach[1] - bob]; pen.setAttribute('opacity', writing ? 1 : 0); }
        else {
            const gest = talk && !frozen;
            handT = gest ? [-30 + Math.sin(now / 520) * 4, 178 + Math.sin(now / 380) * 6] : [-21, 212];
            pen.setAttribute('opacity', 0);
        }
        const k = Math.min(1, dt * (reach ? 14 : 8));
        hand[0] += (handT[0] - hand[0]) * k; hand[1] += (handT[1] - hand[1]) * k;
        Arm(arm, SHOULDER_DX, SHOULDER_Y, hand[0], hand[1], reach ? 1 : 0);
        const g2 = talk && !frozen && !reach ? Math.sin(now / 430) : 0;
        const h2t = g2 ? [30 + g2 * 3, 180 + g2 * 6] : [21, 212];
        hand2[0] += (h2t[0] - hand2[0]) * Math.min(1, dt * 6); hand2[1] += (h2t[1] - hand2[1]) * Math.min(1, dt * 6);
        Arm(arm2, 15, 133, hand2[0], hand2[1], 0);
        // szaj
        let to = [0.03, 1];
        if (amp !== null && !frozen) {
            to = amp > 0.02 ? [Math.min(1, amp * 5), 0.95 + 0.15 * Math.sin(now / 90)] : [0.03, 1];
        } else if (talk && !frozen) {
            const pos = talk.pos + (now - talk.t) / 1000 * 13 * talk.rate;
            to = pos >= talk.text.length ? [0.03, 1] : Shape(talk.text[Math.floor(pos)]);
            if (to[0] > 0.1) to[0] *= 0.8 + 0.25 * Math.sin(now / 45);
        }
        open += (to[0] - open) * 0.4; wide += (to[1] - wide) * 0.3;
        Mouth(open, wide);
        // fej: a tabla fele nez, ha ir; pislog
        const tilt = (reach ? -6 : 0) + (talk && !frozen ? Math.sin(now / 700) * 3 : 0) + (think ? 6 : 0);
        head.setAttribute('transform', `rotate(${tilt.toFixed(1)} 0 112)`);
        brows.forEach(b => b.setAttribute('transform', `translate(0 ${(think ? -1.2 : talk && open > 0.5 ? -0.6 : 0).toFixed(2)})`));
        const look = reach ? -2 : think ? 1.5 : 0;
        if (blinkT < 0 && now > nextBlink) blinkT = now;
        let lid = 1;
        if (blinkT >= 0) { const k = (now - blinkT) / 110; lid = k < 1 ? 1 - k : k < 2 ? k - 1 : 1; if (k >= 2) { blinkT = -1; nextBlink = now + 2500 + Math.random() * 3000; } }
        eyes.forEach(e => e.setAttribute('transform', `translate(${(look * 0.6).toFixed(2)} ${think ? -0.8 : 0})`));
        lids.forEach(r => r.setAttribute('height', (5 * (1 - lid)).toFixed(2)));
        bubble.setAttribute('opacity', think ? 1 : 0);
        requestAnimationFrame(Frame);
    }
    requestAnimationFrame(Frame);
    Clear();

    return {
        enter() { frozen = false; if (x > W) targetX = REST_X; },
        freeze(on) { frozen = on; if (on) { talk = null; think = false; } },
        speak(text, rate = 1) { talk = { text, pos: 0, t: performance.now(), rate }; },
        word(i) { if (talk) { talk.pos = i; talk.t = performance.now(); } },
        quiet() { talk = null; amp = null; },
        // sajat hangfelvetelnel a hangero mozgatja a szajat
        level(v) { amp = v; talk = talk || { text: ' ', pos: 0, t: performance.now(), rate: 1 }; },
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
