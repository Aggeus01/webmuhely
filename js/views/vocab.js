// Tematikus szokincs (#/vocab): temak A1-C1, a leggyakoribb szavak kiemelve (#/vocab/top, vocabtop.js), szavak magyar jelentessel, magyaros kiejtessel, peldamondattal.
// Gyakorlo modok: szokartya, jelentes valasztas (angol->magyar, magyar->angol), hallas utan, helyesiras,
// diktalas, emoji parositas, hianyzo szo mondatban, ellentetek, vegyes temakviz. Idozitett ismetles a keszuleken
// (lp_vocab_srs), es egy gombbal az egesz tema a sajat szoszedetbe teheto.
import * as store from '../store.js';
import { esc, toast, norm, speak, levelBadge } from '../ui.js';
import { setAiContext } from '../ai.js';
import { logActivity } from '../activity.js';
import { gameEvent } from '../cup.js';
import { nextReview } from '../srs.js';
import { VOCAB_GROUPS, VOCAB_TOPICS, VOCAB_LEVELS, topicById, topicTotal, vocabTotal, loadTopic, loadAll } from '../data/vocab/index.js';
import { topicMarks, topicMarkCounts } from '../data/vocab/top/index.js';
import { askResume, dropPlace, keepPlace, savedPlace } from '../resume.js';
import { readJson, shuffle, writeJson } from '../util.js';

// ---------- ismetles a keszuleken ----------
const SRS_KEY = 'lp_vocab_srs';
const LV_KEY = 'lp_vocab_lv';
const KNOWN_BOX = 3;        // innentol szamit megtanultnak egy szo
const SrsAll = () => readJson(SRS_KEY) || {};
const SrsSave = (all) => writeJson(SRS_KEY, all);
const Key = (w) => w.topic + ':' + w.en.toLowerCase();
// az allapotban a szo is benne van, igy az ismetles a tema betoltese nelkul is megy
function SrsPut(w, nx) {
    const all = SrsAll();
    all[Key(w)] = { b: nx.box, d: nx.due_at, w: { en: w.en, hu: w.hu, ph: w.ph, level: w.level, emoji: w.emoji, ex: w.ex, opp: w.opp, topic: w.topic } };
    SrsSave(all);
}
export const SrsOf = (w) => SrsAll()[Key(w)];
export function SrsMark(w, ok) { SrsPut(w, nextReview(SrsOf(w)?.b || 0, ok)); }
// „ezt mar tudom”: nem kell vegigkerdezni, de ket het mulva egyszer visszakerdezzuk. on = false: megis tanulni akarja
export function SrsKnown(w, on) {
    if (on) SrsPut(w, nextReview(KNOWN_BOX, true));
    else { const all = SrsAll(); delete all[Key(w)]; SrsSave(all); }
}
export const wordProgress = () => Object.values(SrsAll()).filter(s => s.w);
export function DueWords() {
    const now = new Date();
    return Object.values(SrsAll()).filter(s => s.w && new Date(s.d) <= now).map(s => s.w);
}
function TopicStats(topicId) {
    let seen = 0, known = 0;
    for (const [k, s] of Object.entries(SrsAll())) if (k.startsWith(topicId + ':')) { seen++; if (s.b >= KNOWN_BOX) known++; }
    return { seen, known };
}

const MODES = [
    { id: 'cards', name: 'Szókártya', icon: 'fa-clone', hu: 'Fordítsd meg a kártyát, és mondd meg őszintén, tudtad-e.' },
    { id: 'choose', name: 'Mit jelent?', icon: 'fa-list-check', hu: 'Angol szó, négy magyar jelentés közül választasz.' },
    { id: 'reverse', name: 'Hogy mondják angolul?', icon: 'fa-arrow-right-arrow-left', hu: 'Magyar szó, a jó angolt keresed.' },
    { id: 'listen', name: 'Hallás után', icon: 'fa-headphones', hu: 'Csak meghallgatod a szót, és kiválasztod a jelentését.' },
    { id: 'spell', name: 'Helyesírás', icon: 'fa-keyboard', hu: 'Magyarul látod, angolul írod be.' },
    { id: 'dict', name: 'Diktálás', icon: 'fa-ear-listen', hu: 'Meghallgatod, és leírod angolul.' },
    { id: 'emoji', name: 'Képes párosítás', icon: 'fa-icons', hu: 'Melyik szó illik a képhez?' },
    { id: 'gap', name: 'Hiányzó szó', icon: 'fa-i-cursor', hu: 'Egy mondatból kimaradt a szó: melyik illik bele?' },
    { id: 'opp', name: 'Ellentétek', icon: 'fa-scale-balanced', hu: 'Mi a szó ellentéte? (big → small)' },
    { id: 'quiz', name: 'Témakvíz', icon: 'fa-trophy', hu: '15 vegyes kérdés a témából, a végén pontszám.' },
];

