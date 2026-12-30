// A legfontosabb szavak (#/vocab/top): a 3000 leggyakoribb szo harom lepcsoben, 50-es csomagokban (#/vocab/top-1 … top-60).
// Azt mutatja meg, mit erdemes megtanulni a nagy szotarbol. Az adat: js/data/vocab/top/, a gyakorlas a temak oldalaval kozos (vocab.js).
import { setAiContext } from '../ai.js';
import { COVER, PACK, PACKS, PACKS_PER_STEP, STEP, loadPack, loadStep } from '../data/vocab/top/index.js';
import { bareWord, sharesMeaning } from '../data/vocab/meaning.js';
import { vocabTotal } from '../data/vocab/index.js';
import { esc } from '../ui.js';
import { TopicPage, wordProgress } from './vocab.js';

const STEP_KEY = 'lp_vocab_step';
const STEP_NAMES = ['1. lépcső', '2. lépcső', '3. lépcső'];
const STEP_NOTES = [
    'Ezekkel kezdd. Szinte minden mondatban van belőlük.',
    'Ezekkel már a legtöbb beszélgetést és hírt követni tudod.',
    'Ezek kellenek a középfokú vizsgához. Utána elég a téma, ami érdekel.',
];
const num = (n) => n.toLocaleString('hu-HU');

// hany szo megy mar egy listabol. Egy masik temaban megtanult azonos szo is szamit.
function learned(words) {
    const progress = new Map();
    for (const s of wordProgress()) { const word = bareWord(s.w.en); progress.set(word, [...(progress.get(word) || []), s]); }
    let seen = 0, known = 0;
    for (const w of words) {
        const own = (progress.get(bareWord(w.en)) || []).filter(s => sharesMeaning(s.w, w));
        if (own.length) seen++;
        if (own.some(s => s.b >= 3)) known++;
    }
    return { seen, known };
}

const packTitle = (pack) => `${num(pack * PACK + 1)}–${num((pack + 1) * PACK)}. szó`;

function packTile(words, pack, next) {
    const { seen, known } = learned(words);
    return `<a class="lp-tile vt-pack ${known === words.length ? 'done' : ''} ${next ? 'next' : ''}" href="#/vocab/top-${pack + 1}">
        <b>${packTitle(pack)}</b><span class="lp-en" lang="en">${words.slice(0, 4).map(w => esc(w.en)).join(', ')}…</span>
        <span class="vt-bar" aria-hidden="true"><i style="width:${known / words.length * 100}%"></i></span>
        <small>${known ? `${known} / ${words.length} megvan` : seen ? `${seen} szót gyakoroltál` : 'még új'}</small></a>`;
}

export async function viewTopWords(main) {
    setAiContext('A legfontosabb szavak: a 3000 leggyakoribb angol szó');
    const saved = Number(localStorage.getItem(STEP_KEY)) || 0;
    main.innerHTML = `<div class="lp-page vt">
        <a href="#/vocab" class="small text-muted"><i class="fa-solid fa-arrow-left me-1"></i>Minden téma</a>
        <h1 class="lp-section-title mt-2">A legfontosabb szavak</h1>
        <p class="vt-lead">Nem kell mind a ${num(Math.floor(vocabTotal() / 1000) * 1000)} szót megtanulnod. Ezt a ${num(PACKS * PACK)} szót tanuld meg, felülről lefelé: a hétköznapi angol szövegek nagyjából ${COVER.at(-1)}%-át ezek adják. A többi ráér, abból elég annyi, amennyi érdekel.</p>
        <p><a href="#/quick">Vezess végig a fontos szavakon, napi pár szóval</a></p>
        <div class="vt-steps" role="group" aria-label="Lépcső">${COVER.map((percent, i) => `<button type="button" data-step="${i}">
            <b>${STEP_NAMES[i]}</b><span>${num(i * STEP + 1)}–${num((i + 1) * STEP)}. szó</span><small>eddig a szövegek ${percent}%-a</small></button>`).join('')}</div>
        <div id="vt_step"></div>
        <p class="vt-source">A sorrend a <a href="https://github.com/rspeer/wordfreq" target="_blank" rel="noopener">wordfreq</a> gyakorisági adataiból készült
            (<a href="https://creativecommons.org/licenses/by-sa/4.0/deed.hu" target="_blank" rel="noopener">CC BY-SA 4.0</a>): könyvek, hírek, filmfeliratok, Wikipédia és internetes szövegek alapján.</p></div>`;
    const Draw = async (step) => {
        localStorage.setItem(STEP_KEY, step);
        main.querySelectorAll('[data-step]').forEach(b => b.setAttribute('aria-pressed', Number(b.dataset.step) === step));
        const words = await loadStep(step), box = main.querySelector('#vt_step');
        if (!box || Number(localStorage.getItem(STEP_KEY)) !== step) return;       // kozben ellepett
        const packs = Array.from({ length: PACKS_PER_STEP }, (_, i) => words.slice(i * PACK, (i + 1) * PACK));
        const at = packs.findIndex(p => learned(p).known < p.length), first = step * PACKS_PER_STEP;
        const { known } = learned(words);
        box.innerHTML = `<div class="vt-now"><p><b>${STEP_NOTES[step]}</b><br>${num(known)} szó van meg az ${num(words.length)}-ből.</p>
            ${at < 0 ? '' : `<a class="btn btn-lp" href="#/vocab/top-${first + at + 1}"><i class="fa-solid fa-play me-1"></i>${known ? 'Folytatom' : 'Kezdem'}: ${packTitle(first + at)}</a>`}</div>
            <div class="vt-packs">${packs.map((p, i) => packTile(p, first + i, i === at)).join('')}</div>`;
    };
    main.querySelectorAll('[data-step]').forEach(b => b.addEventListener('click', () => Draw(Number(b.dataset.step))));
    await Draw(COVER[saved] ? saved : 0);
}

// egy 50-es csomag: ugyanaz az oldal, mint egy tema, de itt ki is lehet pipalni, amit a diak mar tud
export async function viewTopPack(main, number) {
    const pack = Math.min(Math.max(number, 1), PACKS) - 1;
    const words = await loadPack(pack);
    return TopicPage(main, { id: 'top-' + (pack + 1), name: `Legfontosabb szavak: ${packTitle(pack)}`, emoji: '⭐' }, words, {
        back: { href: '#/vocab/top', label: 'A legfontosabb szavak' },
        next: pack + 1 < PACKS ? { href: `#/vocab/top-${pack + 2}`, label: `Tovább: ${packTitle(pack + 1)}` } : null,
        tick: true,
    });
}
