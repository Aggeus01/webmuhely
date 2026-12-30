// Link egy nyelvtani cellara, amely azt is keri, hogy a tanar rogton magyarazza el. A keres a kattintasig szol: ujratolteskor a tanar mar hallgat.
import { esc } from './ui.js';

const KEY = 'lp_explain';
export const explainLink = (key, label) => `<a href="#/summary/${key}" data-explain="${key}"><i class="fa-solid fa-volume-high" aria-hidden="true"></i>${esc(label)}</a>`;
// igaz, ha a diak most kattintott erre a cellara
export function takeExplain(key) {
    const asked = sessionStorage.getItem(KEY);
    sessionStorage.removeItem(KEY);
    return !!key && asked === key;
}
document.addEventListener('click', (e) => { const a = e.target.closest('a[data-explain]'); if (a) sessionStorage.setItem(KEY, a.dataset.explain); });
