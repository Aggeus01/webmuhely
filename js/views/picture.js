// Kepleiras (#/speak/picture): a sajat kepunket a tanar vegigmondja, utana a diak mondja el a vazlat alapjan; a tobbi kep is ugyanazzal a vazlattal megy.
import { esc } from '../ui.js';
import { randomItem } from '../util.js';
import { SCENES } from '../data/speaking.js';
import { OUTLINE, PARK, PICTURE_VOICE, PICTURE_WALK } from '../data/picture.js';
import { sceneHtml, showPart } from '../picturescene.js';
import { startWalk } from './phrasewalk.js';

const SECONDS = { A1: 45, A2: 60, B1: 75, B2: 90, C1: 90 };
const Outline = () => `<ol class="ps-steps">${OUTLINE.map(([name, ask, starts]) => `<li><b>${esc(name)}</b> <span>${esc(ask)}</span><div class="lp-en" lang="en">${starts.map(esc).join('<br>')}</div></li>`).join('')}</ol>`;

// record: a beszedfelvevo (js/views/speak.js): { html(masodperc), wire(box, feladat, szint, masodperc) }
export function Picture(box, level, record, scene = PARK) {
    const own = scene === PARK, secs = SECONDS[level];
    box.innerHTML = `<div class="lp-box">
        ${own ? `<button type="button" class="btn btn-ink pw-offer" data-ps="walk"><i class="fa-solid fa-chalkboard-user" aria-hidden="true"></i><span><b>Nézzük végig a tanárral</b>Hogyan írj le bármilyen képet, lépésenként</span></button>` : ''}
        <div class="ps-cols"><div>${own ? sceneHtml(esc(scene[1])) : `<div class="lp-scene" aria-label="${esc(scene[1])}">${scene[0]}</div>`}
            <div class="text-center small text-muted">${esc(scene[1])}</div>
            <details class="small mt-1"><summary>Segítő szavak</summary><span class="lp-en">${esc(scene[2])}</span></details></div>
        <div><b>Mondd el, mit látsz! Menj végig a lépéseken:</b>${Outline()}</div></div>
        ${record.html(secs)}
        <button type="button" class="btn btn-light mt-3" data-ps="other"><i class="fa-solid fa-shuffle me-1"></i>Másik kép</button>
        ${own ? '' : '<button type="button" class="btn btn-light mt-3" data-ps="own"><i class="fa-solid fa-chalkboard-user me-1"></i>Vissza a tanár képéhez</button>'}</div>`;
    record.wire(box, `Képleírás szóban, ${level}. A kép: ${scene[0]} – ${scene[1]}. Segítő szavak: ${scene[2]}. Értékeld, mennyire írta le a képet és milyen nyelvi szinten.`, level, secs);
    const On = (act, go) => box.querySelector(`[data-ps="${act}"]`)?.addEventListener('click', go);
    On('walk', () => Walk(box, level, record));
    On('other', () => Picture(box, level, record, randomItem(SCENES.filter(s => s !== scene))));
    On('own', () => Picture(box, level, record));
}

function Walk(box, level, record) {
    box.innerHTML = `<div class="lp-box"><div class="ps-cols ps-walk"><div class="ps-pic">${sceneHtml(esc(PARK[1]))}</div><div class="ps-teacher"></div></div></div>`;
    const pic = box.querySelector('.ps-pic');
    startWalk(box.querySelector('.ps-teacher'), 'picture', {
        walk: PICTURE_WALK, voice: PICTURE_VOICE, endLabel: 'Most én jövök',
        onStep: (part) => showPart(pic, part),
        onExit: () => { Picture(box, level, record); box.scrollIntoView({ block: 'start' }); },
    });
    box.querySelector('[data-walk="talk"]').focus({ preventScroll: true });
    box.querySelector('.ps-walk').scrollIntoView({ block: 'start' });
}
