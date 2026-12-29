// Kozossegi parbaj (#/duel): ket diak előben versenyez ugyanazon a feladatsoron (Supabase Realtime broadcast),
// gyors parositas szint szerint vagy kod alapjan baratokkal, ranglistaval. Ha nincs ellenfel, a gep ellen is lehet.
// A feladatsor mindket gepen ugyanabbol a "mag"-bol (seed) keszul, igy nem kell kozos adatbazis a kerdesekhez.
import * as store from '../store.js';
import { esc, toast, levelBadge } from '../ui.js';
import { setAiContext } from '../ai.js';
import { HM_TOPICS } from '../data/hunmistakes.js';
import { VERBS } from '../data/verbs.js';
import { levelIndex } from '../modules.js';
import { GivenName } from './home.js';
import { logActivity } from '../activity.js';
import { gameEvent } from '../cup.js';
import { fairStart, fairEnd } from '../fairplay.js';

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
const N_Q = 10, Q_SECONDS = 15;
const BOT = '🤖 LinguaBot';

// ---------- determinisztikus feladatsor ----------
function Rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export function makeSet(seed, level) {
    const rnd = Rng(seed);
    const pick = a => a[Math.floor(rnd() * a.length)];
    const shuffle = a => a.map(x => [rnd(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
    const hm = HM_TOPICS.filter(t => levelIndex(t.level) <= levelIndex(level)).flatMap(t => t.items.map(it => ({ ...it, topic: t.name })));
    const verbs = VERBS.filter(v => v.freq <= (levelIndex(level) <= 1 ? 1 : levelIndex(level) === 2 ? 2 : 3) && !/\(/.test(v.v3));
    const out = [];
    const seen = new Set();
    while (out.length < N_Q) {
        if (rnd() < 0.62 && hm.length) {
            const it = pick(hm); if (seen.has(it.q)) continue; seen.add(it.q);
            const opts = shuffle(it.o.map((o, i) => ({ o, ok: i === it.a })));
            out.push({ q: it.q, hint: it.hu, opts: opts.map(x => x.o), a: opts.findIndex(x => x.ok), why: it.why, topic: it.topic.replace(/<[^>]+>/g, '') });
        } else {
            const v = pick(verbs); const form = rnd() < 0.5 ? 2 : 3; if (seen.has(v.v1 + form)) continue; seen.add(v.v1 + form);
            const right = (form === 2 ? v.v2 : v.v3).split(' / ')[0];
            const wrong = new Set([v.v1 + 'ed', form === 2 ? v.v3.split(' / ')[0] : v.v2.split(' / ')[0], pick(verbs)[form === 2 ? 'v2' : 'v3'].split(' / ')[0]]);
            wrong.delete(right);
            const opts = shuffle([right, ...[...wrong].slice(0, 2)]);
            out.push({ q: `${v.v1} (${v.hu}) → ${form === 2 ? 'múlt idő (V2)' : '3. alak (V3)'}?`, opts, a: opts.indexOf(right), why: `${v.v1} – ${v.v2} – ${v.v3}`, topic: 'rendhagyó igék' });
        }
    }
    return out;
}
const Points = (ok, ms) => ok ? 100 + Math.max(0, Math.round(50 * (1 - ms / (Q_SECONDS * 1000)))) : 0;

// ---------- lobbi ----------
export async function viewDuel(main, arg) {
    setAiContext('Élő párbaj');
    const user = store.currentUser();
    let level = localStorage.getItem('lp_duel_lv') || (LEVELS.includes(user.level) ? user.level : 'B1');
    let nick = localStorage.getItem('lp_duel_nick') || GivenName(user) || 'Diák';
    const live = !store.isDemo();
    main.innerHTML = `<div class="lp-page"><div style="max-width:900px;margin:0 auto">
        <a href="#/plus" class="small"><i class="fa-solid fa-arrow-left me-1"></i>Csak nálunk</a>
        <div class="lp-section-title mt-2"><i class="fa-solid fa-bolt"></i>Élő párbaj</div>
        <p class="text-muted">Két diák élőben, ugyanazon a feladatsoron: ${N_Q} kérdés (tipikus magyar hibák, rendhagyó igék), kérdésenként ${Q_SECONDS} mp. A helyes válasz 100 pont, a gyorsaság +50-ig. Látod, ahogy az ellenfeled válaszol! Meccs közben az AI segítő és a szókártya nem elérhető, és aki kilép, az veszít.</p>
        <div class="row g-3">
            <div class="col-lg-6"><div class="lp-box h-100 mb-0">
                <div class="mb-2"><label class="form-label small mb-1">Beceneved (ez látszik a ranglistán)</label><input class="form-control" id="lp_du_nick" maxlength="20" value="${esc(nick)}"></div>
                <div class="mb-3"><label class="form-label small mb-1">Szint</label><div class="d-flex flex-wrap gap-1">${LEVELS.map(l => `<button class="btn btn-sm ${l === level ? 'btn-ink' : 'btn-outline-secondary'}" data-lv="${l}">${l}</button>`).join('')}</div></div>
                <div class="d-grid gap-2">
                    <button class="btn btn-lp btn-lg" id="lp_du_quick" ${live ? '' : 'disabled'}><i class="fa-solid fa-shuffle me-1"></i>Gyors meccs (véletlen ellenfél)</button>
                    <div class="input-group"><button class="btn btn-ink" id="lp_du_make" ${live ? '' : 'disabled'}><i class="fa-solid fa-user-group me-1"></i>Barát meghívása kóddal</button><input class="form-control" id="lp_du_code" placeholder="vagy írd be a kódot" maxlength="6" style="text-transform:uppercase"><button class="btn btn-outline-secondary" id="lp_du_join" ${live ? '' : 'disabled'}>Belépek</button></div>
                    <button class="btn btn-light" id="lp_du_bot"><i class="fa-solid fa-robot me-1"></i>Gyakorló meccs a gép ellen</button>
                </div>
                <div id="lp_du_wait" class="mt-3"></div>
                ${live ? '' : '<div class="small text-muted mt-2">Bemutató módban csak a gép ellen lehet játszani.</div>'}
            </div></div>
            <div class="col-lg-6"><div class="lp-box h-100 mb-0" id="lp_du_board"><i class="fa-solid fa-spinner fa-spin"></i> Ranglista…</div></div>
        </div></div></div>`;
    const $ = id => document.getElementById(id);
    main.querySelectorAll('[data-lv]').forEach(b => b.addEventListener('click', () => { level = b.dataset.lv; localStorage.setItem('lp_duel_lv', level); main.querySelectorAll('[data-lv]').forEach(x => x.className = `btn btn-sm ${x === b ? 'btn-ink' : 'btn-outline-secondary'}`); }));
    const Nick = () => { nick = ($('lp_du_nick').value.trim() || 'Diák').slice(0, 20); localStorage.setItem('lp_duel_nick', nick); return nick; };
    Board($('lp_du_board'));
    let lobby = null;
    const Cleanup = () => { if (lobby) { store.realtimeRemove(lobby); lobby = null; } };
    window.addEventListener('hashchange', Cleanup, { once: true });

    $('lp_du_bot').addEventListener('click', () => { Cleanup(); Play(main, { seed: Math.floor(Math.random() * 1e9), level, me: Nick(), opp: BOT, bot: true }); });

    // gyors meccs: a lobbi csatornan jelenlet (presence); a ket legregebben varo azonos szintu jatekost parositjuk
    $('lp_du_quick').addEventListener('click', () => {
        Cleanup();
        const wait = $('lp_du_wait');
        const ts = Date.now();
        lobby = store.realtimeChannel('lp-duel-lobby');
        if (!lobby) return;
        let matched = false;
        wait.innerHTML = `<div class="lp-tip mb-0"><i class="fa-solid fa-spinner fa-spin me-1"></i>Ellenfelet keresek (${level})… <span id="lp_du_wn"></span><div class="small mt-1">Ha 30 mp alatt senki sem jön, játszhatsz a gép ellen, vagy hívj meg egy barátot kóddal.</div></div>`;
        lobby.on('presence', { event: 'sync' }, () => {
            if (matched) return;
            const st = lobby.presenceState();
            const waiting = Object.values(st).flat().filter(p => p.level === level && !p.busy).sort((a, b) => a.ts - b.ts);
            const n = document.getElementById('lp_du_wn'); if (n) n.textContent = `(${Math.max(0, waiting.length - 1)} másik játékos vár)`;
            if (waiting.length >= 2 && waiting[0].uid === user.id) {
                const opp = waiting[1];
                const room = Code();
                matched = true;
                lobby.send({ type: 'broadcast', event: 'match', payload: { to: opp.uid, room, seed: Math.floor(Math.random() * 1e9), host: user.id, hostName: Nick(), level } });
                lobby.track({ uid: user.id, level, ts, busy: true });
                setTimeout(() => { Cleanup(); Room(main, { room, host: true, level, me: Nick(), seed: null }); }, 300);
            }
        });
        lobby.on('broadcast', { event: 'match' }, ({ payload }) => {
            if (matched || payload.to !== user.id) return;
            matched = true;
            Cleanup();
            Room(main, { room: payload.room, host: false, level: payload.level, me: Nick() });
        });
        lobby.subscribe(s => { if (s === 'SUBSCRIBED') lobby.track({ uid: user.id, name: Nick(), level, ts }); });
        setTimeout(() => { if (!matched && document.getElementById('lp_du_wait')) wait.insertAdjacentHTML('beforeend', '<button class="btn btn-sm btn-light mt-2" id="lp_du_bot2"><i class="fa-solid fa-robot me-1"></i>Inkább a gép ellen</button>'); const b = document.getElementById('lp_du_bot2'); if (b) b.addEventListener('click', () => $('lp_du_bot').click()); }, 30000);
    });
    $('lp_du_make').addEventListener('click', () => { Cleanup(); Room(main, { room: Code(), host: true, level, me: Nick(), invite: true }); });
    $('lp_du_join').addEventListener('click', () => {
        const c = $('lp_du_code').value.trim().toUpperCase();
        if (!/^[A-Z0-9]{4,6}$/.test(c)) { toast('A kód 4-6 betű vagy szám.'); return; }
        Cleanup(); Room(main, { room: c, host: false, level, me: Nick() });
    });
    if (arg && /^[A-Z0-9]{4,6}$/i.test(arg)) { $('lp_du_code').value = arg.toUpperCase(); }
}

function Code() { const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; return Array.from({ length: 5 }, () => A[Math.floor(Math.random() * A.length)]).join(''); }

// ---------- szoba: a ket jatekos osszekotese ----------
function Room(main, o) {
    const user = store.currentUser();
    const ch = store.realtimeChannel('lp-duel-' + o.room);
    if (!ch) return;
    let started = false, oppName = '';
    main.innerHTML = `<div class="lp-page"><div class="lp-box text-center py-4" style="max-width:620px;margin:0 auto">
        ${o.invite ? `<div class="small text-muted">Küldd el a barátodnak ezt a kódot (vagy a linket):</div><div class="lp-du-code">${esc(o.room)}</div>
            <div class="small mb-3"><code>${esc(location.origin + location.pathname)}#/duel/${esc(o.room)}</code> <button class="btn btn-sm btn-light" id="lp_du_copy"><i class="fa-regular fa-copy"></i></button></div>` : ''}
        <div id="lp_du_room"><i class="fa-solid fa-spinner fa-spin me-1"></i>${o.host ? 'Várom az ellenfelet…' : 'Csatlakozom…'}</div>
        <a class="btn btn-light btn-sm mt-3" href="#/duel">Mégse</a></div></div>`;
    const cp = document.getElementById('lp_du_copy');
    if (cp) cp.addEventListener('click', () => { navigator.clipboard && navigator.clipboard.writeText(location.origin + location.pathname + '#/duel/' + o.room); toast('Másolva!'); });
    const leave = () => store.realtimeRemove(ch);
    window.addEventListener('hashchange', () => { if (!started) leave(); }, { once: true });
    ch.on('presence', { event: 'sync' }, () => {
        const ps = Object.values(ch.presenceState()).flat();
        const other = ps.find(p => p.uid !== user.id);
        if (!other || started) return;
        oppName = other.name || 'Ellenfél';
        if (o.host) {
            started = true;
            const seed = o.seed || Math.floor(Math.random() * 1e9);
            const at = Date.now() + 3500;
            ch.send({ type: 'broadcast', event: 'start', payload: { seed, level: o.level, at, hostName: o.me } });
            Play(main, { seed, level: o.level, me: o.me, opp: oppName, ch, at, leave, match: `${o.room}-${seed}` });
        } else {
            const el = document.getElementById('lp_du_room'); if (el) el.innerHTML = `Megvan az ellenfél: <b>${esc(oppName)}</b>. Mindjárt indul…`;
        }
    });
    ch.on('broadcast', { event: 'start' }, ({ payload }) => {
        if (started) return; started = true;
        Play(main, { seed: payload.seed, level: payload.level, me: o.me, opp: payload.hostName || oppName || 'Ellenfél', ch, at: payload.at, leave, match: `${o.room}-${payload.seed}` });
    });
    ch.subscribe(s => { if (s === 'SUBSCRIBED') ch.track({ uid: user.id, name: o.me, ts: Date.now() }); else if (s === 'CHANNEL_ERROR' || s === 'TIMED_OUT') { const el = document.getElementById('lp_du_room'); if (el) el.innerHTML = '<span class="text-danger">Nem sikerült csatlakozni az élő szerverhez. Próbáld újra.</span>'; } });
}

// ---------- a meccs ----------
function Play(main, g) {
    const set = makeSet(g.seed, g.level);
    const me = { pts: 0, ans: {} }, op = { pts: 0, ans: {} };
    let qi = -1, qStart = 0, tick = null, done = false, oppLeft = false;
    const at = g.at || Date.now() + 2500;
    // verseny: az AI segito es a szokartya a meccs vegeig pihen, akkor is, ha valaki nincs benne a bajnoksagban
    fairStart();
    gameEvent('duel', 'start');
    // null: a szerveren meg a regi ranglista van
    const reported = g.match ? store.duelReport('duel_start', { p_match: g.match, p_level: g.level, p_name: g.me }).catch(() => false) : Promise.resolve(false);
    main.innerHTML = `<div class="lp-page"><div style="max-width:760px;margin:0 auto">
        <div class="lp-du-score"><div class="me"><small>${esc(g.me)}</small><b id="lp_du_mp">0</b></div><div class="vs">VS</div><div class="op"><small>${esc(g.opp)}</small><b id="lp_du_op">0</b></div></div>
        <div class="lp-du-track" id="lp_du_track"></div>
        <div class="lp-box text-center" id="lp_du_card"><div class="lp-du-count" id="lp_du_cd">3</div><div class="small text-muted">${levelBadge(g.level)} · ${N_Q} kérdés</div></div></div></div>`;
    const $ = id => document.getElementById(id);
    const Track = () => { const t = $('lp_du_track'); if (t) t.innerHTML = set.map((_, i) => `<span><i class="${me.ans[i] ? (me.ans[i].ok ? 'ok' : 'bad') : i === qi ? 'on' : ''}"></i><i class="${op.ans[i] ? (op.ans[i].ok ? 'ok' : 'bad') : ''}"></i></span>`).join(''); };
    const Scores = () => { const a = $('lp_du_mp'), b = $('lp_du_op'); if (a) a.textContent = me.pts; if (b) b.textContent = op.pts; Track(); };
    if (g.ch) {
        g.ch.on('broadcast', { event: 'ans' }, ({ payload }) => { if (op.ans[payload.q]) return; op.ans[payload.q] = payload; op.pts += Points(payload.ok, payload.ms); Scores(); if (payload.q === qi && me.ans[qi]) setTimeout(() => NextQ(qi + 1), 900); });
        g.ch.on('presence', { event: 'leave' }, () => { if (!done) { oppLeft = true; toast('Az ellenfeled kilépett.', 3000); } });
    }
    const cd = setInterval(() => { const left = Math.ceil((at - Date.now()) / 1000); const el = $('lp_du_cd'); if (!el) { clearInterval(cd); return; } if (left <= 0) { clearInterval(cd); NextQ(0); } else el.textContent = left; }, 200);
    function NextQ(i) {
        if (done || i !== qi + 1) return;
        clearInterval(tick);
        qi = i;
        if (qi >= set.length) return End();
        const q = set[qi]; qStart = Date.now();
        $('lp_du_card').innerHTML = `<div class="d-flex justify-content-between small text-muted mb-2"><span>${qi + 1}/${set.length} · ${esc(q.topic)}</span><span id="lp_du_t">${Q_SECONDS}</span></div>
            <div class="progress mb-3" style="height:5px"><div class="progress-bar bg-danger" id="lp_du_tb" style="width:100%"></div></div>
            <div class="lp-du-q">${esc(q.q).replace('___', '<span class="lp-gapmark">_____</span>')}</div>${q.hint ? `<div class="small text-muted mb-2">${esc(q.hint)}</div>` : ''}
            <div class="lp-du-opts">${q.opts.map((o, k) => `<button class="btn btn-outline-dark" data-o="${k}">${esc(o)}</button>`).join('')}</div><div id="lp_du_fb" class="small mt-2"></div>`;
        document.querySelectorAll('[data-o]').forEach(b => b.addEventListener('click', () => Answer(+b.dataset.o)));
        Track();
        tick = setInterval(() => {
            const left = Q_SECONDS - (Date.now() - qStart) / 1000;
            const t = $('lp_du_t'), tb = $('lp_du_tb'); if (!t) { clearInterval(tick); return; }
            t.textContent = Math.max(0, Math.ceil(left)); tb.style.width = Math.max(0, left / Q_SECONDS * 100) + '%';
            if (left <= 0) { if (!me.ans[qi]) Answer(-1); if (left < -2 || oppLeft || g.bot || op.ans[qi]) NextQ(qi + 1); }
        }, 200);
        if (g.bot) { // a gep 2-9 mp alatt, kb. 72%-os pontossaggal valaszol
            const myQ = qi, delay = 2000 + Math.random() * 7000;
            setTimeout(() => { if (done || op.ans[myQ]) return; const ok = Math.random() < 0.72; op.ans[myQ] = { q: myQ, ok, ms: delay }; op.pts += Points(ok, delay); Scores(); if (me.ans[myQ] && qi === myQ) setTimeout(() => NextQ(myQ + 1), 900); }, delay);
        }
    }
    function Answer(k) {
        if (me.ans[qi]) return;
        const q = set[qi], ms = Date.now() - qStart, ok = k === q.a;
        me.ans[qi] = { q: qi, ok, ms, k };
        me.pts += Points(ok, ms);
        if (g.ch) g.ch.send({ type: 'broadcast', event: 'ans', payload: { q: qi, ok, ms } });
        document.querySelectorAll('[data-o]').forEach(b => { b.disabled = true; const n = +b.dataset.o; if (n === q.a) b.className = 'btn btn-success'; else if (n === k) b.className = 'btn btn-danger'; });
        const fb = $('lp_du_fb'); if (fb) fb.innerHTML = `${ok ? `<b class="text-success">+${Points(ok, ms)}</b>` : '<b class="text-danger">0</b>'} · ${esc(q.why || '')}${op.ans[qi] || oppLeft || g.bot && op.ans[qi] ? '' : ' <span class="text-muted">· várunk az ellenfélre…</span>'}`;
        if (!ok && k >= 0) store.mistakeAdd({ category: q.topic === 'rendhagyó igék' ? 'rendhagyó igék' : q.topic, wrong: `${q.q} → ${q.opts[k]}`, correct: q.opts[q.a], note: q.why || '' }).catch(() => {});
        Scores();
        if (op.ans[qi] || oppLeft) setTimeout(() => NextQ(qi + 1), 1100);
    }
    async function End() {
        done = true; clearInterval(tick);
        const res = me.pts > op.pts ? 'win' : me.pts < op.pts ? 'loss' : 'draw';
        const right = Object.values(me.ans).filter(a => a.ok).length;
        $('lp_du_card').innerHTML = `<div style="font-size:54px">${res === 'win' ? '🏆' : res === 'draw' ? '🤝' : '💪'}</div>
            <h3>${res === 'win' ? 'Nyertél!' : res === 'draw' ? 'Döntetlen!' : `${esc(g.opp)} nyert`}</h3>
            <div class="mb-2"><b>${me.pts}</b> : <b>${op.pts}</b> · ${right}/${set.length} helyes${oppLeft ? ' · az ellenfél kilépett' : ''}</div>
            <div class="d-flex flex-wrap gap-2 justify-content-center"><a class="btn btn-lp" href="#/duel">Új párbaj</a><a class="btn btn-light" href="#/errors">A hibáim</a></div>`;
        logActivity('duel', 5 + right);
        gameEvent('duel', 'end', right / set.length * 100);
        fairEnd();
        if (g.ch && g.leave) setTimeout(g.leave, 1500);
        if (!g.bot && !store.isDemo()) { try {
            const on = await reported;
            if (on) await store.duelReport('duel_finish', { p_match: g.match, p_score: me.pts, p_opp_score: op.pts });
            else if (on === false) toast('Ez a meccs most nem került fel a ranglistára.', 4500);
            else await store.duelSave({ name: g.me, opponent: String(g.opp).slice(0, 40), level: g.level, score: me.pts, opp_score: op.pts, result: oppLeft && res !== 'win' ? 'draw' : res }); } catch (e) { toast('A ranglistára most nem sikerült menteni' + (/duel_results|relation/i.test(e.message) ? ' (a parbaj.sql még nincs lefuttatva).' : '.'), 4500); } }
    }
    Track();
}

// ---------- ranglista ----------
async function Board(el) {
    if (store.isDemo()) { el.innerHTML = '<h3>Ranglista</h3><div class="small text-muted">Bemutató módban nincs ranglista.</div>'; return; }
    let rows, tops = null;
    try {
        const [week, month] = await Promise.all([7, 30].map(d => store.duelReport('duel_board', { p_days: d })));
        if (week && month) tops = { week, month }; else rows = await store.duelList(30);
    }
    catch (e) { el.innerHTML = `<h3>Ranglista</h3><div class="small text-muted">${/duel_results|relation|schema/i.test(e.message) ? 'A ranglista még nincs bekapcsolva: az adminnak le kell futtatnia a <code>supabase/parbaj.sql</code> fájlt a Supabase SQL Editorban.' : esc(e.message)}</div>`; return; }
    const weekAgo = Date.now() - 7 * 86400000;
    const Agg = (list) => {
        const m = new Map();
        for (const r of list) { const x = m.get(r.user_id) || { name: r.name, w: 0, d: 0, l: 0, pts: 0, n: 0 }; x.name = x.name || r.name; x[r.result[0]]++; x.pts += r.score; x.n++; m.set(r.user_id, x); }
        return [...m.entries()].map(([id, x]) => ({ id, ...x, rating: x.w * 3 + x.d + Math.round(x.pts / 1000) })).sort((a, b) => b.rating - a.rating || b.pts - a.pts).slice(0, 15);
    };
    let tab = 'week';
    const me = store.currentUser().id;
    const Draw = () => {
        const list = tops ? tops[tab] : Agg(tab === 'week' ? rows.filter(r => new Date(r.created_at).getTime() > weekAgo) : rows);
        el.innerHTML = `<div class="d-flex align-items-center mb-2"><h3 class="mb-0 me-auto"><i class="fa-solid fa-trophy text-warning me-2"></i>Ranglista</h3>
            <div class="btn-group btn-group-sm"><button class="btn ${tab === 'week' ? 'btn-ink' : 'btn-outline-secondary'}" data-t="week">Hét</button><button class="btn ${tab === 'month' ? 'btn-ink' : 'btn-outline-secondary'}" data-t="month">30 nap</button></div></div>
            ${list.length ? `<table class="table table-sm mb-0"><thead><tr><th>#</th><th>Név</th><th class="text-end">GY / D / V</th><th class="text-end">Pont</th></tr></thead><tbody>
            ${list.map((x, i) => `<tr class="${x.me || x.id === me ? 'table-warning' : ''}"><td>${['🥇', '🥈', '🥉'][(x.place || i + 1) - 1] || x.place || i + 1}</td><td>${esc(x.name)}</td><td class="text-end small">${x.w} / ${x.d} / ${x.l}</td><td class="text-end fw-bold">${x.rating}</td></tr>`).join('')}</tbody></table>
            <div class="small text-muted mt-1">Győzelem 3 pont, döntetlen 1, és minden 1000 meccspont +1. A gép elleni meccs nem számít.${tops ? ' Ugyanazzal az ellenféllel naponta 5 meccs számít, és csak az, amelyiknél a két játékos eredménye egyezik. A frissen kilépett ellenfél veresége pár perc múlva jelenik meg.' : ''}</div>` : '<div class="small text-muted">Még nincs meccs ebben az időszakban. Legyél te az első!</div>'}`;
        el.querySelectorAll('[data-t]').forEach(b => b.addEventListener('click', () => { tab = b.dataset.t; Draw(); }));
    };
    Draw();
}
