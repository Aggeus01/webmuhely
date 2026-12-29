// Nyelvtan roviden (#/summary/<sor>-<ido> vagy #/summary/if1): egyenlet, idovonal es a fulek
// (12 igeido, szenvedo, muveltetes, feltetelesek, kulon esetek, osszekeverheto parok, mondatepitok, B2, C1, a vegen keveres). A rajzolt tanar vegigvezet rajta,
// es ugyanazt mondja, ami a lapon olvashato. Minden cellatol gomb visz a gyakorlokhoz es a teszthez.
import { esc } from '../ui.js';
import * as store from '../store.js';
import { say } from '../voice.js';
import { setAiContext } from '../ai.js';
import { featureOn } from '../features.js';
import { createTeacher } from '../teacher.js';
import { createTenseBoard } from '../tenseboard.js';
import { createSpeaker, aiSentence } from '../talk.js';
import { stepById } from '../data/course.js';
import { eqById, AXES } from '../data/equation.js';
import { TOPIC_NAME } from '../data/gramgen.js';
import { TABLES, VERBS_PAGE, walkOf, talkLine, sentence } from '../data/gramsum.js';
import { COACH_LINES, STOP_LINES, partsOf } from '../data/gramsum_practice.js';
import { englishLabel } from '../data/gramsum_names.js';
import { mistakeNo } from '../data/gramsum_mistakes.js';
import { RULE_LINES, kindName, ruleNo } from '../data/gramsum_ten.js';
import { mountPractice } from './gramsum_practice.js';
import { mountTen } from './gramsum_ten.js';
import { dialsHtml, choiceHtml, testHtml, judge } from './gramsum_tense.js';
import { partsHtml, timeline } from './equation.js';
import { unlockStep } from '../courseprogress.js';
import { capitalize } from '../util.js';

const WIDE = matchMedia('(min-width: 900px)');   // ennel szelesebb kepernyon nagy tablan magyaraz a tanar
const TN = { past: 'múlt', pres: 'jelen', will: 'jövő' };
const tableOf = (key) => TABLES.find(t => walkOf(t).some(w => w.key === key));
const Rich = (s) => esc(s).replace(/\{([^}]*)\}/g, '<em lang="en">$1</em>');

