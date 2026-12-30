// Mondatok összekötése: a tanár magyarázata után két mondat közé választja a kötőszót (külön fülön), a végigvezetésben pedig a saját levelébe.
import { askResume, dropPlace, keepPlace, savedPlace } from '../resume.js';
import { esc } from '../ui.js';
import { shuffle, randomItem } from '../util.js';
import { RELATIONS, PAIRS, SPELLING, CONNECT_TALK, LETTER_LINKS, joined, linkedLines, bare, wrongWord, askHint } from '../data/letterkit/connect.js';
import { LETTER_TYPES, isLetter } from '../data/letterkit/letters.js';
import { mountLetterTalk } from './letterkit_talk.js';
import { paperHtml, swapHtml } from './letterkit_paper.js';

// a jó kötőszó és két másik kapcsolaté; a rossznál ott az ok
function wordOptions(relation, tone, right) {
    const wrong = shuffle(Object.keys(RELATIONS).filter(id => id !== relation && !RELATIONS[relation].near.includes(id))).slice(0, 2);
    return shuffle([[right, ''], ...wrong.map(id => [RELATIONS[id][tone][0], wrongWord(id, tone)])]);
}
const optionsHtml = (options) => `<div class="lk-pick" lang="en">${options.map(([o], i) => `<button type="button" data-o="${i}">${esc(o)}</button>`).join('')}</div><div role="status"></div>`;

// egy kérdés: addig választ, amíg jó nem lesz; right(hibázott): mi történjen a jó után
function askOne(box, options, hint, right) {
    let slipped = false;
    box.onclick = (e) => {
        const b = e.target.closest('[data-o]');
        if (!b) return;
        const why = options[b.dataset.o][1];
        if (!why) { b.classList.add('good'); box.onclick = null; box.querySelectorAll('[data-o]').forEach(x => { x.disabled = true; }); right(slipped); return; }
        slipped = true; b.classList.add('bad'); b.disabled = true;
        box.querySelector('[role=status]').innerHTML = `<p class="lk-no">${esc(why)} ${esc(hint)}</p>`;
    };
}
function nextButton(box, html, text, go) {
    const status = box.querySelector('[role=status]');
    status.innerHTML = `${html}<button type="button" class="btn btn-lp">${esc(text)}</button>`;
    const b = status.querySelector('button');
    b.focus({ preventScroll: true });
    b.onclick = go;
}

// ---------- külön fül: magyarázat, aztán vegyes gyakorlás ----------
export function mountConnect(box) {
    const Talk = () => {
        box.innerHTML = '<div class="lk-two lk-talk"><div class="lk-box"></div><div class="lk-side"></div></div>';
        mountLetterTalk({ box: box.querySelector('.lk-box'), paper: box.querySelector('.lk-side'), type: LETTER_TYPES[0], steps: CONNECT_TALK, voice: 'level-kotes', end: 'Összekötöm', done: Practice });
    };
    const Practice = () => {
        let queue = [], n = 0;
        box.innerHTML = `<div class="lk-two"><div class="lk-ask"></div><div class="lk-side"><div class="lk-facts"><h2>Mi köze a két mondatnak egymáshoz?</h2>${Object.values(RELATIONS).map(r => `<div><b>${esc(r.ask)}</b><em lang="en">${esc(r.formal.map(bare).join(', '))}</em><span class="lk-note">barátnak: <span lang="en">${esc(r.friend.map(bare).join(', '))}</span></span></div>`).join('')}</div><button type="button" class="btn btn-outline-secondary lk-under" data-talk>Magyarázd el újra</button></div></div>`;
        const ask = box.querySelector('.lk-ask');
        box.querySelector('[data-talk]').onclick = Talk;
        // minden ötödik feladat írásjelről szól
        const Next = (again) => {
            n++;
            if (!again && n % 5 === 0) { Spelling(); return; }
            if (!queue.length) queue = shuffle(PAIRS);
            const item = again || queue.shift(), [relation, tone, a, b, why, fixed] = item, right = fixed || RELATIONS[relation][tone][0], options = wordOptions(relation, tone, right);
            ask.innerHTML = `<p class="lk-count">${n}. feladat, ${tone === 'formal' ? 'hivatalos levél' : 'baráti levél'}</p><p class="lk-model" lang="en">${esc(a)} <span class="lk-gap now"></span> ${esc(b)}</p><h2>Mi köti össze őket?</h2>${optionsHtml(options)}`;
            askOne(ask, options, askHint(relation), (slipped) => {
                const same = slipped && PAIRS.filter(p => p[0] === relation && p !== item);     // hiba után ugyanarra másik mondatpár jön
                nextButton(ask, `<p class="lk-yes">${esc(why)}</p><p class="lk-model" lang="en">${esc(joined(right, a, b))}</p>`, same ? 'Kérek egy másikat ugyanerre' : 'Tovább', () => Next(same ? randomItem(same) : null));
            });
        };
        const Spelling = () => {
            const [good, ...wrong] = randomItem(SPELLING), options = shuffle([[good, ''], ...wrong]);
            ask.innerHTML = `<p class="lk-count">${n}. feladat, írásjelek</p><h2>Melyik van jól leírva?</h2>${optionsHtml(options)}`;
            askOne(ask, options, '', () => nextButton(ask, '<p class="lk-yes">Így jó.</p>', 'Tovább', () => Next()));
        };
        Next();
    };
    Talk();
}

