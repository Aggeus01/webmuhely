// A levélírás végigvezetésének lépései. Mindegyik ugyanazt kapja: hová rajzoljon (box), hová kerül a levél (paper), a levélfajtát, a végigvezetést és a done függvényt.
import { esc } from '../ui.js';
import { ownWords } from '../ownwords.js';
import { compareHtml } from '../sentencediff.js';
import { sentenceMistake } from '../lettercheck.js';
import { WHO, FORMAL_WHO, isLetter, isLoose, essayType, otherExamples, rowsOf, typeAs } from '../data/letterkit/letters.js';
import { sentenceById, plain } from '../data/letterkit/sentences.js';
import { buildOf } from '../data/letterkit/slips.js';
import { letterRange, rubricOf } from '../data/rubrics.js';
import { paperHtml, letterWords, swapHtml } from './letterkit_paper.js';
import { mountWriter, ROUNDS } from './letterkit_write.js';
import { sourceHtml } from './letterkit_source.js';
import { mountLetterTalk } from './letterkit_talk.js';
import { openEssay } from './essay.js';
import { moduleById } from '../modules.js';
import { askResume, dropPlace, keepPlace, savedPlace } from '../resume.js';
import { shuffle } from '../util.js';
import { talkOf } from '../data/letterkit/talk.js';
import { tasksOf } from '../data/letterkit/tasks.js';
import { countTask, taskCount } from '../letterkitprogress.js';

const tagOf = (id) => sentenceById(id).tag;
const grammarLink = (s) => (s.gram ? ` <a href="#/summary/${s.gram}">Bővebben erről</a>` : '');

// ---------- 1. a tanár elmondja, miért így épül fel ----------
export const talkStep = ({ box, paper, walk, type, done }) => mountLetterTalk({ box, paper, type, steps: talkOf(walk.id), voice: 'level-' + walk.id, end: 'Én jövök, megfejtem', done });

// ---------- 2. mit szedek ki a feladatból ----------
export function findStep({ box, paper, walk, done }) {
    const placeId = `lk:${walk.id}:find`;
    let k = Math.min(savedPlace(placeId) || 0, walk.clues.length - 1);
    const found = walk.clues.slice(0, k).map(c => c[1]);
    const Facts = () => { paper.innerHTML = `<section class="lk-facts"><h2>Amit megtudtam</h2>${walk.clues.map((c, i) => (i < found.length ? `<div><b>${esc(c[2])}</b><span>${esc(c[3])}</span><em lang="en">${esc(c[4])}</em></div>` : '<div class="lk-empty"></div>')).join('')}</section>`; };
    const After = (why) => {
        const status = box.querySelector('[role=status]');
        found.push(walk.clues[k][1]); Facts();
        if (k + 1 < walk.clues.length) keepPlace(placeId, k + 1); else dropPlace(placeId);
        status.innerHTML = `<p class="lk-yes">${esc(why)}</p><button type="button" class="btn btn-lp lk-next">${k + 1 < walk.clues.length ? 'Következő kérdés' : 'Összerakom'}</button>`;
        const next = status.querySelector('button');
        next.focus({ preventScroll: true });
        next.onclick = (ev) => { ev.stopPropagation(); if (++k < walk.clues.length) Ask(); else { box.onclick = null; done(); } };
    };
    // egy szempont: mit kér, és mivel felelek rá
    const AskPoint = ([good, at, name, , , , wrong]) => {
        const options = shuffle([[good, ''], ...wrong]);
        box.innerHTML = `${sourceHtml(walk.task, { on: [at], done: found })}<h2>${esc(name)}: mit kér tőled?</h2><div class="lk-pick">${options.map((o, i) => `<button type="button" data-o="${i}">${esc(o[0])}</button>`).join('')}</div><div role="status"></div>`;
    };
    const Ask = () => {
        if (walk.clues[k][6]) { AskPoint(walk.clues[k]); return; }
        box.innerHTML = `<h2>${esc(walk.clues[k][0])}</h2><p class="lk-lead">Koppints arra a mondatra, amelyik megmondja!</p>
            <div class="lk-task" lang="en">${walk.task.map((s, i) => `${s.startsWith('– ') ? '<br>' : ''}<button type="button" data-s="${i}" class="${found.includes(i) ? 'used' : ''}">${found.includes(i) ? swapHtml(s) : esc(plain(s))}</button>`).join(' ')}</div><div role="status"></div>`;
    };
    box.onclick = (e) => {
        const o = e.target.closest('[data-o]');
        if (o && !box.querySelector('.lk-next')) {
            const [, , , , , why, wrong] = walk.clues[k], reason = wrong.find(w => w[0] === o.textContent)?.[1];
            o.classList.add(reason ? 'bad' : 'good');
            if (reason) { o.disabled = true; box.querySelector('[role=status]').innerHTML = `<p class="lk-no">${esc(reason)}</p>`; } else After(why);
            return;
        }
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
        b.classList.add('good'); b.innerHTML = swapHtml(walk.task[right]);
        After(why);
    };
    Facts(); Ask();
    if (k) askResume(box.firstElementChild, { where: `${k + 1}. kérdés, összesen ${walk.clues.length}`, again: () => { dropPlace(placeId); findStep({ box, paper, walk, done }); } });
}

