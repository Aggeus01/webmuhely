// Rejtvenytipusok a szabaduloszobakhoz. Egy rejtveny csak adat (p), a szoba fajljaban all, peldaul:
//   { kind: 'code', title: 'The safe', text: 'Three numbers…', ans: '542', bad: 'It stays shut.' }
// Mindegyik fuggveny (g, p, onOk): kirajzolja a feladatot, a rossz probat g.wrong-gal szamolja, jo megoldasnal onOk fut.
// A CHECK ugyanezeket az adatokat ellenorzi a tesztben (tests/szabaduloszoba.test.mjs).
import { esc } from '../ui.js';
import { codeLock, dialog, order, pick, tiles, useOn, wordLock } from './kit.js';

const text = p => (p.text ? `<p lang="en">${esc(p.text)}</p>` : '');
const MSG = '<p class="esc-msg" lang="en" aria-live="polite"></p>';
const button = (label, name = 'ok') => `<button class="btn btn-lp" data-${name} lang="en">${esc(label)}</button>`;
const say = (body, t) => { body.querySelector('.esc-msg').textContent = t || ''; };
const badText = (bad, id) => (typeof bad === 'string' ? bad : (bad && (bad[id] || bad.other)) || 'That is not right.');

// allando, de nem a megoldast koveto sorrend (minden megnyitaskor ugyanaz)
export function mixed(list, seed = 7) {
    const order = list.map((x, i) => [(i * 7919 + seed * 104729) % 1009, i, x]).sort((a, b) => a[0] - b[0]);
    const out = order.map(o => o[2]);
    return list.length > 1 && out.every((x, i) => x === list[i]) ? [...out.slice(1), out[0]] : out;
}

// egy panel, amelynek az esemenyeit a click(gomb, body) kezeli
function board(g, p, html, click, ready) {
    g.panel(p.title, text(p) + (p.html || '') + html + MSG, body => {
        body.onclick = e => { const b = e.target.closest('button, [data-spot]'); if (b && !b.dataset.read) click(b, body); };
        if (ready) ready(body);
    });
}
const solved = (g, onOk) => { g.sound('open'); onOk(); };
const failed = (g, body, message) => { g.wrong(); say(body, message); };

// parok: bal oldalrol egy, jobb oldalrol a hozza valo
function match(g, p, onOk) {
    let left = null; const done = new Set();
    const rights = mixed(p.pairs.map((_, i) => i), p.title.length);
    const Html = () => `<div class="esc-pairs" lang="en"><div>${p.pairs.map(([a], i) => `<button data-l="${i}" class="${done.has(i) ? 'ok' : left === i ? 'sel' : ''}" ${done.has(i) ? 'disabled' : ''}>${esc(a)}</button>`).join('')}</div>
        <div>${rights.map(i => `<button data-r="${i}" class="${done.has(i) ? 'ok' : ''}" ${done.has(i) ? 'disabled' : ''}>${esc(p.pairs[i][1])}</button>`).join('')}</div></div>`;
    board(g, p, `<div data-box>${Html()}</div>`, (b, body) => {
        if (b.dataset.l) { left = Number(b.dataset.l); say(body, ''); g.sound('tap'); }
        else if (left === null) { say(body, 'Choose one on the left first.'); return; }
        else if (Number(b.dataset.r) === left) { done.add(left); left = null; say(body, ''); g.sound('get'); }
        else failed(g, body, badText(p.bad || 'These two do not go together.', left));
        body.querySelector('[data-box]').innerHTML = Html();
        if (done.size === p.pairs.length) solved(g, onOk);
    });
}

