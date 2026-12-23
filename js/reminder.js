// Napi emlekezteto ezen a keszuleken (web push). Ugy mukodik, mint a tobbi appban: a telefonos app egyszer megkerdezi
// az engedelyt, es ha megkapta, az emlekezteto magatol bekapcsol (18:00). Az idopont atallithato, barmikor kikapcsolhato.
// A kuldest a szerver vegzi (supabase/emlekezteto.sql + supabase/functions/emlekezteto), ezert zart oldalnal is megjon.
import * as store from './store.js';
import { esc, toast } from './ui.js';
import { GivenName } from './views/home.js';

const KEY = 'lp_reminder';          // { uid, at, day } ezen a keszuleken; day: mikor egyeztettunk utoljara a szerverrel
const LATER = 'lp_reminder_later';  // a kezdolapi ajanlat eddig ne jojjon elo
const ASKED = 'lp_reminder_asked';  // mikor kerdezte meg az app magatol az engedelyt
const DEFAULT_AT = '18:00';
// amit a tanulo valasztott: 'off' vagy az idopont (kilepes utan is megmarad)
const PrefKey = () => 'lp_reminder_pref_' + store.currentUser().id;
const Pref = () => localStorage.getItem(PrefKey());

function Local() { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } }
function SaveLocal(at) { localStorage.setItem(KEY, JSON.stringify({ uid: store.currentUser().id, at, day: store.localDay() })); }

const supported = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
const isIos = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

// be van-e kapcsolva itt, ennek a felhasznalonak: az idopont, vagy null
export function reminderAt() {
    const l = Local(), u = store.currentUser();
    return l && u && l.uid === u.id && supported() && Notification.permission === 'granted' ? l.at : null;
}

const KeyBytes = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));

// ha valamelyik lepes nem valaszol, ne varjunk ra orokke
const Within = (promise, sec, msg) => {
    let t;
    return Promise.race([promise, new Promise((ok, no) => { t = setTimeout(() => no(new Error(msg)), sec * 1000); })]).finally(() => clearTimeout(t));
};
const inApp = () => matchMedia('(display-mode: standalone)').matches;
// Az 1.1.1 elotti Android app nem tud ertesitest kuldeni: ott a Chrome kerdes nelkul elutasitja az engedelyt.
// Ha az app fent van a telefonon, a Chrome-ban megnyitott oldal engedelye is az appon mulik.
const APP_HELP = 'A LinguaPort app most nem küldhet értesítést. 1. Frissítsd a Play Áruházban, aztán zárd be teljesen, és nyisd meg újra. 2. Ha már a legújabb: tartsd nyomva a LinguaPort ikonját, majd Alkalmazásinfó → Értesítések → engedélyezd.';
const isAndroid = () => /Android/.test(navigator.userAgent);
const androidApp = () => inApp() && isAndroid();
// a bongeszo neha csendben osszecsukja a kerdest
const noAnswer = () => androidApp() ? APP_HELP
    : 'Még nem engedélyezted az értesítést. Ha nem látod a kérdést, koppints a címsor bal szélén lévő ikonra, engedélyezd az értesítéseket, aztán nyomd meg újra a gombot.';

async function Subscribe(key) {
    const reg = await Within(navigator.serviceWorker.ready, 10, 'Az oldal még nem töltött be teljesen. Frissítsd az oldalt, és próbáld újra.');
    const want = KeyBytes(key);
    let sub = await reg.pushManager.getSubscription();
    if (sub) {
        const has = sub.options.applicationServerKey ? new Uint8Array(sub.options.applicationServerKey) : want;
        if (has.length !== want.length || has.some((b, i) => b !== want[i])) { await sub.unsubscribe(); sub = null; }
    }
    return sub || reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: want });
}

// status: kiirja, eppen mire varunk
async function TurnOn(at, status = () => {}) {
    let p = Notification.permission;
    if (p === 'default') {
        status('Engedélyezd az értesítést a felugró kérdésnél…');
        p = await Within(Notification.requestPermission(), 20, noAnswer());
        if (p === 'default') throw new Error(noAnswer());
    }
    if (p !== 'granted') throw new Error(androidApp() ? APP_HELP
        : 'Az értesítés le van tiltva. Engedélyezd a LinguaPort értesítéseit a beállításokban, aztán próbáld újra.' + (isAndroid() ? ' Ha a LinguaPort app is fent van a telefonodon, frissítsd a Play Áruházban.' : ''));
    status('Bekapcsolás…');
    await Within(Register(at), 30, 'Nem jött válasz. Nézd meg, van-e internet, és próbáld újra.');
}

