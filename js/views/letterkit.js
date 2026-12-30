// Levélírás vázzal (#/letterkit): ugyanaz a levélváz minden témához, csak a szavak cserélődnek.
// Az oldal az öt lépéssel indul (kinek írok, mi történt, mit akarok, adatok, levél), utána jön a megfejtés gyakorlása, a levélfajták,
// a megszólítás és a mondatok. #/letterkit/<fajta>/<lépés>: egy levél végigvezetése, lépés nélkül az első még nem kész lépés.
import * as store from '../store.js';
import { esc } from '../ui.js';
import { setAiContext } from '../ai.js';
import { activeGoal } from '../goal.js';
import { logActivity } from '../activity.js';
import { WRUBRIC } from '../data/rubrics.js';
import { SENTENCES, SENTENCE_GROUPS, sentenceById } from '../data/letterkit/sentences.js';
import { EXTRAS, EXTRA_GROUPS } from '../data/letterkit/extras.js';
import { LETTER_TYPES, WHO, isLetter, letterType, otherExamples, typeAs } from '../data/letterkit/letters.js';
import { WALKS } from '../data/letterkit/walks.js';
import { ENOUGH, markStep, stepDone, writtenCount } from '../letterkitprogress.js';
import { INTRO } from '../data/letterkit/talk.js';
import { DECIDE_TALK } from '../data/letterkit/decide.js';
import { mountWriter } from './letterkit_write.js';
import { mountAddress } from './letterkit_address.js';
import { mountDecode } from './letterkit_decode.js';
import { mountConnect, linkStep } from './letterkit_connect.js';
import { mountPracticeVoice } from './letterkit_voice.js';
import { mountLetterTalk } from './letterkit_talk.js';
import { paperHtml, swapHtml } from './letterkit_paper.js';
import { talkStep, findStep, buildStep, writeStep, swapStep, textStep, examStep } from './letterkit_steps.js';

const STEPS = [
    ['talk', 'Magyarázat', talkStep], ['find', 'Megfejtem', findStep], ['build', 'Összerakom', buildStep], ['link', 'Összekötöm', linkStep], ['write', 'Leírom', writeStep],
    ['swap', 'Kicserélem', swapStep], ['text', 'Rövid szövegek', textStep], ['exam', 'Vizsgafeladat', examStep],
];

export function viewLetterkit(main, id, step) {
    const walk = Object.hasOwn(WALKS, id || '') && WALKS[id];
    if (walk) Walk(main, walk, STEPS.some(s => s[0] === step) ? step : (STEPS.find(s => !stepDone(walk.id, s[0])) || STEPS[0])[0]); else Overview(main, TABS.some(t => t[0] === id) ? id : '');
    mountPracticeVoice(main);
}

// ---------- nyitóoldal ----------
const TABS = [['', 'Így írunk levelet', Method], ['decode', 'Feladat megfejtése', mountDecode], ['types', 'Fajták', TypeBoard], ['hello', 'Megszólítás', mountAddress], ['link', 'Összekötés', mountConnect], ['sentences', `Az ${SENTENCES.length + EXTRAS.length} mondat`, SentenceList], ['why', 'Miért így tanuljuk?', Why]];
function Overview(main, tab) {
    setAiContext('Levélírás vázzal: alapmondatok és színesítők, amelyekben csak a szavakat cseréljük', '', 'Levélírás vázzal');
    main.innerHTML = `<div class="lp-page lk">
        <h1>Levélírás: előbb megfejtem, aztán megírom</h1>
        <p class="lk-lead">Az első feladat mindig az, hogy a szövegből kitaláld, milyen levél vagy más szöveg kell. Utána már csak a színes szavakat cseréled.</p>
        <div class="lk-chips" role="group" aria-label="Mit nézek">${TABS.map(([id, name]) => `<a href="#/letterkit${id && '/' + id}" ${id === tab ? 'aria-current="page"' : ''}>${name}</a>`).join('')}</div>
        <div class="lk-body"></div></div>`;
    const now = main.querySelector('[aria-current=page]');     // telefonon a fülek sora oldalra görgethető
    now.parentElement.scrollLeft = now.offsetLeft - now.parentElement.offsetLeft - 40;
    TABS.find(t => t[0] === tab)[2](main.querySelector('.lk-body'));
}

