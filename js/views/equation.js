// Az angol mondat mint egyenlet: attekintes a nyelvtan oldal elejen, es a lepesek (#/course/eq1...). Tartalom: data/equation.js
import { esc } from '../ui.js';
import * as store from '../store.js';
import { say } from '../voice.js';
import { createSpeaker } from '../talk.js';
import { logActivity } from '../activity.js';
import { setAiContext } from '../ai.js';
import { stepById } from '../data/course.js';
import { EQ, EXTRA, EXCEPTIONS, AXES, COLS, eqById, tokens, english, hungarian, shortForm, meaning, tenseName, rowsOf, valid, makeTask, recognize, pictureRows } from '../data/equation.js';

// ---------- haladas: hany jo valasz van egy lepesben ----------
const Key = () => 'lp_eq_v1_' + (store.currentUser()?.id || 'anon');
function Load() { try { return JSON.parse(localStorage.getItem(Key())) || {}; } catch (e) { return {}; } }
function Save(st) { try { localStorage.setItem(Key(), JSON.stringify(st)); } catch (e) { /* */ } }
export async function eqState() {
    const st = Load();
    try {
        const srv = await store.courseList();
        for (const e of [...EQ, ...EXTRA]) if (srv[e.id]) st[e.id] = Math.max(st[e.id] || 0, Math.round(srv[e.id] / 100 * e.goal));
        Save(st);
    } catch (e) { /* halozat nelkul a helyi allapot marad */ }
    return st;
}
const Cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const Done = (st, e) => (st[e.id] || 0) >= e.goal;

// ---------- idovonal: hol van a cselekves hozzam kepest ----------
const X = { past: 120, pres: 300, will: 480 };
function timeline(s) {
    const R = '#c4262c', x = X[s.t], real = x != null;
    let m = '';
    const flag = real && s.t !== 'pres' && s.a !== 'simple' ? `<path d="M${x} 40V88" stroke="#343a40" stroke-width="3" stroke-dasharray="5 5"/><text x="${x}" y="30">akkor</text>` : '';
    const bar = (a, b, cut) => `<rect x="${a}" y="53" width="${b - a}" height="22" rx="${cut ? 4 : 11}" fill="${R}"/>`;
    if (!real) {
        const cx = s.a === 'perf' || s.a === 'pc' ? 190 : 300;
        m = `<circle cx="${cx}" cy="26" r="15" fill="none" stroke="${R}" stroke-width="4" stroke-dasharray="6 6"/><text x="${cx + 26}" y="34" text-anchor="start" fill="${R}">csak a fejemben</text>`;
    } else if (s.voice === 'be') m = bar(x - 60, x + 60);
    else if (s.a === 'simple') m = s.t === 'pres' ? [-140, -70, 0, 70, 140].map(d => `<circle cx="${x + d}" cy="64" r="10" fill="${R}"/>`).join('') : `<circle cx="${x}" cy="64" r="14" fill="${R}"/>`;
    else if (s.a === 'cont') m = bar(x - 55, x + 55);
    else if (s.a === 'perf') m = `<circle cx="${x - 75}" cy="64" r="14" fill="${R}"/><path d="M${x - 81} 64l5 5 8-10" fill="none" stroke="#fff" stroke-width="3"/><path d="M${x - 56} 64H${x - 12}M${x - 22} 55L${x - 11} 64L${x - 22} 73" fill="none" stroke="${R}" stroke-width="4"/>`;
    else m = bar(x - 100, x, true);
    return `<svg class="eq-tl" viewBox="0 0 600 124" role="img" aria-label="${esc(meaning(s))}"><path d="M14 64H586M574 55L587 64L574 73" fill="none" stroke="#9aa1a8" stroke-width="3"/>${m}${flag}
        <path d="M300 ${real ? 44 : 50}V88" stroke="#23272b" stroke-width="4"/><g font-weight="700"><text x="300" y="112">én, most</text></g><text x="60" y="112">mögöttem</text><text x="540" y="112">előttem</text></svg>`;
}

