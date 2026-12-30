// A mai szavak végigvezetése (#/quick/3): mit tudsz már, ismétlés, új szavak magyarázattal, előhívás mondatból, végül a szöveg.
// A kérdések sorrendjét a js/wordpath.js állítja össze; a teljes képernyős keret stílusa a leckéké és az 5 perces köré (.lp-ls, .lp-qk).
import { logActivity } from '../activity.js';
import { setAiContext } from '../ai.js';
import { goBack } from '../back.js';
import { lessonText, plain } from '../data/vocab/path/index.js';
import { explain } from '../data/vocab/path/why/index.js';
import { askResume, dropPlace, keepPlace, savedPlace } from '../resume.js';
import * as store from '../store.js';
import { goalState } from '../wordgoal.js';
import { esc, speak } from '../ui.js';
import { shuffle } from '../util.js';
import { allWords, askAgain, buildQueue, checkWord, countToday, dueForToday, meaningOptions, milestone, minutesFor, packSession, pathProgress, pathState, unpackSession } from '../wordpath.js';
import { Blank, SrsKnown, SrsMark, SrsOf } from './vocab.js';
import { examOfferHtml, wordsLine } from './wordgoal.js';
import { En, Say, aboutWord, cardHtml, marked } from './wordcard.js';

const PLACE = 'wordpath', KEEP_DAYS = 7;
const SECONDS = { due: 12, card: 14, pick: 8, recall: 15, text: 45 };
const PRAISE = ['Jó!', 'Ez az!', 'Szuper!', 'Nagyon jó!', 'Pontosan!'];
const praise = () => PRAISE[Math.floor(Math.random() * PRAISE.length)];

