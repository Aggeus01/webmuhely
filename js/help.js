// Egyetlen lebego segito gomb: koppintasra kinyilik, es az AI segito meg a „Mit jelent?” kozul lehet valasztani.
// Hogy melyik erheto el (jatek, vizsga, verseny, beallitas), azt a ket menupont sajat szabalyai dontik el:
// ha csak az egyik, a gomb azonnal azt nyitja; ha egyik sem, a gomb is eltunik.
import { makeDraggable } from './dragbtn.js';

const El = (id) => document.getElementById(id);
const Can = (id) => getComputedStyle(El(id)).display !== 'none';
let drag = null, timer = 0;

export function placeHelp() { if (drag) drag.place(); }

export function closeHelpMenu() {
    El('help_menu').classList.remove('on');
    El('help_btn').setAttribute('aria-expanded', 'false');
}

function OpenMenu() {
    const m = El('help_menu'), b = El('help_btn').getBoundingClientRect();
    m.classList.add('on');
    El('help_btn').setAttribute('aria-expanded', 'true');
    const w = document.documentElement.clientWidth;
    const left = b.left + b.width / 2 > w / 2 ? b.right - m.offsetWidth : b.left;
    const top = b.top - m.offsetHeight - 10;
    m.style.left = Math.max(8, Math.min(left, w - m.offsetWidth - 8)) + 'px';
    m.style.top = (top >= 8 ? top : b.bottom + 10) + 'px';
}

function Refresh() {
    timer = 0;
    const ai = Can('ai_btn'), word = Can('lp_word_btn'), box = El('lp_help');
    box.classList.toggle('none', !ai && !word);
    box.classList.toggle('word', word && !ai);
    if (!ai && !word && El('help_menu').classList.contains('on')) closeHelpMenu();
}
const Later = () => { timer ||= setTimeout(Refresh, 60); };

// onPlace: a gomb elmozdult, az AI ablaknak is mellette kell maradnia
export function initHelp({ onPlace = () => {} } = {}) {
    const btn = El('help_btn'), menu = El('help_menu');
    drag = makeDraggable(btn, 'lp_ai_pos', {
        onPlace: (tucked) => {
            const label = tucked ? 'Segítő gomb előhozása' : 'Segítség: AI segítő és szókereső';
            if (btn.getAttribute('aria-label') !== label) { btn.setAttribute('aria-label', label); btn.title = tucked ? label : 'Segítség (húzással áthelyezhető, a szélre húzva elrejthető)'; }
            closeHelpMenu();
            onPlace();
        },
    });
    btn.addEventListener('click', () => {
        if (menu.classList.contains('on')) return closeHelpMenu();
        // nyitott szokereso vagy AI ablak: a gomb bezarja
        if (El('lp_word_pick')) return El('lp_word_btn').click();
        if (El('ai_panel').classList.contains('on')) return El('ai_btn').click();
        const can = ['ai_btn', 'lp_word_btn'].filter(Can);
        if (can.length === 1) El(can[0]).click();
        else if (can.length) OpenMenu();
    });
    menu.addEventListener('click', closeHelpMenu);
    El('help_hide').addEventListener('click', () => drag.tuck());
    document.addEventListener('pointerdown', (e) => { if (!e.target.closest('#lp_help')) closeHelpMenu(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeHelpMenu(); });
    window.addEventListener('hashchange', closeHelpMenu);
    // a menupontokat osztalyok, a jatekok (data-noai) es a lapok rejtik el: barmelyik valtozhat
    new MutationObserver(Later).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'hidden', 'style', 'data-noai'] });
    Refresh();
}
