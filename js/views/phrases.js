// Kifejezesek (#/phrases), phrasal verbs (#/phrasal) es sokjelentesu alapigek (#/base): jelentes, magyarazat, pelda.
// A sajat gyujtemeny (#/phrases/mine) a szoszedet tobbszavas elemeit mutatja, igy azok az ismetlesben is benne vannak.
import * as store from '../store.js';
import { esc, toast, speak, levelBadge } from '../ui.js';
import { setAiContext } from '../ai.js';
import { logActivity } from '../activity.js';
import { phoneticHu } from '../phonetic.js';
import { SrsMark } from './vocab.js';
import { PHRASE_KINDS, COMBO_GROUPS, phraseKey, loadPhrases, loadAllPhrases } from '../data/phrases/index.js';
import { FREQ_NAMES } from '../data/phrases/freq.js';
import { BASE_VERBS, PARTICLES } from '../data/phrases/base.js';
import { Rich, SayBtn, SaveBtn, SavedKeys, Wire } from './phrasekit.js';
import { Board, Item, Sense, byFreq } from './phraseboard.js';
import { askResume, dropPlace, keepPlace, savedPlace } from '../resume.js';
import { readJson, shuffle, writeJson } from '../util.js';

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

const Notes = () => readJson(NOTE_KEY) || {};
function NoteSave(k, note) { const all = Notes(); all[k] = note; writeJson(NOTE_KEY, all); }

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

const Loading = (main) => { main.innerHTML = '<div class="lp-page"><div class="text-muted p-4">Betöltés…</div></div>'; };
const Tabs = (now) => `<nav class="ph-tabs" aria-label="Kifejezések">${[...PHRASE_KINDS.filter(k => k.id !== 'verbs').map(k => [k.id, k.name]), ['mine', 'Saját gyűjteményem'], ['quiz', 'Gyakorlás']]
    .map(([id, name]) => `<a href="#/phrases${id ? '/' + id : ''}" ${id === now ? 'aria-current="page"' : ''}>${name}</a>`).join('')}</nav>`;

// telefonon a fulsor oldalra gorgetheto: az aktiv ful latszodjon
function ShowTab(main) { const n = main.querySelector('.ph-tabs'), a = n.querySelector('[aria-current]'); n.scrollLeft = a.offsetLeft - n.offsetLeft - 40; }

const AddOwn = (q) => { wanted = q; location.hash = '#/phrases/mine'; };

// ---------- fordulatok, szolasok, szokapcsolatok: egy ful egy gyakorisag ----------
export async function viewPhrases(main, arg, tab, key) {
    if (arg === 'mine') return Mine(main);
    if (arg === 'quiz') return QuizPage(main, tab);
    const kind = PHRASE_KINDS.find(k => k.id === arg && k.id !== 'verbs') || PHRASE_KINDS[0];
    Loading(main);
    const [all, saved] = await Promise.all([loadAllPhrases(['talk', 'idioms', 'combos']), SavedKeys()]);
    const items = all.map(p => Item(p));
    if (kind.id === 'combos') {
        const own = items.filter(x => x.p.kind === 'combos'), verb = own.filter(x => x.p.group === 'v'), First = (x) => x.en.split(' ')[0];
        const count = (v) => verb.filter(x => First(x) === v).length;
        // egy ful egy ige; ahol csak par kapcsolat van, azok kozosek
        const heads = [...new Set(verb.map(First))].filter(v => count(v) > 4).sort((a, b) => count(b) - count(a));
        const Tab = (id, label, list, quiz, lang) => ({ id, label, lang, quiz, walk: 'combos-' + id, groups: byFreq(list) });
        Board(main, { title: 'Kifejezések', lead: 'Rövid szókapcsolatok, amiket minden nap használsz. Tanuld őket egyben!', nav: Tabs(kind.id),
            rows: [{ name: 'Ige', show: true, tabs: [...heads.map(v => Tab(v, v, verb.filter(x => First(x) === v), v, 'en')), Tab('more', 'többi ige', verb.filter(x => !heads.includes(First(x))), 'g-v')] },
                { name: 'Más', show: true, tabs: ['p', 'd', 'n'].map(g => Tab('g-' + g, COMBO_GROUPS[g], own.filter(x => x.p.group === g), 'g-' + g)) }],
            base: '#/phrases/combos', tab, key, saved, search: items, onMissing: AddOwn });
        return ShowTab(main);
    }
    const tabs = Object.entries(FREQ_NAMES).map(([b, label]) => ({ id: b, label, quiz: kind.id, walk: `${kind.id}-${b}`, groups: [{ name: `${label}: ${kind.name.toLowerCase()}`, items: items.filter(x => x.p.kind === kind.id && x.freq === +b) }] }))
        .filter(t => t.groups[0].items.length);
    Board(main, { title: 'Kifejezések', lead: 'Koppints egyre, és látod, mikor mondjuk. Elöl a leggyakoribbak.', nav: Tabs(kind.id),
        rows: [{ name: 'Milyen gyakori?', show: true, tabs }], base: `#/phrases/${kind.id}`, tab, key, saved, search: items, onMissing: AddOwn });
    ShowTab(main);
}

