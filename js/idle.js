// Automatikus kileptetes tetlenseg utan. Az idot az admin allitja (Beallitasok > Automatikus kileptetes, app_settings.data.idle).
//  - hasznalatnak szamit: kattintas, gepeles, gorgetes, futo probavizsga vagy jatek, felolvasas, hangfelvetel, AI-keres
//  - az utolso percben figyelmeztet; ha letelik, kijelentkeztet, es a szokasos belepo oldalra visz. A helyet es a begepelt,
//    meg el nem mentett szoveget a js/unsaved.js orzi meg, ezert ugyanazzal a fiokkal visszalepve ott folytathato, ahol abbamaradt
//  - bezart oldalnal is telik az ido: a kovetkezo megnyitaskor a belepes jon
//  - az utolso hasznalat ideje kozos a bongeszo osszes lapjan (localStorage)
import * as store from './store.js';
import { fairOn } from './fairplay.js';
import { readJson, writeJson } from './util.js';
import { keepPage, keepUnsaved, takeUnsaved } from './unsaved.js';

const KEY = 'lp_idle';              // { uid, at: utolso hasznalat, touch: utolso erintes, limit: perc, out }
const WARN_MS = 60e3;
const PASSIVE_MS = 3 * 3600e3;      // erintes nelkul (hallgatas, vizsga) legfeljebb ennyi ideig marad belepve
const SAVE_MS = 3000;

// percben; 0 = soha. app: a diak a kezdokepernyore tett oldalt vagy az Android appot hasznalja (sajat telefon)
export const IDLE_DEFAULTS = { admin: 30, teacher: 30, student: 120, app: 10080 };

const Load = () => readJson(KEY);
const Save = (r) => writeJson(KEY, r);
const inApp = () => matchMedia('(display-mode: standalone)').matches;

function Limit(u, rec) {
    const s = store.settingsNow();
    if (s.uid !== u.id) return rec?.limit ?? null;      // a beallitasok meg nem toltodtek be
    const k = u.role === 'student' && inApp() ? 'app' : u.role;
    const v = Number(s.app?.idle?.[k] ?? IDLE_DEFAULTS[k]);
    return Number.isFinite(v) && v >= 0 ? v : IDLE_DEFAULTS.student;
}
const Left = (r) => (r.limit ? r.at + r.limit * 60e3 - Date.now() : Infinity);

let box = null, mode = '';
let left = null;                    // akit ezen a lapon kileptettunk, amig vissza nem lep

// ---------- inditas: lejart-e, amig az oldal be volt zarva (a belepes beolvasasa elott kell hivni) ----------
export function idleAtStart() {
    const r = Load();
    if (!r || !(r.out || Left(r) <= 0)) return;
    localStorage.removeItem(KEY);
    if (!store.dropSession()) return;
    left = { id: r.uid, email: '' };
    if (/^#\/(login|new-password)/.test(location.hash)) return;
    keepPage(r.uid, location.hash);
    history.replaceState(null, '', location.pathname + location.search + '#/login');
}
// akit kileptettunk ({ email }), vagy null: a belepo oldal ebbol tudja, hogy uzenetet kell mutatnia
export function idleNotice() { return left; }
export const IDLE_TEXT = 'Egy ideje nem használtad az oldalt, ezért a biztonságod miatt kiléptettünk. Lépj be újra, és ott folytathatod, ahol abbahagytad.';
// belepes utan hova menjen
export function idleBack() { return takeUnsaved(store.currentUser()?.id) || '#/'; }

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
    if (!u || NewUser(u)) return;
    const now = Date.now();
    if (now - savedAt < SAVE_MS && mode !== 'warn') return;
    const r = Load();
    if (r && r.uid === u.id) {
        if (r.out || Left(r) <= 0) { Leave(u, r); return; }   // pl. alvasbol ebredt a gep: az elso mozdulat mar nem hosszabbit
        if (!touch && now - r.touch > PASSIVE_MS) return;
    }
    savedAt = now;
    Save({ uid: u.id, at: now, touch: touch || !r || r.uid !== u.id ? now : r.touch, limit: Limit(u, r) ?? 0 });
    if (mode === 'warn') Close();
}

function Tick() {
    const u = store.currentUser();
    if (!u) { uid = null; Rejoin(); return; }
    left = null;
    if (NewUser(u)) return;
    let r = Load();
    if (!r || r.uid !== u.id) { Reset(u); return; }
    if (r.out) { Leave(u, r); return; }
    const limit = Limit(u, r);
    if (limit !== null && limit !== r.limit) { r = { ...r, limit }; Save(r); }
    if (Left(r) > 0 && (fairOn() || window.speechSynthesis?.speaking)) { Seen(false); r = Load() || r; }
    const ms = Left(r);
    if (ms <= 0) Leave(u, r);
    else if (ms <= WARN_MS) Warn(ms);
    else if (mode === 'warn') Close();      // egy masik lapon folytatta
}

// ---------- ablakok ----------
function Open(m, html) {
    mode = m;
    if (!box) {
        box = document.createElement('dialog');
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

function Warn(ms) {
    const s = Math.max(1, Math.ceil(ms / 1000));
    if (mode !== 'warn') {
        Open('warn', `<div class="lp-idle-box"><h3 id="lp_idle_h"><i class="fa-regular fa-clock text-danger me-2"></i>Itt vagy még?</h3>
            <p>Egy ideje nem használtad az oldalt. Biztonsági okból <b><span data-s></span> másodperc</b> múlva kiléptetünk.</p>
            <button type="button" class="btn btn-lp">Itt vagyok, folytatom</button></div>`);
        box.querySelector('button').addEventListener('click', () => Seen(true));
    }
    box.querySelector('[data-s]').textContent = s;
}

// ---------- kileptetes: a szokasos belepo oldal jon, rovid uzenettel ----------
function Leave(u, r) {
    Close();
    keepUnsaved(u.id);
    left = u;
    window.speechSynthesis?.cancel();
    document.dispatchEvent(new CustomEvent('lp:locked'));
    // csak az elso lap jelentkeztet ki, a tobbi mar csak atall a belepesre
    if (r.out) store.forgetUser();
    else { Save({ ...r, out: true }); store.idleSignOut(); }
    if (location.hash === '#/login') document.dispatchEvent(new CustomEvent('lp:auth-changed'));
    else location.hash = '#/login';
}
// egy masik lapon mar visszalepett: itt is folytathatja
async function Rejoin() {
    const r = Load();
    if (!left || !r || r.out) return;
    const same = r.uid === left.id;
    left = null;
    if (same && await store.resumeSession().catch(() => null)) location.hash = idleBack();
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