// ---------- 3. összerakom, mondatonként ----------
export function buildStep({ box, paper, type, done }) {
    const who = WHO[type.who], build = buildOf(type), rows = rowsOf(type), placeId = `lk:${type.id}:build`;
    let k = Math.min(savedPlace(placeId) || 0, rows.length - 1);
    const Paper = (shown) => { paper.innerHTML = paperHtml(type, type.lines, { shown, tagOf }); };
    const Ask = () => {
        const [question, wrong] = build[k], good = plain(rows[k][1]);
        const options = shuffle([[good, ''], ...wrong]);
        box.innerHTML = `<p class="lk-count">${k + 1} / ${rows.length}</p><h2>${esc(question)}</h2><div class="lk-pick" lang="en">${options.map((o, i) => `<button type="button" data-o="${i}">${esc(o[0])}</button>`).join('')}</div><div role="status"></div>`;
        box.onclick = (e) => {
            const b = e.target.closest('[data-o]');
            if (!b || box.querySelector('.lk-next')) return;
            const [, reason] = options[b.dataset.o], status = box.querySelector('[role=status]');
            if (reason) { b.classList.add('bad'); b.disabled = true; status.innerHTML = `<p class="lk-no">${esc(reason)}</p>`; return; }
            b.classList.add('good');
            Paper(k + 1);
            if (k + 1 < rows.length) keepPlace(placeId, k + 1); else dropPlace(placeId);
            const s = rows[k][0] && sentenceById(rows[k][0]);
            status.innerHTML = `<p class="lk-yes">${esc(s ? s.why : who.why)}${s ? grammarLink(s) : ''}</p><button type="button" class="btn btn-lp lk-next">${k + 1 < rows.length ? 'Következő mondat' : 'Kész, összekötöm'}</button>`;
            const next = status.querySelector('.lk-next');
            next.focus({ preventScroll: true });
            next.onclick = (ev) => { ev.stopPropagation(); if (++k < rows.length) Ask(); else { box.onclick = null; done(); } };
        };
    };
    Paper(k); Ask();
    if (k) askResume(box.firstElementChild, { where: `${k + 1}. mondat, összesen ${rows.length}`, again: () => { dropPlace(placeId); buildStep({ box, paper, type, done }); } });
}

