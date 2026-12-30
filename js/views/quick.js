// 5 perces kor (#/quick, #/quick/5, #/quick/10): annak, akinek most csak par perce van; a #/quick/3 a mai szavak (dailywords.js). Par uj szo, egy falat nyelvtan, es minden valasz utan
// ott a magyarazat is. A kort a js/quickround.js allitja ossze; a teljes kepernyos keret stilusa a leckeke (.lp-ls).
import * as store from '../store.js';
import { esc, speak, toast, levelBadge } from '../ui.js';
import { setAiContext } from '../ai.js';
import { goBack } from '../back.js';
import { featureOn } from '../features.js';
import { logActivity, streakInfo, STREAK_MIN } from '../activity.js';
import { levelProgress, progressBar } from '../placement.js';
import { nextReview } from '../srs.js';
import { SIZES, buildRound, previewRound, nextTopic, backToTop, partDone, minutesLeft, packRound, unpackRound } from '../quickround.js';
import { askResume, dropPlace, keepPlace, forgetScreen, savedPlace } from '../resume.js';
import { OrderWords, EndMark, MarkForm, CheckOne } from './learn.js';
import { cribHtml, Mark } from './lessonplay.js';
import { addQuickAnswers } from '../courseprogress.js';
import { SrsMark } from './vocab.js';
import { bindGoalAsk, goalAskHtml } from './goalask.js';
import { bindGoalBox, goalBoxHtml } from './wordgoal.js';
import { playToday } from './dailywords.js';
import { En, Say, aboutWord, cardHtml, marked } from './wordcard.js';
import { PACES, countToday, dueForToday, finishDate, minutesFor, pathProgress, pathState, setPace, setStart } from '../wordpath.js';
import { shuffle } from '../util.js';

const VOICE = 'lp_quick_voice';
const KEEP_DAYS = 7;        // egy felbehagyott kor ennyi napig folytathato
const MAX_RETRY = 3;        // ennyi elrontott szo jon elo megegyszer a kor vegen

function Allowed() {
    const user = store.currentUser(), { app, mine } = store.settingsNow();
    return { words: featureOn('vocab', user, app, mine), grammar: featureOn('course', user, app, mine) };
}

export async function viewQuick(main, minutes) {
    const can = Allowed();
    if (!can.words && !can.grammar) { main.innerHTML = '<div class="lp-page"><div class="lp-box">Ehhez a szavak vagy a nyelvtan részre van szükség, de most egyik sincs bekapcsolva neked.</div></div>'; return; }
    if (minutes === '3' && can.words) return playToday(main);
    return SIZES[minutes] ? Play(main, Number(minutes), can) : StartPage(main, can);
}

// ---------- kezdolap: a mai szavak, 5 vagy 10 perc, tempo ----------
const num = (n) => n.toLocaleString('hu-HU');

async function StartPage(main, can) {
    setAiContext('Napi szavak és 5 perces kör: pár új szó mondatokban, és egy falat nyelvtan');
    const path = location.hash;
    const [{ topic, part }, words, status] = await Promise.all([previewRound(), can.words && wordsHtml(), can.words && goalBoxHtml()]);
    if (location.hash !== path) return;     // kozben ellepett
    main.innerHTML = `<div class="lp-page lp-qk">
        <h1>Mennyi időd van?</h1>
        <p class="lp-lead">Kevés is elég, ha rendszeres. Minden szót mondatban tanulsz, és megmondjuk azt is, miért úgy van.</p>
        ${goalAskHtml()}
        ${words ? words.today : ''}
        <div class="lp-qk-pick"><a class="btn btn-lp" href="#/quick/5"><b>5 perc</b><small>${Contents(5, can)}</small></a>
            <a class="btn btn-ink" href="#/quick/10"><b>10 perc</b><small>${Contents(10, can)}</small></a></div>
        ${can.grammar ? `<p>A nyelvtani rész most: <b>${esc(part.step.title)}</b> ${levelBadge(part.step.level)}, ${PartNo(part)}</p>` : ''}
        ${can.words && topic.id !== 'top' ? `<p>Az 5 és 10 perces kör szavai most ebből a témából jönnek: <b>${topic.emoji} ${esc(topic.name)}</b>. <button type="button" class="btn btn-sm btn-outline-secondary" id="lp_qk_top">Inkább a mai szavaimat kérem</button></p>` : ''}
        ${status ? status.html : ''}
        ${words ? words.settings : ''}</div>`;
    if (status) bindGoalBox(main, status.state);
    bindGoalAsk(main);
    main.querySelector('#lp_qk_top')?.addEventListener('click', () => { backToTop(); StartPage(main, can); });
    main.querySelector('#lp_qk_topic')?.addEventListener('click', () => { nextTopic(); StartPage(main, can); });
    const Again = async (selector) => { await StartPage(main, can); main.querySelector(selector)?.focus({ preventScroll: true }); };
    main.querySelectorAll('[data-pace]').forEach(b => b.addEventListener('click', () => { setPace(Number(b.dataset.pace)); Again(`[data-pace="${b.dataset.pace}"]`); }));
    main.querySelectorAll('[data-from]').forEach(b => b.addEventListener('click', () => { setStart(b.dataset.from); Again(`[data-from="${b.dataset.from}"]`); }));
}

