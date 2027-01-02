// Nyelvtan roviden (#/summary/<sor>-<ido> vagy #/summary/if1): egyenlet, idovonal es a fulek
// (a mondat felepitese, alapok, 12 igeido, szenvedo, muveltetes, feltetelesek, kulon esetek, osszekeverheto parok, mondatepitok, B2, C1, a vegen keveres). A rajzolt tanar vegigvezet rajta,
// es ugyanazt mondja, ami a lapon olvashato. Minden cellatol gomb visz a gyakorlokhoz es a teszthez.
import { esc } from '../ui.js';
import * as store from '../store.js';
import { say } from '../voice.js';
import { setAiContext } from '../ai.js';
import { FEATURES, featureOn } from '../features.js';
import { createPhoneBoard } from '../phoneboard.js';
import { createTenseBoard } from '../tenseboard.js';
import { fillScreen, switchingBoard, TURNED } from '../turnedboard.js';
import { createSpeaker, aiSentence } from '../talk.js';
import { askButton, askTeacher, plainTalk } from '../askteacher.js';
import { stepById } from '../data/course.js';
import { eqById, AXES } from '../data/equation.js';
import { TOPIC_NAME } from '../data/gramgen.js';
import { TABLES, VERBS_PAGE, walkOf, talkLine, sentence } from '../data/gramsum.js';
import { englishOf, englishWords, loadEnglish } from '../data/gramsum_english/index.js';
import { showWordPop } from '../wordpop.js';
import { teachesInEnglish } from '../teachlang.js';
import { mountPace } from '../teachpace.js';
import { COACH_LINES, anotherPick, partsOf } from '../data/gramsum_practice.js';
import { SIGNS } from '../data/gramsum_signs.js';
import { RETRY_LINES, STOP_LINES, stopNo } from '../data/gramsum_stops.js';
import { WORD_GAMES, WORD_LINES, WORD_TIPS, wordTipNo } from '../data/gramsum_words.js';
import { TERMS, markTerms } from '../data/gramsum_terms.js';
import { englishLabel } from '../data/gramsum_names.js';
import { MISTAKES, mistakeNo } from '../data/gramsum_mistakes.js';
import { kindMistake, kindName } from '../data/gramsum_ten.js';
import { askAboutTask } from '../practicehelp.js';
import { noteReviewed } from '../weakgrammar.js';
import { mountPractice } from './gramsum_practice.js';
import { mountTen } from './gramsum_ten.js';
import { DERIVE } from '../data/gramsum_be.js';
import { dialsHtml, choiceHtml, firstQuiz, testHtml, judge } from './gramsum_tense.js';
import { partsHtml, timeline, wordHtml } from './equation.js';
import { TIMED_TABS, TIME_NAMES, cellTime, timeMark, timeOf } from '../timecolors.js';
import { openTenseMap } from '../tensemap.js';
import { rolesOf } from '../data/sentence_roles.js';
import { trainHtml } from '../sentencetrain.js';
import { readingHtml } from './structure.js';
import { wordLevels } from '../goal.js';
import { unlockStep } from '../courseprogress.js';
import { capitalize } from '../util.js';
import { askResume, keepPlace, savedPlace } from '../resume.js';
import { lockedHtml, lockedNotice, myTopic } from '../mypackages.js';
import { topicKey } from '../packages.js';

const WIDE = matchMedia('(min-width: 900px)');   // ennel szelesebb kepernyon a szeles tabla latszik, alatta a telefonos
const WITH_RULES = ['ido', 'pass', 'caus', 'ha', 'kulon', 'keveres'];   // ezeken a fuleken kint van a tablan, melyik segito szo milyen alakot ker
// a diak csomagjaiban benne van-e a cella temaja; a Kevereshez a vegyes gyakorlas is kell
const lessonOf = (w) => w.cell.lesson || 'basics';
const isMine = (w, tb) => myTopic(lessonOf(w)) && (tb.id !== 'keveres' || myTopic('all'));
const anyMine = (tb) => walkOf(tb).some(w => isMine(w, tb));
const tableOf = (key) => TABLES.find(t => walkOf(t).some(w => w.key === key));

