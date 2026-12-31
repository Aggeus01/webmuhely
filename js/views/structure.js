// A Nyelvtan roviden elso fulen a tabla alatt: az angol mondatok felepitese olvasva. Egy pont gombja a tablan inditja el azt a reszt (views/gramsum.js).
import { esc } from '../ui.js';
import { trainHtml } from '../sentencetrain.js';
import { CLOSING, INTRO, INTRO_POINTS, SECTIONS } from '../data/structure.js';

const Bold = (text) => esc(text).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const Points = (points) => `<div class="str-points">${points.map(([key, label]) => `<button type="button" data-explain="${key}"><i class="fa-solid fa-volume-high" aria-hidden="true"></i>${esc(label)}</button>`).join('')}</div>`;
function Block({ text, note, train, hu, examples }) {
    if (train) return `<figure>${trainHtml(train.map(([role, word, maybe, name]) => ({ role, word, maybe: !!maybe, name })))}<figcaption>${esc(hu)}</figcaption></figure>`;
    if (examples) return `<ul class="str-ex">${examples.map(([en, hungarian]) => `<li><b lang="en">${esc(en)}</b> ${esc(hungarian)}</li>`).join('')}</ul>`;
    return `<p${note ? ' class="str-note"' : ''}>${Bold(note || text)}</p>`;
}
const [closing, first, last] = CLOSING;
export const readingHtml = () => `<h2 class="str-title">Az angol mondatok felépítése <span>Értsd meg a rendszert!</span></h2>
    <div class="str-intro"><div>${INTRO.map(p => `<p>${esc(p)}</p>`).join('')}</div>
        <aside><p>Itt el is olvashatod, amit a tanár a táblánál elmond. Koppints egy pontra, és azt a részt rögtön elmagyarázza!</p>${Points(INTRO_POINTS)}</aside></div>
    <div class="str-grid">${SECTIONS.map((s, n) => `<section><h2>${n + 1}. ${esc(s.title)}</h2>${s.blocks.map(Block).join('')}${Points(s.points)}</section>`).join('')}</div>
    <div class="str-end"><h2>${esc(closing)}</h2><p>${esc(first)}</p><p><b>${esc(last)}</b></p></div>`;