// ---------- a végigvezetés lépése: a saját levele, kötőszó nélkül és kötőszóval ----------
export function linkStep({ box, paper, walk, type, done }) {
    const links = Object.entries(LETTER_LINKS[walk.id]), tone = type.who === 'friend' ? 'friend' : 'formal', placeId = `lk:${walk.id}:link`;
    let k = Math.min(savedPlace(placeId) || 0, links.length - 1);
    const row = (id) => type.lines.findIndex(l => l[0] === id);
    const Paper = (now) => { paper.innerHTML = paperHtml(type, linkedLines(walk.id, type.lines, k), { now }); };
    const Ask = () => {
        const [id, [relation, right, why]] = links[k], at = row(id), options = wordOptions(relation, tone, right);
        Paper(at + 1);
        box.innerHTML = `<p class="lk-count">${k + 1} / ${links.length}</p><h2>Mi köze a két mondatnak egymáshoz?</h2>
            <p class="lk-model" lang="en">${swapHtml(type.lines[at - 1][1])}<br><span class="lk-gap now"></span> ${swapHtml(type.lines[at][1])}</p>${optionsHtml(options)}`;
        askOne(box, options, askHint(relation), () => {
            k++; Paper(at + 1);
            if (k < links.length) keepPlace(placeId, k); else dropPlace(placeId);
            nextButton(box, `<p class="lk-yes">${esc(why)}</p>`, k < links.length ? 'Következő' : 'Megnézem az egészet', () => (k < links.length ? Ask() : End()));
        });
    };
    const End = () => {
        let on = true;
        const Draw = () => {
            paper.innerHTML = paperHtml(type, on ? linkedLines(walk.id, type.lines) : type.lines);
            box.innerHTML = `<h2>${isLetter(type) ? 'Ugyanaz a levél' : 'Ugyanaz a szöveg'}, összekötve</h2><p>Nézd meg mindkét változatot! A mondatok ugyanazok, de így már tartoznak egymáshoz.</p>
                <div class="lk-chips"><button type="button" data-v="0" aria-pressed="${!on}">Kötőszó nélkül</button><button type="button" data-v="1" aria-pressed="${on}">Kötőszóval</button></div>
                <p>Nem kell minden mondat elé. Három vagy négy elég, oda, ahol fordul valami.</p>
                <div class="lk-btns"><button type="button" class="btn btn-lp" data-go>Leírom</button><a class="btn btn-outline-secondary" href="#/letterkit/link">Többet gyakorlok belőle</a></div>`;
        };
        box.onclick = (e) => { const v = e.target.closest('[data-v]'); if (v) { on = v.dataset.v === '1'; Draw(); box.querySelector(`[data-v="${v.dataset.v}"]`).focus({ preventScroll: true }); } else if (e.target.closest('[data-go]')) { box.onclick = null; done(); } };
        Draw();
    };
    Ask();
    if (k) askResume(box.firstElementChild, { where: `${k + 1}. mondatpár, összesen ${links.length}`, again: () => { dropPlace(placeId); linkStep({ box, paper, walk, type, done }); } });
}
