// Tananyag lista es a modulok (nyelvtan, olvasas, iras, beszed) oldalai.
import { askResume, dropPlace, keepPlace, savedPlace } from '../resume.js';
import { renderGrammarMirror } from './grammirror.js';
import { openEssay } from './essay.js';
import * as store from '../store.js';
import { esc, toast, norm, speak, listen, canListen, levelBadge, wordCount } from '../ui.js';
import { MODULES, TYPES, visibleModules, moduleById, moduleFromItem } from '../modules.js';
import { LEVELS, LEVEL_NAMES } from '../data/content.js';
import { Tile } from './home.js';
import { clickableText, showWordPop, SentenceOf } from '../wordpop.js';
import { setAiContext, openAi } from '../ai.js';
import { ownWords } from '../ownwords.js';
import { phoneticHu } from '../phonetic.js';
import { makeSentence } from '../data/sentgen.js';
import { makeExercises, TOPIC_NAME } from '../data/gramgen.js';
import { featureOn, menuModel } from '../features.js';
import { STEPS } from '../data/course.js';
import { myTopic, topicLocked } from '../mypackages.js';

const canUse = (feature, user) => { const { app, mine } = store.settingsNow(); return featureOn(feature, user, app, mine); };

export async function viewLearn(main, type) {
    // a nyelvtan sajat helyen van: lepesrol lepesre halado tanfolyam (#/course)
    if (type === 'grammar') { location.replace('#/course'); return; }
    const user = store.currentUser();
    const [assignments, progress] = await Promise.all([store.assignmentsFor(), store.progressList()]);
    const done = new Map(progress.map(p => [p.module_id, p.score]));
    const assigned = new Set(assignments.map(a => a.module_id));
    const visible = visibleModules(user, assignments);
    const hidden = MODULES.length - visible.length;
    const list = type && TYPES[type] ? visible.filter(m => m.type === type) : visible.filter(m => m.type !== 'grammar');
    main.innerHTML = `<div class="lp-page">
        <div class="d-flex flex-wrap gap-2 mb-3">
            <a class="btn btn-sm ${!type ? 'btn-ink' : 'btn-outline-secondary'}" href="#/learn">Mind</a>
            ${Object.entries(TYPES).filter(([k]) => k !== 'grammar').map(([k, t]) => `<a class="btn btn-sm ${type === k ? 'btn-ink' : 'btn-outline-secondary'}" href="#/learn/${k}"><i class="fa-solid ${t.icon} me-1"></i>${t.name}</a>`).join('')}
        </div>
        ${!type ? Hub(user) : ''}
        ${type === 'reading' ? `<a class="lp-box d-flex flex-wrap align-items-center gap-3 text-decoration-none" href="#/books" style="border-left:4px solid var(--red,#dc3545)"><i class="fa-solid fa-book-open-reader fa-2x text-danger"></i><span class="me-auto"><b style="font-size:18px">Könyvtár: hosszú könyvek (10 000+ szó)</b><br><span class="small text-muted">Lapozós olvasó, minden oldal után kérdés, a gép megjegyzi, hol tartasz. Horror, fantasy, krimi, kaland…</span></span><span class="btn btn-lp">Megnyitom</span></a>` : ''}
        ${type === 'writing' && canUse('letterkit', user) ? `<div class="lp-box d-flex flex-wrap align-items-center gap-2"><span><b>Levélírás vázzal.</b> Pár mondat, amiből bármilyen levél összeáll: csak a szavakat cseréled.</span><a class="btn btn-lp ms-auto" href="#/letterkit">Megtanulom a vázat</a></div>` : ''}
        ${type === 'reading' || type === 'writing' ? `<div class="lp-box d-flex flex-wrap align-items-center gap-2"><i class="fa-solid fa-wand-magic-sparkles text-danger"></i><span>Elfogyott? Az AI bármennyi újat ír a szintedre, és ezek a közös bankban maradnak.</span><a class="btn btn-sm btn-lp ms-auto" href="#/bank/${type === 'reading' ? 'reading' : 'letter'}">${type === 'reading' ? 'Új olvasmány AI-val' : 'Új levélfeladat AI-val'}</a></div>` : ''}
        ${hidden && user.role === 'student' ? `<p class="small text-muted"><i class="fa-solid fa-lock me-1"></i>${hidden} modul a szinted (${user.level}) felett van${user.only_assigned ? ', vagy a tanárod még nem osztotta ki' : ''}. Szintet a <a href="#/placement">szintfelmérővel</a> vagy a tanárodnál válthatsz.</p>` : ''}
        ${!type ? '<h2 class="h5 fw-bold mt-4 mb-1">Leckék szintenként: olvasás, írás, beszéd, hallás</h2>' : ''}
        ${LEVELS.map(lv => {
            const ms = list.filter(m => m.level === lv);
            if (!ms.length) return '';
            return `<div class="lp-section-title mt-3">${levelBadge(lv)} ${LEVEL_NAMES[lv]}</div>
                <div class="lp-tiles">${ms.map(m => Tile(m, done, '', assigned.has(m.id))).join('')}</div>`;
        }).join('')}
        ${!list.length ? '<div class="lp-box">Ebben a csoportban még nincs elérhető modul.</div>' : ''}
        <div id="lp_learn_bank"></div>
    </div>`;
    if (['reading', 'writing', 'grammar'].includes(type)) BankTiles(document.getElementById('lp_learn_bank'), type, done, user);
}

// A Tananyag attekintoje: ugyanazok a temak, mint a felso menuben (hub: true), leirassal
function Hub(user) {
    const { app, mine } = store.settingsNow();
    const groups = menuModel(user, app, mine).groups.filter(g => g.hub);
    if (!groups.length) return '';
    return `<div class="mb-2">${groups.map(g => `<div class="lp-hub-sec"><h3><i class="fa-solid ${g.icon} me-1 text-danger"></i>${g.label}</h3>
        <div class="lp-tiles">${g.sections.flatMap(s => s.items).map(it => `<a class="lp-tile" href="${it.href}"><i class="fa-solid ${it.icon} fa-lg mb-2 d-block"></i><b>${esc(it.label)}</b>${it.desc ? `<div class="small text-muted">${esc(it.desc)}</div>` : ''}</a>`).join('')}</div></div>`).join('')}</div>`;
}

