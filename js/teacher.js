// Rajzolt tanar tablaval (SVG, ingyenes, a bongeszoben fut): besetal, beszed kozben mozog a szaja,
// odamegy a tablahoz, kezirassal felirja a lenyeget, bogret rajzol, ramutat egy sorra. Ha a hang megall, o is megall.
import { Shape } from './avatar.js';

const W = 640, H = 300;
const BOARD = { x: 16, y: 16, w: 440, h: 236 };
const LINE_Y = [58, 96, 134, 172, 210];
const REST_X = 560, ARM = 86, SHOULDER_Y = 132, SHOULDER_DX = -14;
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
        <linearGradient id="${id}brd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2f5a46"/><stop offset="1" stop-color="#244a39"/></linearGradient>
      </defs>
      <rect width="${W}" height="${H}" fill="url(#${id}wall)"/>
      <rect y="262" width="${W}" height="38" fill="#c9a77c"/><rect y="262" width="${W}" height="3" fill="#b08d62"/>
      <rect x="${BOARD.x - 7}" y="${BOARD.y - 7}" width="${BOARD.w + 14}" height="${BOARD.h + 14}" rx="4" fill="#8a6a45"/>
      <rect x="${BOARD.x}" y="${BOARD.y}" width="${BOARD.w}" height="${BOARD.h}" fill="url(#${id}brd)"/>
      <rect x="${BOARD.x + 30}" y="${BOARD.y + BOARD.h + 4}" width="60" height="5" rx="2" fill="#efe9dd"/>
      <g class="lp-tch-board" font-family='${FONT}' font-weight="600" fill="#f5f2ea"></g>
      <g class="lp-tch-man" transform="translate(${W + 80} 0)">
        <g class="lp-tch-legs">
          <path class="lp-tch-leg1" d="M-8 196 L-10 262" stroke="#2e3a4f" stroke-width="15" stroke-linecap="round"/>
          <path class="lp-tch-leg2" d="M8 196 L10 262" stroke="#26324a" stroke-width="15" stroke-linecap="round"/>
        </g>
        <g class="lp-tch-upper">
          <path d="M-26 132 C-30 160 -26 186 -20 202 L20 202 C26 186 30 160 26 132 C18 122 -18 122 -26 132 Z" fill="#b8483f"/>
          <path d="M-8 126 L0 146 L8 126 Z" fill="#f4efe6"/>
          <path class="lp-tch-arm2" d="M18 134 L24 196" stroke="#a63f37" stroke-width="12" stroke-linecap="round"/>
          <circle class="lp-tch-hand2" cx="24" cy="198" r="6.5" fill="#efc39e"/>
          <g class="lp-tch-head">
            <rect x="-6" y="108" width="12" height="16" fill="#e0ad86"/>
            <ellipse cx="0" cy="92" rx="21" ry="24" fill="#efc39e"/>
            <path d="M-22 88 C-24 64 -6 60 2 62 C16 60 26 70 22 90 C18 78 10 74 -2 74 C-12 74 -18 80 -22 88 Z" fill="#4a3324"/>
            <ellipse cx="-21" cy="94" rx="4" ry="6" fill="#e0ad86"/>
            <path d="M-15 80 Q-10 77 -4 80" stroke="#4a3324" stroke-width="2.2" fill="none" stroke-linecap="round"/>
            <path d="M5 80 Q10 77 15 80" stroke="#4a3324" stroke-width="2.2" fill="none" stroke-linecap="round"/>
            <g class="lp-tch-eyes"><ellipse class="lp-tch-eye" cx="-9" cy="88" rx="2.6" ry="3" fill="#2a2a2a"/><ellipse class="lp-tch-eye" cx="10" cy="88" rx="2.6" ry="3" fill="#2a2a2a"/></g>
            <g fill="none" stroke="#333" stroke-width="1.4"><circle cx="-9" cy="88" r="6"/><circle cx="10" cy="88" r="6"/><path d="M-3 88 L4 88"/></g>
            <path d="M0 92 Q-3 99 1 100" stroke="#c98e68" stroke-width="1.6" fill="none" stroke-linecap="round"/>
            <path class="lp-tch-mouth" d="" fill="#7a2a2a" stroke="#a5504a" stroke-width="1.2"/>
            <g class="lp-tch-bubble" opacity="0"><circle cx="30" cy="58" r="12" fill="#fff" stroke="#ccc"/><circle cx="20" cy="72" r="3" fill="#fff" stroke="#ccc"/><text x="30" y="64" text-anchor="middle" font-size="16" font-weight="700" fill="#d62f3a">?</text></g>
          </g>
          <g class="lp-tch-arm">
            <path d="M0 0 L${ARM} 0" stroke="#b8483f" stroke-width="12" stroke-linecap="round"/>
            <circle cx="${ARM + 2}" cy="0" r="6.5" fill="#efc39e"/>
            <rect class="lp-tch-pen" x="${ARM + 4}" y="-2.5" width="14" height="5" rx="2" fill="#f5f2ea"/>
          </g>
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
    const arm2 = q('.lp-tch-arm2'), hand2 = q('.lp-tch-hand2'), eyes = [...svg.querySelectorAll('.lp-tch-eye')];

    let x = W + 80, targetX = W + 80, walkPhase = 0, alive = true, frozen = true;
    let amp = null, armAng = 95, armTarget = 95, open = 0, wide = 1, talk = null, think = false;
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
        const cx = 0, cy = 104, hw = 7 * w;
        const top = cy - o * 2, bot = cy + 1 + o * 7;
        mouth.setAttribute('d', `M${cx - hw} ${cy} Q${cx} ${top - 1} ${cx + hw} ${cy} Q${cx} ${bot + 2} ${cx - hw} ${cy} Z`);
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
        leg1.setAttribute('transform', `rotate(${swing.toFixed(1)} -8 196)`);
        leg2.setAttribute('transform', `rotate(${(-swing).toFixed(1)} 8 196)`);
        const bob = moving ? Math.abs(Math.sin(walkPhase)) * -3 : Math.sin(now / 600) * 0.8;
        man.setAttribute('transform', `translate(${x.toFixed(1)} ${bob.toFixed(1)})`);
        // kar: a celpont fele, kulonben lelog, beszed kozben neha gesztikulal
        if (reach) {
            const sx = x + SHOULDER_DX, sy = SHOULDER_Y + bob;
            armTarget = Math.atan2(reach[1] - sy, reach[0] - sx) * 180 / Math.PI;
            pen.setAttribute('opacity', writing ? 1 : 0);
        } else {
            armTarget = talk && !frozen ? 120 + Math.sin(now / 520) * 18 : 98;
            pen.setAttribute('opacity', 0);
        }
        armAng += (armTarget - armAng) * Math.min(1, dt * 10);
        arm.setAttribute('transform', `translate(${SHOULDER_DX} ${SHOULDER_Y}) rotate(${armAng.toFixed(1)})`);
        const g2 = talk && !frozen && !reach ? Math.sin(now / 430) * 10 : 0;
        arm2.setAttribute('transform', `rotate(${(-g2).toFixed(1)} 18 134)`); hand2.setAttribute('transform', `rotate(${(-g2).toFixed(1)} 18 134)`);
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
        head.setAttribute('transform', `rotate(${tilt.toFixed(1)} 0 118)`);
        const look = reach ? -2 : think ? 1.5 : 0;
        if (blinkT < 0 && now > nextBlink) blinkT = now;
        let lid = 1;
        if (blinkT >= 0) { const k = (now - blinkT) / 110; lid = k < 1 ? 1 - k : k < 2 ? k - 1 : 1; if (k >= 2) { blinkT = -1; nextBlink = now + 2500 + Math.random() * 3000; } }
        eyes.forEach(e => { e.setAttribute('ry', (3 * Math.max(0.1, lid)).toFixed(2)); e.setAttribute('transform', `translate(${look} ${think ? -1.5 : 0})`); });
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
