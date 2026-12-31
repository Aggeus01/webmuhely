// A Nyelvtan roviden fulei: elol a mondat felepitese (olvashato attekinto, js/views/structure.js), utana a nagy tabla fulei. Es hogy melyik fulon hol tart a diak.
import { esc } from './ui.js';
import { TABLES, walkOf } from './data/gramsum.js';
import { savedPlace } from './resume.js';

export const OVERVIEW = 'structure';     // #/summary/structure
// fulenkent a legutobbi cella sorszama; a vegigvett ful elolrol indul
export function keptIndex(tab) {
    const walk = walkOf(tab), k = walk.findIndex(w => w.key === savedPlace('sum:' + tab.id));
    return k < walk.length - 1 ? Math.max(0, k) : 0;
}
const Inner = (t) => `${esc(t.label)}<small>${t.level}</small>`;
const KeptLink = (t) => `#/summary/${walkOf(t)[keptIndex(t)].key}`;
// tab: a nyitott tabla; nelkule az attekinto latszik, onnan minden ful link a sajat tablajara
export function tabsHtml(tab) {
    return `<nav class="gs-tabs" aria-label="A Nyelvtan röviden részei"><a href="#/summary/${OVERVIEW}"${tab ? '' : ' aria-current="page"'}>A mondat felépítése<small>olvasd el</small></a>${TABLES.map(t => (tab
        ? `<button type="button" data-tab="${t.id}" aria-pressed="${t === tab}">${Inner(t)}</button>` : `<a href="${KeptLink(t)}">${Inner(t)}</a>`)).join('')}</nav>`;
}