const Pick = (a, n) => shuffle(a).slice(0, n);
const ReEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// a szo (vagy ragozott alakja) a peldamondatban: visszaadja a mondatot kihagyott szoval, vagy null-t
export function Blank(w) {
    if (!w.ex) return null;
    const base = w.en.replace(/^(to|a|an|the) /i, '');
    let re = new RegExp(`\\b${ReEsc(base)}(s|es|ed|d|ing|er|est)?\\b`, 'i');
    if (!re.test(w.ex) && base.length > 3 && !base.includes(' ')) re = new RegExp(`\\b${ReEsc(base.replace(/(e|y)$/, ''))}[a-z]*\\b`, 'i');
    const m = w.ex.match(re);
    if (!m) return null;
    return { text: w.ex.replace(m[0], '_____'), hit: m[0] };
}

// ---------- lap ----------
export async function viewVocab(main, arg) {
    if (!arg) return Picker(main);
    const level = VOCAB_LEVELS.find(l => l.toLowerCase() === arg);     // #/vocab/b2: a temak rogton erre a szintre szurve
    if (level) { localStorage.setItem(LV_KEY, level); return Picker(main); }
    if (/^top(-\d+)?$/.test(arg)) {
        const { viewTopWords, viewTopPack } = await import('./vocabtop.js');
        return arg === 'top' ? viewTopWords(main) : viewTopPack(main, Number(arg.slice(4)));
    }
    if (arg === 'review') {
        const pool = DueWords();
        return TopicPage(main, { id: 'review', name: 'Esedékes szavak', emoji: '🔁' }, pool, { review: true });
    }
    if (arg === 'mix') {
        main.innerHTML = '<div class="lp-page"><div class="text-muted p-4">Szavak betöltése…</div></div>';
        return TopicPage(main, { id: 'mix', name: 'Minden téma vegyesen', emoji: '🌈' }, await loadAll(), { mix: true });
    }
    const t = topicById(arg);
    if (!t) return Picker(main);
    main.innerHTML = '<div class="lp-page"><div class="text-muted p-4">Szavak betöltése…</div></div>';
    let words = [];
    try { words = await loadTopic(t.id); } catch (e) { main.innerHTML = `<div class="lp-page"><div class="lp-tip">Ez a téma most nem tölthető be. ${esc(e.message)}</div></div>`; return; }
    const marks = await topicMarks(t.id).catch(() => new Map());
    for (const w of words) w.step = marks.get(w.en.toLowerCase());
    // elol a gyakori szavak, a leggyakoribb lepcsovel kezdve
    return TopicPage(main, t, [...words].sort((a, b) => (a.step ?? 9) - (b.step ?? 9)), { important: words.filter(isImportant).length });
}
// a 3000 legfontosabb szo egyike (js/data/vocab/top/)
const isImportant = (w) => w.step !== undefined;

