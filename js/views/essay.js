// Levél- és esszéjavítás pontszámmal (#/essay): a tanuló megírja a levelét / esszéjét,
// kiválasztja a vizsgát (LanguageCert, ECL, Origó, BME, Cambridge) és a szintet (A1–C1), az AI pedig a vizsga
// hivatalos szempontjai szerint pontoz: szempontonkénti pont + összesen, magyar magyarázat, a hibák a szövegben
// kiemelve javítással, javított és „maximális pontos” változat. Az eredmények a writings táblába kerülnek
// (module_id = 'essay:<vizsga>:<szint>'), így a fejlődés látszik (#/essay/history). Új SQL nem kell.
import * as store from '../store.js';
import { esc, speak, wordCount, levelBadge } from '../ui.js';
import { setAiContext, openAi } from '../ai.js';
import { ownWords } from '../ownwords.js';
import { logActivity } from '../activity.js';
import { activeGoal } from '../goal.js';
import { scoreChart } from '../scorechart.js';
import { PRACTICE } from '../data/exams.js';
import { LETTER_TASKS } from '../data/library/letters.js';
import { WRUBRIC, WRITING_EXAMS, WRITING_LEVELS, TEXT_TYPES, EXAM_TYPES, WORD_RANGE, rubricOf, rubricMax } from '../data/rubrics.js';
import '../pagebuttons.js';

const STATE_KEY = 'lp_essay_state';      // a valasztott vizsga, szint, feladat, piszkozat
const PREFILL_KEY = 'lp_essay_prefill';  // a levelíró műhelyből átadott feladat és szöveg
const PREFIX = 'essay:';

const Load = () => { try { return JSON.parse(localStorage.getItem(STATE_KEY) || '{}'); } catch { return {}; } };
const Save = (st) => localStorage.setItem(STATE_KEY, JSON.stringify(st));
const Pct = (r) => Math.round(Number(r?.total_pct) || 0);
const DateFmt = (d) => new Date(d).toLocaleDateString('hu-HU', { year: 'numeric', month: 'short', day: 'numeric' });

// a levelíró műhely (vagy más oldal) innen ad át feladatot: openEssay({ task, min, max, level, text, title, type })
export function openEssay(pre) {
    sessionStorage.setItem(PREFILL_KEY, JSON.stringify(pre || {}));
    location.hash = '#/essay';
}

// a szövegtípus kitalálása a feladat szövegéből
function GuessType(task, title = '') {
    const t = `${title} ${task}`.toLowerCase();
    if (/essay|esszé|opinion essay|for and against/.test(t)) return 'essay';
    if (/forum|fórum|comment|hozzászólás/.test(t)) return 'forum';
    if (/blog/.test(t)) return 'blog';
    if (/article|cikk|magazine/.test(t)) return 'article';
    if (/review|kritika|ajánló/.test(t)) return 'review';
    if (/report|beszámoló|jelentés/.test(t)) return 'report';
    if (/proposal|javaslat/.test(t)) return 'proposal';
    if (/story|történet/.test(t)) return 'story';
    if (/friend|barát|informal|baráti|postcard|képeslap|hi |dear (tom|anna|sam|alex|kate)/.test(t)) return 'letter_informal';
    return 'letter_formal';
}

// a választható kész feladatok: a vizsga saját feladatai (próbavizsgák + vizsgagyakorló), majd a levelíró műhely
let examTasks = []; // a probavizsgak irasfeladatai, a lap megnyitasakor toltodnek be
function TasksFor(exam, level) {
    const out = [];
    for (const w of examTasks) if (w.exam === exam && w.level === level) out.push({ id: w.id, group: 'Próbavizsga', title: w.title, task: w.task, min: w.min, max: w.max });
    for (const e of PRACTICE) {
        if (e.exam !== exam || e.level !== level) continue;
        for (const p of e.parts || []) if (p.skill === 'writing' && p.kind === 'text')
            out.push({ id: `${e.id}/${p.id}`, group: 'Vizsgagyakorló', title: p.title, task: p.task, min: p.min, max: p.max });
    }
    for (const m of LETTER_TASKS) if (m.level === level)
        out.push({ id: m.id, group: 'Levélíró műhely', title: m.title, task: (m.taskEn || m.task) + (m.input ? `\n\n${m.input.kind || 'Input'}:\n${m.input.text}` : ''), min: m.min, max: m.max, type: m.type });
    return out;
}

