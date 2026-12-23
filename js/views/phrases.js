// Kifejezesek (#/phrases), phrasal verbs (#/phrasal) es sokjelentesu alapigek (#/base): jelentes, magyarazat, pelda.
// A sajat gyujtemeny (#/phrases/mine) a szoszedet tobbszavas elemeit mutatja, igy azok az ismetlesben is benne vannak.
import * as store from '../store.js';
import { esc, toast, speak, levelBadge } from '../ui.js';
import { setAiContext } from '../ai.js';
import { logActivity } from '../activity.js';
import { phoneticHu } from '../phonetic.js';
import { SrsMark } from './vocab.js';
import { PHRASE_KINDS, phraseKey, loadPhrases, loadAllPhrases } from '../data/phrases/index.js';
import { FREQ_NAMES } from '../data/phrases/freq.js';
import { BASE_VERBS, PARTICLES, baseVerb } from '../data/phrases/base.js';

const PAGE = 30;
const NOTE_KEY = 'lp_phrase_notes';
const LEVELS = [
    { id: 'b2', name: 'Középfokig', on: (l) => l !== 'C1' },
    { id: 'A', name: 'A1–A2', on: (l) => l === 'A1' || l === 'A2' },
    { id: 'B1', name: 'B1', on: (l) => l === 'B1' },
    { id: 'B2', name: 'B2', on: (l) => l === 'B2' },
    { id: 'C1', name: 'C1', on: (l) => l === 'C1' },
    { id: 'all', name: 'Mind', on: () => true },
];
let level = 'b2';
let freq = 0;       // 0 = minden gyakorisag
let wanted = '';    // a keresobol a sajat gyujtemenybe atvitt kifejezes

const Shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const Plain = (t) => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/’/g, "'");
// a magyarazatban a *csillagok* kozti resz angol
const Rich = (t) => esc(t).replace(/\*([^*]+)\*/g, '<b class="lp-en" lang="en">$1</b>');
const SayBtn = (t) => `<button class="ph-say" data-say="${esc(t)}" aria-label="Meghallgatom: ${esc(t)}"><i class="fa-solid fa-volume-high"></i></button>`;
const LevelBtns = () => `<div class="ph-seg" role="group" aria-label="Szint">${LEVELS.map(l => `<button data-lv="${l.id}" aria-pressed="${l.id === level}">${l.name}</button>`).join('')}</div>`;
const FreqBtns = () => `<div class="ph-seg" role="group" aria-label="Gyakoriság">${[[0, 'Mind'], ...Object.entries(FREQ_NAMES)].map(([b, n]) => `<button data-fr="${b}" aria-pressed="${+b === freq}">${n}</button>`).join('')}</div>`;
const Filters = () => `<div class="ph-filters"><div><span>Milyen gyakori?</span>${FreqBtns()}</div><div><span>Szint</span>${LevelBtns()}</div></div>`;
const Chosen = (p) => LevelOn()(p.level) && (!freq || p.freq === freq);
function WireFilters(root, onChange) {
    root.querySelectorAll('[data-lv], [data-fr]').forEach(b => b.addEventListener('click', () => {
        if (b.dataset.lv) level = b.dataset.lv; else freq = +b.dataset.fr;
        [...b.parentElement.children].forEach(x => x.setAttribute('aria-pressed', x === b));
        onChange();
    }));
}
const LevelOn = () => LEVELS.find(l => l.id === level).on;

function Notes() { try { return JSON.parse(localStorage.getItem(NOTE_KEY)) || {}; } catch (e) { return {}; } }
function NoteSave(k, note) { const all = Notes(); all[k] = note; try { localStorage.setItem(NOTE_KEY, JSON.stringify(all)); } catch (e) { /* tele a tarhely */ } }

async function SavedKeys() { return new Set((await store.glossaryList()).map(g => phraseKey(g.word))); }

const SaveBtn = (p, saved) => saved.has(phraseKey(p.en))
    ? '<button class="ph-save on" disabled><i class="fa-solid fa-check me-1"></i>A gyűjteményedben</button>'
    : `<button class="ph-save" data-save="${esc(p.en)}"><i class="fa-solid fa-plus me-1"></i>Gyűjteménybe</button>`;

// phrasal verb: az ige marad, a kis szo piros (az cserelodik)
function Title(p) {
    if (p.kind !== 'verbs') return esc(p.en);
    const [v, ...rest] = p.en.split(' ');
    return `${esc(v)} <em>${esc(rest.join(' '))}</em>`;
}

