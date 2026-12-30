// A feladat megfejtésének gyakorlása vegyes szövegeken. A levél fajtája sosincs előre kiírva, azt a diák találja ki.
// Négy fokozat: a fontos szavak jelölve vannak; jelölés nélkül ő keresi meg őket; a levelet segítséggel írja meg; végül teljesen egyedül.
import * as store from '../store.js';
import { esc } from '../ui.js';
import { activeGoal } from '../goal.js';
import { shuffle, randomItem } from '../util.js';
import { WRUBRIC, letterRange } from '../data/rubrics.js';
import { GOALS } from '../data/letterkit/decide.js';
import { SHORT, LONG, FULL } from '../data/letterkit/riddles.js';
import { QUESTIONS } from '../data/letterkit/slips.js';
import { WHO, isLetter, isLoose, essayType, letterType, otherExamples, typeAs } from '../data/letterkit/letters.js';
import { plain } from '../data/letterkit/sentences.js';
import { WALKS } from '../data/letterkit/walks.js';
import { countTask, taskCount } from '../letterkitprogress.js';
import { paperHtml } from './letterkit_paper.js';
import { sourceHtml, spineHtml } from './letterkit_source.js';
import { mountWriter } from './letterkit_write.js';
import { openEssay } from './essay.js';

const LEVELS = [
    { id: 'marked', name: 'Jelölt szavakkal', lead: 'A fontos szavak ki vannak emelve. Fejtsd meg belőlük, mit kell írnod!', texts: [...SHORT, ...LONG] },
    { id: 'plain', name: 'Jelölés nélkül', lead: 'Most neked kell megtalálnod a fontos szavakat.', texts: [...SHORT, ...LONG] },
    { id: 'helped', name: 'Megírom segítséggel', lead: 'Megfejted, aztán mondatonként megírjuk. Mindig megmondom, mi jön.', texts: LONG },
    { id: 'alone', name: 'Egyedül', lead: 'Mint a vizsgán: megkapod a szöveget, és megírod, amit kér.', texts: FULL },
];
const ENOUGH_CLEAN = 3;     // ennyi hibátlan szöveg után ajánljuk a következő fokozatot

const WHO_NAMES = { unknown: 'Cégnek vagy hivatalnak, nincs megadva a neve', named: 'Valakinek, akinek tudom a nevét', friend: 'A barátomnak', text: 'Nem egy embernek, ez nem levél' };
const WHO_WHY = { unknown: 'Nézd meg újra! Nincs benne név, és barátról sem ír.', named: 'Nézd meg újra! Ott van a neve, a Ms vagy a Mr után.', friend: 'Nézd meg újra! Ott van, hogy your friend.', text: 'Nézd meg újra! Nincs címzett, akinek levelet írnál. Cím kell, nem megszólítás.' };
const nameIn = (text) => (text.match(/\b(?:Ms|Mr) [A-Z]\w+/) || ['Ms Brown'])[0];