// a mai szavak nagy gombja (today), alatta a tempo es a szakaszok (settings)
async function wordsHtml() {
    const { n, from, pace, got, todo, want } = pathState(), { own, stages, ahead, left } = await pathProgress(from);
    const next = ahead.slice(0, want), due = dueForToday(pace).length;
    const today = left ? `<section class="wp-today"><div><h2>${!todo ? 'A mai szavaid megvannak! 🎉' : got ? `Még ${todo} szó mára` : `A mai ${todo} szavad`}</h2>
            <p class="lp-en" lang="en">${next.map(w => `<span>${esc(w.en)}</span>`).join('')}</p>
            ${pace < n && !got ? `<small>Kimaradt pár nap, ezért most kevesebbet adunk, hogy könnyű legyen folytatni. Pár nap után újra emelünk ${n} felé.</small>` : ''}
            ${due ? `<small>Előtte ${due} régi szót is visszakérdezünk.</small>` : ''}</div>
            <a class="btn btn-light" href="#/quick/3">${todo ? 'Kezdem' : `Kérek még ${next.length} szót`}<small>kb. ${minutesFor(next.length)} perc</small></a></section>`
        : '<section class="wp-today"><div><h2>Minden szó megvan a középfokig! 🏆</h2></div><a class="btn btn-light" href="#/vocab/review">Ismétlés</a></section>';
    const settings = `<section class="lp-box wp-pace"><h2 id="wp_pace">Hány új szót tanulsz naponta?</h2>
            <div role="group" aria-labelledby="wp_pace">${PACES.map(p => `<button type="button" data-pace="${p}" aria-pressed="${p === n}"><b>${p}</b><small>kb. ${minutesFor(p)} perc</small></button>`).join('')}</div>
            ${left ? `<p>Napi ${n} szóval ekkorra érsz az összes szó végére: <b>${finishDate(left, n).toLocaleDateString('hu-HU', { year: 'numeric', month: 'long' })}</b>. Még ${num(left)} szó van hátra, de amit már tudsz, azt átugrod. Ha kihagysz pár napot, magunktól kevesebbet adunk.</p>` : ''}</section>
        <section class="lp-box wp-stages"><h2>Honnan induljunk?</h2>
            ${own ? `<p class="wp-own"><b>${esc(own.name)}: ${num(own.done)} / ${num(own.total)} szó</b>Ezek a célodhoz tartoznak, és felváltva jönnek a lenti szavakkal. <a href="#/start">Mást szeretnék</a></p>` : ''}
            ${stages.map(s => `<button type="button" data-from="${s.id}" aria-pressed="${s.id === from}"><span><b>${s.name}</b><small>${s.note}</small></span>
                <span class="wp-count">${num(s.done)} / ${num(s.total)}<span class="vt-bar" aria-hidden="true"><i style="width:${s.done / s.total * 100}%"></i></span></span></button>`).join('')}
            <p>Más érdekel? Az 5 és 10 perces kör <button type="button" class="btn btn-link p-0" id="lp_qk_topic">egy téma szavaival</button> is mehet.</p></section>`;
    return { today, settings };
}
// "4 részből az 1."
const PartNo = ({ no, of }) => `${of} részből ${[1, 5].includes(no + 1) ? 'az' : 'a'} ${no + 1}.`;
const Contents = (min, can) => [can.words && 'új szavak mondatban', can.grammar && `${SIZES[min].parts} falat nyelvtan`].filter(Boolean).join(', ');

