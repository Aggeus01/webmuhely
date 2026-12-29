// Apro, kozos segedfuggvenyek, amelyek nem nyulnak a kepernyohoz: veletlen, szoveg, tarolas a bongeszoben.
// Mielott egy oldalon ujat irnal, nezd meg, nincs-e itt mar meg.

// ---------- veletlen ----------
export const randomItem = (list) => list[Math.floor(Math.random() * list.length)];

// uj, osszekevert lista; az eredetihez nem nyul
export function shuffle(list) {
    const mixed = [...list];
    for (let i = mixed.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [mixed[i], mixed[j]] = [mixed[j], mixed[i]];
    }
    return mixed;
}

// ---------- szoveg ----------
export const capitalize = (text) => text ? text[0].toUpperCase() + text.slice(1) : text;

// ---------- tarolas ezen a keszuleken (localStorage) ----------
// a mentett ertek, vagy null, ha nincs, serult, vagy a bongeszo nem engedi olvasni
export function readJson(key) {
    try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; }
}

// ha nem sikerul menteni (tele a tarhely, privat mod), az oldal mentes nelkul mukodik tovabb
export function writeJson(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* mentes nelkul folytatjuk */ }
}

// ---------- idozites ----------
// csak akkor fut le, ha ennyi ideig nem hivtak ujra (pl. gepeles kozbeni kereses)
export function debounce(run, ms) {
    let timer = 0;
    return (...args) => { clearTimeout(timer); timer = setTimeout(() => run(...args), ms); };
}