export function mountDecode(box) {
    let level = LEVELS[0], riddle = null, clean = 0, sameNext = '';
    const goalNow = activeGoal(store.currentUser()), goal = { exam: WRUBRIC[goalNow?.family] ? goalNow.family : 'ECL', level: ['B1', 'B2', 'C1'].includes(goalNow?.level) ? goalNow.level : 'B1' };
    box.innerHTML = `<div class="lk-rounds" role="group" aria-label="Fokozat"></div><p class="lk-lead lk-what"></p><div class="lk-two"><div class="lk-ask"></div><div class="lk-side"></div></div>`;
    const ask = box.querySelector('.lk-ask'), side = box.querySelector('.lk-side');
    const Levels = () => {
        box.querySelector('.lk-rounds').innerHTML = LEVELS.map((l, i) => `<button type="button" data-l="${l.id}" aria-pressed="${l === level}">${i + 1}. ${esc(l.name)}</button>`).join('');
        box.querySelector('.lk-what').textContent = level.lead;
    };
    box.querySelector('.lk-rounds').onclick = (e) => { const b = e.target.closest('[data-l]'); if (!b) return; Open(LEVELS.find(l => l.id === b.dataset.l)); box.querySelector(`[data-l="${level.id}"]`).focus({ preventScroll: true }); };
    const Open = (next) => { level = next; clean = 0; sameNext = ''; Levels(); Next(); };

    // azokból választ, amelyeket a legkevesebbszer látott; hiba után ugyanabból a fajtából jön másik szöveg
    const key = (r) => (level === LEVELS[3] ? r.id : `d-${r.id}`);
    const Next = () => {
        const others = level.texts.filter(r => r !== riddle), pool = sameNext ? others.filter(r => r.type === sameNext) : others.filter(r => r.type !== riddle?.type);
        const least = Math.min(...pool.map(r => taskCount(r.type, key(r))));
        riddle = randomItem(pool.filter(r => taskCount(r.type, key(r)) === least));
        sameNext = '';
        if (level === LEVELS[3]) Alone(); else Decode();
    };

    // ---------- a három kérdés, és belőlük a levél fajtája ----------
    function Decode(then = level === LEVELS[2] ? Write : level === LEVELS[1] ? Hunt : End) {
        const { type, who, sentences, tells } = riddle, text = plain(sentences.join(' ')), friend = who === 'friend', goalOf = GOALS[type];
        const answers = [], groupOf = (id) => (isLetter(letterType(id)) ? letterType(id).who === 'friend' : 'text'), near = Object.keys(GOALS).filter(id => id !== type && groupOf(id) === groupOf(type));
        let step = 0, slipped = false, lit = [];
        const Options = (field) => shuffle([[goalOf[field], ''], ...shuffle(near).slice(0, 3).map(id => [GOALS[id][field], `Ez ${GOALS[id].when}. Nézd meg a kiemelt részt!`])]);
        const steps = [
            { q: 'Kinek írok?', options: Object.entries(WHO_NAMES).map(([id, name]) => [name, id === who ? '' : id === 'text' ? 'Itt van, akinek írj. Nézd meg újra, kinek szól!' : WHO_WHY[who]]), result: () => who === 'text' ? 'Nem levél: megszólítás helyett cím lesz.' : `${friend ? 'A barátomnak' : who === 'named' ? 'Tudom a nevét' : 'Nincs név'}: ${friend ? WHO.friend.hello : who === 'named' ? `Dear ${nameIn(text)},` : WHO.unknown.hello}` },
            { q: 'Mi történt?', options: Options('happened'), result: () => goalOf.happened, tell: 0 },
            { q: 'Mit akarok elérni?', options: Options('want'), result: () => `${goalOf.want} Ez ${goalOf.kind}.`, tell: 1 },
        ];
        const Source = () => sourceHtml(sentences, { marked: level === LEVELS[0] ? true : lit, on: tells ? lit : [], title: 'Olvasd el a feladatot!' });
        const Side = () => { side.innerHTML = spineHtml({ answers, now: step }); };
        const Ask = () => {
            const { q, options, tell } = steps[step];
            ask.innerHTML = `${Source()}<h2>${esc(q)}</h2><div class="lk-pick">${options.map(([o], i) => `<button type="button" data-o="${i}">${esc(o)}</button>`).join('')}</div><div role="status"></div>`;
            ask.onclick = (e) => {
                const b = e.target.closest('[data-o]');
                if (!b) return;
                const why = options[b.dataset.o][1], status = ask.querySelector('[role=status]');
                if (!why) { answers[step] = steps[step].result(); lit = []; step++; Side(); if (step < steps.length) { Ask(); ask.querySelector('[data-o]').focus({ preventScroll: true }); } else { ask.onclick = null; Verdict(); } return; }
                slipped = true; b.classList.add('bad'); b.disabled = true;
                if (tell !== undefined) { lit = [tells ? tells[tell] : 0]; ask.querySelector('.lk-source').outerHTML = Source(); }
                status.innerHTML = `<p class="lk-no">${esc(why)}</p>`;
            };
        };
        const Verdict = () => {
            if (slipped) { clean = 0; sameNext = type; }
            then({ slipped, answers });
        };
        Side(); Ask();
    }
    const Why = () => `<p class="lk-yes">${riddle.why.includes(`Ez ${GOALS[riddle.type].kind}.`) ? '' : `<b>Ez ${esc(GOALS[riddle.type].kind)}.</b> `}${esc(riddle.why)}</p>`;

    // ---------- 2. fokozat: a fontos szavakat ő keresi meg ----------
    function Hunt(state) {
        let n = 0;
        const parts = riddle.sentences.map(s => s.split(/(\[[^\]]*\])/).filter(Boolean).map(p => ({ key: p.startsWith('['), words: plain(p).split(/(\s+)/) })));
        ask.innerHTML = `${Why()}<h2>${riddle.tells ? 'Melyik szavakat viszed át?' : 'Melyik szavakból derült ki?'}</h2><p>Koppints a fontos szavakra a szövegben, aztán nyomd meg, hogy kész!</p>
            <div class="lk-task lk-hit" lang="en">${parts.map((s, i) => (riddle.sentences[i].startsWith('– ') ? '<br>' : '') + s.map((p, j) => p.words.map(w => (/\w/.test(w) ? `<button type="button" data-w="${i}-${j}" aria-pressed="false">${esc(w)}</button>` : esc(w))).join('')).join('')).join(' ')}</div>
            <div role="status"><button type="button" class="btn btn-lp" data-check>Kész</button></div>`;
        ask.onclick = (e) => {
            const w = e.target.closest('[data-w]');
            if (w) { w.setAttribute('aria-pressed', w.getAttribute('aria-pressed') !== 'true'); n = ask.querySelectorAll('[aria-pressed=true]').length; return; }
            if (!e.target.closest('[data-check]')) return;
            if (!n) { ask.querySelector('[role=status]').insertAdjacentHTML('afterbegin', '<p class="lk-no">Előbb koppints legalább egy szóra!</p>'); return; }
            const hit = new Set([...ask.querySelectorAll('[aria-pressed=true]')].map(b => b.dataset.w));
            const keys = parts.flatMap((s, i) => s.map((p, j) => (p.key ? `${i}-${j}` : '')).filter(Boolean)), missed = keys.filter(id => !hit.has(id));
            const extra = riddle.extra !== undefined && [...hit].some(id => id.startsWith(riddle.extra + '-'));
            const slipped = missed.length > keys.length / 3 || extra;
            if (slipped) clean = 0;
            ask.onclick = null;
            const missedText = missed.map(id => { const [i, j] = id.split('-'); return plain(parts[i][j].words.join('')); });
            End({ slipped: state.slipped || slipped, answers: state.answers }, `${extra ? `<p class="lk-no">Ez csak mellékes: <b lang="en">${esc(plain(riddle.sentences[riddle.extra]))}</b> Egyik kérdésre sem felel.</p>` : ''}
                <p class="${missed.length ? 'lk-no' : 'lk-yes'}">${missed.length ? `${keys.length} fontos részből ${keys.length - missed.length} megvan. Ezt kihagytad: <b lang="en">${esc(missedText.join(', '))}</b>` : 'Minden fontos részt megtaláltál!'}</p>`);
        };
    }

    // ---------- 3. fokozat: a levél mondatonként, a tanár megmondja, mi jön ----------
    function Write(state) {
        const type = letterType(riddle.type), friend = type.who === 'friend', text = plain(riddle.sentences.join(' '));
        const shown = typeAs(type, riddle.who === 'named' && nameIn(text).startsWith('Mr ') ? 'mr' : riddle.who === 'text' ? '' : riddle.who, riddle.title), { lines } = riddle;
        const Guide = (k) => {
            const id = lines[k][0], at = riddle.from[id], opener = k === 0 ? `${isLetter(type) ? 'A megszólítás' : 'A cím'} megvan. Kezdjük ezzel:` : k === lines.length - 1 ? 'Már csak a lezárás van hátra:' : ['Most jöjjön ez:', 'Ezután ez jön:', 'Következik ez:'][k % 3];
            ask.querySelector('.lk-guide').innerHTML = `${sourceHtml(riddle.sentences, { on: at === undefined ? [] : [at], marked: at === undefined ? [] : [at] })}<p class="lk-yes">${opener} <b>${esc(QUESTIONS[id])}</b> ${at === undefined ? 'Ezt nem a szövegből veszed, ez a váz saját mondata.' : riddle.sentences[at].startsWith('– ') ? 'A kiemelt pontra felelsz vele.' : 'A kiemelt mondatból írd!'}</p>`;
            side.innerHTML = paperHtml(shown, lines, { shown: k + 1 });
        };
        ask.innerHTML = `${Why()}<div class="lk-guide"></div><div class="lk-write"></div>`;
        Guide(0);
        mountWriter(ask.querySelector('.lk-write'), { lines, round: 'none', words: riddle.words || '', others: (id, en) => otherExamples(id, [en], WALKS[type.id].cases, friend),
            onLine: (k) => { if (k + 1 < lines.length) Guide(k + 1); else side.innerHTML = paperHtml(shown, lines); },
            done: (mistakes) => End({ slipped: state.slipped, answers: null }, `<p>${mistakes ? `Megvan az egész. ${mistakes} hibád volt, mindet láttad, miért.` : 'Megvan az egész, hiba nélkül!'}</p>`) });
    }

    // ---------- 4. fokozat: egyedül, pontozással ----------
    function Alone() {
        const type = letterType(riddle.type), [min, max] = letterRange(goal.exam, goal.level, isLoose(type)), text = riddle.sentences[0], n = taskCount(riddle.type, riddle.id);
        side.innerHTML = spineHtml({ notes: true });
        ask.innerHTML = `${n ? '<p class="lk-count">Ezt már megírtad egyszer.</p>' : ''}<div class="lk-task lk-exam" lang="en">${esc(text)}</div>
            <p>Ajánlott hossz: ${min}–${max} szó (${esc(goal.exam)} ${esc(goal.level)}). Az AI kijavítja és pontozza. Az átmenéshez kb. 60% kell.</p>
            <div class="lk-btns"><button type="button" class="btn btn-lp" data-go>Megírom pontozásra</button><button type="button" class="btn btn-outline-secondary" data-help>Előbb fejtsük meg</button><button type="button" class="btn btn-outline-secondary" data-new>Kérek egy másikat</button></div>`;
        const Go = () => { countTask(riddle.type, riddle.id); openEssay({ task: text, title: isLetter(type) ? 'Vizsgalevél' : type.name, type: essayType(type), level: goal.level, min, max }); };
        ask.onclick = (e) => {
            const b = e.target.closest('button');
            if (!b) return;
            if ('go' in b.dataset) Go();
            else if ('new' in b.dataset) Next();
            else Decode(({ answers }) => {
                side.innerHTML = spineHtml({ answers, now: 3 });
                ask.innerHTML = `${Why()}<div class="lk-task lk-exam" lang="en">${esc(text)}</div><div class="lk-btns"><button type="button" class="btn btn-lp">Megírom pontozásra</button></div>`;
                ask.onclick = null;
                ask.querySelector('button').onclick = Go;
            });
        };
    }

    // ---------- egy szöveg vége ----------
    function End({ slipped, answers }, extra = '') {
        countTask(riddle.type, key(riddle));
        if (!slipped) clean++;
        const next = LEVELS[LEVELS.indexOf(level) + 1], ready = clean >= ENOUGH_CLEAN;
        if (answers) side.innerHTML = spineHtml({ answers: riddle.tells ? [...answers, riddle.sentences.flatMap(s => s.match(/\[[^\]]*\]/g) || []).join(', ')] : answers, now: null });
        ask.innerHTML = `${sourceHtml(riddle.sentences, { marked: true })}${Why()}${extra}
            <p>${ready ? `${clean} szöveg hiba nélkül. Jöhet a következő fokozat!` : slipped ? 'Most egy másik szöveg jön, ugyanebből a fajtából.' : 'Jó volt! Jöhet egy másik szöveg.'}</p>
            <div class="lk-btns">${ready ? `<button type="button" class="btn btn-lp" data-up>${esc(next.name)}</button>` : ''}<button type="button" class="btn btn-${ready ? 'outline-secondary' : 'lp'}" data-more>Új szöveg</button><a class="btn btn-outline-secondary" href="#/letterkit/${riddle.type}">Ezt végigveszem</a></div>`;
        ask.onclick = (e) => { if (e.target.closest('[data-up]')) Open(next); else if (e.target.closest('[data-more]')) Next(); };
        ask.querySelector('.lk-btns button').focus({ preventScroll: true });
    }
    Levels(); Next();
}