// a tanarok (es az AI) altal a kozos bankba irt anyagok a sajat tipusuk alatt
export async function BankTiles(box, type, done, user) {
    const kind = type === 'writing' ? 'letter' : type;
    let rows = [];
    try { rows = (await store.contentList(kind)).filter(r => r.status === 'approved' || r.created_by === user.id); } catch (e) { return; }
    if (!box || !document.body.contains(box)) return;
    const teacherLink = user.role === 'teacher' || user.role === 'admin' ? `<a class="btn btn-sm btn-outline-secondary ms-2" href="#/editor/${kind}"><i class="fa-solid fa-plus me-1"></i>Újat írok</a>` : '';
    if (!rows.length) { box.innerHTML = teacherLink ? `<div class="mt-3 small text-muted">Tanári anyag még nincs ebben a csoportban.${teacherLink}</div>` : ''; return; }
    box.innerHTML = `<div class="lp-section-title mt-4"><i class="fa-solid fa-chalkboard-user"></i>Tanári és AI-anyagok (${rows.length})${teacherLink}</div>
        ${LEVELS.map(lv => { const rs = rows.filter(r => r.level === lv); return rs.length ? `<div class="small fw-bold mt-2 mb-1">${levelBadge(lv)}</div><div class="lp-tiles">${rs.slice(0, 60).map(r => { const s = done.get('ai-' + r.id); return `<a class="lp-tile ${s != null ? 'done' : ''}" href="#/m/ai-${esc(r.id)}">
            ${s != null ? `<span class="lp-tile-flag done"><i class="fa-solid fa-check"></i> ${s}%</span>` : r.status === 'pending' ? '<span class="lp-tile-flag">jóváhagyásra vár</span>' : ''}
            <div class="lp-tile-title">${esc(r.title)}</div><div class="lp-tile-sub">${levelBadge(r.level)} ${esc(r.topic || '')}</div></a>`; }).join('')}</div>` : ''; }).join('')}`;
}

export async function viewModule(main, id) {
    let m = moduleById(id);
    const user = store.currentUser();
    // a kozos bank feladatai (ai-<uuid>): ha meg nincs betoltve, lekerjuk
    if (!m && /^ai-/.test(id)) { try { const it = await store.contentGet(id.slice(3)); if (it) m = moduleFromItem(it); } catch (e) { /* */ } }
    if (!m) { main.innerHTML = '<div class="lp-page"><div class="lp-box">Nincs ilyen modul.</div></div>'; return; }
    const steps = STEPS.filter(s => s.lesson === m.id);     // ha egy nyelvtani tema leckeje, a tema csomagja dont
    if (steps.length && !steps.some(s => myTopic(s.id)) && topicLocked(main, steps[0].id, '#/course')) return;
    const visible = visibleModules(user, await store.assignmentsFor());
    if (!m.ai && !visible.includes(m)) { main.innerHTML = '<div class="lp-page"><div class="lp-box"><i class="fa-solid fa-lock me-2"></i>Ez a modul még nem elérhető neked. A tanárod oszthatja ki, vagy a szinted emelésével nyílik meg.</div></div>'; return; }
    const head = `<a href="${m.ai ? (m.type === "writing" ? "#/bank/letter" : m.type === "grammar" ? "#/course" : "#/bank/reading") : "#/learn/" + m.type}" class="small text-muted"><i class="fa-solid fa-arrow-left me-1"></i>${TYPES[m.type].name}</a>
        <h2 class="mt-2 mb-1" style="font-weight:700">${esc(m.title)}</h2><div class="mb-3 text-muted">${levelBadge(m.level)} ${esc(m.sub || '')}</div>`;
    if (m.type === 'grammar') return Grammar(main, m, head);
    if (m.type === 'reading') return Reading(main, m, head);
    if (m.type === 'writing') return Writing(main, m, head);
    if (m.type === 'speaking') return Speaking(main, m, head);
}

// ---------- gyakorlat blokk (nyelvtan es AI altal generalt feladatok is ezt hasznaljak) ----------
// tipusok: choice (valasztos), fill (beiras), combine (osszefuzes), order (szavak sorba rakasa kattintassal)
export const OrderWords = (ex) => {
    const w = String((Array.isArray(ex.a) ? ex.a[0] : ex.a) || '').replace(/[.?!]+$/, '').split(/\s+/).filter(Boolean);
    if (w.length && w[0] !== 'I' && !(ex.keep || []).includes(w[0])) w[0] = w[0][0].toLowerCase() + w[0].slice(1);
    for (let i = w.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [w[i], w[j]] = [w[j], w[i]]; }
    return w;
};
// a kirakott mondat vegi irasjel: kerdesnel latszodjon, hogy kerdest kell kirakni
export const EndMark = (ex) => ex.end || (String(Array.isArray(ex.a) ? ex.a[0] : ex.a).match(/[.?!](?=$)/) || [/\?$/.test(ex.q) ? '?' : '.'])[0];
// a feladat szovegeben kiemelt mondatfajta
export const MarkForm = (q) => esc(q).replace(/(^|[\s,(])(kérdő|tagadó|kijelentő)(?=$|[\s,.:)])/i, '$1<b class="lp-form">$2</b>');
export function ExerciseHtml(ex, i, num) {
    const n = typeof num === 'number' ? num : i + 1;
    const input = ex.type === 'choice'
        ? ex.options.map(o => `<label class="d-block"><input type="radio" class="form-check-input me-2" name="ex${i}" value="${esc(o)}">${esc(o)}</label>`).join('')
        : ex.type === 'order'
            ? `<div class="lp-order" data-order="${i}"><div class="lp-order-out" title="Kattints egy szóra, hogy visszategyed"></div><b class="lp-order-end" aria-label="${EndMark(ex) === '?' ? 'kérdés' : 'mondat vége'}">${EndMark(ex)}</b>
                <div class="lp-order-in">${OrderWords(ex).map(w => `<button type="button" class="btn btn-sm btn-light border lp-wchip" data-w="${esc(w)}">${esc(w)}</button>`).join('')}</div>
                <input type="hidden" name="ex${i}" value=""></div>`
            : `<input class="form-control form-control-sm mt-1" name="ex${i}" autocomplete="off" autocapitalize="off" spellcheck="false" ${ex.type === 'combine' ? 'placeholder="Írd ide az összefűzött mondatot"' : ''}>`;
    return `<div class="lp-ex" data-i="${i}"><div><b>${n}.</b> ${MarkForm(ex.q)}</div>${input}
        ${ex.hint ? `<div class="hint">Tipp: ${esc(ex.hint)}</div>` : ''}<div class="fb small mt-1"></div></div>`;
}
// feladatlista, szakaszcimekkel (ex.sec), ha vannak
export function ExercisesHtml(list, from = 0) {
    let last = null;
    return list.map((ex, k) => {
        const h = ex.sec && ex.sec !== last ? `<div class="lp-ex-sec">${esc(ex.sec)}</div>` : '';
        last = ex.sec || last;
        return h + ExerciseHtml(ex, from + k, k + 1);
    }).join('');
}
// sorba rakos feladatok kattintasai (egyszer kotjuk a gyokerre)
export function OrderClicks(root) {
    root.addEventListener('click', (e) => {
        const chip = e.target.closest('.lp-wchip');
        if (!chip) return;
        const box = chip.closest('.lp-order');
        const out = box.querySelector('.lp-order-out'), inn = box.querySelector('.lp-order-in');
        (chip.parentElement === out ? inn : out).appendChild(chip);
        box.querySelector('input[type=hidden]').value = [...out.querySelectorAll('.lp-wchip')].map(c => c.dataset.w).join(' ');
    });
}

