// Vizsganap-szimulator (#/sim): a valodi vizsganap menete a kivalasztott vizsgabol, blokkonkent szigoru idovel,
// szunettel, visszalepes nelkul. Lejart idonel a blokk magatol beadodik. Az irast az AI a vizsga hivatalos
// szempontjai szerint javitja, a szobelit az AI szobeli vizsgaztato veszi fel. A vegen "eredmenylap".
import * as store from '../store.js';
import { esc, toast, levelBadge, wordCount } from '../ui.js';
import { setAiContext } from '../ai.js';
import { examLock, examUnlock, examHelped, examClose, HELP_HTML } from '../fairplay.js';
import { ownWords } from '../ownwords.js';
import { EXAMS, SKILL_HU, examsOf, loadExam, passRule } from '../data/exams.js';
import { playScript, stopScript } from '../examvoice.js';
import { PartHtml, WcHtml, HuWords, MAX_PLAYS, Score, isPass, RecordMistakes, EvalHtml, GradeOnServer, AddAway, AwayHtml, SaveScore, REPEAT_HTML } from './exam.js';
import { runOral, CriteriaHtml } from './oral.js';
import { ORAL_FORMATS } from '../data/oral.js';

const FAMILIES = ['LanguageCert', 'ECL', 'Origó', 'BME', 'Cambridge'];
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
const RUN_KEY = 'lp_simrun';

// a vizsganap blokkjai vizsgankent (melyik keszsegek mennek egy ulesben) – tajekoztato menet
const DAY = {
    LanguageCert: [['Írásbeli: Listening', ['listening']], ['Írásbeli: Reading', ['reading', 'use']], ['Írásbeli: Writing', ['writing', 'translation', 'mediation']]],
    ECL: [['Olvasott szöveg értése', ['reading', 'use']], ['Íráskészség', ['writing', 'translation', 'mediation']], ['Hallott szöveg értése', ['listening']]],
    'Origó': [['Írásbeli: olvasás, közvetítés, írás', ['reading', 'use', 'mediation', 'translation', 'writing']], ['Hallott szöveg értése', ['listening']]],
    BME: [['Írásbeli: olvasás, nyelvhelyesség, fordítás, levél', ['reading', 'use', 'translation', 'mediation', 'writing']], ['Hallott szöveg értése', ['listening']]],
    Cambridge: [['Reading and Use of English', ['reading', 'use']], ['Writing', ['writing', 'translation', 'mediation']], ['Listening', ['listening']]],
};

function Load() { try { return JSON.parse(localStorage.getItem(RUN_KEY)); } catch (e) { return null; } }
function SaveRun(r) { localStorage.setItem(RUN_KEY, JSON.stringify(r)); }

function Phases(exam) {
    const ph = [{ type: 'checkin' }];
    const used = new Set();
    DAY[exam.exam].forEach(([name, skills], bi) => {
        const parts = exam.parts.map((p, i) => [p, i]).filter(([p, i]) => skills.includes(p.skill) && p.kind !== 'speak' && !used.has(i)).map(([, i]) => i);
        parts.forEach(i => used.add(i));
        if (!parts.length) return;
        if (ph.length > 1 && bi === DAY[exam.exam].length - 1) ph.push({ type: 'break', minutes: 10, name: 'Szünet' });
        ph.push({ type: 'block', name, parts, minutes: parts.reduce((a, i) => a + exam.parts[i].minutes, 0) });
    });
    // ami kimaradt (kulonleges keszseg), egy utolso blokkba
    const rest = exam.parts.map((p, i) => i).filter(i => !used.has(i) && exam.parts[i].kind !== 'speak');
    if (rest.length) ph.push({ type: 'block', name: 'További írásbeli feladatok', parts: rest, minutes: rest.reduce((a, i) => a + exam.parts[i].minutes, 0) });
    ph.push({ type: 'marking' });
    ph.push({ type: 'break', minutes: 15, name: 'Szünet a szóbeli előtt' });
    ph.push({ type: 'oral' });
    ph.push({ type: 'result' });
    return ph;
}

