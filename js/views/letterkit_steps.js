// A levélírás végigvezetésének lépései. Mindegyik ugyanazt kapja: hová rajzoljon (box), hová kerül a levél (paper), a levélfajtát, a végigvezetést és a done függvényt.
import { esc } from '../ui.js';
import { ownWords } from '../ownwords.js';
import { compareHtml } from '../sentencediff.js';
import { sentenceMistake } from '../lettercheck.js';
import { WHO, otherExamples } from '../data/letterkit/letters.js';
import { sentenceById, plain } from '../data/letterkit/sentences.js';
import { TEXT_GAPS, ROLE_WHY } from '../data/letterkit/complaint_texts.js';
import { WORD_RANGE, rubricOf } from '../data/rubrics.js';
import { paperHtml, letterWords, swapHtml } from './letterkit_paper.js';
import { mountWriter, ROUNDS } from './letterkit_write.js';
import { openEssay } from './essay.js';
import { moduleById } from '../modules.js';
import { shuffle } from '../util.js';

const tagOf = (id) => sentenceById(id).tag;
const grammarLink = (s) => (s.gram ? ` <a href="#/summary/${s.gram}">Bővebben erről</a>` : '');

// ---------- 1. mit szedek ki a feladatból ----------
export function findStep({ box, paper, walk, done }) {
    let k = 0;
    const found = [];
    const Facts = () => { paper.innerHTML = `<section class="lk-facts"><h2>Amit megtudtam</h2>${walk.clues.map((c, i) => (i < found.length ? `<div><b>${esc(c[2])}</b><span>${esc(c[3])}</span><em lang="en">${esc(c[4])}</em></div>` : '<div class="lk-empty"></div>')).join('')}</section>`; };
    const Ask = () => {
        box.innerHTML = `<h2>${esc(walk.clues[k][0])}</h2><p class="lk-lead">Koppints arra a mondatra, amelyik megmondja!</p>
            <div class="lk-task" lang="en">${walk.task.map((s, i) => `<button type="button" data-s="${i}" class="${found.includes(i) ? 'used' : ''}">${esc(s)}</button>`).join(' ')}</div><div role="status"></div>`;
    };
    box.onclick = (e) => {
        const b = e.target.closest('[data-s]');
        if (!b || box.querySelector('.lk-next')) return;
        const [, right, , , , why] = walk.clues[k], picked = Number(b.dataset.s), status = box.querySelector('[role=status]');
        if (picked !== right) {
            const other = walk.clues.find(c => c[1] === picked);
            b.classList.add('bad');
            status.innerHTML = `<p class="lk-no">Ez erre a kérdésre felel: <b>${esc(other[0])}</b> Most mást keresünk. Próbáld újra!</p>`;
            return;
        }
        box.querySelectorAll('.bad').forEach(x => x.classList.remove('bad'));
        b.classList.add('good');
        found.push(right); Facts();
        status.innerHTML = `<p class="lk-yes">${esc(why)}</p><button type="button" class="btn btn-lp lk-next">${k + 1 < walk.clues.length ? 'Következő kérdés' : 'Összerakom a levelet'}</button>`;
        const next = status.querySelector('button');
        next.focus({ preventScroll: true });
        next.onclick = (ev) => { ev.stopPropagation(); if (++k < walk.clues.length) Ask(); else { box.onclick = null; done(); } };
    };
    Facts(); Ask();
}

// ---------- 2. összerakom, mondatonként ----------
export function buildStep({ box, paper, walk, type, done }) {
    const who = WHO[type.who], rows = [[null, who.hello], ...type.lines, [null, who.bye]];
    let k = 0;
    const Paper = (shown) => { paper.innerHTML = paperHtml(type, type.lines, { shown, tagOf }); };
    const Ask = () => {
        const [question, wrong] = walk.build[k], good = plain(rows[k][1]);
        const options = shuffle([[good, ''], ...wrong]);
        box.innerHTML = `<p class="lk-count">${k + 1}. a ${rows.length}-ből</p><h2>${esc(question)}</h2><div class="lk-pick" lang="en">${options.map((o, i) => `<button type="button" data-o="${i}">${esc(o[0])}</button>`).join('')}</div><div role="status"></div>`;
        box.onclick = (e) => {
            const b = e.target.closest('[data-o]');
            if (!b || box.querySelector('.lk-next')) return;
            const [, reason] = options[b.dataset.o], status = box.querySelector('[role=status]');
            if (reason) { b.classList.add('bad'); b.disabled = true; status.innerHTML = `<p class="lk-no">${esc(reason)}</p>`; return; }
            b.classList.add('good');
            Paper(k + 1);
            const s = rows[k][0] && sentenceById(rows[k][0]);
            status.innerHTML = `<p class="lk-yes">${esc(s ? s.why : who.why)}${s ? grammarLink(s) : ''}</p><button type="button" class="btn btn-lp lk-next">${k + 1 < rows.length ? 'Következő mondat' : 'Kész a levél, leírom'}</button>`;
            const next = status.querySelector('.lk-next');
            next.focus({ preventScroll: true });
            next.onclick = (ev) => { ev.stopPropagation(); if (++k < rows.length) Ask(); else { box.onclick = null; done(); } };
        };
    };
    Paper(0); Ask();
}