// helyek es darabok: valassz egy darabot, aztan a helyet
function place(g, p, onOk) {
    let hand = null; const at = p.slots.map(() => null);
    const pieces = mixed(p.slots.map((_, i) => i).concat((p.extra || []).map((_, i) => p.slots.length + i)), p.title.length);
    const names = p.slots.map(s => s[1]).concat(p.extra || []);
    const Html = () => `<div class="esc-slots" lang="en" style="--cols:${p.cols || p.slots.length}">${p.slots.map(([label], i) => `<button data-slot="${i}" class="${at[i] === null ? '' : 'full'}"><small>${esc(label)}</small><b>${at[i] === null ? '…' : esc(names[at[i]])}</b></button>`).join('')}</div>
        <div class="esc-tiles" lang="en">${pieces.filter(i => !at.includes(i)).map(i => `<button data-piece="${i}" class="${hand === i ? 'sel' : ''}">${esc(names[i])}</button>`).join('')}</div>`;
    board(g, p, `<div data-box>${Html()}</div>${button(p.btn || 'Check')}`, (b, body) => {
        if (b.dataset.piece) hand = Number(b.dataset.piece);
        if (b.dataset.slot) { const s = Number(b.dataset.slot); if (hand === null) { at[s] = null; } else { at[s] = hand; hand = null; } g.sound('tap'); }
        if ('ok' in b.dataset) {
            if (at.includes(null)) { say(body, 'Something is still missing.'); return; }
            if (at.every((x, i) => names[x] === p.slots[i][1])) { solved(g, onOk); return; }
            failed(g, body, badText(p.bad)); return;
        }
        say(body, '');
        body.querySelector('[data-box]').innerHTML = Html();
    });
}

// tarcsak: soronkent egy beallitas; rows: [felirat, [lehetosegek], a jo sorszama]
function dials(g, p, onOk) {
    const now = p.rows.map(([, opts, ok]) => (ok === 0 ? opts.length - 1 : 0));
    board(g, p, `<div class="esc-dials" lang="en">${p.rows.map(([label, opts], i) => `<div>${label ? `<span>${esc(label)}</span>` : ''}<button data-turn="${i}" data-by="-1" aria-label="${esc(label)}: előző">‹</button><b>${esc(opts[now[i]])}</b><button data-turn="${i}" data-by="1" aria-label="${esc(label)}: következő">›</button></div>`).join('')}</div>${button(p.btn || 'Try it')}`, (b, body) => {
        if (b.dataset.turn) {
            const i = Number(b.dataset.turn), opts = p.rows[i][1];
            now[i] = (now[i] + Number(b.dataset.by) + opts.length) % opts.length;
            body.querySelectorAll('.esc-dials b')[i].textContent = opts[now[i]]; g.sound('tap'); say(body, ''); return;
        }
        if (now.every((x, i) => x === p.rows[i][2])) solved(g, onOk); else failed(g, body, badText(p.bad));
    });
}

// kapcsolok: pontosan az on listaban levok legyenek felkapcsolva
function switches(g, p, onOk) {
    const up = new Set(p.start || []);
    board(g, p, `<div class="esc-switches" lang="en">${p.items.map((t, i) => `<button data-sw="${i}" aria-pressed="${up.has(i)}"><i></i>${esc(t)}</button>`).join('')}</div>${button(p.btn || 'Try it')}`, (b, body) => {
        if (b.dataset.sw) { const i = Number(b.dataset.sw); if (up.has(i)) up.delete(i); else up.add(i); b.setAttribute('aria-pressed', up.has(i)); g.sound('tap'); say(body, ''); return; }
        if (up.size === p.on.length && p.on.every(i => up.has(i))) solved(g, onOk); else failed(g, body, badText(p.bad));
    });
}

// tobb jo valasz egyszerre
function choose(g, p, onOk) {
    const picked = new Set(), list = mixed(p.opts.map((_, i) => i), p.title.length);
    board(g, p, `<div class="esc-opts ${p.cls || 'two'}" lang="en">${list.map(i => `<button data-c="${i}" aria-pressed="false">${esc(p.opts[i])}</button>`).join('')}</div><div class="mt-3">${button(p.btn || 'Check')}</div>`, (b, body) => {
        if (b.dataset.c) { const i = Number(b.dataset.c); if (picked.has(i)) picked.delete(i); else picked.add(i); b.setAttribute('aria-pressed', picked.has(i)); g.sound('tap'); say(body, ''); return; }
        if (picked.size === p.ans.length && p.ans.every(i => picked.has(i))) solved(g, onOk); else failed(g, body, badText(p.bad));
    });
}

