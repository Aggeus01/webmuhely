// A feher tabla telefonon (#/summary): ugyanaz a tartalom, mint a szeles tablan (js/tenseboard.js), de allo kepernyore, nagyobb betuvel.
// Felul a mondatok sorai, alattuk egymas ala kerul, amit a tanar mond. Ha elfogy a hely, elobb az elozo mondatok tunnek el, aztan a legregebbi jegyzet.
import { createTeacher } from './teacher.js';
import { chainOf, FONT, FRAME, INK, NEW, SOFT, SVG_NS, verbPieces, whenFontReady, widthOf } from './boardparts.js';
import { BE_FORMS, objectOf } from './data/gramsum_be.js';
import { FUTURE, FUTURE_TITLE } from './data/gramsum_future.js';
import { THREE_SIZE, threeFrame, threeRow } from './threeart.js';
import { cellTime, timeColor, timeOf } from './timecolors.js';
import { roleColor, rolesOf } from './data/sentence_roles.js';

const W = 800, H = 808, FLOOR = 700;
const BOARD = { x: 22, y: 22, w: 756, h: 540 };
const LEFT = BOARD.x + 28, ROOM = BOARD.w - 56, BOTTOM = BOARD.y + BOARD.h - 22;
const ROW_TEXT = 58, FIRST_ROW = 104, ROW_STEP = 84, FROM_STEP = 122;      // FROM_STEP: ha a sor folott az is ott all, amibol keszult
const PLACES = { past: [110, 'mögöttem'], pres: [320, 'nálam'], will: [530, 'előttem'] };
const LINE = 50, NOTE = 46;

function backdrop(id, timed) {
    const { x, y, w, h } = BOARD;
    return `<defs>
        <linearGradient id="${id}wall" x1="0" x2="1"><stop offset="0" stop-color="#f3dfe3"/><stop offset="1" stop-color="#fff"/></linearGradient>
        <linearGradient id="${id}floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a30f2d"/><stop offset="1" stop-color="${FRAME}"/></linearGradient></defs>
      <rect width="${W}" height="${H}" fill="url(#${id}wall)"/>
      <image href="img/london.webp" x="250" y="${FLOOR - 330}" width="560" height="416" opacity=".45" preserveAspectRatio="none"/>
      <rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="url(#${id}floor)"/>
      <rect x="${x - 12}" y="${y - 12}" width="${w + 24}" height="${h + 24}" rx="9" fill="${FRAME}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#fff"/>
      ${timed ? `<g stroke="#e9b9c2" stroke-width="4" fill="none" stroke-linecap="round"><path d="M22 728H628M614 717L629 728L614 739"/>${Object.values(PLACES).map(([px]) => `<path d="M${px} 718V738"/>`).join('')}</g>
      <g font-size="31" font-weight="700" text-anchor="middle">${Object.entries(PLACES).map(([t, [px, name]]) => `<rect x="${px - 88}" y="752" width="176" height="44" rx="22" fill="#fff"/><text x="${px}" y="784" fill="${timeColor(t)}">${name}</text>`).join('')}</g>` : ''}`;
}
// ami kicsit hosszabb, az kisebb betuvel fer ki, a tobbi ket sorban
function wrap(text, size) {
    if (widthOf(text, size) * 0.86 <= ROOM) return [text];
    const words = text.split(' ');
    let cut = words.length - 1;
    while (cut > 1 && widthOf(words.slice(0, cut).join(' '), size) > ROOM) cut--;
    return [words.slice(0, cut).join(' '), words.slice(cut).join(' ')];
}
const fitted = (text, size, room = ROOM) => Math.min(size, size * room / widthOf(text, size));