// ---------- 3. leírom háromszor ----------
export function writeStep({ box, paper, walk, type, done }) {
    let r = 0;
    const others = (id, en) => otherExamples(id, [en], walk.cases);
    const Round = () => {
        paper.innerHTML = paperHtml(type, type.lines, { shown: 1 });
        box.innerHTML = `<div class="lk-rounds">${ROUNDS.map((x, i) => `<button type="button" data-r="${i}" aria-pressed="${i === r}">${i + 1}. ${esc(x.name)}</button>`).join('')}</div><p class="lk-lead">${esc(ROUNDS[r].lead)}</p><div class="lk-write"></div>`;
        box.querySelectorAll('[data-r]').forEach(b => b.addEventListener('click', () => { r = Number(b.dataset.r); Round(); }));
        mountWriter(box.querySelector('.lk-write'), { lines: type.lines, round: ROUNDS[r].id, others,
            onLine: (k) => { paper.innerHTML = paperHtml(type, type.lines, { shown: k + 2 }); },
            done: (mistakes) => {
                paper.innerHTML = paperHtml(type, type.lines);
                const last = r === ROUNDS.length - 1;
                box.querySelector('.lk-write').innerHTML = `<h2>${mistakes ? `Kész! ${mistakes} hibád volt, mindet láttad, miért.` : 'Kész, hiba nélkül!'}</h2>
                    <p>${last ? 'Megvan a váz. Most jön a lényeg: ugyanez a levél más témával.' : 'Most ugyanez kevesebb segítséggel.'}</p>
                    <div class="lk-btns"><button type="button" class="btn btn-lp" data-go>${last ? 'Kicserélem a szavakat' : 'Jöhet a következő kör'}</button><button type="button" class="btn btn-outline-secondary" data-again>Ezt még egyszer</button></div>`;
                box.querySelector('[data-go]').onclick = () => { if (last) done(); else { r++; Round(); } };
                box.querySelector('[data-again]').onclick = Round;
            } });
    };
    Round();
}