// hibavadaszat: a sorokban *rossz>jo* jeloli a hibas szot
const SPOT = /\*([^>*]+)>([^*]+)\*|[^\s*]+/g;
export const spotParts = l => [...l.matchAll(SPOT)].map(m => (m[2] ? { bad: m[1], good: m[2] } : { word: m[0] }));
function spot(g, p, onOk) {
    const all = p.lines.flatMap(l => spotParts(l)).filter(x => x.bad).length; let found = 0;
    board(g, p, `<div class="esc-paper esc-spot" lang="en" data-noword>${p.lines.map(l => `<p>${spotParts(l).map(x => (x.bad ? `<span data-spot="${esc(x.good)}" tabindex="0" role="button">${esc(x.bad)}</span>` : `<span data-spot tabindex="0" role="button">${esc(x.word)}</span>`)).join(' ')}</p>`).join('')}</div><p class="esc-count" lang="en"></p>`, (b, body) => {
        if (b.classList.contains('ok') || b.dataset.spot === undefined) return;
        if (!b.dataset.spot) { failed(g, body, badText(p.bad || 'There is nothing wrong with that word.')); return; }
        b.innerHTML = `<s>${b.innerHTML}</s> ${esc(b.dataset.spot)}`; b.classList.add('ok'); found++; g.sound('get'); say(body, '');
        body.querySelector('.esc-count').textContent = `${found} / ${all}`;
        if (found === all) setTimeout(() => solved(g, onOk), 900);
    }, body => {
        body.querySelector('.esc-count').textContent = `0 / ${all}`;
        body.onkeydown = e => { if (e.key === 'Enter' && e.target.dataset.spot !== undefined) e.target.click(); };
    });
}

// hianyos szoveg: {jo|rossz|rossz} helyen valaszto
export const gapParts = l => l.split(/(\{[^}]+\})/).filter(Boolean).map(t => (t[0] === '{' ? { opts: t.slice(1, -1).split('|') } : { t }));
function gaps(g, p, onOk) {
    board(g, p, `<div class="esc-paper esc-gaps" lang="en">${p.lines.map((l, k) => `<p>${gapParts(l).map((x, i) => (x.opts ? `<select data-good="${esc(x.opts[0])}" aria-label="Hiányzó szó"><option value="">…</option>${mixed(x.opts, k + i).map(o => `<option>${esc(o)}</option>`).join('')}</select>` : esc(x.t))).join('')}</p>`).join('')}</div>${button(p.btn || 'Check')}`, (b, body) => {
        const all = [...body.querySelectorAll('select')], wrong = all.filter(s => s.value !== s.dataset.good);
        all.forEach(s => s.classList.toggle('no', !!s.value && wrong.includes(s)));
        if (all.some(s => !s.value)) { say(body, 'Something is still missing.'); return; }
        if (!wrong.length) solved(g, onOk); else failed(g, body, badText(p.bad || 'Not yet. Look at the red ones again.'));
    });
}

// valogatas dobozokba: egyszerre egy elem latszik; items: [nev, a doboz sorszama]
function sort(g, p, onOk) {
    const list = mixed(p.items, p.title.length); let i = 0;
    const Html = () => `<div class="esc-card1" lang="en"><small>${i + 1} / ${list.length}</small><b>${esc(list[i][0])}</b></div>`;
    board(g, p, `<div data-box>${Html()}</div><div class="esc-bins" lang="en">${p.boxes.map((t, k) => `<button data-bin="${k}">${esc(t)}</button>`).join('')}</div>`, (b, body) => {
        if (Number(b.dataset.bin) !== list[i][1]) { failed(g, body, badText(p.bad || 'No, that belongs somewhere else.', list[i][0])); return; }
        i++; g.sound('tap'); say(body, '');
        if (i === list.length) solved(g, onOk); else body.querySelector('[data-box]').innerHTML = Html();
    });
}

