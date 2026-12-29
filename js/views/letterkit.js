// Levélírás vázzal (#/letterkit): ugyanaz a levélváz minden témához, csak a szavak cserélődnek.
// Nyitóoldal: levélfajták és a 25 mondat. #/letterkit/<fajta>/<lépés>: végigvezetés (jelenleg a reklamáció).
import * as store from '../store.js';
import { esc } from '../ui.js';
import { setAiContext } from '../ai.js';
import { activeGoal } from '../goal.js';
import { logActivity } from '../activity.js';
import { WRUBRIC } from '../data/rubrics.js';
import { SENTENCES, SENTENCE_GROUPS, sentenceById } from '../data/letterkit/sentences.js';
import { LETTER_TYPES, WHO, letterType } from '../data/letterkit/letters.js';
import { WALKS } from '../data/letterkit/walks.js';
import { ENOUGH, markStep, stepDone, writtenCount } from '../letterkitprogress.js';
import { paperHtml, swapHtml } from './letterkit_paper.js';
import { findStep, buildStep, writeStep, swapStep, textStep, examStep } from './letterkit_steps.js';

const STEPS = [
    ['find', 'Kiszedem', findStep], ['build', 'Összerakom', buildStep], ['write', 'Leírom', writeStep],
    ['swap', 'Kicserélem', swapStep], ['text', 'Rövid szövegek', textStep], ['exam', 'Vizsgalevél', examStep],
];

export function viewLetterkit(main, id, step) {
    const walk = Object.hasOwn(WALKS, id || '') && WALKS[id];
    if (walk) Walk(main, walk, STEPS.some(s => s[0] === step) ? step : STEPS[0][0]); else Overview(main, id === 'sentences');
}

// ---------- nyitóoldal ----------
function Overview(main, sentences) {
    setAiContext('Levélírás vázzal: 25 alapmondat, amelyben csak a szavakat cseréljük');
    main.innerHTML = `<div class="lp-page lk">
        <h1>Levélírás: egy váz, minden téma</h1>
        <p class="lk-lead">Minden levél ugyanabból a pár mondatból áll. Megtanulod őket, és a vizsgán csak a színes szavakat cseréled ki.</p>
        <div class="lk-chips" role="group" aria-label="Mit nézek"><a href="#/letterkit" ${sentences ? '' : 'aria-current="page"'}>Levélfajták</a><a href="#/letterkit/sentences" ${sentences ? 'aria-current="page"' : ''}>A ${SENTENCES.length} mondat</a></div>
        <div class="lk-body"></div></div>`;
    if (sentences) SentenceList(main.querySelector('.lk-body')); else TypeBoard(main.querySelector('.lk-body'));
}

function TypeBoard(box) {
    let type = LETTER_TYPES[0];
    const Draw = () => {
        const walk = WALKS[type.id], who = WHO[type.who];
        box.innerHTML = `<div class="lk-two"><div>
            <h2>Ha ez a helyzet…</h2>
            <div class="lk-types">${LETTER_TYPES.map(t => `<button type="button" data-t="${t.id}" aria-pressed="${t === type}"><b>${esc(t.name)}</b><small>${esc(t.sub)}</small></button>`).join('')}</div>
            <p class="lk-yes"><b>Hangnem: ${esc(who.label)}.</b> ${esc(who.why)}</p>
            ${walk ? `<a class="btn btn-lp btn-lg" href="#/letterkit/${type.id}">Végigvesszük lépésről lépésre</a>` : '<p>Ennek a levélfajtának itt a váza. A lépésenkénti gyakorlása még készül.</p>'}
        </div><div><h2>…akkor ez a levél</h2>${paperHtml(type, type.lines, { tagOf: (id) => sentenceById(id).tag })}</div></div>`;
    };
    box.addEventListener('click', (e) => {
        const b = e.target.closest('[data-t]');
        if (!b) return;
        type = letterType(b.dataset.t); Draw(); box.querySelector(`[data-t="${type.id}"]`).focus({ preventScroll: true });
    });
    Draw();
}

function SentenceList(box) {
    box.innerHTML = `<p>Fejből, hiba nélkül leírt mondatok. ${ENOUGH} alkalom után már biztosan megy.</p><div class="lk-list">${SENTENCE_GROUPS.map(g => `<section><h2>${esc(g.name)}</h2>${g.items.map(s => {
        const n = writtenCount(s.id);
        return `<details><summary><span lang="en">${swapHtml(s.en)}</span><small>${esc(s.tag)}</small><i class="${n >= ENOUGH ? 'ok' : ''}">${Math.min(n, ENOUGH)}/${ENOUGH}</i></summary><p><b>${esc(s.hu)}</b></p><p>${esc(s.why)}${s.gram ? ` <a href="#/summary/${s.gram}">Bővebben erről</a>` : ''}</p></details>`;
    }).join('')}</section>`).join('')}</div>`;
}

// ---------- végigvezetés ----------
function Walk(main, walk, step) {
    const type = letterType(walk.id), at = STEPS.findIndex(s => s[0] === step), goal = activeGoal(store.currentUser());
    setAiContext(`Levélírás vázzal: ${type.name}, ${STEPS[at][1]}`);
    main.innerHTML = `<div class="lp-page lk">
        <div class="lk-top"><h1>${esc(type.name)}</h1><a href="#/letterkit">Másik levélfajta</a></div>
        <nav class="lk-steps" aria-label="Lépések">${STEPS.map(([id, name], i) => `<a href="#/letterkit/${walk.id}/${id}" ${i === at ? 'aria-current="step"' : ''} class="${stepDone(walk.id, id) ? 'ok' : ''}">${i + 1}. ${name}</a>`).join('')}</nav>
        <div class="lk-two"><div class="lk-box"></div><div class="lk-side"></div></div></div>`;
    const now = main.querySelector('[aria-current=step]');     // telefonon a lépések sora oldalra görgethető
    now.parentElement.scrollLeft = now.offsetLeft - now.parentElement.offsetLeft - 40;
    STEPS[at][2]({
        box: main.querySelector('.lk-box'), paper: main.querySelector('.lk-side'), walk, type,
        goal: { exam: WRUBRIC[goal?.family] ? goal.family : 'ECL', level: ['B1', 'B2', 'C1'].includes(goal?.level) ? goal.level : 'B1' },
        done: () => { markStep(walk.id, step); logActivity('writing', 5); location.hash = `#/letterkit/${walk.id}/${STEPS[at + 1][0]}`; },
    });
}
