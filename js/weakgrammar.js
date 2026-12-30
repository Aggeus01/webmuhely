// Melyik nyelvtan ment nehezen a gyakorlásnál: a napi értesítés (js/encourage.js) ezt ajánlja átnézésre.
// lp_weakgram_<uid> = { a nagy tábla cellájának kulcsa: { n, day } }: rossz válasznál nő, jónál csökken, 0-nál kikerül.
import * as store from './store.js';
import { readJson, writeJson } from './util.js';

const WRONG = 2, MOST = 10;     // egy rossz választ két jó válasz egyenlít ki
const WEAK = 3;                 // ettől ajánljuk: egyetlen elírás még nem számít
const KEEP_DAYS = 14;           // a régebbit már nem hozzuk szóba
const Key = () => 'lp_weakgram_' + store.currentUser().id;

function Save(key, n) {
    const all = { ...readJson(Key()) }, before = all[key]?.n || 0;
    if (n > 0) all[key] = { n, day: store.localDay() }; else delete all[key];
    if (n === before && !n) return;
    writeJson(Key(), all);
    document.dispatchEvent(new CustomEvent('lp:weakgram'));
}
// answers: egy vagy több válasz ugyanarról a nyelvtanról, igaz = jó
export function noteAnswers(key, ...answers) {
    if (!key || !answers.length) return;
    const change = answers.reduce((sum, good) => sum + (good ? -1 : WRONG), 0);
    Save(key, Math.min(MOST, Math.max(0, (readJson(Key())?.[key]?.n || 0) + change)));
}
// a tanár újra elmondta: nem ajánljuk tovább, de ha megint nem megy, hamar visszakerül
export function noteReviewed(key) {
    if (readJson(Key())?.[key]?.n >= WEAK) Save(key, WEAK - 1);
}
// amit érdemes átnézni, a legnehezebb elöl
export function weakGrammar() {
    const since = new Date(); since.setDate(since.getDate() - KEEP_DAYS);
    return Object.entries(readJson(Key()) || {}).filter(([, w]) => w.n >= WEAK && w.day >= store.localDay(since))
        .sort(([, a], [, b]) => b.n - a.n || b.day.localeCompare(a.day)).map(([key]) => key);
}