// kovek a mocsarban: alulrol felfele lepkedj, csak a jo mezokre (*); mindig szomszedos mezore
function walk(g, p, onOk) {
    const rows = p.rows, last = rows.length - 1; let at = null, trail = [];
    board(g, p, `<div class="esc-walk" lang="en" style="--cols:${rows[0].length}">${rows.map((r, y) => r.map((t, x) => `<button data-x="${x}" data-y="${y}">${esc(t.replace('*', ''))}</button>`).join('')).join('')}</div>`, (b, body) => {
        const x = Number(b.dataset.x), y = Number(b.dataset.y);
        const near = at ? Math.abs(at[0] - x) + Math.abs(at[1] - y) === 1 : y === last;
        if (trail.includes(b)) return;
        if (!near) { say(body, at ? 'Too far! Step on a stone next to you.' : 'Start in the bottom row.'); return; }
        if (rows[y][x][0] !== '*') { trail.forEach(t => t.classList.remove('ok')); trail = []; at = null; failed(g, body, badText(p.bad || 'Splash! Start again from the bottom.', rows[y][x])); return; }
        b.classList.add('ok'); trail.push(b); at = [x, y]; g.sound('tap'); say(body, '');
        if (y === 0) solved(g, onOk);
    });
}

// terkep: kovesd az utbaigazitast, es koppints a celra; cells: sorok, '' = ut, start: 'S' + nyil
function map(g, p, onOk) {
    board(g, p, `<div class="esc-map" lang="en" style="--cols:${p.cells[0].length}">${p.cells.flatMap(r => r.map(t => (!t ? '<i></i>' : /^[↑→↓←]$/.test(t) ? `<i class="me">${t}</i>` : `<button data-goal="${esc(t)}">${esc(t)}</button>`))).join('')}</div>`, (b, body) => {
        if (b.dataset.goal === p.ans) solved(g, onOk); else failed(g, body, badText(p.bad, b.dataset.goal));
    });
}

// oramutato: ans: [ora, perc]
function clockSet(g, p, onOk) {
    let h = 12, m = 0;
    const Hands = () => `<path d="M100 100V56" stroke="#3b2413" stroke-width="8" stroke-linecap="round" transform="rotate(${h * 30 + m / 2} 100 100)"/><path d="M100 100V32" stroke="#a32a22" stroke-width="5" stroke-linecap="round" transform="rotate(${m * 6} 100 100)"/>`;
    const nums = Array.from({ length: 12 }, (_, i) => { const a = (i + 1) * Math.PI / 6; return `<text x="${100 + 72 * Math.sin(a)}" y="${107 - 72 * Math.cos(a)}">${i + 1}</text>`; }).join('');
    board(g, p, `<svg class="esc-art clock" viewBox="0 0 200 200"><circle cx="100" cy="100" r="94" fill="#fff7e0" stroke="#c98a1b" stroke-width="8"/>${nums}<g data-hands>${Hands()}</g></svg>
        <div class="esc-clock" lang="en"><span><button data-h="11" aria-label="óra vissza">−</button>hour<button data-h="1" aria-label="óra előre">+</button></span><span><button data-m="55" aria-label="perc vissza">−</button>minutes<button data-m="5" aria-label="perc előre">+</button></span></div>${button(p.btn || 'Set the clock')}`, (b, body) => {
        if (b.dataset.h || b.dataset.m) { h = (h + Number(b.dataset.h || 0) - 1) % 12 + 1; m = (m + Number(b.dataset.m || 0)) % 60; body.querySelector('[data-hands]').innerHTML = Hands(); g.sound('tap'); say(body, ''); return; }
        if (h === p.ans[0] && m === p.ans[1]) solved(g, onOk); else failed(g, body, badText(p.bad));
    });
}