async function Picker(main) {
    setAiContext('Tematikus szókincs');
    const due = DueWords().length;
    const total = vocabTotal();
    const lvl = localStorage.getItem(LV_KEY) || '';
    main.innerHTML = `<div class="lp-page" style="max-width:1100px">
        <div class="lp-section-title"><i class="fa-solid fa-shapes"></i>Szavak témánként <span class="badge text-bg-secondary">${total.toLocaleString('hu-HU')}</span></div>
        <a class="vt-offer" href="#/quick"><i class="fa-solid fa-star"></i><span><b>Mit tanulj meg először?</b>
            Nem kell mindet tudnod. Mondd meg, napi hány szóra van időd, és sorban adjuk a középfokig kellő szavakat, mondatokban.</span><i class="fa-solid fa-arrow-right"></i></a>
        <div class="lp-box mb-3">
            <div class="small text-muted mb-2">Minden témában a szavak magyar jelentéssel, magyaros kiejtéssel (pl. you = JÚ) és példamondattal.
            Válassz témát, gyakorolj 10 féle módon, és amit megtanultál, a program a megfelelő időben újra kikérdezi.
            Tájékoztatásul: a C1-es szinthez nagyjából 8–10 ezer szó kell (A1 kb. 600, A2 1500, B1 2500, B2 4000).</div>
            <div class="d-flex flex-wrap gap-2 align-items-center">
                <a class="btn btn-lp" href="#/vocab/review"><i class="fa-solid fa-repeat me-1"></i>Esedékes ismétlés <span class="badge text-bg-light">${due}</span></a>
                <a class="btn btn-ink" href="#/vocab/mix"><i class="fa-solid fa-shuffle me-1"></i>Vegyesen minden témából</a>
                <div class="btn-group btn-group-sm ms-md-auto" id="lp_vlv">
                    <button class="btn btn-outline-secondary ${!lvl ? 'active' : ''}" data-l="">Minden szint</button>
                    ${VOCAB_LEVELS.map(l => `<button class="btn btn-outline-secondary ${lvl === l ? 'active' : ''}" data-l="${l}">${l}</button>`).join('')}
                </div>
            </div>
        </div>
        <div id="lp_vgrid"></div></div>`;
    const important = await topicMarkCounts().catch(() => ({}));
    if (!document.getElementById('lp_vgrid')) return;       // kozben ellepett
    const Draw = (lv) => {
        document.getElementById('lp_vgrid').innerHTML = VOCAB_GROUPS.map(g => `<h3 class="h6 mt-3 mb-2" style="font-weight:700">${esc(g.group)}</h3>
            <div class="lp-tiles">${g.items.map(i => {
                const t = VOCAB_TOPICS.find(x => x.id === i.id);
                const n = lv ? (t.counts[lv] || 0) : topicTotal(t);
                const st = TopicStats(t.id);
                const levels = VOCAB_LEVELS.filter(l => t.counts[l]).map(l => `<span class="lp-level ${l}">${l} ${t.counts[l]}</span>`).join(' ');
                return `<a class="lp-tile ${n ? '' : 'opacity-50'}" href="#/vocab/${t.id}${lv ? '?' + lv : ''}">
                    <div class="d-flex align-items-center gap-2"><span style="font-size:28px">${t.emoji}</span><b>${esc(t.name)}</b></div>
                    <div class="small text-muted mt-1">${n} szó${lv ? ' (' + lv + ')' : ''}${important[t.id] ? `, a témában <b class="vt-mark">${important[t.id]} gyakori</b>` : ''}</div>
                    <div class="small mt-1 d-flex flex-wrap gap-1">${levels || '<span class="text-muted">hamarosan</span>'}</div>
                    ${st.seen ? `<div class="small mt-2"><i class="fa-solid fa-seedling me-1 text-success"></i>${st.seen} gyakorolt, ${st.known} megy már jól</div>` : ''}</a>`;
            }).join('')}</div>`).join('');
    };
    Draw(lvl);
    main.querySelectorAll('#lp_vlv [data-l]').forEach(b => b.addEventListener('click', () => {
        localStorage.setItem(LV_KEY, b.dataset.l);
        main.querySelectorAll('#lp_vlv [data-l]').forEach(x => x.classList.toggle('active', x === b));
        Draw(b.dataset.l);
    }));
}

