// A levélpapír: a készülő levél, amelyen látszik, melyik szavakat cseréltük ki. Minden lépés ezt rajzolja újra.
import { esc, wordCount } from '../ui.js';
import { WHO, FORMAL_WHO } from '../data/letterkit/letters.js';
import { plain } from '../data/letterkit/sentences.js';

// a […] részek kiemelve
export const swapHtml = (text) => esc(text).replace(/\[([^\]]*)\]/g, '<mark>$1</mark>');

export const letterWords = (type, lines) => { const w = WHO[type.who]; return wordCount([w.hello, ...lines.map(l => plain(l[1])), w.bye, w.sign].join(' ')); };

const whoChoice = (now) => `<div class="lk-who" role="group" aria-label="Megszólítás">${FORMAL_WHO.map(id => `<button type="button" data-who="${id}" aria-pressed="${id === now}">${esc(WHO[id].hello)}</button>`).join('<i lang="hu">vagy</i>')}</div>`;

// now: a kiemelt sor; blank: a cserélhető szavak helye üres; choose: hivatalos levélnél a megszólítás gombokkal váltható (data-who)
// shown: hány sor látszik (a megszólítás az első, az elköszönés az utolsó); tags: a mondat mellett a nyelvtan neve
export function paperHtml(type, lines, { shown = Infinity, tagOf = null, title = 'A levél', now = -1, blank = false, choose = false } = {}) {
    const w = WHO[type.who], rows = [[null, w.hello], ...lines, [null, w.bye]];
    return `<section class="lk-paper" aria-label="${esc(title)}"><div class="lk-sheet" lang="en">${rows.map((row, k) => {
        const end = k === rows.length - 1;
        if (k === 0 && choose && type.who !== 'friend') return whoChoice(type.who);
        if (k >= shown) return `<p class="lk-empty${end ? ' lk-bye' : ''}"></p>`;
        const words = blank ? esc(row[1]).replace(/\[[^\]]*\]/g, '<span class="lk-gap"></span>') : swapHtml(row[1]);
        return `<p data-row="${k}" class="${end ? 'lk-bye' : ''}${k === now ? ' lk-now' : ''}">${words}${end ? `<br>${esc(w.sign)}` : ''}${tagOf && row[0] ? `<small lang="hu">${esc(tagOf(row[0]))}</small>` : ''}</p>`;
    }).join('')}</div></section>`;
}
