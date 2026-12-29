// Heti bajnoksag (#/cup): napi kihivas a sajat szinten, ranglista becenevvel, bajnokok csarnoka.
// #/cup/play = a mai kihivas. A kerdest, az idot es a pontot a szerver adja (supabase/bajnoksag.sql).
import * as store from '../store.js';
import { esc, toast, levelBadge } from '../ui.js';
import { setAiContext } from '../ai.js';
import { logActivity } from '../activity.js';
import { FEATURES, featureOn } from '../features.js';
import { fairStart, fairEnd } from '../fairplay.js';
import { chase, timeLeft, levelBoard } from '../cup.js';
import '../pagebuttons.js';

const AVATARS = ['🦊', '🐻', '🐼', '🦁', '🐯', '🐸', '🐙', '🦉', '🐧', '🐺', '🦄', '🐲', '🐝', '🦖', '🐬', '🦜'];
const NICK_A = ['Fürge', 'Bátor', 'Vidám', 'Ravasz', 'Szuper', 'Villám', 'Bölcs', 'Merész', 'Kócos', 'Éber'];
const NICK_B = ['Róka', 'Medve', 'Bagoly', 'Tigris', 'Hód', 'Sárkány', 'Pingvin', 'Farkas', 'Delfin', 'Sas'];
const Rand = (a) => a[Math.floor(Math.random() * a.length)];
const RandNick = () => `${Rand(NICK_A)} ${Rand(NICK_B)} ${10 + Math.floor(Math.random() * 90)}`;
const MEDAL = ['🥇', '🥈', '🥉'];
const DOW = ['H', 'K', 'Sze', 'Cs', 'P', 'Szo', 'V'];
// a pontot ado jatekok: [funkcio, legtobb pont egy korert]
const GAMES = [['escape', 40], ['duel', 20], ['runner', 15], ['blocks', 15], ['letters', 15], ['vocab', 10, 'Témakvíz (Szavak témánként)'], ['stress', 10]];

function Shell(main, html) { main.innerHTML = `<div class="lp-page lp-cup">${html}</div>`; }
function Failed(main, e) {
    const missing = /cup_|schema cache|does not exist/i.test(e.message || '');
    const admin = store.currentUser()?.role === 'admin';
    Shell(main, `<div class="lp-section-title"><i class="fa-solid fa-trophy"></i>Heti bajnokság</div><div class="lp-box">${missing
        ? `A bajnokság hamarosan indul!${admin ? ' <div class="small text-muted mt-2">Szólj az oldal fejlesztőjének (hibakód: DB-bajnoksag).</div>' : ''}`
        : `Most nem érem el a bajnokságot. ${esc(e.message)} <div class="mt-2"><button class="btn btn-sm btn-ink" data-page="reload">Újra</button></div>`}</div>`);
}

export async function viewCup(main, arg) {
    setAiContext('Heti bajnokság');
    if (store.isDemo()) { Shell(main, '<div class="lp-section-title"><i class="fa-solid fa-trophy"></i>Heti bajnokság</div><div class="lp-box">Bemutató módban nincs bajnokság, mert ahhoz valódi játékosok kellenek.</div>'); return; }
    let st;
    try { st = await store.cupCall('cup_state'); } catch (e) { Failed(main, e); return; }
    if (arg === 'play' && st.joined) return PlayIntro(main, st);
    Home(main, st);
}

// ---------- fooldal ----------
function Home(main, st) {
    const last = st.hall[0];
    const champ = last && (last.top.find(t => t.level === st.level) || last.top[0]);
    Shell(main, `
        <section class="lp-cup-hero"><div class="cup">🏆</div><div class="flex-grow-1">
            <h1>Heti bajnokság</h1><div>Hátravan: <b>${timeLeft(st.ends_at)}</b> · hétfőn mindenki nulláról indul</div>
            ${last ? `<div class="champ">Múlt heti ${st.by_level ? esc(champ.level) + '-es ' : ''}bajnok: ${esc(champ.avatar)} <b>${esc(champ.nick)}</b>, ${champ.pts} pont${champ.me ? ' – ez te vagy! 👑' : ''}</div>` : ''}</div></section>
        <div class="row g-3">
            <div class="col-lg-6">${st.joined ? MyCard(st) : ''}<div id="lp_cup_join">${st.joined ? '' : JoinHtml(st)}</div>${st.joined ? GamesCard(st) : ''}</div>
            <div class="col-lg-6"><div id="lp_cup_board">${BoardHtml(st)}</div>${HallHtml(st)}</div>
        </div>${RulesHtml(st)}`);
    if (!st.joined) BindJoin(main, st);
    const edit = document.getElementById('lp_cup_edit');
    if (edit) edit.addEventListener('click', () => { document.getElementById('lp_cup_join').innerHTML = JoinHtml(st); BindJoin(main, st); });
    const leave = document.getElementById('lp_cup_leave');
    // ketszer kell megnyomni, igy veletlenul nem lehet kilepni
    if (leave) leave.addEventListener('click', async () => {
        if (!leave.dataset.sure) { leave.dataset.sure = '1'; leave.textContent = 'Biztosan? Nyomd meg még egyszer'; return; }
        try { await store.cupCall('cup_leave'); toast('Kiszálltál, már nem látszol a ranglistán. Bármikor visszajöhetsz, a pontjaid megmaradnak.', 4500); viewCup(main); } catch (e) { toast(e.message, 4000); }
    });
    BindBoard(main, st);
}