// a tanár magyaráz: az öt lépés, illetve hogy miért tanulunk kész leveleket
function Talk(box, steps, voice, end, href) {
    box.innerHTML = '<div class="lk-two lk-talk"><div class="lk-box"></div><div class="lk-side"></div></div>';
    mountLetterTalk({ box: box.querySelector('.lk-box'), paper: box.querySelector('.lk-side'), type: LETTER_TYPES[0], steps, voice, end, done: () => { location.hash = href; } });
}
function Method(box) { Talk(box, DECIDE_TALK, 'level-dontes', 'Megfejtek egy feladatot', '#/letterkit/decode'); }
function Why(box) { Talk(box, INTRO, 'level-miert', 'Kiválasztok egy levelet', '#/letterkit/types'); }

const TypeButtons = (types, now) => `<div class="lk-types">${types.map(t => `<button type="button" data-t="${t.id}" aria-pressed="${t === now}"><b>${esc(t.name)}</b><small>${esc(t.sub)}</small></button>`).join('')}</div>`;
function TypeBoard(box) {
    let type = LETTER_TYPES[0], whoNow = '';     // whoNow: a levélen választott megszólítás
    const Draw = () => {
        const shown = typeAs(type, whoNow), who = WHO[shown.who];
        box.innerHTML = `<div class="lk-two"><div>
            <h2>Ha ez a helyzet…</h2>
            <h3>Hivatalos levél</h3>${TypeButtons(LETTER_TYPES.filter(t => isLetter(t) && t.who !== 'friend'), type)}
            <h3>Baráti levél</h3>${TypeButtons(LETTER_TYPES.filter(t => t.who === 'friend'), type)}
            <h3>Más szöveg a vizsgán</h3>${TypeButtons(LETTER_TYPES.filter(t => !isLetter(t)), type)}
            <p class="lk-yes" data-quiet><b>Hangnem: ${esc(who.label)}.</b> ${esc(who.why)}</p>
            <a class="btn btn-lp btn-lg" href="#/letterkit/${type.id}">Végigvesszük lépésről lépésre</a>
        </div><div><h2>…akkor ez a ${isLetter(type) ? 'levél' : 'szöveg'}</h2>${paperHtml(shown, type.lines, { tagOf: (id) => sentenceById(id).tag, choose: true })}</div></div>`;
    };
    box.addEventListener('click', (e) => {
        const w = e.target.closest('[data-who]'), b = e.target.closest('[data-t]');
        if (w) { whoNow = w.dataset.who; Draw(); box.querySelector(`[data-who="${whoNow}"]`).focus({ preventScroll: true }); return; }
        if (!b) return;
        type = letterType(b.dataset.t); whoNow = ''; Draw(); box.querySelector(`[data-t="${type.id}"]`).focus({ preventScroll: true });
    });
    Draw();
}

// a mondatok: az alap minden levélhez kell, a színesítőkből csak az, ami a témához illik
const KITS = [{ id: 'core', name: 'Alap', groups: SENTENCE_GROUPS, lead: 'Ezekből áll össze minden levél, ezeket tanuld meg először.' },
    { id: 'extra', name: 'Színesítő', groups: EXTRA_GROUPS, lead: 'Nem kell mind. Témánként egy-kettőt válassz, és tedd bele a baráti levélbe, a leírásba vagy a szóbelin a beszédedbe.' }];