export async function viewSim(main) {
    setAiContext('Vizsganap-szimulátor. Magyarázz érthetően, hogy a diák tanuljon belőle.');
    const run = Load();
    if (run && run.examId && !run.over) return Resume(main, run);
    const user = store.currentUser();
    let fam = localStorage.getItem('lp_sim_fam') || 'ECL';
    let lv = localStorage.getItem('lp_sim_lv') || (LEVELS.includes(user.level) ? user.level : 'B1');
    let pick = '';
    const Draw = () => {
        const list = examsOf(fam, lv);
        // alapbol az elso, amit meg nem csinalt vegig
        const exam = list.find(e => e.id === pick) || list.find(e => !localStorage.getItem('lp_sim_' + e.id)) || list[0];
        const ph = exam ? Phases(exam) : [];
        let t = 0;
        const sched = ph.filter(p => ['block', 'break', 'oral'].includes(p.type)).map(p => {
            const m = p.type === 'oral' ? ORAL_FORMATS[fam].stages.reduce((a, s) => a + s.min, 0) : p.minutes;
            const row = { name: p.type === 'oral' ? 'Szóbeli vizsga (AI vizsgáztató)' : p.name, from: t, m, brk: p.type === 'break' }; t += m; return row;
        });
        const hhmm = m => { const d = new Date(); d.setHours(9, 0, 0, 0); d.setMinutes(d.getMinutes() + m); return d.toTimeString().slice(0, 5); };
        main.innerHTML = `<div class="lp-page"><div class="lp-box" style="max-width:860px;margin:0 auto">
            <a href="#/plus" class="small"><i class="fa-solid fa-arrow-left me-1"></i>Csak nálunk</a>
            <h2 class="mt-2" style="font-size:24px;font-weight:700"><i class="fa-solid fa-stopwatch text-danger me-2"></i>Vizsganap-szimulátor</h2>
            <p class="text-muted">A teljes vizsganap, ahogy élesben lesz: blokkonként szigorú idő, szünetek, visszalépés nincs. Ha lejár az idő, a blokk magától beadódik. Az írásbelidet gépen írod, és az AI a vizsga hivatalos szempontjai szerint javítja, a szóbelit az AI vizsgáztató veszi fel. A végén eredménylapot kapsz.</p>
            <div class="d-flex flex-wrap gap-1 mb-2">${FAMILIES.map(x => `<button class="btn btn-sm ${x === fam ? 'btn-lp' : 'btn-outline-secondary'}" data-fam="${esc(x)}">${esc(x)}</button>`).join('')}</div>
            <div class="d-flex flex-wrap gap-1 mb-3">${LEVELS.map(x => `<button class="btn btn-sm ${x === lv ? 'btn-ink' : 'btn-outline-secondary'}" data-lv="${x}" ${EXAMS.some(e => e.exam === fam && e.level === x) ? '' : 'disabled'}>${x}</button>`).join('')}</div>
            ${list.length > 1 ? `<div class="d-flex flex-wrap gap-1 mb-3">${list.map(x => `<button class="btn btn-sm ${x === exam ? 'btn-ink' : 'btn-outline-secondary'}" data-set="${x.id}">${x.full ? `${x.set}. próbavizsga` : 'Rövid próba'}${localStorage.getItem('lp_sim_' + x.id) ? ' ✓' : ''}</button>`).join('')}</div>` : ''}
            ${exam ? `<h3 class="h6">A nap menetrendje (ha 9:00-kor kezdesz)</h3>
            <table class="table table-sm"><tbody>${sched.map(r => `<tr class="${r.brk ? 'text-muted' : ''}"><td style="width:120px">${hhmm(r.from)}–${hhmm(r.from + r.m)}</td><td>${r.brk ? '<i class="fa-solid fa-mug-hot me-1"></i>' : ''}${esc(r.name)}</td><td class="text-end">${r.m} perc</td></tr>`).join('')}</tbody>
            <tfoot><tr><th colspan="2">Összesen</th><th class="text-end">kb. ${Math.round(t / 6) / 10} óra</th></tr></tfoot></table>
            <div class="lp-tip"><b>Szabályok, mint élesben:</b> a hallott szöveget legfeljebb ${MAX_PLAYS}-szer hallod; egy blokk beadása után nem mehetsz vissza; a szünet átugorható, de élesben is jól jön; szótár és fordító nincs. Az AI segítőtől kérdezhetsz, de ha válaszol, a vizsganap onnantól érvénytelen. Egy próbavizsgának csak az első beadása számít. Közben bezárhatod az oldalt, ott folytatod, ahol abbahagytad, de az óra közben is megy!</div>
            <button class="btn btn-lp btn-lg" id="lp_sim_go"><i class="fa-solid fa-flag me-2"></i>Indul a vizsganap</button>` : '<div class="text-muted">Ebből a vizsgából ezen a szinten még nincs teljes próbavizsga.</div>'}
        </div></div>`;
        main.querySelectorAll('[data-fam]').forEach(b => b.addEventListener('click', () => { fam = b.dataset.fam; localStorage.setItem('lp_sim_fam', fam); if (!EXAMS.some(e => e.exam === fam && e.level === lv)) lv = 'B1'; Draw(); }));
        main.querySelectorAll('[data-lv]').forEach(b => b.addEventListener('click', () => { lv = b.dataset.lv; localStorage.setItem('lp_sim_lv', lv); Draw(); }));
        main.querySelectorAll('[data-set]').forEach(b => b.addEventListener('click', () => { pick = b.dataset.set; Draw(); }));
        const go = document.getElementById('lp_sim_go');
        if (go) go.addEventListener('click', () => {
            const r = { examId: exam.id, phase: 0, phaseStart: Date.now(), st: { started: Date.now(), answers: {}, plays: {}, submitted: false, ai: {} }, blocks: {} };
            SaveRun(r); Resume(main, r);
        });
    };
    Draw();
}

