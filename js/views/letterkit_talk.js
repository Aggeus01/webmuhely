// A rajzolt tanár a levél mellett. Egy gombra az elejétől a végéig elmondja, miből lesz a levél: közben a feladat szövegében és a levélen is
// az van kiemelve, amiről beszél. Megállítható, egy rész újra kérhető, és lépésenként is olvasható. Magától nem indul el, és ott folytatja, ahol a diák legutóbb abbahagyta.
// Amihez még nincs AI-hang, azt olvasási tempóban, felirattal mutatja (createSpeaker silent).
import { esc } from '../ui.js';
import { createTeacher } from '../teacher.js';
import { createSpeaker, hasVoice } from '../talk.js';
import { askButton, askTeacher, plainTalk } from '../askteacher.js';
import { Parse, spoken } from '../talkparse.js';
import { talkLines } from '../data/letterkit/talk.js';
import { rowsOf, typeAs } from '../data/letterkit/letters.js';
import { paperHtml, swapHtml } from './letterkit_paper.js';
import { keepTalkPlace, talkPlace } from '../letterkitprogress.js';
import { askResume } from '../resume.js';
import { mountPace } from '../teachpace.js';
import { teachesInEnglish } from '../teachlang.js';
import { letterEnglish, loadLetterEnglish } from '../data/letterkit/english/index.js';
import { sourceHtml, spineHtml } from './letterkit_source.js';