// opt: review | mix (gyujtooldalak), important: hany gyakori szo van a temaban, back es next: hivatkozas { href, label },
//      tick: kipipalhato, amit mar tud
export function TopicPage(main, t, words, opt) {
    setAiContext(`Szavak témánként: ${t.name}`);
    const hashLv = (location.hash.split('?')[1] || '').toUpperCase();
    let lv = VOCAB_LEVELS.includes(hashLv) ? hashLv : (opt.mix ? (localStorage.getItem(LV_KEY) || '') : '');
    let q = '', onlyImportant = false;
    const has = VOCAB_LEVELS.filter(l => words.some(w => w.level === l));
    main.innerHTML = `<div class="lp-page" style="max-width:1000px">
        <a href="${opt.back?.href || '#/vocab'}" class="small text-muted"><i class="fa-solid fa-arrow-left me-1"></i>${opt.back?.label || 'Minden téma'}</a>
        <div class="lp-section-title mt-2"><span style="font-size:26px" class="me-2">${t.emoji}</span>${esc(t.name)} <span class="badge text-bg-secondary" id="lp_vn"></span></div>
        <div class="lp-box mb-3">
            ${has.length > 1 ? `<div class="btn-group btn-group-sm mb-3 flex-wrap" id="lp_vtlv">
                <button class="btn btn-outline-secondary ${!lv ? 'active' : ''}" data-l="">Mind</button>
                ${has.map(l => `<button class="btn btn-outline-secondary ${lv === l ? 'active' : ''}" data-l="${l}">${l}</button>`).join('')}</div>` : ''}
            ${opt.important ? `<label class="vt-only"><input type="checkbox" class="form-check-input" id="lp_vtop"><span><b>Csak a gyakori szavak (${opt.important})</b><small>Ezeket tanuld meg, a többi ráér.</small></span></label>` : ''}
            ${opt.tick ? '<p class="vt-tip">Pipáld ki lent, amit már tudsz. A gyakorlás a többiből kérdez.</p>' : ''}
            <div class="lp-tiles" style="grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:10px" id="lp_vmodes"></div>
            <div id="lp_vplay" class="mt-3"></div>
        </div>
        <div class="lp-box">
            <div class="d-flex flex-wrap gap-2 mb-2 align-items-center">
                <input class="form-control form-control-sm" style="max-width:220px" id="lp_vq" placeholder="Keresés…" autocapitalize="off">
                ${opt.review ? '' : '<button class="btn btn-sm btn-outline-secondary ms-auto" id="lp_vglo"><i class="fa-solid fa-book me-1"></i>Mind a szótárfüzetembe</button>'}
            </div>
            <div class="table-responsive"><table class="table table-sm lp-table align-middle"><thead><tr><th></th><th>Szó</th><th>Kiejtés</th><th>Jelentés</th><th class="d-none d-md-table-cell">Példa</th><th>Szint</th>${opt.tick ? '<th>Tudom</th>' : ''}</tr></thead>
            <tbody id="lp_vlist"></tbody></table></div>
        </div>
        ${opt.next ? `<a class="btn btn-ink mt-3" href="${opt.next.href}">${opt.next.label} <i class="fa-solid fa-arrow-right ms-1"></i></a>` : ''}</div>`;
    const Pool = () => words.filter(w => (!lv || w.level === lv) && (!onlyImportant || isImportant(w)));
    // kipipalt szot nem kerdezunk, amig van mas
    const PracticePool = () => {
        const open = opt.tick ? Pool().filter(w => !(SrsOf(w)?.b >= KNOWN_BOX)) : Pool();
        return open.length >= 4 ? open : Pool();
    };
    const DrawModes = () => {
        const pool = Pool();
        const n = { emoji: pool.filter(w => w.emoji).length, gap: pool.filter(Blank).length, opp: pool.filter(w => w.opp).length };
        document.getElementById('lp_vmodes').innerHTML = MODES.map(m => {
            const off = pool.length < 2 || (m.id in n && n[m.id] < 2);
            return `<button class="lp-tile text-start ${off ? 'opacity-50' : ''}" style="padding:12px" data-m="${m.id}" ${off ? 'disabled' : ''} title="${esc(m.hu)}">
                <i class="fa-solid ${m.icon} me-1 text-danger"></i><b>${esc(m.name)}</b><div class="small text-muted">${esc(m.hu)}</div></button>`;
        }).join('');
    };
    const DrawList = () => {
        const rows = Pool().filter(w => !q || w.en.toLowerCase().includes(q) || w.hu.toLowerCase().includes(q));
        document.getElementById('lp_vn').textContent = Pool().length;
        document.getElementById('lp_vlist').innerHTML = rows.slice(0, 600).map((w, i) => {
            const s = SrsOf(w);
            const dot = !s ? '' : s.b >= KNOWN_BOX ? '<i class="fa-solid fa-circle-check text-success ms-1" title="Jól megy"></i>' : '<i class="fa-solid fa-seedling text-warning ms-1" title="Gyakorolt"></i>';
            return `<tr><td style="font-size:20px">${w.emoji}</td>
                <td class="text-nowrap"><b class="lp-en">${esc(w.en)}</b> <button class="btn btn-sm btn-link p-0" data-say="${esc(w.en)}"><i class="fa-solid fa-volume-high"></i></button>${dot}${opt.important && isImportant(w) ? ' <span class="vt-mark">gyakori</span>' : ''}</td>
                <td class="lp-phon">${esc(w.ph)}</td><td>${esc(w.hu)}${w.opp ? `<div class="small text-muted">ellentéte: <span class="lp-en">${esc(w.opp)}</span></div>` : ''}</td>
                <td class="d-none d-md-table-cell small text-muted lp-en">${esc(w.ex)} ${w.ex ? `<button class="btn btn-sm btn-link p-0" data-say="${esc(w.ex)}"><i class="fa-solid fa-volume-low"></i></button>` : ''}</td>
                <td>${levelBadge(w.level)}</td>${opt.tick ? `<td><input type="checkbox" class="form-check-input vt-tick" data-known="${esc(w.en)}" aria-label="${esc(w.en)}: már tudom" ${s?.b >= KNOWN_BOX ? 'checked' : ''}></td>` : ''}</tr>`;
        }).join('') || `<tr><td colspan="6" class="text-muted p-3">${opt.review ? 'Most nincs esedékes szó. Gyakorolj egy témát, és a program szól, mikor kell ismételni.' : 'Nincs találat.'}</td></tr>`;
    };
    const StopPlay = () => { gameEvent('vocab', 'stop'); document.getElementById('lp_vplay').innerHTML = ''; };
    DrawModes(); DrawList();
    const placeId = 'vocab:' + t.id, old = savedPlace(placeId), known = old && new Set(words.map(Key));
    if (old && [...old.qs.map(q => q[1]), ...old.wrong].every(k => known.has(k))) {
        const play = document.getElementById('lp_vplay');
        askResume(document.getElementById('lp_vmodes'), { where: `${MODES.find(m => m.id === old.mode).name}, ${old.i + 1} / ${old.qs.length}`,
            go: () => { Play(play, old.mode, Pool(), words, () => DrawList(), placeId, old); play.scrollIntoView({ behavior: 'smooth', block: 'start' }); },
            again: () => { dropPlace(placeId); Play(play, old.mode, PracticePool(), words, () => DrawList(), placeId); play.scrollIntoView({ behavior: 'smooth', block: 'start' }); } });
    }
    main.querySelector('.lp-page').addEventListener('click', (e) => { const b = e.target.closest('[data-say]'); if (b) speak(b.dataset.say); });
    document.getElementById('lp_vlist').addEventListener('change', (e) => {
        if (!e.target.dataset.known) return;
        SrsKnown(words.find(w => w.en === e.target.dataset.known), e.target.checked);
        DrawList();
    });
    document.getElementById('lp_vtop')?.addEventListener('change', (e) => {
        onlyImportant = e.target.checked;
        DrawModes(); DrawList(); StopPlay();
    });
    document.getElementById('lp_vq').addEventListener('input', (e) => { q = e.target.value.toLowerCase().trim(); DrawList(); });
    main.querySelectorAll('#lp_vtlv [data-l]').forEach(b => b.addEventListener('click', () => {
        lv = b.dataset.l;
        main.querySelectorAll('#lp_vtlv [data-l]').forEach(x => x.classList.toggle('active', x === b));
        DrawModes(); DrawList(); StopPlay();
    }));
    document.getElementById('lp_vmodes').addEventListener('click', (e) => {
        const b = e.target.closest('[data-m]');
        if (!b || b.disabled) return;
        Play(document.getElementById('lp_vplay'), b.dataset.m, PracticePool(), words, () => DrawList(), placeId);
        document.getElementById('lp_vplay').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    const glo = document.getElementById('lp_vglo');
    if (glo) glo.addEventListener('click', async () => {
        const pool = Pool();
        if (!confirmAdd(pool.length)) return;
        glo.disabled = true;
        try {
            const have = new Set((await store.glossaryList()).map(g => g.word));
            const todo = pool.filter(w => !have.has(w.en.toLowerCase()));
            let n = 0;
            for (const w of todo) {
                await store.glossaryAdd({ word: w.en, meaning: w.hu, phonetic: w.ph, example: w.ex, source: 'téma: ' + t.name });
                n++;
                if (n % 10 === 0) glo.innerHTML = `<i class="fa-solid fa-spinner fa-spin me-1"></i>${n} / ${todo.length}`;
            }
            toast(n ? `${n} új szó került a szótárfüzetedbe.` : 'Ezek a szavak már mind benne vannak.');
            document.dispatchEvent(new CustomEvent('lp:glossary-changed'));
        } catch (ex) { toast(ex.message); }
        glo.disabled = false;
        glo.innerHTML = '<i class="fa-solid fa-book me-1"></i>Mind a szótárfüzetembe';
    });
}

function confirmAdd(n) {
    if (n <= 80) return true;
    return window.confirm(`${n} szót teszel a szótárfüzetedbe. Biztosan? (Tipp: előbb válassz szintet.)`);
}

// ---------- gyakorlas ----------
// old: egy felbehagyott kor kerdesei, [mod, szo] parok; ezekbol ugyanazok a kerdesek allnak ossze
function Questions(mode, pool, all, old = null) {
    const N = mode === 'quiz' ? 15 : 10;
    const others = (w, f, n = 3) => {
        const src = pool.length >= 6 ? pool : all;
        const vals = [...new Set(src.filter(x => x !== w && f(x) && f(x) !== f(w)).map(f))];
        return Pick(vals, n);
    };
    const MC = (w, prompt, right, wrongs, extra = {}) => ({ type: 'mc', w, prompt, opts: shuffle([{ t: right, ok: true }, ...wrongs.map(t => ({ t, ok: false }))]), ...extra });
    const Head = (w, showEn = true) => `<div class="lp-vword">${w.emoji ? `<span class="lp-vemoji">${w.emoji}</span>` : ''}${showEn ? `<div><b class="lp-en">${esc(w.en)}</b> <button class="btn btn-sm btn-link p-0" data-say="${esc(w.en)}"><i class="fa-solid fa-volume-high"></i></button><div class="lp-phon small">${esc(w.ph)}</div></div>` : ''}</div>`;
    const make = {
        cards: (w) => ({ type: 'card', w }),
        choose: (w) => MC(w, Head(w) + '<div class="small text-muted">Mit jelent?</div>', w.hu, others(w, x => x.hu)),
        reverse: (w) => MC(w, `<div class="lp-vword"><b style="font-size:22px">${esc(w.hu)}</b></div><div class="small text-muted">Hogy mondják angolul?</div>`, w.en, others(w, x => x.en), { en: true }),
        listen: (w) => MC(w, `<div class="lp-vword"><button class="btn btn-ink btn-lg" data-say="${esc(w.en)}"><i class="fa-solid fa-volume-high me-1"></i>Meghallgatom újra</button></div><div class="small text-muted">Mit hallasz? Válaszd ki a jelentését.</div>`, w.hu, others(w, x => x.hu), { auto: w.en }),
        spell: (w) => ({ type: 'type', w, prompt: `<div class="lp-vword">${w.emoji ? `<span class="lp-vemoji">${w.emoji}</span>` : ''}<b style="font-size:22px">${esc(w.hu)}</b></div><div class="small text-muted">Írd be angolul. Ha elakadsz, a hangszóró súg.</div><button class="btn btn-sm btn-outline-secondary mt-1" data-say="${esc(w.en)}"><i class="fa-solid fa-volume-high me-1"></i>Súgás</button>` }),
        dict: (w) => ({ type: 'type', w, auto: w.en, prompt: `<div class="lp-vword"><button class="btn btn-ink btn-lg" data-say="${esc(w.en)}"><i class="fa-solid fa-volume-high me-1"></i>Meghallgatom újra</button></div><div class="small text-muted">Írd le, amit hallasz.</div>` }),
        emoji: (w) => MC(w, `<div class="lp-vword"><span class="lp-vemoji" style="font-size:64px">${w.emoji}</span></div><div class="small text-muted">Melyik szó illik a képhez?</div>`, w.en, others(w, x => x.emoji ? x.en : ''), { en: true }),
        gap: (w) => { const b = Blank(w); return MC(w, `<div class="lp-vword"><span class="lp-en" style="font-size:19px">${esc(b.text)}</span></div><div class="small text-muted">Melyik szó hiányzik?</div>`, b.hit, others(w, x => x.en).map(x => x), { en: true, after: w.ex }); },
        opp: (w) => MC(w, Head(w) + '<div class="small text-muted">Mi az ellentéte?</div>', w.opp, others(w, x => x.opp || x.en).filter(x => x.toLowerCase() !== w.en.toLowerCase()), { en: true }),
    };
    const fit = { emoji: (w) => !!w.emoji, gap: (w) => !!Blank(w), opp: (w) => !!w.opp };
    // eloszor az esedekes es meg nem gyakorolt szavak, aztan a tobbi
    const Build = (kind, w) => ({ ...make[kind](w), kind });
    if (old) return old.map(([kind, w]) => Build(kind, w));
    const Rank = (list) => shuffle(list).sort((a, b) => Score(a) - Score(b));
    const Score = (w) => { const s = SrsOf(w); if (!s) return isImportant(w) ? 1 + w.step / 10 : 1.5; return new Date(s.d) <= new Date() ? 0 : 2 + (s.b || 0); };
    if (mode === 'quiz') {
        const kinds = ['choose', 'reverse', 'listen', 'spell', 'gap', 'emoji', 'opp'];
        return Rank(pool).slice(0, N).map(w => {
            const ok = kinds.filter(k => !fit[k] || fit[k](w));
            return Build(ok[Math.floor(Math.random() * ok.length)], w);
        });
    }
    const src = fit[mode] ? pool.filter(fit[mode]) : pool;
    return Rank(src).slice(0, N).map(w => Build(mode, w));
}

// placeId: hova jegyezze meg, hol tart; old: a felbehagyott kor { mode, qs, i, ok, wrong }
function Play(box, mode, pool, all, onChange, placeId, old = null) {
    const info = MODES.find(m => m.id === mode);
    const Find = (key) => all.find(w => Key(w) === key);
    let qs = Questions(mode, pool, all, old?.qs.map(([kind, key]) => [kind, Find(key)]));
    let i = old?.i || 0, ok = old?.ok || 0; const wrong = old ? old.wrong.map(Find) : [];
    // a teljes, 15 kerdeses temakviz bajnoki pontot is er
    const cup = !old && mode === 'quiz' && qs.length === 15;
    gameEvent('vocab', cup ? 'start' : 'stop');
    const Finish = () => {
        const pct = Math.round(ok / qs.length * 100);
        logActivity('vocab', Math.max(3, ok));
        if (cup) gameEvent('vocab', 'end', pct);
        box.innerHTML = `<div class="lp-tip"><div style="font-size:20px"><b>${ok} / ${qs.length}</b> ${pct === 100 ? '🎉 Hibátlan!' : pct >= 70 ? '👏 Szép!' : '💪 Gyakoroljuk még!'}</div>
            ${wrong.length ? `<div class="small mt-2">Ezeket érdemes még ismételni: ${wrong.map(w => `<b class="lp-en">${esc(w.en)}</b> = ${esc(w.hu)}`).join(', ')}</div>` : ''}
            <div class="d-flex flex-wrap gap-2 mt-3"><button class="btn btn-lp" data-again="all">Újabb kör</button>
            ${wrong.length ? '<button class="btn btn-outline-secondary" data-again="wrong">Csak a hibásakat</button>' : ''}
            <button class="btn btn-outline-secondary" data-again="close">Bezár</button></div></div>`;
        box.querySelectorAll('[data-again]').forEach(b => b.addEventListener('click', () => {
            if (b.dataset.again === 'close') { box.innerHTML = ''; return; }
            Play(box, mode, b.dataset.again === 'wrong' ? wrong : pool, all, onChange, placeId);
        }));
        onChange();
    };
    const Mark = (w, good) => { SrsMark(w, good); if (good) ok++; else wrong.push(w);
        if (i + 1 < qs.length) keepPlace(placeId, { mode, qs: qs.map(q => [q.kind, Key(q.w)]), i: i + 1, ok, wrong: wrong.map(Key) }); else dropPlace(placeId); };
    const Next = () => { i++; if (i >= qs.length) Finish(); else Show(); };
    const Show = () => {
        const q = qs[i];
        const top = `<div class="d-flex justify-content-between small text-muted mb-2"><span><i class="fa-solid ${info.icon} me-1"></i>${esc(info.name)}</span><span>${i + 1} / ${qs.length}</span></div>
            <div class="progress mb-3" style="height:5px"><div class="progress-bar bg-danger" style="width:${i / qs.length * 100}%"></div></div>`;
        if (q.type === 'card') {
            const w = q.w;
            box.innerHTML = `<div class="lp-vq">${top}
                <div class="lp-vword">${w.emoji ? `<span class="lp-vemoji">${w.emoji}</span>` : ''}<div><b class="lp-en" style="font-size:24px">${esc(w.en)}</b> <button class="btn btn-sm btn-link p-0" data-say="${esc(w.en)}"><i class="fa-solid fa-volume-high"></i></button><div class="lp-phon">${esc(w.ph)}</div></div></div>
                <div id="lp_vback" class="mt-2" style="display:none"><div style="font-size:20px"><b>${esc(w.hu)}</b></div>${w.ex ? `<div class="small text-muted lp-en mt-1">${esc(w.ex)}</div>` : ''}</div>
                <div class="d-flex flex-wrap gap-2 mt-3" id="lp_vbtn"><button class="btn btn-ink" id="lp_vflip"><i class="fa-solid fa-rotate me-1"></i>Megfordít</button></div></div>`;
            speak(w.en);
            document.getElementById('lp_vflip').addEventListener('click', () => {
                document.getElementById('lp_vback').style.display = '';
                document.getElementById('lp_vbtn').innerHTML = '<button class="btn btn-success" data-k="1"><i class="fa-solid fa-check me-1"></i>Tudtam</button><button class="btn btn-outline-danger" data-k="0"><i class="fa-solid fa-xmark me-1"></i>Még nem</button>';
                box.querySelectorAll('[data-k]').forEach(b => b.addEventListener('click', () => { Mark(w, b.dataset.k === '1'); Next(); }));
            });
            return;
        }
        if (q.type === 'mc') {
            box.innerHTML = `<div class="lp-vq">${top}${q.prompt}
                <div class="lp-vopts mt-3">${q.opts.map((o, k) => `<button class="btn btn-outline-secondary ${q.en ? 'lp-en' : ''}" data-o="${k}">${esc(o.t)}</button>`).join('')}</div>
                <div id="lp_vfb" class="mt-2"></div></div>`;
            if (q.auto) speak(q.auto);
            box.querySelectorAll('[data-o]').forEach(b => b.addEventListener('click', () => {
                const o = q.opts[+b.dataset.o];
                box.querySelectorAll('[data-o]').forEach((x, k) => { x.disabled = true; if (q.opts[k].ok) x.className = 'btn btn-success' + (q.en ? ' lp-en' : ''); });
                if (!o.ok) b.className = 'btn btn-danger' + (q.en ? ' lp-en' : '');
                Mark(q.w, o.ok);
                Feedback(o.ok, q);
            }));
            return;
        }
        // beirós
        box.innerHTML = `<div class="lp-vq">${top}${q.prompt}
            <form class="d-flex gap-2 mt-3" id="lp_vform"><input class="form-control lp-en" id="lp_vin" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="angolul…"><button class="btn btn-lp">Kész</button></form>
            <div id="lp_vfb" class="mt-2"></div></div>`;
        if (q.auto) speak(q.auto);
        const inp = document.getElementById('lp_vin');
        inp.focus();
        document.getElementById('lp_vform').addEventListener('submit', (e) => {
            e.preventDefault();
            if (inp.disabled) return;
            const good = norm(inp.value).replace(/^(to|a|an|the) /, '') === norm(q.w.en).replace(/^(to|a|an|the) /, '');
            inp.disabled = true;
            inp.classList.add(good ? 'is-valid' : 'is-invalid');
            Mark(q.w, good);
            Feedback(good, q);
        });
    };
    const Feedback = (good, q) => {
        const w = q.w;
        document.getElementById('lp_vfb').innerHTML = `<div class="lp-tip">${good ? '<b class="text-success">Helyes!</b>' : '<b class="text-danger">Nem egészen.</b>'}
            <b class="lp-en ms-1">${esc(w.en)}</b> <span class="lp-phon">${esc(w.ph)}</span> = ${esc(w.hu)}
            ${w.ex ? `<div class="small text-muted lp-en mt-1">${esc(w.ex)}</div>` : ''}
            <div class="mt-2"><button class="btn btn-sm btn-ink" id="lp_vnext">${i + 1 < qs.length ? 'Tovább' : 'Eredmény'} <i class="fa-solid fa-arrow-right ms-1"></i></button></div></div>`;
        if (!good || q.type === 'type') speak(w.en);
        const nb = document.getElementById('lp_vnext');
        nb.focus();
        nb.addEventListener('click', Next);
    };
    if (!qs.length) { box.innerHTML = '<div class="lp-tip">Ehhez a módhoz itt nincs elég szó. Válassz másik szintet vagy módot.</div>'; return; }
    box.onclick = (e) => { const b = e.target.closest('[data-say]'); if (b) { e.stopPropagation(); speak(b.dataset.say); } };
    Show();
}