async function Resume(main, run) {
    let exam;
    try { exam = await loadExam(run.examId); } catch (e) { main.innerHTML = '<div class="lp-page"><div class="lp-box">A feladatsor most nem töltődött be. Frissítsd az oldalt, a válaszaid megmaradtak.</div></div>'; return; }
    if (!exam) { localStorage.removeItem(RUN_KEY); return viewSim(main); }
    const ph = Phases(exam);
    const cur = ph[run.phase];
    if (!run.st.help && examHelped('sim', run.st.started)) { run.st.help = examHelped('sim', run.st.started); SaveRun(run); }
    const Next = () => { run.phase++; run.phaseStart = Date.now(); SaveRun(run); Resume(main, run); };
    const OnHelp = at => { run.st.help = at; SaveRun(run); const h = document.getElementById('lp_exam_help'); if (h) h.innerHTML = HELP_HTML; };
    if (cur.type === 'result' || run.st.help) examUnlock();
    else examLock(() => location.hash.startsWith('#/sim') && !!Load() && !Load().over,
        cur.type === 'block' && (secs => { AddAway(run.st, secs); SaveRun(run); }),
        { key: 'sim', title: exam.title.replace('próbavizsga', 'vizsganap'), started: run.st.started, keep: true, onHelp: OnHelp,
            until: run.st.started + ph.reduce((a, p) => a + (p.minutes || (p.type === 'oral' ? 20 : 0)), 0) * 60000 });
    const Bar = (title, extra = '') => `<div class="lp-exam-bar"><div class="me-auto"><b>${esc(exam.title)}</b> ${levelBadge(exam.level)} <span class="small ms-2">${esc(title)}</span></div>${extra}
        <button class="btn btn-sm btn-outline-light" id="lp_sim_quit" title="A vizsganap feladása"><i class="fa-solid fa-xmark"></i></button></div>
        <div class="lp-oral-progress">${ph.filter(p => p.type === 'block' || p.type === 'oral').map(p => { const k = ph.indexOf(p); return `<span class="${k < run.phase ? 'done' : k === run.phase ? 'on' : ''}">${esc(p.type === 'oral' ? 'Szóbeli' : p.name)}</span>`; }).join('')}</div><div id="lp_exam_help">${run.st.help ? HELP_HTML : ''}</div>`;
    const WireQuit = () => { const q = document.getElementById('lp_sim_quit'); if (q) q.addEventListener('click', () => { if (q.dataset.armed) { localStorage.removeItem(RUN_KEY); examUnlock(); examClose('sim'); location.hash = '#/plus'; } else { q.dataset.armed = '1'; q.innerHTML = 'Biztosan feladod? Kattints újra'; setTimeout(() => { q.dataset.armed = ''; q.innerHTML = '<i class="fa-solid fa-xmark"></i>'; }, 4000); } }); };

    if (cur.type === 'checkin') {
        main.innerHTML = `<div class="lp-page"><div style="max-width:760px;margin:0 auto">${Bar('Érkezés')}<div class="lp-box text-center py-4">
            <div style="font-size:46px">🪪</div><h3>Jó reggelt! Üdv a vizsgán.</h3>
            <p class="text-muted">Élesben most személyazonosítás, ültetés és a szabályok ismertetése jön. Készítsd elő, ami élesben is kell:</p>
            <div class="text-start d-inline-block">${['Személyi igazolvány vagy útlevél', 'Kék vagy fekete toll (élesben ceruza nem jó)', 'Víz, kis harapnivaló a szünetre', 'Telefon kikapcsolva, a táskában', 'Fülhallgató a hallás és a szóbeli részhez'].map((x, k) => `<label class="form-check"><input class="form-check-input lp-sim-chk" type="checkbox"> <span class="form-check-label">${esc(x)}</span></label>`).join('')}</div>
            <div class="mt-3"><button class="btn btn-lp btn-lg" id="lp_sim_n">Mindenem megvan, kezdhetjük</button></div></div></div></div>`;
        document.getElementById('lp_sim_n').addEventListener('click', Next);
        WireQuit();
        return;
    }
    if (cur.type === 'break') {
        main.innerHTML = `<div class="lp-page"><div style="max-width:760px;margin:0 auto">${Bar(cur.name, '<span class="lp-clock" id="lp_sim_clock"></span>')}<div class="lp-box text-center py-4">
            <div style="font-size:46px">☕</div><h3>${esc(cur.name)}</h3><p class="text-muted">Igyál egy pohár vizet, állj fel, nyújtózz. Ne nézd át a jegyzeteidet: élesben sem fogod. A következő rész: <b>${esc((ph[run.phase + 1] || {}).name || 'Szóbeli vizsga')}</b>.</p>
            <button class="btn btn-ink" id="lp_sim_n">Folytatom most</button></div></div></div>`;
        const clock = document.getElementById('lp_sim_clock');
        const t = setInterval(() => {
            if (!document.body.contains(clock)) { clearInterval(t); return; }
            const left = cur.minutes * 60 - Math.floor((Date.now() - run.phaseStart) / 1000);
            clock.textContent = `${Math.floor(Math.max(0, left) / 60)}:${String(Math.max(0, left) % 60).padStart(2, '0')}`;
            if (left <= 0) { clearInterval(t); Next(); }
        }, 1000);
        document.getElementById('lp_sim_n').addEventListener('click', () => { clearInterval(t); Next(); });
        WireQuit();
        return;
    }
    if (cur.type === 'block') return Block(main, exam, run, cur, Bar, Next, WireQuit);
    if (cur.type === 'marking') return Marking(main, exam, run, Bar, Next);
    if (cur.type === 'oral') {
        main.innerHTML = `<div class="lp-page"><div style="max-width:760px;margin:0 auto">${Bar('Szóbeli')}<div class="lp-box text-center py-4">
            <div style="font-size:46px">🎙️</div><h3>Jön a szóbeli</h3><p class="text-muted">A vizsgáztató hangosan kérdez, te a mikrofonba válaszolsz. Kapcsold be a hangot, és engedélyezd a mikrofont.</p>
            <div class="d-flex flex-wrap gap-2 justify-content-center"><button class="btn btn-lp btn-lg" id="lp_sim_oral"><i class="fa-solid fa-microphone me-1"></i>Bemegyek a vizsgaterembe</button><button class="btn btn-light" id="lp_sim_skip">Szóbeli kihagyása</button></div></div></div></div>`;
        document.getElementById('lp_sim_oral').addEventListener('click', () => {
            runOral(main, exam.exam, exam.level, { quitHref: '#/sim', helped: run.st.help, onHelp: OnHelp, simStarted: run.st.started, onDone: (res) => {
                run.oral = { pct: res.pct, pass: res.pass, criteria: res.r.criteria };
                const sp = exam.parts.find(p => p.kind === 'speak');
                if (sp) run.st.ai[sp.id] = { score: res.pct, summary_hu: res.r.summary_hu, mistakes: [] };
                SaveRun(run);
                const box = document.getElementById('lp_or_res');
                if (box) box.insertAdjacentHTML('afterbegin', '<div class="text-end mb-2"><button class="btn btn-lp" id="lp_sim_res">Eredménylap <i class="fa-solid fa-arrow-right ms-1"></i></button></div>');
                const b = document.getElementById('lp_sim_res'); if (b) b.addEventListener('click', Next);
            } });
        });
        document.getElementById('lp_sim_skip').addEventListener('click', Next);
        WireQuit();
        return;
    }
    if (cur.type === 'result') return Result(main, exam, run);
}