// ---------- az egyenlet: dobozok + jelekkel ----------
const Eq = (s, prev) => tokens(s).map(t => {
    const old = prev && prev.find(p => p.col === t.col);
    return `<span class="eq-b${prev && (!old || old.x.toLowerCase() !== t.x.toLowerCase()) ? ' new' : ''}" data-col="${t.col}"><b>${esc(t.x)}</b><small>${esc(t.cap)}</small></span>`;
}).join('<i aria-hidden="true">+</i>') + (s.op === 2 ? '<i class="q">?</i>' : '');

function nowHtml(s, prev) {
    const n = tenseName(s), sh = shortForm(s);
    return `<div class="eq-line">${Eq(s, prev)}<button type="button" class="eq-say" aria-label="Meghallgatom"><i class="fa-solid fa-volume-high"></i></button></div>
        <p class="eq-hu"><b>${esc(hungarian(s))}</b>${n ? ` <span>${n[0]}, angolul ${n[1]}</span>` : ''}${sh ? ` <span>Beszédben: ${esc(sh)}</span>` : ''}</p>
        ${timeline(s)}<p class="eq-mean">${esc(meaning(s))}</p>`;
}

// az egyszeregy: harom ido x negy osszerakas
const ROWS = ['simple', 'cont', 'perf', 'pc'], TIMES = ['past', 'pres', 'will'], TN = { past: 'múlt', pres: 'jelen', will: 'jövő' };
function tableHtml(s) {
    return `<div class="eq-x" role="group" aria-label="Igeidők egyszeregye"><span class="h c"></span>${TIMES.map(t => `<span class="h"><b>${AXES.t.label(t)}</b>${TN[t]}</span>`).join('')}
        ${ROWS.map(a => `<span class="r">${AXES.a.label(a)}</span>${TIMES.map(t => { const c = { ...s, t, a }; return `<button type="button" data-t="${t}" data-a="${a}" aria-pressed="${s.t === t && s.a === a}">${tokens(c).filter(k => k.col !== 'R').map(k => (k.col === 'W' ? esc(k.x) : `<em>${esc(k.x)}</em>`)).join(' ')}${c.op === 2 ? '?' : ''}</button>`; }).join('')}`).join('')}</div>`;
}

// cserelgetheto tabla. board: { start, opts, axis }; table: az egyszeregy is latszik
function mountBoard(el, board, { table = false, lines = true } = {}) {
    let s = { ...board.start }, axis = board.axis;
    const keys = Object.keys(board.opts);
    el.classList.add('eq-board');
    el.innerHTML = `<div class="eq-now" aria-live="polite"></div><div class="eq-ctl"></div>`;
    const now = el.querySelector('.eq-now'), ctl = el.querySelector('.eq-ctl');
    const Lines = () => {
        const rows = rowsOf(axis, board.opts, s), all = rows.map(r => tokens(r.s));
        const cols = COLS.filter(c => all.some(ts => ts.some(t => t.col === c)));
        const txt = (ts, c) => ts.find(t => t.col === c)?.x || '';
        // ami soronkent mas, az a kicserelt resz
        const vary = new Set(cols.filter(c => new Set(all.map(ts => txt(ts, c).toLowerCase())).size > 1));
        return `<div class="eq-tabs" role="group" aria-label="Mit cserélsz?"><span>Mit cserélsz?</span>${keys.map(k => `<button type="button" data-axis="${k}" aria-pressed="${k === axis}">${AXES[k].name}</button>`).join('')}</div>
            <div class="eq-lines" style="--n:${cols.length}">${rows.map((r, i) => `<button type="button" class="eq-row" data-i="${i}" aria-pressed="${r.o === s[axis]}"><span class="l">${esc(AXES[axis].label(r.o, r.s))}</span>${cols.map(c => `<span class="w${vary.has(c) ? ' v' : ''}">${esc(txt(all[i], c))}</span>`).join('')}<span class="m">${esc(hungarian(r.s))}</span></button>`).join('')}</div>`;
    };
    const Draw = (prev) => {
        now.innerHTML = nowHtml(s, prev);
        ctl.innerHTML = (table ? tableHtml(s) : '') + (lines ? Lines() : '');
    };
    const Set_ = (n) => { if (!valid(n)) return; const prev = tokens(s); s = n; Draw(prev); };
    el.addEventListener('click', (e) => {
        const b = e.target.closest('button, .eq-b');
        if (!b) return;
        if (b.classList.contains('eq-say')) { say(english(s)); return; }
        const focus = b.dataset.t ? `[data-t="${b.dataset.t}"][data-a="${b.dataset.a}"]` : b.dataset.axis ? `[data-axis="${b.dataset.axis}"]` : b.dataset.i ? `[data-i="${b.dataset.i}"]` : '';
        if (b.dataset.t) Set_({ ...s, t: b.dataset.t, a: b.dataset.a });
        else if (b.dataset.axis) { axis = b.dataset.axis; Draw(); }
        else if (b.dataset.i) Set_(rowsOf(axis, board.opts, s)[b.dataset.i].s);
        else if (b.dataset.col && lines) {
            // a dobozra koppintva az a hely lesz a cserelheto
            const k = { W: 'w', F: 't', Q: 't', H: 'a', B: 'a', V: 't', N: 'op', R: 'v', X: 'v' }[b.dataset.col];
            if (keys.includes(k)) { axis = k; Draw(); }
        }
        if (focus) ctl.querySelector(focus)?.focus();
    });
    Draw();
}