// a felig kitoltott feladatlap valaszai; root alatt minden valtozasnal elmenti, change(valaszok) kapja meg
const Answers = (root) => Object.fromEntries([...root.querySelectorAll('input[name^="ex"]')].filter(x => (x.type === 'radio' ? x.checked : x.value)).map(x => [x.name, x.value]));
export function watchAnswers(root, change) {
    const Changed = () => change(Answers(root));
    root.addEventListener('input', Changed);
    root.addEventListener('click', (e) => { if (e.target.closest('.lp-wchip')) setTimeout(Changed); });
}
export function fillAnswers(root, answers) {
    for (const x of root.querySelectorAll('input[name^="ex"]')) {
        const value = answers[x.name];
        if (value === undefined) continue;
        if (x.type === 'radio') { x.checked = x.value === value; continue; }
        x.value = value;
        const box = x.closest('.lp-order');
        if (box) for (const word of value.split(' ')) { const chip = [...box.querySelectorAll('.lp-order-in .lp-wchip')].find(c => c.dataset.w === word); if (chip) box.querySelector('.lp-order-out').append(chip); }
    }
}
// egy allando feladatlap (lecke, olvasmany): a kitoltott valaszok visszateresre is megmaradnak, amig nem ellenorizte
function ResumeSheet(root, id) {
    const old = savedPlace(id);
    if (old) { fillAnswers(root, old); askResume(root, { where: `${Object.keys(old).length} válaszod már megvan`, again: () => { dropPlace(id); root.querySelectorAll('.lp-order-out .lp-wchip').forEach(c => c.closest('.lp-order').querySelector('.lp-order-in').append(c)); root.querySelectorAll('input').forEach(x => { if (x.type === 'radio') x.checked = false; else x.value = ''; }); } }); }
    watchAnswers(root, (answers) => keepPlace(id, answers));
}

export function CheckOne(ex, val) {
    if (ex.type === 'choice') return val === ex.a;
    const answers = Array.isArray(ex.a) ? ex.a : [ex.a];
    if (ex.type === 'combine') return answers.some(a => norm(a).replace(/,/g, '') === norm(val).replace(/,/g, ''));
    if (ex.type === 'order') { const N = (t) => norm(t).replace(/[.?!,]/g, '').replace(/\s+/g, ' ').trim(); return !!val && answers.some(a => N(a) === N(val)); }
    return answers.some(a => norm(a) === norm(val));
}

export async function CheckExercises(root, exercises, tag, moduleId, opts = {}) {
    let ok = 0, answered = 0;
    const wrongCombine = [];
    for (const [k, ex] of exercises.entries()) {
        const i = k + (opts.from || 0); // eltolas, ha egy oldalon tobb feladatsor van (a radiogombok neve ne utkozzon)
        const box = root.querySelector(`.lp-ex[data-i="${i}"]`);
        if (!box) continue;
        const inp = ex.type === 'choice' ? root.querySelector(`input[name="ex${i}"]:checked`) : root.querySelector(`input[name="ex${i}"]`);
        const val = inp ? inp.value : '';
        if (!val && opts.skipEmpty) { box.classList.remove('ok', 'bad'); box.querySelector('.fb').innerHTML = ''; continue; }
        answered++;
        const good = CheckOne(ex, val);
        box.classList.toggle('ok', good);
        box.classList.toggle('bad', !good);
        const right = Array.isArray(ex.a) ? ex.a[0] : ex.a;
        box.querySelector('.fb').innerHTML = good ? '<span class="text-success"><i class="fa-solid fa-check"></i> Helyes!</span>'
            : `<span class="text-danger"><i class="fa-solid fa-xmark"></i> Helyesen: <b>${esc(right)}</b></span>${ex.explain ? ` <span class="text-muted">– ${esc(ex.explain)}</span>` : ''}`;
        if (good) ok++;
        else if (val) {
            if (ex.type === 'combine') wrongCombine.push({ q: ex.q, val });
            try { await store.mistakeAdd({ category: tag, wrong: `${ex.q} → ${val}`, correct: right, note: moduleId }); } catch (e) { /* nem kritikus */ }
        }
    }
    const total = opts.skipEmpty ? answered : exercises.length;
    const score = total ? Math.round(ok / total * 100) : 0;
    if (moduleId && total) { try { await store.progressSet(moduleId, score); } catch (e) { /* */ } }
    return { ok, score, wrongCombine, total };
}

// melyik nyelvtani leckehez melyik vegtelen gyakorlo tartozik
const DRILL_OF = { 'g-word-order': 'mixed', 'g-to-be': 'to-be', 'g-present-simple': 'present-simple', 'g-present-continuous': 'present-continuous',
    'g-past-simple': 'past-simple', 'g-future': 'future', 'g-present-perfect': 'present-perfect', 'g-can-imperative': 'can', 'g-linking': 'compound' };