function BindBoard(main, st) {
    const box = document.getElementById('lp_cup_board');
    box.querySelectorAll('[data-lv]').forEach(b => b.addEventListener('click', () => { box.innerHTML = BoardHtml(st, b.dataset.lv); BindBoard(main, st); }));
    box.querySelectorAll('[data-reset]').forEach(b => b.addEventListener('click', async () => {
        if (!b.dataset.sure) { b.dataset.sure = '1'; b.textContent = 'Biztos?'; return; }
        try { await store.cupCall('cup_admin_reset_nick', { p_nick: b.dataset.reset }); toast('A becenév lecserélve.'); viewCup(main); } catch (e) { toast(e.message, 4000); }
    }));
}

function MyCard(st) {
    const c = chase(st);
    const left = st.daily.total - st.daily.answered;
    const line = !c.me ? 'Ezen a héten még nincs pontod. Játszd le a mai kihívást!'
        : c.next ? `Még <b>${c.gap} pont</b>, és megelőzöd: ${esc(c.next.avatar)} <b>${esc(c.next.nick)}</b>` : 'Te vezetsz! 👑 Tartsd meg a helyed.';
    return `<div class="lp-box">
        <div class="lp-cup-me"><span class="av">${esc(st.avatar)}</span><div class="flex-grow-1"><b>${esc(st.nick)}</b> <button class="btn btn-link btn-sm p-0 ms-1" id="lp_cup_edit">módosítás</button><div class="small text-muted">${line}</div></div>
            <div class="text-end"><div class="pts">${c.pts}</div><div class="small text-muted">${c.me ? c.me.place + '. hely' : 'pont'}</div></div></div>
        ${WeekHtml(st)}
        ${left ? `<a class="btn btn-lp btn-lg w-100" href="#/cup/play"><i class="fa-solid fa-play me-2"></i>${st.daily.answered ? `Mai kihívás folytatása (${left} kérdés van hátra)` : 'Mai kihívás: 10 kérdés'}</a>`
            : `<div class="lp-tip mb-0">✅ A mai kihívás kész: <b>${st.daily.pts} pont</b>. Holnap új kérdések várnak.</div>`}
        ${st.prev_pts ? `<div class="small text-muted mt-2">Múlt heti pontod: ${st.prev_pts}. ${c.pts > st.prev_pts ? 'Már túl is szárnyaltad magad! 💪' : 'Meg tudod dönteni?'}</div>` : ''}</div>`;
}

function WeekHtml(st) {
    const base = new Date(st.week + 'T12:00:00Z');
    const list = DOW.map((n, i) => {
        const d = new Date(base); d.setUTCDate(d.getUTCDate() + i);
        const k = d.toISOString().slice(0, 10), x = st.days[k];
        return { n, k, pts: x ? x.daily + x.games : 0 };
    });
    const counted = new Set([...list].filter(d => d.pts).sort((a, b) => b.pts - a.pts).slice(0, 5).map(d => d.k));
    return `<div class="lp-cup-week">${list.map(d => `<div class="${d.k === st.today ? 'today' : ''} ${counted.has(d.k) ? 'on' : ''}"><small>${d.n}</small><b>${d.pts || (d.k < st.today ? '–' : '')}</b></div>`).join('')}</div>
        <div class="small text-muted mb-3">Az 5 legjobb napod számít, így két nap kimaradhat.</div>`;
}