const W = 260, H = 226, REST = 172, ROOM = `<rect width="${W}" height="${H}" fill="#fff"/><rect y="${H - 26}" width="${W}" height="26" fill="#8d1029"/>`;
const Said = (seg) => `<span data-said="${esc(spoken(seg))}">${esc(seg.text).replace(/\{([^}]*)\}/g, '<b lang="en">$1</b>')}</span>`;
// ugyanaz a mondat angolul; bármelyik szavára koppintva jön a szókártya (js/wordpop.js)
const SaidEnglish = (seg) => { const en = letterEnglish(spoken(seg)); return en ? `<span lang="en" data-said="${esc(spoken(seg))}" data-en="${esc(en)}">${esc(en)}</span>` : ''; };
const Subtitles = () => localStorage.getItem('lp_teacher_subs') !== '0';
const pairsHtml = (pairs, heads = ['Hivatalos', 'Baráti'], now = null) => `<section class="lk-paper"><table class="lk-pairs lk-cols${heads.length}"><thead><tr>${heads.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody lang="en">${pairs.map((p, k) => `<tr class="${k === now ? 'now' : ''}">${p.map(x => `<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></section>`;

// steps: js/data/letterkit/talk.js; voice: a hang mappája; end: az utolsó gomb felirata
export function mountLetterTalk({ box, paper, type, steps, voice, end, done }) {
    box.innerHTML = '<div class="lk-stage"></div><div class="lk-btns lk-all"></div><div class="lk-pace"></div><div class="lk-lang"></div><div class="lk-say"></div><div class="lk-next"></div><div class="lk-btns lk-step"></div><p class="lk-count lk-voice"></p>';
    const $ = (s) => box.querySelector(s), teacher = createTeacher($('.lk-stage'), { stage: { W, H, back: ROOM, scale: 1, ground: H - 12, rest: REST } });
    let k = 0, run = 0, mode = '', part = -1;     // mode: 'all' végigmegy, 'one' csak ezt a részt mondja, '' áll; part: a most mondott bekezdés

    // amit a tanár éppen mond, az ki van emelve, és vele együtt az is, amiről beszél
    const Caption = (text, hu = '') => {
        const said = hu || text.replace(/\s+/g, ' ').trim();
        let now = null;
        box.querySelectorAll('[data-said]').forEach(el => { const on = !!said && el.dataset.said === said; el.classList.toggle('now', on); if (on) now = el; });
        if (!now) return;
        const p = Number(now.closest('[data-part]').dataset.part);
        if (p !== part) { part = p; Side(); }
        box.querySelectorAll('[data-part]').forEach(el => el.classList.toggle('cur', Number(el.dataset.part) === p));     // telefonon menet közben csak ez a bekezdés látszik
        const r = now.getBoundingClientRect();
        if (r.bottom > innerHeight - 70 || r.top < 60) now.scrollIntoView({ block: 'center' });
    };
    const speaker = createSpeaker(teacher, talkLines(steps), { stepId: voice, caption: Caption, silent: true, english: { on: teachesInEnglish, of: letterEnglish, ready: () => English(), shared: 'en-level-shared' } });
    const English = () => (teachesInEnglish() ? loadLetterEnglish(voice).catch(() => {}) : null);

    // egy bekezdés: angolul az angol mondatok, alattuk kisebb betűvel a magyar, ha kéri; amíg nem töltődött le az angol, magyarul
    const Part = (text, i) => {
        const segs = Parse([text]), en = teachesInEnglish() ? segs.map(SaidEnglish).filter(Boolean).join(' ') : '';
        return `<p data-part="${i}">${en ? en + (Subtitles() ? `<small>${esc(segs.map(spoken).join(' '))}</small>` : '') : segs.map(Said).join(' ')}</p>`;
    };
    const Words = () => { $('.lk-say div').innerHTML = steps[k].say.map(Part).join(''); };
    const Language = () => {
        $('.lk-lang').innerHTML = teachesInEnglish() ? `<label><input type="checkbox" class="form-check-input" ${Subtitles() ? 'checked' : ''}> Magyar felirat az angol magyarázathoz</label>${speaker.hasEnglish(k) ? '' : '<span>Az angol hang még készül, addig a tanár magyarul mondja.</span>'}` : '';
    };
    $('.lk-lang').addEventListener('change', (e) => { localStorage.setItem('lp_teacher_subs', e.target.checked ? '1' : '0'); Redraw(); });
    // ugyanaz a szöveg a másik nyelven; ami épp ki volt emelve, az marad
    const Redraw = () => { const now = $('.lk-say .now')?.dataset.said; Words(); if (now) Caption(now); };

    mountPace($('.lk-pace'), $('.lk-next'));

    const Button = (act, icon, text, look = 'outline-secondary', off = false) => `<button type="button" class="btn btn-${look}" data-a="${act}" ${off ? 'disabled' : ''}>${icon ? `<i class="fa-solid fa-${icon} me-2" aria-hidden="true"></i>` : ''}${esc(text)}</button>`;
    const Buttons = () => {
        box.classList.toggle('lk-running', !!mode);
        const last = k === steps.length - 1;
        $('.lk-all').innerHTML = (mode ? Button('stop', 'stop', 'Állj', 'lp') : (k && !last ? Button('on', 'forward', 'Innen folytatom', 'lp') : '') + Button('start', 'play', 'Az elejétől nézzük végig', k ? undefined : 'lp')) + (k || mode ? Button('again', 'rotate-left', 'Ezt a részt újra') : '') + askButton('data-a="ask"');
        $('.lk-step').innerHTML = Button('prev', '', 'Vissza', undefined, !k) + (last ? Button('end', '', end, 'lp') : Button('next', '', 'Tovább'));
    };

    // a tanár mellett: a feladat szövege, alatta a levél vagy a megfejtés öt lépése
    const Side = () => {
        const step = steps[k], at = step.at?.[part] ?? null, on = step.at ? (at === null ? [] : [at]) : step.from || [];
        const OnPhone = (html) => { box.querySelector('.lk-row')?.remove(); $('.lk-say h2').insertAdjacentHTML('afterend', `<div class="lk-row">${html}</div>`); };     // telefonon a levél lejjebb van, ezért a lényeg ide is kell
        paper.classList.toggle('lk-doubled', !!(step.pairs || step.spine || step.facts));
        if (step.pairs) { paper.innerHTML = pairsHtml(step.pairs, step.heads, at); OnPhone(paper.innerHTML); return; }
        // a fontos szavak ott látszanak, ahol már megkerestük őket
        const found = step.hunt && mode ? step.at.slice(0, part + 1) : step.before && !step.hunt ? (on.length ? on : []) : true;
        const source = step.task ? sourceHtml(step.task, { on, marked: found, done: step.done }) : '';
        if (step.spine || step.facts) {
            const upTo = mode && part >= 0 ? part : 4;
            paper.innerHTML = source + spineHtml(step.facts ? { answers: step.facts.slice(0, upTo + 1), now: mode ? upTo : null } : { now: step.spine[part] ?? null, notes: true });
            OnPhone(paper.innerHTML);
            return;
        }
        // ha a mondat részenként épül, menet közben csak az látszik belőle, ami már elhangzott
        const built = mode && step.build ? step.build.slice(0, part + 1).filter(Boolean).join(' ') : null;
        const all = step.lines || type.lines, lines = built && step.row ? all.map((l, i) => (i === step.row - 1 ? [l[0], built, ...l.slice(2)] : l)) : all, shown = typeAs(type, step.who, step.title), row = step.row ?? (step.lines ? 1 : step.who ? 0 : -1);
        // amíg végigmegy, a levél a szeme láttára épül; ha megáll, az egész látszik
        const upTo = mode !== 'all' && built === null ? Infinity : step.before ? 0 : step.row !== undefined ? step.row + (built === '' ? 0 : 1) : Infinity;
        paper.innerHTML = source + (step.own ? '<p class="lk-own">Ez a mondat nincs a feladatban, ezt mi tesszük hozzá.</p>' : '') + paperHtml(shown, lines, { now: step.row ?? (step.who ? 0 : -1), shown: upTo });
        paper.querySelector('.lk-paper').classList.toggle('lk-swapped', part <= 0 && (!!step.lines || !!step.who));
        OnPhone((step.task ? sourceHtml(step.task, { on, marked: found, only: !step.before }) : '') + (step.own ? '<p class="lk-own">Ez a mondat nincs a feladatban, ezt mi tesszük hozzá.</p>' : '')
            + (row >= 0 && built !== '' ? `<p class="lk-model" lang="en">${swapHtml(rowsOf(shown, lines)[row][1])}</p>` : ''));
    };

    // gépen a feladat a lap tetején marad: ha a sor alá- vagy kicsúszna, odagörget
    const Reach = () => {
        const row = paper.querySelector('.lk-now')?.getBoundingClientRect(), task = paper.querySelector('.lk-source')?.getBoundingClientRect();
        if (!row?.height || !task || innerWidth < 900) return;
        if (row.top < task.bottom + 8) scrollBy(0, row.top - task.bottom - 8); else if (row.bottom > innerHeight - 24) scrollBy(0, row.bottom - innerHeight + 24);
    };

    const Go = async (to, how) => {
        const my = ++run, step = steps[to];
        k = to; mode = how; part = -1;
        keepTalkPlace(voice, k);
        $('.lk-say').innerHTML = `<p class="lk-count">${k + 1} / ${steps.length}</p><h2>${esc(step.h)}</h2><div class="${step.hunt ? 'lk-hunt' : ''}">${step.say.map(Part).join('')}</div>
            ${step.links ? `<p class="lk-chips">${step.links.map(([name, href]) => `<a href="${href}">${esc(name)}</a>`).join('')}</p>` : ''}`;
        Side(); Buttons(); Language();
        teacher.aim(step.row === undefined ? null : { x: REST - 95, y: 90 + 90 * step.row / (type.lines.length + 1), mode: 'point' });
        const top = $('.lk-say').getBoundingClientRect().top;
        if (my > 1 && (top < 60 || top > innerHeight * 0.7)) $('.lk-stage').scrollIntoView({ block: 'start' });     // telefonon a lépés eleje legyen látható
        Reach();
        await speaker.play(k, k, !!mode);
        if (my !== run || !mode || !document.contains(box)) return;
        if (mode === 'all' && k < steps.length - 1) { Go(k + 1, 'all'); return; }
        mode = ''; part = -1; Side(); Buttons();
        if (k === steps.length - 1) $('[data-a="end"]').focus({ preventScroll: true });     // itt a diák jön, a tanár megvárja
    };
    const Halt = () => { run++; mode = ''; part = -1; speaker.stop(); };
    box.onclick = (e) => {
        const act = e.target.closest('[data-a]')?.dataset.a, said = e.target.closest('[data-part]');
        // egy bekezdésre koppintva megmutatja, melyik mondatról szól
        if (!act && said && !mode) { part = Number(said.dataset.part); Side(); return; }
        if (!act) return;
        if (act === 'ask') { askTeacher({ topic: `${voice}:${k}`, title: steps[k].h, page: plainTalk(steps[k].say.join(' ')), speakers: [speaker], talking: !!mode }); return; }
        if (act === 'end') { Halt(); box.onclick = paper.onclick = null; done(); return; }
        if (act === 'stop') { Halt(); Side(); Buttons(); }
        else if (act === 'start') Go(0, 'all');
        else if (act === 'on') Go(k, 'all');
        else if (act === 'again') Go(k, mode || 'one');
        else Go(k + (act === 'next' ? 1 : -1), mode);
        ($(`[data-a="${act}"]:not(:disabled)`) || $('.lk-all button')).focus({ preventScroll: true });
    };
    // a levél egyik sorára koppintva arról a sorról beszél
    paper.onclick = (e) => {
        const row = e.target.closest('[data-row]'), to = row ? steps.findIndex(s => s.row === Number(row.dataset.row)) : -1;
        if (to >= 0) Go(to, mode);
    };
    // nyelvváltáskor a szöveg és a hang is átvált, ugyanannál a mondatnál; szókártyánál a tanár megvárja a diákot
    const LISTEN = {
        'lp:teachlang': async () => { await English(); await speaker.ready; Redraw(); Language(); speaker.switchLanguage(); },
        'lp:wordpop': (e) => { if (!document.querySelector('dialog.at')) { if (e.detail.open) speaker.hold(); else speaker.release(); } },
    };
    const stage = $('.lk-stage');
    for (const [name, act] of Object.entries(LISTEN)) document.addEventListener(name, function Heard(e) { if (stage.isConnected) act(e); else document.removeEventListener(name, Heard); });
    if (teachesInEnglish()) Promise.all([English(), speaker.ready]).then(() => { if (stage.isConnected) { Redraw(); Language(); } });
    const at = Math.min(talkPlace(voice), steps.length - 1);
    Go(at, '');
    if (at && at < steps.length - 1) askResume($('.lk-stage'), { where: `${at + 1} / ${steps.length}, ${steps[at].h}`, go: () => Go(at, 'all'), again: () => Go(0, 'all') });
    hasVoice(voice).then(yes => { $('.lk-voice').textContent = yes ? 'A magyarázat hangja mesterséges intelligenciával készült.' : 'A tanár hangja még készül. Addig felirattal megy végig, olvasási tempóban.'; });
}