async function Register(at) {
    const key = await store.reminderKey();
    if (!key) throw new Error('Az emlékeztető a szerveren még nincs beállítva. Próbáld meg később.');
    const sub = await Subscribe(key);
    await store.reminderSave(sub.toJSON(), at, GivenName(store.currentUser()));
    SaveLocal(at);
    localStorage.setItem(PrefKey(), at);
}

async function TurnOff() {
    const reg = await navigator.serviceWorker.getRegistration();
    const sub = reg && await reg.pushManager.getSubscription();
    if (sub) { await store.reminderRemove(sub.endpoint); await sub.unsubscribe(); }
    localStorage.removeItem(KEY);
}

// kilepeskor a keszulek ne kapja tovabb az elozo felhasznalo ertesiteseit
export async function reminderSignOut() { if (reminderAt()) { try { await TurnOff(); } catch (e) { /* offline */ } } }

// naponta egyszer egyeztet: a bongeszo neha uj cimet ad a keszuleknek, azt a szervernek is tudnia kell
export async function reminderSync() {
    const at = reminderAt();
    if (!at || store.isDemo() || Local().day === store.localDay()) return;
    try { await TurnOn(at); } catch (e) { /* majd holnap */ }
}

// az app elso megnyitasakor magatol bekapcsol; true, ha be van kapcsolva
async function AutoOn() {
    const pref = Pref();
    if (pref === 'off' || !supported()) return false;
    if (Notification.permission === 'default') {
        // magatol csak az app kerdez (bongeszoben zavaro lenne), es elutasitas utan leghamarabb 2 het mulva ujra
        const d = new Date(); d.setDate(d.getDate() - 14);
        if (!androidApp() || (localStorage.getItem(ASKED) || '') > store.localDay(d)) return false;
        const t0 = Date.now();
        const p = await Notification.requestPermission();
        // a regi app azonnal, kerdes nelkul utasit el: az nem szamit megkerdezesnek
        if (p !== 'granted') { if (Date.now() - t0 > 700) localStorage.setItem(ASKED, store.localDay()); return false; }
    }
    if (Notification.permission !== 'granted') return false;
    const at = pref || DEFAULT_AT;
    try { await Within(Register(at), 30, ''); } catch (e) { return false; }
    toast(`Minden nap ${at} körül emlékeztetlek a tanulásra. A Beállításokban átállíthatod vagy kikapcsolhatod.`, 6000);
    return true;
}

const OnText = (at) => `Rendben, minden nap ${at} körül szólok.`;

// ---------- kezdolapi ajanlat ----------
export async function renderReminderOffer(el) {
    if (!el || store.isDemo() || !supported() || reminderAt() || Notification.permission === 'denied') return;
    // amig a szerveren nincs beallitva, nem ajanljuk fel
    try { if (!await store.reminderKey()) return; } catch (e) { return; }
    if (await AutoOn()) return;
    if (Pref() === 'off' || (localStorage.getItem(LATER) || '') > store.localDay()) return;
    if (!el.isConnected) return;
    el.innerHTML = `<form class="lp-banner"><i class="fa-regular fa-bell"></i>
        <div class="flex-grow-1"><b>Szóljak minden nap, hogy gyakorolj?</b><br><small>Egy rövid értesítés a telefonodra, amikor neked jó. Bármikor kikapcsolhatod.</small></div>
        <input class="form-control form-control-sm w-auto" type="time" name="at" value="${DEFAULT_AT}" required aria-label="Az emlékeztető időpontja">
        <button class="btn btn-sm btn-ink">Igen, kérem</button>
        <button type="button" class="btn btn-sm btn-link text-muted p-0" data-later>Most nem</button>
        <div class="small w-100" data-msg role="status" hidden></div></form>`;
    const f = el.firstElementChild;
    f.querySelector('[data-later]').addEventListener('click', () => {
        const d = new Date(); d.setDate(d.getDate() + 14);
        localStorage.setItem(LATER, store.localDay(d));
        el.innerHTML = '';
        toast('Rendben. A Beállításokban bármikor bekapcsolhatod.');
    });
    f.addEventListener('submit', async (e) => {
        e.preventDefault();
        const at = f.at.value, b = f.querySelector('.btn-ink');
        const say = (t) => { const m = f.querySelector('[data-msg]'); m.hidden = false; m.textContent = t; };
        b.disabled = true;
        try { await TurnOn(at, say); el.innerHTML = ''; toast(OnText(at), 4000); }
        catch (ex) { b.disabled = false; say(ex.message); }
    });
}

