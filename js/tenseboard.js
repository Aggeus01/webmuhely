// Nagy tabla szeles kepernyon (#/summary): a mondatok egymas alatt, mint egy matematikai levezetes.
// Soronkent egy darab kerul hozza vagy cserelodik: ez az ido szinet kapja, ahol nincs ido, ott pirosat; alul a dontő magyar kerdes, az igen es a nem aga.
// A 12 igeido egyszerre latszik, a tobbi fulon mindig az eppen tanult resz. A padlon egy pont mutatja, hol tartunk az idoben.
// Ugyanazt tudja, mint a kis tabla (js/teacher.js), ezert a hang lejatszoja (js/talk.js) ugyanugy vezerli.
import { createTeacher } from './teacher.js';
import { BE_FORMS, objectOf } from './data/gramsum_be.js';
import { FUTURE, FUTURE_TITLE } from './data/gramsum_future.js';
import { threeFrame, threeRow } from './threeart.js';
import { cellTime, timeColor, timeOf } from './timecolors.js';
import { ROLES, roleColor, rolesOf } from './data/sentence_roles.js';

const W = 1600, H = 830, FLOOR = 726;
const BOARD = { x: 24, y: 24, w: 1262, h: 670 };
const INK = '#2b2226', NEW = '#b3122f', SOFT = '#74666b';
const FONT = '"Caveat", "Segoe Print", cursive', TEXT = 50, GAP = 23;    // GAP: ennyi hely van a + jel ket oldalan
const REST_X = 1446, STICK_FROM = 1000;   // a tanar vegig a tabla mellett all; ennel kozelebbi sorra palcaval, a tavolabbira kezzel mutat
const PLACES = { past: [240, 'mögöttem'], pres: [650, 'nálam'], will: [1060, 'előttem'] };
const ASK_Y = 556, ANSWERS_Y = [602, 646], NOTES_Y = [568, 610, 650];
const SVG_NS = 'http://www.w3.org/2000/svg';
const ruler = document.createElement('canvas').getContext('2d');
const widthOf = (text, size = TEXT) => { ruler.font = `700 ${size}px ${FONT}`; return ruler.measureText(text).width; };

// ---------- a 12 igeido: ket oszlop, az ige es a vegzodes egymas ala esik, mint az irasbeli osszeadasnal ----------
const SLOT = 110, LINE_Y = [104, 176, 248, 356, 428, 500], COLUMN_X = [98, 676];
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
            y: LINE_Y[(group % 2) * 3 + i % 3], size: TEXT, number: { n: i + 1, x: x0 - 34 },
            pieces: words.map((word, n) => { const x = x0 + SLOT * (n + slots - verbAt(words)); return { word, fresh: !before.includes(word), timed: n > 0 && (word !== 'cook' || words.length === 2), x, plus: x - SLOT / 2 }; }),
        };
    });
}
// ---------- a tobbi ful: egy resz mondatai balrol egymas alatt, folottuk halvanyan az, amibol keszultek ----------
function partRows(walk, parts) {
    return walk.map(({ key, cell }, i) => {
        const roles = rolesOf(key);
        const part = parts.find(p => i <= p.to), count = part.to - part.from + 1, step = Math.min(count > 3 ? 116 : 130, 384 / Math.max(1, count - 1));
        const words = cell.parts.map((p, n) => ({ word: p.x, fresh: p.on, role: roles?.[n] }));
        const full = words.reduce((sum, w) => sum + widthOf(w.word), 0) + (words.length - 1) * GAP * 2.6, size = Math.min(TEXT, TEXT * (BOARD.w - 110) / full);
        let x = BOARD.x + 50;
        return {
            y: 114 + (i - part.from) * step, size, from: cell.from, tight: step < 100,
            pieces: words.map(({ word, fresh, role }) => { const wide = widthOf(word, size), at = x + wide / 2, plus = x - GAP * 1.3; x += wide + GAP * 2.6; return { word, fresh, role, wide, x: at, plus }; }),
        };
    });
}
// a szo alatt egy vonatkocsi alja a szerep szinevel es a nevevel
function wagon({ x, wide, role }, { y }) {
    const half = Math.max(wide / 2 + 6, 34), color = roleColor(role);
    return `<g class="wagon"><path d="M${x - half} ${y + 14}H${x + half}" stroke="${color}" stroke-width="5" stroke-linecap="round"/>${[-1, 1].map(side => `<circle cx="${x + side * (half - 12)}" cy="${y + 20}" r="5" fill="${INK}"/>`).join('')}
        <text x="${x}" y="${y + 38}" font-family="sans-serif" font-size="15" fill="${color}">${ROLES[role]}</text></g>`;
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
      <g font-size="27" font-weight="700" text-anchor="middle">${Object.entries(PLACES).map(([t, [px, name]]) => `<rect x="${px - 76}" y="780" width="152" height="37" rx="18" fill="#fff"/><text x="${px}" y="807" fill="${timeColor(t)}">${name}</text>`).join('')}</g>` : ''}`;
}