// melyik leckehez melyik szabalyalapu (mindig uj) feladatsor tartozik (js/data/gramgen.js)
const GEN_OF = { 'g-word-order': 'mix-tenses', 'g-present-simple': 'ps', 'g-present-continuous': ['ps', 'pc'], 'g-past-simple': 'past',
    'g-present-perfect': ['pp', 'ppc', 'past'], 'g-future': ['will', 'going', 'futc', 'futp'], 'g-conditionals': 'mix-cond', 'g-passive': 'passive',
    'g-past-continuous': ['pastc', 'past'], 'g-past-perfect': ['pastp', 'past'], 'g-causative': ['caus', 'make'], 'g-wish': 'wish', 'g-future-more': ['futc', 'futp'],
    'g-there-is': 'thereis', 'g-plural': 'plural', 'g-adverb': 'adverb', 'g-tags': 'tags', 'g-so-do-i': 'sodoi',
    'g-past-modals': 'pastmod', 'g-participle': 'participle', 'g-said-to': 'saidto', 'g-subjunctive': 'subj', 'g-inverted-if': 'invif', 'g-contrast': 'contrast', 'g-nominal': 'nominal' };
const GramLink = (t) => Array.isArray(t) ? t[0] : t;

function Grammar(main, m, head) {
    setAiContext(`Nyelvtan: ${m.title} (${m.level})`, m.html.replace(/<[^>]+>/g, ' '));
    main.innerHTML = `<div class="lp-page"><div class="row g-3">
        <div class="col-lg-7"><div class="lp-box lp-lesson lp-selectable">${head}${m.html}
            <div class="mt-3 d-flex flex-wrap gap-2">
                <button class="btn btn-sm btn-outline-secondary" id="lp_ai_explain"><i class="fa-solid fa-robot me-1"></i>Magyarázd el másképp</button>
                ${DRILL_OF[m.id] ? `<a class="btn btn-sm btn-ink" href="#/drill/${DRILL_OF[m.id]}"><i class="fa-solid fa-infinity me-1"></i>Végtelen gyakorlás ebből</a>` : ''}
            </div><div id="lp_gmirror"></div></div></div>
        <div class="col-lg-5"><div class="lp-box" id="lp_ex_box"><h3><i class="fa-solid fa-pen me-2 text-danger"></i>Gyakorlás</h3>
            ${m.exercises.length > 8 ? `<div class="small text-muted mb-1">${m.exercises.length} feladat, témakörönként. Nem kell egyszerre mindet megoldani: az Ellenőrzés csak a kitöltötteket értékeli.</div>` : ''}
            <div id="lp_ex">${ExercisesHtml(m.exercises)}</div>
            <button class="btn btn-lp mt-2" id="lp_check">Ellenőrzés</button>
            <div id="lp_result" class="mt-2"></div>
            ${GEN_OF[m.id] ? `<hr><h3 class="h6" style="font-weight:700"><i class="fa-solid fa-shuffle me-2 text-danger"></i>Mindig új feladatok</h3>
            <div class="small text-muted mb-2">Minden alkalommal más 10 feladat jön, szabályokból generálva (ingyen, végtelenül).</div>
            <div id="lp_gen10"></div>
            <div class="d-flex flex-wrap gap-2 mt-2"><button class="btn btn-sm btn-lp" id="lp_gen10_check">Ellenőrzés</button>
                <button class="btn btn-sm btn-outline-secondary" id="lp_gen10_new"><i class="fa-solid fa-rotate me-1"></i>Újabb 10</button>
                <a class="btn btn-sm btn-ink" href="#/gram/${GramLink(GEN_OF[m.id])}"><i class="fa-solid fa-spell-check me-1"></i>Gyakorló: ${esc(TOPIC_NAME[GramLink(GEN_OF[m.id])] || '')}</a></div>
            <div id="lp_gen10_res" class="mt-2"></div>` : ''}
            ${DRILL_OF[m.id] ? `<hr><div class="small text-muted mb-2">Még több mondat ebből, azonnal és ingyen (mindig újak):</div>
            <button class="btn btn-sm btn-ink" id="lp_more_btn"><i class="fa-solid fa-infinity me-1"></i>+10 új mondat sorba rakásra</button>
            <div id="lp_more" class="mt-2"></div>` : ''}
            <hr><div class="small text-muted mb-2">Kérj új feladatokat az AI-tól ugyanebből a témából:</div>
            <div class="d-flex flex-wrap gap-2">
                <button class="btn btn-sm btn-ink" data-gen="fill"><i class="fa-solid fa-wand-magic-sparkles me-1"></i>Új kitöltős</button>
                <button class="btn btn-sm btn-ink" data-gen="translate"><i class="fa-solid fa-language me-1"></i>Fordítós (magyar → angol)</button>
                <button class="btn btn-sm btn-ink" data-gen="combine"><i class="fa-solid fa-link me-1"></i>Mondatépítő</button>
            </div>
            <div id="lp_gen" class="mt-3"></div>
        </div></div></div></div>`;
    document.getElementById('lp_check').addEventListener('click', async () => {
        const r = await CheckExercises(document.getElementById('lp_ex'), m.exercises, m.tag, m.id, { skipEmpty: m.exercises.length > 8 });
        if (r.total === m.exercises.length) dropPlace('m:' + m.id);
        if (!r.total) { document.getElementById('lp_result').innerHTML = '<div class="lp-tip">Előbb oldj meg legalább egy feladatot.</div>'; return; }
        document.getElementById('lp_result').innerHTML = `<div class="lp-tip"><b>${r.ok} / ${r.total}</b> helyes (${r.score}%).
            ${r.score === 100 ? 'Szuper! 🎉' : 'A hibákat elmentettem a „Hibáim” közé, onnan újra gyakorolhatod.'}</div>
            ${r.wrongCombine.length && !store.isDemo() ? '<button class="btn btn-sm btn-outline-secondary" id="lp_ai_combine"><i class="fa-solid fa-robot me-1"></i>Lehet, hogy az én mondatom is jó? Nézze meg az AI</button>' : ''}`;
        const b = document.getElementById('lp_ai_combine');
        if (b) b.addEventListener('click', () => openAi('Ezeket a mondatokat fűztem össze, helyesek? Ha nem, magyarázd el magyarul, mi a hiba:\n' + r.wrongCombine.map(w => `${w.q}\nAz én válaszom: ${w.val}`).join('\n\n')));
        document.getElementById('lp_result').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
    OrderClicks(main);
    ResumeSheet(document.getElementById('lp_ex'), 'm:' + m.id);
    if (GEN_OF[m.id]) {
        let gen = [];
        const FROM = 200;
        const New = () => { gen = makeExercises(GEN_OF[m.id], 10); document.getElementById('lp_gen10').innerHTML = ExercisesHtml(gen, FROM); document.getElementById('lp_gen10_res').innerHTML = ''; };
        New();
        document.getElementById('lp_gen10_new').addEventListener('click', New);
        document.getElementById('lp_gen10_check').addEventListener('click', async () => {
            const r = await CheckExercises(document.getElementById('lp_gen10'), gen, m.tag, null, { skipEmpty: true, from: FROM });
            document.getElementById('lp_gen10_res').innerHTML = r.total ? `<div class="lp-tip"><b>${r.ok} / ${r.total}</b> helyes (${r.score}%).</div>` : '<div class="lp-tip">Előbb oldj meg legalább egy feladatot.</div>';
        });
    }
    document.getElementById('lp_more_btn')?.addEventListener('click', () => More(m));
    document.getElementById('lp_ai_explain').addEventListener('click', () => openAi(`Magyarázd el másképp, nagyon egyszerűen, magyarul ezt a nyelvtant: ${m.title}. Adj 3 hétköznapi példát.`));
    main.querySelectorAll('[data-gen]').forEach(b => b.addEventListener('click', () => Generate(m, b.dataset.gen)));
    renderGrammarMirror(document.getElementById('lp_gmirror'), m.id, m.tag);
    WordClicks(main, m.id);
}

// +10 helyben generalt sorba rakos mondat a lecke temajabol (sentgen.js, nincs AI-koltseg)
function More(m) {
    const box = document.getElementById('lp_more');
    const lv = { A1: 2, A2: 3, B1: 4, B2: 5, C1: 5 }[m.level] || 3;
    const exs = Array.from({ length: 10 }, () => {
        const s = makeSentence({ level: lv, topic: DRILL_OF[m.id] });
        return { type: 'order', end: s.end ?? s.text.slice(-1), q: `${s.form ? s.form[0].toUpperCase() + s.form.slice(1) : 'Mondat'} · ${s.label}: ${s.hu.map(h => h[1]).join(' · ')}`, a: s.alts.map(t => t.join(' ')), hint: s.tip, keep: [s.tiles[0]].filter(w => /^[A-Z]/.test(w) && w !== s.tiles[0].toUpperCase() && !/^(The|A|An|My|Your|His|Her|Our|Their|We|You|He|She|It|They|Do|Does|Did|Is|Are|Am|Was|Were|Have|Has|Will|Can|What|Where|When|Why|How|Who|Which|Every|Last|Next|Yesterday|Tomorrow|Today|Always|Often|Usually|Sometimes|Never|In|On|At)$/.test(w)) };
    });
    box.innerHTML = `<div id="lp_more_ex">${exs.map(ExerciseHtml).join('')}</div><button class="btn btn-sm btn-lp" id="lp_more_check">Ellenőrzés</button> <button class="btn btn-sm btn-outline-secondary" id="lp_more_new">Újabb 10</button><div id="lp_more_res" class="mt-2"></div>`;
    document.getElementById('lp_more_check').addEventListener('click', async () => {
        const res = await CheckExercises(document.getElementById('lp_more_ex'), exs, m.tag, null, { skipEmpty: true });
        document.getElementById('lp_more_res').innerHTML = `<div class="lp-tip">${res.ok} / ${res.total} helyes.</div>`;
    });
    document.getElementById('lp_more_new').addEventListener('click', () => More(m));
}

async function Generate(m, kind) {
    const box = document.getElementById('lp_gen');
    if (store.isDemo()) { box.innerHTML = '<div class="small text-danger">Bemutató módban nincs AI.</div>'; return; }
    box.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Készítem a feladatokat…';
    try {
        const r = await store.aiCall('exercises', { topic: m.title, level: m.level, kind, count: 5 });
        const exs = (r.exercises || []).map(e => ({ type: kind === 'combine' ? 'combine' : 'fill', q: e.q, a: e.answers, explain: e.explain_hu }));
        if (!exs.length) throw new Error('Nem jött feladat, próbáld újra.');
        box.innerHTML = `<div id="lp_gen_ex">${exs.map(ExerciseHtml).join('')}</div><button class="btn btn-sm btn-lp" id="lp_gen_check">Ellenőrzés</button><div id="lp_gen_res" class="mt-2"></div>`;
        document.getElementById('lp_gen_check').addEventListener('click', async () => {
            const res = await CheckExercises(document.getElementById('lp_gen_ex'), exs, m.tag, null);
            document.getElementById('lp_gen_res').innerHTML = `<div class="lp-tip">${res.ok} / ${exs.length} helyes.</div>`;
        });
    } catch (e) { box.innerHTML = `<div class="small text-danger">${esc(e.message)}</div>`; }
}

// kattintas egy szora az olvasoban / leckeben
function WordClicks(root, source) {
    root.addEventListener('click', (e) => {
        const w = e.target.closest('.lp-reading .w');
        if (w) {
            root.querySelectorAll('.w.sel').forEach(x => x.classList.remove('sel'));
            w.classList.add('sel');
            const par = w.closest('p');
            showWordPop(w.textContent, SentenceOf(par ? par.textContent : '', w.textContent), w.getBoundingClientRect(), source);
            return;
        }
        const en = e.target.closest('.lp-lesson .lp-en');
        if (en && !window.getSelection().toString()) speak(en.textContent);
    });
}

async function Reading(main, m, head) {
    setAiContext(`Olvasmány: ${m.title} (${m.level})`, m.text);
    const known = new Set((await store.glossaryList()).map(g => g.word));
    main.innerHTML = `<div class="lp-page"><div class="row g-3">
        <div class="col-lg-8"><div class="lp-box">${head}
            <div class="d-flex flex-wrap gap-2 mb-3">
                <button class="btn btn-sm btn-ink" id="lp_read_all"><i class="fa-solid fa-volume-high me-1"></i>Felolvasás</button>
                <button class="btn btn-sm btn-outline-secondary" id="lp_read_slow"><i class="fa-solid fa-gauge-simple me-1"></i>Lassan</button>
                <button class="btn btn-sm btn-outline-secondary" id="lp_read_stop"><i class="fa-solid fa-stop"></i></button>
                <button class="btn btn-sm btn-outline-secondary" id="lp_read_ai"><i class="fa-solid fa-robot me-1"></i>Fordítsd le / magyarázd</button>
            </div>
            <div class="small text-muted mb-2"><i class="fa-solid fa-hand-pointer me-1"></i>Koppints bármelyik szóra (vagy jelölj ki több szót), és látod a jelentését és a kiejtését. A sárgák már a szótárfüzetedben vannak.</div>
            <div class="lp-reading lp-selectable">${clickableText(m.text, known)}</div>
        </div></div>
        <div class="col-lg-4"><div class="lp-box"><h3><i class="fa-solid fa-circle-question me-2 text-danger"></i>Kérdések</h3>
            <div id="lp_q">${m.questions.map((q, i) => ExerciseHtml({ type: 'choice', q: q.q, options: q.options, a: q.a }, i)).join('')}</div>
            <button class="btn btn-lp mt-2" id="lp_check">Ellenőrzés</button><div id="lp_result" class="mt-2"></div>
        </div></div></div></div>`;
    document.getElementById('lp_read_all').addEventListener('click', () => speak(m.text, 0.95));
    document.getElementById('lp_read_slow').addEventListener('click', () => speak(m.text, 0.7));
    document.getElementById('lp_read_stop').addEventListener('click', () => speechSynthesis.cancel());
    document.getElementById('lp_read_ai').addEventListener('click', () => openAi('Fordítsd le magyarra ezt a szöveget bekezdésenként, és emeld ki a 8 legfontosabb szót kiejtéssel (magyaros átírással).'));
    document.getElementById('lp_check').addEventListener('click', async () => {
        const exs = m.questions.map(q => ({ type: 'choice', q: q.q, options: q.options, a: q.a }));
        const r = await CheckExercises(main, exs, 'olvasásértés', m.id);
        dropPlace('m:' + m.id);
        document.getElementById('lp_result').innerHTML = `<div class="lp-tip"><b>${r.ok} / ${exs.length}</b> helyes (${r.score}%).</div>`;
    });
    WordClicks(main, m.id);
    ResumeSheet(document.getElementById('lp_q'), 'm:' + m.id);
}

function Writing(main, m, head) {
    setAiContext(`Írás: ${m.title} (${m.level}) – feladat: ${m.taskEn || m.task}${m.input ? '\nA kiinduló szöveg: ' + m.input.text : ''}`, '', `Írás: ${m.title} (${m.level})`);
    const key = 'lp_draft_' + m.id;
    // gyakorlo mod: minden segito latszik; vizsga mod: mint az igazi vizsgan, segito nelkul, AI ertekeles csak bekuldes utan
    const exam = localStorage.getItem('lp_write_mode') === 'exam';
    const known = new Set();
    const taskHtml = m.taskEn
        ? `<div class="lp-tip"><b>Task:</b> <span class="lp-selectable" style="white-space:pre-line">${esc(m.taskEn)}</span><br><small>Terjedelem: ${m.min}–${m.max} szó</small>
            ${!exam && m.task ? `<details class="mt-1"><summary class="small">Magyar segítség</summary><div class="small">${esc(m.task)}</div></details>` : ''}</div>`
        : `<div class="lp-tip"><b>Feladat:</b> ${esc(m.task)}<br><small>Terjedelem: ${m.min}–${m.max} szó</small></div>`;
    const inputHtml = m.input ? `<div class="lp-letter-input mb-3" style="border:1px solid #dee2e6;border-left:4px solid var(--bs-danger, #dc3545);border-radius:4px;padding:10px 14px;background:#fff">
            <div class="small text-muted mb-1"><i class="fa-solid fa-envelope me-1"></i>${esc(m.input.kind || 'A kiinduló szöveg')} ${exam ? '' : '· koppints bármelyik szóra'}</div>
            <div class="lp-reading lp-selectable" style="white-space:pre-line;font-size:15px">${clickableText(m.input.text, known)}</div></div>` : '';
    const modelHtml = m.model ? `<details class="mb-3" id="lp_model_box" ${exam ? 'hidden' : ''}><summary class="fw-bold"><i class="fa-solid fa-envelope-open-text me-1 text-danger"></i>Mintalevél (előbb próbáld meg magad!)</summary>
                <div class="lp-reading lp-selectable mt-2" style="white-space:pre-line;font-size:16px">${clickableText(m.model, known)}</div>
                <button class="btn btn-sm btn-light" id="lp_model_say"><i class="fa-solid fa-volume-high"></i> Felolvasás</button></details>` : '';
    const templateHtml = m.template && !exam ? `<details class="mb-3"><summary class="fw-bold"><i class="fa-solid fa-clipboard-list me-1 text-danger"></i>Egyszerű sablon – tanuld meg, és csak a ___ helyeket cseréld</summary>
                <div class="lp-reading lp-selectable mt-2" style="white-space:pre-line;font-size:16px">${clickableText(m.template, known)}</div>
                <button class="btn btn-sm btn-light" id="lp_tpl_use"><i class="fa-solid fa-paste"></i> Sablon a szövegdobozba</button></details>` : '';
    const helpers = exam ? `<div class="col-lg-5"><div class="lp-box"><h3><i class="fa-solid fa-stopwatch me-2 text-danger"></i>Vizsga mód</h3>
            <p class="small">Mint az igazi vizsgán: nincs mintalevél, nincsenek kifejezések. Írd meg a levelet, aztán nyomd meg a <b>Beküldés</b> gombot: az AI csak utána értékel, és akkor nézheted meg a mintalevelet is.</p>
            <p class="small text-muted mb-0">Tipp: figyelj, hogy minden pontra válaszolj, és a terjedelem ${m.min}–${m.max} szó legyen.</p></div></div>`
        : `<div class="col-lg-5"><div class="lp-box"><h3><i class="fa-solid fa-puzzle-piece me-2 text-danger"></i>Hasznos fordulatok</h3>
            <p class="small text-muted">Koppints egy fordulatra, és beillesztem a szövegbe. 🔊 = kiejtés</p>
            ${m.phrases.map(([en, hu], i) => `<div class="d-flex align-items-start gap-2 mb-2"><button class="btn btn-sm btn-light" data-say="${i}"><i class="fa-solid fa-volume-high"></i></button>
                <div><a href="#" data-ins="${i}" class="lp-en text-decoration-none">${esc(en)}</a><div class="small text-muted">${esc(hu)}</div></div></div>`).join('')}
            ${m.frame ? `<hr><h3 class="mt-2"><i class="fa-solid fa-table-list me-2 text-danger"></i>${esc(m.frameTitle || 'A hivatalos levél felépítése')}</h3>
                <ol class="small ps-3">${m.frame.map(([a, b]) => `<li class="mb-1"><b>${esc(a)}</b><br><span class="text-muted">${esc(b)}</span></li>`).join('')}</ol>
                <a href="#/m/g-letter-mistakes" class="small">A leggyakoribb levélírási hibák <i class="fa-solid fa-arrow-right"></i></a>` : ''}
            <hr><h3 class="mt-2"><i class="fa-solid fa-link me-2 text-danger"></i>Kötőszavak</h3>
            <p class="small">${['and', 'but', 'so', 'because', 'although', 'however,', 'moreover,', 'therefore,', 'as a result,', 'in addition,', 'on the other hand,', 'which', 'who', 'when', 'while'].map(w => `<a href="#" class="badge text-bg-light text-decoration-none me-1 mb-1" data-word="${w}">${w}</a>`).join('')}</p>
            <a href="#/m/g-linking" class="small">Mondatok összefűzése lecke <i class="fa-solid fa-arrow-right"></i></a>
        </div></div>`;
    main.innerHTML = `<div class="lp-page"><div class="row g-3">
        <div class="col-lg-7"><div class="lp-box">${head}
            <div class="btn-group btn-group-sm mb-2" role="group" aria-label="Mód">
                <button class="btn ${exam ? 'btn-outline-secondary' : 'btn-ink'}" data-mode="practice"><i class="fa-solid fa-graduation-cap me-1"></i>Gyakorló mód</button>
                <button class="btn ${exam ? 'btn-ink' : 'btn-outline-secondary'}" data-mode="exam"><i class="fa-solid fa-stopwatch me-1"></i>Vizsga mód</button>
            </div>
            ${taskHtml}${inputHtml}${templateHtml}${modelHtml}
            <textarea class="form-control" id="lp_text" rows="14" spellcheck="false" placeholder="Írd ide a leveled angolul…">${esc(localStorage.getItem(key) || '')}</textarea>
            <div class="d-flex justify-content-between align-items-center mt-2 flex-wrap gap-2">
                <span class="small text-muted" id="lp_wc"></span>
                <div class="d-flex gap-2 flex-wrap"><button class="btn btn-outline-secondary btn-sm" id="lp_tts"><i class="fa-solid fa-volume-high"></i> Felolvasás</button>
                <button class="btn btn-outline-secondary btn-sm" id="lp_grade_w" title="Pontozás a választott vizsga (ECL, Origó, BME, LanguageCert, Cambridge) hivatalos szempontjai szerint"><i class="fa-solid fa-file-signature me-1"></i>Vizsgapontozás</button>
                ${exam ? '<button class="btn btn-lp" id="lp_submit_w"><i class="fa-solid fa-paper-plane me-1"></i>Beküldés és értékelés</button>' : '<button class="btn btn-lp" id="lp_check_w"><i class="fa-solid fa-robot me-1"></i>Ellenőrzés AI-val</button>'}</div>
            </div>
            <div id="lp_feedback" class="mt-3"></div>
        </div></div>
        ${helpers}</div></div>`;
    main.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', () => {
        localStorage.setItem('lp_write_mode', b.dataset.mode);
        Writing(main, m, head);
    }));
    const ta = document.getElementById('lp_text');
    const Wc = () => {
        const n = wordCount(ta.value);
        document.getElementById('lp_wc').innerHTML = `${n} szó ${n < m.min ? `<span class="text-danger">(még legalább ${m.min - n})</span>` : n > m.max ? '<span class="text-danger">(túl hosszú)</span>' : '<span class="text-success"><i class="fa-solid fa-check"></i></span>'}`;
        localStorage.setItem(key, ta.value);
    };
    ta.addEventListener('input', Wc);
    ownWords(ta);
    Wc();
    const Insert = (txt) => {
        const s = ta.selectionStart ?? ta.value.length;
        ta.value = ta.value.slice(0, s) + txt + ' ' + ta.value.slice(ta.selectionEnd ?? s);
        ta.focus();
        Wc();
    };
    main.querySelectorAll('[data-ins]').forEach(a => a.addEventListener('click', (e) => { e.preventDefault(); Insert(m.phrases[+a.dataset.ins][0].split(' / ')[0].replace(/\s*\(.*?\)\s*/g, ' ').trim()); }));
    main.querySelectorAll('[data-say]').forEach(b => b.addEventListener('click', () => speak(m.phrases[+b.dataset.say][0].split(' / ')[0])));
    main.querySelectorAll('[data-word]').forEach(a => a.addEventListener('click', (e) => { e.preventDefault(); Insert(a.dataset.word); }));
    document.getElementById('lp_tts').addEventListener('click', () => speak(ta.value));
    const ms = document.getElementById('lp_model_say');
    if (ms) ms.addEventListener('click', () => speak(m.model));
    const tu = document.getElementById('lp_tpl_use');
    if (tu) tu.addEventListener('click', () => {
        if (ta.value.trim()) { toast('A szövegdobozban már van szöveg. Töröld ki, és utána tedd be a sablont.'); return; }
        ta.value = m.template; Wc(); ta.focus();
    });
    document.getElementById('lp_grade_w').addEventListener('click', () => openEssay({
        task: (m.taskEn || m.task || '') + (m.input ? `\n\n${m.input.kind || 'Input'}:\n${m.input.text}` : ''),
        title: m.title, min: m.min, max: m.max, level: m.level, text: ta.value, type: m.type,
    }));
    const ck = document.getElementById('lp_check_w');
    if (ck) ck.addEventListener('click', () => CheckText(m, ta.value, 'writing'));
    const sb = document.getElementById('lp_submit_w');
    if (sb) sb.addEventListener('click', async () => {
        if (wordCount(ta.value) < 3) { document.getElementById('lp_feedback').innerHTML = '<div class="text-danger small">Írj egy kicsit többet.</div>'; return; }
        ta.readOnly = true;
        sb.disabled = true;
        const mb = document.getElementById('lp_model_box');
        if (mb) mb.hidden = false;
        await CheckText(m, ta.value, 'writing');
        sb.outerHTML = '<button class="btn btn-outline-secondary btn-sm" id="lp_again_w"><i class="fa-solid fa-rotate-left me-1"></i>Újra írom</button>';
        document.getElementById('lp_again_w').addEventListener('click', () => { ta.readOnly = false; Writing(main, m, head); });
    });
    WordClicks(main, m.id);
}