// ---------- 4. ugyanaz a levél, négy téma ----------
export function swapStep({ box, paper, walk, type, goal, done }) {
    const topics = [{ id: 'base', name: 'Laptop', lines: type.lines, note: 'Ezt a levelet már ismered. Nézd meg, mi marad belőle, ha más a téma!' }, ...walk.cases];
    const off = new Set();
    let topic = topics[0];
    const [min, max] = WORD_RANGE[goal.exam][goal.level];
    const Lines = () => topic.lines.filter(l => !off.has(l[0]));
    const Draw = () => {
        const lines = Lines(), n = letterWords(type, lines);
        paper.innerHTML = paperHtml(type, lines, { tagOf });
        box.innerHTML = `<h2>Csak a színes szavak változnak</h2>
            <div class="lk-chips">${topics.map(t => `<button type="button" data-t="${t.id}" aria-pressed="${t === topic}">${esc(t.name)}</button>`).join('')}</div>
            <p>${esc(topic.note)}</p>
            <h3>Milyen hosszú legyen?</h3>
            <p class="lk-words-n"><b>${n} szó</b> <span>${esc(goal.exam)} ${esc(goal.level)}: ${min}–${max} szó az ajánlott</span></p>
            <p>${n < min ? 'A vázhoz még jönnek a feladat saját pontjai, azokkal lesz meg a szószám.' : n > max ? 'Ez már sok. Vegyél ki egy mondatot!' : 'Ez a hossz belefér.'} Ami nem felel a feladat egyik pontjára sem, azt vedd ki, mert azzal pontot veszíthetsz.</p>
            <div class="lk-opt">${walk.optional.map(id => `<label><input type="checkbox" data-opt="${id}" ${off.has(id) ? '' : 'checked'}> <span>${swapHtml(topic.lines.find(l => l[0] === id)[1])}</span></label>`).join('')}</div>
            <div class="lk-btns"><button type="button" class="btn btn-lp" data-write>Leírom fejből</button><button type="button" class="btn btn-outline-secondary" data-go>Tovább</button></div>`;
    };
    const Write = () => {
        const lines = Lines();
        paper.innerHTML = paperHtml(type, lines, { shown: 1 });
        box.innerHTML = `<h2>${esc(topic.name)}: ugyanaz a levél</h2><div class="lk-write"></div>`;
        mountWriter(box.querySelector('.lk-write'), { lines, round: 'none', words: topic.words, others: (id, en) => otherExamples(id, [en], walk.cases),
            onLine: (k) => { paper.innerHTML = paperHtml(type, lines, { shown: k + 2 }); },
            done: () => { const at = topics.indexOf(topic); topic = topics[(at + 1) % topics.length]; Draw(); } });
    };
    box.onclick = (e) => {
        const b = e.target.closest('button');
        if (b?.dataset.t) { topic = topics.find(t => t.id === b.dataset.t); Draw(); box.querySelector(`[data-t="${topic.id}"]`).focus(); }
        else if (b && 'write' in b.dataset) Write();
        else if (b && 'go' in b.dataset) { box.onclick = null; done(); }
    };
    box.onchange = (e) => { const id = e.target.dataset.opt; if (!id) return; if (e.target.checked) off.delete(id); else off.add(id); Draw(); box.querySelector(`[data-opt="${id}"]`).focus(); };
    Draw();
}

// ---------- 5. rövid szövegek: mit veszek ki, és hova írom ----------
export function textStep({ box, paper, walk, done }) {
    const queue = shuffle(walk.texts);
    let round = 0, clean = 0;
    const Text = () => {
        const text = queue[round % queue.length], filled = [];
        let gap = 0, slips = 0;
        const Slots = () => { paper.innerHTML = `<section class="lk-paper"><div class="lk-sheet" lang="en">${TEXT_GAPS.map(([, , before, after], i) => `<p>${esc(before)} ${i < filled.length ? `<mark>${esc(filled[i])}</mark>` : `<span class="lk-gap${i === gap ? ' now' : ''}"></span>`}${/^[.,]/.test(after) ? '' : ' '}${esc(after)}</p>`).join('')}</div></section>`; };
        const Pick = () => {
            const [role, question] = TEXT_GAPS[gap];
            Slots();
            box.innerHTML = `<p class="lk-count">${round + 1}. szöveg</p><h2>${esc(question)}</h2><p class="lk-lead">Koppints arra, amit ehhez kiveszel a szövegből!</p>
                <div class="lk-task" lang="en">${text.text.map(([t], i) => `<button type="button" data-s="${i}">${esc(t)}</button>`).join(' ')}</div><div role="status"></div>`;
            box.onclick = (e) => {
                const b = e.target.closest('[data-s]');
                if (!b) return;
                const is = text.text[b.dataset.s][1];
                if (is !== role) { slips++; b.classList.add('bad'); box.querySelector('[role=status]').innerHTML = `<p class="lk-no">${esc(ROLE_WHY[is])} Itt ez a kérdés: <b>${esc(question)}</b></p>`; return; }
                box.onclick = null;
                box.querySelectorAll('.bad').forEach(x => x.classList.remove('bad'));
                b.classList.add('good');
                Type();
            };
        };
        const Type = () => {
            const [role, , before, after, why, tip] = TEXT_GAPS[gap], answers = text.answers[role], status = box.querySelector('[role=status]');
            status.innerHTML = `<p class="lk-yes">${esc(why)} Hogyan írod be a levélbe?</p><form class="lk-fill"><label lang="en"><span>${esc(before)}</span> <input class="form-control" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Ami a mondatból hiányzik"> <span>${esc(after)}</span></label><p>${esc(tip)}</p><button class="btn btn-lp">Beírom</button></form><div class="lk-res"></div>`;
            const input = status.querySelector('input');
            ownWords(input); input.focus({ preventScroll: true });
            status.querySelector('form').addEventListener('submit', (e) => {
                e.preventDefault();
                if (!input.value.trim()) return;
                const ok = answers.some(a => !sentenceMistake(input.value, a));
                const Go = () => { filled.push(ok ? input.value.trim() : answers[0]); if (++gap < TEXT_GAPS.length) Pick(); else End(); };
                if (ok) return Go();
                slips++;
                status.querySelector('form').hidden = true;
                const res = status.querySelector('.lk-res');
                res.innerHTML = `<p class="lk-no"><b>${esc(sentenceMistake(input.value, answers[0]))}</b> ${esc(tip)}</p>${compareHtml(input.value.trim(), answers[0], 'en', true)}<button type="button" class="btn btn-lp">Értem, tovább</button>`;
                res.querySelector('button').focus({ preventScroll: true });
                res.querySelector('button').onclick = Go;
            });
        };
        const End = () => {
            Slots();
            clean = slips ? 0 : clean + 1;
            const ready = clean >= 2;
            box.innerHTML = `<h2>${ready ? 'Két szöveg hiba nélkül. Ez már megy!' : slips ? 'Kész. Jöjjön egy új szöveg ugyanerre!' : 'Hibátlan! Még egy ilyen, és kész vagy.'}</h2><p>${ready ? 'Most jöhet egy teljes vizsgalevél.' : 'Addig kapsz új szöveget, amíg kettő egymás után hibátlan.'}</p>
                <div class="lk-btns"><button type="button" class="btn ${ready ? 'btn-outline-secondary' : 'btn-lp'}" data-new>Új szöveg</button><button type="button" class="btn ${ready ? 'btn-lp' : 'btn-outline-secondary'}" data-go>Teljes levél</button></div>`;
            box.querySelector('[data-new]').onclick = () => { round++; Text(); };
            box.querySelector('[data-go]').onclick = done;
        };
        Pick();
    };
    Text();
}

