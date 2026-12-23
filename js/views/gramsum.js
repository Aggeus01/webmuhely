// Nyelvtan roviden (#/summary/<sor>-<ido>): egyenlet, idovonal, ket tabla. A rajzolt tanar vegigvezet rajta,
// es ugyanazt mondja, ami a lapon olvashato. Minden cellatol gomb visz a reszletes leckehez es a gyakorlashoz.
import { esc } from '../ui.js';
import * as store from '../store.js';
import { say } from '../voice.js';
import { setAiContext } from '../ai.js';
import { featureOn } from '../features.js';
import { createTeacher } from '../teacher.js';
import { createSpeaker } from '../talk.js';
import { stepById } from '../data/course.js';
import { eqById, AXES } from '../data/equation.js';
import { TOPIC_NAME } from '../data/gramgen.js';
import { TABLES, WALK, talkLine } from '../data/gramsum.js';
import { partsHtml, timeline } from './equation.js';
import { unlockStep } from './course.js';

const VOICE = 'lp_summary_voice'; // alapbol szol, itt kapcsolhato ki
const TN = { past: 'múlt', pres: 'jelen', will: 'jövő' };
const Rich = (s) => esc(s).replace(/\{([^}]*)\}/g, '<em lang="en">$1</em>');
const Sentence = (c) => c.parts.map(p => p.x).join(' ') + '.';

