// Automatikus kileptetes tetlenseg utan. Az idot az admin allitja (Beallitasok > Automatikus kileptetes, app_settings.data.idle).
//  - hasznalatnak szamit: kattintas, gepeles, gorgetes, futo probavizsga vagy jatek, felolvasas, hangfelvetel, AI-keres
//  - az utolso percben figyelmeztet; ha letelik, kijelentkeztet, es a belepo oldal kepe takarja el a lapot. A lap alatta erintetlen marad,
//    ezert ugyanazzal a fiokkal visszalepve minden ott folytathato, ahol abbamaradt
//  - bezart oldalnal is telik az ido: a kovetkezo megnyitaskor a belepes jon
//  - az utolso hasznalat ideje kozos a bongeszo osszes lapjan (localStorage)
import * as store from './store.js';
import { esc } from './ui.js';
import { fairOn } from './fairplay.js';

const KEY = 'lp_idle';              // { uid, at: utolso hasznalat, touch: utolso erintes, limit: perc, out }
const WARN_MS = 60e3;
const PASSIVE_MS = 3 * 3600e3;      // erintes nelkul (hallgatas, vizsga) legfeljebb ennyi ideig marad belepve
const SAVE_MS = 3000;

// percben; 0 = soha. app: a diak a kezdokepernyore tett oldalt vagy az Android appot hasznalja (sajat telefon)
export const IDLE_DEFAULTS = { admin: 30, teacher: 30, student: 120, app: 10080 };

const Load = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } };
const Save = (r) => { try { localStorage.setItem(KEY, JSON.stringify(r)); } catch (e) { /* tele a tarhely */ } };
const inApp = () => matchMedia('(display-mode: standalone)').matches;

function Limit(u, rec) {
    const s = store.settingsNow();
    if (s.uid !== u.id) return rec?.limit ?? null;      // a beallitasok meg nem toltodtek be
    const k = u.role === 'student' && inApp() ? 'app' : u.role;
    const v = Number(s.app?.idle?.[k] ?? IDLE_DEFAULTS[k]);
    return Number.isFinite(v) && v >= 0 ? v : IDLE_DEFAULTS.student;
}
const Left = (r) => (r.limit ? r.at + r.limit * 60e3 - Date.now() : Infinity);

let box = null, mode = '', lockedHash = '', backTo = '', notice = false;