// iras / beszed ellenorzes AI-val: javitas, hibak a hibafigyelobe, elirt szavak a szoszedetbe
async function CheckText(m, text, kind) {
    const fb = document.getElementById('lp_feedback');
    if (wordCount(text) < 3) { fb.innerHTML = '<div class="text-danger small">Írj egy kicsit többet.</div>'; return; }
    if (store.isDemo()) {
        fb.innerHTML = `<div class="lp-tip">Bemutató módban nincs AI-javítás. Szószám: ${wordCount(text)}.</div>`;
        await store.writingAdd(m.id, text, null);
        await store.progressSet(m.id, 50);
        return;
    }
    fb.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Az AI átnézi…';
    try {
        const r = await store.aiCall('check_text', { text, task: m.task || (m.prompts || []).join(' '), level: m.level, kind });
        const misspelled = r.misspelled || [];
        for (const mk of r.mistakes || []) {
            try { await store.mistakeAdd({ category: mk.category, wrong: mk.wrong, correct: mk.correct, note: mk.explanation_hu }); } catch (e) { /* */ }
        }
        let added = 0;
        for (const s of misspelled) {
            try {
                const { existed } = await store.glossaryAdd({ word: s.correct, meaning: s.meaning_hu || '', phonetic: s.phonetic_hu || phoneticHu(s.correct).phon, example: `Elírtad így: ${s.wrong}`, source: m.id });
                if (!existed) added++;
            } catch (e) { /* */ }
        }
        await store.writingAdd(m.id, text, r);
        await store.progressSet(m.id, Math.max(0, Math.min(100, Math.round(r.score ?? 70))));
        document.dispatchEvent(new CustomEvent('lp:glossary-changed'));
        fb.innerHTML = `<div class="lp-tip"><b>Pontszám: ${esc(r.score)}/100</b> – ${esc(r.summary_hu || '')}</div>
            ${(r.mistakes || []).map(x => `<div class="lp-fix"><span class="wrong">${esc(x.wrong)}</span> → <span class="right">${esc(x.correct)}</span><span class="cat">${esc(x.category)}</span><div class="small mt-1">${esc(x.explanation_hu)}</div></div>`).join('')}
            ${misspelled.length ? `<div class="small mt-2"><i class="fa-solid fa-book me-1"></i>Elírt szavak: ${misspelled.map(s => `<b>${esc(s.correct)}</b> (nem ${esc(s.wrong)})`).join(', ')}${added ? ` – ${added} bekerült a szótárfüzetedbe.` : ''}</div>` : ''}
            ${r.corrected ? `<h4 class="mt-3" style="font-size:16px;font-weight:700">Javított változat</h4><div class="lp-box lp-reading" style="font-size:16px">${esc(r.corrected).replace(/\n/g, '<br>')}</div>` : ''}
            ${r.better_sentences && r.better_sentences.length ? `<h4 style="font-size:16px;font-weight:700">Összefűzve szebben</h4>${r.better_sentences.map(b => `<div class="lp-ex"><div class="text-muted small">${esc(b.original)}</div><div class="lp-en">${esc(b.improved)}</div><div class="small">${esc(b.why_hu || '')}</div></div>`).join('')}` : ''}`;
    } catch (e) {
        fb.innerHTML = `<div class="text-danger small">${esc(e.message)}</div>`;
    }
}

