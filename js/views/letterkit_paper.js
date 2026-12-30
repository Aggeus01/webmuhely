// A levélpapír: a készülő levél, amelyen látszik, melyik szavakat cseréltük ki. Minden lépés ezt rajzolja újra.
import { esc, wordCount } from '../ui.js';
import { WHO, FORMAL_WHO, isLetter, rowsOf } from '../data/letterkit/letters.js';
import { shortNote } from '../data/letterkit/short.js';
import { plain } from '../data/letterkit/sentences.js';

// a […] részek kiemelve
export const swapHtml = (text) => esc(text).replace(/\[([^\]]*)\]/g, '<mark>$1</mark>');

export const letterWords = (type, lines) => wordCount([...rowsOf(type, lines).map(row => plain(row[1])), WHO[type.who].sign || ''].join(' '));

const whoChoice = (now) => `<div class="lk-who" role="group" aria-label="Megszólítás">${FORMAL_WHO.map(id => `<button type="button" data-who="${id}" aria-pressed="${id === now}">${esc(WHO[id].hello)}</button>`).join('<i lang="hu">vagy</i>')}</div>`;

// now: a kiemelt sor; blank: a cserélhető szavak helye üres; choose: hivatalos levélnél a megszólítás gombokkal váltható (data-who)
// shown: hány sor látszik (a megszólítás az első, az elköszönés az utolsó); tags: a mondat mellett a nyelvtan neve
export function paperHtml(type, lines, { shown = Infinity, tagOf = null, title = 'A levél', now = -1, blank = false, choose = false } = {}) {
    const w = WHO[type.who], rows = rowsOf(type, lines), letter = isLetter(type), [rule, example] = shortNote(type.who);
    return `<section class="lk-paper" aria-label="${esc(title)}"><div class="lk-sheet" lang="en">${rows.map((row, k) => {
        const end = letter && k === rows.length - 1, head = row[3];     // head: új bekezdés, alcímmel vagy ('') anélkül
        if (k === 0 && choose && FORMAL_WHO.includes(type.who)) return whoChoice(type.who);
        if (k >= shown) return `<p class="lk-empty${end ? ' lk-bye' : ''}"></p>`;
        const words = blank ? esc(row[1]).replace(/\[[^\]]*\]/g, '<span class="lk-gap"></span>') : swapHtml(row[1]);
        return `<p data-row="${k}" class="${end ? 'lk-bye' : ''}${!letter && k === 0 ? 'lk-title' : ''}${head !== undefined ? ' lk-para' : ''}${k === now ? ' lk-now' : ''}">${head ? `<b class="lk-head">${esc(head)}</b>` : ''}${words}${end ? `<br>${esc(w.sign)}` : ''}${tagOf && row[0] ? `<small lang="hu">${esc(tagOf(row[0]))}</small>` : ''}</p>`;
    }).join('')}</div></section>
        <p class="lk-short">${esc(rule)}: <span lang="en">${esc(example)}</span></p>`;
}
