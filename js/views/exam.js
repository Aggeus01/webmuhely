// Probavizsgak: vizsgalista (#/exams) es a vizsga futtatasa (#/exam/:id).
// Objektiv feladatok: azonnali pontozas. Iras, forditas, kozvetites, beszed: AI ertekeli (0-100).
import * as store from '../store.js';
import { esc, toast, norm, listen, canListen, levelBadge, wordCount } from '../ui.js';
import { EXAMS, EXAM_INFO, EXAM_LINKS, SKILL_HU, examById, examsOf, loadExam, passRule, passText, PRACTICE } from '../data/exams.js';
import { playScript, stopScript, mountExamRecorder } from '../examvoice.js';
import { setAiContext } from '../ai.js';
import { examLock, examUnlock, examHelped, examClose, HELP_HTML } from '../fairplay.js';
import { ownWords } from '../ownwords.js';
import { featureOn } from '../features.js';
import { LEVELS } from '../data/content.js';

const EXAM_ORDER = ['LanguageCert', 'ECL', 'Origó', 'BME', 'Cambridge'];
const EXAM_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
export const MAX_PLAYS = 2;      // hallott szoveg legfeljebb ketszer
const AI_KEY = 'lp_ai_exam';

// egy feladatsor gombja: a teljes hosszusaguak szamozva, utanuk a rovid probak
function Chip(x, best, label) {
    const sc = best.get(x.id);
    return `<a class="btn btn-sm ${sc != null ? 'btn-success' : x.full ? 'btn-ink' : 'btn-outline-secondary'}" href="#/exam/${x.id}" title="${esc(x.title)}, kb. ${x.minutes} perc">${label || (x.full ? `${x.set}. próbavizsga` : 'Rövid próba')}${sc != null ? ` · ${sc}%` : ''}</a>`;
}
function Sizes(x) {
    const n = k => x.parts.filter(p => p.skill === k).reduce((a, p) => a + (p.n || 0), 0);
    return x.full ? `${n('reading') + n('use')} olvasás- és ${n('listening')} hallásfeladat, kb. ${String(Math.round(x.minutes / 6) / 10).replace('.', ',')} óra` : '';
}