function Row(p, saved) {
    return `<li class="ph-row"><div class="ph-a"><h3 class="lp-en" lang="en">${Title(p)}${SayBtn(p.en)}</h3>
            <div class="lp-phon">${esc(p.ph)}</div><div class="ph-hu">${esc(p.hu)}</div>${levelBadge(p.level)} <span class="ph-fr">${FREQ_NAMES[p.freq].toLowerCase()}</span></div>
        <div class="ph-b"><p>${Rich(p.why)}</p>${p.lit ? `<p class="ph-lit">Szó szerint: ${esc(p.lit)}</p>` : ''}
            <p class="ph-ex"><span class="lp-en" lang="en">${esc(p.ex)}</span>${SayBtn(p.ex)}<br><span>${esc(p.exHu)}</span></p>
            ${SaveBtn(p, saved)}</div></li>`;
}

// felolvasas es mentes egy helyen, minden listahoz
function Wire(root, find, saved) {
    root.addEventListener('click', async (e) => {
        const say = e.target.closest('[data-say]');
        if (say) { speak(say.dataset.say); return; }
        const b = e.target.closest('[data-save]');
        if (!b) return;
        const p = find(b.dataset.save);
        if (!p) return;
        b.disabled = true;
        try {
            await store.glossaryAdd({ word: p.en, meaning: p.hu, phonetic: p.ph, example: p.ex, source: 'kifejezések' });
            saved.add(phraseKey(p.en));
            b.outerHTML = SaveBtn(p, saved);
            toast('Bekerült a gyűjteményedbe, az ismétlésben is elő fog jönni.');
            document.dispatchEvent(new CustomEvent('lp:glossary-changed'));
        } catch (ex) { b.disabled = false; toast(ex.message); }
    });
}

const Loading = (main) => { main.innerHTML = '<div class="lp-page"><div class="text-muted p-4">Betöltés…</div></div>'; };
const Tabs = (now) => `<nav class="ph-tabs" aria-label="Kifejezések">${[['', 'Mind'], ...PHRASE_KINDS.filter(k => k.id !== 'verbs').map(k => [k.id, k.name]), ['mine', 'Saját gyűjteményem'], ['quiz', 'Gyakorlás']]
    .map(([id, name]) => `<a href="#/phrases${id ? '/' + id : ''}" ${id === now ? 'aria-current="page"' : ''}>${name}</a>`).join('')}</nav>`;

// telefonon a fulsor oldalra gorgetheto: az aktiv ful latszodjon
function ShowTab(main) { const n = main.querySelector('.ph-tabs'), a = n.querySelector('[aria-current]'); n.scrollLeft = a.offsetLeft - n.offsetLeft - 40; }