export async function playToday(main) {
    const path = location.hash;
    setAiContext('A mai szavak: szavak a középfokig, mondatokban');
    main.innerHTML = '<div class="lp-page"><div class="text-muted p-4">Összeállítom a mai szavakat…</div></div>';
    const saved = savedPlace(PLACE, KEEP_DAYS);
    const old = saved && await unpackSession(saved);
    if (old) await explain(old.words);
    const state = pathState(), pool = await allWords();
    if (location.hash !== path) return;     // közben ellépett
    main.innerHTML = '<div class="lp-page"></div>';

    const el = document.createElement('section');
    el.className = 'lp-ls lp-qk-play wp-play';
    el.setAttribute('aria-label', 'A mai szavak');
    el.innerHTML = `<div class="lp-ls-top"><button type="button" class="lp-ls-x" aria-label="Kilépés"><i class="fa-solid fa-xmark"></i></button>
            <span class="lp-qk-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-label="Haladás"><i></i></span><span class="lp-qk-left"></span></div>
        <div class="lp-ls-body" aria-live="polite"></div>
        <div class="lp-ls-foot"><span class="msg"></span><button type="button" class="btn btn-lp lp-ls-next">Tovább</button></div>`;
    main.appendChild(el);
    document.body.classList.add('lp-ls-open');
    const $ = (s) => el.querySelector(s);
    const body = $('.lp-ls-body'), foot = $('.lp-ls-foot'), next = $('.lp-ls-next');
    let onNext = null;          // mit tesz most a Tovább gomb
    let run = old;              // { words, known, due, queue, i, missed }

    const Close = () => { window.speechSynthesis?.cancel(); document.body.classList.remove('lp-ls-open'); window.removeEventListener('hashchange', Close); document.removeEventListener('keydown', Keys); el.remove(); };
    const Exit = () => { Close(); goBack(/^\/quick\/./, '#/quick'); };
    const Restart = () => { dropPlace(PLACE); Close(); playToday(main); };
    const Foot = (cls, text, on, label = 'Tovább') => { foot.className = 'lp-ls-foot ' + cls; $('.msg').textContent = text; next.disabled = !on; next.textContent = label; };
    function Keys(e) { if (e.key === 'Enter' && !['BUTTON', 'A'].includes(e.target.tagName)) { e.preventDefault(); if (!next.disabled) onNext(); } }
    const Keep = (at) => keepPlace(PLACE, packSession({ ...run, i: at }));

    // ---------- 1. mit tudsz már ----------
    // a már ismert szó helyett újat adunk, így a mai adag tényleg új szavakból áll
    async function Sieve() {
        const { ahead } = await pathProgress(state.from);
        const need = state.want, words = ahead.slice(0, need), known = new Set();
        if (!words.length) return Exit();
        const Round = (list, first) => {
            body.innerHTML = `<p class="lp-qk-over">${first ? 'Mielőtt kezdjük' : 'Ezeket kapod helyettük'}</p><h2>Melyiket tudod már?</h2>
                <p>Koppints arra, amelyiket biztosan tudod. Arra csak egyszer kérdezünk rá, és adunk helyette újat.</p>
                <div class="wp-sieve" data-noword>${list.map((w, k) => `<button type="button" data-k="${k}" aria-pressed="false" lang="en">${esc(w.en)}</button>`).join('')}</div>`;
            const Label = () => Foot('', '', true, body.querySelector('[aria-pressed=true]') ? 'Tovább' : 'Egyiket sem');
            Label();
            body.querySelector('.wp-sieve').addEventListener('click', (e) => {
                const b = e.target.closest('[data-k]');
                if (!b) return;
                b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
                Label();
            });
            onNext = async () => {
                const ticked = [...body.querySelectorAll('[aria-pressed=true]')].map(b => list[b.dataset.k]);
                ticked.forEach(w => known.add(w));
                const more = words.length < need * 3 ? ahead.slice(words.length, words.length + ticked.length) : [];
                words.push(...more);
                if (more.length) return Round(more, false);
                const due = dueForToday(state.pace).filter(d => !words.some(w => w.en === d.en));
                await explain([...words, ...due]);
                if (!el.isConnected) return;
                run = { words, known, due, queue: await buildQueue(words, known, due), i: 0, missed: [] };
                Show();
            };
        };
        Round([...words], true);
    }

    // ---------- 2. a kérdések ----------
    function Answered(good, message, why) {
        const q = run.queue[run.i];
        body.querySelectorAll('[data-noword]').forEach(x => x.removeAttribute('data-noword'));
        body.insertAdjacentHTML('beforeend', `<div class="lp-qk-why">${why}</div>`);
        if (!good) {
            if (q.w && !run.missed.includes(q.w.en)) run.missed.push(q.w.en);
            if (!q.again || q.t === 'recall') askAgain(run.queue, run.i, q);
        }
        // az ismétlőbe az első előhívás eredménye számít
        if (!q.again && (q.t === 'recall' || q.t === 'due')) { if (good && run.known.has(q.w)) SrsKnown(q.w, true); else SrsMark(q.w, good); }
        Keep(run.i + 1);
        Foot(good ? 'ok' : 'bad', message, true);
        next.focus({ preventScroll: true });
        body.lastElementChild.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    function Pick(w, over) {
        body.innerHTML = `<p class="lp-qk-over">${over}</p><h2 lang="en" data-noword>${esc(w.en)} ${Say(w.en)}</h2>${w.ex ? `<p class="lp-en" lang="en" data-noword>${marked(w)}</p>` : ''}<div class="lp-ls-ans" data-noword></div>`;
        speak(w.en);
        const box = body.querySelector('.lp-ls-ans'), opts = meaningOptions(w, w.stage ? pool.filter(x => x.stage === w.stage) : pool);
        box.innerHTML = opts.map((o, k) => `<button type="button" data-k="${k}">${esc(o.hu)}</button>`).join('');
        box.addEventListener('click', (e) => {
            const b = e.target.closest('[data-k]');
            if (!b || box.dataset.done) return;
            box.dataset.done = 1;
            const got = opts[b.dataset.k], good = got === w;
            box.children[opts.indexOf(w)].classList.add('good');
            if (!good) b.classList.add('wrong');
            Answered(good, good ? praise() : 'Nem ez.', `${aboutWord(w)}${good ? '' : `<div>Amit választottál: ${En(esc(got.en))} = ${esc(got.hu)}</div>`}`);
        });
    }
    function Recall(w, over) {
        w.gap ??= Blank(w);
        const answer = w.gap?.hit || w.en;
        body.innerHTML = `<p class="lp-qk-over">${over}</p><h2 class="lp-qk-q">${esc(w.exHu || w.hu)}</h2>
            ${w.gap ? `<p class="lp-en wp-gap" lang="en" data-noword>${esc(w.gap.text)}</p>` : ''}${w.exHu ? `<p>${esc(w.hu)}</p>` : ''}
            <input class="form-control lp-qk-in" lang="en" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="A hiányzó szó angolul" placeholder="${esc(answer[0].toLowerCase())}…">`;
        const input = body.querySelector('input');
        input.addEventListener('input', () => Foot('', '', !!input.value.trim(), 'Ellenőrzés'));
        input.focus({ preventScroll: true });
        Foot('', `Így kezdődik: ${answer[0].toLowerCase()}`, false, 'Ellenőrzés');
        onNext = () => {
            input.disabled = true;
            onNext = Next;
            const result = checkWord(w, input.value);
            speak(w.gap ? w.ex : w.en);
            Answered(result !== 'bad', { good: praise(), base: `Jó szó! Ebben a mondatban így áll: ${answer}`, bad: 'Még nem, de mindjárt újra jön.' }[result],
                `${aboutWord(w)}${result === 'bad' ? `<div>Amit írtál: ${En(esc(input.value))}</div>` : ''}`);
        };
    }
    const SHOW = {
        due: ({ w, again }) => (SrsOf(w)?.b || 0) < 2 ? Pick(w, again ? 'Még egyszer' : 'Régi szavad: mit jelent?') : Recall(w, again ? 'Még egyszer' : 'Régi szavad: melyik szó hiányzik?'),
        pick: ({ w, again }) => Pick(w, again ? 'Még egyszer: mit jelent?' : 'Mit jelent?'),
        recall: ({ w, again }) => Recall(w, again ? 'Még egyszer' : 'Írd be angolul'),
        card({ w }) {
            body.innerHTML = cardHtml(w);
            speak(w.en);
            Foot('', '', true);
        },
        // az öt szó egyetlen szövegben: sorban a helyükre kerülnek
        text({ lesson }) {
            const { title, text, hu } = lessonText(lesson), parts = text.split(/\[([^\]]+)\]/), hits = parts.filter((_, i) => i % 2);
            const bank = shuffle(hits.map(h => h.toLowerCase()));
            let at = 0;
            const Draw = () => {
                box.innerHTML = `<p class="wp-text lp-en" lang="en">${parts.map((p, i) => i % 2 === 0 ? esc(p) : (i - 1) / 2 < at ? `<mark>${esc(p)}</mark>` : `<span class="${(i - 1) / 2 === at ? 'now' : ''}"></span>`).join('')}</p>
                    <div class="lp-ls-words">${bank.map(b => `<button type="button" lang="en" data-word="${esc(b)}" ${hits.slice(0, at).some(h => h.toLowerCase() === b) ? 'disabled' : ''}>${esc(b)}</button>`).join('')}</div>`;
            };
            body.innerHTML = `<p class="lp-qk-over">${esc(title)}</p><h2 class="lp-qk-q">Tedd a szavakat a szövegbe!</h2><div data-noword></div>`;
            const box = body.querySelector('[data-noword]');
            Draw();
            Foot('', 'Melyik szó jön a piros helyre?', false);
            box.addEventListener('click', (e) => {
                const word = e.target.closest('[data-word]')?.dataset.word;
                if (!word || at >= hits.length) return;
                if (word !== hits[at].toLowerCase()) return Foot('bad', `A(z) „${word}” máshová való. Olvasd végig a mondatot!`, false);
                at++;
                Draw();
                Foot('', at < hits.length ? 'Jó! És a következő?' : '', false);
                if (at < hits.length) return;
                Answered(true, 'Kész a szöveg!', `${esc(hu)} ${Say(plain(text))}`);
            });
        },
    };
    const Left = () => Math.max(1, Math.round(run.queue.slice(run.i).reduce((sum, q) => sum + SECONDS[q.t], 0) / 60));
    function Show() {
        Keep(run.i);
        const q = run.queue[run.i], pct = Math.round(run.i / run.queue.length * 100);
        $('.lp-qk-bar').setAttribute('aria-valuenow', pct);
        $('.lp-qk-bar i').style.width = pct + '%';
        $('.lp-qk-left').textContent = `kb. ${Left()} perc`;
        el.scrollTop = 0;
        onNext = Next;
        Foot('', '', false);
        SHOW[q.t](q);
    }
    function Next() { run.i++; if (run.i < run.queue.length) Show(); else Finish(); }

    // ---------- 3. a vége ----------
    async function Finish() {
        dropPlace(PLACE);
        const fresh = run.words.filter(w => !run.known.has(w));
        countToday(fresh.length);
        Foot('ok', 'Kész vagy mára!', true, 'Befejezem');
        onNext = Exit;
        const pts = Math.max(3, Math.min(12, run.words.length + run.due.length));
        await logActivity('vocab', pts);
        const { left, known } = await pathProgress(state.from), { next: goal, reached } = milestone(known), more = Math.min(pathState().pace, left);
        const status = await goalState(store.currentUser());
        if (!el.isConnected) return;
        const firstTry = run.words.filter(w => !run.missed.includes(w.en)).length;
        $('.lp-qk-bar i').style.width = '100%';
        $('.lp-qk-left').textContent = '';
        el.scrollTop = 0;
        const When = (w) => { const days = Math.round((new Date(SrsOf(w)?.d || Date.now()).setHours(0, 0, 0, 0) - new Date().setHours(0, 0, 0, 0)) / 864e5); return days <= 1 ? 'holnap' : `${days} nap múlva`; };
        const jubilee = reached > known - run.words.length;       // most lépte át a kerek számot
        body.innerHTML = `<p class="lp-qk-over">+${pts} pont</p><div class="lp-qk-emoji wp-cheer" aria-hidden="true">${jubilee ? '🏆' : '🎉'}</div>
            <h2>${jubilee ? `Megvan ${/^5|^1(000|500)$/.test(reached) ? 'az' : 'a'} ${reached}. szavad!` : fresh.length ? `Ma ${fresh.length} szóval többet tudsz angolul 😃` : 'Ezeket tényleg tudtad! 😃'}</h2>
            <p><b>${run.words.length} szóból ${firstTry}</b> elsőre helyes.</p>
            <div class="wp-goal"><b>${known} szó megvan</b>${goal > known ? `<span class="vt-bar" aria-hidden="true"><i style="width:${(known - reached) / (goal - reached) * 100}%"></i></span><small>Még ${goal - known}, és ${goal} szónál tartasz.</small>` : ''}</div>
            <p>${wordsLine(status)}.</p>
            ${examOfferHtml(status)}
            <p>Nem kell külön ismételned, mi szólunk, amikor visszakérdezzük őket.</p>
            <ul class="wp-mates">${run.words.map(w => `<li>${En(esc(w.en))}<span>${esc(w.hu)}<small>újra: ${When(w)}</small></span></li>`).join('')}</ul>
            ${left ? `<button type="button" class="btn btn-link" id="wp_more">Van még időm, kérek még ${more} szót (kb. ${minutesFor(more)} perc)</button>` : ''}`;
        body.querySelector('#wp_more')?.addEventListener('click', Restart);
    }

    next.addEventListener('click', () => onNext?.());
    $('.lp-ls-x').addEventListener('click', Exit);
    body.addEventListener('click', (e) => { const b = e.target.closest('[data-say]'); if (b) speak(b.dataset.say); });
    window.addEventListener('hashchange', Close);
    document.addEventListener('keydown', Keys);
    if (!run) return Sieve();
    if (run.i >= run.queue.length) return Finish();
    Show();
    if (run.i) askResume(body.firstElementChild, { where: `kb. ${Left()} perc van hátra a mai szavakból`, again: Restart });
}
