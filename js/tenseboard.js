// Nagy tabla szeles kepernyon (#/summary, 1. Igy epul fel): a 12 igeido egymas alatt, mint egy matematikai levezetes.
// Soronkent egy darab kerul hozza vagy cserelodik (piros). A padlon egy pont mutatja, hol tartunk az idoben.
// Ugyanazt tudja, mint a kis tabla (js/teacher.js), ezert a hang lejatszoja (js/talk.js) ugyanugy vezerli.
import { createTeacher } from './teacher.js';

const W = 1600, H = 700;
const BOARD = { x: 24, y: 24, w: 1262, h: 540 };
const INK = '#2b2226', NEW = '#b3122f', SOFT = '#8b7d81';
const TEXT = 50, SLOT = 110, REST_X = 1446, STICK_FROM = 1000;   // a tanar vegig a tabla mellett all; ennel kozelebbi sorra palcaval, a tavolabbira kezzel mutat
const LINE_Y = [104, 176, 248, 356, 428, 500], NOTE_Y = 302;   // egy oszlopban ket haromsoros csoport
const COLUMN_X = [84, 676];                                     // a masodik ket csoport a jobb oszlopba kerul
const PLACES = { past: [240, 'mögöttem'], pres: [650, 'nálam'], will: [1060, 'előttem'] };
const SVG_NS = 'http://www.w3.org/2000/svg';

// cooked = cook + -ed: az ige vegzodese kulon darab
function pieces(cell) {
    return cell.parts.filter(p => p.col !== 'R').flatMap(p => {
        const ending = p.col === 'V' && p.x.match(/^(.+)(ed|ing)$/);
        return ending ? [ending[1], '-' + ending[2]] : [p.x];
    });
}
// a sorok helye: mint az irasbeli osszeadasnal, az ige es a vegzodes egymas ala esik, a tobbi balra no
function layout(walk) {
    const rows = walk.map(w => pieces(w.cell));
    return rows.map((words, i) => {
        const group = Math.floor(i / 3), mates = rows.slice(group * 3, group * 3 + 3);
        const verbAt = (r) => r.indexOf('cook'), slots = Math.max(...mates.map(verbAt));
        const x0 = COLUMN_X[group > 1 ? 1 : 0], before = i ? rows[i - 1] : words;
        return {
            y: LINE_Y[(group % 2) * 3 + i % 3],
            pieces: words.map((word, n) => ({ word, fresh: !before.includes(word), x: x0 + SLOT * (n + slots - verbAt(words)) })),
        };
    });
}
function backdrop(id) {
    const { x, y, w, h } = BOARD, floor = 596;
    return `<defs>
        <linearGradient id="${id}wall" x1="0" x2="1"><stop offset="0" stop-color="#f3dfe3"/><stop offset="1" stop-color="#fff"/></linearGradient>
        <linearGradient id="${id}floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a30f2d"/><stop offset="1" stop-color="#610313"/></linearGradient></defs>
      <rect width="${W}" height="${H}" fill="url(#${id}wall)"/>
      <image href="img/london.webp" x="1010" y="${floor - 420}" width="700" height="520" opacity=".45" preserveAspectRatio="none"/>
      <rect y="${floor}" width="${W}" height="${H - floor}" fill="url(#${id}floor)"/>
      <rect x="${x - 12}" y="${y - 12}" width="${w + 24}" height="${h + 24}" rx="9" fill="#610313"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#fff"/>
      <g stroke="#e9b9c2" stroke-width="4" fill="none" stroke-linecap="round"><path d="M70 632H1236M1222 621L1237 632L1222 643"/>${Object.values(PLACES).map(([px]) => `<path d="M${px} 622V642"/>`).join('')}</g>
      <g fill="#fff" font-size="27" font-weight="700" text-anchor="middle">${Object.values(PLACES).map(([px, name]) => `<text x="${px}" y="677">${name}</text>`).join('')}</g>`;
}