// a puska: melyik segito szo milyen alakot ker maga utan
const RULES = [['will, must, can', 'szótári alak'], ['have, has, had', '3. alak'], ['be', '-ing, vagy ha vele csinálják, 3. alak']];
function rulesStrip() {
    const { x, y, w, h } = BOARD, top = y + h - 32;
    return `<g font-size="22" font-weight="600"><rect x="${x}" y="${top}" width="${w}" height="32" fill="#fbe9ec"/>${RULES.map(([word, form], n) => `<text x="${x + [50, 430, 770][n]}" y="${top + 23}" fill="${INK}"><tspan fill="${NEW}" font-weight="700">${word}</tspan> → ${form}</text>`).join('')}</g>`;
}
// egy sor lanca: [honnan, hova, milyen alakot ker] a szavak sorszamaval
function chainOf(words) {
    const Asks = (word, next) => (/^(will|must|can|should)$/.test(word) ? 'szótári' : /^(have|has|had)$/.test(word) ? '3. alak' : /^(am|is|are|was|were|be|been|being)$/.test(word) ? (/ing$/.test(next) ? '-ing' : '3. alak') : '');
    const full = words.map((word, n) => (words[n + 1] === '-ing' ? word + 'ing' : word));
    return full.flatMap((word, n) => { const form = n + 1 < full.length && Asks(word, full[n + 1]); return form ? [[n, n + 1, form]] : []; });
}