function Speaking(main, m, head) {
    setAiContext(`Beszéd: ${m.title} (${m.level})`, m.prompts.join('\n'));
    let idx = 0;
    const answers = [];
    main.innerHTML = `<div class="lp-page"><div class="lp-box" style="max-width:760px;margin:0 auto">${head}
        <div id="lp_sp"></div><div id="lp_feedback" class="mt-3"></div></div></div>`;
    const Draw = () => {
        const sp = document.getElementById('lp_sp');
        if (idx >= m.prompts.length) {
            sp.innerHTML = `<div class="lp-tip">Kész! Itt vannak a válaszaid:</div>${answers.map((a, i) => `<div class="lp-ex"><div class="small text-muted">${esc(m.prompts[i])}</div><div>${esc(a || '–')}</div></div>`).join('')}
                <button class="btn btn-lp" id="lp_sp_check"><i class="fa-solid fa-robot me-1"></i>Értékelés AI-val</button> <button class="btn btn-outline-secondary" id="lp_sp_again">Újra</button>`;
            document.getElementById('lp_sp_check').addEventListener('click', () => CheckText(m, m.prompts.map((p, i) => `Q: ${p}\nA: ${answers[i] || ''}`).join('\n'), 'speaking'));
            document.getElementById('lp_sp_again').addEventListener('click', () => { idx = 0; answers.length = 0; Draw(); });
            store.progressSet(m.id, 100);
            return;
        }
        const q = m.prompts[idx];
        sp.innerHTML = `<div class="lp-card"><div class="small text-muted mb-2">${idx + 1}. kérdés / ${m.prompts.length}</div>
            <div class="big mb-3" style="font-size:22px">${esc(q)}</div>
            <button class="btn btn-sm btn-light mb-3" id="lp_sp_say"><i class="fa-solid fa-volume-high"></i> Meghallgatom</button>
            <div><button class="btn btn-lp btn-lg rounded-circle" id="lp_sp_mic" style="width:72px;height:72px" ${canListen() ? '' : 'disabled'}><i class="fa-solid fa-microphone"></i></button></div>
            <div class="small text-muted mt-2">${canListen() ? 'Nyomd meg, és válaszolj angolul.' : 'Ez a böngésző nem ismeri fel a beszédet. Írd be a választ:'}</div>
            <textarea class="form-control mt-2" id="lp_sp_text" rows="3" placeholder="A válaszod (felismerve vagy begépelve)"></textarea>
            <button class="btn btn-ink mt-2" id="lp_sp_next">Következő <i class="fa-solid fa-arrow-right"></i></button></div>`;
        speak(q);
        document.getElementById('lp_sp_say').addEventListener('click', () => speak(q));
        document.getElementById('lp_sp_mic').addEventListener('click', async (e) => {
            const btn = e.currentTarget;
            btn.classList.add('mic-on');
            try {
                const alts = await listen();
                if (alts.length) document.getElementById('lp_sp_text').value = alts[0];
            } catch (ex) { toast(ex.message, 4000); }
            btn.classList.remove('mic-on');
        });
        document.getElementById('lp_sp_next').addEventListener('click', () => { answers[idx] = document.getElementById('lp_sp_text').value.trim(); idx++; Draw(); });
    };
    Draw();
}