export function createTenseBoard(el, walk) {
    const id = 'tb' + Math.random().toString(36).slice(2, 7), rows = layout(walk);
    const teacher = createTeacher(el, { stage: { W, H, back: backdrop(id), scale: 1.85, ground: 684, rest: REST_X } });
    const layer = teacher.ext();
    const Add = (html) => { const g = document.createElementNS(SVG_NS, 'g'); g.innerHTML = html; layer.appendChild(g); return g; };
    const band = Add(`<rect height="66" rx="10" fill="#fbe9ec" opacity="0"/>`).firstChild;
    const dot = Add('<circle cy="632" r="15" fill="#fff" stroke="#f2b632" stroke-width="6"/>').firstChild;
    const lines = rows.map((row) => {
        const g = Add(row.pieces.map((p, n) => `<g opacity="0">${n ? `<text x="${p.x - SLOT / 2}" y="${row.y}" fill="${SOFT}" font-size="40">+</text>` : ''}
            <text x="${p.x}" y="${row.y}" fill="${p.fresh ? NEW : INK}">${p.word}</text></g>`).join(''));
        g.setAttribute('font-family', '"Caveat", "Segoe Print", cursive'); g.setAttribute('font-weight', 700); g.setAttribute('font-size', TEXT); g.setAttribute('text-anchor', 'middle');
        return [...g.children];
    });
    const note = Add(`<text y="${NOTE_Y}" text-anchor="end" font-family='"Caveat", "Segoe Print", cursive' font-weight="600" font-size="36" fill="${SOFT}"></text>`).firstChild;
    let current = 0, writing = null, dotX = PLACES[walk[0].t][0], alive = true;

    const Reveal = (line, upTo) => line.forEach((g, n) => g.setAttribute('opacity', Math.max(0, Math.min(1, upTo - n)).toFixed(2)));
    const Aim = (piece) => {
        const x = piece.x + 46;
        teacher.aim({ x, y: rows[current].y - 14, mode: x > STICK_FROM ? 'stick' : 'point' });
    };
    // az elozo sorok kint vannak, a mostani meg nincs
    function show(i) {
        current = i; writing = null;
        lines.forEach((line, k) => Reveal(line, k < i ? line.length : 0));
        note.textContent = '';
        band.setAttribute('opacity', 0);
        teacher.aim(null);
    }
    function write(text, ms) {
        const row = rows[current];
        if (text.startsWith('Most te')) return;     // ide csak a levezetes kerul, meg ami hozza tartozik
        if (text.includes('→') || !text.startsWith('I ')) {     // megjegyzes a sor alatt, vagy gyakorlaskor a hiba kepletben
            const about = text.includes('→');
            note.textContent = text.replace(/\*/g, '');
            note.setAttribute('x', about ? row.pieces.at(-1).x + 40 : BOARD.x + BOARD.w - 40);
            note.setAttribute('fill', about ? SOFT : NEW); note.setAttribute('font-size', about ? 36 : 48);
            return;
        }
        band.setAttribute('x', row.pieces[0].x - 34); band.setAttribute('y', row.y - 48); band.setAttribute('width', row.pieces.at(-1).x - row.pieces[0].x + 84);
        band.setAttribute('opacity', 1);
        writing = { start: performance.now(), time: Math.max(1400, ms || 0) };
    }
    function Frame(now) {
        if (!alive || !el.isConnected) return;
        const target = PLACES[walk[current].t][0];
        dotX += (target - dotX) * 0.07;
        dot.setAttribute('cx', dotX.toFixed(1));
        if (writing) {
            const row = rows[current], done = Math.max(0, now - writing.start) / writing.time * row.pieces.length;
            Reveal(lines[current], done * 1.4);
            Aim(done < row.pieces.length ? row.pieces[Math.floor(done)] : row.pieces.at(-1));
            if (done > row.pieces.length * 2) { writing = null; teacher.aim(null); }
        }
        requestAnimationFrame(Frame);
    }
    show(0);
    requestAnimationFrame(Frame);
    return { ...teacher, show, write, restore() {}, clear() {}, point() {}, destroy() { alive = false; teacher.destroy(); } };
}