// ---------- attekinto kep, soronkent vegigvezetve ----------
const VOICE = 'lp_lesson_voice'; // ugyanaz a kapcsolo, mint a leckekben
const NoTeacher = new Proxy({}, { get: () => () => {} }); // itt nincs rajzolt tanar, csak hang
function mountPicture(el) {
    const groups = pictureRows(), rows = groups.flatMap(g => g.rows);
    const speaker = createSpeaker(NoTeacher, rows.map(r => r.text), { stepId: 'eqkep' });
    let k = -1, voice = false, run = 0;
    try { voice = localStorage.getItem(VOICE) === '1'; } catch (e) { /* */ }
    const Box = (x, on) => `<span class="x${on ? ' on' : ''}${x ? '' : ' nil'}">${esc(x)}</span>`;
    let n = 0;
    el.className = 'eq-pic';
    el.innerHTML = `<div class="g">${groups.map(g => `<h3>${esc(g.h)}</h3>${g.rows.map(r => `<button type="button" class="r" data-k="${n++}"><span>I</span>${Box(r.aux, r.cAux)}${Box(r.verb, r.cVerb)}<span>dinner</span><span class="m">${esc(hungarian(r.s))}</span></button>`).join('')}`).join('')}</div>
        <div class="say"><div class="t" aria-live="polite"></div><div class="b"></div></div>`;
    const t = el.querySelector('.t'), b = el.querySelector('.b');
    const Rich = (x) => esc(x).replace(/\{([^}]*)\}/g, '<b>$1</b>');
    const Draw = () => {
        el.classList.toggle('walk', k >= 0);
        el.querySelectorAll('.r').forEach((r, i) => { r.classList.toggle('cur', i === k); if (i === k) r.setAttribute('aria-current', 'step'); else r.removeAttribute('aria-current'); });
        const r = rows[k], nm = r && tenseName(r.s), c = r ? r.cAux + r.cVerb : 0;
        t.innerHTML = r ? `<p class="n"><b>${Cap(nm[0])}</b> ${nm[1]}${c ? `, ${c} csere` : ', innen indulunk'}</p><p>${Rich(r.text)}</p>` : '<p>Piros, amit kicseréltünk. Soronként egy vagy két dolog, a többi marad.</p>';
        b.innerHTML = r ? `<button type="button" class="btn btn-outline-secondary" data-go="-1" ${k ? '' : 'disabled'}>Előző</button><button type="button" class="btn btn-lp" data-go="1">${k < rows.length - 1 ? 'Tovább' : 'Kész'}</button><button type="button" class="btn btn-outline-secondary v" data-voice="1" aria-pressed="${voice}"><i class="fa-solid fa-volume-${voice ? 'high' : 'xmark'} me-1"></i>Hang</button>`
            : '<button type="button" class="btn btn-lp" data-go="1">Nézzük végig együtt</button>';
    };
    // kis kepernyon a magyarazat ala csuszo sort feljebb gorgetjuk
    const Show = () => {
        const cur = el.querySelector('.cur');
        if (!cur) return;
        const r = cur.getBoundingClientRect(), over = r.bottom + 8 - el.querySelector('.say').getBoundingClientRect().top, under = r.top - 74; // 74: a felso menu alatt
        if (over > 0 || under < 0) window.scrollBy({ top: over > 0 ? over : under, behavior: 'instant' });
    };
    const Talk = async () => {
        const my = ++run;
        speaker.stop();
        if (!voice || k < 0 || !('speechSynthesis' in window)) return;
        const at = Date.now();
        await speaker.play(k, k, true);
        // hanggal magatol lep tovabb; ha a bongeszo nem szolalt meg, a tanulo lepteti
        if (my === run && el.isConnected && k < rows.length - 1 && Date.now() - at > 1500) { k++; Draw(); Show(); Talk(); }
    };
    el.addEventListener('click', (e) => {
        const x = e.target.closest('button');
        if (!x) return;
        if (x.dataset.voice) { voice = !voice; try { localStorage.setItem(VOICE, voice ? '1' : '0'); } catch (er) { /* */ } }
        else if (x.dataset.k) k = Number(x.dataset.k);
        else { const start = k < 0; k += Number(x.dataset.go); if (k >= rows.length) k = -1; if (start) el.scrollIntoView({ block: 'start', behavior: 'instant' }); }
        Draw(); Show(); Talk();
        (x.dataset.voice ? b.querySelector('[data-voice]') : x.dataset.go ? b.querySelector(`[data-go="${x.dataset.go}"]:not(:disabled)`) || b.querySelector('.btn-lp') : x).focus({ preventScroll: true });
    });
    Draw();
}