// ---------- 6. vizsgalevél, pontozással ----------
// melyik szempontra mi adja a pontot a vázból (a szempontok azonosítója szerint: data/rubrics.js)
const TASK = 'Minden pontra legyen legalább egy mondatod. Pipáld ki őket a feladatlapon!', TONE = 'Dear Sir or Madam és Yours faithfully, rövidítés nélkül.';
const RANGE = 'A vázban két szenvedő, befejezett múlt és két if is van. Szenvedőből lehet több is, műveltetés csak akkor kell, ha magától belefér.';
const EARNS = {
    task: TASK, content: TASK, comm: TASK, ca: TONE, style: TONE, register: TONE, grammar: RANGE, formal: RANGE, lang: RANGE,
    org: 'Miért írok, mi történt, mit kérek: három bekezdés, ebben a sorrendben.',
    vocab: 'A cserélt szavakat a feladatból vedd, és ne ismételd ugyanazt.',
    written: 'A végén olvasd át: bekezdések, vesszők, helyesírás.',
};
export function examStep({ box, paper, walk, type, goal }) {
    const [min, max] = WORD_RANGE[goal.exam][goal.level], rubric = rubricOf(goal.exam);
    paper.innerHTML = paperHtml(type, type.lines, { tagOf });
    box.innerHTML = `<h2>Átmennél vele?</h2><p>${/^[EO]/.test(goal.exam) ? 'Az' : 'A'} ${esc(goal.exam)} vizsgán erre kapsz pontot${rubric.approx ? ' (a részletes javítókulcs nem nyilvános, ez a vizsgaleírás alapján készült közelítés)' : ''}:</p>
        <dl class="lk-crit">${rubric.crit.map(c => `<div><dt>${esc(c.hu)} <small>${c.max} pont</small></dt><dd>${esc(EARNS[c.id] || c.desc)}</dd></div>`).join('')}</dl>
        <p>Ajánlott hossz: ${min}–${max} szó. Írd meg a levelet, az AI ugyanezek szerint pontozza, és látod, elég lenne-e. Az átmenéshez kb. 60% kell.</p>
        <div class="lk-btns"><button type="button" class="btn btn-lp">Megírom pontozásra</button><a class="btn btn-outline-secondary" href="#/m/${walk.exam}">Előbb gyakorlok segítséggel</a></div>`;
    const m = moduleById(walk.exam);
    box.querySelector('button').onclick = () => openEssay({ task: `${m.taskEn}\n\n${m.input.kind}:\n${m.input.text}`, title: m.title, type: m.type, level: goal.level, min, max });
}
