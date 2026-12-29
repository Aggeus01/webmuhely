// Napi emlékeztető az appban: a telefon időzíti, szerver és internet nélkül is megjön.
// Ha aznap már tanult a felhasználó, az értesítés elmarad (az app minden pontszerzéskor jelzi a napot).
import * as store from '../../../js/store.js';
import { esc, toast } from '../../../js/ui.js';
import { GivenName } from '../../../js/views/home.js';

const A = () => window.LonAndroid;
const KEY = 'lonapp_emlek', KESOBB = 'lonapp_emlek_kesobb', ALAP = '18:00';
const olv = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } };
const uid = () => store.currentUser()?.id;

export function reminderAt() { const l = olv(); return l && l.uid === uid() ? l.at : null; }
function Be(at) {
    localStorage.setItem(KEY, JSON.stringify({ uid: uid(), at }));
    A()?.emlekezteto(at, GivenName(store.currentUser()));
}
function Ki() { localStorage.removeItem(KEY); A()?.emlekezteto('', ''); }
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
export const reminderOff = Ki;
export async function reminderSignOut() { if (reminderAt()) Ki(); }
export async function reminderSync() { const at = reminderAt(); if (at) A()?.emlekezteto(at, GivenName(store.currentUser())); }
document.addEventListener('lp:activity', () => A()?.tanult(store.localDay()));

export async function renderReminderOffer(el) {
    if (!el || reminderAt() || (localStorage.getItem(KESOBB) || '') > store.localDay()) return;
    el.innerHTML = `<form class="emlek"><i class="fa-solid fa-bell"></i><span><b>Szóljak minden nap?</b><small>Ha aznap már tanultál, nem zavarlak.</small></span>
        <input type="time" name="at" value="${ALAP}" required aria-label="Az emlékeztető időpontja"><button class="gomb">Igen, kérem</button><button type="button" class="link" data-k>Most nem</button></form>`;
    const f = el.firstElementChild;
    f.querySelector('[data-k]').onclick = () => { const d = new Date(); d.setDate(d.getDate() + 14); localStorage.setItem(KESOBB, store.localDay(d)); el.innerHTML = ''; };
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
    if (ki) ki.onclick = () => { Ki(); toast('Kikapcsolva.'); renderReminderSettings(el); };
}