export function viewGramsum(main, key) {
    key = key === 'structure' ? walkOf(TABLES[0])[0].key : key?.replace(/^m-/, '');   // regi link: a "melyik mikor kell" resz kulon ful volt
    const wanted = key && tableOf(key), cell = wanted && walkOf(wanted).find(w => w.key === key);
    if (cell ? !isMine(cell, wanted) : !TABLES.some(anyMine)) { main.innerHTML = `<div class="lp-page">${lockedHtml(topicKey(cell ? lessonOf(cell) : 'basics'), cell ? '#/summary' : '#/')}</div>`; return; }
    const { app, mine } = store.settingsNow(), user = store.currentUser();
    const on = (id) => featureOn(id, user, app, mine);
    // a tanar csak keresre szolal meg: talk = '' (csend) | 'one' (ezt az egyet) | 'part' (csak ezt a reszt, gyakorlassal) | 'all' (innen vegig)
    const admin = user?.role === 'admin';
    let rec = null, recOn = false; // sajat hang felvevoje: csak adminnak
    let tb, walk, speaker, coach, teacher, parts, results, big = false, queue = [], quiz, asking = false, wordsTold = false, i = 0, prev = null, run = 0, talk = '', after = null;
    const wordLinks = on('vocab') ? wordLevels(user).map((l, k) => `<a href="#/vocab/${l.toLowerCase()}">${l} szavak${k ? ' a célodhoz' : ''}</a>`) : [];
    const gameLinks = WORD_GAMES.filter(on).map(id => FEATURES.find(f => f.id === id)).map(f => `<a href="${f.href}">${esc(f.label)}</a>`);
    const wordsHtml = [wordLinks.length && `Témánként: ${wordLinks.join(', ')}.`, gameLinks.length && `Játékkal: ${gameLinks.join(', ')}.`].filter(Boolean).join(' ');
    main.innerHTML = `<div class="lp-page lp-gr gs">
        <h1>Nyelvtan röviden</h1>
        <p class="lp-gr-lead mb-0">Egyetlen mondat, egy-két csere. Koppints arra, amelyikben nem vagy biztos.<span class="gs-turn"><i class="fa-solid fa-mobile-screen me-2" aria-hidden="true"></i>Fordítsd el a telefont, és a tábla kitölti a képernyőt.</span></p>
        <div class="gs-parts" role="group" aria-label="Csak egy részt nézek meg"></div>
        <div class="gs-g"><div class="gs-st"></div><div class="gs-all"></div><div class="gs-c"></div><div class="gs-cap"><p></p><div class="gs-step"></div></div><div class="gs-x" aria-live="polite" hidden></div><div class="gs-pr" hidden></div>
            <div class="gs-l"><div class="gs-pace"></div><div class="gs-lang"></div><div class="gs-said"></div><div class="gs-t" aria-live="polite"></div><div class="gs-go"></div>${admin ? '<div class="gs-rec"></div>' : ''}<div class="gs-read str" hidden>${readingHtml()}</div></div>
            <div class="gs-r"><div class="gs-now"></div><div class="gs-tb"></div></div></div></div>`;
    const $ = (s) => main.querySelector(s);
    // az angol reszletek az idejuk szinet kapjak (js/timecolors.js)
    const Timed = () => TIMED_TABS.includes(tb.id);
    const TimeOf = (w) => (Timed() ? cellTime(w) : '');
    const Rich = (s) => esc(s).replace(/\{([^}]*)\}/g, (all, en) => `<em lang="en"${Timed() ? timeMark(timeOf(en, walk[i])) : ''}>${en}</em>`);
    const RichTerms = (s) => markTerms(Rich(s));      // a szakszavakra koppintva megjelenik, mit jelentenek
    const stage = $('.gs-st'), Focus = (s) => $(s)?.focus({ preventScroll: true });

    mountPace($('.gs-pace'), $('.gs-step'));

    // a nagy tabla alatt az eppen kimondott mondat latszik, csendben az, hogy mit cserelek
    const Opening = (text) => text.split(/(?<=[.!?]) /).reduce((all, s) => (all.length + s.length < 90 ? `${all} ${s}` : all));   // annyi mondat, amennyi egy-ket sorban elfer
    const cap = $('.gs-cap p'), Subtitles = () => localStorage.getItem('lp_teacher_subs') !== '0';
    // az angol szovegben a megtanulando szavak ki vannak emelve
    const Learnable = (text, words) => Object.keys(words).reduce((html, w) => html.replace(new RegExp(`\\b${w}\\w*`, 'i'), '<b>$&</b>'), esc(text));
    const WordsHere = () => englishWords(walk[i].key);
    // hu: angol mondatnal a magyar jelentese
    const Caption = (text, hu = '') => {
        $('.gs-list')?.classList.toggle('now', /rendhagyó/i.test(hu || text));
        cap.innerHTML = hu ? `<span lang="en" data-en="${esc(text)}">${Learnable(text, WordsHere())}</span>${Subtitles() ? `<small>${esc(hu)}</small>` : ''}` : esc(text || Opening(walk[i].cell.swap.replace(/[{}]/g, '')));
    };
    // a nyelvet a fejlec kapcsoloja adja (js/teachlang.js); ahol meg nincs angol szoveg, ott magyarul beszel
    const ENGLISH = { on: teachesInEnglish, of: englishOf, ready: () => English() };
    const English = async () => { const t = tb; if (teachesInEnglish()) await Promise.all([loadEnglish(t.id, 'megallo'), speaker.ready, coach.ready]).catch(() => {}); if (t === tb) Language(); };
    // angolul: magyar felirat ki-be, a megtanulando szavak, es az egesz angol szoveg, amelybol barmelyik szo kiveheto (js/wordpop.js)
    const Language = () => {
        const on = teachesInEnglish(), ready = on && speaker.hasEnglish(i);
        main.querySelector('.gs').classList.toggle('en', on);
        $('.gs-lang').innerHTML = !on ? '' : ready ? `<label><input type="checkbox" class="form-check-input" data-subs ${Subtitles() ? 'checked' : ''}> Magyar felirat az angol magyarázathoz</label>` : '<span>Ezt a részt a tanár egyelőre csak magyarul tudja elmondani.</span>';
        $('.gs-said').innerHTML = !ready ? '' : `<p><b>Szavak, amiket közben megtanulhatsz</b></p><div class="w">${Object.entries(WordsHere()).map(([en, hu]) => `<button type="button" data-word="${esc(en)}"><b lang="en">${esc(en)}</b> ${esc(hu)}</button>`).join('')}</div>
            <details><summary>A magyarázat angol szövege</summary><p class="small">Koppints bármelyik szóra, és beteheted a szótárfüzetedbe.</p><p lang="en">${speaker.english(i).map(t => Learnable(t, WordsHere())).join(' ')}</p></details>`;
    };
    // egy ful megnyitasa: sajat tabla, sajat tanari szoveg
    const Open = (t) => {
        speaker?.stop();
        $('.gs-read').hidden = t !== TABLES[0];
        tb = t; walk = walkOf(t); i = 0; prev = null; talk = '';
        big = WIDE.matches && !TURNED.matches; parts = partsOf(t, walk);
        main.querySelector('.gs').classList.toggle('big', big);
        teacher?.destroy(); stage.innerHTML = '';
        const options = { walk, parts, tenses: t.id === 'ido', timeColors: TIMED_TABS.includes(t.id), rules: WITH_RULES.includes(t.id) };
        teacher = switchingBoard(() => (WIDE.matches || TURNED.matches ? createTenseBoard : createPhoneBoard)(stage, options));
        speaker = createSpeaker(teacher, walk.map(w => talkLine(w)), { stepId: 'sum-' + t.id, caption: Caption, english: ENGLISH });
        coach = createSpeaker(teacher, COACH_LINES, { stepId: 'sum-megallo', caption: Caption, english: ENGLISH });
        results = new Map();
    };
    // mas csomagban levo cellak: nem nyilnak meg, es a tanar atlepi oket
    const Mine = (k) => isMine(walk[k], tb);
    const Near = (k, step) => { k += step; while (k >= 0 && k < walk.length && !Mine(k)) k += step; return k; };        // a szomszedos sajat cella; walk.length vagy -1 = nincs
    const FirstMine = () => Near(-1, 1);
    const Links = (c) => {
        const eq = eqById(c.lesson), step = stepById(c.lesson), out = [];
        if (on('course') && (eq || step)) out.push(`<a class="btn btn-ink" data-lesson="${eq ? '' : c.lesson}" href="#/course/${c.lesson}"><i class="fa-solid fa-dumbbell me-2"></i>Gyakorlás és teszt</a>`);
        else if (on('gram') && TOPIC_NAME[c.gram]) out.push(`<a class="btn btn-outline-secondary" href="#/gram/${c.gram}"><i class="fa-solid fa-dumbbell me-2"></i>Gyakorlom</a>`);
        const page = c.to || (c.irregular && VERBS_PAGE);
        if (page && on(page[2])) out.push(`<a class="btn gs-list" href="${page[0]}"><i class="fa-solid fa-list me-2"></i>${esc(page[1])}</a>`);
        return out.join('');
    };
    const Cell = (c, all) => c.parts.filter(p => all || p.col !== 'R' || c.tl?.voice === 'caus' || c.to).map(p => (['W', 'R', 'Q', 'D'].includes(p.col) || (tb.groups && !p.on) ? esc(p.x) : `<em${p.on ? ' class="on"' : ''}>${p.col === 'V' ? wordHtml(p.x) : esc(p.x)}</em>`)).join(' ').replace(/ (<em[^>]*>)’/g, '$1’');
    // a 12 igeido sorszama, abban a sorrendben, ahogy a tanar vegigmegy rajtuk
    const Num = (key) => (tb.id === 'ido' ? `<i class="gs-n">${walk.findIndex(w => w.key === key) + 1}.</i> ` : '');
    const Table = () => {
        const c = walk[i].cell, rival = c.ask ? c.no[0] : ''; // a masik alak, amellyel ossze szoktuk keverni
        const Btn = (k, html) => `<button type="button" data-key="${k}"${timeMark(TimeOf(walk.find(w => w.key === k)))}${isMine(walk.find(w => w.key === k), tb) ? k === rival ? ' class="rival"' : '' : ' class="grp-shut" title="Nincs a csomagodban"'} aria-pressed="${k === walk[i].key}">${html}</button>`;
        const grid = tb.groups
            ? tb.groups.map(g => `<h3 class="gs-gh">${esc(g.name)}</h3><div class="gs-gr">${g.rows.map(r => Btn(r.id, `<small>${esc(r.label)}</small>${Cell(r.cell, true)}`)).join('')}</div>`).join('')
            : tb.list
            ? `<div class="eq-x gs-if" role="group" aria-label="Feltételes mondatok">${tb.list.map(r => `<span class="r">${esc(r.label)}<small>${esc(r.sub)}</small></span>${Btn(r.id, Cell(r.cell, true))}`).join('')}</div>`
            : `<div class="eq-x" role="group" aria-label="${esc(tb.label)}"><span class="h c"></span>${['past', 'pres', 'will'].map(t => `<span class="h"${timeMark(t)}><b>${AXES.t.label(t)}</b>${TIME_NAMES[t]}</span>`).join('')}
            ${tb.rows.map(r => `<span class="r">${esc(r.label)}</span>${Object.entries(r.cells).map(([t, c]) => Btn(`${r.id}-${t}`, Num(`${r.id}-${t}`) + Cell(c))).join('')}`).join('')}</div>`;
        const note = tb.id === 'kulon' && on('course') ? 'Még több kivétel, helyes és hibás mondatokkal: <a href="#/course/eqk">Kivételek</a>.'
            : tb.id === 'ha' && on('gram') ? 'Ritkább társaik: <a href="#/gram/c0">0. típus</a> (ami mindig igaz) és <a href="#/gram/cmix">vegyes típus</a>.' : '';
        $('.gs-tb').innerHTML = `<div class="gs-tabs" role="tablist">${TABLES.map(t => `<button type="button" role="tab" data-tab="${t.id}" aria-selected="${t.id === tb.id}">${esc(t.label)}<small>${anyMine(t) ? '' : '<i class="fa-solid fa-lock me-1" aria-label="nincs a csomagodban"></i>'}${t.level}</small></button>`).join('')}</div>${grid}${note ? `<p class="gs-note">${note}</p>` : ''}`;
    };
    // a probamondat csak akkor latszik, ha a tanar mar elmagyarazta a reszt, vagy a diak a Kiprobalom gombbal keri
    const Quiz = () => { const box = $('.gs-x'); box.hidden = !asking; box.innerHTML = asking ? testHtml(quiz) : ''; main.querySelector('.gs').classList.toggle('asking', asking); };
    const PartOf = (k) => parts.find(p => k <= p.to);
    // hol tart: a legutobbi ful, es fulenkent a cella; a vegigvett ful elolrol indul
    const Keep = () => { keepPlace('sum', tb.id); keepPlace('sum:' + tb.id, walk[i].key); };
    const Kept = () => { const k = walk.findIndex(w => w.key === savedPlace('sum:' + tb.id)); return k >= 0 && k < walk.length - 1 && Mine(k) ? k : FirstMine(); };
    const Controls = () => {
        const stop = '<i class="fa-solid fa-stop me-2"></i>Állj';
        const again = i ? '<button type="button" class="btn btn-outline-secondary" data-act="again"><i class="fa-solid fa-rotate-left me-2"></i>Ezt a részt újra</button>' : '';
        $('.gs-all').innerHTML = (['all', 'part', 'again'].includes(talk) ? `<button type="button" class="btn btn-lp" data-act="${talk}">${stop}</button>`
            : `${i ? '<button type="button" class="btn gs-on" data-act="all"><i class="fa-solid fa-forward me-2"></i>Innen folytatom</button>' : ''}<button type="button" class="btn ${i ? 'btn-outline-secondary' : 'btn-lp'}" data-act="start"><i class="fa-solid fa-play me-2"></i>Az elejétől nézzük végig</button>`) + (tb.id === 'alap' ? '<button type="button" class="btn btn-outline-secondary" data-tab="ido"><i class="fa-solid fa-forward-step me-2"></i>Ezt már tudom, jöhet a 12 igeidő</button>' : '') + again + askButton('data-act="ask"');
        $('.gs-parts').innerHTML = parts.length > 1 ? `<span>Csak egy rész:</span>${parts.map((p, k) => `<button type="button" data-only="${k}" aria-pressed="${p === PartOf(i)}">${esc(p.name)}</button>`).join('')}${tb.id === 'keveres' ? '<button type="button" data-act="ten">Tíz mondat</button>' : ''}` : '';
        $('.gs-c').innerHTML = `<button type="button" class="btn btn-outline-secondary st" data-act="prev" ${Near(i, -1) >= 0 ? '' : 'disabled'}><i class="fa-solid fa-arrow-left me-2"></i>Előző</button>
            <button type="button" class="btn btn-outline-secondary st" data-act="next" ${Near(i, 1) < walk.length ? '' : 'disabled'}>Tovább<i class="fa-solid fa-arrow-right ms-2"></i></button>
            <button type="button" class="btn btn-ink vo" data-act="one">${talk === 'one' ? stop : '<i class="fa-solid fa-volume-high me-2"></i>Csak ezt magyarázd el'}</button>
            <button type="button" class="btn btn-outline-secondary try" data-act="try" aria-pressed="${asking}"><i class="fa-solid fa-pencil me-2"></i>Kipróbálom</button>
            <button type="button" class="btn btn-link gs-up" data-act="table">Ugrás a táblázathoz</button>`;
    };
    const Draw = () => {
        const c = walk[i].cell, roles = rolesOf(walk[i].key);
        [$('.gs-now'), $('.gs-t')].forEach(el => { el.removeAttribute('data-time'); if (TimeOf(walk[i])) el.dataset.time = TimeOf(walk[i]); });
        $('.gs-now').classList.toggle('plain', tb.id !== 'ido');     // mashol a 3. alak vege nem az idot mutatja
        $('.gs-now').innerHTML = `${c.from ? `<p class="gs-from">Ebből: <b lang="en">${esc(c.from)}</b></p>` : ''}${roles ? trainHtml(c.parts.map((p, n) => ({ role: roles[n], word: p.x, note: p.cap }))) : `<div class="eq-line">${partsHtml(c.parts, tb.groups ? c.parts.map(p => (p.on ? { ...p, x: '' } : p)) : prev)}</div>`}
            <p class="eq-hu"><b>${esc(c.hu)}</b><button type="button" class="eq-say" aria-label="Meghallgatom angolul"><i class="fa-solid fa-volume-high"></i></button></p>${c.tl ? timeline(c.tl) : ''}${tb.id === 'ido' ? '<button type="button" class="btn btn-outline-secondary gs-map" data-act="map"><i class="fa-solid fa-timeline me-2"></i>Mind a 12 egy idővonalon</button>' : ''}`;
        $('.gs-t').innerHTML = `<h3>${Num(walk[i].key)}${esc(capitalize(c.name[0]))}</h3><p class="en" lang="en">${esc(englishLabel(walk[i]))}</p>
            ${choiceHtml(walk[i], RichTerms, tb.id === 'ido' ? dialsHtml(tb, walk[i].key) : '', SIGNS[walk[i].key], DERIVE[walk[i].key])}${i || tb !== TABLES[0] || !wordsHtml ? '' : `<p class="gs-words">A szavakat közben is tanuld! ${wordsHtml}</p>`}`;
        $('.gs-l > .gs-go').innerHTML = Links(c);
        quiz = firstQuiz(walk[i], i); asking = false; Quiz();
        Table(); Controls(); English();
        $('.gs-l').scrollTop = 0;
        const pressed = $('.gs-tb [data-key][aria-pressed="true"]'), column = $('.gs-tb');
        if (column.scrollHeight > column.clientHeight) column.scrollTop = pressed.offsetTop - column.clientHeight / 2;
        setAiContext(`Nyelvtan röviden: ${c.name.join(', ')}`, plainTalk(talkLine(walk[i])));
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
    const Review = (key) => { if (!isMine(walkOf(tableOf(key)).find(w => w.key === key), tableOf(key))) { Show(key); return; } if (!walk.some(w => w.key === key)) Open(tableOf(key)); Leave(walk.findIndex(w => w.key === key), 'one'); };
    const Coach = (line) => coach.play(line, line, true);
    const Explain = (mistake) => Coach(STOP_LINES.length + RETRY_LINES.length + mistakeNo(mistake));   // a tanar elmondja, mi volt a baj
    const WordTip = (k) => Coach(COACH_LINES.length - WORD_LINES.length + k);
    // az elejen a tanar eloszor a szavakrol beszel, es csak utana jon az elso igeido; egy latogatas alatt egyszer
    const FromStart = async () => {
        if (tb !== TABLES[0] || wordsTold || !Mine(0)) { Go(FirstMine(), 'all'); return; }
        wordsTold = true;
        Go(0);
        const my = ++run;
        talk = 'all'; Controls();
        await WordTip(0);
        if (my === run && document.contains(stage)) Go(0, 'all');
    };
    const ToPractice = () => { if (big) ToStage(); else $('.gs-pr').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); };
    // nehany resz vegen a szavakra is emlekeztet, es oda is visz
    const TipOf = (key) => WORD_TIPS[key] && { html: `<p>${Rich(WORD_TIPS[key])}</p>${wordsHtml ? `<p>${wordsHtml}</p>` : ''}`, say: () => WordTip(wordTipNo(key)) };
    // only: a diak csak ezt a reszt kerte, ezert a vegen nem megyunk magunktol tovabb
    const Stop = (part, only, weak = null, resume = null) => {
        run++; talk = '';
        const last = Near(part.to, 1) >= walk.length, following = last && TABLES.slice(TABLES.indexOf(tb) + 1).find(anyMine);
        Practice(true);
        mountPractice($('.gs-pr'), { tb, entries: walk.slice(part.from, part.to + 1).filter(w => isMine(w, tb) && (!weak || weak.includes(w.key))), again: !!weak, resume, results, last, only, following: tb.id === 'keveres' && last ? 'tíz mondat' : following?.label, rich: RichTerms, nameOf: (key) => capitalize(walk.find(w => w.key === key)?.cell.name[0] || kindName(key)),
            next: () => { if (tb.id === 'keveres' && last) return Ten(); if (following) Open(following); Leave(following ? FirstMine() : Near(part.to, 1), 'all'); },
            done: () => Leave(Near(part.to + 1, -1)),
            tip: only || weak ? null : TipOf(walk[part.from].key),
            explain: Explain, hush: () => coach.stop(), ask: (key, task) => askAboutTask(key, task, [coach]),
            retry: (keys, resume) => Retry(part, only, keys, weak, resume),
            replay: () => Leave(Near(part.from - 1, 1), only ? 'part' : 'all'),
            review: Review });
        Coach(weak || resume ? STOP_LINES.length + 1 : stopNo(walk[part.from].key));
        ToPractice();
    };
    // a diak kerte: a tanar ujra elmondja azokat a cellakat, aztan masfajta feladatok jonnek ugyanarrol, vagy resume eseten ott folytatjuk, ahol abbahagytuk
    const Retry = async (part, only, keys, weak, resume) => {
        const own = walk.slice(part.from, part.to + 1).filter(w => keys.includes(w.key)).map(w => w.key);
        const my = ++run;
        Practice(false); ToStage();
        await Coach(STOP_LINES.length);
        if (my !== run || !document.contains(stage)) return;
        queue = own.map(key => walk.findIndex(w => w.key === key));
        after = () => (resume ? Stop(part, only, weak, resume) : Stop(part, only, own));
        Go(queue.shift(), 'again');
    };
    // a Keveres ful vege: tiz mondat, mindegyikhez a szerkezetet kell kivalasztani
    const Ten = () => {
        Halt();
        Practice(true);
        mountTen($('.gs-pr'), { rich: RichTerms, review: Review, explain: (kind, picked) => Explain(kindMistake(kind, picked)), ask: (key, task) => askAboutTask(key, task, [coach]), done: () => Leave(walk.length - 1) });
        ToPractice();
    };
    // a k. cella megmutatasa; mode: megszolal-e a tanar (kulonben csak felirja a tablara)
    const Go = async (k, mode = '') => {
        if (!Mine(k)) { lockedNotice(topicKey(lessonOf(walk[k]))); return; }
        const my = ++run;
        if (k !== i) prev = walk[i].cell.parts;
        i = k; talk = mode;
        if (mode === 'all' || mode === 'part') Keep();
        Practice(false); Draw(); Rec();
        teacher.show(i);
        const t0 = Date.now();
        await speaker.play(i, i, !!mode);
        if (my !== run || !mode || !document.contains(stage)) return;
        // ha nincs hang a keszuleken, nem pereg vegig magatol
        const heard = Date.now() - t0 > 1500, part = PartOf(i);
        if (heard) noteReviewed(walk[i].key);
        if (mode === 'again') { if (queue.length) { Go(queue.shift(), mode); Url(); } else after(); return; }
        if (mode !== 'one' && heard && Near(i, 1) > part.to) Stop(part, mode === 'part');
        else if (mode !== 'one' && heard) { Go(Near(i, 1), mode); Url(); } else { talk = ''; asking = heard; Quiz(); Controls(); }
    };
    // a cim koveti a cellat, igy a leckebol visszalepve ugyanide jut
    const Url = () => history.replaceState(history.state, '', '#/summary/' + walk[i].key);
    const Halt = () => { run++; talk = ''; speaker.stop(); coach.stop(); Controls(); };
    const ToTable = () => $('.gs-tb').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    // egy cella megnyitasa a kulcsa szerint, ha kell, a sajat fulevel egyutt
    const Show = (key, focus) => {
        const home = tableOf(key), to = walkOf(home).find(w => w.key === key);
        if (!isMine(to, home)) { lockedNotice(topicKey(lessonOf(to))); return; }
        if (home !== tb) Open(home);
        Go(walk.findIndex(w => w.key === key)); Url(); Focus(focus);
    };
    // a nagy tablas nezet egy kepernyo, ott a lap teteje kell
    const ToStage = () => (big ? window.scrollTo({ top: 0, behavior: 'smooth' }) : stage.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    const Up = () => { if (!big) ToStage(); };
    // egy szakszo jelentese a bekezdese alatt nyilik ki, ujabb koppintasra eltunik; a gyakorlo sajat gombkezeloje elott fut
    const Meaning = (term) => {
        const place = term.closest('p') || term, open = place.nextElementSibling?.dataset.meaning === term.dataset.term;
        main.querySelectorAll('[data-meaning]').forEach(x => x.remove());
        if (open) return;
        const [, title, text, link] = TERMS[term.dataset.term], [href, label, feature] = link || [];
        place.insertAdjacentHTML('afterend', `<div class="gs-tip" data-meaning="${term.dataset.term}" role="status"><p><b>${title}:</b> ${Rich(text)}${href && (!feature || on(feature)) ? ` <a href="${href}">${label}</a>` : ''}</p></div>`);
    };
    main.querySelector('.gs').addEventListener('click', (e) => { const term = e.target.closest('[data-term]'); if (term) { e.stopPropagation(); Meaning(term); } }, true);
    main.querySelector('.gs').addEventListener('click', (e) => {
        const a = e.target.closest('a[data-lesson]');
        if (a) { if (a.dataset.lesson) unlockStep(a.dataset.lesson); return; }
        const b = e.target.closest('button');
        if (!b) return;
        const act = b.dataset.act;
        if (b.dataset.word) showWordPop(b.dataset.word, speaker.english(i).find(t => new RegExp(`\\b${b.dataset.word}`, 'i').test(t)) || '', b.getBoundingClientRect(), location.hash);
        else if (b.classList.contains('eq-say')) { Halt(); const en = sentence(walk[i].cell); aiSentence('sum-' + tb.id, en).then(url => { if (url) new Audio(url).play().catch(() => say(en)); else say(en); }); }
        else if (b.dataset.tab) { if (!anyMine(TABLES.find(t => t.id === b.dataset.tab))) { lockedNotice(topicKey(lessonOf(walkOf(TABLES.find(t => t.id === b.dataset.tab))[0]))); return; } Open(TABLES.find(t => t.id === b.dataset.tab)); Go(Kept()); Keep(); Url(); Focus(`[data-tab="${tb.id}"]`); }
        else if (b.dataset.test) { const said = quiz.options[b.dataset.test], wrong = said === quiz.good ? '' : quiz.mistake(Number(b.dataset.test)); Halt(); judge(b, quiz, wrong && RichTerms(MISTAKES[wrong][1])); if (wrong) Explain(wrong); }
        else if (act === 'another') { Halt(); quiz = anotherPick(tb, walk[i]); Quiz(); Focus('[data-test]'); }
        else if (act === 'try') { asking = !asking; Quiz(); Halt(); Focus(asking ? '[data-test]' : '[data-act="try"]'); if (asking && !big) $('.gs-x').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
        else if (b.dataset.explain) { Halt(); Go(walk.findIndex(w => w.key === b.dataset.explain), 'one'); Keep(); Url(); ToStage(); }     // a tabla alatti szovegbol
        else if (b.dataset.key) {
            const box = b.closest('.gs-tb') ? '.gs-tb' : '.gs-t';
            Show(b.dataset.key, `${box} [data-key="${b.dataset.key}"]`);
            Keep();
            if (box === '.gs-tb') Up();
        }
        else if (act === 'start') { FromStart(); Url(); if (big) ToStage(); else Up(); Focus('[data-act="all"]'); }
        else if (act === 'again' || b.dataset.only) {
            const mode = act && talk === 'all' ? 'all' : 'part';
            const part = act ? PartOf(i) : parts[b.dataset.only], from = Near(part.from - 1, 1);
            if (from > part.to) { lockedNotice(topicKey(lessonOf(walk[part.from]))); return; }
            Go(from, mode); Url(); ToStage(); Focus(`[data-act="${mode}"]`);
        }
        else if (act === 'ask') askTeacher({ topic: 'sum:' + walk[i].key, title: walk[i].cell.name[0], page: plainTalk(talkLine(walk[i])), speakers: [speaker, coach], talking: !!talk });
        else if (act === 'map') { Halt(); openTenseMap(walk, walk[i].key, (key) => { Show(key, '[data-act="map"]'); Keep(); ToStage(); }); }
        else if (act === 'ten') Ten();
        else if (act === 'part') { Halt(); Focus('[data-act="start"]'); }
        else if (act === 'all' || act === 'one') { if (talk === act) Halt(); else { Go(i, act); Up(); } Focus(`[data-act="${act}"], [data-act="start"]`); }
        else if (act === 'prev' || act === 'next') { Go(Near(i, act === 'next' ? 1 : -1), talk === 'all' ? 'all' : ''); Keep(); Url(); Focus(`[data-act="${act}"]:not(:disabled)`); }
        else if (act === 'rec') { Halt(); recOn = !recOn; Rec(); Focus('[data-act="rec"]'); }
        else if (act === 'table') ToTable();
    });
    main.querySelector('.gs').addEventListener('change', (e) => { if (e.target.matches('[data-subs]')) localStorage.setItem('lp_teacher_subs', e.target.checked ? '1' : '0'); });
    // a kezdo menet kozben oda-vissza valtogat: a tanar ugyanazt a mondatot mondja el a masik nyelven, es onnan folytatja
    const Switch = async () => { await English(); speaker.switchLanguage(); coach.switchLanguage(); };
    // amig a diak egy szot nez a szokartyan, a tanar megvarja, utana onnan folytatja; nyitott kerdezo ablaknal (js/askteacher.js) az engedi tovabb
    const Wait = (e) => { if (!document.querySelector('dialog.at')) [speaker, coach].forEach(s => (e.detail.open ? s.hold() : s.release())); };
    const LISTEN = { 'lp:teachlang': Switch, 'lp:wordpop': Wait };
    for (const [name, act] of Object.entries(LISTEN)) document.addEventListener(name, function Heard(e) { if (stage.isConnected) act(e); else document.removeEventListener(name, Heard); });
    // ablakmeretezeskor vagy a telefon elforditasakor a masik tabla jon, a magyarazat kozben megy tovabb
    const Resize = () => {
        if (!stage.isConnected) { [WIDE, TURNED].forEach(q => q.removeEventListener('change', Resize)); return; }
        big = WIDE.matches && !TURNED.matches;
        main.querySelector('.gs').classList.toggle('big', big);
        fillScreen(TURNED.matches);
        teacher.swap();
        if (talk && !TURNED.matches) requestAnimationFrame(ToStage);     // visszaforditva is a tabla legyen elottunk
    };
    [WIDE, TURNED].forEach(q => q.addEventListener('change', Resize));
    // konkret cella nelkul oda nyilik, ahol legutobb tartott
    Open(tableOf(key) || TABLES.find(t => t.id === savedPlace('sum') && anyMine(t)) || TABLES.find(anyMine));
    const at = tableOf(key) ? walk.findIndex(w => w.key === key) : Kept();
    Go(at);
    if (at > FirstMine() && !tableOf(key)) askResume($('.gs-parts'), { where: `${tb.label}, ${walk[at].cell.name[0]}`, go: () => { Go(at, 'all'); Url(); ToStage(); }, again: () => { FromStart(); Url(); ToStage(); } });
}
// a mondat felepitesenek regi cime (#/structure)
export const viewOldStructure = () => location.replace('#/summary/structure');