// ---------- inditas: lejart-e, amig az oldal be volt zarva (a belepes beolvasasa elott kell hivni) ----------
export function idleAtStart() {
    const r = Load();
    if (!r || !(r.out || Left(r) <= 0)) return;
    localStorage.removeItem(KEY);
    if (!store.dropSession()) return;
    notice = true;
    backTo = location.hash;
    if (/^#?\/?$/.test(location.hash)) { backTo = ''; history.replaceState(null, '', location.pathname + location.search + '#/login'); }
}
export function idleNotice() { return notice; }
// belepes utan hova menjen
export function idleBack() { const h = backTo; backTo = ''; notice = false; return h && !/^#\/(login|new-password)/.test(h) ? h : '#/'; }

// ---------- figyeles ----------
let savedAt = 0, uid = null;
// most lepett be valaki ezen a lapon: a korabbi ido mar nem szamit
function NewUser(u) {
    if (u.id === uid) return false;
    uid = u.id;
    Reset(u);
    return true;
}
function Reset(u) {
    const now = savedAt = Date.now();
    Save({ uid: u.id, at: now, touch: now, limit: Limit(u, null) ?? 0 });
}
function Seen(touch) {
    const u = store.currentUser();
    if (!u || mode === 'lock' || NewUser(u)) return;
    const now = Date.now();
    if (now - savedAt < SAVE_MS && mode !== 'warn') return;
    const r = Load();
    if (r && r.uid === u.id) {
        if (r.out || Left(r) <= 0) { Lock(u, r); return; }   // pl. alvasbol ebredt a gep: az elso mozdulat mar nem hosszabbit
        if (!touch && now - r.touch > PASSIVE_MS) return;
    }
    savedAt = now;
    Save({ uid: u.id, at: now, touch: touch || !r || r.uid !== u.id ? now : r.touch, limit: Limit(u, r) ?? 0 });
    if (mode === 'warn') Close();
}

function Tick() {
    const u = store.currentUser();
    if (!u) { uid = null; return; }
    if (mode !== 'lock' && NewUser(u)) return;
    let r = Load();
    if (mode === 'lock') {
        // egy masik lapon mar visszalepett
        if (r && !r.out && r.uid === u.id && Left(r) > 0) Unlock();
        else if (r && !r.out && r.uid !== u.id) location.reload();
        return;
    }
    if (!r || r.uid !== u.id) { Reset(u); return; }
    if (r.out) { Lock(u, r); return; }
    const limit = Limit(u, r);
    if (limit !== null && limit !== r.limit) { r = { ...r, limit }; Save(r); }
    if (Left(r) > 0 && (fairOn() || window.speechSynthesis?.speaking)) { Seen(false); r = Load() || r; }
    const left = Left(r);
    if (left <= 0) Lock(u, r);
    else if (left <= WARN_MS) Warn(left);
    else if (mode === 'warn') Close();      // egy masik lapon folytatta
}

// ---------- ablakok ----------
function Open(m, html) {
    mode = m;
    if (!box) {
        box = document.createElement('dialog');
        box.addEventListener('cancel', (e) => { if (mode === 'lock') e.preventDefault(); });
        box.addEventListener('close', () => { if (mode === 'lock') box.showModal(); });
        // a lap sajat billentyui (jatekok, lapozas) ne kapjak meg, amit ide irnak
        box.addEventListener('keydown', (e) => { e.stopPropagation(); if (mode === 'warn') Seen(true); });
        document.body.appendChild(box);
    }
    box.className = 'lp-idle ' + m;
    box.setAttribute('aria-labelledby', 'lp_idle_h');
    box.innerHTML = html;
    if (box.open) box.close();
    if (!box.open) box.showModal();
}
function Close() { mode = ''; if (box?.open) box.close(); }

function Warn(left) {
    const s = Math.max(1, Math.ceil(left / 1000));
    if (mode !== 'warn') {
        Open('warn', `<div class="lp-idle-box"><h3 id="lp_idle_h"><i class="fa-regular fa-clock text-danger me-2"></i>Itt vagy még?</h3>
            <p>Egy ideje nem használtad az oldalt. Biztonsági okból <b><span data-s></span> másodperc</b> múlva kiléptetünk.</p>
            <button type="button" class="btn btn-lp">Itt vagyok, folytatom</button></div>`);
        box.querySelector('button').addEventListener('click', () => Seen(true));
    }
    box.querySelector('[data-s]').textContent = s;
}

async function Lock(u, r) {
    if (mode === 'lock') return;
    lockedHash = location.hash;
    const demo = store.isDemo();
    Open('lock', `<div class="lp-idle-brand"><img src="icons/logo-96.png" alt="" width="40" height="40">Londinium</div>
        <form class="lp-idle-box"><h3 id="lp_idle_h">Belépés</h3>
        <div class="alert alert-secondary small">Egy ideje nem használtad az oldalt, ezért a biztonságod miatt kiléptettünk. Lépj be újra, és ott folytathatod, ahol abbahagytad.</div>
        ${demo ? '' : `<label class="form-label" for="lp_idle_mail">E-mail</label><input class="form-control mb-2" id="lp_idle_mail" type="email" autocomplete="username" value="${esc(u.email)}" readonly>
        <label class="form-label" for="lp_idle_pw">Jelszó</label><input class="form-control mb-3" id="lp_idle_pw" name="pw" type="password" autocomplete="current-password" required>`}
        <button class="btn btn-lp w-100" disabled>Belépés</button>
        <div class="small text-danger mt-2" role="alert" data-msg></div>
        <button type="button" class="btn btn-link btn-sm p-0 mt-2" data-other>Másik fiókkal lépek be, vagy elfelejtettem a jelszavam</button></form>`);
    window.speechSynthesis?.cancel();
    document.dispatchEvent(new CustomEvent('lp:locked'));
    const f = box.querySelector('form'), b = f.querySelector('.btn-lp'), msg = f.querySelector('[data-msg]');
    f.querySelector('[data-other]').addEventListener('click', async () => {
        await out;
        store.dropSession();
        localStorage.removeItem(KEY);
        location.hash = '#/login';
        location.reload();
    });
    f.addEventListener('submit', async (e) => {
        e.preventDefault();
        msg.textContent = '';
        b.disabled = true;
        try {
            if (demo) store.demoLogin(u.id); else await store.signIn(u.email, f.pw.value);
            Unlock();
        } catch (ex) {
            const { HuError } = await import('./views/home.js');
            msg.textContent = navigator.onLine ? HuError(ex.message) : 'Nincs internet. Próbáld újra, ha van kapcsolat.';
        } finally { b.disabled = false; }
    });
    // csak az elso lap jelentkeztet ki, a tobbi csak eltakarja magat
    const first = !r.out;
    if (first) Save({ ...r, out: true });
    const out = first ? store.idleSignOut() : Promise.resolve();
    await out;
    b.disabled = false;
    f.pw?.focus();
}

function Unlock() {
    Reset(store.currentUser());
    Close();
    if (location.hash !== lockedHash) document.dispatchEvent(new CustomEvent('lp:auth-changed'));
}

export function initIdle() {
    for (const ev of ['pointerdown', 'pointermove', 'keydown', 'wheel', 'touchmove', 'input']) {
        window.addEventListener(ev, (e) => { if (e.isTrusted) Seen(true); }, { capture: true, passive: true });
    }
    // hanglejatszas, felvetel, AI-keres: magatol halad, de hasznalatnak szamit
    document.addEventListener('lp:alive', () => Seen(false));
    // a keretben futo jatek erintesei (js/views/runner.js)
    window.addEventListener('lp:touch', () => Seen(true));
    document.addEventListener('visibilitychange', () => { if (!document.hidden) Tick(); });
    window.addEventListener('focus', Tick);
    window.addEventListener('storage', (e) => { if (e.key === KEY) Tick(); });
    uid = store.currentUser()?.id || null;
    setInterval(Tick, 1000);
    Tick();
}