// ---------- lista keresovel ----------
function List(box, items, saved, group) {
    let q = '', max = PAGE;
    box.innerHTML = `<div class="ph-tools"><input class="form-control" id="ph_q" type="search" placeholder="Keresés angolul vagy magyarul" aria-label="Keresés" autocapitalize="off"></div>${Filters()}
        <p class="ph-n" id="ph_n" aria-live="polite"></p><div id="ph_list"></div>`;
    const Draw = () => {
        const p = Plain(q.trim());
        // keresesnel minden szintet nezunk, kulonben egy C1-es szolas "nincs talalat" lenne
        const rows = items.filter(x => (p ? Plain(`${x.en} ${x.hu}`).includes(p) : Chosen(x)));
        const shown = rows.slice(0, max);
        document.getElementById('ph_n').textContent = `${rows.length} kifejezés${p ? ' minden szintről' : ''}`;
        let html = '';
        if (group && !p && !freq) {
            const by = new Map();
            for (const x of rows) { const v = x.en.split(' ')[0]; if (!by.has(v)) by.set(v, []); by.get(v).push(x); }
            const order = [...by.keys()].sort((a, b) => by.get(b).length - by.get(a).length);
            html = order.filter(v => baseVerb(v)).map(v => Group(v, by.get(v))).join('');
            const rest = order.filter(v => !baseVerb(v)).flatMap(v => by.get(v));
            if (rest.length) html += Group('', rest);
        } else html = (p || freq ? `<ul class="ph-list">${shown.map(x => Row(x, saved)).join('')}</ul>`
            : Object.keys(FREQ_NAMES).map(b => [b, shown.filter(x => x.freq === +b)]).filter(([, l]) => l.length)
                .map(([b, l]) => `<h2>${FREQ_NAMES[b]}<small>${rows.filter(x => x.freq === +b).length}</small></h2><ul class="ph-list">${l.map(x => Row(x, saved)).join('')}</ul>`).join(''))
            + (rows.length > max ? `<button class="btn btn-outline-secondary ph-more" id="ph_more">Még ${Math.min(PAGE, rows.length - max)} kifejezés</button>` : '');
        if (!rows.length) html = p
            ? `<div class="lp-box">Ez nincs a gyűjteményben. <button class="btn btn-lp mt-2 d-block" id="ph_add">Felveszem a sajátjaim közé</button></div>`
            : '<div class="lp-box">Ilyen kifejezés itt nincs. Válassz másik gyakoriságot vagy szintet!</div>';
        document.getElementById('ph_list').innerHTML = html;
        document.getElementById('ph_more')?.addEventListener('click', () => { max += PAGE; Draw(); });
        document.getElementById('ph_add')?.addEventListener('click', () => { wanted = q.trim(); location.hash = '#/phrases/mine'; });
    };
    const Group = (v, list) => `<details class="ph-group"><summary><span class="t">${v ? `<b class="lp-en" lang="en">${esc(v)}</b>` : '<b>További igék</b>'}
            <small class="lp-en" lang="en">${esc(list.slice(0, 5).map(x => (v ? x.en.slice(v.length + 1) : x.en)).join(', '))}${list.length > 5 ? '…' : ''}</small></span><span class="n">${list.length}</span></summary>
        <ul class="ph-list">${list.map(x => Row(x, saved)).join('')}</ul>${v ? `<a class="ph-link" href="#/base/${v}">A <b class="lp-en" lang="en">${esc(v)}</b> önálló jelentései</a>` : ''}</details>`;
    Draw();
    document.getElementById('ph_q').addEventListener('input', (e) => { q = e.target.value; max = PAGE; Draw(); });
    WireFilters(box, () => { max = PAGE; Draw(); });
}

export async function viewPhrases(main, arg) {
    if (arg === 'mine') return Mine(main);
    if (arg === 'quiz') return QuizPage(main);
    const kind = PHRASE_KINDS.find(k => k.id === arg && k.id !== 'verbs');
    setAiContext(`Kifejezések gyűjteménye${kind ? ': ' + kind.name : ''}`);
    Loading(main);
    const [items, saved] = await Promise.all([kind ? loadPhrases(kind.id) : loadAllPhrases(['talk', 'idioms', 'combos']), SavedKeys()]);
    main.innerHTML = `<div class="lp-page ph"><h1>Kifejezések</h1><p class="ph-lead">Mit jelent, mikor mondjuk, és hogyan hangzik egy mondatban.</p>${Tabs(kind ? kind.id : '')}<div id="ph_box"></div></div>`;
    Wire(main.querySelector('.ph'), (en) => items.find(p => p.en === en), saved);
    ShowTab(main);
    List(document.getElementById('ph_box'), items, saved);
}

// ---------- phrasal verbs, alapige szerint ----------
export async function viewPhrasal(main) {
    setAiContext('Phrasal verbs');
    Loading(main);
    const [items, saved] = await Promise.all([loadPhrases('verbs'), SavedKeys()]);
    main.innerHTML = `<div class="lp-page ph"><h1>Phrasal verbs</h1>
        <p class="ph-lead">Az ige marad, csak a kis szó cserélődik, és vele a jelentés. Koppints egy igére!</p>
        <div class="ph-eq lp-en" lang="en" aria-hidden="true">${[['up', 'felkel'], ['off', 'leszáll'], ['over', 'kihever']].map(([w, hu]) => `<div><span>get</span><i>+</i><b>${w}</b><i>=</i><span class="hu" lang="hu">${hu}</span></div>`).join('')}</div>
        <details class="ph-group"><summary><span class="t"><b>Mit jelentenek a kis szavak?</b><small>up, down, on, off, out…</small></span></summary>
            <p class="ph-pn">Nem mindig, de sokszor segítenek kitalálni a jelentést.</p>
            <dl class="ph-parts">${PARTICLES.map(([w, hu, ex]) => `<div><dt class="lp-en" lang="en">${w}</dt><dd>${hu}<small class="lp-en" lang="en">${ex}</small></dd></div>`).join('')}</dl></details>
        <div id="ph_box" class="mt-3"></div>
        <a class="btn btn-lp mt-3" href="#/phrases/quiz">Gyakorlás</a></div>`;
    Wire(main.querySelector('.ph'), (en) => items.find(p => p.en === en), saved);
    List(document.getElementById('ph_box'), items, saved, true);
}