export async function viewEssay(main, tab) {
    setAiContext('Levél- és esszéjavítás pontszámmal');
    if (tab === 'history') return History(main);
    if (!examTasks.length) try { examTasks = (await import('../data/exams/writing.js')).WRITING; } catch (e) { /* a tobbi feladat igy is valaszthato */ }
    const user = store.currentUser() || {};
    const st = Load();
    const pre = (() => { try { return JSON.parse(sessionStorage.getItem(PREFILL_KEY) || 'null'); } catch { return null; } })();
    sessionStorage.removeItem(PREFILL_KEY);
    const goal = activeGoal(user);
    st.exam = WRUBRIC[st.exam] ? st.exam : (goal?.family || 'ECL');
    st.level = WRITING_LEVELS.includes(st.level) ? st.level : goal?.level || (WRITING_LEVELS.includes(user.level) ? user.level : 'B2');
    if (pre) {
        Object.assign(st, { taskId: 'own', task: pre.task || '', title: pre.title || '', type: GuessType(pre.task || '', `${pre.title || ''} ${pre.type || ''}`), min: pre.min || 0, max: pre.max || 0 });
        if (WRITING_LEVELS.includes(pre.level)) st.level = pre.level;
        if (pre.text) st.text = pre.text;
    }
    Save(st);
    Form(main, st);
}