// ---------- attekintes a nyelvtan oldal elejen ----------
export function eqLanding(el, st) {
    const next = EQ.find(e => !Done(st, e)) || EXTRA.find(e => !Done(st, e)), begun = [...EQ, ...EXTRA].some(e => st[e.id]);
    const Row = (e, n) => `<li class="${Done(st, e) ? 'done' : e === next ? 'now' : ''}"><a href="#/course/${e.id}"><span class="n">${Done(st, e) ? '<i class="fa-solid fa-check" aria-label="Kész"></i>' : n}</span><span class="x"><b>${esc(e.ex)}</b>${esc(e.title)}</span><span class="s">${Done(st, e) ? 'Kész' : st[e.id] ? `${st[e.id]} / ${e.goal}` : ''}</span></a></li>`;
    el.innerHTML = `<p class="lp-gr-lead">Az angol mondat olyan, mint egy egyenlet. Egy helyen kicserélsz valamit, a többi marad, és máris egy másik igeidőben vagy.</p>
        ${next ? `<a class="btn btn-lp btn-lg" href="#/course/${next.id}">${begun ? 'Folytatom' : 'Kezdjük az elején'}: ${esc(next.ex)}</a>` : ''}
        <h2>Egy mondat, két doboz, tizenkét igeidő</h2>
        <div id="eq_pic"></div>
        <h2>Ugyanez táblában: az igeidők egyszeregye</h2>
        <p class="lp-gr-p">Három idő szorozva négy összerakással: ennyi az egész. Koppints egy mezőre, és nézd meg, mi cserélődik.</p>
        <div id="eq_top"></div>
        <h2>Így jutunk el odáig</h2>
        <ol class="eq-steps">${EQ.map((e, i) => Row(e, i + 1)).join('')}</ol>
        <h2>Amit külön nézünk meg</h2>
        <ol class="eq-steps">${EXTRA.map(e => Row(e, '')).join('')}</ol>`;
    mountPicture(el.querySelector('#eq_pic'));
    mountBoard(el.querySelector('#eq_top'), { start: { voice: 'act', t: 'pres', a: 'cont', w: 0, v: 0, op: 0 }, opts: {}, axis: '' }, { table: true, lines: false });
}