// ---------- sokjelentesu alapigek ----------
export async function viewBase(main, arg) {
    const v = baseVerb(arg);
    if (!v) {
        setAiContext('Sokjelentésű igék');
        main.innerHTML = `<div class="lp-page ph"><h1>Sokjelentésű igék</h1>
            <p class="ph-lead">Húsz rövid ige, amely nélkül nincs középfok. Elöl a leggyakoribbak. Mindegyiknél az önálló jelentései, aztán a kis szavas változatai.</p>
            <ul class="ph-verbs">${BASE_VERBS.map(b => `<li><a href="#/base/${b.v1}"><b class="lp-en" lang="en">${b.v1}</b><span>${esc(b.senses.slice(0, 3).map(s => s.hu).join(', '))}</span></a></li>`).join('')}</ul></div>`;
        return;
    }
    setAiContext(`Sokjelentésű igék: ${v.v1}`);
    Loading(main);
    const Mine = (list) => list.filter(p => p.en.split(' ')[0] === v.v1);
    const [verbs, combos, saved] = await Promise.all([loadPhrases('verbs').then(Mine), loadPhrases('combos').then(Mine), SavedKeys()]);
    const i = BASE_VERBS.indexOf(v), next = BASE_VERBS[(i + 1) % BASE_VERBS.length];
    const forms = `${v.v1}, ${v.v2}, ${v.v3}`;
    main.innerHTML = `<div class="lp-page ph"><a class="ph-link" href="#/base"><i class="fa-solid fa-arrow-left me-1"></i>Minden ige</a>
        <h1 class="lp-en" lang="en">${v.v1}${SayBtn(forms)}</h1><p class="ph-forms lp-en" lang="en">${v.v1} – ${v.v2} – ${v.v3}</p>
        <p class="ph-lead">${Rich(v.core)}</p>
        <h2>Önálló jelentései</h2>
        <ol class="ph-senses">${v.senses.map(s => `<li><div><b>${esc(s.hu)}</b> ${levelBadge(s.level)}<p>${Rich(s.why)}</p></div>
            <p class="ph-ex"><span class="lp-en" lang="en">${esc(s.ex)}</span>${SayBtn(s.ex)}<br><span>${esc(s.exHu)}</span></p></li>`).join('')}</ol>
        ${verbs.length ? `<h2>Kis szavakkal: <span class="lp-en" lang="en">${v.v1} <em>…</em></span></h2><ul class="ph-list">${verbs.map(p => Row(p, saved)).join('')}</ul>` : ''}
        ${combos.length ? `<h2>Állandó kapcsolatai</h2><ul class="ph-list">${combos.map(p => Row(p, saved)).join('')}</ul>` : ''}
        <a class="btn btn-lp mt-3" href="#/base/${next.v1}">Következő: <span class="lp-en" lang="en">${next.v1}</span></a></div>`;
    Wire(main.querySelector('.ph'), (en) => [...verbs, ...combos].find(p => p.en === en), saved);
}