function GamesCard(st) {
    const { app, mine } = store.settingsNow();
    const user = store.currentUser();
    const got = (st.days[st.today] || { games: 0 }).games;
    const list = GAMES.map(([id, max, label]) => ({ f: FEATURES.find(f => f.id === id), max, label })).filter(x => x.f && featureOn(x.f.id, user, app, mine));
    return `<div class="lp-box"><h3>Plusz pont játékokkal <span class="small text-muted fw-normal">ma ${got} / 60</span></h3>
        <div class="progress mb-3" style="height:8px"><div class="progress-bar bg-success" style="width:${Math.min(100, got / 60 * 100)}%"></div></div>
        ${list.map(x => `<a class="lp-cup-game" href="${x.f.href}"><i class="fa-solid ${x.f.icon} fa-fw"></i><span class="flex-grow-1">${esc(x.label || x.f.label)}</span><small>max. +${x.max}</small></a>`).join('')}</div>`;
}

function BoardHtml(st, level = st.level) {
    const { board, bots } = levelBoard(st, level);
    const rows = [...board, ...bots].sort((a, b) => b.pts - a.pts || (a.bot ? 1 : 0) - (b.bot ? 1 : 0));
    return `<div class="lp-box"><h3><i class="fa-solid fa-ranking-star me-2 text-warning"></i>E heti állás${st.by_level ? `: ${esc(level)}` : ''}</h3>
        ${st.by_level ? `<div class="d-flex flex-wrap gap-1 mb-2" role="group" aria-label="Szint">${['A1', 'A2', 'B1', 'B2', 'C1'].map(l => `<button class="btn btn-sm ${l === level ? 'btn-ink' : 'btn-outline-secondary'}" data-lv="${l}" aria-pressed="${l === level}">${l}${st.joined && l === st.level ? ' (te)' : ''}</button>`).join('')}</div>` : ''}
        ${board.length ? '' : `<p class="small text-muted mb-2">${level !== st.level ? 'Ezen a szinten a héten még senki sem játszott.' : 'Ezen a héten még senki sem játszott. Legyél te az első!'}</p>`}
        <ol class="lp-cup-board">${rows.map(x => `<li class="${x.me ? 'me' : ''} ${x.bot ? 'bot' : ''}"><span class="pl">${x.bot ? '·' : MEDAL[x.place - 1] || x.place + '.'}</span><span class="av">${esc(x.avatar)}</span>
            <span class="nm">${esc(x.nick)}${x.me ? ' <em>(te)</em>' : ''} ${x.bot ? '<small class="tag">gép</small>' : levelBadge(x.level)}</span>
            ${st.admin && !x.me && !x.bot ? `<button class="btn btn-link btn-sm p-0 text-muted" data-reset="${esc(x.nick)}" title="Sértő becenév cseréje semlegesre">név csere</button>` : ''}<b>${x.pts}</b></li>`).join('')}</ol>
        ${bots.length ? '<div class="small text-muted mt-2">Amíg kevesen vagyunk, három gépi játékos diktálja a tempót. Helyezést és bajnoki címet nem kaphatnak.</div>' : ''}</div>`;
}

function HallHtml(st) {
    if (!st.hall.length) return '';
    const f = (d) => new Date(d + 'T12:00:00').toLocaleDateString('hu-HU', { month: 'short', day: 'numeric' });
    return `<div class="lp-box"><h3><i class="fa-solid fa-crown me-2 text-warning"></i>Bajnokok csarnoka</h3>
        ${st.hall.map(h => `<div class="lp-cup-hall"><small>${f(h.week)} hete</small><div>${h.top.map((t, i) => `<span class="${t.me ? 'me' : ''}">${st.by_level ? levelBadge(t.level) : MEDAL[i]} ${esc(t.avatar)} ${esc(t.nick)} <small>${t.pts}</small></span>`).join('')}</div></div>`).join('')}</div>`;
}

function RulesHtml(st) {
    return `<details class="lp-box lp-cup-rules"><summary>Hogyan működik?</summary><ul class="mb-2 mt-2">
        <li><b>Napi kihívás:</b> naponta egyszer 10 kérdés a saját szinteden, kérdésenként 20 másodperc. A jó válasz 10 pont, a gyorsaságért még legfeljebb 5 jár.</li>
        <li><b>Mindenki a saját szintjén játszik,</b> ${st.by_level ? 'és minden szintnek külön ranglistája és bajnoka van. A szinted a heti első játékodnál rögzül. Magasabb szintre a következő héttől léphetsz, alacsonyabbra csak négy hét után.' : 'ugyanannyi pontért, így kezdő és haladó is nyerhet. A szinted a heti első kihívásnál rögzül.'}</li>
        <li><b>Játékok:</b> naponta még legfeljebb 60 pontot gyűjthetsz velük.</li>
        <li><b>A hét 5 legjobb napja számít.</b> Vasárnap éjfélkor zárul a hét, ekkor dől el, ki a bajnok.</li>
        <li><b>Tiszta játék:</b> amíg pontért játszol, az AI segítő és a szókártya nem használható.</li>
        <li><b>A többiek csak ezt látják:</b> beceneved, figurád, szinted és pontjaid.</li></ul>
        ${st.joined ? '<button class="btn btn-sm btn-light" id="lp_cup_leave">Kiszállok a bajnokságból</button>' : ''}</details>`;
}