const option = ([id, html]) => ({ id, name: html, html: /^</.test(html) ? html : esc(html) });
const KINDS = {
    match, place, dials, switches, choose, spot, gaps, sort, walk, map, clock: clockSet,
    code: (g, p, onOk) => codeLock(g, { ...p, onOk }),
    word: (g, p, onOk) => wordLock(g, { bad: 'That is not the word.', ...p, onOk }),
    pick: (g, p, onOk) => pick(g, { bad: 'No, that is not it.', ...p, opts: p.opts.map(option), onOk }),
    order: (g, p, onOk) => order(g, { btn: 'Done', bad: 'Not in that order.', ...p, opts: mixed(p.opts.map(option), p.title.length), onOk }),
    tiles: (g, p, onOk) => tiles(g, { btn: 'Say it', ...p, words: mixed(p.words, p.title.length), html: text(p) + (p.html || ''), hint: q => { const h = (p.hints || []).find(([re]) => re.test(q)); return h ? h[1] : p.bad || 'That is not a good sentence yet.'; }, onOk }),
    talk: (g, p, onOk) => dialog(g, { title: p.title, intro: p.text, turns: p.turns.map(([t, opts, ok, bad]) => ({ text: t, opts, ok, bad })), onOk }),
    use: (g, p, onOk) => useOn(g, p.title, p.text, { [p.item]: () => { g.sound('open'); onOk(); } }, p.bad),
};
export const play = (g, p, onOk) => KINDS[p.kind](g, p, onOk);

// ---------- ellenorzes: megoldhato-e a leirt feladat; uzenetet ad, ha nem ----------
const count = (list, x) => list.filter(y => y === x).length;
const CHECK = {
    match: p => p.pairs.length < 3 || new Set(p.pairs.map(x => x[1])).size < p.pairs.length,
    place: p => p.slots.some(s => s.length !== 2), dials: p => p.rows.some(([, opts, ok]) => !opts[ok] || new Set(opts).size < opts.length),
    switches: p => !p.on.length || p.on.some(i => !p.items[i]), choose: p => !p.ans.length || p.ans.length === p.opts.length || p.ans.some(i => !p.opts[i]),
    spot: p => !p.lines.some(l => spotParts(l).some(x => x.bad)), gaps: p => !p.lines.some(l => gapParts(l).some(x => x.opts)) || p.lines.some(l => gapParts(l).some(x => x.opts && (x.opts.length < 2 || new Set(x.opts).size < x.opts.length))),
    sort: p => p.items.some(([, k]) => !p.boxes[k]) || p.boxes.some((_, k) => !p.items.some(x => x[1] === k)),
    walk: p => { const ok = (x, y) => (p.rows[y] || [])[x]?.[0] === '*', seen = new Set(), next = p.rows[0].map((_, x) => [x, p.rows.length - 1]); while (next.length) { const [x, y] = next.pop(), k = x + ',' + y; if (seen.has(k) || !ok(x, y)) continue; if (!y) return p.rows.some(r => r.length !== p.rows[0].length); seen.add(k); next.push([x + 1, y], [x - 1, y], [x, y - 1], [x, y + 1]); } return true; },
    map: p => count(p.cells.flat(), p.ans) !== 1 || p.cells.some(r => r.length !== p.cells[0].length), clock: p => p.ans[1] % 5 !== 0 || p.ans[0] < 1 || p.ans[0] > 12,
    code: p => !/^\d{2,6}$/.test(p.ans), word: p => !/^[a-z]+$/.test(p.ans), pick: p => count(p.opts.map(o => o[0]), p.ans) !== 1 || (typeof p.bad === 'object' && p.opts.some(o => o[0] !== p.ans && !p.bad[o[0]])),
    order: p => p.ans.length > 9 || p.ans.some(id => !p.opts.some(o => o[0] === id)), tiles: p => p.ok.some(s => { const pool = p.words.map(w => w.toLowerCase()); return !s.split(' ').length || !fits(s, pool); }),
    talk: p => p.turns.some(([, opts, ok, bad]) => !opts[ok] || !bad), use: p => !p.item,
};
// kirakhato-e a mondat a szavakbol (egy darab tobb szobol is allhat)
function fits(s, pool) { if (!s) return true; return pool.some((w, i) => (s === w || s.startsWith(w + ' ')) && fits(s.slice(w.length + 1), pool.filter((_, j) => j !== i))); }
export const problem = p => (!CHECK[p.kind] ? `ismeretlen fajta: ${p.kind}` : !p.title ? 'nincs cime' : CHECK[p.kind](p) ? `hibas adat (${p.kind})` : '');