// ---------- a kor kepernyoi ----------
async function Play(main, minutes, can) {
    const path = location.hash;
    main.innerHTML = '<div class="lp-page"><div class="text-muted p-4">Összeállítom a kört…</div></div>';
    const placeId = 'quick:' + minutes, saved = savedPlace(placeId, KEEP_DAYS);
    let round = saved && unpackRound(saved.round);
    const old = round ? saved : null;
    if (!round) try { round = await buildRound(minutes, can); } catch (e) { main.innerHTML = `<div class="lp-page"><div class="lp-tip">Most nem sikerült összeállítani a kört. ${esc(e.message)}</div></div>`; return; }
    if (location.hash !== path) return;     // kozben ellepett
    main.innerHTML = '<div class="lp-page"></div>';
    setAiContext(`${minutes} perces kör`, round.parts.map(p => p.step.title).join(', '));

    const screens = round.screens;
    const Words = (list) => list.map(k => round.words[k]);
    const score = old?.score || { ok: 0, all: 0 }, missed = new Set(old && Words(old.missed)), wordOk = new Map(old?.wordOk.map(([k, good]) => [round.words[k], good])), failed = old ? old.failed.map(k => round.parts[k]) : [];
    let part = old?.part || { ok: 0, all: 0, answers: [] };
    let i = old?.i || 0, retry = old?.retry || 0, voice = true;
    // hol tart: at a kovetkezo kepernyo sorszama
    const Keep = (at) => {
        const pack = packRound(round), No = (w) => pack.words.indexOf(w);
        keepPlace(placeId, { round: pack, i: at, score, missed: [...missed].map(No), wordOk: [...wordOk].map(([w, good]) => [No(w), good]), failed: failed.map(p => round.parts.indexOf(p)), part, retry });
    };
    try { voice = localStorage.getItem(VOICE) !== '0'; } catch (e) { /* */ }

    const el = document.createElement('section');
    el.className = 'lp-ls lp-qk-play wp-play';
    el.setAttribute('aria-label', `${minutes} perces kör`);
    el.innerHTML = `<div class="lp-ls-top"><button type="button" class="lp-ls-x" aria-label="Kilépés a körből"><i class="fa-solid fa-xmark"></i></button>
            <span class="lp-qk-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-label="Haladás a körben"><i></i></span><span class="lp-qk-left"></span>
            <button type="button" class="lp-ls-voice" aria-label="Hang"></button></div>
        <div class="lp-ls-body" aria-live="polite"></div>
        <div class="lp-ls-foot"><span class="msg"></span><button type="button" class="btn btn-lp lp-ls-next">Tovább</button></div>`;
    main.appendChild(el);
    document.body.classList.add('lp-ls-open');
    const $ = (s) => el.querySelector(s);
    const body = $('.lp-ls-body'), foot = $('.lp-ls-foot'), next = $('.lp-ls-next');

    const Close = () => { window.speechSynthesis?.cancel(); document.body.classList.remove('lp-ls-open'); window.removeEventListener('hashchange', Close); document.removeEventListener('keydown', Keys); el.remove(); };
    const Foot = (cls, text, on = true) => { foot.className = 'lp-ls-foot ' + cls; $('.msg').textContent = text; next.disabled = !on; };
    const Hear = (en) => { if (voice) speak(en); };
    const DrawVoice = () => { const b = $('.lp-ls-voice'); b.setAttribute('aria-pressed', voice); b.innerHTML = `<i class="fa-solid fa-volume-${voice ? 'high' : 'xmark'}"></i>`; b.title = voice ? 'Hang ki' : 'Hang be'; };

    // a valasz utan mindig latszik, miert
    function Answered(good, why) {
        body.querySelectorAll('[data-noword]').forEach(x => x.removeAttribute('data-noword'));
        body.insertAdjacentHTML('beforeend', `<div class="lp-qk-why">${why}</div>`);
        Foot(good ? 'ok' : 'bad', good ? 'Jó!' : 'Nem egészen.');
        if (!screens[i].partEnd) Keep(i + 1);        // a falat vege a Tovabb gombnal konyvelodik el, addig az utolso kerdes jon ujra
        next.focus({ preventScroll: true });
        body.lastElementChild.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    const Count = (s, good) => {
        if (s.retry) return;
        score.all++; if (good) score.ok++;
        if (s.part) { part.all++; if (good) part.ok++; }
    };
    // valasztos kerdes: opts = [{ html, good, … }]
    function Choices(opts, onPick, cls = '') {
        const d = document.createElement('div');
        d.className = 'lp-ls-ans ' + cls;
        d.dataset.noword = '';
        d.innerHTML = opts.map((o, k) => `<button type="button" data-k="${k}">${o.html}</button>`).join('');
        body.append(d);
        d.addEventListener('click', (e) => {
            const b = e.target.closest('[data-k]');
            if (!b || d.dataset.done) return;
            d.dataset.done = 1;
            const o = opts[b.dataset.k];
            [...d.children].forEach((x, k) => { if (opts[k].good) x.classList.add('good'); });
            if (!o.good) b.classList.add('wrong');
            onPick(o);
        });
    }
    // szavak sorba rakasa; onDone(az osszerakott szavak)
    function Tiles(words, onDone, end = '') {
        const d = document.createElement('div');
        let got = [];
        d.dataset.noword = '';
        body.append(d);
        const Draw = () => {
            d.innerHTML = `<div class="lp-ls-slot lp-ls-words">${got.map((k, n) => `<button type="button" data-out="${n}">${esc(words[k])}</button>`).join('')}${end ? `<b class="lp-qk-end">${end}</b>` : ''}</div>
                <div class="lp-ls-words">${words.map((w, k) => `<button type="button" data-in="${k}" ${got.includes(k) ? 'disabled' : ''}>${esc(w)}</button>`).join('')}</div>`;
        };
        const Ready = () => Foot('', '', got.length > 0);
        Draw();
        d.addEventListener('click', (e) => {
            const b = e.target.closest('button');
            if (!b || d.dataset.done) return;
            if (b.dataset.in != null) got.push(Number(b.dataset.in)); else got.splice(Number(b.dataset.out), 1);
            Draw(); Ready();
        });
        check = () => { d.dataset.done = 1; onDone(got.map(k => words[k])); };
        next.textContent = 'Ellenőrzés';
    }
    let check = null;       // ami a Tovabb gombra eloszor ellenorzest var (sorba rakas, beiras)

    const SHOW = {
        card({ w }) {
            body.innerHTML = cardHtml(w);
            Hear(w.en);
        },
        word(s) {
            const { w, mode } = s, toHu = mode === 'hu';
            body.innerHTML = `<p class="lp-qk-over">${s.retry ? 'Még egyszer: ' : ''}${{ hu: 'Mit jelent?', en: 'Hogy mondják angolul?', gap: 'Melyik szó hiányzik?' }[mode]}</p>
                <h2 class="${mode === 'gap' ? 'lp-qk-q' : ''}" ${mode === 'en' ? '' : 'lang="en"'} data-noword>${esc(toHu ? w.en : mode === 'en' ? w.hu : s.gap)} ${toHu ? Say(w.en) : ''}</h2>
                ${toHu && w.ex ? `<p data-noword>${En(marked(w), 'span')}</p>` : mode === 'gap' ? `<p>${esc(w.exHu || w.hu)}</p>` : ''}`;
            if (toHu) Hear(w.en);
            Choices(s.opts.map(x => ({ html: esc(toHu ? x.hu : x.en), good: x === w, x })), ({ good, x }) => {
                Count(s, good);
                if (!good) { missed.add(w); if (!s.retry && retry < MAX_RETRY) { retry++; screens.push({ ...s, retry: true, last: false }); } }
                wordOk.set(w, (wordOk.get(w) ?? true) && good);
                if (s.last) SaveWord(w, wordOk.get(w));
                if (!toHu) Hear(w.en);
                Answered(good, `${aboutWord(w)}${good ? '' : `<div>Amit választottál: ${En(esc(x.en))} = ${esc(x.hu)}</div>`}`);
            });
        },
        rule({ says, part: p }) {
            body.innerHTML = `<p class="lp-qk-over">${esc(p.step.title)}</p>${says.map(s => `<div class="lp-qk-rule"><h2>${esc(s.h)}</h2>${s.p ? `<p>${esc(s.p)}</p>` : ''}</div>`).join('')}
                <details class="lp-qk-crib" open><summary>Példák, egy pillantásra</summary>${cribHtml(p.step.id)}</details>`;
        },
        ask(s) {
            const a = s.ask, right = a.t === 'order' ? a.words.join(' ') : a.opts[0];
            const Done = (good) => { Count(s, good); Answered(good, `${a.t === 'order' && !good ? `<b class="lp-en" lang="en">${esc(right)}</b><br>` : ''}${esc(good ? a.ok : a.no)}`); };
            body.innerHTML = `<h2 class="lp-qk-q">${esc(a.h)}</h2>${a.b ? `<p class="lp-qk-board" lang="en" data-noword>${[a.b].flat().map(Mark).join('<br>')}</p>` : ''}`;
            if (a.t === 'order') return Tiles(shuffle([...a.words, ...a.extra]), (got) => Done(got.join(' ') === right));
            Choices(shuffle(a.opts).map(o => ({ html: esc(o), good: o === right })), o => Done(o.good));
        },
        task(s) {
            const { ex } = s, right = String(Array.isArray(ex.a) ? ex.a[0] : ex.a);
            const Done = (value) => {
                const good = CheckOne(ex, value);
                Count(s, good);
                part.answers.push({ kind: s.kind, good });
                if (!good) store.mistakeAdd({ category: 'nyelvtan: ' + s.part.step.en, wrong: `${ex.q} → ${value}`, correct: right, note: '' }).catch(() => {});
                if (good && ex.type !== 'fill') Hear(right);
                Answered(good, `${good ? '' : `Helyesen: <b class="lp-en" lang="en">${esc(right)}</b><br>`}${esc(ex.explain || ex.hint || s.rule.p || s.rule.h)}`);
            };
            body.innerHTML = `<h2 class="lp-qk-q" data-noword>${MarkForm(ex.q)}</h2>`;
            if (ex.type === 'choice') return Choices(ex.options.map(o => ({ html: esc(o), good: o === ex.a, o })), ({ o }) => Done(o), 'long');
            if (ex.type === 'order') return Tiles(OrderWords(ex), (got) => Done(got.join(' ')), EndMark(ex));
            body.insertAdjacentHTML('beforeend', '<input class="form-control lp-qk-in" lang="en" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="A válaszod" placeholder="Írd be angolul">');
            const input = body.querySelector('input');
            input.addEventListener('input', () => Foot('', '', !!input.value.trim()));
            input.focus({ preventScroll: true });
            next.textContent = 'Ellenőrzés';
            check = () => { input.disabled = true; Done(input.value); };
        },
    };

    async function SaveWord(w, good) {
        if (!w.g) return SrsMark(w, good);
        try { await store.glossaryUpdate(w.g.id, { ...nextReview(w.g.box || 0, good), correct: (w.g.correct || 0) + (good ? 1 : 0), wrong: (w.g.wrong || 0) + (good ? 0 : 1), remind: good ? false : w.g.remind }); }
        catch (e) { toast(e.message, 4000); }
    }
    let saving = Promise.resolve();
    // egy nyelvtani falat vege: a valaszok a tanfolyam haladasaba is beszamitanak
    function SavePart(p) {
        const passed = part.ok * 2 >= part.all, answers = part.answers;
        part = { ok: 0, all: 0, answers: [] };
        partDone(p, passed);
        if (!passed) failed.push(p);
        saving = saving.then(() => addQuickAnswers(p.step, answers)).catch(e => console.warn(e));
    }

    function Show() {
        Keep(i);
        const s = screens[i], pct = Math.round(i / screens.length * 100);
        $('.lp-qk-bar').setAttribute('aria-valuenow', pct);
        $('.lp-qk-bar i').style.width = pct + '%';
        $('.lp-qk-left').textContent = `kb. ${minutesLeft(screens.slice(i))} perc`;
        check = null;
        next.textContent = 'Tovább';
        el.scrollTop = 0;
        Foot('', '', s.type === 'card' || s.type === 'rule');
        SHOW[s.type](s);
    }
    function Next() {
        if (next.disabled) return;
        if (check) { const run = check; check = null; next.textContent = 'Tovább'; run(); return; }
        if (i >= screens.length) return Exit();
        if (screens[i].partEnd) SavePart(screens[i].part);
        i++;
        if (i < screens.length) Show(); else Finish();
    }
    const Exit = () => { Close(); goBack(/^\/quick\/./, '#/quick'); };
    function Keys(e) { if (e.key === 'Enter' && e.target.tagName !== 'BUTTON' && e.target.tagName !== 'SUMMARY') { e.preventDefault(); Next(); } }

    // ---------- a kor vege ----------
    async function Finish() {
        next.disabled = true;
        dropPlace(placeId);
        forgetScreen(path);
        if (round.fresh[0]?.stage) countToday(round.fresh.length);       // a mai adagba is beszamit
        await saving;
        await logActivity('quick', SIZES[minutes].points);
        const user = store.currentUser();
        const [days, course] = await Promise.all([store.dayList().catch(() => []), store.courseList().catch(() => ({}))]);
        if (!el.isConnected) return;
        const streak = streakInfo(days), level = levelProgress(user, course);
        $('.lp-ls-top').hidden = true;
        el.scrollTop = 0;
        body.innerHTML = `<p class="lp-qk-over">${minutes} perc angol megvolt</p><h2>${score.ok} / ${score.all} elsőre jó</h2>
            <p>+${SIZES[minutes].points} pont${streak.today >= STREAK_MIN ? `, ${streak.current > 1 ? `már ${streak.current} napja tanulsz egyfolytában` : 'és a mai nap beszámít a sorozatodba'}` : ''}.</p>
            <div class="lp-qk-end-grid">
            ${[...new Set(round.parts.map(p => p.step))].map(step => `<section><h3>${esc(step.title)}</h3><p>${failed.some(p => p.step === step) ? 'Ez még nem ment biztosan, ezért a következő körben újra átnézzük.' : `Kész: ${PartNo(round.parts.filter(p => p.step === step).pop())}`} <a href="#/course/${step.id}">Gyakorlás és teszt</a></p></section>`).join('')}
            ${round.fresh.length ? `<section><h3>Új szavaid</h3><ul>${round.fresh.map(w => `<li><b class="lp-en" lang="en">${esc(w.en)}</b> ${esc(w.hu)}${missed.has(w) ? ' <small>(holnap újra jön)</small>' : ''}</li>`).join('')}</ul></section>` : ''}
            ${can.grammar ? `<section><h3>${esc(user.level)} szintű nyelvtan</h3>${progressBar(level.pct)}<p>${level.pct >= 100 ? 'Minden lecke megvan ezen a szinten!' : level.pct < 10 ? `${level.pct}% megvan. Minden körrel közelebb kerülsz a végéhez.` : `${level.pct}% megvan, már csak ${100 - level.pct}% van hátra.`}</p></section>` : ''}</div>
            <button type="button" class="btn btn-link" id="lp_qk_more">Még egy ${minutes} perces kör</button>`;
        body.querySelector('#lp_qk_more').addEventListener('click', () => { Close(); Play(main, minutes, can); });
        Foot('ok', 'Kész vagy!');
        next.textContent = 'Befejezem';
    }

    next.addEventListener('click', Next);
    $('.lp-ls-x').addEventListener('click', Exit);
    $('.lp-ls-voice').addEventListener('click', () => { voice = !voice; try { localStorage.setItem(VOICE, voice ? '1' : '0'); } catch (e) { /* */ } DrawVoice(); if (!voice) window.speechSynthesis?.cancel(); });
    body.addEventListener('click', (e) => { const b = e.target.closest('[data-say]'); if (b) speak(b.dataset.say); });
    window.addEventListener('hashchange', Close);
    document.addEventListener('keydown', Keys);
    DrawVoice();
    if (i >= screens.length) { Finish(); return; }
    Show();
    if (i && old) askResume(body.firstElementChild, { where: `kb. ${minutesLeft(screens.slice(i))} perc van hátra a körből`, again: () => { dropPlace(placeId); Close(); Play(main, minutes, can); } });
}