// ---------- beszallas, becenev ----------
function JoinHtml(st) {
    const av = st.avatar || Rand(AVATARS);
    return `<form class="lp-box" id="lp_cup_form"><h3>${st.joined ? 'Beceneved és figurád' : 'Szállj be!'}</h3>
        ${st.joined ? '' : '<p class="small text-muted">Napi 10 kérdés, pár perc. Válassz becenevet, a többiek csak ezt látják rólad, a valódi nevedet nem.</p>'}
        <label class="form-label small mb-1" for="lp_cup_nick">Becenév</label>
        <div class="input-group mb-3"><input class="form-control" id="lp_cup_nick" maxlength="20" autocomplete="off" value="${esc(st.nick || RandNick())}"><button class="btn btn-outline-secondary" type="button" id="lp_cup_dice" title="Másik ötlet" aria-label="Másik becenév-ötlet"><i class="fa-solid fa-dice"></i></button></div>
        <div class="lp-cup-avs" role="radiogroup" aria-label="Figura">${AVATARS.map(a => `<button type="button" role="radio" aria-checked="${a === av}" data-av="${a}">${a}</button>`).join('')}</div>
        <div class="small text-danger mb-2" id="lp_cup_err"></div>
        <button class="btn btn-lp btn-lg w-100">${st.joined ? 'Mentés' : 'Beszállok'}</button></form>`;
}
function BindJoin(main, st) {
    const f = document.getElementById('lp_cup_form'), nick = document.getElementById('lp_cup_nick');
    document.getElementById('lp_cup_dice').addEventListener('click', () => { nick.value = RandNick(); });
    f.querySelectorAll('[data-av]').forEach(b => b.addEventListener('click', () => f.querySelectorAll('[data-av]').forEach(x => x.setAttribute('aria-checked', String(x === b)))));
    f.addEventListener('submit', async (e) => {
        e.preventDefault();
        try {
            await store.cupCall('cup_join', { p_nick: nick.value, p_avatar: f.querySelector('[aria-checked="true"]').dataset.av });
            toast(st.joined ? 'Elmentve.' : 'Beszálltál, sok sikert! 🏆');
            viewCup(main);
        } catch (ex) { document.getElementById('lp_cup_err').textContent = ex.message; }
    });
}

// ---------- a mai kihivas ----------
function PlayIntro(main, st) {
    if (st.daily.answered >= st.daily.total) return Result(main, st.daily.pts, null);
    Shell(main, `<div class="lp-box text-center lp-cup-play"><div style="font-size:52px">🏁</div><h2>Mai kihívás</h2>
        <p>${st.daily.total - st.daily.answered} kérdés, mindegyikre <b>20 másodperc</b>. Minél gyorsabb vagy, annál több pontot kapsz.</p>
        <p class="small text-muted">Ha elindítottad, az óra akkor is megy, ha bezárod az oldalt. Az AI segítő közben pihen.</p>
        <button class="btn btn-lp btn-lg px-5" id="lp_cup_go">${st.daily.answered ? 'Folytatom' : 'Kezdem!'}</button>
        <div class="mt-3"><a href="#/cup" class="small">Vissza a ranglistához</a></div></div>`);
    document.getElementById('lp_cup_go').addEventListener('click', () => Play(main));
}

