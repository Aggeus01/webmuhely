// Nagy tabla szeles kepernyon (#/summary): a mondatok egymas alatt, mint egy matematikai levezetes.
// Soronkent egy darab kerul hozza vagy cserelodik (piros); alul a dontő magyar kerdes, az igen es a nem aga.
// A 12 igeido egyszerre latszik, a tobbi fulon mindig az eppen tanult resz. A padlon egy pont mutatja, hol tartunk az idoben.
// Ugyanazt tudja, mint a kis tabla (js/teacher.js), ezert a hang lejatszoja (js/talk.js) ugyanugy vezerli.
import { createTeacher } from './teacher.js';
import { threeFrame, threeRow } from './threeart.js';

const W = 1600, H = 830, FLOOR = 726;
const BOARD = { x: 24, y: 24, w: 1262, h: 670 };
const INK = '#2b2226', NEW = '#b3122f', SOFT = '#74666b';
const FONT = '"Caveat", "Segoe Print", cursive', TEXT = 50, GAP = 23;    // GAP: ennyi hely van a + jel ket oldalan
const REST_X = 1446, STICK_FROM = 1000;   // a tanar vegig a tabla mellett all; ennel kozelebbi sorra palcaval, a tavolabbira kezzel mutat
const PLACES = { past: [240, 'mögöttem'], pres: [650, 'nálam'], will: [1060, 'előttem'] };
const ASK_Y = 574, ANSWERS_Y = [624, 670];
const SVG_NS = 'http://www.w3.org/2000/svg';
const ruler = document.createElement('canvas').getContext('2d');
const widthOf = (text, size = TEXT) => { ruler.font = `700 ${size}px ${FONT}`; return ruler.measureText(text).width; };

// ---------- a 12 igeido: ket oszlop, az ige es a vegzodes egymas ala esik, mint az irasbeli osszeadasnal ----------
const SLOT = 110, LINE_Y = [104, 176, 248, 356, 428, 500], COLUMN_X = [84, 676];
// cooked = cook + -ed: az ige vegzodese kulon darab
function verbPieces(cell) {
    return cell.parts.filter(p => p.col !== 'R').flatMap(p => {
        const ending = p.col === 'V' && p.x.match(/^(.+)(ed|ing)$/);
        return ending ? [ending[1], '-' + ending[2]] : [p.x];
    });
}
function tenseRows(walk) {
    const rows = walk.map(w => verbPieces(w.cell));
    return rows.map((words, i) => {
        const group = Math.floor(i / 3), mates = rows.slice(group * 3, group * 3 + 3);
        const verbAt = (r) => r.indexOf('cook'), slots = Math.max(...mates.map(verbAt));
        const x0 = COLUMN_X[group > 1 ? 1 : 0], before = i ? rows[i - 1] : words;
        return {
            y: LINE_Y[(group % 2) * 3 + i % 3], size: TEXT,
            pieces: words.map((word, n) => { const x = x0 + SLOT * (n + slots - verbAt(words)); return { word, fresh: !before.includes(word), x, plus: x - SLOT / 2 }; }),
        };
    });
}
// ---------- a tobbi ful: egy resz mondatai balrol egymas alatt, folottuk halvanyan az, amibol keszultek ----------
function partRows(walk, parts) {
    return walk.map(({ cell }, i) => {
        const part = parts.find(p => i <= p.to), count = part.to - part.from + 1, step = Math.min(116, 384 / Math.max(1, count - 1));
        const words = cell.parts.map(p => ({ word: p.x, fresh: p.on }));
        const full = words.reduce((sum, w) => sum + widthOf(w.word), 0) + (words.length - 1) * GAP * 2.6, size = Math.min(TEXT, TEXT * (BOARD.w - 110) / full);
        let x = BOARD.x + 50;
        return {
            y: 114 + (i - part.from) * step, size, from: cell.from,
            pieces: words.map(({ word, fresh }) => { const wide = widthOf(word, size), at = x + wide / 2, plus = x - GAP * 1.3; x += wide + GAP * 2.6; return { word, fresh, x: at, plus }; }),
        };
    });
}
function backdrop(id, timed) {
    const { x, y, w, h } = BOARD;
    return `<defs>
        <linearGradient id="${id}wall" x1="0" x2="1"><stop offset="0" stop-color="#f3dfe3"/><stop offset="1" stop-color="#fff"/></linearGradient>
        <linearGradient id="${id}floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a30f2d"/><stop offset="1" stop-color="#610313"/></linearGradient></defs>
      <rect width="${W}" height="${H}" fill="url(#${id}wall)"/>
      <image href="img/london.webp" x="1010" y="${FLOOR - 420}" width="700" height="520" opacity=".45" preserveAspectRatio="none"/>
      <rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="url(#${id}floor)"/>
      <rect x="${x - 12}" y="${y - 12}" width="${w + 24}" height="${h + 24}" rx="9" fill="#610313"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#fff"/>
      ${timed ? `<g stroke="#e9b9c2" stroke-width="4" fill="none" stroke-linecap="round"><path d="M70 762H1236M1222 751L1237 762L1222 773"/>${Object.values(PLACES).map(([px]) => `<path d="M${px} 752V772"/>`).join('')}</g>
      <g fill="#fff" font-size="27" font-weight="700" text-anchor="middle">${Object.values(PLACES).map(([px, name]) => `<text x="${px}" y="807">${name}</text>`).join('')}</g>` : ''}`;
}