function Block(main, exam, run, cur, Bar, Next, WireQuit) {
    const st = run.st;
    main.innerHTML = `<div class="lp-page">${Bar(cur.name, '<span class="lp-clock" id="lp_sim_clock"></span><button class="btn btn-sm btn-lp" id="lp_sim_sub"><i class="fa-solid fa-flag-checkered me-1"></i>Blokk beadása</button>')}
        ${cur.parts.map(i => `<div class="lp-box lp-exam-part">${PartHtml(exam, exam.parts[i], i, st)}</div>`).join('')}
        <div class="text-center mb-4"><button class="btn btn-lp btn-lg" id="lp_sim_sub2"><i class="fa-solid fa-flag-checkered me-2"></i>Blokk beadása</button></div></div>`;
    const Save = () => SaveRun(run);
    main.querySelectorAll('[data-ans]').forEach(el => {
        const ev = el.tagName === 'SELECT' || el.type === 'radio' ? 'change' : 'input';
        el.addEventListener(ev, () => {
            st.answers[el.dataset.ans] = el.type === 'radio' ? Number(el.value) : el.value; Save();
            if (el.dataset.wc) { const p = exam.parts[+el.dataset.wc]; document.getElementById('lp_wc_' + el.dataset.wc).innerHTML = WcHtml(p.lang === 'hu' ? HuWords(el.value) : wordCount(el.value), p); }
        });
        if (el.tagName === 'TEXTAREA') ownWords(el);
    });
    main.querySelectorAll('[data-play]').forEach(b => b.addEventListener('click', () => {
        const p = exam.parts[+b.dataset.play];
        const n = st.plays[p.id] || 0;
        if (n >= MAX_PLAYS) { toast('Élesben is csak kétszer hallod.'); return; }
        st.plays[p.id] = n + 1; Save();
        b.disabled = true; b.innerHTML = '<i class="fa-solid fa-volume-high fa-beat me-1"></i>Szól…';
        playScript(p.script, () => { const left = MAX_PLAYS - (st.plays[p.id] || 0); b.disabled = left <= 0; b.innerHTML = `<i class="fa-solid fa-play me-1"></i>${left > 0 ? `Meghallgatom (még ${left}×)` : 'Elfogyott'}`; }, exam.id);
    }));
    main.querySelectorAll('[data-stop]').forEach(b => b.addEventListener('click', () => stopScript()));
    const clock = document.getElementById('lp_sim_clock');
    let armed = 0;
    const Submit = (forced) => {
        if (!forced) {
            const empty = cur.parts.flatMap(i => (exam.parts[i].items || []).map((_, j) => `${exam.parts[i].id}.${j}`)).filter(k => st.answers[k] == null || st.answers[k] === '').length
                + cur.parts.filter(i => exam.parts[i].kind === 'text' && !(st.answers[`${exam.parts[i].id}.text`] || '').trim()).length;
            if (empty && Date.now() - armed > 8000) { armed = Date.now(); toast(`${empty} kérdés üres. Beadás után nem mehetsz vissza! Ha így is beadod, kattints újra.`, 5000); return; }
        }
        clearInterval(t); stopScript();
        run.blocks[run.phase] = { secs: Math.round((Date.now() - run.phaseStart) / 1000), forced: !!forced };
        if (forced) toast('Lejárt az idő: a blokkot beadtam.', 4000);
        Next();
    };
    const t = setInterval(() => {
        if (!document.body.contains(clock)) { clearInterval(t); return; }
        const left = cur.minutes * 60 - Math.floor((Date.now() - run.phaseStart) / 1000);
        const a = Math.max(0, left);
        clock.textContent = `${Math.floor(a / 60)}:${String(a % 60).padStart(2, '0')}`;
        clock.classList.toggle('late', left <= 120);
        if (left === 300) toast('Még 5 perc!', 3000);
        if (left <= 0) Submit(true);
    }, 1000);
    document.getElementById('lp_sim_sub').addEventListener('click', () => Submit(false));
    document.getElementById('lp_sim_sub2').addEventListener('click', () => Submit(false));
    WireQuit();
}