function Play(main) {
    let tick = null;
    const alive = () => location.hash.startsWith('#/cup/play');
    const Oops = (e, retry) => {
        clearInterval(tick);
        if (!alive()) return;
        toast(e.message, 4000);
        Shell(main, '<div class="lp-box text-center lp-cup-play"><p>Megszakadt a kapcsolat. Az eddigi pontjaid megvannak.</p><button class="btn btn-lp" id="lp_cup_retry">Folytatom</button></div>');
        document.getElementById('lp_cup_retry').addEventListener('click', retry);
    };
    async function Next() {
        clearInterval(tick);
        fairStart();
        let q;
        try { q = await store.cupCall('cup_next'); } catch (e) { return Oops(e, Next); }
        if (!alive()) return;
        if (q.done) { fairEnd(); return Result(main, q.pts, q.answers); }
        const end = performance.now() + q.left * 1000;
        const dots = Array.from({ length: q.n }, (_, i) => `<i class="${q.answers[i] ? (q.answers[i].ok ? 'ok' : 'bad') : i === q.i ? 'on' : ''}"></i>`).join('');
        Shell(main, `<div class="lp-box lp-cup-play" data-noword>
            <div class="d-flex justify-content-between small text-muted mb-2"><span>${q.i + 1} / ${q.n} ${levelBadge(q.level)}</span><span><b id="lp_cup_pts">${q.pts}</b> pont</span></div>
            <div class="lp-cup-dots">${dots}</div>
            <div class="lp-cup-time"><i id="lp_cup_bar"></i></div>
            <div class="lp-cup-q">${esc(q.q).replace(/_{3,}/, '<span class="lp-gapmark">_____</span>')}</div>${q.hint ? `<div class="text-muted mb-2">${esc(q.hint)}</div>` : ''}
            <div class="lp-cup-opts">${q.opts.map((o, k) => `<button class="btn btn-outline-dark" data-o="${k}">${esc(o)}</button>`).join('')}</div>
            <div id="lp_cup_fb" aria-live="polite"></div></div>`);
        window.scrollTo(0, 0);
        let sent = false;
        const Answer = async (k) => {
            if (sent) return; sent = true;
            clearInterval(tick);
            main.querySelectorAll('[data-o]').forEach(b => { b.disabled = true; });
            let r;
            try { r = await store.cupCall('cup_answer', { p_i: q.i, p_choice: k }); } catch (e) { return Oops(e, Next); }
            if (!alive()) return;
            main.querySelectorAll('[data-o]').forEach(b => { const n = +b.dataset.o; if (n === r.correct) b.className = 'btn btn-success'; else if (n === k) b.className = 'btn btn-danger'; });
            document.getElementById('lp_cup_pts').textContent = r.pts;
            main.querySelector('.lp-cup-dots i.on').className = r.ok ? 'ok' : 'bad';
            document.getElementById('lp_cup_fb').innerHTML = `<div class="lp-tip mt-3 mb-0"><b class="${r.ok ? 'text-success' : 'text-danger'}">${r.ok ? `Helyes! +${r.got}` : k < 0 || r.late ? 'Lejárt az idő.' : 'Nem ez az.'}</b> ${esc(r.why)}
                <button class="btn btn-ink w-100 mt-2" id="lp_cup_next">${r.done ? 'Eredmény' : 'Következő'}</button></div>`;
            const nb = document.getElementById('lp_cup_next');
            nb.focus();
            nb.addEventListener('click', async () => {
                nb.disabled = true;
                if (!r.done) return Next();
                fairEnd();
                logActivity('cup', 10);
                Result(main, r.pts, [...q.answers, { ok: r.ok }]);
            });
        };
        main.querySelectorAll('[data-o]').forEach(b => b.addEventListener('click', () => Answer(+b.dataset.o)));
        const bar = document.getElementById('lp_cup_bar');
        const Show = () => {
            if (!bar.isConnected) { clearInterval(tick); return; }
            const left = (end - performance.now()) / 1000;
            bar.style.width = Math.max(0, left / q.secs * 100) + '%';
            bar.className = left < 5 ? 'red' : '';
            if (left <= 0) Answer(-1);
        };
        tick = setInterval(Show, 100); Show();
    }
    Next();
}

async function Result(main, pts, answers) {
    let st;
    try { st = await store.cupCall('cup_state'); } catch (e) { Failed(main, e); return; }
    const c = chase(st), ok = answers ? answers.filter(a => a.ok).length : null;
    Shell(main, `<div class="lp-box text-center lp-cup-play"><div style="font-size:56px">${ok === 10 ? '🎉' : c.me && c.me.place === 1 ? '👑' : '🏆'}</div>
        <h2>${pts} pont ma</h2><p>${ok == null ? 'A mai kihívást már lejátszottad.' : `${ok} / ${answers.length} jó válasz${ok === answers.length ? ', hibátlan!' : '.'}`}</p>
        <p class="fs-5">${c.me ? `Most a <b>${c.me.place}. helyen</b> állsz, ${c.pts} ponttal.` : ''}<br><span class="fs-6 text-muted">${c.next ? `Még ${c.gap} pont, és megelőzöd: ${esc(c.next.avatar)} ${esc(c.next.nick)}` : 'Te vezetsz!'}</span></p>
        <a class="btn btn-lp btn-lg" href="#/cup">Ranglista és további pontok</a></div>`);
}
