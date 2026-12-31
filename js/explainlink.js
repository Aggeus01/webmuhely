// Link egy nyelvtani cellara, amely azt is keri, hogy a tanar rogton magyarazza el. A keres egyszer szol: ujratolteskor a tanar mar hallgat.
import { esc } from './ui.js';

const KEY = 'lp_explain';
export const explainLink = (key, label) => `<a href="#/summary/${key}" data-explain="${key}"><i class="fa-solid fa-volume-high" aria-hidden="true"></i>${esc(label)}</a>`;
// mode: 'one' = csak ezt a reszt magyarazza el, 'all' = innen vegig
const Ask = (key, mode) => sessionStorage.setItem(KEY, `${key} ${mode}`);
export function explainFrom(key) { Ask(key, 'all'); location.hash = '#/summary/' + key; }
// 'one' vagy 'all', ha a diak most kerte ezt a cellat, kulonben ures
export function takeExplain(key) {
    const [asked, mode] = (sessionStorage.getItem(KEY) || '').split(' ');
    sessionStorage.removeItem(KEY);
    return key && asked === key ? mode : '';
}
document.addEventListener('click', (e) => { const a = e.target.closest('a[data-explain]'); if (a) Ask(a.dataset.explain, 'one'); });