async function Marking(main, exam, run, Bar, Next) {
    const st = run.st;
    // a feleletvalasztos/beiros reszeket a szerver pontozza, a megoldas csak most jon le
    try { await GradeOnServer(exam, st); SaveRun(run); } catch (e) {
        main.innerHTML = `<div class="lp-page"><div style="max-width:760px;margin:0 auto">${Bar('Javítás')}<div class="lp-box">
            <h3><i class="fa-solid fa-triangle-exclamation text-danger me-2"></i>A beadás nem ment át</h3><p>${esc(e.message)}</p>
            <button class="btn btn-lp" onclick="location.reload()"><i class="fa-solid fa-rotate-right me-1"></i>Újra</button></div></div></div>`;
        return;
    }
    st.submitted = true; st.finished = Date.now(); SaveRun(run);
    const texts = exam.parts.filter(p => p.kind === 'text' && !st.ai[p.id]);
    main.innerHTML = `<div class="lp-page"><div style="max-width:760px;margin:0 auto">${Bar('Javítás')}<div class="lp-box" id="lp_sim_mk">
        <h3><i class="fa-solid fa-pen-ruler text-danger me-2"></i>Az írásbeli javítása</h3><p class="text-muted">A feleletválasztós részeket azonnal pontoztam. A szabad szöveges részeket most az AI javítja a ${esc(exam.exam)} hivatalos szempontjai szerint.</p><div id="lp_sim_mkl"></div></div></div></div>`;
    try { await RecordMistakes(exam, st); } catch (e) { /* */ }
    const list = document.getElementById('lp_sim_mkl');
    if (store.isDemo()) texts.length = 0;
    for (const p of texts) {
        const text = st.answers[`${p.id}.text`] || '';
        const row = document.createElement('div'); row.className = 'lp-ex'; list.appendChild(row);
        const n = p.lang === 'hu' ? HuWords(text) : wordCount(text);
        if (n < 5) { st.ai[p.id] = { score: 0, summary_hu: 'Nem készült el (üres vagy túl rövid).', mistakes: [] }; row.innerHTML = `<b>${esc(p.title)}</b>: üres, 0 pont.`; continue; }
        row.innerHTML = `<i class="fa-solid fa-spinner fa-spin me-1"></i><b>${esc(p.title)}</b> javítása…`;
        try {
            let r;
            if (p.skill === 'writing') {
                const m = await store.aiCall('mark_writing', { exam: exam.exam, level: exam.level, task: `${p.title}. ${p.task || ''}`, text, min: p.min, max: p.max, words: n });
                r = { score: m.total_pct, summary_hu: m.summary_hu, mistakes: m.mistakes, corrected: m.corrected, criteria: m.criteria, pass: m.pass };
            } else {
                r = await store.aiCall('check_text', { text, level: exam.level, kind: p.skill, task: `${exam.exam} ${exam.level} vizsga, ${p.title}. ${p.task || ''} (Terjedelem: ${p.min}-${p.max} szó.)` });
            }
            st.ai[p.id] = r; SaveRun(run);
            for (const mk of (r.mistakes || []).slice(0, 10)) { if (p.skill === 'mediation') break; try { await store.mistakeAdd({ category: mk.category, wrong: mk.wrong, correct: mk.correct, note: mk.explanation_hu }); } catch (e) { /* */ } }
            if (!st.help) try { await store.writingAdd(`sim/${exam.id}/${p.id}`, text, r); } catch (e) { /* */ }
            row.innerHTML = `<b>${esc(p.title)}</b>: <b>${Math.round(r.score)}%</b>${r.criteria ? CriteriaHtml(r.criteria) : ''}<details class="mt-1"><summary class="small">Részletes javítás</summary>${EvalHtml(r)}</details>`;
        } catch (e) { row.innerHTML = `<b>${esc(p.title)}</b>: <span class="text-danger">${esc(e.message)}</span> <button class="btn btn-sm btn-light" onclick="location.reload()">Újra</button>`; return; }
    }
    SaveRun(run);
    list.insertAdjacentHTML('beforeend', `<div class="text-end mt-3"><button class="btn btn-lp" id="lp_sim_n">Tovább a szünetre és a szóbelire <i class="fa-solid fa-arrow-right ms-1"></i></button></div>`);
    document.getElementById('lp_sim_n').addEventListener('click', Next);
}