// walk: a ful cellai sorban, parts: a reszei; tenses: ez a 12 igeido
export function createTenseBoard(el, { walk, parts, tenses }) {
    const timed = walk.some(w => PLACES[w.t]);
    const id = 'tb' + Math.random().toString(36).slice(2, 7), teacher = createTeacher(el, { stage: { W, H, back: backdrop(id, timed), scale: 2.1, ground: H - 16, rest: REST_X } });
    const layer = teacher.ext();
    const Add = (html) => { const g = document.createElementNS(SVG_NS, 'g'); g.innerHTML = html; layer.appendChild(g); return g; };
    const band = Add(`<rect height="66" rx="10" fill="#fbe9ec" opacity="0"/>`).firstChild;
    const dot = Add(timed ? '<circle cy="762" r="15" fill="#fff" stroke="#f2b632" stroke-width="6"/>' : '<circle/>').firstChild;
    const sheet = Add(''), extra = Add('');
    [sheet, extra].forEach(g => { g.setAttribute('font-family', FONT); g.setAttribute('font-weight', 700); });
    let rows = [], lines = [], current = 0, writing = null, dotX = (PLACES[walk[0].t] || PLACES.pres)[0], alive = true;

    const Reveal = (line, upTo) => line.forEach((g, n) => g.setAttribute('opacity', Math.max(0, Math.min(1, upTo - n)).toFixed(2)));
    // a sorok kirajzolasa: a sajat betutipus megerkezese utan ujra, mert akkor mas szelesek a szavak
    function Layout() {
        rows = tenses ? tenseRows(walk) : partRows(walk, parts);
        sheet.innerHTML = rows.map(row => `<g text-anchor="middle" font-size="${row.size}">${row.pieces.map((p, n) => `<g opacity="0">${n ? `<text x="${p.plus}" y="${row.y}" fill="${SOFT}" font-size="${row.size * 0.8}">+</text>` : row.from ? `<text x="${BOARD.x + 50}" y="${row.y - 57}" text-anchor="start" font-size="26" font-weight="600" fill="${SOFT}">${row.from}</text>` : ''}
            <text x="${p.x}" y="${row.y}" fill="${p.fresh ? NEW : INK}">${p.word}</text></g>`).join('')}</g>`).join('');
        lines = [...sheet.children].map(g => [...g.children]);
        Earlier();
    }
    // az elozo sorok kint vannak: a 12 igeidonel mind, mashol csak az ugyanabbol a reszbol valok
    function Earlier() {
        const from = tenses ? 0 : parts.find(p => current <= p.to).from;
        lines.forEach((line, k) => Reveal(line, k < current && k >= from ? line.length : 0));
    }
    const Aim = (piece) => {
        const x = piece.x + 46;
        teacher.aim({ x, y: rows[current].y - 14, mode: x > STICK_FROM ? 'stick' : 'point' });
    };
    const Text = (text, x, y, size, color, anchor = 'start') => {
        const fit = Math.min(size, size * (BOARD.w - 80) / widthOf(text, size));
        extra.insertAdjacentHTML('beforeend', `<text x="${x}" y="${y}" font-size="${fit}" fill="${color}" text-anchor="${anchor}">${text}</text>`);
    };
    function show(i) {
        current = i; writing = null;
        Earlier();
        extra.innerHTML = '';
        band.setAttribute('opacity', 0);
        teacher.aim(null);
    }
    // a szerkezet angol neve kis tablan a tanar feje folott, legfeljebb negy sorban
    function Poster(name) {
        const size = 40, width = 268, rows = [''];
        for (const word of name.split(' ')) { const next = `${rows.at(-1)} ${word}`.trim(); if (rows.at(-1) && widthOf(next, size) > width - 30) rows.push(word); else rows[rows.length - 1] = next; }
        const x = 1312, height = 66 + rows.length * 42;
        extra.insertAdjacentHTML('beforeend', `<g text-anchor="middle"><rect x="${x}" y="26" width="${width}" height="${height}" rx="8" fill="#fff" stroke="#610313" stroke-width="7"/>
            <text x="${x + width / 2}" y="62" font-size="27" fill="${SOFT}">angolul</text>${rows.map((row, n) => `<text x="${x + width / 2}" y="${100 + n * 42}" font-size="${Math.min(size, size * (width - 24) / widthOf(row, size))}" fill="${NEW}">${row}</text>`).join('')}</g>`);
    }
    // visszatekintes a tabla ures, jobb also reszen: "=" a kerdes es Anna vonala, "=0", "=1", "=2" egy-egy sor
    function Three(row) {
        if (!row) { extra.insertAdjacentHTML('beforeend', `<g class="three" transform="translate(676 236)">${threeFrame()}</g>`); return; }
        extra.querySelector('.three').insertAdjacentHTML('beforeend', threeRow(Number(row)));
        teacher.aim({ x: 1230, y: 236 + 150 + row * 112, mode: 'stick' });
    }
    function clear() { extra.innerHTML = ''; }
    // text: "#" a sor mondata, "?" a kerdes, "+" es "-" a ket ag, "!" az angol nev, "=" a visszatekintes; barmi mas megjegyzes (→) vagy gyakorlaskor a hiba kepletben
    function write(text, ms) {
        const { cell } = walk[current], left = BOARD.x + 50;
        if (text.startsWith('Most te')) return;
        if (text === '?') { clear(); Text(cell.ask.replace(/[{}]/g, ''), left, ASK_Y, 42, NEW); teacher.aim({ x: 900, y: ASK_Y, mode: 'point' }); return; }
        if (text === '+') { Text(`igen: ${cell.yes[0]}`, left, ANSWERS_Y[0], 38, INK); return; }
        if (text === '-') { Text(`nem: ${cell.no[2]}`, left, ANSWERS_Y[1], 38, SOFT); teacher.aim(null); return; }
        if (text[0] === '!') { Poster(text.slice(1)); return; }
        if (text[0] === '=') { Three(text.slice(1)); return; }
        if (text.includes('→')) { Text(text.replace(/\*/g, ''), left, ASK_Y, 40, SOFT); return; }
        if (text !== '#') { clear(); Text(text.replace(/\*/g, ''), left, 612, 54, NEW); return; }
        const row = rows[current], first = row.pieces[0], last = row.pieces.at(-1);
        const start = first.x - widthOf(first.word, row.size) / 2 - 16;
        band.setAttribute('x', start); band.setAttribute('y', row.y - 48); band.setAttribute('width', last.x + widthOf(last.word, row.size) / 2 + 16 - start);
        band.setAttribute('opacity', 1);
        writing = { start: performance.now(), time: Math.max(1400, ms || 0) };
    }
    function Frame(now) {
        if (!alive || !el.isConnected) return;
        const place = PLACES[walk[current].t];
        if (timed) {
            if (place) dotX += (place[0] - dotX) * 0.07;
            dot.setAttribute('cx', dotX.toFixed(1)); dot.setAttribute('opacity', place ? 1 : 0);
        }
        if (writing) {
            const row = rows[current], done = Math.max(0, now - writing.start) / writing.time * row.pieces.length;
            Reveal(lines[current], done * 1.4);
            Aim(done < row.pieces.length ? row.pieces[Math.floor(done)] : row.pieces.at(-1));
            if (done > row.pieces.length * 2) { writing = null; teacher.aim(null); }
        }
        requestAnimationFrame(Frame);
    }
    Layout();
    document.fonts?.load(`700 ${TEXT}px Caveat`).then(() => { if (!alive) return; Layout(); if (!writing && band.getAttribute('opacity') === '1') Reveal(lines[current], 99); });
    requestAnimationFrame(Frame);
    return { ...teacher, show, write, clear, restore() {}, point() {}, destroy() { alive = false; teacher.destroy(); } };
}