function Form(main, st) {
    const tasks = TasksFor(st.exam, st.level);
    const types = EXAM_TYPES[st.exam];
    if (!st.type || !TEXT_TYPES[st.type]) st.type = types[0];
    const [dmin, dmax] = WORD_RANGE[st.exam][st.level];
    const R = rubricOf(st.exam);
    const groups = [...new Set(tasks.map(t => t.group))];
    main.innerHTML = `<div class="lp-page" style="max-width:1100px">
        <div class="lp-section-title"><i class="fa-solid fa-file-signature"></i>Levél- és esszéjavítás pontszámmal</div>
        <p class="text-muted">Nem kell hozzá tanár: írd meg a leveledet, esszédet a saját szavaiddal, és az AI a választott vizsga szempontjai szerint pontozza, magyarul elmagyarázza a hibáidat, aztán te magad kijavítod, és látod, mennyit javultál.</p>
        <ul class="nav nav-tabs mb-3"><li class="nav-item"><a class="nav-link active" href="#/essay">Új javítás</a></li>
            <li class="nav-item"><a class="nav-link" href="#/essay/history"><i class="fa-solid fa-chart-line me-1"></i>Eredményeim, fejlődés</a></li></ul>
        <div class="row g-3">
        <div class="col-lg-8"><div class="lp-box">
            <div class="small fw-bold mb-1">1. Melyik vizsgára készülsz?</div>
            <div class="d-flex flex-wrap gap-2 mb-3">${WRITING_EXAMS.map(x => `<button class="btn btn-sm ${x === st.exam ? 'btn-ink' : 'btn-outline-secondary'}" data-exam="${esc(x)}">${esc(x)}</button>`).join('')}</div>
            <div class="d-flex flex-wrap gap-3 mb-3">
                <div><div class="small fw-bold mb-1">2. Szint</div><div class="btn-group btn-group-sm">${WRITING_LEVELS.map(l => `<button class="btn ${l === st.level ? 'btn-ink' : 'btn-outline-secondary'}" data-level="${l}">${l}</button>`).join('')}</div></div>
                <div><div class="small fw-bold mb-1">3. Szövegtípus</div><select class="form-select form-select-sm" id="lp_es_type">${Object.entries(TEXT_TYPES).map(([k, v]) => `<option value="${k}" ${k === st.type ? 'selected' : ''}>${esc(v)}${types.includes(k) ? '' : ' (ezen a vizsgán ritka)'}</option>`).join('')}</select></div>
            </div>
            <div class="small fw-bold mb-1">4. A feladat</div>
            <select class="form-select form-select-sm mb-2" id="lp_es_pick">
                <option value="own" ${st.taskId === 'own' || !st.taskId ? 'selected' : ''}>Saját feladat (írd be vagy másold be lent)</option>
                ${groups.map(g => `<optgroup label="${esc(g)}">${tasks.filter(t => t.group === g).map(t => `<option value="${esc(t.id)}" ${t.id === st.taskId ? 'selected' : ''}>${esc(t.title)}</option>`).join('')}</optgroup>`).join('')}
            </select>
            <textarea class="form-control form-control-sm lp-en mb-2" id="lp_es_task" rows="4" placeholder="Másold ide a feladat szövegét (angolul vagy magyarul), az összes irányító ponttal. Pl.: Write an email to your friend… 1) … 2) … 3) …">${esc(st.task || '')}</textarea>
            <div class="d-flex align-items-center gap-2 mb-3 small">Terjedelem:
                <input type="number" class="form-control form-control-sm" style="width:80px" id="lp_es_min" value="${st.min || dmin}" min="0"> –
                <input type="number" class="form-control form-control-sm" style="width:80px" id="lp_es_max" value="${st.max || dmax}" min="0"> szó
                <span class="text-muted">(${esc(st.exam)} ${st.level}: kb. ${dmin}–${dmax})</span></div>
            <div id="lp_es_fix"></div>
            <div class="small fw-bold mb-1">5. A szöveged</div>
            <textarea class="form-control lp-en" id="lp_es_text" rows="14" spellcheck="false" placeholder="Írd ide a leveledet / esszédet angolul, a saját szavaiddal…">${esc(st.text || '')}</textarea>
            <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mt-2">
                <span class="small text-muted" id="lp_es_wc"></span>
                <div class="d-flex gap-2"><button class="btn btn-outline-secondary btn-sm" id="lp_es_help"><i class="fa-solid fa-robot me-1"></i>Elakadtam</button>
                <button class="btn btn-lp" id="lp_es_go"><i class="fa-solid fa-spell-check me-1"></i>Javítás és pontozás</button></div>
            </div>
        </div></div>
        <div class="col-lg-4"><div class="lp-box">
            <h3><i class="fa-solid fa-scale-balanced me-2 text-danger"></i>Így pontoz a ${esc(st.exam)}</h3>
            <p class="small text-muted">${esc(R.note)}</p>
            <ol class="small ps-3">${R.crit.map(c => `<li class="mb-1"><b>${esc(c.hu)}</b> <span class="text-muted">(0–${c.max})</span><br><span class="text-muted">${esc(c.desc)}</span></li>`).join('')}</ol>
            <div class="small">Összesen: <b>${rubricMax(st.exam)} pont</b>, a sikerhez kb. <b>60%</b> kell.</div>
            ${/^A/.test(st.level) ? '<div class="small text-muted mt-2"><i class="fa-solid fa-circle-info me-1"></i>A1–A2 szinten a vizsgák egyszerűbben pontoznak: itt ugyanezeket a szempontokat használjuk, a szintedhez mérve.</div>' : ''}
            ${R.approx ? '<div class="small text-muted mt-2"><i class="fa-solid fa-circle-info me-1"></i>A vizsgaközpont részletes javítókulcsa nem nyilvános: a szempontokat a vizsgaleírás alapján közelítjük.</div>' : ''}
            <hr><div class="small text-muted"><i class="fa-solid fa-circle-info me-1"></i>Tájékoztató becslés, a hivatalos eredményt csak a vizsgaközpont adja. A hibáid a Hibáim közé is bekerülnek.</div>
        </div></div></div>
        <div id="lp_es_out" class="mt-3"></div>
    </div>`;

    const $ = (id) => document.getElementById(id);
    const ta = $('lp_es_text'), task = $('lp_es_task');
    const Grab = () => { st.task = task.value; st.text = ta.value; st.min = +$('lp_es_min').value || 0; st.max = +$('lp_es_max').value || 0; st.type = $('lp_es_type').value; Save(st); };
    const Wc = () => {
        const n = wordCount(ta.value), mn = +$('lp_es_min').value || 0, mx = +$('lp_es_max').value || 0;
        $('lp_es_wc').innerHTML = `${n} szó ${mn && n < mn ? `<span class="text-danger">(még legalább ${mn - n})</span>` : mx && n > mx ? '<span class="text-danger">(túl hosszú)</span>' : n ? '<span class="text-success"><i class="fa-solid fa-check"></i></span>' : ''}`;
    };
    ownWords(ta);
    FixList($('lp_es_fix'), st, ta);
    ta.addEventListener('input', () => { Grab(); Wc(); tickFixed(); });
    task.addEventListener('input', () => { Grab(); if (st.taskId !== 'own') { st.taskId = 'own'; $('lp_es_pick').value = 'own'; Save(st); } });
    ['lp_es_min', 'lp_es_max'].forEach(id => $(id).addEventListener('input', () => { Grab(); Wc(); }));
    $('lp_es_type').addEventListener('change', Grab);
    Wc();
    main.querySelectorAll('[data-exam]').forEach(b => b.addEventListener('click', () => { Grab(); st.exam = b.dataset.exam; st.min = 0; st.max = 0; if (!EXAM_TYPES[st.exam].includes(st.type)) st.type = EXAM_TYPES[st.exam][0]; if (st.taskId !== 'own') { st.taskId = 'own'; } Save(st); Form(main, st); }));
    main.querySelectorAll('[data-level]').forEach(b => b.addEventListener('click', () => { Grab(); st.level = b.dataset.level; st.min = 0; st.max = 0; if (st.taskId !== 'own') { st.taskId = 'own'; } Save(st); Form(main, st); }));
    $('lp_es_pick').addEventListener('change', (e) => {
        Grab();
        const t = tasks.find(x => x.id === e.target.value);
        st.taskId = e.target.value;
        if (t) { st.task = t.task; st.title = t.title; st.min = t.min || 0; st.max = t.max || 0; st.type = GuessType(t.task, t.title + ' ' + (t.type || '')); }
        else { st.title = ''; }
        Save(st); Form(main, st);
    });
    $('lp_es_help').addEventListener('click', () => { Grab(); openAi(`${st.exam} ${st.level} vizsgára írok egy ilyet: ${TEXT_TYPES[st.type]}. A feladat: ${st.task || '(még nincs megadva)'}. Adj egy egyszerű vázlatot bekezdésenként, 8 hasznos kifejezést magyar jelentéssel és a tipikus hibákat, de ne írd meg helyettem. Eddig ezt írtam: ${st.text || '(még semmit)'}`); });
    $('lp_es_go').addEventListener('click', () => { Grab(); Grade(st); });
}