// ---------- sajat gyujtemeny ----------
async function Mine(main) {
    setAiContext('Saját kifejezéseim');
    Loading(main);
    const known = new Map((await loadAllPhrases()).map(p => [phraseKey(p.en), p]));
    // tobbszavas elemek; a "to go" vagy "a dog" csak egy szo
    const IsPhrase = (w) => w.replace(/^(to|a|an|the) /i, '').trim().includes(' ');
    let list = [];
    const Load = async () => { list = (await store.glossaryList()).filter(g => IsPhrase(g.word) || known.has(phraseKey(g.word))); };
    await Load();
    main.innerHTML = `<div class="lp-page ph"><h1>Kifejezések</h1><p class="ph-lead">Amit elmentettél, és amit te vettél fel. Mind benne van a szószedetedben és az ismétlésben is.</p>${Tabs('mine')}
        <form class="ph-form" id="ph_form"><label>Angol kifejezés<input class="form-control" name="word" required maxlength="80" autocapitalize="off" value="${esc(wanted)}"></label>
            <label>Jelentése magyarul${store.isDemo() ? '' : ' (üresen hagyva az AI írja be)'}<input class="form-control" name="meaning" maxlength="160" ${store.isDemo() ? 'required' : ''}></label>
            <button class="btn btn-lp">Felveszem</button></form>
        <div id="ph_mine"></div></div>`;
    ShowTab(main);
    wanted = '';
    const Draw = () => {
        const notes = Notes();
        document.getElementById('ph_mine').innerHTML = list.length ? `<div class="ph-minehead"><span class="ph-n">${list.length} kifejezés</span><a class="btn btn-ink" href="#/review">Ismétlés</a></div>
            <ul class="ph-list">${list.map(g => {
                const k = known.get(phraseKey(g.word)), why = k ? k.why : notes[phraseKey(g.word)];
                return `<li class="ph-row"><div class="ph-a"><h3 class="lp-en" lang="en">${k ? Title(k) : esc(g.word)}${SayBtn(g.word)}</h3><div class="lp-phon">${esc(g.phonetic)}</div><div class="ph-hu">${esc(g.meaning)}</div></div>
                    <div class="ph-b">${why ? `<p>${Rich(why)}</p>` : ''}${k && k.lit ? `<p class="ph-lit">Szó szerint: ${esc(k.lit)}</p>` : ''}
                    ${g.example ? `<p class="ph-ex"><span class="lp-en" lang="en">${esc(g.example)}</span>${SayBtn(g.example)}${k && k.ex === g.example ? `<br><span>${esc(k.exHu)}</span>` : ''}</p>` : ''}
                    ${!why && !store.isDemo() ? `<button class="ph-save" data-why="${esc(g.id)}"><i class="fa-solid fa-robot me-1"></i>Magyarázd el</button>` : ''}
                    <button class="ph-save" data-del="${esc(g.id)}"><i class="fa-solid fa-trash me-1"></i>Törlés</button></div></li>`;
            }).join('')}</ul>` : '<div class="lp-box">Még üres a gyűjteményed. Írj be fent egy kifejezést, amit hallottál vagy olvastál, vagy ments el egyet a listából a „Gyűjteménybe” gombbal.</div>';
    };
    Draw();
    const Ask = async (word) => {
        const r = await store.aiCall('word', { word });
        if (r.note) NoteSave(phraseKey(word), r.note);
        return r;
    };
    document.getElementById('ph_form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const f = e.target, btn = f.querySelector('button');
        const word = f.word.value.trim();
        let meaning = f.meaning.value.trim(), phonetic = phoneticHu(word).phon, example = '';
        if (!word) return;
        btn.disabled = true;
        const k = known.get(phraseKey(word));
        try {
            if (k) { meaning = meaning || k.hu; phonetic = k.ph; example = k.ex; }
            else if (!store.isDemo() && !meaning) {
                const r = await Ask(word);
                meaning = r.meaning || ''; phonetic = r.phonetic_hu || phonetic; example = r.example || '';
            }
            const { existed } = await store.glossaryAdd({ word, meaning, phonetic, example, source: 'saját kifejezés' });
            toast(existed ? 'Ez már benne van.' : 'Felvettem a gyűjteményedbe.');
            f.reset(); f.word.value = '';
            await Load(); Draw();
            document.dispatchEvent(new CustomEvent('lp:glossary-changed'));
        } catch (ex) { toast(ex.message, 4000); }
        btn.disabled = false;
    });
    main.querySelector('.ph').addEventListener('click', async (e) => {
        const say = e.target.closest('[data-say]');
        if (say) { speak(say.dataset.say); return; }
        const b = e.target.closest('[data-del], [data-why]');
        if (!b) return;
        const g = list.find(x => String(x.id) === (b.dataset.del || b.dataset.why));
        if (!g) return;
        b.disabled = true;
        try {
            if (b.dataset.del) {
                await store.glossaryRemove(g.id);
                list = list.filter(x => x !== g);
                document.dispatchEvent(new CustomEvent('lp:glossary-changed'));
            } else {
                b.textContent = 'Írom a magyarázatot…';
                const r = await Ask(g.word);
                if (!r.note) NoteSave(phraseKey(g.word), r.meaning || g.meaning);
            }
            Draw();
        } catch (ex) { toast(ex.message, 4000); Draw(); }
    });
}