export function viewGramsum(main, key) {
    const { app, mine } = store.settingsNow(), user = store.currentUser();
    const on = (id) => featureOn(id, user, app, mine);
    let i = Math.max(0, WALK.findIndex(w => w.key === key)), prev = null, table = WALK[i].table;
    let voice = localStorage.getItem(VOICE) !== '0', run = 0, auto = false;
    main.innerHTML = `<div class="lp-page lp-gr gs">
        <h1>Nyelvtan röviden</h1>
        <p class="lp-gr-lead mb-0">Egyetlen mondat, és mindig csak egy-két szót cserélsz benne. Koppints arra, amelyikben nem vagy biztos, vagy nézd végig a tanárral.</p>
        <div class="gs-g"><div class="gs-l"><div class="gs-st"></div><div class="gs-t" aria-live="polite"></div><div class="gs-c"></div></div>
            <div class="gs-r"><div class="gs-now"></div><div class="gs-tb"></div></div></div></div>`;
    const $ = (s) => main.querySelector(s);
    const tch = createTeacher($('.gs-st'), { title: 'Csak kicserélek' });
    const speaker = createSpeaker(tch, WALK.map(talkLine));

    const Links = (c) => {
        const eq = eqById(c.lesson), step = stepById(c.lesson), out = [];
        if (on('course') && (eq || step)) out.push(`<a class="btn btn-ink" data-lesson="${eq ? '' : c.lesson}" href="#/course/${c.lesson}"><i class="fa-solid fa-book-open me-2"></i>${eq ? 'Lecke és gyakorlás' : 'Részletes lecke'}</a>`);
        if (on('gram') && TOPIC_NAME[c.gram]) out.push(`<a class="btn btn-outline-secondary" href="#/gram/${c.gram}"><i class="fa-solid fa-dumbbell me-2"></i>Gyakorlom</a>`);
        return out.length ? `<div class="gs-go">${out.join('')}</div>` : '';
    };
    const Table = () => {
        const tb = TABLES.find(t => t.id === table), cur = WALK[i];
        $('.gs-tb').innerHTML = `<div class="gs-tabs" role="tablist">${TABLES.map(t => `<button type="button" role="tab" data-tab="${t.id}" aria-selected="${t.id === table}">${esc(t.label)}</button>`).join('')}</div>
            <div class="eq-x" role="group" aria-label="${esc(tb.label)}"><span class="h c"></span>${['past', 'pres', 'will'].map(t => `<span class="h"><b>${AXES.t.label(t)}</b>${TN[t]}</span>`).join('')}
            ${tb.rows.map(r => `<span class="r">${esc(r.label)}</span>${Object.entries(r.cells).map(([t, c]) => { const k = `${r.id}-${t}`; return `<button type="button" data-key="${k}" aria-pressed="${k === cur.key}">${Cell(c)}</button>`; }).join('')}`).join('')}</div>
            ${table === 'kulon' && on('course') ? '<p class="gs-note">Ami ezekbe sem fér bele: <a href="#/course/eqk">a kivételek egy lapon</a>.</p>' : ''}`;
    };
    const Cell = (c) => (c.cell ? `<em class="on">${esc(c.cell[0])}</em> <em>${esc(c.cell[1])}</em>`
        : c.parts.filter(p => p.col !== 'R' || c.tl.voice === 'caus').map(p => (p.col === 'W' || p.col === 'R' ? esc(p.x) : `<em${p.on ? ' class="on"' : ''}>${esc(p.x)}</em>`)).join(' '));
    const Controls = () => {
        $('.gs-c').innerHTML = `<button type="button" class="btn btn-lp" data-act="all">${auto ? '<i class="fa-solid fa-pause me-2"></i>Megállítom' : `<i class="fa-solid fa-play me-2"></i>${i ? 'Innen végignézem a tanárral' : 'Nézzük végig együtt'}`}</button>
            <button type="button" class="btn btn-outline-secondary st" data-act="prev" ${i ? '' : 'disabled'}><i class="fa-solid fa-arrow-left me-2"></i>Előző</button>
            <button type="button" class="btn btn-outline-secondary st" data-act="next" ${i < WALK.length - 1 ? '' : 'disabled'}>Tovább<i class="fa-solid fa-arrow-right ms-2"></i></button>
            <button type="button" class="btn btn-outline-secondary vo" data-act="voice" aria-pressed="${voice}"><i class="fa-solid fa-volume-${voice ? 'high' : 'xmark'} me-2"></i>${voice ? 'Hang: be' : 'Hang: ki'}</button>
            <button type="button" class="btn btn-link gs-up" data-act="table">Ugrás a táblázathoz</button>`;
    };
    const Draw = () => {
        const w = WALK[i], c = w.cell;
        $('.gs-now').innerHTML = `<div class="eq-line">${partsHtml(c.parts, prev)}</div>
            <p class="eq-hu"><b>${esc(c.hu)}</b><button type="button" class="eq-say" aria-label="Meghallgatom angolul"><i class="fa-solid fa-volume-high"></i></button></p>${timeline(c.tl)}`;
        $('.gs-t').innerHTML = `<h2>${esc(c.name[0][0].toUpperCase() + c.name[0].slice(1))}</h2><p class="en" lang="en">${esc(c.name[1])}</p>
            <p>${Rich(c.swap)}</p><p>${Rich(c.when)}</p><p class="use">${Rich(c.use)}</p>
            <div class="gs-ex"><b lang="en">${esc(c.ex[0])}</b><span>${esc(c.ex[1])}</span></div>${Links(c)}`;
        Table(); Controls();
        setAiContext(`Nyelvtan röviden: ${c.name.join(', ')}`, `${Sentence(c)} ${c.swap} ${c.when} ${c.use} ${c.ex.join(' ')}`.replace(/[{}]/g, ''));
    };
    // a k. cella megmutatasa; sound: a tanar el is mondja, kulonben csak felirja a tablara
    const Go = async (k, sound) => {
        const my = ++run;
        if (k !== i) prev = WALK[i].cell.parts;
        i = k; table = WALK[i].table;
        Draw();
        // a cim koveti a cellat, igy a leckebol visszalepve ugyanide jut
        history.replaceState(history.state, '', '#/summary/' + WALK[i].key);
        const t0 = Date.now();
        await speaker.play(i, i, sound);
        if (my !== run || !auto || !main.contains(stage)) return;
        if (Date.now() - t0 < 1500 || i === WALK.length - 1) { auto = false; Controls(); return; } // nincs hang, vagy a vegere ert
        Go(i + 1, true);
    };
    const stage = $('.gs-st');
    const Halt = () => { auto = false; run++; speaker.stop(); };
    const Up = () => { if (matchMedia('(max-width: 899px)').matches) $('.gs-st').scrollIntoView({ behavior: 'smooth', block: 'start' }); };
    main.querySelector('.gs').addEventListener('click', (e) => {
        const a = e.target.closest('a[data-lesson]');
        if (a) { if (a.dataset.lesson) unlockStep(a.dataset.lesson); return; }
        const b = e.target.closest('button');
        if (!b) return;
        const act = b.dataset.act;
        if (b.classList.contains('eq-say')) { Halt(); Controls(); say(Sentence(WALK[i].cell)); }
        else if (b.dataset.tab) { table = b.dataset.tab; Table(); $(`[data-tab="${table}"]`).focus({ preventScroll: true }); }
        else if (b.dataset.key) { auto = false; Go(WALK.findIndex(w => w.key === b.dataset.key), voice); $(`[data-key="${b.dataset.key}"]`)?.focus({ preventScroll: true }); Up(); }
        else if (act === 'all') {
            if (auto) { Halt(); Controls(); } else { auto = true; if (!voice) { voice = true; localStorage.setItem(VOICE, '1'); } Go(i, true); Up(); }
        } else if (act === 'prev' || act === 'next') {
            auto = false; Go(Math.min(WALK.length - 1, Math.max(0, i + (act === 'next' ? 1 : -1))), voice);
            const same = $(`[data-act="${act}"]`); if (!same.disabled) same.focus({ preventScroll: true });
        } else if (act === 'voice') {
            voice = !voice; localStorage.setItem(VOICE, voice ? '1' : '0');
            if (!voice) Halt();
            Controls(); $('[data-act="voice"]').focus({ preventScroll: true });
        } else if (act === 'table') $('.gs-tb').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    Go(i, false);
}