// walk: a ful cellai sorban, parts: a reszei; tenses: ez a 12 igeido
// timeColors: a mondatok az idejuk szinet kapjak (js/timecolors.js)
// rules: legyen-e kint a harom szabaly a tabla aljan
export function createTenseBoard(el, { walk, parts, tenses, rules, timeColors }) {
    const timed = walk.some(w => PLACES[w.t]);
    const id = 'tb' + Math.random().toString(36).slice(2, 7), teacher = createTeacher(el, { stage: { W, H, back: backdrop(id, timed), scale: 2.1, ground: H - 16, rest: REST_X } });
    const layer = teacher.ext();
    const Add = (html) => { const g = document.createElementNS(SVG_NS, 'g'); g.innerHTML = html; layer.appendChild(g); return g; };
    if (rules) Add(rulesStrip());
    const band = Add(`<rect height="66" rx="10" fill="#fbe9ec" opacity="0"/>`).firstChild;
    const dot = Add(timed ? '<circle cy="762" r="15" stroke="#fff" stroke-width="5"/>' : '<circle/>').firstChild;
    const sheet = Add(''), extra = Add('');
    [sheet, extra].forEach(g => { g.setAttribute('font-family', FONT); g.setAttribute('font-weight', 700); });
    let rows = [], lines = [], current = 0, writing = null, dotX = (PLACES[walk[0].t] || PLACES.pres)[0], alive = true;

    // ami valtozik vagy fontos: az eppen tanult cella idejenek szine, ido nelkul piros
    const Fresh = (w = walk[current]) => (timeColors ? timeColor(cellTime(w), NEW) : NEW);
    const FreshText = (en) => (timeColors ? timeColor(timeOf(en, walk[current]), INK) : NEW);
    const Reveal = (line, upTo) => line.forEach((g, n) => g.setAttribute('opacity', Math.max(0, Math.min(1, upTo - n)).toFixed(2)));
    // a sorok kirajzolasa: a sajat betutipus megerkezese utan ujra, mert akkor mas szelesek a szavak
    function Layout() {
        rows = tenses ? tenseRows(walk) : partRows(walk, parts);
        sheet.innerHTML = rows.map((row, k) => `<g text-anchor="middle" font-size="${row.size}">${row.pieces.map((p, n) => `<g opacity="0">${n ? `<text x="${p.plus}" y="${row.y}" fill="${SOFT}" font-size="${row.size * 0.8}">+</text>` : row.from ? `<text x="${BOARD.x + 50}" y="${row.y - 57}" text-anchor="start" font-size="26" font-weight="600" fill="${SOFT}">${row.from}</text>` : ''}
            <text x="${p.x}" y="${row.y}" fill="${p.role ? roleColor(p.role) : p.timed ?? p.fresh ? Fresh(walk[k]) : INK}">${p.word}</text>${p.role ? wagon(p, row) : ''}${!n && row.number ? `<text x="${row.number.x}" y="${row.y}" text-anchor="end" font-size="30" fill="${Fresh(walk[k])}">${row.number.n}.</text>` : ''}${row.number && p.fresh ? `<path d="M${p.x - 30} ${row.y + 13}h60" stroke="${Fresh(walk[k])}" stroke-width="3" stroke-linecap="round"/>` : ''}</g>`).join('')}</g>`).join('');
        lines = [...sheet.children].map(g => [...g.children]);
        Earlier();
    }
    // az elozo sorok kint vannak: a 12 igeidonel mind, mashol csak az ugyanabbol a reszbol valok
    function Earlier() {
        const from = tenses ? 0 : parts.find(p => current <= p.to).from;
        lines.forEach((line, k) => Reveal(line, k < current && k >= from ? line.length : 0));
        [...sheet.children].forEach((row, k) => row.classList.toggle('bare', !!rows[k].tight && k !== current));   // suru soroknal csak az eppen tanult mondat alatt van hely a kocsiknak
    }
    const Aim = (piece) => {
        const x = piece.x + 46;
        teacher.aim({ x, y: rows[current].y - 14, mode: x > STICK_FROM ? 'stick' : 'point' });
    };
    const Text = (text, x, y, size, color, anchor = 'start', into = extra) => {
        const fit = Math.min(size, size * (BOARD.w - 80) / widthOf(text, size));
        into.insertAdjacentHTML('beforeend', `<text x="${x}" y="${y}" font-size="${fit}" fill="${color}" text-anchor="${anchor}">${text}</text>`);
    };
    function show(i) {
        current = i; writing = null;
        Earlier();
        clear();
        band.setAttribute('opacity', 0);
        teacher.aim(null);
    }
    // kis tabla a tanar feje folott: felul a szerkezet angol neve, alatta az idohatarozok, soronkent egy
    function Poster(name, title = 'angolul', cut = ' ', top = 26) {
        const size = 40, width = 268, rows = [''];
        if (cut !== ' ') rows.splice(0, 1, ...name.split(cut));
        else for (const word of name.split(' ')) { const next = `${rows.at(-1)} ${word}`.trim(); if (rows.at(-1) && widthOf(next, size) > width - 30) rows.push(word); else rows[rows.length - 1] = next; }
        const x = 1312, step = cut === ' ' ? 42 : 36, big = cut === ' ' ? size : 34;
        extra.insertAdjacentHTML('beforeend', `<g text-anchor="middle"><rect x="${x}" y="${top}" width="${width}" height="${52 + rows.length * step}" rx="8" fill="#fff" stroke="#610313" stroke-width="6"/>
            <text x="${x + width / 2}" y="${top + 32}" font-size="25" fill="${SOFT}">${title}</text>${rows.map((row, n) => `<text x="${x + width / 2}" y="${top + 68 + n * step}" font-size="${Math.min(big, big * (width - 24) / widthOf(row, big))}" fill="${cut === ' ' ? Fresh() : INK}">${row}</text>`).join('')}</g>`);
    }
    // visszatekintes a tabla ures, jobb also reszen: "=" a kerdes es Anna vonala, "=0", "=1", "=2" egy-egy sor
    function Three(row) {
        if (!row) { extra.insertAdjacentHTML('beforeend', `<g class="three" transform="translate(676 236)">${threeFrame()}</g>`); return; }
        extra.querySelector('.three').insertAdjacentHTML('beforeend', threeRow(Number(row)));
        teacher.aim({ x: 1230, y: 236 + 150 + row * 112, mode: 'stick' });
    }
    // a szenvedo levezetese a tabla jobb felen: "be:alak" a be alakjainak sora, "<" a cselekvo mondat, ">" alatta a parja, mas: egy lepes.
    // A targy atuszik a felso mondat vegerol az also elejere, igy latszik, hogy alany lett belole.
    const BESIDE = { x: 780, w: 490, y: 326, size: 40 }, WHOLE = { x: BOARD.x + 50, w: 1100, y: 120, size: 50, step: 170 };   // a sorok mellett, vagy az ures tablan
    const MOVES = { x: 720, w: 550, y: 120, size: 40, step: 146 }, LOW = { x: BOARD.x + 50, w: 1150, y: 584, size: 44, step: 0 };   // helycserek: a sorok mellett, vagy ha azok hosszuak, alattuk
    let panel = BESIDE;
    let stepY = 0, objectX = 0;
    function Derive(text) {
        if (text === 'place') { panel = { ...WHOLE }; clear(); extra.insertAdjacentHTML('beforeend', '<g class="derive"></g>'); return; }
        if (text.startsWith('be:')) { panel = BESIDE; Note(''); }     // amit a levezetes ujra kiir, ne alljon ott ketszer
        if (text === 'moves') {
            const from = parts.find(p => current <= p.to).from, wide = rows.slice(from, current + 1).some(r => r.pieces.at(-1).x + widthOf(r.pieces.at(-1).word, r.size) / 2 > MOVES.x - 40);
            panel = { ...(wide ? LOW : MOVES) }; Note(''); extra.insertAdjacentHTML('beforeend', `<g class="derive${wide ? '' : ' keep'}"></g>`); return;
        }
        const { x } = panel;
        if (text.startsWith('be:')) {
            stepY = 150;
            if (text === 'be:') { panel = { ...BESIDE, y: 440 }; stepY = 200; extra.insertAdjacentHTML('beforeend', '<g class="derive keep"></g>'); return; }
            let at = x + widthOf('be: ', 34);
            const forms = BE_FORMS.map(form => { const on = form === text.slice(3), html = `<text x="${at}" y="86" font-size="${on ? 46 : 34}" fill="${on ? Fresh() : SOFT}">${form}</text>`; at += widthOf(form, on ? 46 : 34) + 26; return html; });
            extra.insertAdjacentHTML('beforeend', `<g class="derive keep"><text x="${x}" y="86" font-size="34" fill="${SOFT}">be:</text>${forms.join('')}</g>`);
            return;
        }
        const group = extra.querySelector('.derive'), Put = (html) => group.insertAdjacentHTML('beforeend', html);
        if (!/[<>]/.test(text[0])) { Put(`<text x="${x}" y="${stepY}" font-size="40" fill="${INK}">${text}</text>`); stepY += 52; return; }
        const top = text[0] === '<';
        if (top && panel.step === 0) group.innerHTML = '';
        const y = panel.y + (top ? 0 : 64), words = 'step' in panel && !text.includes('*') ? [text.slice(1), '', ''] : objectOf(text.slice(1)), full = widthOf(words.join(''), panel.size), size = Math.min(panel.size, panel.size * panel.w / full);
        const objectAt = x + widthOf(words[0], size), afterAt = objectAt + widthOf(words[1], size);
        // a szokozt az SVG a szo elejen elnyelne, ezert a darabok helyet szamoljuk
        Put(`<g font-size="${size}">${words.map((word, n) => `<text x="${[x, objectAt, afterAt][n]}" y="${y}" xml:space="preserve" fill="${n === 1 ? NEW : INK}">${word}</text>`).join('')}</g>`);
        if (top) objectX = words[1] ? objectAt : null;
        else {
            panel.y += panel.step || 0;
            const from = objectX === null ? { transform: 'translateY(-30px)', opacity: 0 } : { transform: `translate(${objectX - objectAt}px, -64px)`, opacity: 1 };   // honnan uszik be a szo; ami uj, az csak megjelenik
            group.lastElementChild.children[1].animate([from, { transform: 'none', opacity: 1 }], { duration: 1400, easing: 'ease-in-out' });
        }
    }
    // for vagy since: egy szakasz vagy egy pont ugyanazon az idovonalon
    function Span(word) {
        const from = 500, now = 1000, y = 612;
        if (!extra.querySelector('.span')) extra.insertAdjacentHTML('beforeend', `<g class="span" font-size="36"><path d="M100 ${y}H1180M1166 ${y - 9}L1181 ${y}L1166 ${y + 9}M${now} ${y - 14}V${y + 14}" stroke="${SOFT}" stroke-width="4" fill="none"/><text x="${now + 14}" y="${y + 40}" fill="${SOFT}" text-anchor="middle">most</text></g>`);
        const g = extra.querySelector('.span');
        if (word === 'for') {
            g.insertAdjacentHTML('beforeend', `<path d="M${from} ${y}H${now}" stroke="${Fresh()}" stroke-width="14" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1"/><text x="${(from + now) / 2}" y="${y - 24}" fill="${Fresh()}" text-anchor="middle">for three days: szakasz</text>`);
            g.lastElementChild.previousElementSibling.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], 1200);
        } else g.insertAdjacentHTML('beforeend', `<circle cx="${from}" cy="${y}" r="14" fill="#fff" stroke="${Fresh()}" stroke-width="6"/><text x="${from}" y="${y + 42}" fill="${Fresh()}" text-anchor="middle">since Monday: pont</text>`);
    }
    // a jovo ket alakja a tabla jobb felen, egymas alatt; a magyarazat vegeig kint marad
    function Future(n) {
        const x = COLUMN_X[1] + 24, y = 172 + n * 96, { when, en } = FUTURE[n], words = en.split('*');
        if (!n) extra.insertAdjacentHTML('beforeend', `<g class="keep future"><text x="${x}" y="84" font-size="42" fill="${timeColor('will')}">${FUTURE_TITLE}</text></g>`);
        const spans = words.map((word, k) => `<tspan fill="${k === 1 ? timeColor('will') : INK}">${word}</tspan>`).join('');
        extra.querySelector('.future').insertAdjacentHTML('beforeend', `<text x="${x}" y="${y - 38}" font-size="28" fill="${SOFT}">${when}</text><text x="${x}" y="${y}" font-size="44" xml:space="preserve">${spans}</text>`);
    }
    // nyilak az eppen magyarazott sor folott: melyik szo melyik alakot keri
    function Chain() {
        const { pieces, y } = rows[current], id_ = id + 'tip';
        extra.insertAdjacentHTML('beforeend', `<g class="keep" font-size="23" text-anchor="middle" fill="${Fresh()}"><defs><marker id="${id_}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="${Fresh()}"/></marker></defs>${chainOf(pieces.map(p => p.word)).map(([from, to, form]) => {
            const a = pieces[from].x + 8, b = pieces[to].x - 8;
            return `<path d="M${a} ${y - 38}Q${(a + b) / 2} ${y - 54} ${b} ${y - 38}" fill="none" stroke="${Fresh()}" stroke-width="2.5" marker-end="url(#${id_})"/><text x="${(a + b) / 2}" y="${y - 50}" stroke="#fff" stroke-width="5" paint-order="stroke">${form}</text>`;
        }).join('')}</g>`);
    }
    // jegyzetek a tabla aljan: amit a tanar eppen angolul mond, legfeljebb harom sorban ("@", data/gramsum_notes.js)
    let notes = [], headline = false;
    function Note(text) {
        if (!text) { [...extra.children].forEach(g => { if (!g.matches('.keep')) g.remove(); }); notes = []; headline = false; return; }
        if (text[0] === '/' || !notes.length) notes.push(text.replace(/^[/→]/, '')); else notes.push(notes.pop() + (text[0] === '→' ? ` ${text[0]} ${text.slice(1)}` : `, ${text}`));
        const room = NOTES_Y.slice(headline ? 1 : 0);
        notes = notes.slice(-room.length);
        extra.querySelector('.notes')?.remove();
        extra.insertAdjacentHTML('beforeend', '<g class="notes"></g>');
        notes.forEach((line, n) => Text(line, BOARD.x + 50, room[n], 40, n === notes.length - 1 ? FreshText(line) : INK, 'start', extra.lastElementChild));
    }
    function clear() { extra.innerHTML = ''; notes = []; headline = false; }
    // text: "#" a sor mondata, "?" a kerdes, "+" es "-" a ket ag, "!" az angol nev, "~" az idohatarozok, "^" a szenvedo es a muveltetes levezetese es a helycserek, "@" a kimondott angol pelda, "%" szakasz vagy pont az idovonalon, "&" will vagy going to, ">>" a lanc nyilai, "=" a visszatekintes; barmi mas megjegyzes (→) vagy gyakorlaskor a hiba kepletben
    function write(text, ms) {
        const { cell } = walk[current], left = BOARD.x + 50;
        if (text.startsWith('Most te')) return;
        if (text === '?') { Note(''); Text(cell.ask.replace(/[{}]/g, ''), left, ASK_Y, 42, NEW); teacher.aim({ x: 900, y: ASK_Y, mode: 'point' }); return; }
        if (text === '+') { Text(`igen: ${cell.yes[0]}`, left, ANSWERS_Y[0], 38, INK); return; }
        if (text === '-') { Text(`nem: ${cell.no[2]}`, left, ANSWERS_Y[1], 38, SOFT); teacher.aim(null); return; }
        if (text[0] === '&') { Future(Number(text.slice(1))); return; }
        if (text[0] === '%') { Span(text.slice(1)); return; }
        if (text[0] === '@') { Note(text.slice(1)); return; }
        if (text[0] === '!') { Poster(text.slice(1)); return; }
        if (text === '>>') { Chain(); return; }
        if (text[0] === '^') { Derive(text.slice(1)); return; }
        if (text[0] === '~') { const [words, title = 'erről ismered fel'] = text.slice(1).split('|').reverse(); Poster(words, title, ', ', 196); return; }
        if (text[0] === '=') { Three(text.slice(1)); return; }
        if (text.includes('→')) { Note(''); headline = true; Text(text.replace(/\*/g, ''), left, NOTES_Y[0], 44, NEW); return; }
        if (text !== '#') { clear(); Text(text.replace(/\*/g, ''), left, NOTES_Y[0], 48, NEW); headline = true; return; }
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
            dot.setAttribute('fill', timeColor(walk[current].t, '#fff'));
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