// walk: a ful cellai sorban, parts: a reszei; tenses: ez a 12 igeido (harmasaval latszik); timeColors: a mondatok az idejuk szinet kapjak
export function createPhoneBoard(el, { walk, parts, tenses, timeColors }) {
    const timed = walk.some(w => PLACES[w.t]);
    const id = 'pb' + Math.random().toString(36).slice(2, 7), teacher = createTeacher(el, { stage: { W, H, back: backdrop(id, timed), scale: 1.32, ground: H - 14, rest: 716 } });
    const layer = teacher.ext();
    const Add = (html) => { const g = document.createElementNS(SVG_NS, 'g'); g.innerHTML = html; layer.appendChild(g); return g; };
    const dot = Add(timed ? '<circle cy="728" r="16" stroke="#fff" stroke-width="5"/>' : '<circle/>').firstChild;
    const sheet = Add(''), list = Add(''), signs = Add('');
    [sheet, list, signs].forEach(g => { g.setAttribute('font-family', FONT); g.setAttribute('font-weight', 700); });
    let current = 0, alone = false, hidden = false, written = 0, writing = null, items = [], notes = null, headline = false, objectAt = null, rowsEnd = 0;
    let dotX = (PLACES[walk[0].t] || PLACES.pres)[0], alive = true;

    // ami valtozik vagy fontos: az eppen tanult cella idejenek szine, ido nelkul piros
    const Fresh = (w = walk[current]) => (timeColors ? timeColor(cellTime(w), NEW) : NEW);
    const FreshText = (en) => (timeColors ? timeColor(timeOf(en, walk[current]), INK) : NEW);

    // ---------- a mondatok sorai ----------
    const Words = ({ key, cell }, before) => {
        if (tenses) return verbPieces(cell).map((word, n, all) => ({ word, colored: n > 0 && (word !== 'cook' || all.length === 2), fresh: !!before && !before.includes(word) }));
        const roles = rolesOf(key);
        return cell.parts.map((p, n) => ({ word: p.x, colored: p.on, role: roles?.[n] }));
    };
    function RowHtml(k, y) {
        const w = walk[k], words = Words(w, tenses && k ? verbPieces(walk[k - 1].cell) : null), full = words.reduce((sum, p) => sum + widthOf(p.word, ROW_TEXT), 0) + (words.length - 1) * 54;
        const start = LEFT + (tenses ? 44 : 0), scale = Math.min(1, (LEFT + ROOM - start) / full), size = ROW_TEXT * scale, own = Fresh(w);
        let x = start;
        const pieces = words.map((p, n) => {
            const wide = widthOf(p.word, size), at = x, color = p.role ? roleColor(p.role) : p.colored ? own : INK;
            x += wide + 54 * scale;
            return { word: p.word, from: at, to: at + wide, html: `<g>${n ? `<text x="${at - 27 * scale}" y="${y}" text-anchor="middle" fill="${SOFT}" font-size="${size * 0.7}">+</text>` : ''}<text x="${at}" y="${y}" fill="${color}">${p.word}</text>${p.role || p.fresh ? `<path d="M${at} ${y + 15}H${at + wide}" stroke="${color}" stroke-width="5" stroke-linecap="round"/>` : ''}</g>` };
        });
        const lead = tenses ? `<text x="${LEFT}" y="${y}" font-size="34" fill="${own}">${k + 1}.</text>` : w.cell.from ? `<text x="${LEFT}" y="${y - 54}" font-size="34" font-weight="600" fill="${SOFT}">${w.cell.from}</text>` : '';
        return { pieces, y, size, html: `<g font-size="${size}">${k === current ? `<rect x="${LEFT - 14}" y="${y - 47}" width="${Math.min(ROOM + 28, x - 54 * scale - LEFT + 28)}" height="68" rx="10" fill="#fbe9ec" class="band"/>` : ''}<g class="row-lead">${lead}</g>${pieces.map(p => p.html).join('')}</g>` };
    }
    let row = null;
    function Rows() {
        const from = tenses ? current - current % 3 : Math.max(parts.find(p => current <= p.to).from, current - 1);
        const shown = hidden ? [] : walk.map((w, k) => k).filter(k => k >= (alone ? current : from) && k <= current);
        let y = FIRST_ROW;
        const drawn = shown.map((k, n) => { if (n) y += walk[k].cell.from && !tenses ? FROM_STEP : ROW_STEP; return RowHtml(k, y); });
        sheet.innerHTML = drawn.map(r => r.html).join('');
        row = drawn.at(-1) || null;
        rowsEnd = row ? y + 26 : BOARD.y + 14;
        Reveal();
    }
    // written: hany darab latszik az utolso sorbol
    function Reveal() {
        const g = sheet.lastElementChild;
        if (!g) return;
        g.querySelectorAll(':scope > .band, :scope > .row-lead').forEach(e => e.setAttribute('opacity', written ? 1 : 0));
        [...g.querySelectorAll(':scope > g:not(.row-lead)')].forEach((e, n) => e.setAttribute('opacity', Math.max(0, Math.min(1, written - n)).toFixed(2)));
    }

    // ---------- amit a sorok ala ir: { html(y), height, keep } ----------
    const Height = () => items.reduce((sum, item) => sum + item.height, 0);
    function Draw() {
        if (!alone && rowsEnd + Height() > BOTTOM) { alone = true; Rows(); }
        while (rowsEnd + Height() > BOTTOM && items.length > 1) items.splice(Math.max(0, items.findIndex(item => !item.keep)), 1);
        let y = rowsEnd;
        list.innerHTML = items.map(item => { const html = `<g transform="translate(0 ${y})">${item.html}</g>`; y += item.height; return html; }).join('');
    }
    const Put = (item) => { items.push(item); Draw(); return item; };
    const TextItem = (text, color, size = NOTE, extra = {}) => { const lines = wrap(text, size); return { height: lines.length * LINE, html: lines.map((line, n) => `<text x="${LEFT}" y="${(n + 1) * LINE - 8}" font-size="${fitted(line, size)}" fill="${color}">${line}</text>`).join(''), ...extra }; };
    const Write = (text, color, size, extra) => Put(TextItem(text, color, size, extra));
    // tiszta hely az uj gondolatnak; ami "keep", az a cella vegeig kint marad
    function Fresher(all = false) { items = all ? [] : items.filter(item => item.keep); notes = null; headline = false; Draw(); }

    function Note(text) {
        if (!text) { Fresher(); return; }
        if (notes?.at(-1) === text.replace(/^\//, '')) return;     // ket egyforma egymas utan
        if (text[0] === '/' || !notes) notes = [...(notes || []), text.replace(/^[/→]/, '')];
        else notes.push(notes.pop() + (text[0] === '→' ? ` → ${text.slice(1)}` : `, ${text}`));
        notes = notes.slice(headline ? -2 : -3);
        items = items.filter(item => !item.note);
        items.push(...notes.map((line, n) => TextItem(line, n === notes.length - 1 ? FreshText(line) : INK, NOTE, { note: true })));
        Draw();
    }
    // a szenvedo levezetese es a helycserek: "be:alak", "<" a kiindulo mondat, ">" alatta a parja, ahova a jelolt szo atuszik; mas: egy lepes
    function Derive(text) {
        if (text === 'place') { hidden = true; Rows(); Fresher(true); return; }
        if (text === 'moves') { Fresher(); return; }
        if (text.startsWith('be:')) {
            Fresher();
            if (text === 'be:') return;
            let at = LEFT;
            const forms = ['be:', ...BE_FORMS].map(form => { const on = form === text.slice(3), size = on ? 54 : 40, html = `<text x="${at}" y="42" font-size="${size}" fill="${on ? Fresh() : SOFT}">${form}</text>`; at += widthOf(form, size) + 26; return html; });
            Put({ height: 58, html: forms.join(''), keep: true });
            return;
        }
        if (!/[<>]/.test(text[0])) { Write(text, INK); return; }
        const top = text[0] === '<', whole = text.slice(1), words = objectOf(whole);
        const size = fitted(words.join(''), 48), first = LEFT + widthOf(words[0], size), last = first + widthOf(words[1], size);
        // a szokozt az SVG a szo elejen elnyelne, ezert a darabok helyet szamoljuk
        Put({ height: top ? 54 : 66, html: `<g font-size="${size}">${words.map((word, n) => `<text x="${[LEFT, first, last][n]}" y="42" xml:space="preserve" fill="${n === 1 ? NEW : INK}">${word}</text>`).join('')}</g>` });
        if (top) { objectAt = words[1] ? first : null; return; }
        const start = objectAt === null ? { transform: 'translateY(-30px)', opacity: 0 } : { transform: `translate(${objectAt - first}px, -54px)`, opacity: 1 };     // honnan uszik be a szo
        list.lastElementChild.querySelectorAll('text')[1].animate([start, { transform: 'none', opacity: 1 }], { duration: 1400, easing: 'ease-in-out' });
    }
    // for vagy since: egy szakasz vagy egy pont az idovonalon
    function Span(word) {
        const from = 250, now = 610, y = word === 'for' ? 74 : 34;
        const line = `<path d="M${LEFT} ${y}H${LEFT + ROOM - 10}M${LEFT + ROOM - 24} ${y - 9}L${LEFT + ROOM - 9} ${y}L${LEFT + ROOM - 24} ${y + 9}M${now} ${y - 14}V${y + 14}" stroke="${SOFT}" stroke-width="4" fill="none"/><text x="${now}" y="${y + 46}" font-size="38" fill="${SOFT}" text-anchor="middle">most</text>`;
        const mark = word === 'for'
            ? `<path d="M${from} ${y}H${now}" stroke="${Fresh()}" stroke-width="16" stroke-linecap="round"/><text x="${(from + now) / 2}" y="${y - 26}" font-size="44" fill="${Fresh()}" text-anchor="middle">for three days: szakasz</text>`
            : `<circle cx="${from}" cy="${y}" r="15" fill="#fff" stroke="${Fresh()}" stroke-width="6"/><text x="${from}" y="${y + 50}" font-size="44" fill="${Fresh()}" text-anchor="middle">since Monday: pont</text>`;
        Put({ height: word === 'for' ? 132 : 98, html: line + mark });
    }
    // a jovo ket alakja egymas alatt
    function Future(n) {
        const { when, en } = FUTURE[n], words = en.split('*'), spans = words.map((word, k) => `<tspan fill="${k === 1 ? timeColor('will') : INK}">${word}</tspan>`).join('');
        if (!n) Write(FUTURE_TITLE, timeColor('will'), 48, { keep: true });
        Put({ keep: true, height: 90, html: `<text x="${LEFT}" y="32" font-size="34" fill="${SOFT}">${when}</text><text x="${LEFT}" y="76" font-size="${fitted(words.join(''), 50)}" xml:space="preserve">${spans}</text>` });
    }
    // visszatekintes: Anna vonala, aztan soronkent egy-egy idovonal
    function Three(n) {
        if (!n) { Fresher(true); alone = true; Rows(); Put({ three: true, height: THREE_SIZE[1] + 6, html: `<g transform="translate(${LEFT + 40} 10)">${threeFrame()}</g>` }); return; }
        const item = items.find(x => x.three);
        item.html = item.html.replace(/<\/g>$/, `${threeRow(Number(n))}</g>`);
        Draw();
    }
    // nyilak az eppen magyarazott sor folott: melyik szo melyik alakot keri
    function Chain() {
        if (!row) return;
        const tip = id + 'tip', { pieces, y } = row, color = Fresh();
        sheet.lastElementChild.insertAdjacentHTML('beforeend', `<g class="row-lead" font-size="30" text-anchor="middle" fill="${color}"><defs><marker id="${tip}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="${color}"/></marker></defs>${chainOf(pieces.map(p => p.word)).map(([from, to, form]) => {
            const a = (pieces[from].from + pieces[from].to) / 2 + 8, b = (pieces[to].from + pieces[to].to) / 2 - 8;
            return `<path d="M${a} ${y - 40}Q${(a + b) / 2} ${y - 56} ${b} ${y - 40}" fill="none" stroke="${color}" stroke-width="3" marker-end="url(#${tip})"/><text x="${(a + b) / 2}" y="${y - 50}" stroke="#fff" stroke-width="6" paint-order="stroke">${form}</text>`;
        }).join('')}</g>`);
    }
    // a tabla alatt, a tanar mellett: a szerkezet angol neve, alatta az idohatarozok
    function Sign(line, title, text, color) {
        signs.querySelector(`.s${line}`)?.remove();
        const label = widthOf(title, 30) + 14, size = fitted(text, 42, 610 - label);
        signs.insertAdjacentHTML('beforeend', `<g class="s${line}" stroke="#fff" stroke-width="7" stroke-linejoin="round" paint-order="stroke"><text x="24" y="${620 + line * 50}" font-size="30" fill="${SOFT}">${title}</text><text x="${24 + label}" y="${620 + line * 50}" font-size="${size}" fill="${color}">${text}</text></g>`);
    }

    function show(i) {
        current = i; alone = hidden = false; written = 0; writing = null;
        signs.innerHTML = '';
        Rows(); Fresher(true);
        teacher.aim(null);
    }
    // a jelek ugyanazok, mint a szeles tablan (js/tenseboard.js, write)
    function write(text, ms) {
        const { cell } = walk[current], mark = text[0], rest = text.slice(1);
        if (text.startsWith('Most te')) return;
        if (text === '#') { if (hidden) { hidden = false; Rows(); Fresher(true); } writing = { start: performance.now(), time: ms ? Math.max(1400, ms) : 1 }; return; }
        if (text === '?') { Fresher(rowsEnd + Height() + 3 * LINE > BOTTOM); Write(cell.ask.replace(/[{}]/g, ''), NEW, 48); return; }
        if (text === '+') { Write(`igen: ${cell.yes[0]}`, INK); return; }
        if (text === '-') { Write(`nem: ${cell.no[2]}`, SOFT); return; }
        if (text === '>>') { Chain(); return; }
        if (mark === '&') { Future(Number(rest)); return; }
        if (mark === '%') { Span(rest); return; }
        if (mark === '@') { Note(rest); return; }
        if (mark === '!') { Sign(0, 'angolul:', rest, Fresh()); return; }
        if (mark === '^') { Derive(rest); return; }
        if (mark === '~') { const [words, title = 'erről ismered fel'] = rest.split('|').reverse(); Sign(1, title + ':', words, INK); return; }
        if (mark === '=') { Three(rest); return; }
        Fresher(!text.includes('→'));
        headline = true;
        Write(text.replace(/\*/g, ''), NEW, 50);
    }
    function Frame(now) {
        if (!alive || !el.isConnected) return;
        const place = PLACES[walk[current].t];
        if (timed) {
            if (place) dotX += (place[0] - dotX) * 0.07;
            dot.setAttribute('fill', timeColor(walk[current].t, '#fff'));
            dot.setAttribute('cx', dotX.toFixed(1)); dot.setAttribute('opacity', place ? 1 : 0);
        }
        if (writing && row) {
            const count = row.pieces.length, done = Math.max(0, now - writing.start) / writing.time * count, piece = row.pieces[Math.min(count - 1, Math.floor(done))];
            written = Math.max(0.01, done * 1.4);
            Reveal();
            teacher.aim({ x: piece.to, y: row.y, mode: 'point' });
            if (done > count * 2) { writing = null; written = 99; teacher.aim(null); }
        }
        requestAnimationFrame(Frame);
    }
    Rows();
    whenFontReady(() => { if (alive) { Rows(); Draw(); } });
    requestAnimationFrame(Frame);
    return { ...teacher, show, write, clear: () => Fresher(true), restore() {}, point() {}, destroy() { alive = false; teacher.destroy(); } };
}