// ---------- phrasal verbs es sokjelentesu igek: egy ful egy ige, minden, amit lehet vele ----------
async function VerbBoard(main, own, tab, key) {
    Loading(main);
    const [verbs, combos, saved] = await Promise.all([loadPhrases('verbs'), loadPhrases('combos'), SavedKeys()]);
    const First = (p) => p.en.split(' ')[0], En = (t) => `<span lang="en">${esc(t)}</span>`;
    const VerbTab = (v) => {
        const small = byFreq(verbs.filter(p => First(p) === v.v1).map(p => Item(p))).map(g => ({ ...g, html: `${En(v.v1)} + kis szó <small>${g.name.toLowerCase()}</small>` }));
        const alone = { html: `${En(v.v1)} önállóan`, items: v.senses.map((s, i) => Sense(v.v1, s, i)) };
        const set = { html: 'Állandó kapcsolatai', items: combos.filter(p => First(p) === v.v1).map(p => Item(p)) };
        return { id: v.v1, label: v.v1, lang: 'en', quiz: v.v1, walk: own ? '' : v.v1, lead: `*${v.v1} – ${v.v2} – ${v.v3}* ${v.core}`, groups: (own ? [alone, ...small, set] : [...small, alone, set]).filter(g => g.items.length) };
    };
    const count = (v) => verbs.filter(p => First(p) === v.v1).length;
    const search = [...verbs, ...combos.filter(p => BASE_VERBS.some(v => v.v1 === First(p)))].map(p => Item(p));
    if (own) return Board(main, { title: 'Sokjelentésű igék', lead: 'Húsz rövid ige, amely nélkül nincs középfok. Válassz egyet, és egyszerre látod, mi mindent jelent.',
        rows: [{ name: 'Ige', tabs: BASE_VERBS.map(VerbTab) }], base: '#/base', tab, key, saved, search, onMissing: AddOwn });
    const main20 = BASE_VERBS.filter(count).sort((a, b) => count(b) - count(a));
    const rest = verbs.filter(p => !BASE_VERBS.some(v => v.v1 === First(p)));
    const More = (id, label, list) => ({ id, label, quiz: 'verbs', walk: id, groups: byFreq(list.map(p => Item(p))) });
    const Small = ([w, hu]) => ({ id: w, label: w, lang: 'en', quiz: w, walk: w, lead: `*${w}*: ${hu}. Nem mindig, de sokszor segít kitalálni a jelentést.`, groups: byFreq(verbs.filter(p => p.en.split(' ')[1] === w).map(p => Item(p, 'verb'))) });
    Board(main, { title: 'Phrasal verbs', lead: 'Az ige marad, csak a kis szó cserélődik, és vele a jelentés.',
        rows: [{ name: 'Ige', show: true, tabs: [...main20.map(VerbTab), More('more', 'többi, gyakori', rest.filter(p => p.freq < 3)), More('rare', 'többi, ritkább', rest.filter(p => p.freq > 2))] },
            { name: 'Kis szó', show: true, tabs: PARTICLES.map(Small) }], base: '#/phrasal', tab, key, saved, search, onMissing: AddOwn });
}
export const viewPhrasal = (main, tab, key) => VerbBoard(main, false, tab, key);
export const viewBase = (main, tab, key) => VerbBoard(main, true, tab, key);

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
    main.innerHTML = `<div class="lp-page ph"><h1>Kifejezések</h1><p class="ph-lead">Amit elmentettél, és amit te vettél fel. Mind benne van a szótárfüzetedben és az ismétlésben is.</p>${Tabs('mine')}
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
// word: egy ige vagy kis szo (get, up), egy szokapcsolat-csoport (g-d), vagy egy csoport neve; ures = minden
async function QuizPage(main, word = '') {
    setAiContext('Kifejezések gyakorlása');
    Loading(main);
    const [all, saved] = await Promise.all([loadAllPhrases(), SavedKeys()]);
    let kind = PHRASE_KINDS.some(k => k.id === word) ? word : '';
    if (kind) word = '';
    const grp = COMBO_GROUPS[word.slice(2)] && word.startsWith('g-') ? word.slice(2) : '';
    const About = (p) => grp ? p.group === grp : p.en.split(' ')[0] === word || (p.kind === 'verbs' && p.en.split(' ').includes(word));
    if (!all.some(About)) word = '';
    const own = word;
    main.innerHTML = `<div class="lp-page ph"><h1>Kifejezések</h1>${Tabs('quiz')}
        <div class="ph-tools"><select class="form-select" id="ph_kind" aria-label="Miből kérdezzek?">${word ? `<option value="word">Csak ebből: ${esc(COMBO_GROUPS[grp] || word)}</option>` : ''}<option value="" ${word ? '' : 'selected'}>Minden kifejezésből</option>${PHRASE_KINDS.map(k => `<option value="${k.id}" ${k.id === kind ? 'selected' : ''}>${k.name}</option>`).join('')}</select></div><div id="ph_filt">${Filters()}</div>
        <div id="ph_quiz" data-noai></div></div>`;
    Wire(main.querySelector('.ph'), (en) => all.find(p => p.en === en), saved);
    ShowTab(main);
    const box = document.getElementById('ph_quiz');
    const placeId = 'phrases:' + (word || kind || 'all'), PhraseId = (p) => p.kind + '|' + p.en;
    // old: a felbehagyott kor (csak az oldal megnyitasakor)
    const Start = (old = null) => {
        const pool = all.filter(p => (word ? About(p) : (!kind || p.kind === kind) && Chosen(p)));
        document.getElementById('ph_filt').hidden = !!word;
        if (!word && pool.length < 4) { box.innerHTML = '<div class="lp-box">Ebből a válogatásból nem jön ki egy kör. Válassz másik gyakoriságot vagy szintet!</div>'; return; }
        const Find = (id) => all.find(p => PhraseId(p) === id), oldQs = (old?.qs || []).map(Find).filter(Boolean), resumed = oldQs.length === old?.qs?.length;
        const qs = resumed ? oldQs : shuffle(pool).slice(0, 10);
        let i = resumed ? old.i : 0, ok = resumed ? old.ok : 0;
        const wrong = resumed ? old.wrong.map(Find).filter(Boolean) : [];
        const Show = () => {
            const p = qs[i], toEn = i % 2 === 1;    // felvaltva: angolbol a jelentes, magyar mondatbol az angol
            const F = (x) => (toEn ? x.en : x.hu);
            const same = pool.filter(x => x.kind === p.kind);
            const src = same.length >= 4 ? same : word ? all.filter(x => x.kind === p.kind) : pool;
            const opts = shuffle([F(p), ...[...new Set(shuffle(src).filter(x => x.hu !== p.hu && phraseKey(x.en) !== phraseKey(p.en)).map(F))].filter(t => t !== F(p)).slice(0, 3)]);
            box.innerHTML = `<div class="lp-box ph-q" data-noword><p class="ph-n">${i + 1}. kérdés a ${qs.length}-ből</p>
                ${toEn ? `<p>Melyik illik ehhez a mondathoz?</p><h2>${esc(p.exHu)}</h2><p class="ph-lit">(${esc(p.hu)})</p>`
                    : `<p>Mit jelent?</p><h2 class="lp-en" lang="en">${Title(p)}${SayBtn(p.en)}</h2><p class="ph-lit lp-en" lang="en">${esc(p.ex)}</p>`}
                <div class="ph-opts">${opts.map(o => `<button data-o="${esc(o)}" ${toEn ? 'class="lp-en" lang="en"' : ''}>${esc(o)}</button>`).join('')}</div><div id="ph_fb" aria-live="polite"></div></div>`;
            box.querySelectorAll('[data-o]').forEach(b => b.addEventListener('click', () => {
                const good = b.dataset.o === F(p);
                box.querySelectorAll('[data-o]').forEach(x => { x.disabled = true; if (x.dataset.o === F(p)) x.classList.add('good'); });
                if (good) ok++; else { b.classList.add('bad'); wrong.push(p); }
                SrsMark(p, good);
                if (i + 1 < qs.length) keepPlace(placeId, { qs: qs.map(PhraseId), i: i + 1, ok, wrong: wrong.map(PhraseId) }); else dropPlace(placeId);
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
            document.getElementById('ph_again').addEventListener('click', () => Start());
        };
        Show();
        if (resumed) askResume(box.firstElementChild, { where: `${i + 1}. kérdés, összesen ${qs.length}`, again: () => { dropPlace(placeId); Start(); } });
    };
    document.getElementById('ph_kind').addEventListener('change', (e) => { word = e.target.value === 'word' ? own : ''; kind = word ? '' : e.target.value; Start(); });
    WireFilters(main, () => Start());
    Start(savedPlace(placeId));
}