const sentenceHtml = (s) => {
    const n = writtenCount(s.id);
    return `<details><summary><span lang="en">${swapHtml(s.en)}</span><small>${esc(s.tag)}</small><i class="${n >= ENOUGH ? 'ok' : ''}">${Math.min(n, ENOUGH)}/${ENOUGH}</i></summary><p><b>${esc(s.hu)}</b></p><p>${esc(s.why)}${s.gram ? ` <a href="#/summary/${s.gram}">Bővebben erről</a>` : ''}</p></details>`;
};
function SentenceList(box, kit = KITS[0]) {
    box.innerHTML = `<div class="lk-chips">${KITS.map(k => `<button type="button" data-kit="${k.id}" aria-pressed="${k === kit}">${k.groups.reduce((n, g) => n + g.items.length, 0)} ${k.name.toLowerCase()}</button>`).join('')}</div>
        <p>${esc(kit.lead)} Ha egyet ${ENOUGH} alkalommal hibátlanul leírtál, már biztosan megy.</p>
        <div class="lk-list">${kit.groups.map((g, k) => `<section><div class="lk-top"><h2>${esc(g.name)}</h2><button type="button" class="btn btn-link" data-drill="${k}">Gyakorlom</button></div>${g.items.map(sentenceHtml).join('')}</section>`).join('')}</div>`;
    box.onclick = (e) => {
        const b = e.target.closest('[data-kit], [data-drill]');
        if (b?.dataset.kit) { const next = KITS.find(k => k.id === b.dataset.kit); SentenceList(box, next); box.querySelector(`[data-kit="${next.id}"]`).focus({ preventScroll: true }); }
        else if (b) { box.onclick = null; Drill(box, kit, kit.groups[b.dataset.drill]); }
    };
}
// egy csoport mondatainak leírása: előbb a kezdőbetűk látszanak, aztán fejből
function Drill(box, kit, group) {
    const others = (id, en) => { const more = sentenceById(id).more; return more ? [[id, ...more]] : [true, false].flatMap(friend => otherExamples(id, [en], [], friend)); };
    const Round = (round) => {
        box.innerHTML = `<div class="lk-one"><h2>${esc(group.name)}</h2><div class="lk-write"></div></div>`;
        const area = box.querySelector('.lk-write');
        mountWriter(area, { lines: group.items.map(s => [s.id, s.en, s.hu]), round, others, onLine: () => {}, done: (mistakes) => {
            area.innerHTML = `<p>${mistakes ? `Kész. ${mistakes} hibád volt, mindet láttad, miért.` : 'Kész, hiba nélkül!'}</p><div class="lk-btns"><button type="button" class="btn btn-lp" data-again>${round === 'start' ? 'Most fejből' : 'Még egyszer fejből'}</button><button type="button" class="btn btn-outline-secondary" data-list>Vissza a mondatokhoz</button></div>`;
            area.querySelector('[data-again]').onclick = () => Round('none');
            area.querySelector('[data-list]').onclick = () => SentenceList(box, kit);
        } });
    };
    Round('start');
}

// ---------- végigvezetés ----------
function Walk(main, walk, step) {
    const type = letterType(walk.id), at = STEPS.findIndex(s => s[0] === step), goal = activeGoal(store.currentUser());
    setAiContext(`Levélírás vázzal: ${type.name}, ${STEPS[at][1]}`);
    main.innerHTML = `<div class="lp-page lk">
        <div class="lk-top"><h1>${esc(type.name)}</h1><a href="#/letterkit/types">Másik fajta</a></div>
        <nav class="lk-steps" aria-label="Lépések">${STEPS.map(([id, name], i) => `<a href="#/letterkit/${walk.id}/${id}" ${i === at ? 'aria-current="step"' : ''} class="${stepDone(walk.id, id) ? 'ok' : ''}">${i + 1}. ${name}</a>`).join('')}</nav>
        <div class="lk-two${step === 'talk' ? ' lk-talk' : ''}"><div class="lk-box"></div><div class="lk-side"></div></div></div>`;
    const now = main.querySelector('[aria-current=step]');     // telefonon a lépések sora oldalra görgethető
    now.parentElement.scrollLeft = now.offsetLeft - now.parentElement.offsetLeft - 40;
    STEPS[at][2]({
        box: main.querySelector('.lk-box'), paper: main.querySelector('.lk-side'), walk, type,
        goal: { exam: WRUBRIC[goal?.family] ? goal.family : 'ECL', level: ['B1', 'B2', 'C1'].includes(goal?.level) ? goal.level : 'B1' },
        done: () => { markStep(walk.id, step); logActivity('writing', 5); location.hash = `#/letterkit/${walk.id}/${STEPS[at + 1][0]}`; },
    });
}
