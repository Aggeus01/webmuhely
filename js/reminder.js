// Napi emlekezteto ezen a keszuleken (web push). A tanulo kapcsolja be, o valaszt idopontot, barmikor kikapcsolhatja.
// A kuldest a szerver vegzi (supabase/emlekezteto.sql + supabase/functions/emlekezteto), ezert zart oldalnal is megjon.
import * as store from './store.js';
import { esc, toast } from './ui.js';
import { GivenName } from './views/home.js';

const KEY = 'lp_reminder';          // { uid, at, day } ezen a keszuleken; day: mikor egyeztettunk utoljara a szerverrel
const LATER = 'lp_reminder_later';  // a kezdolapi ajanlat eddig ne jojjon elo
const DEFAULT_AT = '18:00';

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

async function Subscribe(key) {
    const reg = await navigator.serviceWorker.ready;
    const want = KeyBytes(key);
    let sub = await reg.pushManager.getSubscription();
    if (sub) {
        const has = sub.options.applicationServerKey ? new Uint8Array(sub.options.applicationServerKey) : want;
        if (has.length !== want.length || has.some((b, i) => b !== want[i])) { await sub.unsubscribe(); sub = null; }
    }
    return sub || reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: want });
}

async function TurnOn(at) {
    if (Notification.permission === 'denied' || await Notification.requestPermission() !== 'granted') {
        throw new Error('A telefon nem engedi az értesítést. Engedélyezd a LinguaPort értesítéseit a telefon (vagy a böngésző) beállításaiban, aztán próbáld újra.');
    }
    const key = await store.reminderKey();
    if (!key) throw new Error('Az emlékeztető a szerveren még nincs beállítva. Próbáld meg később.');
    const sub = await Subscribe(key);
    await store.reminderSave(sub.toJSON(), at, GivenName(store.currentUser()));
    SaveLocal(at);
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

const OnText = (at) => `Rendben, minden nap ${at} körül szólok.`;

// ---------- kezdolapi ajanlat ----------
export async function renderReminderOffer(el) {
    if (!el || store.isDemo() || !supported() || reminderAt() || Notification.permission === 'denied') return;
    if ((localStorage.getItem(LATER) || '') > store.localDay()) return;
    // amig a szerveren nincs beallitva, nem ajanljuk fel
    try { if (!await store.reminderKey()) return; } catch (e) { return; }
    if (!el.isConnected) return;
    el.innerHTML = `<form class="lp-banner"><i class="fa-regular fa-bell"></i>
        <div class="flex-grow-1"><b>Szóljak minden nap, hogy gyakorolj?</b><br><small>Egy rövid értesítés a telefonodra, amikor neked jó. Bármikor kikapcsolhatod.</small></div>
        <input class="form-control form-control-sm w-auto" type="time" name="at" value="${DEFAULT_AT}" required aria-label="Az emlékeztető időpontja">
        <button class="btn btn-sm btn-ink">Igen, kérem</button>
        <button type="button" class="btn btn-sm btn-link text-muted p-0" data-later>Most nem</button></form>`;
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
        b.disabled = true;
        try { await TurnOn(at); el.innerHTML = ''; toast(OnText(at), 4000); }
        catch (ex) { b.disabled = false; toast(ex.message, 6000); }
    });
}

// ---------- Beallitasok ----------
export function renderReminderSettings(el) {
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
            <input class="form-control form-control-sm w-auto" type="time" id="lp_rem_at" name="at" value="${esc(at || DEFAULT_AT)}" required>
            <button class="btn btn-ink btn-sm">${at ? 'Időpont mentése' : 'Bekapcsolom'}</button>
            ${at ? `<button type="button" class="btn btn-outline-secondary btn-sm" data-a="test">Próba most</button>
            <button type="button" class="btn btn-outline-danger btn-sm" data-a="off">Kikapcsolom</button>` : ''}
        </form>
        ${at ? `<p class="small mt-2 mb-0"><i class="fa-solid fa-check text-success me-1"></i>Bekapcsolva: minden nap ${esc(at)} körül.</p>` : ''}`;
    const f = el.querySelector('form');
    const Run = async (fn, ok) => {
        f.querySelectorAll('button').forEach(b => { b.disabled = true; });
        try { await fn(); toast(ok, 4000); } catch (ex) { toast(ex.message, 6000); }
        renderReminderSettings(el);
    };
    f.addEventListener('submit', (e) => { e.preventDefault(); const t = f.at.value; Run(() => TurnOn(t), OnText(t)); });
    f.querySelector('[data-a="off"]')?.addEventListener('click', () => Run(TurnOff, 'Kikapcsolva, nem szólok többet.'));
    f.querySelector('[data-a="test"]')?.addEventListener('click', () => Run(async () => {
        const sub = await (await navigator.serviceWorker.ready).pushManager.getSubscription();
        if (!sub) throw new Error('Ez a feliratkozás lejárt. Kapcsold ki, majd be az emlékeztetőt.');
        await store.reminderTest(sub.endpoint);
    }, 'Elküldtem, pár másodperc múlva megjön.'));
}
