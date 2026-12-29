// Napi emlékeztető az appban: a telefon időzíti, szerver és internet nélkül is megjön.
// Ha aznap már tanult a felhasználó, az értesítés elmarad (az app minden pontszerzéskor jelzi a napot).
import * as store from '../../../js/store.js';
import { esc, toast } from '../../../js/ui.js';
import { KEY as UZENETEK } from '../../../js/encourage.js';
import { GivenName } from '../../../js/views/home.js';

const A = () => window.LonAndroid;
const KEY = 'lonapp_emlek', KESOBB = 'lonapp_emlek_kesobb', KIKAPCS = 'lonapp_emlek_ki', ALAP = '18:00';
const olv = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } };
const uid = () => store.currentUser()?.id;

export function reminderAt() { const l = olv(); return l && l.uid === uid() ? l.at : null; }
function Be(at) {
    localStorage.setItem(KEY, JSON.stringify({ uid: uid(), at }));
    localStorage.removeItem(KIKAPCS);
    A()?.emlekezteto(at, GivenName(store.currentUser()));
    UzenetekAt();
}
function Ki() { localStorage.removeItem(KEY); A()?.emlekezteto('', ''); A()?.uzenetek('{}'); }
// a telefon engedélykérése után az Android-rész ezt hívja
let varo = null;
window.lpErtesites = (ok) => { varo?.(ok); varo = null; };
async function Engedely() {
    if (!A()) return true;
    if (A().ertesithet()) return true;
    return new Promise(r => { varo = r; A().ertesitesKerese(); });
}
export async function reminderOn(at) {
    if (!await Engedely()) throw new Error('A Londinium most nem küldhet értesítést. Engedélyezd a telefon beállításaiban: Alkalmazások, Londinium, Értesítések.');
    Be(at);
}
// aki maga kapcsolja ki, annak nem kapcsoljuk vissza
export function reminderOff() { Ki(); localStorage.setItem(KIKAPCS, uid()); }
export async function reminderSignOut() { if (reminderAt()) Ki(); }
export async function reminderSync() { const at = reminderAt(); if (at) A()?.emlekezteto(at, GivenName(store.currentUser())); }
// a személyes üzenetek (js/encourage.js) a telefonra kerülnek, hogy zárt appnál, net nélkül is azok jöjjenek
function UzenetekAt() {
    let b; try { b = JSON.parse(localStorage.getItem(UZENETEK)); } catch (e) { return; }
    if (b && b.uid === uid()) A()?.uzenetek(JSON.stringify(b.days));
}
document.addEventListener('lp:biztato', UzenetekAt);
document.addEventListener('lp:activity', () => A()?.tanult(store.localDay()));

const kesobb = () => { const d = new Date(); d.setDate(d.getDate() + 14); localStorage.setItem(KESOBB, store.localDay(d)); };
// mint a többi appnál: egyszer kér engedélyt, és ha megkapta, magától bekapcsol; elutasítás után két hét múlva ajánlja fel újra
export async function renderReminderOffer(el) {
    if (!el || reminderAt() || localStorage.getItem(KIKAPCS) === uid() || (localStorage.getItem(KESOBB) || '') > store.localDay()) return;
    if (A() && !localStorage.getItem(KESOBB)) {
        if (await Engedely()) { Be(ALAP); toast(`Minden nap ${ALAP} körül szólok, ha aznap még nem tanultál. Az Én oldalon átállíthatod vagy kikapcsolhatod.`, 6000); } else kesobb();
        return;
    }
    el.innerHTML = `<form class="emlek"><i class="fa-solid fa-bell"></i><span><b>Szóljak minden nap?</b><small>Ha aznap már tanultál, nem zavarlak.</small></span>
        <input type="time" name="at" value="${ALAP}" required aria-label="Az emlékeztető időpontja"><button class="gomb">Igen, kérem</button><button type="button" class="link" data-k>Most nem</button></form>`;
    const f = el.firstElementChild;
    f.querySelector('[data-k]').onclick = () => { kesobb(); el.innerHTML = ''; };
    f.onsubmit = async (e) => {
        e.preventDefault();
        const at = f.at.value;
        try { await reminderOn(at); el.innerHTML = ''; toast(`Rendben, minden nap ${at} körül szólok.`, 4000); } catch (ex) { toast(ex.message, 6000); }
    };
}
export function renderReminderSettings(el) {
    const at = reminderAt();
    el.innerHTML = `<p class="small text-muted mb-2">Minden nap szólok ezen a telefonon. Ha aznap már tanultál, nem zavarlak.</p>
        <form class="d-flex flex-wrap align-items-center gap-2"><label class="small" for="lp_rem_at">Mikor?</label>
        <input class="form-control w-auto" type="time" id="lp_rem_at" name="at" value="${esc(at || ALAP)}" required>
        <button class="btn btn-ink">${at ? 'Időpont mentése' : 'Bekapcsolom'}</button>${at ? '<button type="button" class="btn btn-outline-secondary" data-ki>Kikapcsolom</button>' : ''}</form>`;
    const f = el.querySelector('form');
    f.onsubmit = async (e) => { e.preventDefault(); const t = f.at.value; try { await reminderOn(t); toast(`Rendben, minden nap ${t} körül szólok.`, 4000); renderReminderSettings(el); } catch (ex) { toast(ex.message, 6000); } };
    const ki = f.querySelector('[data-ki]');
    if (ki) ki.onclick = () => { reminderOff(); toast('Kikapcsolva.'); renderReminderSettings(el); };
}