// ---------- 4. leírom háromszor ----------
export function writeStep({ box, paper, walk, type, done }) {
    // hol tart: hányadik kör, azon belül hányadik mondat
    const placeId = `lk:${walk.id}:write`, old = savedPlace(placeId);
    let r = old?.r || 0;
    const others = (id, en) => otherExamples(id, [en], walk.cases, type.who === 'friend');
    const Round = (start = 0) => {
        paper.innerHTML = paperHtml(type, type.lines, { shown: start + 1 });
        box.innerHTML = `<div class="lk-rounds">${ROUNDS.map((x, i) => `<button type="button" data-r="${i}" aria-pressed="${i === r}">${i + 1}. ${esc(x.name)}</button>`).join('')}</div><p class="lk-lead">${esc(ROUNDS[r].lead)}</p><div class="lk-write"></div>`;
        box.querySelectorAll('[data-r]').forEach(b => b.addEventListener('click', () => { r = Number(b.dataset.r); Round(); }));
        mountWriter(box.querySelector('.lk-write'), { lines: type.lines, round: ROUNDS[r].id, others, start,
            onLine: (k) => { if (k + 1 < type.lines.length) keepPlace(placeId, { r, k: k + 1 }); paper.innerHTML = paperHtml(type, type.lines, { shown: k + 2 }); },
            done: (mistakes) => {
                paper.innerHTML = paperHtml(type, type.lines);
                const last = r === ROUNDS.length - 1;
                if (last) dropPlace(placeId); else keepPlace(placeId, { r: r + 1, k: 0 });
                box.querySelector('.lk-write').innerHTML = `<h2>${mistakes ? `Kész! ${mistakes} hibád volt, mindet láttad, miért.` : 'Kész, hiba nélkül!'}</h2>
                    <p>${last ? 'Megvan a váz. Most jön a lényeg: ugyanez más témával.' : 'Most ugyanez kevesebb segítséggel.'}</p>
                    <div class="lk-btns"><button type="button" class="btn btn-lp" data-go>${last ? 'Kicserélem a szavakat' : 'Jöhet a következő kör'}</button><button type="button" class="btn btn-outline-secondary" data-again>Ezt még egyszer</button></div>`;
                box.querySelector('[data-go]').onclick = () => { if (last) done(); else { r++; Round(); } };
                box.querySelector('[data-again]').onclick = () => Round();
            } });
    };
    Round(old?.k);
    if (old) askResume(box.firstElementChild, { where: `${ROUNDS[r].name}, ${(old.k || 0) + 1}. mondat, összesen ${type.lines.length}`, again: () => { dropPlace(placeId); r = 0; Round(); } });
}

