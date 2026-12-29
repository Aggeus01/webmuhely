// A rajzolt tanár a levél mellett: lépésenként elmondja, miért így épül fel a levél, és közben a szóban forgó sor ki van emelve.
// Amit mond, az mellette olvasható is. Magától nem szólal meg; hang gomb csak akkor van, ha elkészült az AI-hangja.
import { esc } from '../ui.js';
import { createTeacher } from '../teacher.js';
import { createSpeaker, hasVoice } from '../talk.js';
import { Parse, Plain } from '../talkparse.js';
import { talkLines } from '../data/letterkit/talk.js';
import { WHO, typeAs } from '../data/letterkit/letters.js';
import { paperHtml, swapHtml } from './letterkit_paper.js';

const W = 260, H = 226, REST = 172, ROOM = `<rect width="${W}" height="${H}" fill="#fff"/><rect y="${H - 26}" width="${W}" height="26" fill="#8d1029"/>`;
const Said = (seg) => `<span data-said="${esc(Plain(seg.text))}">${esc(seg.text).replace(/\{([^}]*)\}/g, '<b lang="en">$1</b>')}</span>`;
const pairsHtml = (pairs) => `<section class="lk-paper"><table class="lk-pairs"><thead><tr><th>Hivatalos</th><th>Baráti</th></tr></thead><tbody lang="en">${pairs.map(p => `<tr>${p.map(x => `<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></section>`;

// steps: js/data/letterkit/talk.js; voice: a hang mappája; end: az utolsó gomb felirata
export function mountLetterTalk({ box, paper, type, steps, voice, end, done }) {
    box.innerHTML = '<div class="lk-stage"></div><div class="lk-say"></div><div class="lk-btns"></div><p class="lk-count" data-ai hidden>A magyarázat hangja mesterséges intelligenciával készült.</p>';
    const $ = (s) => box.querySelector(s), teacher = createTeacher($('.lk-stage'), { stage: { W, H, back: ROOM, scale: 1, ground: H - 12, rest: REST } });
    const Caption = (said) => box.querySelectorAll('[data-said]').forEach(el => el.classList.toggle('now', !!said && el.dataset.said === said));
    const speaker = createSpeaker(teacher, talkLines(steps), { stepId: voice, caption: Caption });
    let k = 0, run = 0, talking = false, canTalk = false;

    const Buttons = () => {
        const last = k === steps.length - 1;
        $('.lk-btns').innerHTML = `<button type="button" class="btn btn-outline-secondary" data-a="prev" ${k ? '' : 'disabled'}>Vissza</button>
            ${canTalk ? `<button type="button" class="btn btn-outline-secondary" data-a="talk"><i class="fa-solid fa-${talking ? 'stop' : 'play'} me-2" aria-hidden="true"></i>${talking ? 'Állj' : 'Mondd el'}</button>` : ''}
            <button type="button" class="btn btn-lp" data-a="next">${last ? esc(end) : 'Tovább'}</button>`;
    };
    const Letter = (step) => {
        const OnPhone = (html) => $('.lk-say h2').insertAdjacentHTML('afterend', `<div class="lk-row">${html}</div>`);     // telefonon a levél lejjebb van, ezért a lényeg ide is kell
        paper.classList.toggle('lk-doubled', !!step.pairs);
        if (step.pairs) { paper.innerHTML = pairsHtml(step.pairs); OnPhone(pairsHtml(step.pairs)); return; }
        const lines = step.lines || type.lines, shown = typeAs(type, step.who), who = WHO[shown.who];
        paper.innerHTML = paperHtml(shown, lines, { now: step.row ?? (step.who ? 0 : -1) });
        paper.firstElementChild.classList.toggle('lk-swapped', !!step.lines || !!step.who);
        const row = step.row ?? (step.lines ? 1 : step.who ? 0 : -1);
        if (row >= 0) OnPhone(`<p class="lk-model" lang="en">${swapHtml([who.hello, ...lines.map(l => l[1]), who.bye][row])}</p>`);
    };
    const Go = async (to, aloud) => {
        const my = ++run, step = steps[to];
        k = to; talking = aloud;
        $('.lk-say').innerHTML = `<p class="lk-count">${k + 1} / ${steps.length}</p><h2>${esc(step.h)}</h2>${step.say.map(s => `<p>${Parse([s]).map(Said).join(' ')}</p>`).join('')}
            ${step.links ? `<p class="lk-chips">${step.links.map(([name, href]) => `<a href="${href}">${esc(name)}</a>`).join('')}</p>` : ''}`;
        Letter(step); Buttons();
        teacher.aim(step.row === undefined ? null : { x: REST - 95, y: 70 + 100 * step.row / (type.lines.length + 1), mode: 'point' });
        const at = $('.lk-say').getBoundingClientRect().top;
        if (my > 1 && (at < 60 || at > innerHeight * 0.7)) $('.lk-stage').scrollIntoView({ block: 'start' });     // telefonon a lépés eleje legyen látható
        await speaker.play(k, k, aloud);
        if (my !== run || !aloud || !document.contains(box)) return;
        if (k < steps.length - 1) Go(k + 1, true); else { talking = false; Buttons(); }
    };
    const Halt = () => { run++; talking = false; speaker.stop(); };
    box.onclick = (e) => {
        const act = e.target.closest('[data-a]')?.dataset.a;
        if (!act) return;
        if (act === 'talk') { if (talking) { Halt(); Buttons(); } else Go(k, true); }
        else if (act === 'next' && k === steps.length - 1) { Halt(); box.onclick = paper.onclick = null; done(); return; }
        else Go(k + (act === 'next' ? 1 : -1), talking);
        ($(`[data-a="${act}"]:not(:disabled)`) || $('[data-a="next"]')).focus({ preventScroll: true });
    };
    // a levél egyik sorára koppintva arról a sorról beszél
    paper.onclick = (e) => {
        const row = e.target.closest('[data-row]'), to = row ? steps.findIndex(s => s.row === Number(row.dataset.row)) : -1;
        if (to >= 0) Go(to, talking);
    };
    Go(0, false);
    hasVoice(voice).then(yes => { canTalk = yes; $('[data-ai]').hidden = !yes; Buttons(); });
}