// ---------- Beallitasok ----------
// err, tried: sikertelen probalkozas utan az ok es a valasztott idopont
export function renderReminderSettings(el, err = '', tried = '') {
    const at = reminderAt();
    if (store.isDemo()) { el.innerHTML = '<p class="small text-muted mb-0">A napi emlékeztető valódi belépéssel működik, bemutató módban nem.</p>'; return; }
    if (!supported()) {
        el.innerHTML = `<p class="small text-muted mb-0">${isIos()
            ? 'iPhone-on előbb tedd ki az oldalt a kezdőképernyőre: Safari, Megosztás gomb, „Főképernyőhöz adás”. Aztán onnan nyisd meg, és itt bekapcsolhatod.'
            : 'Ez a böngésző nem tud értesítést küldeni. Nyisd meg az oldalt Chrome-ban, vagy használd az Android appot.'}</p>`;
        return;
    }
    el.innerHTML = `<p class="small text-muted mb-2">Minden nap szólok ezen a készüléken, hogy gyakorolj egy kicsit. Ha aznap már tanultál, nem zavarlak.</p>
        <form class="d-flex flex-wrap align-items-center gap-2">
            <label class="small" for="lp_rem_at">Mikor?</label>
            <input class="form-control form-control-sm w-auto" type="time" id="lp_rem_at" name="at" value="${esc(tried || at || (Pref() !== 'off' && Pref()) || DEFAULT_AT)}" required>
            <button class="btn btn-ink btn-sm">${at ? 'Időpont mentése' : 'Bekapcsolom'}</button>
            ${at ? `<button type="button" class="btn btn-outline-secondary btn-sm" data-a="test">Próba most</button>
            <button type="button" class="btn btn-outline-danger btn-sm" data-a="off">Kikapcsolom</button>` : ''}
        </form>
        <p class="small text-danger mt-2 mb-0" data-msg role="status" ${err ? '' : 'hidden'}>${esc(err)}</p>
        ${at ? `<p class="small mt-2 mb-0"><i class="fa-solid fa-check text-success me-1"></i>Bekapcsolva: minden nap ${esc(at)} körül.</p>` : ''}`;
    const f = el.querySelector('form');
    const Run = async (fn, ok) => {
        f.querySelectorAll('button').forEach(b => { b.disabled = true; });
        const m = el.querySelector('[data-msg]');
        const say = (t) => { m.hidden = false; m.className = 'small text-muted mt-2 mb-0'; m.textContent = t; };
        const t = f.at.value;
        try { await fn(say); toast(ok, 4000); renderReminderSettings(el); }
        catch (ex) { renderReminderSettings(el, ex.message, t); }
    };
    f.addEventListener('submit', (e) => { e.preventDefault(); const t = f.at.value; Run((say) => TurnOn(t, say), OnText(t)); });
    f.querySelector('[data-a="off"]')?.addEventListener('click', () => Run(async () => { await TurnOff(); localStorage.setItem(PrefKey(), 'off'); }, 'Kikapcsolva, nem szólok többet.'));
    f.querySelector('[data-a="test"]')?.addEventListener('click', () => Run(async () => {
        const sub = await (await navigator.serviceWorker.ready).pushManager.getSubscription();
        if (!sub) throw new Error('Ez a feliratkozás lejárt. Kapcsold ki, majd be az emlékeztetőt.');
        await store.reminderTest(sub.endpoint);
    }, 'Elküldtem, pár másodperc múlva megjön.'));
}