async function Grade(st) {
    const out = document.getElementById('lp_es_out');
    const btn = document.getElementById('lp_es_go');
    const n = wordCount(st.text || '');
    const least = st.level === 'A1' ? 10 : 20;
    if (n < least) { out.innerHTML = `<div class="lp-tip text-danger">Ehhez legalább ${least} szavas szöveg kell. Írj még egy kicsit! 🙂</div>`; return; }
    if (!String(st.task || '').trim()) { out.innerHTML = '<div class="lp-tip text-danger">Add meg a feladatot is (válassz egyet a listából, vagy másold be): enélkül nem tudom pontozni a feladatteljesítést.</div>'; return; }
    if (store.isDemo()) { out.innerHTML = `<div class="lp-tip">Bemutató módban nincs AI-javítás (${n} szó). A valódi pontozáshoz be kell jelentkezni.</div>`; return; }
    btn.disabled = true;
    out.innerHTML = `<div class="lp-box"><i class="fa-solid fa-spinner fa-spin me-2"></i>A ${esc(st.exam)} javító most olvassa a szövegedet… (kb. 20–40 másodperc)</div>`;
    out.scrollIntoView({ behavior: 'smooth', block: 'start' });
    try {
        const r = await store.aiCall('grade_writing', { exam: st.exam, level: st.level, task: st.task, type_hu: TEXT_TYPES[st.type], text: st.text, min: st.min, max: st.max });
        // a szerver regi valtozata az A1-et nem ismeri, es B2-nek pontozna
        if (r.level !== st.level) throw new Error(store.AI_ERR.old_function);
        const prev = SameTask(st) ? st.last : null;
        const rec = { ...r, version: prev ? prev.version + 1 : 1, task: st.task, title: st.title || '', type: st.type, min: st.min, max: st.max, at: new Date().toISOString() };
        for (const mk of (r.mistakes || []).slice(0, 15)) store.mistakeAdd({ category: mk.category, wrong: mk.quote, correct: mk.correct, note: mk.explanation_hu }).catch(() => {});
        let saved = true;
        try { await store.writingAdd(`${PREFIX}${r.exam}:${r.level}`, st.text, rec); } catch (e) { saved = false; }
        logActivity('writing', 15);
        st.last = { task: st.task, exam: r.exam, level: r.level, version: rec.version, pct: Pct(r), criteria: r.criteria, mistakes: (r.mistakes || []).map(({ quote, correct, category, explanation_hu }) => ({ quote, correct, category, explanation_hu })) };
        st.fixing = false; Save(st);
        FixList(document.getElementById('lp_es_fix'), st, document.getElementById('lp_es_text'));
        out.innerHTML = (prev ? CompareHtml(prev, rec, st.text) : '') + ResultHtml(st.text, rec, true) + `<div class="d-flex flex-wrap gap-2 mt-2">
            <button class="btn btn-lp" id="lp_es_again"><i class="fa-solid fa-pen me-1"></i>Most kijavítom magam</button>
            <a class="btn btn-ink" href="#/errors"><i class="fa-solid fa-dumbbell me-1"></i>A hibáim gyakorlása</a>
            <a class="btn btn-light" href="#/essay/history"><i class="fa-solid fa-chart-line me-1"></i>A fejlődésem</a>
            <button class="btn btn-light" data-page="print"><i class="fa-solid fa-print me-1"></i>Nyomtatás</button></div>
            ${saved ? '' : '<div class="small text-danger mt-1">Az eredményt nem sikerült elmenteni.</div>'}`;
        Wire(out, rec);
        document.getElementById('lp_es_again').addEventListener('click', () => {
            st.fixing = true; Save(st);
            const ta = document.getElementById('lp_es_text'), box = document.getElementById('lp_es_fix');
            FixList(box, st, ta);
            out.innerHTML = '';
            ta.focus({ preventScroll: true });
            box.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    } catch (e) {
        out.innerHTML = `<div class="lp-tip text-danger">${esc(e.message)}</div>`;
    } finally { btn.disabled = false; }
}

// ---------------------------------------------------------------- saját javítás: a hibalista a szöveg fölött, és összevetés az előző változattal
const SameTask = st => !!st.last && st.last.task === st.task && st.last.exam === st.exam && st.last.level === st.level;
const Flat = t => String(t || '').replace(/\s+/g, ' ').trim();
// benne van-e még a hibás rész a szövegben (egész szavanként nézve, hogy az „a” ne találjon bele minden szóba)
function StillThere(text, quote) {
    const q = Flat(quote);
    if (!q) return false;
    const re = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`(^|[^\\p{L}\\p{N}])${re}($|[^\\p{L}\\p{N}])`, 'u').test(Flat(text));
}

// kirajzolja a teendőket, és visszaad egy függvényt, ami gépelés közben frissíti, mi van már kijavítva
let tickFixed = () => {};        // a legutóbb kirajzolt hibalista frissítése gépelés közben
function FixList(box, st, ta) {
    tickFixed = () => {};
    if (!box || !st.fixing || !SameTask(st) || !st.last.mistakes.length) { if (box) box.innerHTML = ''; return; }
    const list = st.last.mistakes;
    box.innerHTML = `<div class="lp-tip lp-es-fix"><div class="d-flex align-items-center gap-2"><b class="me-auto">Javítsd ki magad a szövegben</b><span class="small" data-n></span></div>
        <ul>${list.map((m, i) => `<li data-i="${i}"><i class="fa-solid"></i><div><span class="lp-en">„${esc(m.quote)}”</span> <span class="text-muted">· ${esc(m.category)}</span><div class="small">${esc(m.explanation_hu)}</div>
            <button type="button" class="btn btn-link btn-sm p-0" data-show="${i}">Nem megy, mutasd a megoldást</button></div></li>`).join('')}</ul></div>`;
    box.querySelectorAll('[data-show]').forEach(b => b.addEventListener('click', () => { b.outerHTML = `<div class="small"><b>Így jó:</b> <span class="lp-en">${esc(list[+b.dataset.show].correct)}</span></div>`; }));
    tickFixed = () => {
        let n = 0;
        box.querySelectorAll('[data-i]').forEach(li => { const ok = !StillThere(ta.value, list[+li.dataset.i].quote); if (ok) n++; li.classList.toggle('ok', ok); li.firstElementChild.className = `fa-solid ${ok ? 'fa-circle-check' : 'fa-circle'}`; });
        const el = box.querySelector('[data-n]');
        if (el) el.textContent = n === list.length ? 'Mind megvan, küldd be újra!' : `${n}/${list.length} átírva`;
    };
    tickFixed();
}

function CompareHtml(prev, r, text) {
    const now = Pct(r), d = now - prev.pct;
    const gone = prev.mistakes.filter(m => !StillThere(text, m.quote)).length;
    return `<div class="lp-box lp-es-cmp"><h3><i class="fa-solid fa-arrow-trend-up me-2 text-danger"></i>Az előző változathoz képest</h3>
        <div class="fs-5"><b>${prev.pct}%</b> → <b class="${d >= 0 ? 'text-success' : 'text-danger'}">${now}%</b> <span class="small text-muted">(${d > 0 ? '+' : ''}${d} százalékpont)</span></div>
        ${prev.mistakes.length ? `<div class="small">A legutóbbi ${prev.mistakes.length} hibás részből ${gone} már nincs a szövegben.</div>` : ''}
        <ul class="small mb-0">${r.criteria.map(c => { const o = (prev.criteria || []).find(x => x.id === c.id); return o && o.score !== c.score ? `<li>${esc(c.name_hu)}: ${o.score} → <b>${c.score}</b> / ${c.max}</li>` : ''; }).join('')}</ul></div>`;
}

// a hibák kiemelése a tanuló saját szövegében (a quote mező alapján), átfedés nélkül
function Highlight(text, mistakes) {
    const ranges = [];
    const lower = text.toLowerCase();
    (mistakes || []).forEach((m, i) => {
        const q = String(m.quote || '').trim();
        if (!q) return;
        let from = 0, at = -1;
        for (;;) {
            let k = text.indexOf(q, from);
            if (k < 0) k = lower.indexOf(q.toLowerCase(), from);
            if (k < 0) break;
            if (!ranges.some(r => k < r.e && k + q.length > r.s)) { at = k; break; }
            from = k + 1;
        }
        if (at >= 0) ranges.push({ s: at, e: at + q.length, i });
    });
    ranges.sort((a, b) => a.s - b.s);
    let html = '', pos = 0;
    for (const r of ranges) {
        const m = mistakes[r.i];
        html += esc(text.slice(pos, r.s)) + `<mark data-noword class="lp-es-mark ${m.severity === 'major' ? 'major' : ''}" data-mk="${r.i}" tabindex="0" title="${esc(`→ ${m.correct} (${m.category})`)}">${esc(text.slice(r.s, r.e))}<sup>${r.i + 1}</sup></mark>`;
        pos = r.e;
    }
    return { html: html + esc(text.slice(pos)), found: ranges.length };
}

const COVER = { yes: ['fa-circle-check', 'text-success', 'kifejtve'], partly: ['fa-circle-half-stroke', 'text-warning', 'részben'], no: ['fa-circle-xmark', 'text-danger', 'hiányzik'] };

// fresh: friss javítás; ilyenkor a kész változatok csukva vannak, hogy előbb maga próbálja kijavítani
function ResultHtml(text, r, fresh = false) {
    const pct = Pct(r);
    const hl = Highlight(text, r.mistakes);
    const mk = r.mistakes || [];
    return `<div class="lp-box lp-result ${r.pass ? 'pass' : 'fail'}">
        <div class="d-flex flex-wrap align-items-center gap-3">
            <div class="lp-result-big">${pct}%</div>
            <div><div class="fw-bold fs-5">${r.total}/${r.max_total} pont · ${r.pass ? 'ez átmenne! 🎉' : 'ez most még nem lenne meg'}</div>
            <div class="small text-muted">${esc(r.exam)} ${esc(r.level)} · ${esc(TEXT_TYPES[r.type] || '')} · ${r.words} szó${r.min || r.max ? ` (előírt: ${r.min}–${r.max})` : ''}${r.level_estimate ? ` · a szöveged szintje kb. <b>${esc(r.level_estimate)}</b>` : ''} · sikerhatár kb. 60%</div></div>
        </div>
        <p class="mt-3 mb-2">${esc(r.summary_hu || '')}</p>
        <div class="lp-skillbars mt-2">${(r.criteria || []).map(c => { const p = c.max ? Math.round(c.score / c.max * 100) : 0; return `<div>
            <div class="d-flex justify-content-between small"><span><b>${esc(c.name_hu)}</b></span><b>${c.score}/${c.max}</b></div>
            <div class="progress" style="height:8px"><div class="progress-bar ${p >= 60 ? 'bg-success' : p >= 40 ? 'bg-warning' : 'bg-danger'}" style="width:${p}%"></div></div>
            <div class="small mt-1">${esc(c.comment_hu)}</div>${c.tip_hu ? `<div class="small text-muted mt-1"><i class="fa-solid fa-lightbulb me-1 text-warning"></i>${esc(c.tip_hu)}</div>` : ''}</div>`; }).join('')}</div>
        <div class="row g-3 mt-1">
            <div class="col-md-6"><h4 class="h6 mt-2"><i class="fa-solid fa-thumbs-up text-success me-1"></i>Erősségeid</h4><ul class="small mb-0">${(r.strengths_hu || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
            <div class="col-md-6"><h4 class="h6 mt-2"><i class="fa-solid fa-bullseye text-danger me-1"></i>Ezen múlik a legtöbb pont</h4><ul class="small mb-0">${(r.improve_hu || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
        </div>
        ${(r.content_points || []).length ? `<h4 class="h6 mt-3"><i class="fa-solid fa-list-check me-1"></i>A feladat pontjai</h4>
            <ul class="list-unstyled small mb-1">${r.content_points.map(c => { const [ic, cl, lb] = COVER[String(c.covered).toLowerCase()] || COVER.partly; return `<li class="mb-1"><i class="fa-solid ${ic} ${cl} me-1"></i><b>${esc(c.point)}</b> – ${lb}${c.note_hu ? `<span class="text-muted">: ${esc(c.note_hu)}</span>` : ''}</li>`; }).join('')}</ul>` : ''}
        ${r.register_hu ? `<div class="small"><b>Hangnem, forma:</b> ${esc(r.register_hu)}</div>` : ''}
    </div>
    <div class="lp-box">
        <h3><i class="fa-solid fa-highlighter me-2 text-danger"></i>A szöveged a hibák jelölésével</h3>
        <p class="small text-muted">${mk.length ? `${mk.length} hibát találtam. Koppints egy jelölt részre a javításért. <span class="lp-es-mark major px-1">piros</span> = súlyos, <span class="lp-es-mark px-1">sárga</span> = kisebb hiba.` : 'Nem találtam nyelvi hibát. 👏'}</p>
        <div class="lp-reading lp-en lp-es-text" style="white-space:pre-wrap;font-size:16px">${hl.html}</div>
        <div class="lp-es-pop small mt-2" hidden></div>
        ${mk.length ? `<details class="mt-3" ${mk.length <= 8 ? 'open' : ''}><summary class="fw-bold small">Az összes hiba listája (${mk.length})</summary>
            ${mk.map((x, i) => `<div class="lp-fix" id="lp_es_mk${i}"><b>${i + 1}.</b> <span class="wrong">${esc(x.quote)}</span> → <span class="right">${esc(x.correct)}</span><span class="cat">${esc(x.category)}</span><div class="small mt-1">${esc(x.explanation_hu)}</div></div>`).join('')}</details>` : ''}
    </div>
    <details class="lp-box" ${fresh ? '' : 'open'}><summary class="fw-bold">Kész változatok: javított és maximális pontos${fresh ? ' <span class="fw-normal text-muted small">· előbb próbáld meg magad kijavítani, úgy marad meg</span>' : ''}</summary>
        <ul class="nav nav-pills nav-sm mb-2 mt-2" role="tablist">
            <li class="nav-item"><button class="nav-link active btn-sm" data-vtab="corr">Javított változat</button></li>
            <li class="nav-item"><button class="nav-link btn-sm" data-vtab="impr">Maximális pontos változat</button></li></ul>
        <div data-vpane="corr"><p class="small text-muted">A te szöveged, csak a hibák kijavítva.</p><div class="lp-reading lp-en" style="white-space:pre-wrap;font-size:16px">${esc(r.corrected || '')}</div>
            <button class="btn btn-sm btn-light mt-1" data-say="corrected"><i class="fa-solid fa-volume-high"></i> Felolvasás</button></div>
        <div data-vpane="impr" hidden><p class="small text-muted">Ugyanez a tartalom úgy, ahogy ${esc(r.level)} szinten a maximális pontot érné.</p><div class="lp-reading lp-en" style="white-space:pre-wrap;font-size:16px">${esc(r.improved || '')}</div>
            ${(r.improved_notes_hu || []).length ? `<h4 class="h6 mt-2">Mitől jobb?</h4><ul class="small">${r.improved_notes_hu.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
            <button class="btn btn-sm btn-light mt-1" data-say="improved"><i class="fa-solid fa-volume-high"></i> Felolvasás</button></div>
        ${r.approx ? '<div class="small text-muted mt-2"><i class="fa-solid fa-circle-info me-1"></i>Ennél a vizsgánál a szempontokat a nyilvános vizsgaleírás alapján közelítjük.</div>' : ''}
    </details>`;
}

function Wire(root, r) {
    const pop = root.querySelector('.lp-es-pop');
    const Show = (el) => {
        const m = (r.mistakes || [])[+el.dataset.mk];
        if (!m || !pop) return;
        pop.hidden = false;
        pop.innerHTML = `<div class="lp-fix mb-0"><b>${+el.dataset.mk + 1}.</b> <span class="wrong">${esc(m.quote)}</span> → <span class="right">${esc(m.correct)}</span><span class="cat">${esc(m.category)}</span><div class="mt-1">${esc(m.explanation_hu)}</div></div>`;
    };
    root.querySelectorAll('.lp-es-mark[data-mk]').forEach(el => {
        el.addEventListener('click', () => Show(el));
        el.addEventListener('keydown', (e) => { if (e.key === 'Enter') Show(el); });
    });
    root.querySelectorAll('[data-vtab]').forEach(b => b.addEventListener('click', () => {
        const box = b.closest('.lp-box');
        box.querySelectorAll('[data-vtab]').forEach(x => x.classList.toggle('active', x === b));
        box.querySelectorAll('[data-vpane]').forEach(p => { p.hidden = p.dataset.vpane !== b.dataset.vtab; });
    }));
    root.querySelectorAll('[data-say]').forEach(b => b.addEventListener('click', () => speak(r[b.dataset.say] || '')));
}

// ---------------------------------------------------------------- eredmények, fejlődés
export async function essayResults(userId) {
    const all = await store.writingList(userId);
    return all.filter(w => String(w.module_id).startsWith(PREFIX) && w.feedback && w.feedback.total_pct != null)
        .sort((a, b) => String(a.created_at).localeCompare(String(b.created_at)));
}

async function History(main) {
    main.innerHTML = '<div class="lp-page"><i class="fa-solid fa-spinner fa-spin"></i></div>';
    let all = [];
    try { all = await essayResults(); } catch (e) { /* */ }
    const pick = sessionStorage.getItem('lp_essay_hist_exam') || 'all';
    const list = pick === 'all' ? all : all.filter(w => w.feedback.exam === pick);
    const exams = [...new Set(all.map(w => w.feedback.exam))];
    // szempontonkénti átlag az utolsó 5 javításból (csak egy vizsga kiválasztásakor értelmes)
    const last = list.slice(-5);
    const avg = pick !== 'all' && last.length ? rubricOf(pick).crit.map(c => {
        const vals = last.map(w => (w.feedback.criteria || []).find(x => x.id === c.id)).filter(Boolean).map(x => x.score / x.max * 100);
        return { ...c, p: vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : null };
    }) : [];
    const first = list[0], lastOne = list[list.length - 1];
    const best = list.reduce((a, w) => Math.max(a, Pct(w.feedback)), 0);
    main.innerHTML = `<div class="lp-page" style="max-width:1000px">
        <div class="lp-section-title"><i class="fa-solid fa-file-signature"></i>Levél- és esszéjavítás pontszámmal</div>
        <ul class="nav nav-tabs mb-3"><li class="nav-item"><a class="nav-link" href="#/essay">Új javítás</a></li>
            <li class="nav-item"><a class="nav-link active" href="#/essay/history"><i class="fa-solid fa-chart-line me-1"></i>Eredményeim, fejlődés</a></li></ul>
        ${all.length ? `<div class="d-flex flex-wrap gap-2 mb-3"><button class="btn btn-sm ${pick === 'all' ? 'btn-ink' : 'btn-outline-secondary'}" data-hx="all">Mind</button>
            ${exams.map(x => `<button class="btn btn-sm ${pick === x ? 'btn-ink' : 'btn-outline-secondary'}" data-hx="${esc(x)}">${esc(x)}</button>`).join('')}</div>
        <div class="d-flex flex-wrap gap-3 mb-3">
            <div class="lp-box mb-0 py-2"><b>${list.length}</b> javítás</div>
            <div class="lp-box mb-0 py-2">Legutóbbi: <b>${Pct(lastOne?.feedback)}%</b></div>
            <div class="lp-box mb-0 py-2">Legjobb: <b>${best}%</b></div>
            ${list.length > 1 ? `<div class="lp-box mb-0 py-2">Az első óta: <b class="${Pct(lastOne.feedback) >= Pct(first.feedback) ? 'text-success' : 'text-danger'}">${Pct(lastOne.feedback) >= Pct(first.feedback) ? '+' : ''}${Pct(lastOne.feedback) - Pct(first.feedback)} pont</b></div>` : ''}
        </div>
        <div class="lp-box"><h3><i class="fa-solid fa-chart-line me-2 text-danger"></i>A pontszámaid időrendben</h3>${scoreChart(list.map(w => ({ pct: Pct(w.feedback), pass: w.feedback.pass, title: `${DateFmt(w.created_at)}: ${Pct(w.feedback)}% (${w.feedback.exam} ${w.feedback.level})` })))}</div>
        ${avg.length ? `<div class="lp-box"><h3><i class="fa-solid fa-bars-progress me-2 text-danger"></i>Szempontonként (az utolsó ${last.length} javítás átlaga, ${esc(pick)})</h3>
            <div class="lp-skillbars">${avg.map(c => `<div><div class="d-flex justify-content-between small"><span>${esc(c.hu)}</span><b>${c.p == null ? '–' : c.p + '%'}</b></div>
                <div class="progress" style="height:8px"><div class="progress-bar ${c.p >= 60 ? 'bg-success' : c.p >= 40 ? 'bg-warning' : 'bg-danger'}" style="width:${c.p || 0}%"></div></div></div>`).join('')}</div>
            ${(() => { const weak = avg.filter(c => c.p != null).sort((a, b) => a.p - b.p)[0]; return weak ? `<div class="small mt-2"><i class="fa-solid fa-bullseye text-danger me-1"></i>A leggyengébb pontod most: <b>${esc(weak.hu)}</b> (${esc(weak.desc)}).</div>` : ''; })()}</div>` : ''}
        <div class="lp-section-title mt-3"><i class="fa-solid fa-clock-rotate-left"></i>Korábbi javításaim</div>
        ${list.slice().reverse().map(w => `<details class="lp-box" data-wid="${esc(w.id)}"><summary><b>${Pct(w.feedback)}%</b> ${w.feedback.pass ? '✅' : ''} · ${esc(w.feedback.exam)} ${levelBadge(w.feedback.level)} · ${esc(TEXT_TYPES[w.feedback.type] || '')}${w.feedback.title ? ` · ${esc(w.feedback.title)}` : ''}${w.feedback.version > 1 ? ` · ${w.feedback.version}. változat` : ''} <span class="text-muted small">· ${esc(DateFmt(w.created_at))} · ${w.feedback.words} szó</span></summary>
            <div class="small text-muted mt-2 lp-en" style="white-space:pre-wrap">${esc(w.feedback.task || '')}</div><div class="lp-es-old mt-2"></div>
            <button class="btn btn-sm btn-light" data-redo="${esc(w.id)}"><i class="fa-solid fa-rotate-left me-1"></i>Ezt a feladatot újraírom</button></details>`).join('')}`
        : `<div class="lp-box text-center"><p class="mb-2">Még nincs pontozott leveled vagy esszéd.</p><a class="btn btn-lp" href="#/essay">Az első javítás</a></div>`}
    </div>`;
    main.querySelectorAll('[data-hx]').forEach(b => b.addEventListener('click', () => { sessionStorage.setItem('lp_essay_hist_exam', b.dataset.hx); History(main); }));
    main.querySelectorAll('details[data-wid]').forEach(d => d.addEventListener('toggle', () => {
        const box = d.querySelector('.lp-es-old');
        if (!d.open || box.dataset.done) return;
        const w = list.find(x => String(x.id) === d.dataset.wid);
        box.dataset.done = '1';
        box.innerHTML = ResultHtml(w.text, w.feedback);
        Wire(box, w.feedback);
    }));
    main.querySelectorAll('[data-redo]').forEach(b => b.addEventListener('click', () => {
        const w = list.find(x => String(x.id) === b.dataset.redo);
        const f = w.feedback;
        Save({ ...Load(), exam: f.exam, level: f.level, type: f.type, task: f.task, title: f.title, min: f.min, max: f.max, taskId: 'own', text: '' });
        location.hash = '#/essay';
    }));
}