// ---------- 5. ugyanaz a levél, négy téma ----------
export function swapStep({ box, paper, walk, type, goal, done }) {
    const topics = [{ id: 'base', name: walk.base, lines: type.lines, note: 'Ezt már ismered. Nézd meg, mi marad belőle, ha más a téma!' }, ...walk.cases];
    const off = new Set();
    let topic = topics[0], whoNow = '';     // whoNow: a levélen választott megszólítás
    const As = () => typeAs(type, whoNow || topic.who, topic.title);
    const [min, max] = letterRange(goal.exam, goal.level, isLoose(type));
    const Lines = () => topic.lines.filter(l => !off.has(l[0]));
    const Draw = () => {
        const lines = Lines(), n = letterWords(As(), lines);
        paper.innerHTML = paperHtml(As(), lines, { tagOf, choose: true });
        box.innerHTML = `<h2>Csak a színes szavak változnak</h2>${!FORMAL_WHO.includes(type.who) ? '' : '<p>A megszólítást is te választod: vagy ez, vagy az. Az utolsó sor magától vált vele.</p>'}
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
        paper.innerHTML = paperHtml(As(), lines, { shown: 1 });
        box.innerHTML = `<h2>${esc(topic.name)}: ugyanaz a váz</h2><div class="lk-write"></div>`;
        mountWriter(box.querySelector('.lk-write'), { lines, round: 'none', words: topic.words, others: (id, en) => otherExamples(id, [en], walk.cases, type.who === 'friend'),
            onLine: (k) => { paper.innerHTML = paperHtml(As(), lines, { shown: k + 2 }); },
            done: () => { const at = topics.indexOf(topic); topic = topics[(at + 1) % topics.length]; whoNow = ''; Draw(); } });
    };
    paper.onclick = (e) => { const w = e.target.closest('[data-who]'); if (w) { whoNow = w.dataset.who; Draw(); paper.querySelector(`[data-who="${whoNow}"]`).focus({ preventScroll: true }); } };
    box.onclick = (e) => {
        const b = e.target.closest('button');
        if (b?.dataset.t) { topic = topics.find(t => t.id === b.dataset.t); whoNow = ''; Draw(); box.querySelector(`[data-t="${topic.id}"]`).focus(); }
        else if (b && 'write' in b.dataset) Write();
        else if (b && 'go' in b.dataset) { box.onclick = paper.onclick = null; done(); }
    };
    box.onchange = (e) => { const id = e.target.dataset.opt; if (!id) return; if (e.target.checked) off.delete(id); else off.add(id); Draw(); box.querySelector(`[data-opt="${id}"]`).focus(); };
    Draw();
}

// ---------- 6. rövid szövegek: mit veszek ki, és hova írom ----------
export function textStep({ box, paper, walk, done }) {
    const queue = shuffle(walk.texts);
    let round = 0, clean = 0;
    const Text = () => {
        const text = queue[round % queue.length], filled = [];
        let gap = 0, slips = 0;
        const Slots = () => { paper.innerHTML = `<section class="lk-paper"><div class="lk-sheet" lang="en">${walk.gaps.map(([, , before, after], i) => `<p>${esc(before)} ${i < filled.length ? `<mark>${esc(filled[i])}</mark>` : `<span class="lk-gap${i === gap ? ' now' : ''}"></span>`}${/^[.,?]/.test(after) ? '' : ' '}${esc(after)}</p>`).join('')}</div></section>`; };
        const Pick = () => {
            const [role, question] = walk.gaps[gap];
            Slots();
            box.innerHTML = `<p class="lk-count">${round + 1}. szöveg</p><h2>${esc(question)}</h2><p class="lk-lead">Koppints arra, amit ehhez kiveszel a szövegből!</p>
                <div class="lk-task" lang="en">${text.text.map(([t], i) => `<button type="button" data-s="${i}">${esc(t)}</button>`).join(' ')}</div><div role="status"></div>`;
            box.onclick = (e) => {
                const b = e.target.closest('[data-s]');
                if (!b) return;
                const is = text.text[b.dataset.s][1];
                if (is !== role) { slips++; b.classList.add('bad'); box.querySelector('[role=status]').innerHTML = `<p class="lk-no">${is === 'extra' ? 'Ez csak mellékes részlet, a szövegbe nem kell.' : `Ez erre felel: <b>${esc(walk.gaps.find(g => g[0] === is)[1])}</b>`} Most ezt keressük: <b>${esc(question)}</b></p>`; return; }
                box.onclick = null;
                box.querySelectorAll('.bad').forEach(x => x.classList.remove('bad'));
                b.classList.add('good');
                Type();
            };
        };
        const Type = () => {
            const [role, , before, after, why, tip] = walk.gaps[gap], answers = text.answers[role], status = box.querySelector('[role=status]');
            status.innerHTML = `<p class="lk-yes">${esc(why)} Hogyan írod be?</p><form class="lk-fill"><label lang="en"><span>${esc(before)}</span> <input class="form-control" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Ami a mondatból hiányzik"> <span>${esc(after)}</span></label><p>${esc(tip)}</p><button class="btn btn-lp">Beírom</button></form><div class="lk-res"></div>`;
            const input = status.querySelector('input');
            ownWords(input); input.focus({ preventScroll: true });
            status.querySelector('form').addEventListener('submit', (e) => {
                e.preventDefault();
                if (!input.value.trim()) return;
                const ok = answers.some(a => !sentenceMistake(input.value, a));
                const Go = () => { filled.push(ok ? input.value.trim() : answers[0]); if (++gap < walk.gaps.length) Pick(); else End(); };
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

// ---------- 7. vizsgalevél, pontozással ----------
// a vizsgán értékes szerkezetek, ahogy a sentences.js tag mezője nevezi őket
const GRAMMAR = ['folyamatos jelen', 'sima múlt', 'befejezett jelen', 'befejezett múlt', 'szenvedő', 'műveltetés', 'fokozás', '2-es if', '3-as if'];
// melyik szempontra mi adja a pontot a vázból (a szempontok azonosítója szerint: data/rubrics.js)
const TASK = 'Minden pontra legyen legalább egy mondatod. Pipáld ki őket a feladatlapon!';
function earnsOf(type) {
    const who = WHO[type.who], tags = [...new Set(type.lines.flatMap(l => tagOf(l[0]).split(', ')))].filter(t => GRAMMAR.includes(t));
    const tone = !isLetter(type) ? `Cím, bekezdések, ${who.label} hang.` : `${who.hello.slice(0, -1)} és ${who.bye.slice(0, -1)}${type.who === 'friend' ? ', laza hang, rövidítésekkel.' : ', rövidítés nélkül.'}`;
    const range = `A vázban ott van: ${tags.join(', ')}. Szenvedőből lehet több is, műveltetés csak akkor kell, ha magától belefér.`;
    return { task: TASK, content: TASK, comm: TASK, ca: tone, style: tone, register: tone, grammar: range, formal: range, lang: range,
        org: (isLetter(type) ? 'Miért írok, a részletek, és amit kérek vagy javaslok: három bekezdés, ebben a sorrendben.' : `${type.lines.filter(l => l[3] !== undefined).length} bekezdés, mindegyiknek egy dolga van.`) + ' Három vagy négy mondatot köss is össze.',
        vocab: 'A cserélt szavakat a feladatból vedd, és ne ismételd ugyanazt.',
        written: 'A végén olvasd át: bekezdések, vesszők, helyesírás.' };
}
export function examStep({ box, paper, walk, type, goal }) {
    const [min, max] = letterRange(goal.exam, goal.level, isLoose(type)), rubric = rubricOf(goal.exam), earns = earnsOf(type);
    const m = walk.exam && moduleById(walk.exam), tasks = [...tasksOf(type), ...(m ? [{ id: walk.exam, title: m.title, text: m.taskEn + (m.input ? `\n\n${m.input.kind}:\n${m.input.text}` : '') }] : [])];
    // az a feladat jön, amelyiket eddig a legkevesebbszer írta meg
    let at = tasks.reduce((best, t, i) => (taskCount(walk.id, t.id) < taskCount(walk.id, tasks[best].id) ? i : best), 0), words = false;
    const Paper = () => { paper.innerHTML = `<p class="lk-lead">Ez a váz. A helyekre a feladat szavai kerülnek.</p>${paperHtml(type, type.lines, { blank: !words })}<div class="lk-btns lk-under"><button type="button" class="btn btn-outline-secondary">${words ? 'Üres váz' : 'Mutasd kitöltve'}</button></div>`; paper.querySelector('button').onclick = () => { words = !words; Paper(); }; };
    const Draw = () => {
        const task = tasks[at], n = taskCount(walk.id, task.id);
        box.innerHTML = `<p class="lk-count">Feladat: ${at + 1} / ${tasks.length}${n ? ', ezt már megírtad' : ''}</p><h2>${esc(task.title)}</h2><div class="lk-task lk-exam" lang="en">${esc(task.text)}</div>
            <p>Ajánlott hossz: ${min}–${max} szó (${esc(goal.exam)} ${esc(goal.level)}). Az AI kijavítja és pontozza. Az átmenéshez kb. 60% kell.</p>
            <div class="lk-btns"><button type="button" class="btn btn-lp" data-go>Megírom pontozásra</button><button type="button" class="btn btn-outline-secondary" data-new>Kérek egy másikat</button></div>
            <details class="lk-how"><summary>Mire kapok pontot?</summary>${rubric.approx ? '<p>A részletes javítókulcs nem nyilvános, ez a vizsgaleírás alapján készült közelítés.</p>' : ''}
            <dl class="lk-crit">${rubric.crit.map(c => `<div><dt>${esc(c.hu)} <small>${c.max} pont</small></dt><dd>${esc(earns[c.id] || c.desc)}</dd></div>`).join('')}</dl></details>`;
        box.querySelector('[data-new]').onclick = () => { at = (at + 1) % tasks.length; Draw(); box.querySelector('[data-new]').focus({ preventScroll: true }); };
        box.querySelector('[data-go]').onclick = () => { countTask(walk.id, task.id); openEssay({ task: task.text, title: task.title, type: essayType(type), level: goal.level, min, max }); };
    };
    Paper(); Draw();
}
