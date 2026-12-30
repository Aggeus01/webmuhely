// Hol tartott a diák: minden részhez (magyarázat, gyakorló kör, videó) megjegyzi a helyet, és visszatéréskor onnan ajánlja a folytatást.
// Új oldalnál: kör közben keepPlace('nev', hol), belépéskor savedPlace('nev') és askResume(...), a végén dropPlace('nev').
// Egy kulcsban van minden hely, a js/sync.js ezt viszi át a másik készülékre is.
import * as store from './store.js';
import { esc } from './ui.js';
import { readJson, writeJson } from './util.js';

const Key = () => 'lp_places_' + (store.currentUser()?.id || 'guest');
const KEEP_DAYS = 90;
const Load = () => readJson(Key()) || {};

// a mentett hely, vagy null; days: ennél régebbit már nem folytatunk
export function savedPlace(id, days = KEEP_DAYS) {
    const place = Load()[id];
    return place && place.at > Date.now() - days * 864e5 ? place.v : null;
}

export function keepPlace(id, value) {
    const oldest = Date.now() - KEEP_DAYS * 864e5;
    const all = Object.fromEntries(Object.entries(Load()).filter(([, p]) => p.at > oldest));
    all[id] = { v: value, at: Date.now() };
    writeJson(Key(), all);
}

export function dropPlace(id) {
    const all = Load();
    if (!(id in all)) return;
    delete all[id];
    writeJson(Key(), all);
}

// Kedves kérdés az anchor elem fölött. where: hol tartott; go: folytatja (ha üres, csak eltűnik a kérdés); again: elölről kezdi.
// Ha a diák bármi másra koppint, a kérdés magától eltűnik.
export function askResume(anchor, { where, go, again }) {
    document.querySelector('.lp-resume')?.remove();
    const el = document.createElement('div');
    el.className = 'lp-resume';
    el.setAttribute('role', 'status');
    el.innerHTML = `<span><b>Jó, hogy újra itt vagy! 😃 Folytathatjuk?</b><small>Itt hagytuk abba: ${esc(where)}</small></span>
        <button type="button" class="btn btn-lp" data-resume="go">Folytassuk</button><button type="button" class="btn btn-outline-secondary" data-resume="again">Az elejéről</button>`;
    anchor.before(el);
    const Click = (e) => {
        const button = el.contains(e.target) && e.target.closest('[data-resume]');
        if (el.contains(e.target) && !button) return;
        document.removeEventListener('click', Click, true);
        el.remove();
        if (!button) return;
        e.stopPropagation();
        (button.dataset.resume === 'go' ? go : again)?.();
    };
    document.addEventListener('click', Click, true);
}

// ---------- a kezdőlap „Folytathatjuk?” kártyája ----------
// minden részből (nyelvtan, levélírás, szavak…) az utoljára megnyitott képernyő: { rész: { h: cím, t: felirat, at, dev: melyik készülék } }
const RecentKey = () => 'lp_recent_' + store.currentUser()?.id;
const PartOf = (h) => h.split(/[/?]/)[1];
const RECENT_DAYS = 14;

// a js/sync.js hívja, ha a diák tényleg elidőzött a képernyőn
export function rememberScreen(place) { writeJson(RecentKey(), { ...readJson(RecentKey()), [PartOf(place.h)]: place }); }

// a félbehagyott részek, a legutóbbi elöl; elsewhere: másik készüléken járt ott
export function recentScreens(max = 3) {
    if (!store.currentUser()) return [];
    const here = readJson('lp_sync')?.dev;
    return Object.values(readJson(RecentKey()) || {})
        .filter(p => /^#\//.test(p.h) && Date.now() - p.at < RECENT_DAYS * 864e5)
        .sort((a, b) => b.at - a.at).slice(0, max)
        .map(p => ({ ...p, elsewhere: !!here && !!p.dev && p.dev !== here }));
}
// végzett vele, vagy nem kéri: ne ajánljuk fel újra
export function forgetScreen(h) {
    const all = readJson(RecentKey()) || {};
    delete all[PartOf(h)];
    writeJson(RecentKey(), all);
}
