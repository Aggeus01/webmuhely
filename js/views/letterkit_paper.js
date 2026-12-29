// A levélpapír: a készülő levél, amelyen látszik, melyik szavakat cseréltük ki. Minden lépés ezt rajzolja újra.
import { esc, wordCount } from '../ui.js';
import { WHO } from '../data/letterkit/letters.js';
import { plain } from '../data/letterkit/sentences.js';

// a […] részek kiemelve
export const swapHtml = (text) => esc(text).replace(/\[([^\]]*)\]/g, '<mark>$1</mark>');

export const letterWords = (type, lines) => { const w = WHO[type.who]; return wordCount([w.hello, ...lines.map(l => plain(l[1])), w.bye, w.sign].join(' ')); };

// shown: hány sor látszik (a megszólítás az első, az elköszönés az utolsó); tags: a mondat mellett a nyelvtan neve
export function paperHtml(type, lines, { shown = Infinity, tagOf = null, title = 'A levél' } = {}) {
    const w = WHO[type.who], rows = [[null, w.hello], ...lines, [null, w.bye]];
    return `<section class="lk-paper" aria-label="${esc(title)}"><div class="lk-sheet" lang="en">${rows.map((row, k) => {
        const end = k === rows.length - 1;
        if (k >= shown) return `<p class="lk-empty${end ? ' lk-bye' : ''}"></p>`;
        return `<p${end ? ' class="lk-bye"' : ''}>${swapHtml(row[1])}${end ? `<br>${esc(w.sign)}` : ''}${tagOf && row[0] ? `<small lang="hu">${esc(tagOf(row[0]))}</small>` : ''}</p>`;
    }).join('')}</div></section>`;
}