// ---------------- vizsgalista ----------------
function ShowFit(user) { const { app, mine } = store.settingsNow(); return !!user && featureOn('examfit', user, app, mine); }
export async function viewExams(main) {
    setAiContext('Nyelvvizsgák, próbavizsgák');
    const user = store.currentUser();
    let best = new Map();
    if (user) { try { best = new Map((await store.progressList()).map(p => [p.module_id, p.score])); } catch (e) { /* */ } }
    main.innerHTML = `<div class="lp-page">
        <div class="lp-section-title"><i class="fa-solid fa-award"></i>Próbavizsgák</div>
        ${ShowFit(user) ? '<a class="lp-box d-flex align-items-center gap-2 text-reset text-decoration-none" href="#/which"><i class="fa-solid fa-signs-post text-danger fa-lg"></i><span><b>Melyik nyelvvizsga való nekem?</b> Megnézzük, miben vagy erős, és ajánlunk hozzá vizsgát.</span></a>' : ''}
        <a class="lp-box d-flex align-items-center gap-2 text-reset" href="#/stress" style="text-decoration:none"><i class="fa-solid fa-heart-pulse text-danger fa-lg"></i><span><b>Vizsgastressz-tréner:</b> gyakorold a gyors döntést időnyomás és háttérzaj mellett.</span></a>
        <p class="text-muted">${EXAMS.some(x => x.full) ? 'A számozott próbavizsgák teljes hosszúságúak: annyi szöveg, kérdés és idő, mint az igazi vizsgán. A rövid próba ismerkedésre jó.' : 'A rövid próbák az igazi vizsgánál rövidebbek, ismerkedésre jók.'} A szövegek saját, eredeti anyagok. A hivatalos mintafeladatokat a vizsgaközpontok oldalán találod (linkek lent). A pontos, aktuális szabályokat (időtartam, pontozás, díjak) mindig ott nézd meg.</p>
        ${EXAM_ORDER.map(name => `<div class="lp-box">
            <div class="d-flex flex-wrap align-items-center gap-2 mb-1"><h3 class="mb-0 me-auto"><i class="fa-solid fa-award text-danger me-2"></i>${esc(name)}</h3>
                ${EXAM_LINKS[name] ? `<a class="small" href="${EXAM_LINKS[name]}" target="_blank" rel="noopener">Hivatalos mintafeladatok <i class="fa-solid fa-arrow-up-right-from-square"></i></a>` : ''}</div>
            <p class="small text-muted mb-2">${esc(EXAM_INFO[name] || '')}</p>
            ${EXAM_LEVELS.map(lv => {
                const list = examsOf(name, lv);
                return list.length ? `<div class="lp-ex-row">${levelBadge(lv)}<div class="d-flex flex-wrap gap-1">${list.map(x => Chip(x, best)).join('')}</div>
                    <span class="small text-muted ms-auto">${Sizes(list[0])}</span></div>` : '';
            }).join('')}</div>`).join('')}
        <div class="lp-box"><h3><i class="fa-solid fa-seedling text-danger me-2"></i>Kezdő gyakorló feladatsorok</h3>
            <p class="small text-muted mb-2">Vizsgaszerű feladatok A1–A2 szinten. Ezek nem egy létező vizsgát követnek.</p>
            ${EXAM_LEVELS.map(lv => { const list = examsOf('Gyakorló', lv); return list.length ? `<div class="lp-ex-row">${levelBadge(lv)}<div class="d-flex flex-wrap gap-1">${list.map((x, i) => Chip(x, best, `${i + 1}. feladatsor`)).join('')}</div></div>` : ''; }).join('')}</div>
        <div class="lp-box" id="lp_xp"></div>
        <div class="lp-box"><h3><i class="fa-solid fa-robot text-danger me-2"></i>Új gyakorló feladatsor AI-val</h3>
            <p class="small text-muted">Ha a fenti feladatokat már megoldottad, az AI bármelyik vizsga formátumában készít újat. Minden új feladat bekerül a <a href="#/bank/exam_part">közös feladatbankba</a>, ahol a korábbiakat is megtalálod.</p>
            ${!user || store.isDemo() ? '<div class="small text-muted">Ehhez be kell lépned (és az AI-t be kell állítani).</div>' : `<form id="lp_aigen" class="row g-2 align-items-end">
                <div class="col-sm-3"><label class="form-label small">Vizsga</label><select class="form-select" name="exam">${EXAM_ORDER.map(e => `<option>${esc(e)}</option>`).join('')}</select></div>
                <div class="col-sm-2"><label class="form-label small">Szint</label><select class="form-select" name="level">${LEVELS.map(l => `<option ${l === user.level ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
                <div class="col-sm-4"><label class="form-label small">Feladat</label><select class="form-select" name="skill">
                    <option value="reading">Olvasás (szöveg + kérdések)</option><option value="use">Nyelvhelyesség (kitöltős)</option><option value="listening">Hallás (felolvasott szöveg + kérdések)</option></select></div>
                <div class="col-sm-3"><button class="btn btn-lp w-100"><i class="fa-solid fa-wand-magic-sparkles me-1"></i>Készítsd el</button></div></form>
                <div id="lp_aigen_msg" class="small mt-2"></div>`}
        </div></div>`;
    PracticeBox(document.getElementById('lp_xp'), best, user);
    const f = document.getElementById('lp_aigen');
    if (f) f.addEventListener('submit', async (e) => {
        e.preventDefault();
        const msg = document.getElementById('lp_aigen_msg');
        const btn = f.querySelector('button');
        btn.disabled = true;
        msg.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Az AI összeállítja a feladatsort (fél perc is lehet)…';
        try {
            const r = await store.aiCall('mock_part', { exam: f.exam.value, level: f.level.value, skill: f.skill.value });
            const part = PartFromAi(r, f.skill.value);
            // a kozos bankba is mentjuk, hogy masok is gyakorolhassanak vele (admin jovahagyas utan)
            let bank = '';
            try { bank = (await store.contentAdd({ kind: 'exam_part', level: f.level.value, topic: `${f.exam.value} · ${f.skill.value}`, title: part.title, data: { exam: f.exam.value, skill: f.skill.value, r } }))?.id; } catch (e2) { /* a bank tabla meg nincs letrehozva */ }
            openExamPart({ exam: f.exam.value, level: f.level.value, skill: f.skill.value, r, bank });
        } catch (ex) { msg.innerHTML = `<span class="text-danger">${esc(ex.message)}</span>`; }
        btn.disabled = false;
    });
}

// AI-val keszult (vagy a bankbol valasztott) feladatresz megnyitasa probavizsgakent
// bank: a kozos bank teteleinek azonositoja; ezzel mentjuk el, hogy mar megoldotta (xb-<id>)
export function openExamPart({ exam: name, level, skill, r, bank = '' }) {
    const part = PartFromAi(r, skill);
    const exam = { id: 'x-ai', exam: name, level, minutes: part.minutes, title: `${name} ${level} – AI gyakorló`, intro: r.instructions_hu || '', parts: [part], bank };
    sessionStorage.setItem(AI_KEY, JSON.stringify(exam));
    localStorage.removeItem('lp_exam_x-ai');
    location.hash = '#/exam/x-ai';
    if (location.hash === '#/exam/x-ai') window.dispatchEvent(new HashChangeEvent('hashchange'));
}

// ---------------- vizsgagyakorlo: kulon feladatok vizsgareszenkent ----------------
const XP_SKILLS = ['reading', 'use', 'listening', 'writing', 'speaking'];
const XP_ICON = { reading: 'fa-book-open', use: 'fa-spell-check', listening: 'fa-headphones', writing: 'fa-pen-nib', speaking: 'fa-comments' };
async function PracticeBox(box, best, user) {
    if (!box) return;
    // a kozos bank vizsgafeladatai (ejszaka vagy keresre AI-val keszultek) a beepitettek utan; a hallas a Hallas oldalon nyilik meg
    const FromBank = rows => rows.filter(r => r.status === 'approved' && EXAM_ORDER.includes(String(r.topic).split(' · ')[0])).map(r => {
        const [exam, skill] = r.topic.split(' · ');
        return { id: (skill === 'listening' ? 'lx-' : 'xb-') + r.id, bank: r.id, exam, skill, level: r.level, title: r.title };
    });
    let ALL = PRACTICE;
    let lv = localStorage.getItem('lp_xp_level') || (user && EXAM_LEVELS.includes(user.level) ? user.level : 'B1');
    let sk = localStorage.getItem('lp_xp_skill') || 'reading';
    const Draw = () => {
        const count = s => ALL.filter(x => x.level === lv && x.skill === s).length;
        if (!count(sk)) sk = XP_SKILLS.find(count) || sk;
        const list = ALL.filter(x => x.level === lv && x.skill === sk);
        const done = list.filter(x => best.has(x.id)).length;
        box.innerHTML = `<h3><i class="fa-solid fa-dumbbell text-danger me-2"></i>Vizsgagyakorló: külön feladatok vizsgarészenként</h3>
            <p class="small text-muted mb-2">Egy-egy vizsgarész külön, saját új szöveggel és feladattal, a vizsgák feladattípusai szerint (${ALL.length} feladat). Válassz szintet és készséget, és gyakorold, ami neked nehéz.</p>
            <div class="d-flex flex-wrap gap-1 mb-2">${EXAM_LEVELS.map(l => `<button class="btn btn-sm ${l === lv ? 'btn-lp' : 'btn-outline-secondary'}" data-xl="${l}">${l}</button>`).join('')}</div>
            <div class="d-flex flex-wrap gap-1 mb-3">${XP_SKILLS.map(s => `<button class="btn btn-sm ${s === sk ? 'btn-ink' : 'btn-outline-secondary'}" data-xs="${s}" ${count(s) ? '' : 'disabled'}><i class="fa-solid ${XP_ICON[s]} me-1"></i>${SKILL_HU[s]} (${count(s)})</button>`).join('')}</div>
            ${list.length ? `<div class="small text-muted mb-2">Kész: ${done} / ${list.length}</div><div class="lp-tiles">${list.map(x => {
                const sc = best.get(x.id);
                return `<a class="lp-tile ${sc != null ? 'done' : ''}" ${x.bank && x.skill !== 'listening' ? `data-xb="${esc(x.bank)}" ` : ''}href="${x.bank ? (x.skill === 'listening' ? `#/listening/${esc(x.id)}` : '#/exams') : `#/exam/${x.id}`}">
                    <div class="d-flex justify-content-between align-items-start"><div class="lp-tile-icon"><i class="fa-solid ${XP_ICON[x.skill]}"></i></div>${levelBadge(x.level)}</div>
                    <div class="lp-tile-title">${esc(x.title)}</div>
                    <p class="lp-tile-text">${esc(x.exam)} típus · ${x.bank ? 'AI-val készült' : `${x.parts[0].minutes} perc`}${x.words ? ` · ${x.words} szó` : ''}</p>
                    ${sc != null ? `<div class="small text-success fw-bold"><i class="fa-solid fa-check me-1"></i>Legutóbb: ${sc}%</div>` : ''}</a>`;
            }).join('')}</div>` : '<div class="small text-muted">Ehhez a szinthez ebből még nincs feladat, hamarosan jön.</div>'}`;
        box.querySelectorAll('[data-xl]').forEach(b => b.addEventListener('click', () => { lv = b.dataset.xl; localStorage.setItem('lp_xp_level', lv); Draw(); }));
        box.querySelectorAll('[data-xs]').forEach(b => b.addEventListener('click', () => { sk = b.dataset.xs; localStorage.setItem('lp_xp_skill', sk); Draw(); }));
        box.querySelectorAll('[data-xb]').forEach(a => a.addEventListener('click', async (e) => {
            e.preventDefault();
            try {
                const it = await store.contentGet(a.dataset.xb);
                if (!it) throw new Error('Ez a feladat már nem érhető el.');
                openExamPart({ exam: it.data.exam, level: it.level, skill: it.data.skill, r: it.data.r, bank: it.id });
            } catch (ex) { toast(ex.message, 4000); }
        }));
    };
    Draw();
    if (!user) return;
    try { ALL = [...PRACTICE, ...FromBank(await store.contentList('exam_part'))]; } catch (e) { return; }
    if (ALL.length > PRACTICE.length && document.body.contains(box)) Draw();
}

export function PartFromAi(r, skill) {
    const items = (r.items || []).map(it => (it.options && it.options.length > 1)
        ? { q: it.q, o: it.options, a: Math.max(0, Math.min(it.options.length - 1, it.answer_index | 0)), why: it.explain_hu }
        : { q: it.q, a: (it.answers || []).filter(Boolean), why: it.explain_hu });
    const kind = items.length && items.every(i => i.o) ? 'choice' : 'gap';
    return {
        id: 'ai1', skill, kind: kind === 'choice' && items.some(i => !i.o) ? 'gap' : kind, minutes: skill === 'use' ? 15 : 20,
        title: r.title || 'AI gyakorló feladat', instructions: r.instructions_hu || '',
        text: skill === 'listening' ? '' : (r.text || ''),
        script: skill === 'listening' ? (r.script || []).map(s => [s.speaker || 'Speaker', s.line]) : undefined,
        items: items.filter(i => i.o || (i.a && i.a.length)),
    };
}

// ---------------- vizsga futtatasa ----------------
export async function viewExam(main, id) {
    let exam = id === 'x-ai' ? JSON.parse(sessionStorage.getItem(AI_KEY) || 'null') : await loadExam(id);
    if (!exam) { main.innerHTML = '<div class="lp-page"><div class="lp-box">Nincs ilyen próbavizsga. <a href="#/exams">Vissza a vizsgákhoz</a></div></div>'; return; }
    setAiContext(`Próbavizsga: ${exam.title}. Magyarázz érthetően, hogy a diák tanuljon belőle.`, '', `Próbavizsga: ${exam.title}`);
    const key = 'lp_exam_' + exam.id;
    const saved = JSON.parse(localStorage.getItem(key) || 'null');
    const st = saved || { started: null, answers: {}, plays: {}, submitted: false, ai: {} };
    const Save = () => localStorage.setItem(key, JSON.stringify(st));

    if (st.started && !st.help && examHelped(key, st.started)) { st.help = examHelped(key, st.started); Save(); }

    if (!st.started) { Intro(main, exam, st, Save); return; }
    if (st.submitted && !st.keys && needsServer(exam)) {
        try { await GradeOnServer(exam, st, false); Save(); } catch (e) { toast(e.message, 6000); }
    }
    Run(main, exam, st, Save);
}

function Intro(main, exam, st, Save) {
    main.innerHTML = `<div class="lp-page"><div class="lp-box" style="max-width:820px;margin:0 auto">
        <a href="#/exams" class="small"><i class="fa-solid fa-arrow-left me-1"></i>Vizsgák</a>
        <h2 class="mt-2" style="font-size:24px;font-weight:700">${esc(exam.title)} ${levelBadge(exam.level)}</h2>
        <p>${esc(exam.intro || '')}</p>
        <table class="table table-sm"><thead><tr><th>Rész</th><th>Készség</th><th class="text-end">Javasolt idő</th></tr></thead><tbody>
        ${exam.parts.map(p => `<tr><td>${esc(p.title)}</td><td>${SKILL_HU[p.skill]}</td><td class="text-end">${p.minutes} perc</td></tr>`).join('')}
        </tbody><tfoot><tr><th colspan="2">Összesen</th><th class="text-end">${exam.parts.reduce((s, p) => s + p.minutes, 0)} perc</th></tr></tfoot></table>
        <div id="lp_exam_prev"></div>
        <div class="lp-tip"><b>Így működik:</b> az óra az indításkor elindul. A hallott szöveget legfeljebb ${MAX_PLAYS}-szer hallgathatod meg (kapcsold be a hangot). Ahol még nincs emberi felvétel, ott gépi hang szól. ${needsServer(exam) ? 'Vizsga közben nincs szófordítás, mint az igazin. Az AI segítőtől kérdezhetsz, de ha válaszol, <b>a vizsgád onnantól érvénytelen</b>, és nem számít az eredménye. <b>Csak az első beadás számít</b>, utána a feladatsor gyakorlásra használható. Ha kilépsz az ablakból, figyelmeztetést kapsz. ' : ''}A válaszaid ebben a böngészőben mentődnek, így félbe is hagyhatod. A végén a <b>Beadás</b> gomb pontoz. Az írást és a szóbelit az AI értékeli. Tájékoztató sikerhatár: ${passText(exam)}.</div>
        <button class="btn btn-lp btn-lg" id="lp_exam_start"><i class="fa-solid fa-play me-2"></i>Indítás</button>
        ${store.currentUser()?.role === 'admin' && exam.id !== 'x-ai' && exam.parts.some(p => p.script) ? '<button class="btn btn-outline-danger btn-lg ms-2" id="lp_exam_rec"><i class="fa-solid fa-microphone me-2"></i>Hallás felvétele emberi hanggal</button><div id="lp_exam_recbox" class="mt-3"></div>' : ''}
    </div></div>`;
    if (store.currentUser() && needsServer(exam)) store.examResults().then(list => {
        const box = document.getElementById('lp_exam_prev'), mine = list.filter(x => x.exam_id === exam.id), first = mine.find(x => !x.seen);
        if (box && mine.length) box.innerHTML = `<div class="lp-help-note"><i class="fa-solid fa-rotate-left me-2"></i><div>${first ? `Ezt a próbavizsgát már beadtad (${first.score}%).` : 'Ennek a próbavizsgának már láttad a megoldását.'} Újra megírhatod gyakorlásnak, de az eredménye már nem számít.</div></div>`;
    }).catch(() => {});
    const rb = document.getElementById('lp_exam_rec');
    if (rb) rb.addEventListener('click', () => { rb.disabled = true; mountExamRecorder(document.getElementById('lp_exam_recbox'), exam); });
    document.getElementById('lp_exam_start').addEventListener('click', () => { st.started = Date.now(); Save(); Run(main, exam, st, Save); });
}

let timer = null;
function Run(main, exam, st, Save) {
    clearInterval(timer);
    const total = exam.parts.reduce((s, p) => s + p.minutes, 0) * 60;
    main.innerHTML = `<div class="lp-page">
        <div class="lp-exam-bar"><div class="me-auto"><b>${esc(exam.title)}</b> ${levelBadge(exam.level)}</div>
            <span id="lp_clock" class="lp-clock"></span>
            ${st.submitted ? `<button class="btn btn-sm btn-outline-light" id="lp_exam_restart"><i class="fa-solid fa-rotate-left me-1"></i>Újrakezdés</button>`
                           : `<button class="btn btn-sm btn-lp" id="lp_exam_submit"><i class="fa-solid fa-flag-checkered me-1"></i>Beadás</button>`}</div>
        <div class="lp-exam-nav">${exam.parts.map((p, i) => `<a href="#" data-goto="${i}">${i + 1}. ${SKILL_HU[p.skill]}</a>`).join('')}</div>
        <div id="lp_exam_help">${st.help ? HELP_HTML : ''}</div>
        <div id="lp_result"></div>
        ${exam.parts.map((p, i) => `<div class="lp-box lp-exam-part" id="lp_part_${i}">${PartHtml(exam, p, i, st)}</div>`).join('')}
        ${st.submitted ? '' : `<div class="text-center mb-4"><button class="btn btn-lp btn-lg" id="lp_exam_submit2"><i class="fa-solid fa-flag-checkered me-2"></i>Beadás</button></div>`}
    </div>`;

    const clock = document.getElementById('lp_clock');
    // vizsga kozben a segitseg ervenytelenne teszi a vizsgat; a gyakorlo feladatoknal es beadas utan szabad
    if (st.submitted || st.help || !needsServer(exam)) examUnlock();
    else examLock(() => !st.submitted && document.body.contains(clock), secs => { AddAway(st, secs); Save(); }, {
        key: 'lp_exam_' + exam.id, title: exam.title, started: st.started, until: st.started + total * 1000, keep: true,
        onHelp: at => { st.help = at; Save(); const h = document.getElementById('lp_exam_help'); if (h) h.innerHTML = HELP_HTML; },
    });
    const Tick = () => {
        if (!document.body.contains(clock)) { clearInterval(timer); return; }
        if (st.submitted) { clock.textContent = 'Beadva'; return; }
        const left = total - Math.floor((Date.now() - st.started) / 1000);
        const a = Math.abs(left);
        clock.textContent = `${left < 0 ? '-' : ''}${Math.floor(a / 60)}:${String(a % 60).padStart(2, '0')}`;
        clock.classList.toggle('late', left < 0);
        clock.title = left < 0 ? 'Lejárt az idő – a valódi vizsgán már beszednék a lapot.' : 'Hátralévő idő';
    };
    Tick();
    timer = setInterval(Tick, 1000);

    main.querySelectorAll('[data-goto]').forEach(a => a.addEventListener('click', (e) => {
        e.preventDefault();
        document.getElementById('lp_part_' + a.dataset.goto).scrollIntoView({ behavior: 'smooth', block: 'start' });
    }));

    // a hosszabb valaszokat a diak maga irja, bemasolni nem lehet
    main.querySelectorAll('textarea[data-ans]').forEach(ownWords);
    // valaszok mentese
    main.querySelectorAll('[data-ans]').forEach(el => {
        const ev = el.tagName === 'SELECT' || el.type === 'radio' ? 'change' : 'input';
        el.addEventListener(ev, () => {
            if (st.submitted) return;
            st.answers[el.dataset.ans] = el.type === 'radio' ? Number(el.value) : el.value;
            Save();
            if (el.dataset.wc) {
                const p = exam.parts[+el.dataset.wc];
                const n = wordCount(el.value);
                document.getElementById('lp_wc_' + el.dataset.wc).innerHTML = WcHtml(n, p);
            }
        });
    });

    // hallas
    main.querySelectorAll('[data-play]').forEach(b => b.addEventListener('click', () => {
        const i = +b.dataset.play;
        const p = exam.parts[i];
        const n = st.plays[p.id] || 0;
        if (!st.submitted && n >= MAX_PLAYS) { toast('A vizsgán is csak kétszer hallod.'); return; }
        if (!st.submitted) { st.plays[p.id] = n + 1; Save(); }
        b.disabled = true;
        playScript(p.script, () => {
            b.disabled = false;
            const left = MAX_PLAYS - (st.plays[p.id] || 0);
            b.innerHTML = `<i class="fa-solid fa-play me-1"></i>${st.submitted ? 'Újra meghallgatom' : left > 0 ? `Meghallgatom (még ${left}×)` : 'Elfogyott'}`;
        }, exam.id);
        b.innerHTML = '<i class="fa-solid fa-volume-high fa-beat me-1"></i>Szól…';
    }));
    main.querySelectorAll('[data-stop]').forEach(b => b.addEventListener('click', () => { stopScript(); }));

    // beszed: mikrofon
    main.querySelectorAll('[data-mic]').forEach(b => b.addEventListener('click', async () => {
        b.classList.add('mic-on');
        try {
            const alts = await listen();
            if (alts.length) {
                const ta = document.querySelector(`[data-ans="${b.dataset.mic}"]`);
                ta.value = (ta.value ? ta.value + ' ' : '') + alts[0];
                ta.dispatchEvent(new Event('input'));
            }
        } catch (ex) { toast(ex.message, 4000); }
        b.classList.remove('mic-on');
    }));

    // AI ertekeles
    main.querySelectorAll('[data-eval]').forEach(b => b.addEventListener('click', () => Evaluate(exam, +b.dataset.eval, st, Save)));

    const Submit = async () => {
        const empty = exam.parts.flatMap((p, i) => (p.items || []).map((_, j) => `${p.id}.${j}`)).filter(k => st.answers[k] == null || st.answers[k] === '').length;
        if (empty && !confirmInline(empty)) return;
        const btns = [document.getElementById('lp_exam_submit'), document.getElementById('lp_exam_submit2')].filter(Boolean);
        btns.forEach(b => { b.disabled = true; });
        try { await GradeOnServer(exam, st); } catch (e) {
            btns.forEach(b => { b.disabled = false; });
            toast(e.message, 7000);
            return;
        }
        st.submitted = true;
        st.finished = Date.now();
        Save();
        examClose('lp_exam_' + exam.id);
        stopScript();
        await RecordMistakes(exam, st);
        Run(main, exam, st, Save);
        SaveScore(exam, st);
        Save();
        document.getElementById('lp_result').scrollIntoView({ behavior: 'smooth' });
    };
    const s1 = document.getElementById('lp_exam_submit');
    if (s1) s1.addEventListener('click', Submit);
    const s2 = document.getElementById('lp_exam_submit2');
    if (s2) s2.addEventListener('click', Submit);
    const rs = document.getElementById('lp_exam_restart');
    if (rs) rs.addEventListener('click', () => {
        // a szamito eredmeny a jegybecsleshez megmarad
        if (needsServer(exam) && !st.help && !st.repeat) localStorage.setItem('lp_first_' + exam.id, JSON.stringify(st));
        localStorage.removeItem('lp_exam_' + exam.id);
        examClose('lp_exam_' + exam.id);
        Intro(main, exam, { started: null, answers: {}, plays: {}, submitted: false, ai: {} }, function () { localStorage.setItem('lp_exam_' + exam.id, JSON.stringify(this)); });
        // az Intro sajat allapotot kap; ujratoltes a legegyszerubb
        location.reload();
    });

    if (st.submitted) DrawResult(exam, st);
}

// a "biztosan beadod?" kerdes: elso kattintasra csak figyelmeztet, masodikra bead
let confirmArmed = 0;
function confirmInline(empty) {
    if (Date.now() - confirmArmed < 8000) { confirmArmed = 0; return true; }
    confirmArmed = Date.now();
    toast(`${empty} kérdésre még nem válaszoltál. Ha így is beadod, kattints újra a Beadás gombra.`, 5000);
    return false;
}

export function WcHtml(n, p) {
    return `${n} szó ${n < p.min ? `<span class="text-danger">(legalább ${p.min})</span>` : n > p.max ? `<span class="text-danger">(legfeljebb ${p.max})</span>` : '<span class="text-success"><i class="fa-solid fa-check"></i></span>'}`;
}

export function PartHtml(exam, p, i, st) {
    const done = st.submitted;
    const head = `<div class="d-flex flex-wrap align-items-center gap-2 mb-2"><h3 class="mb-0 me-auto">${i + 1}. ${esc(p.title)}</h3>
        <span class="badge text-bg-light">${SKILL_HU[p.skill]}</span><span class="small text-muted"><i class="fa-regular fa-clock me-1"></i>${p.minutes} perc</span></div>
        ${p.instructions ? `<p class="lp-instr">${esc(p.instructions)}</p>` : ''}`;
    let body = '';
    if (p.script) {
        const left = MAX_PLAYS - (st.plays[p.id] || 0);
        body += `<div class="mb-3"><button class="btn btn-ink" data-play="${i}" ${!done && left <= 0 ? 'disabled' : ''}><i class="fa-solid fa-play me-1"></i>${done ? 'Újra meghallgatom' : left > 0 ? `Meghallgatom (még ${left}×)` : 'Elfogyott'}</button>
            <button class="btn btn-outline-secondary btn-sm ms-1" data-stop="1"><i class="fa-solid fa-stop"></i></button>
            ${done ? `<details class="mt-2"><summary class="small">A hallott szöveg leírva</summary><div class="lp-reading small">${p.script.map(([s, l]) => `<div><b>${esc(s)}:</b> ${esc(l)}</div>`).join('')}</div></details>` : ''}</div>`;
    }
    if (p.text) body += `<div class="lp-reading lp-exam-text">${TextHtml(p.text)}</div>`;
    if (p.bank) body += `<div class="lp-bank">${p.bank.map(([k, t]) => `<div><b>${esc(k)}</b> ${esc(t)}</div>`).join('')}</div>`;
    if (p.kind === 'choice') {
        body += p.items.map((it, j) => {
            const k = `${p.id}.${j}`;
            const v = st.answers[k];
            const K = done ? Key(st, p, j, it) : null;
            const ok = K ? v === K.a : null;
            return `<div class="lp-ex ${K ? (ok ? 'ok' : 'bad') : ''}"><div class="mb-1">${/^\[\d+\]$/.test(it.q) ? `<b>${esc(it.q)}</b> hely` : `<b>${j + 1}.</b> ${esc(it.q)}`}</div>
                <div class="${it.o.every(o => o.length <= 24) ? 'lp-opts-row' : ''}">${it.o.map((o, n) => `<label class="lp-opt ${K && n === K.a ? 'right' : ''}"><input type="radio" name="${esc(k)}" value="${n}" data-ans="${esc(k)}" ${v === n ? 'checked' : ''} ${done ? 'disabled' : ''}> ${it.o.length > 2 ? String.fromCharCode(65 + n) + ') ' : ''}${esc(o)}</label>`).join('')}</div>
                ${K && K.why ? `<div class="hint">${esc(K.why)}</div>` : ''}</div>`;
        }).join('');
    } else if (p.kind === 'pick') {
        body += `<div class="lp-pick-grid">${p.items.map((it, j) => {
            const k = `${p.id}.${j}`;
            const v = st.answers[k] || '';
            const K = done ? Key(st, p, j, it) : null;
            const ok = K ? v === K.a : null;
            return `<div class="lp-ex ${K ? (ok ? 'ok' : 'bad') : ''}"><div class="mb-1">${/^\[\d+\]$/.test(it.q) ? `<b>${esc(it.q)}</b> hely` : `<b>${j + 1}.</b> ${esc(it.q)}`}</div>
                <select class="form-select form-select-sm" data-ans="${esc(k)}" ${done ? 'disabled' : ''}><option value="">–</option>${p.bank.map(([b]) => `<option ${v === b ? 'selected' : ''}>${esc(b)}</option>`).join('')}</select>
                ${K && !ok ? `<div class="hint">Helyes: <b>${esc(K.a)}</b></div>` : ''}</div>`;
        }).join('')}</div>`;
    } else if (p.kind === 'gap') {
        body += p.items.map((it, j) => {
            const k = `${p.id}.${j}`;
            const v = st.answers[k] || '';
            const K = done ? Key(st, p, j, it) : null;
            const ok = K ? GapOk(K, v) : null;
            const lines = String(it.q).split('\n');
            const last = lines.pop();
            return `<div class="lp-ex ${K ? (ok ? 'ok' : 'bad') : ''}"><div class="mb-1">${/^\[\d+\]/.test(it.q) ? '' : `<b>${j + 1}.</b> `}${lines.map(l => `${esc(l)}<br>`).join('')}${esc(last).replace('___', '<span class="lp-gapmark">______</span>')}</div>
                <input class="form-control form-control-sm" style="max-width:420px" data-ans="${esc(k)}" value="${esc(v)}" autocomplete="off" autocapitalize="off" spellcheck="false" ${done ? 'disabled' : ''}>
                ${K && !ok ? `<div class="hint">Helyes: <b>${esc(K.a[0])}</b>${K.a.length > 1 ? ` (vagy: ${K.a.slice(1).map(esc).join(', ')})` : ''}</div>` : ''}${K && K.why ? `<div class="hint">${esc(K.why)}</div>` : ''}</div>`;
        }).join('');
    } else if (p.kind === 'text') {
        const k = `${p.id}.text`;
        const v = st.answers[k] || '';
        body += `<div class="lp-tip" style="white-space:pre-line">${esc(p.task)}</div>
            <textarea class="form-control" rows="12" spellcheck="false" lang="${p.lang === 'hu' ? 'hu' : 'en'}" data-ans="${k}" data-wc="${i}" placeholder="${p.lang === 'hu' ? 'Írd ide magyarul…' : 'Write your answer here…'}">${esc(v)}</textarea>
            <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mt-2"><span class="small text-muted" id="lp_wc_${i}">${WcHtml(p.lang === 'hu' ? HuWords(v) : wordCount(v), p)}</span>
            ${done ? `<button class="btn btn-lp btn-sm" data-eval="${i}"><i class="fa-solid fa-robot me-1"></i>${st.ai[p.id] ? 'Újraértékelés' : 'Értékelés AI-val'}</button>` : '<span class="small text-muted">Beadás után az AI értékeli.</span>'}</div>
            <div id="lp_eval_${i}">${st.ai[p.id] ? EvalHtml(st.ai[p.id]) : ''}</div>`;
    } else if (p.kind === 'speak') {
        body += p.prompts.map((q, j) => {
            const k = `${p.id}.${j}`;
            return `<div class="lp-ex"><div class="mb-1"><b>${j + 1}.</b> ${esc(q)}</div>
                <div class="d-flex gap-2 align-items-start"><button class="btn btn-lp btn-sm rounded-circle" style="width:38px;height:38px" data-mic="${esc(k)}" ${canListen() ? '' : 'disabled'} title="Beszéd felvétele"><i class="fa-solid fa-microphone"></i></button>
                <textarea class="form-control form-control-sm" rows="2" data-ans="${esc(k)}" placeholder="${canListen() ? 'Nyomd meg a mikrofont, és válaszolj angolul (vagy gépeld be)' : 'Gépeld be, amit mondanál'}">${esc(st.answers[k] || '')}</textarea></div></div>`;
        }).join('') + `<div class="small text-muted mb-2">Tipp: mondd hangosan, legalább 4–6 mondatban. Válaszolj egész mondatokban, és használj kötőszavakat (because, although, however).</div>
            ${done ? `<button class="btn btn-lp btn-sm" data-eval="${i}"><i class="fa-solid fa-robot me-1"></i>${st.ai[p.id] ? 'Újraértékelés' : 'Értékelés AI-val'}</button>` : '<span class="small text-muted">Beadás után az AI értékeli.</span>'}
            <div id="lp_eval_${i}">${st.ai[p.id] ? EvalHtml(st.ai[p.id]) : ''}</div>`;
    }
    return head + body;
}

export function HuWords(t) { return (String(t).trim().match(/[\p{L}'-]+/gu) || []).length; }

function TextHtml(t) {
    return esc(t).split(/\n\s*\n/).map(par => `<p>${par.replace(/\n/g, '<br>').replace(/\[(\d+)\]/g, '<span class="lp-gapnum">$1</span>')}</p>`).join('');
}

// A helyes valasz egy kerdeshez. A vizsgagyakorlo es az AI-feladatok kulcsa az elemben van (it.a),
// a probavizsgake nincs a bongeszoben: beadaskor a szerver adja vissza (st.keys, lasd store.examGrade).
export function Key(st, p, j, it) {
    if (it.a !== undefined) return it;
    return (st && st.keys && st.keys[`${p.id}.${j}`]) || null;
}
export function needsServer(exam) {
    return exam.parts.some(p => p.kind !== 'speak' && (p.items ? p.items.some(it => it.a === undefined) : p.n > 0));
}
// beadas a szervernek: pontoz, rogzit, es visszaadja a megoldast (st.keys). record=false: csak a megoldas kell ujra.
export async function GradeOnServer(exam, st, record = true) {
    if (!needsServer(exam) || st.keys) return true;
    record = record && !st.help;      // ervenytelen vizsga: csak a megoldas kell, a szerver nem rogziti
    const g = await store.examGrade(exam.id, st.answers, record);
    st.keys = g.keys || {};
    if (record) st.server = { score: g.score, attempts: g.attempts, recorded: !!g.recorded, at: Date.now() };
    // csak az elso beadas szamit; aki mar latta a megoldast, annak ez gyakorlas
    if (record && (g.counted === undefined ? g.attempts > 1 : !g.counted)) st.repeat = true;
    return true;
}
// korabban (a valtozas elott) beadott vizsgak megoldasa: egyszer lekerjuk, hogy a jegybecsles es az eredmeny latszodjon
export async function hydrateExamKeys() {
    for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        const m = /^lp_(exam|sim)_(x-.+)$/.exec(k || '');
        if (!m) continue;
        const exam = examById(m[2]);
        let st; try { st = JSON.parse(localStorage.getItem(k)); } catch (e) { continue; }
        if (!exam || !st || !st.submitted || st.keys || !needsServer(exam)) continue;
        try { await GradeOnServer(exam, st, false); localStorage.setItem(k, JSON.stringify(st)); } catch (e) { return; }
    }
}

export function GapOk(it, v) {
    const n = norm(v).replace(/[’]/g, "'");
    return n !== '' && it.a.some(a => norm(a) === n);
}

// ---------------- pontozas ----------------
export function isPass(exam, r) {
    const { total, min } = passRule(exam);
    return r.overall >= total && r.skills.every(([, v]) => v >= min);
}

export function Score(exam, st) {
    const parts = exam.parts.map(p => {
        // a rovid listaban (EXAMS) csak a kerdesek szama van meg (n)
        const items = p.items || (p.n ? Array.from({ length: p.n }, () => ({})) : null);
        if (items && p.kind !== 'speak') {
            // a megoldas meg nem jott meg a szervertol: ezt a reszt nem tudjuk pontozni
            if (items.some((it, j) => !Key(st, p, j, it))) return { p, pct: null, nokey: true };
            const got = items.filter((it, j) => {
                const v = st.answers[`${p.id}.${j}`];
                const K = Key(st, p, j, it);
                return p.kind === 'gap' ? GapOk(K, v || '') : v === K.a;
            }).length;
            return { p, got, max: items.length, pct: Math.round(got / items.length * 100) };
        }
        const ai = st.ai[p.id];
        return { p, pct: ai ? Math.max(0, Math.min(100, Math.round(ai.score))) : null };
    });
    const bySkill = {};
    for (const r of parts) {
        if (r.pct == null) continue;
        (bySkill[r.p.skill] = bySkill[r.p.skill] || []).push(r.pct);
    }
    const skills = Object.entries(bySkill).map(([k, v]) => [k, Math.round(v.reduce((a, b) => a + b, 0) / v.length)]);
    const overall = skills.length ? Math.round(skills.reduce((s, [, v]) => s + v, 0) / skills.length) : 0;
    const pending = parts.filter(r => r.pct == null && !r.nokey).map(r => r.p);
    const missing = parts.filter(r => r.nokey).map(r => r.p);
    return { parts, skills, overall, pending, missing };
}

// hanyszor es mennyi idore hagyta el a vizsga ablakat
export function AddAway(st, secs) { st.away = { n: (st.away?.n || 0) + 1, secs: (st.away?.secs || 0) + secs }; }
export function AwayHtml(st) {
    if (!st.away) return '';
    const s = st.away.secs;
    return `<div class="small text-muted mt-2"><i class="fa-solid fa-arrow-up-right-from-square me-1"></i>Vizsga közben ${st.away.n} alkalommal léptél ki az ablakból, összesen ${s < 60 ? `${s} másodpercre` : `${Math.round(s / 60)} percre`}. Az eredmény akkor mutatja a valódi tudásodat, ha közben nem használtál segítséget.</div>`;
}

export const REPEAT_HTML = `<div class="lp-help-note" role="status"><i class="fa-solid fa-rotate-left me-2"></i><div><b>Ez most gyakorlás volt.</b> Ezt a próbavizsgát már beadtad, vagy láttad a megoldását, és csak az első beadás számít. A pontodhoz és a jegybecsléshez válassz egy újat a <a href="#/exams">Próbavizsgák</a> közül.</div></div>`;

function DrawResult(exam, st) {
    const r = Score(exam, st);
    const { total: PASS, min } = passRule(exam);
    const SKILL_MIN = min || PASS * 0.67;     // ha nincs keszsegenkenti minimum, csak a csik szinehez kell
    const pass = isPass(exam, r);
    const mins = st.finished ? Math.round((st.finished - st.started) / 60000) : null;
    document.getElementById('lp_result').innerHTML = `${st.repeat && !st.help ? REPEAT_HTML : ''}<div class="lp-box lp-result ${pass && !st.help ? 'pass' : 'fail'}">
        <div class="d-flex flex-wrap align-items-center gap-3"><div class="lp-result-big">${r.overall}%</div>
            <div><b>${st.help ? 'Érvénytelen vizsga (segítséggel készült)' : r.pending.length || r.missing.length ? 'Részeredmény' : pass ? 'Ez átmenne! 🎉' : 'Most még nem lenne meg'}</b>
            <div class="small text-muted">Tájékoztató becslés. A sikerhez kell: ${passText(exam)}.${mins != null ? ` Időd: ${mins} perc.` : ''}</div></div></div>
        <div class="lp-skillbars mt-3">${r.skills.map(([k, v]) => `<div><div class="d-flex justify-content-between small"><span>${SKILL_HU[k]}</span><b>${v}%</b></div>
            <div class="progress" style="height:8px"><div class="progress-bar ${v >= PASS ? 'bg-success' : v >= SKILL_MIN ? 'bg-warning' : 'bg-danger'}" style="width:${v}%"></div></div></div>`).join('')}</div>
        ${r.pending.length ? `<div class="lp-tip mt-3"><i class="fa-solid fa-robot me-1"></i>Még nincs értékelve: ${r.pending.map(p => esc(p.title)).join(', ')}. Görgess le, és nyomd meg az <b>Értékelés AI-val</b> gombot${store.isDemo() || !store.currentUser() ? ' (ehhez belépés és beállított AI kell)' : ''}.</div>` : ''}
        ${r.missing.length ? `<div class="lp-tip mt-3"><i class="fa-solid fa-triangle-exclamation me-1"></i>A megoldást most nem sikerült letölteni a szerverről, ezért ezek a részek még nincsenek pontozva: ${r.missing.map(p => esc(p.title)).join(', ')}. Frissítsd az oldalt később.</div>` : ''}
        ${st.server && st.server.recorded && !st.repeat ? `<div class="small mt-2"><i class="fa-solid fa-shield-halved text-success me-1"></i>A feleletválasztós és beírós részeket a szerver pontozta és rögzítette (${st.server.score}%). A tanárod ezt az eredményt látja.</div>` : ''}
        <div class="small text-muted mt-2">A rossz válaszokat pirossal jelöltem, mellettük a helyes megoldás. A nyelvhelyességi hibák a <a href="#/mistakes">Hibáim</a> oldalra is bekerültek.</div>${AwayHtml(st)}
    </div>`;
}

// pont es eredmeny: csak az elso, segitseg nelkuli beadas utan, es egy beadasert csak egyszer jar pont
export async function SaveScore(exam, st) {
    if (!store.currentUser() || (exam.id === 'x-ai' && !exam.bank) || st.help) return;
    try {
        const again = st.scored;
        st.scored = true;
        if (st.repeat) await store.progressTouch(exam.id);
        else await (again ? store.progressFix : store.progressSet)(exam.bank ? 'xb-' + exam.bank : exam.id, Score(exam, st).overall);
    } catch (e) { /* nem kritikus */ }
}

export async function RecordMistakes(exam, st) {
    if (!store.currentUser()) return;
    for (const p of exam.parts) {
        if (p.skill !== 'use' || !p.items) continue;
        for (const [j, it] of p.items.entries()) {
            const v = st.answers[`${p.id}.${j}`];
            const K = Key(st, p, j, it);
            if (!K) continue;
            const ok = p.kind === 'gap' ? GapOk(K, v || '') : v === K.a;
            if (ok || v == null || v === '') continue;
            const right = p.kind === 'gap' ? K.a[0] : p.kind === 'pick' ? K.a : it.o[K.a];
            const wrong = p.kind === 'choice' ? it.o[v] : v;
            try { await store.mistakeAdd({ category: 'nyelvhelyesség (vizsga)', wrong: `${String(it.q).replace(/\n/g, ' ')} → ${wrong}`, correct: right, note: exam.title }); } catch (e) { /* */ }
        }
    }
}

async function Evaluate(exam, i, st, Save) {
    const p = exam.parts[i];
    const box = document.getElementById('lp_eval_' + i);
    if (!store.currentUser() || store.isDemo()) { box.innerHTML = '<div class="lp-tip">Az AI-értékeléshez be kell lépned, és az AI-t be kell állítani.</div>'; return; }
    let text = '';
    if (p.kind === 'text') text = st.answers[`${p.id}.text`] || '';
    else text = p.prompts.map((q, j) => `Q: ${q}\nA: ${st.answers[`${p.id}.${j}`] || ''}`).join('\n');
    const n = p.kind === 'text' ? (p.lang === 'hu' ? HuWords(text) : wordCount(text)) : wordCount(text.replace(/^Q:.*$/gm, ''));
    if (n < 5) { box.innerHTML = '<div class="text-danger small">Ehhez még túl kevés a szöveg.</div>'; return; }
    box.innerHTML = '<div class="mt-2"><i class="fa-solid fa-spinner fa-spin"></i> Az AI a vizsga szempontjai szerint értékel…</div>';
    const kind = { writing: 'writing', speaking: 'speaking', translation: 'translation', mediation: 'mediation' }[p.skill] || 'writing';
    try {
        const r = await store.aiCall('check_text', {
            text, level: exam.level, kind,
            task: `${exam.exam} ${exam.level} vizsga, ${p.title}. ${p.task || p.prompts.join(' ')}${p.min ? ` (Terjedelem: ${p.min}-${p.max} szó.)` : ''}`,
        });
        st.ai[p.id] = r;
        Save();
        for (const mk of (r.mistakes || []).slice(0, 10)) {
            if (kind === 'mediation') break;
            try { await store.mistakeAdd({ category: mk.category, wrong: mk.wrong, correct: mk.correct, note: mk.explanation_hu }); } catch (e) { /* */ }
        }
        if (!st.help) try { await store.writingAdd(`${exam.id}/${p.id}`, text, r); } catch (e) { /* */ }
        box.innerHTML = EvalHtml(r);
        DrawResult(exam, st);
        SaveScore(exam, st);
    } catch (e) {
        box.innerHTML = `<div class="text-danger small mt-2">${esc(e.message)}</div>`;
    }
}

export function EvalHtml(r) {
    return `<div class="lp-tip mt-3"><b>AI pontszám: ${esc(Math.round(r.score))}/100</b> – ${esc(r.summary_hu || '')}</div>
        ${(r.mistakes || []).map(x => `<div class="lp-fix"><span class="wrong">${esc(x.wrong)}</span> → <span class="right">${esc(x.correct)}</span><span class="cat">${esc(x.category)}</span><div class="small mt-1">${esc(x.explanation_hu)}</div></div>`).join('')}
        ${r.corrected ? `<details class="mt-2"><summary class="small fw-bold">Javított változat</summary><div class="lp-reading small" style="white-space:pre-line">${esc(r.corrected)}</div></details>` : ''}
        ${r.better_sentences && r.better_sentences.length ? `<details class="mt-2"><summary class="small fw-bold">Összefűzve szebben</summary>${r.better_sentences.map(b => `<div class="lp-ex"><div class="text-muted small">${esc(b.original)}</div><div class="lp-en">${esc(b.improved)}</div><div class="small">${esc(b.why_hu || '')}</div></div>`).join('')}</details>` : ''}`;
}