function Result(main, exam, run) {
    const st = run.st;
    // a "Mi lesz a jegyem?" ebbol a kulcsbol olvas
    if (!st.help && !st.repeat) localStorage.setItem('lp_sim_' + exam.id, JSON.stringify(st));
    run.over = true; SaveRun(run); examClose('sim');
    const sc = Score(exam, st);
    sc.pending = [...sc.pending, ...sc.missing];
    const { total: PASS, min: SKILL_MIN } = passRule(exam);
    const pass = isPass(exam, sc) && !sc.pending.length && !st.help;
    SaveScore(exam, st).then(() => SaveRun(run));
    const mins = Math.round((Date.now() - st.started) / 60000);
    const forced = Object.values(run.blocks || {}).filter(b => b.forced).length;
    main.innerHTML = `<div class="lp-page"><div style="max-width:820px;margin:0 auto">${st.help ? HELP_HTML : st.repeat ? REPEAT_HTML : ''}<div class="lp-box lp-cert ${pass ? 'pass' : 'fail'}">
        <div class="text-center"><div class="small text-uppercase text-muted" style="letter-spacing:.15em">Szimulált eredménylap</div>
            <h2 style="font-weight:800">${esc(exam.title.replace('próbavizsga', 'vizsganap'))}</h2>
            <div class="small text-muted">${new Date(st.started).toLocaleDateString('hu-HU', { year: 'numeric', month: 'long', day: 'numeric' })} · ${mins} perc a kezdéstől${forced ? ` · ${forced} blokkot az óra adott be` : ''}</div>
            <div class="lp-result-big my-3">${sc.overall}%</div>
            <div class="fs-5 fw-bold ${pass ? 'text-success' : 'text-danger'}">${st.help ? 'Érvénytelen vizsga (segítséggel készült)' : sc.pending.length ? 'Részeredmény (egy rész nincs értékelve)' : pass ? 'SIKERES – ez átmenne! 🎉' : 'Most még nem lenne meg'}</div></div>
        <table class="table table-sm mt-3"><thead><tr><th>Készség</th><th class="text-end">Eredmény</th><th class="text-end">Minimum</th></tr></thead><tbody>
            ${sc.skills.map(([k, v]) => `<tr><td>${SKILL_HU[k] || k}</td><td class="text-end fw-bold ${v >= SKILL_MIN ? 'text-success' : 'text-danger'}">${v}%</td><td class="text-end text-muted">${SKILL_MIN ? SKILL_MIN + '%' : '–'}</td></tr>`).join('')}
            ${sc.pending.map(p => `<tr><td>${esc(p.title)}</td><td class="text-end text-muted" colspan="2">nincs értékelve</td></tr>`).join('')}</tbody>
            <tfoot><tr><th>Összesen</th><th class="text-end">${sc.overall}%</th><th class="text-end text-muted">${PASS}%</th></tr></tfoot></table>
        ${run.oral && run.oral.criteria ? `<h3 class="h6">Szóbeli, szempontonként</h3>${CriteriaHtml(run.oral.criteria)}` : ''}
        <div class="small text-muted mt-3">Tájékoztató szimuláció, a hivatalos eredményt csak a vizsgaközpont adja. A rossz válaszok és a javított hibák a hibaprofilodba kerültek.</div>${AwayHtml(st)}
        <div class="d-flex flex-wrap gap-2 mt-3"><a class="btn btn-lp" href="#/predict"><i class="fa-solid fa-chart-simple me-1"></i>Mi lesz a jegyem?</a><a class="btn btn-ink" href="#/errors/drill">Gyakorlás a hibáimból</a><button class="btn btn-light" id="lp_sim_new">Új vizsganap</button><button class="btn btn-light" onclick="window.print()"><i class="fa-solid fa-print me-1"></i>Nyomtatás</button></div>
    </div></div></div>`;
    document.getElementById('lp_sim_new').addEventListener('click', () => { localStorage.removeItem(RUN_KEY); viewSim(main); });
}