// ---------- egy lepes ----------
export async function viewEq(main, id) {
    const e = eqById(id);
    if (!e) { location.hash = '#/course'; return; }
    const st = await eqState(), i = EQ.indexOf(e);
    const next = i >= 0 ? EQ[i + 1] || EXTRA[0] : EXTRA[EXTRA.indexOf(e) + 1];
    setAiContext(`Nyelvtan egyenletként: ${e.title} (${e.ex})`, [...e.text, ...(e.rule || [])].join(' '));
    main.innerHTML = `<div class="lp-page lp-gr eq-page">
        <a href="#/course" class="small text-muted"><i class="fa-solid fa-arrow-left me-1"></i>Vissza a nyelvtanhoz</a>
        <h1>${esc(e.title)}</h1>
        <p class="eq-at">${i >= 0 ? `${i + 1}. lépés a ${EQ.length}-ből` : 'Külön téma'}</p>
        ${e.text.map(t => `<p class="lp-gr-p">${esc(t)}</p>`).join('')}
        <div id="eq_board"></div>
        ${e.rule ? `<div class="eq-rule"><h2>Képlet</h2>${e.rule.map(r => `<p>${esc(r)}</p>`).join('')}</div>` : ''}
        <section id="eq_task" class="eq-task" aria-label="Gyakorlás"></section>
        <p class="lp-gr-p mt-4">Alaposabban, részletes leckével: ${e.more.map(m => stepById(m)).filter(Boolean).map(m => `<a href="#/course/${m.id}">${esc(m.title)}</a>`).join(', ')}.</p>
    </div>`;
    const bd = main.querySelector('#eq_board');
    if (e.board) mountBoard(bd, e.board, { table: e.id === 'eq10' });
    else bd.innerHTML = EXCEPTIONS.map(g => `<section class="eq-exc"><h2>${esc(g.h)}</h2><p>${esc(g.p)}</p>
        ${g.table ? `<table><thead><tr><th scope="col">alapalak</th><th scope="col">múlt</th><th scope="col">3. alak</th><th scope="col"></th></tr></thead>${g.table.map(r => `<tr>${r.map((c, k) => `<td${k === 3 ? ' class="m"' : ''}>${esc(c)}</td>`).join('')}</tr>`).join('')}</table>` : ''}
        ${g.rows.map(r => `<div class="p"><s>${esc(r[0])}</s><b>${esc(r[1])}</b><span>${esc(r[2])}</span></div>`).join('')}
        ${g.link ? `<a href="${g.link[0]}">${esc(g.link[1])}</a>` : ''}</section>`).join('');
    Tasks(main.querySelector('#eq_task'), e, st, next);
}