// ---------- gyakorlas: 10 kerdes, valasz utan magyarazattal ----------
async function QuizPage(main) {
    setAiContext('Kifejezések gyakorlása');
    Loading(main);
    const [all, saved] = await Promise.all([loadAllPhrases(), SavedKeys()]);
    let kind = '';
    main.innerHTML = `<div class="lp-page ph"><h1>Kifejezések</h1>${Tabs('quiz')}
        <div class="ph-tools"><select class="form-select" id="ph_kind" aria-label="Miből kérdezzek?"><option value="">Minden kifejezésből</option>${PHRASE_KINDS.map(k => `<option value="${k.id}">${k.name}</option>`).join('')}</select></div>${Filters()}
        <div id="ph_quiz" data-noai></div></div>`;
    Wire(main.querySelector('.ph'), (en) => all.find(p => p.en === en), saved);
    ShowTab(main);
    const box = document.getElementById('ph_quiz');
    const Start = () => {
        const pool = all.filter(p => (!kind || p.kind === kind) && Chosen(p));
        if (pool.length < 4) { box.innerHTML = '<div class="lp-box">Ebből a válogatásból nem jön ki egy kör. Válassz másik gyakoriságot vagy szintet!</div>'; return; }
        const qs = Shuffle(pool).slice(0, 10);
        let i = 0, ok = 0;
        const wrong = [];
        const Show = () => {
            const p = qs[i], toEn = i % 2 === 1;    // felvaltva: angolbol a jelentes, magyar mondatbol az angol
            const F = (x) => (toEn ? x.en : x.hu);
            const same = pool.filter(x => x.kind === p.kind);
            const src = same.length >= 4 ? same : pool;
            const opts = Shuffle([F(p), ...[...new Set(Shuffle(src).filter(x => x.hu !== p.hu && phraseKey(x.en) !== phraseKey(p.en)).map(F))].filter(t => t !== F(p)).slice(0, 3)]);
            box.innerHTML = `<div class="lp-box ph-q" data-noword><p class="ph-n">${i + 1}. kérdés a ${qs.length}-ből</p>
                ${toEn ? `<p>Melyik illik ehhez a mondathoz?</p><h2>${esc(p.exHu)}</h2><p class="ph-lit">(${esc(p.hu)})</p>`
                    : `<p>Mit jelent?</p><h2 class="lp-en" lang="en">${Title(p)}${SayBtn(p.en)}</h2><p class="ph-lit lp-en" lang="en">${esc(p.ex)}</p>`}
                <div class="ph-opts">${opts.map(o => `<button data-o="${esc(o)}" ${toEn ? 'class="lp-en" lang="en"' : ''}>${esc(o)}</button>`).join('')}</div><div id="ph_fb" aria-live="polite"></div></div>`;
            box.querySelectorAll('[data-o]').forEach(b => b.addEventListener('click', () => {
                const good = b.dataset.o === F(p);
                box.querySelectorAll('[data-o]').forEach(x => { x.disabled = true; if (x.dataset.o === F(p)) x.classList.add('good'); });
                if (good) ok++; else { b.classList.add('bad'); wrong.push(p); }
                SrsMark(p, good);
                document.getElementById('ph_fb').innerHTML = `<p class="ph-res ${good ? 'good' : 'bad'}">${good ? 'Helyes!' : 'Nem ez az.'}</p><ul class="ph-list">${Row(p, saved)}</ul>
                    <button class="btn btn-lp" id="ph_next">${i + 1 < qs.length ? 'Következő' : 'Eredmény'}</button>`;
                const n = document.getElementById('ph_next');
                n.focus({ preventScroll: true });
                n.addEventListener('click', () => { i++; if (i < qs.length) Show(); else End(); });
            }));
        };
        const End = () => {
            logActivity('vocab', Math.max(3, ok));
            box.innerHTML = `<div class="lp-box ph-q"><h2>${ok} jó válasz a ${qs.length}-ből</h2>${wrong.length ? '<p>Ezeket érdemes elmenteni a gyűjteményedbe:</p>' : '<p>Hibátlan!</p>'}
                <ul class="ph-list">${wrong.map(p => Row(p, saved)).join('')}</ul><button class="btn btn-lp mt-3" id="ph_again">Új kör</button></div>`;
            document.getElementById('ph_again').addEventListener('click', Start);
        };
        Show();
    };
    document.getElementById('ph_kind').addEventListener('change', (e) => { kind = e.target.value; Start(); });
    WireFilters(main, Start);
    Start();
}