export function viewGramsum(main, key) {
    key = key?.replace(/^m-/, '');   // regi link: a "melyik mikor kell" resz kulon ful volt
    const { app, mine } = store.settingsNow(), user = store.currentUser();
    const on = (id) => featureOn(id, user, app, mine);
    // a tanar csak keresre szolal meg: talk = '' (csend) | 'one' (ezt az egyet) | 'part' (csak ezt a reszt, gyakorlassal) | 'all' (innen vegig)
    const admin = user?.role === 'admin';
    let rec = null, recOn = false; // sajat hang felvevoje: csak adminnak
    let tb, walk, speaker, coach, teacher, parts, results, big = false, stops = 0, i = 0, prev = null, run = 0, talk = '';
    main.innerHTML = `<div class="lp-page lp-gr gs">
        <h1>Nyelvtan röviden</h1>
        <p class="lp-gr-lead mb-0">Egyetlen mondat, egy-két csere. Koppints arra, amelyikben nem vagy biztos.</p>
        <div class="gs-parts" role="group" aria-label="Csak egy részt nézek meg"></div>
        <div class="gs-g"><div class="gs-st"></div><div class="gs-all"></div><div class="gs-c"></div><p class="gs-cap"></p><div class="gs-pr" hidden></div><div class="gs-l"><div class="gs-t" aria-live="polite"></div><div class="gs-x"></div>${admin ? '<div class="gs-rec"></div>' : ''}</div>
            <div class="gs-r"><div class="gs-now"></div><div class="gs-tb"></div></div></div></div>`;
    const $ = (s) => main.querySelector(s);
    const stage = $('.gs-st'), Focus = (s) => $(s)?.focus({ preventScroll: true });

    // a nagy tabla alatt az eppen kimondott mondat latszik, csendben az, hogy mit cserelek
    const cap = $('.gs-cap'), Caption = (text) => { cap.textContent = text || walk[i].cell.swap.replace(/[{}]/g, ''); };
    // egy ful megnyitasa: sajat tabla, sajat tanari szoveg
    const Open = (t) => {
        speaker?.stop();
        tb = t; walk = walkOf(t); i = 0; prev = null; talk = '';
        big = WIDE.matches; parts = partsOf(t, walk);
        main.querySelector('.gs').classList.toggle('big', big);
        teacher?.destroy(); stage.innerHTML = '';
        teacher = big ? createTenseBoard(stage, { walk, parts, tenses: t.id === 'ido' }) : createTeacher(stage, { title: t.board });
        speaker = createSpeaker(teacher, walk.map(w => talkLine(w, big)), { stepId: 'sum-' + t.id, caption: Caption });
        coach = createSpeaker(teacher, COACH_LINES, { stepId: 'sum-megallo', caption: Caption });
        results = new Map(); stops = 0;
    };
    const Links = (c) => {
        const eq = eqById(c.lesson), step = stepById(c.lesson), out = [];
        if (on('course') && (eq || step)) out.push(`<a class="btn btn-ink" data-lesson="${eq ? '' : c.lesson}" href="#/course/${c.lesson}"><i class="fa-solid fa-dumbbell me-2"></i>Gyakorlás és teszt</a>`);
        else if (on('gram') && TOPIC_NAME[c.gram]) out.push(`<a class="btn btn-outline-secondary" href="#/gram/${c.gram}"><i class="fa-solid fa-dumbbell me-2"></i>Gyakorlom</a>`);
        const page = c.to || (c.irregular && VERBS_PAGE);
        if (page && on(page[2])) out.push(`<a class="btn btn-outline-secondary" href="${page[0]}"><i class="fa-solid fa-dumbbell me-2"></i>${esc(page[1])}</a>`);
        return out.length ? `<div class="gs-go">${out.join('')}</div>` : '';
    };
    const Cell = (c, all) => c.parts.filter(p => all || p.col !== 'R' || c.tl?.voice === 'caus' || c.to).map(p => (['W', 'R', 'Q', 'D'].includes(p.col) || (tb.groups && !p.on) ? esc(p.x) : `<em${p.on ? ' class="on"' : ''}>${esc(p.x)}</em>`)).join(' ').replace(/ (<em[^>]*>)’/g, '$1’');
    const Table = () => {
        const c = walk[i].cell, rival = c.ask ? c.no[0] : ''; // a masik alak, amellyel ossze szoktuk keverni
        const Btn = (k, html) => `<button type="button" data-key="${k}"${k === rival ? ' class="rival"' : ''} aria-pressed="${k === walk[i].key}">${html}</button>`;
        const grid = tb.groups
            ? tb.groups.map(g => `<h3 class="gs-gh">${esc(g.name)}</h3><div class="gs-gr">${g.rows.map(r => Btn(r.id, `<small>${esc(r.label)}</small>${Cell(r.cell, true)}`)).join('')}</div>`).join('')
            : tb.list
            ? `<div class="eq-x gs-if" role="group" aria-label="Feltételes mondatok">${tb.list.map(r => `<span class="r">${esc(r.label)}<small>${esc(r.sub)}</small></span>${Btn(r.id, Cell(r.cell, true))}`).join('')}</div>`
            : `<div class="eq-x" role="group" aria-label="${esc(tb.label)}"><span class="h c"></span>${['past', 'pres', 'will'].map(t => `<span class="h"><b>${AXES.t.label(t)}</b>${TN[t]}</span>`).join('')}
            ${tb.rows.map(r => `<span class="r">${esc(r.label)}</span>${Object.entries(r.cells).map(([t, c]) => Btn(`${r.id}-${t}`, Cell(c))).join('')}`).join('')}</div>`;
        const note = tb.id === 'kulon' && on('course') ? 'Még több kivétel, helyes és hibás mondatokkal: <a href="#/course/eqk">Kivételek</a>.'
            : tb.id === 'ha' && on('gram') ? 'Ritkább társaik: <a href="#/gram/c0">0. típus</a> (ami mindig igaz) és <a href="#/gram/cmix">vegyes típus</a>.' : '';
        $('.gs-tb').innerHTML = `<div class="gs-tabs" role="tablist">${TABLES.map(t => `<button type="button" role="tab" data-tab="${t.id}" aria-selected="${t.id === tb.id}">${esc(t.label)}<small>${t.level}</small></button>`).join('')}</div>${grid}${note ? `<p class="gs-note">${note}</p>` : ''}`;
    };
    const PartOf = (k) => parts.find(p => k <= p.to);
    const Controls = () => {
        const stop = '<i class="fa-solid fa-stop me-2"></i>Állj';
        const again = i ? '<button type="button" class="btn btn-outline-secondary" data-act="again"><i class="fa-solid fa-rotate-left me-2"></i>Ezt a részt újra</button>' : '';
        $('.gs-all').innerHTML = (talk === 'all' || talk === 'part' ? `<button type="button" class="btn btn-lp" data-act="${talk}">${stop}</button>`
            : `<button type="button" class="btn btn-lp" data-act="start"><i class="fa-solid fa-play me-2"></i>Az elejétől nézzük végig</button>${i ? '<button type="button" class="btn gs-on" data-act="all"><i class="fa-solid fa-forward me-2"></i>Innen tovább</button>' : ''}`) + again;
        $('.gs-parts').innerHTML = parts.length > 1 ? `<span>Csak egy rész:</span>${parts.map((p, k) => `<button type="button" data-only="${k}" aria-pressed="${p === PartOf(i)}">${esc(p.name)}</button>`).join('')}${tb.id === 'keveres' ? '<button type="button" data-act="ten">Tíz mondat</button>' : ''}` : '';
        $('.gs-c').innerHTML = `<button type="button" class="btn btn-outline-secondary st" data-act="prev" ${i ? '' : 'disabled'}><i class="fa-solid fa-arrow-left me-2"></i>Előző</button>
            <button type="button" class="btn btn-outline-secondary st" data-act="next" ${i < walk.length - 1 ? '' : 'disabled'}>Tovább<i class="fa-solid fa-arrow-right ms-2"></i></button>
            <button type="button" class="btn btn-outline-secondary vo" data-act="one">${talk === 'one' ? stop : '<i class="fa-solid fa-volume-high me-2"></i>Mondd el'}</button>
            <button type="button" class="btn btn-link gs-up" data-act="table">Ugrás a táblázathoz</button>`;
    };
    const Draw = () => {
        const c = walk[i].cell;
        $('.gs-now').innerHTML = `${c.from ? `<p class="gs-from">Ebből: <b lang="en">${esc(c.from)}</b></p>` : ''}<div class="eq-line">${partsHtml(c.parts, tb.groups ? c.parts.map(p => (p.on ? { ...p, x: '' } : p)) : prev)}</div>
            <p class="eq-hu"><b>${esc(c.hu)}</b><button type="button" class="eq-say" aria-label="Meghallgatom angolul"><i class="fa-solid fa-volume-high"></i></button></p>${c.tl ? timeline(c.tl) : ''}`;
        $('.gs-t').innerHTML = `<h3>${esc(capitalize(c.name[0]))}</h3><p class="en" lang="en">${esc(englishLabel(walk[i]))}</p>
            ${choiceHtml(c, Rich, tb.id === 'ido' ? dialsHtml(tb, walk[i].key) : '')}`;
        $('.gs-x').innerHTML = testHtml(c, i) + Links(c);
        Table(); Controls();
        const pressed = $('.gs-tb [data-key][aria-pressed="true"]'), column = $('.gs-tb');
        if (column.scrollHeight > column.clientHeight) column.scrollTop = pressed.offsetTop - column.clientHeight / 2;
        setAiContext(`Nyelvtan röviden: ${c.name.join(', ')}`, talkLine(walk[i]).replace(/\[\[[^\]]*\]\]/g, '').replace(/[{}]/g, ''));
    };
    const Rec = () => {
        if (!admin) return;
        rec?.close(recOn); rec = null;
        $('.gs-rec').innerHTML = `<button type="button" class="btn btn-outline-danger" data-act="rec" aria-expanded="${recOn}"><i class="fa-solid fa-microphone me-2"></i>${recOn ? 'Felvevő bezárása' : 'Saját hang felvétele'}</button>${recOn ? '<div class="mt-2"></div>' : ''}`;
        const n = walk[i + 1];
        if (recOn) rec = speaker.recorder($('.gs-rec div'), i, n ? { label: 'Következő: ' + n.cell.name[0], go: () => { Go(i + 1); Url(); } } : null);
    };
    // megallo egy resz vegen: a tanar gyakorolni hiv, kozben a szoveg es a tablazat nem latszik
    const Practice = (on) => { main.querySelector('.gs').classList.toggle('practising', on); $('.gs-pr').hidden = !on; };
    const Leave = (k, mode) => { Practice(false); Go(k, mode); Url(); ToStage(); };
    const Review = (key) => { if (!walk.some(w => w.key === key)) Open(tableOf(key)); Leave(walk.findIndex(w => w.key === key), 'one'); };
    const Coach = (line) => coach.play(line, line, true);
    const ToPractice = () => { if (big) ToStage(); else $('.gs-pr').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); };
    // only: a diak csak ezt a reszt kerte, ezert a vegen nem megyunk magunktol tovabb
    const Stop = (part, only) => {
        run++; talk = '';
        const last = part.to === walk.length - 1, following = last && TABLES[TABLES.indexOf(tb) + 1];
        Practice(true);
        mountPractice($('.gs-pr'), { tb, entries: walk.slice(part.from, part.to + 1), results, last, only, following: tb.id === 'keveres' && last ? 'tíz mondat' : following?.label, rich: Rich, nameOf: (key) => capitalize(walk.find(w => w.key === key)?.cell.name[0] || kindName(key)),
            next: () => { if (tb.id === 'keveres' && last) return Ten(); if (following) Open(following); Leave(following ? 0 : part.to + 1, 'all'); },
            done: () => Leave(part.to),
            explain: (mistake) => Coach(STOP_LINES.length + mistakeNo(mistake)),
            replay: () => Leave(part.from, only ? 'part' : 'all'),
            review: Review });
        Coach(stops++ ? 1 : 0);
        ToPractice();
    };
    // a Keveres ful vege: tiz mondat, mindegyikhez a szerkezetet kell kivalasztani
    const Ten = () => {
        Halt();
        Practice(true);
        mountTen($('.gs-pr'), { rich: Rich, review: Review, explain: (kind) => Coach(COACH_LINES.length - RULE_LINES.length + ruleNo(kind)), done: () => Leave(walk.length - 1) });
        ToPractice();
    };
    // a k. cella megmutatasa; mode: megszolal-e a tanar (kulonben csak felirja a tablara)
    const Go = async (k, mode = '') => {
        const my = ++run;
        if (k !== i) prev = walk[i].cell.parts;
        i = k; talk = mode;
        Practice(false); Draw(); Rec();
        teacher.show?.(i);
        const t0 = Date.now();
        await speaker.play(i, i, !!mode);
        if (my !== run || !mode || !document.contains(stage)) return;
        // ha nincs hang a keszuleken, nem pereg vegig magatol
        const heard = Date.now() - t0 > 1500, part = PartOf(i);
        if (mode !== 'one' && heard && part.to === i) Stop(part, mode === 'part');
        else if (mode !== 'one' && heard) { Go(i + 1, mode); Url(); } else { talk = ''; Controls(); }
    };
    // a cim koveti a cellat, igy a leckebol visszalepve ugyanide jut
    const Url = () => history.replaceState(history.state, '', '#/summary/' + walk[i].key);
    const Halt = () => { run++; talk = ''; speaker.stop(); coach.stop(); Controls(); };
    const ToTable = () => $('.gs-tb').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    // egy cella megnyitasa a kulcsa szerint, ha kell, a sajat fulevel egyutt
    const Show = (key, focus) => {
        const home = tableOf(key);
        if (home !== tb) Open(home);
        Go(walk.findIndex(w => w.key === key)); Url(); Focus(focus);
    };
    // a nagy tablas nezet egy kepernyo, ott a lap teteje kell
    const ToStage = () => (big ? window.scrollTo({ top: 0, behavior: 'smooth' }) : stage.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    const Up = () => { if (!WIDE.matches) ToStage(); };
    main.querySelector('.gs').addEventListener('click', (e) => {
        const a = e.target.closest('a[data-lesson]');
        if (a) { if (a.dataset.lesson) unlockStep(a.dataset.lesson); return; }
        const b = e.target.closest('button');
        if (!b) return;
        const act = b.dataset.act;
        if (b.classList.contains('eq-say')) { Halt(); const en = sentence(walk[i].cell); aiSentence('sum-' + tb.id, en).then(url => { if (url) new Audio(url).play().catch(() => say(en)); else say(en); }); }
        else if (b.dataset.tab) { Open(TABLES.find(t => t.id === b.dataset.tab)); Go(0); Url(); Focus(`[data-tab="${tb.id}"]`); }
        else if (b.dataset.test) judge(b);
        else if (b.dataset.key) {
            const box = b.closest('.gs-tb') ? '.gs-tb' : '.gs-t';
            Show(b.dataset.key, `${box} [data-key="${b.dataset.key}"]`);
            if (box === '.gs-tb') Up();
        }
        else if (act === 'start') { Go(0, 'all'); Url(); if (big) ToStage(); else Up(); Focus('[data-act="all"]'); }
        else if (act === 'again' || b.dataset.only) {
            const mode = act && talk === 'all' ? 'all' : 'part';
            Go((act ? PartOf(i) : parts[b.dataset.only]).from, mode); Url(); ToStage(); Focus(`[data-act="${mode}"]`);
        }
        else if (act === 'ten') Ten();
        else if (act === 'part') { Halt(); Focus('[data-act="start"]'); }
        else if (act === 'all' || act === 'one') { if (talk === act) Halt(); else { Go(i, act); if (act === 'all') Up(); } Focus(`[data-act="${act}"], [data-act="start"]`); }
        else if (act === 'prev' || act === 'next') { Go(i + (act === 'next' ? 1 : -1), talk === 'all' ? 'all' : ''); Url(); Focus(`[data-act="${act}"]:not(:disabled)`); }
        else if (act === 'rec') { Halt(); recOn = !recOn; Rec(); Focus('[data-act="rec"]'); }
        else if (act === 'table') ToTable();
    });
    // ablakmeretezeskor a kis es a nagy tabla helyet cserel
    const Resize = () => { if (!stage.isConnected) WIDE.removeEventListener('change', Resize); else { const k = i; Open(tb); Go(k); } };
    WIDE.addEventListener('change', Resize);
    Open(tableOf(key) || TABLES[0]);
    Go(Math.max(0, walk.findIndex(w => w.key === key)));
}
