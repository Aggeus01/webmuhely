// Ugyanaz a feladat ne jojjon vissza: a lap megjegyzi, mit lattal mar, es csak akkor ismetel, ha a keszlet elfogyott (akkor is a legregebbit).
// Kozos a nagy tabla megalloinal, a Nyelvtani gyakorloknal es a szabad gyakorlasnal.
import { randomItem, readJson, writeJson } from './util.js';

const STORE = 'lp-seen-tasks', MAX = 1500;     // a mar latott feladatok azonositoi, a legfrissebb a vegen
const load = () => readJson(STORE) || [];
// ami eppen kint van, az a legfrissebb: igy a kovetkezo biztosan nem ugyanaz
export const markSeen = (...ids) => ids.forEach(id => remember(load(), id));
function remember(seen, id) { writeJson(STORE, [...seen.filter(x => x !== id), id].slice(-MAX)); }

// egy elem a listabol: olyan, amit meg nem latott, kulonben az, amelyiket a legregebben
export function pickFresh(list, idOf) {
    const seen = load(), unseen = list.filter(x => !seen.includes(idOf(x)));
    const chosen = unseen.length ? randomItem(unseen) : [...list].sort((a, b) => seen.indexOf(idOf(a)) - seen.indexOf(idOf(b)))[0];
    if (chosen) remember(seen, idOf(chosen));
    return chosen;
}
// ugyanez olyan feladatnal, amit egy fuggveny allit elo: par probalkozasbol valaszt
export function makeFresh(make, idOf, tries = 40) {
    const seen = load();
    let oldest = null, age = Infinity;
    for (let n = 0; n < tries; n++) {
        const made = make();
        if (!made) continue;
        const at = seen.indexOf(idOf(made));
        if (at < age) { oldest = made; age = at; }
        if (at < 0) break;
    }
    if (oldest) remember(seen, idOf(oldest));
    return oldest;
}