function Tasks(box, e, st, next) {
    let last = '';
    const Head = () => { const n = Math.min(st[e.id] || 0, e.goal); return `<h2>Most te jössz</h2><div class="eq-prog" role="progressbar" aria-valuemin="0" aria-valuemax="${e.goal}" aria-valuenow="${n}" aria-label="Jó válaszok"><i style="width:${100 * n / e.goal}%"></i></div><p class="eq-cnt">${n} / ${e.goal} jó válasz</p>`; };
    const Good = () => {
        const was = st[e.id] || 0;
        if (was >= e.goal) return;
        st[e.id] = was + 1; Save(st);
        if (st[e.id] >= e.goal) logActivity('grammar', 5);
        if (st[e.id] >= e.goal || st[e.id] === Math.ceil(e.goal / 2)) store.courseSave(e.id, Math.round(100 * st[e.id] / e.goal)).catch(() => {});
    };
    const End = (ok, html) => {
        if (ok) Good();
        const fin = Done(st, e);
        box.querySelector('.eq-head').innerHTML = Head();
        const f = box.querySelector('.eq-fb');
        f.className = 'eq-fb ' + (ok ? 'ok' : 'bad');
        f.innerHTML = `${html}<div class="b">${fin ? `<a class="btn btn-lp" href="${next ? '#/course/' + next.id : '#/course'}">${next ? 'Kész, jöhet: ' + esc(next.title) : 'Kész, vissza a nyelvtanhoz'}</a>` : ''}<button type="button" class="btn ${fin ? 'btn-outline-secondary' : 'btn-lp'}" data-next="1">${fin ? 'Még gyakorlok' : 'Következő'}</button></div>`;
        f.querySelector(fin ? 'a' : '[data-next]').focus({ preventScroll: true });
        f.scrollIntoView({ block: 'nearest' });
        f.querySelector('[data-next]').addEventListener('click', New);
    };
    const Fb = (t) => `<b>${esc(t.good)}</b> <span>${esc(t.ask)}</span><p>${esc(t.why)}</p>`;
    function New() {
        let t;
        do t = makeTask(e); while (t.good === last);
        last = t.good;
        const from = t.from ? `<p class="eq-from">Ebből indulsz: <b>${esc(t.from.en)}</b> <span>${esc(t.from.hu)}</span></p>` : '';
        const task = { pick: t.swap ? `Csere: ${t.swap[1]} → ${t.swap[2]}. Melyik lesz ez?` : 'Melyik a helyes?', order: 'Rakd össze az egyenletet:', swap: t.count > 1 ? `Cserélj ki ${t.count === 2 ? 'két' : 'több'} dolgot, hogy ez jöjjön ki:` : 'Cserélj ki egy dolgot, hogy ez jöjjön ki:' }[t.kind];
        box.innerHTML = `<div class="eq-head">${Head()}</div>${from}<p class="eq-ask">${esc(task)}<b>${esc(t.ask)}</b></p><div class="eq-a"></div><div class="eq-fb" aria-live="polite"></div>`;
        ({ pick: Pick, order: Order, swap: Swap })[t.kind](box.querySelector('.eq-a'), t);
    }
    function Pick(a, t) {
        a.innerHTML = `<div class="eq-opts">${t.opts.map((o, k) => `<button type="button" data-k="${k}">${esc(o.en)}</button>`).join('')}</div>`;
        a.addEventListener('click', (ev) => {
            const b = ev.target.closest('button');
            if (!b || a.dataset.done) return;
            a.dataset.done = 1;
            const o = t.opts[b.dataset.k];
            a.querySelectorAll('button').forEach((x, k) => { if (t.opts[k].good) x.classList.add('good'); });
            if (!o.good) b.classList.add('wrong');
            End(!!o.good, o.good ? Fb(t) : `${o.hu ? `<p>Amit választottál, az ezt jelenti: ${esc(o.hu)}</p>` : ''}A jó megoldás: ${Fb(t)}`);
        });
    }
    function Order(a, t) {
        let got = [];
        const Draw = () => { a.innerHTML = `<div class="eq-slot">${got.map((k, n) => `<button type="button" data-r="${n}">${esc(t.tiles[k])}</button>`).join('<i>+</i>')}</div><div class="eq-tiles">${t.tiles.map((w, k) => `<button type="button" data-w="${k}" ${got.includes(k) ? 'disabled' : ''}>${esc(w)}</button>`).join('')}</div>`; };
        Draw();
        a.addEventListener('click', (ev) => {
            const b = ev.target.closest('button');
            if (!b || a.dataset.done) return;
            if (b.dataset.w != null) got.push(Number(b.dataset.w)); else got.splice(Number(b.dataset.r), 1);
            Draw();
            if (got.length < t.words.length) return;
            a.dataset.done = 1;
            const ok = got.map(k => t.tiles[k]).join(' ').toLowerCase() === t.words.join(' ').toLowerCase();
            End(ok, ok ? Fb(t) : `A jó megoldás: ${Fb(t)}`);
        });
    }
    // csere-jatek: a valtoztathato helyek alatt egymas alatt allnak a lehetosegek
    function Swap(a, t) {
        const cur = t.slots.map(x => x.x);
        const Draw = () => {
            const text = cur.join(' ') + t.end, s = recognize(text, t.target), n = s && tenseName(s);
            a.innerHTML = `<div class="eq-swap">${t.slots.map((x, k) => `<div>${x.opts ? x.opts.map(o => `<button type="button" data-k="${k}" data-o="${esc(o)}" aria-pressed="${o === cur[k]}">${esc(o)}</button>`).join('') : `<span>${esc(x.x)}</span>`}</div>`).join('')}</div>
                <p class="eq-live" aria-live="polite"><b>${esc(text)}</b> ${s ? `${esc(hungarian(s))}${n ? ` <span>${n[0]}</span>` : ''}` : '<span>Ez így még nem áll össze, cserélj tovább.</span>'}</p>`;
            return text;
        };
        Draw();
        a.addEventListener('click', (ev) => {
            const b = ev.target.closest('button');
            if (!b || a.dataset.done) return;
            cur[b.dataset.k] = b.dataset.o;
            const sel = `[data-k="${b.dataset.k}"][aria-pressed=true]`, text = Draw();
            a.querySelector(sel)?.focus();
            if (text === t.good) { a.dataset.done = 1; End(true, Fb(t)); }
        });
    }
    New();
}
