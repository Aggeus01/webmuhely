// Vissza gomb: oda visz, ahonnan a tanulo jott. A bejart utat a bongeszolap ideig orizzuk meg.
import { featureOfPath } from './features.js';
import { esc } from './ui.js';

const KEY = 'lp_trail';
const Load = () => { try { return JSON.parse(sessionStorage.getItem(KEY)) || { t: [] }; } catch (e) { return { t: [] }; } };
const Save = (s) => { try { sessionStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* */ } };
const PathOf = (url) => (url.split('#')[1] || '/');

// az utvonalvalto elott kell bekotni
export function initBack() {
    window.addEventListener('hashchange', (e) => {
        const from = PathOf(e.oldURL), to = PathOf(e.newURL), s = Load();
        if (from === to || /^\/(login|new-password)/.test(from)) return;
        const at = s.t.lastIndexOf(to);
        // ahol mar jartunk, oda visszaleptunk: onnan szamit tovabb az ut
        if (at >= 0) Save({ t: s.t.slice(0, at), direct: false });
        else Save({ t: [...s.t, from].slice(-30), direct: true });
    });
}
// az utolso lap, ami nem az own-hoz tartozik (pl. ket gyakorlo tema kozti valtas nem szamit)
function From(own) {
    const { t, direct } = Load();
    for (let i = t.length - 1; i >= 0; i--) if (!own.test(t[i])) return { path: t[i], prev: direct && i === t.length - 1 };
    return null;
}
// link a lap tetejere; href es label: hova vigyen, ha kozvetlenul nyitottak meg a lapot
export function backLink(own, href, label) {
    const f = From(own), to = f ? '#' + f.path : href;
    const name = f && (f.path === '/' ? 'Kezdőlap' : featureOfPath(f.path)?.label);
    return `<a href="${esc(to)}" class="small text-muted" data-back="${f?.prev ? 1 : ''}"><i class="fa-solid fa-arrow-left me-1"></i>${to === href ? esc(label) : name ? `Vissza: ${esc(name)}` : 'Vissza'}</a>`;
}
export function goBack(own, href) {
    const f = From(own);
    if (f?.prev) history.back(); else location.hash = f ? '#' + f.path : href;
}
// ha az elozo lap a bongeszo elozmenyeiben is az elozo, valoban visszalepunk (igy a telefon vissza gombja sem forgat korbe)
document.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || !e.target.closest('a[data-back="1"]')) return;
    e.preventDefault();
    history.back();
});
