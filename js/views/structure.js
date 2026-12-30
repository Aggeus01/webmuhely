// Az angol mondatok felepitese (#/structure): attekinto, amit csak olvasni kell. Egy pontra koppintva a Nyelvtan roviden nagy tablaja nyilik meg,
// es a tanar rogton azt a reszt magyarazza (js/explainlink.js).
import { esc } from '../ui.js';
import { setAiContext } from '../ai.js';
import { trainHtml } from '../sentencetrain.js';
import { explainLink } from '../explainlink.js';
import { CLOSING, INTRO, INTRO_POINTS, SECTIONS } from '../data/structure.js';

const Bold = (text) => esc(text).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const Points = (points) => `<div class="str-points">${points.map(([key, label]) => explainLink(key, label)).join('')}</div>`;
function Block({ text, note, train, hu, examples }) {
    if (train) return `<figure>${trainHtml(train.map(([role, word, maybe, name]) => ({ role, word, maybe: !!maybe, name })))}<figcaption>${esc(hu)}</figcaption></figure>`;
    if (examples) return `<ul class="str-ex">${examples.map(([en, hungarian]) => `<li><b lang="en">${esc(en)}</b> ${esc(hungarian)}</li>`).join('')}</ul>`;
    return `<p${note ? ' class="str-note"' : ''}>${Bold(note || text)}</p>`;
}

export function viewStructure(main) {
    setAiContext('Az angol mondatok felépítése: kijelentő, kérdő, tagadó és szenvedő mondat', [...INTRO, ...SECTIONS.flatMap(s => [s.title, ...s.blocks.map(b => b.text || b.note || b.hu || '')])].join(' ').replace(/\*\*/g, ''));
    const [closing, first, last] = CLOSING;
    main.innerHTML = `<div class="lp-page lp-gr str">
        <h1>Az angol mondatok felépítése</h1>
        <p class="str-sub">Értsd meg a rendszert!</p>
        <div class="str-intro"><div>${INTRO.map(p => `<p>${esc(p)}</p>`).join('')}</div>
            <aside><p>Koppints arra a pontra, amelyikre kíváncsi vagy! Ott a tanár részletesen elmagyarázza, hanggal, színekkel és ábrákkal.</p>${Points(INTRO_POINTS)}</aside></div>
        <div class="str-grid">${SECTIONS.map((s, n) => `<section><h2>${n + 1}. ${esc(s.title)}</h2>${s.blocks.map(Block).join('')}${Points(s.points)}</section>`).join('')}</div>
        <div class="str-end"><h2>${esc(closing)}</h2><p>${esc(first)}</p><p><b>${esc(last)}</b></p>
            <a class="btn btn-lp" href="#/summary"><i class="fa-solid fa-play me-2"></i>Tovább: Nyelvtan röviden</a></div>
    </div>`;
}
