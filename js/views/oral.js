// AI szobeli vizsgaztato (#/oral): a kivalasztott vizsga szobeli reszeinek pontos menete, hanggal.
// A vizsgaztato felolvassa a kerdeseit, a jelolt mikrofonba valaszol, az AI reagal es tovabbviszi a feladatot,
// a vegen a vizsga szempontjai szerint pontoz, es megmondja, atmenne-e. Egy-egy vizsgaresz kulon is gyakorolhato.
// A pontozas atiratbol megy: a kiejtest kulon, felvett hangbol nezi (js/hear.js). Korabbi szobelik: #/oral/history.
import * as store from '../store.js';
import { esc, toast, levelBadge } from '../ui.js';
import { setAiContext } from '../ai.js';
import { examLock, examUnlock, HELP_HTML } from '../fairplay.js';
import { ownWords } from '../ownwords.js';
import { say, stopVoice, voicesReady, castVoices } from '../voice.js';
import { createAvatar, looksGender } from '../avatar.js';
import { canDictate, startDictation } from '../mic.js';
import { levelIndex } from '../modules.js';
import { logActivity } from '../activity.js';
import { activeGoal } from '../goal.js';
import { mountHear } from '../hear.js';
import { scoreChart } from '../scorechart.js';
import { ORAL_FORMATS, EXAMINER_NAMES, oralId, COLLAB, COMPARE } from '../data/oral.js';
import { TALK_TOPICS, SCENES, ROLEPLAYS, QUICK_QUESTIONS } from '../data/speaking.js';

const FAMILIES = ['LanguageCert', 'ECL', 'Origó', 'BME', 'Cambridge'];
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
const R = a => a[Math.floor(Math.random() * a.length)];
const Shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
export const ORAL_KEY = 'lp_oral_results';
// a vizsgaztato szemelyisege: a hangja sebessege es a stilusa (az AI promptban)
export const PERSONAS = {
    kind: { name: 'Kedves vizsgáztató', icon: '😊', rate: 0.88, desc: 'türelmes, segít, ha elakadsz' },
    strict: { name: 'Szigorú vizsgáztató', icon: '🧐', rate: 0.95, desc: 'hűvös, pontos válaszokat vár' },
    fast: { name: 'Siető vizsgáztató', icon: '⏱️', rate: 1.08, desc: 'gyorsan beszél, tempósan halad' },
};

export function oralResults() { try { return JSON.parse(localStorage.getItem(ORAL_KEY)) || {}; } catch (e) { return {}; } }

// ---------- a vizsga anyaganak osszeallitasa ----------
function BuildStage(st, lv, used) {
    const topics = TALK_TOPICS[lv] || TALK_TOPICS.B1;
    const s = { ...st, material: '', questions: [], role: '', task: '' };
    if (st.kind === 'interview') {
        const me = topics[0].slice(2);
        s.questions = [...me.slice(0, 2), ...Shuffle([...me.slice(2), ...(QUICK_QUESTIONS[lv] || [])])].slice(0, st.turns);
        s.task = 'Personal questions about the candidate (name, home, work or studies, free time).';
    } else if (st.kind === 'topic' || st.kind === 'discuss') {
        const pool = topics.filter((t, i) => i > 0 && !used.has(t[0]));
        const t = R(pool.length ? pool : topics); used.add(t[0]);
        s.questions = t.slice(2, 2 + st.turns);
        s.task = `Topic: ${t[0]}. ${st.kind === 'discuss' ? 'Ask for opinions, reasons and examples; challenge the candidate a little.' : 'Ask the questions one by one, with short follow-ups.'}`;
        s.material = `<div class="lp-oral-card"><b>Téma:</b> ${esc(t[0])} <span class="text-muted">(${esc(t[1])})</span></div>`;
    } else if (st.kind === 'long') {
        const sc = R(SCENES);
        const t = R(topics.slice(1));
        s.questions = [`Please look at the picture. Tell me what you can see, and what the people might be doing or feeling.`, t[2 + Math.floor(Math.random() * 3)]];
        s.task = `Picture: ${sc[1]} (${sc[2]}). The candidate should describe it for about a minute, then answer a related question.`;
        s.material = `<div class="lp-oral-card text-center"><div class="lp-oral-pic">${sc[0]}</div><div class="small text-muted">${esc(sc[1])} · segítő szavak: <i>${esc(sc[2])}</i></div></div>`;
    } else if (st.kind === 'compare') {
        const c = R(COMPARE[lv] || COMPARE.B1);
        s.questions = [`Here are your two photographs. Please compare them, and say: ${c[2]}`, 'Which of these would you prefer, and why?'];
        s.task = `Two photographs (${c[0]} / ${c[1]}). Question: ${c[2]}`;
        s.material = `<div class="lp-oral-card"><div class="d-flex justify-content-around gap-2 text-center"><div class="lp-oral-pic">${c[0]}</div><div class="lp-oral-pic">${c[1]}</div></div><div class="small text-center"><b>${esc(c[2])}</b></div></div>`;
    } else if (st.kind === 'role') {
        const pool = ROLEPLAYS.filter(r => levelIndex(r[2]) <= levelIndex(lv) && r[0] !== 'exam-partner');
        const near = pool.filter(r => levelIndex(lv) - levelIndex(r[2]) <= 1);
        const r = R(near.length ? near : pool.length ? pool : ROLEPLAYS);
        s.questions = [r[5]];
        s.role = r[3];
        s.task = `Role-play. Examiner plays: ${r[3]}. Candidate's goal: ${r[4]}`;
        s.material = `<div class="lp-oral-card"><b>Szituáció:</b> ${esc(r[1])}<div class="mt-1">${esc(r[4])}</div><div class="small text-muted mt-1">A vizsgáztató szerepe: <i>${esc(r[3])}</i></div>
            <details class="small mt-1"><summary>Segítség (a vizsgán nincs)</summary>${r[6].map(esc).join(' · ')}</details></div>`;
    } else if (st.kind === 'collab') {
        const task = R(COLLAB[lv] || COLLAB.B1);
        s.questions = ['So, shall we start? Which idea do you like best?'];
        s.role = 'the candidate\'s exam partner (another student, friendly, gives own opinions, sometimes disagrees, asks the candidate questions, and helps reach a decision)';
        s.task = `Collaborative task: ${task}`;
        s.material = `<div class="lp-oral-card"><b>Közös feladat:</b> ${esc(task)}<div class="small text-muted mt-1">A társad az AI. Beszéljétek meg, érveljetek, kérdezz tőle is, és jussatok döntésre.</div></div>`;
    }
    s.turns = Math.max(1, st.turns);
    return s;
}

// part: egyetlen vizsgaresz azonositoja (kulon gyakorlas), nelkule a teljes szobeli
function BuildExam(family, lv, part) {
    const used = new Set();
    const stages = ORAL_FORMATS[family].stages.filter(s => !part || s.id === part);
    return {
        family, level: lv, examiner: R(EXAMINER_NAMES), part: part ? stages[0].name : '',
        stages: stages.map(st => BuildStage(st, lv, used)),
    };
}

// ---------- kezdo kepernyo ----------
export async function viewOral(main, tab) {
    if (tab === 'history') return History(main);
    const user = store.currentUser();
    setAiContext('AI szóbeli vizsgáztató');
    let fam = localStorage.getItem('lp_oral_fam') || activeGoal(user)?.family || 'ECL';
    let lv = localStorage.getItem('lp_oral_lv') || activeGoal(user)?.level || (LEVELS.includes(user.level) ? user.level : 'B1');
    const res = oralResults();
    const Draw = () => {
        const f = ORAL_FORMATS[fam];
        main.innerHTML = `<div class="lp-page"><div class="lp-box" style="max-width:860px;margin:0 auto">
            <a href="#/plus" class="small"><i class="fa-solid fa-arrow-left me-1"></i>Csak nálunk</a>
            <h2 class="mt-2" style="font-size:24px;font-weight:700"><i class="fa-solid fa-user-tie text-danger me-2"></i>AI szóbeli vizsgáztató</h2>
            <p class="text-muted">Élethű szóbeli vizsga: a vizsgáztató hangosan kérdez, te a mikrofonba válaszolsz, ő reagál, ahogy egy igazi vizsgáztató. Nem kell hozzá tanár: a végén pontszámot kapsz a vizsga szempontjai szerint, magyarul megkapod a hibáidat és a jobb válaszokat, és megtudod, átmennél-e.</p>
            ${TabsHtml('')}
            <div id="lp_or_pend"></div>
            <div class="mb-2"><label class="form-label small mb-1">Vizsga</label><div class="d-flex flex-wrap gap-1">${FAMILIES.map(x => `<button class="btn btn-sm ${x === fam ? 'btn-lp' : 'btn-outline-secondary'}" data-fam="${esc(x)}">${esc(x)}</button>`).join('')}</div></div>
            <div class="mb-3"><label class="form-label small mb-1">Szint</label><div class="d-flex flex-wrap gap-1">${LEVELS.map(x => `<button class="btn btn-sm ${x === lv ? 'btn-ink' : 'btn-outline-secondary'}" data-lv="${x}">${x}</button>`).join('')}</div></div>
            <div class="lp-tip"><b>${esc(fam)} ${lv} szóbeli menete.</b> ${esc(f.note)}</div>
            <ol class="lp-oral-steps">${f.stages.map(s => `<li><b>${esc(s.name)}</b> <span class="small text-muted">· kb. ${s.min} perc${s.scored === false ? ' · nem pontozott' : ` · <button type="button" class="btn btn-link btn-sm p-0 align-baseline" data-part="${s.id}">csak ezt gyakorlom</button>`}</span></li>`).join('')}</ol>
            ${res[fam + '|' + lv] ? `<div class="small mb-2"><i class="fa-solid fa-clock-rotate-left me-1"></i>Legutóbbi eredményed itt: <b>${res[fam + '|' + lv].pct}%</b> (${new Date(res[fam + '|' + lv].at).toLocaleDateString('hu-HU')})</div>` : ''}
            <div class="d-flex flex-wrap gap-3 align-items-center mb-3">
                <label class="form-check"><input class="form-check-input" type="checkbox" id="lp_or_auto" ${localStorage.getItem('lp_oral_auto') !== '0' ? 'checked' : ''}> <span class="form-check-label small">A mikrofon magától induljon a kérdés után</span></label>
                <select class="form-select form-select-sm" style="max-width:260px" id="lp_or_persona">${Object.entries(PERSONAS).map(([k, p]) => `<option value="${k}" ${k === (localStorage.getItem('lp_oral_persona') || 'kind') ? 'selected' : ''}>${p.icon} ${p.name}</option>`).join('')}</select>
                <label class="form-check"><input class="form-check-input" type="checkbox" id="lp_or_us" ${localStorage.getItem('lp_accent') === 'US' ? 'checked' : ''}> <span class="form-check-label small">Amerikai kiejtésű vizsgáztató</span></label>
            </div>
            <div class="lp-or-prev mb-3" id="lp_or_prev">${Object.keys(PERSONAS).map(k => `<div data-pv="${k}" title="${esc(PERSONAS[k].name)}"></div>`).join('')}</div>
            ${canDictate() ? '' : '<div class="lp-tip"><i class="fa-solid fa-triangle-exclamation me-1"></i>Ez a böngésző nem ismeri fel a beszédet. A vizsgát így is végigcsinálhatod gépelve, de az igazi élményhez Chrome vagy Android kell.</div>'}
            ${store.isDemo() ? '<div class="lp-tip">Bemutató módban nincs AI: a vizsgáztató csak az előre megírt kérdéseket teszi fel, pontozás nincs.</div>' : ''}
            <button class="btn btn-lp btn-lg" id="lp_or_start"><i class="fa-solid fa-microphone-lines me-2"></i>Teljes szóbeli indítása</button>
            <div class="small text-muted mt-3">Tipp: csendes helyen, fülhallgatóval a legjobb. Ha nem érted a kérdést, nyomd meg a „Megismételné?” gombot, ezt az igazi vizsgán is szabad. A pontozás abból készül, amit mondtál, a kiejtésedet a vizsga után külön hallgatja meg az AI. Tájékoztató becslés, a hivatalos eredményt csak a vizsgaközpont adja.</div>
        </div></div>`;
        const sel = document.getElementById('lp_or_persona');
        const Mark = () => main.querySelectorAll('[data-pv]').forEach(d => d.firstElementChild && d.firstElementChild.classList.toggle('sel', d.dataset.pv === sel.value));
        main.querySelectorAll('[data-pv]').forEach(d => {
            const k = d.dataset.pv, g = looksGender(k);
            const pv = createAvatar(d, k, PERSONAS[k].name);
            d.addEventListener('click', async () => {
                sel.value = k; Mark(); await voicesReady();
                const cast = castVoices({ e: g }, document.getElementById('lp_or_us').checked ? 'US' : 'GB').e;
                const hi = k === 'strict' ? 'Good morning. Please sit down. We will begin now.' : k === 'fast' ? "Hi there! Let's get going, shall we?" : "Hello! Don't worry, just relax and do your best.";
                say(hi, { accent: document.getElementById('lp_or_us').checked ? 'US' : 'GB', rate: PERSONAS[k].rate, voice: cast.voice, pitch: cast.pitch || 1, ...pv.speechHooks(hi, PERSONAS[k].rate) });
            });
        });
        sel.addEventListener('change', Mark); Mark();
        main.querySelectorAll('[data-fam]').forEach(b => b.addEventListener('click', () => { fam = b.dataset.fam; localStorage.setItem('lp_oral_fam', fam); Draw(); }));
        main.querySelectorAll('[data-lv]').forEach(b => b.addEventListener('click', () => { lv = b.dataset.lv; localStorage.setItem('lp_oral_lv', lv); Draw(); }));
        PendingCard(document.getElementById('lp_or_pend'));
        const Start = async (part) => {
            localStorage.setItem('lp_oral_auto', document.getElementById('lp_or_auto').checked ? '1' : '0');
            const accent = document.getElementById('lp_or_us').checked ? 'US' : 'GB';
            const persona = document.getElementById('lp_or_persona').value; localStorage.setItem('lp_oral_persona', persona);
            await voicesReady();
            Run(main, BuildExam(fam, lv, part), { auto: document.getElementById('lp_or_auto').checked, accent, persona });
        };
        document.getElementById('lp_or_start').addEventListener('click', () => Start());
        main.querySelectorAll('[data-part]').forEach(b => b.addEventListener('click', () => Start(b.dataset.part)));
    };
    Draw();
}

// ---------- a vizsga futtatasa ----------
// mas oldal (vizsganap-szimulator) is futtathatja: onDone(eredmeny) hivodik a vegen
export function runOral(main, family, lv, opts = {}) { return Run(main, BuildExam(family, lv), { auto: localStorage.getItem('lp_oral_auto') !== '0', accent: localStorage.getItem('lp_accent') === 'US' ? 'US' : 'GB', persona: localStorage.getItem('lp_oral_persona') || 'kind', ...opts }); }

const NAMES_BY = { f: ['Helen Carter', 'Sarah Bennett', 'Emma Clarke', 'Lucy Grant'], m: ['David Moore', 'James Walsh', 'Peter Hughes', 'Tom Reed'] };

function Run(main, exam, opts) {
    const { auto, accent } = opts;
    const persona = PERSONAS[opts.persona] ? opts.persona : 'kind';
    const rate = PERSONAS[persona].rate;
    const gender = looksGender(persona);
    exam.examiner = R(NAMES_BY[gender]);
    const cast = castVoices({ e: gender }, accent).e || {};
    let av = null;
    // a vizsgaztato hangja + a szajmozgas egyutt
    const Say = (text, r = rate) => say(text, { accent, rate: r, voice: cast.voice, pitch: cast.pitch || 1, ...(av ? av.speechHooks(text, r) : {}) });
    let si = 0, asked = 0, busy = false, dict = null, lastLine = '', alive = true, pendingSend = false;
    let helped = opts.helped || 0;   // segitseget kert az AI segitotol: a szobeli nem szamit
    const t0 = Date.now(); let stageT0 = Date.now();
    const log = exam.stages.map(() => []); // [{who, text}]
    main.innerHTML = `<div class="lp-page"><div style="max-width:860px;margin:0 auto">
        <div class="lp-exam-bar"><div class="me-auto"><b>${esc(exam.family)} szóbeli${exam.part ? ': egy rész' : ''}</b> ${levelBadge(exam.level)} <span class="small ms-2">${PERSONAS[persona].icon} Vizsgáztató: ${esc(exam.examiner)}</span></div>
            <span class="lp-clock" id="lp_or_clock">0:00</span><button class="btn btn-sm btn-outline-light" id="lp_or_quit"><i class="fa-solid fa-xmark me-1"></i>Kilépés</button></div>
        <div class="lp-oral-progress" id="lp_or_prog"></div>
        <div id="lp_exam_help">${helped ? HELP_HTML : ''}</div>
        <div class="lp-box"><div class="d-flex align-items-center gap-2 mb-2"><h3 class="mb-0 me-auto" id="lp_or_stage"></h3><span class="small text-muted" id="lp_or_stime"></span></div>
            <div class="lp-oral-stage"><div class="lp-oral-avatar" id="lp_or_av"></div><div class="lp-oral-matwrap"><div id="lp_or_mat"></div>
            <div class="lp-oral-chat" id="lp_or_chat"></div>
            <div class="lp-oral-ctrl">
                <div class="d-flex flex-wrap gap-2 align-items-center">
                    <button class="btn btn-lp" id="lp_or_mic"><i class="fa-solid fa-microphone me-1"></i>Beszélek</button>
                    <button class="btn btn-light btn-sm" id="lp_or_rep"><i class="fa-solid fa-rotate-right me-1"></i>Megismételné?</button>
                    <span class="small text-muted" id="lp_or_hint"></span>
                </div>
                <textarea class="form-control mt-2" rows="3" id="lp_or_text" spellcheck="false" placeholder="${canDictate() ? 'Itt jelenik meg, amit mondasz (javíthatod is)…' : 'Írd be a válaszodat angolul…'}"></textarea>
                <div class="d-flex justify-content-end mt-2"><button class="btn btn-ink" id="lp_or_send"><i class="fa-solid fa-paper-plane me-1"></i>Válasz kész</button></div>
            </div></div></div></div>
    </div></div>`;
    const $ = id => document.getElementById(id);
    const chat = $('lp_or_chat'), ta = $('lp_or_text'), mic = $('lp_or_mic'), hint = $('lp_or_hint');
    av = createAvatar($('lp_or_av'), persona, exam.examiner);
    ownWords(ta);
    if (!helped) examLock(() => document.body.contains(chat), undefined, { key: opts.onHelp ? 'sim' : 'oral', title: `${exam.family} ${exam.level} szóbeli`, started: opts.simStarted || t0, keep: !!opts.onHelp,
        onHelp: at => { helped = at; const h = $('lp_exam_help'); if (h) h.innerHTML = HELP_HTML; if (opts.onHelp) opts.onHelp(at); } });
    const clock = setInterval(() => {
        if (!document.body.contains(chat)) { clearInterval(clock); alive = false; stopVoice(); if (dict) dict.stop(); return; }
        const a = Math.floor((Date.now() - t0) / 1000), b = Math.floor((Date.now() - stageT0) / 1000);
        $('lp_or_clock').textContent = `${Math.floor(a / 60)}:${String(a % 60).padStart(2, '0')}`;
        const st = exam.stages[si];
        if (st) { $('lp_or_stime').textContent = `${Math.floor(b / 60)}:${String(b % 60).padStart(2, '0')} / kb. ${st.min} perc`; $('lp_or_stime').classList.toggle('text-danger', b > st.min * 60 + 30); }
    }, 1000);

    const Bubble = (who, text) => {
        chat.insertAdjacentHTML('beforeend', `<div class="ai-msg ${who === 'student' ? 'user' : 'bot'}">${who === 'student' ? '' : '<i class="fa-solid fa-user-tie me-1 text-danger"></i>'}${esc(text)}</div>`);
        chat.scrollTop = chat.scrollHeight;
    };
    const Progress = () => {
        $('lp_or_prog').innerHTML = exam.stages.map((s, i) => `<span class="${i < si ? 'done' : i === si ? 'on' : ''}">${i + 1}. ${esc(s.name.replace(/^Part \d – /, ''))}</span>`).join('');
    };
    const MicIdle = () => { if (av) av.setState('idle'); mic.classList.remove('mic-on'); mic.innerHTML = '<i class="fa-solid fa-microphone me-1"></i>Beszélek'; };
    function Listen() {
        if (!canDictate() || dict) return;
        try {
            dict = startDictation({
                lang: accent === 'US' ? 'en-US' : 'en-GB', keep: ta.value, silenceMs: auto ? (persona === 'fast' ? 3000 : 4500) : 0,
                onText: (t) => { ta.value = t; },
                onEnd: (t, info) => { dict = null; MicIdle(); if (info.error) { toast(info.error, 4000); return; } ta.value = t; if (pendingSend || (auto && t.split(/\s+/).length >= 2)) { pendingSend = false; Send(); } },
            });
            mic.classList.add('mic-on'); mic.innerHTML = '<i class="fa-solid fa-stop me-1"></i>Kész';
            av.setState('listen');
            hint.textContent = auto ? 'Hallgatlak… (ha 4 mp-ig csend van, elküldöm)' : 'Hallgatlak… nyomd meg a Kész gombot, ha befejezted.';
        } catch (e) { toast(e.message, 4000); }
    }
    async function Examiner(text) {
        lastLine = text;
        Bubble('examiner', text);
        log[si].push({ who: 'examiner', text });
        hint.textContent = 'A vizsgáztató beszél…';
        mic.disabled = true;
        await Say(text);
        mic.disabled = false;
        if (!alive) return;
        hint.textContent = '';
        if (auto) Listen(); else ta.focus();
    }
    async function StartStage() {
        const st = exam.stages[si];
        stageT0 = Date.now(); asked = 0;
        Progress();
        $('lp_or_stage').textContent = `${si + 1}. ${st.name}`;
        $('lp_or_mat').innerHTML = st.material;
        chat.innerHTML = '';
        const intro = st.intro.replace('{E}', exam.examiner);
        Bubble('examiner', intro); log[si].push({ who: 'examiner', text: intro });
        mic.disabled = true;
        await Say(intro);
        asked = 1;
        await Examiner(st.questions[0]);
    }
    async function Send() {
        if (busy) return;
        if (dict) { pendingSend = true; dict.stop(); return; }   // a leallitas utan az onEnd kuldi el
        const text = ta.value.trim();
        if (!text) { toast('Mondj vagy írj valamit!'); return; }
        busy = true; ta.value = ''; hint.textContent = '';
        Bubble('student', text);
        const st = exam.stages[si];
        log[si].push({ who: 'student', text });
        const left = st.turns - asked;
        let next = '', done = left <= 0;
        if (!done) {
            if (!store.isDemo()) {
                hint.innerHTML = '<i class="fa-solid fa-ellipsis fa-fade"></i> A vizsgáztató figyel…';
                av.setState('think');
                try {
                    const r = await store.aiCall('oral_turn', { exam: exam.family, level: exam.level, stage: st.name, task: st.task, role: st.role, history: log[si], left, persona });
                    next = (r.say || '').trim(); done = !!r.stage_done && asked >= Math.min(2, st.turns);
                } catch (e) { /* tartalek: elore megirt kerdes */ }
            }
            if (!next) next = st.questions[asked] || (st.role ? 'I see. And what else would you like to ask or say?' : 'Could you tell me a little more about that?');
            asked++;
        }
        busy = false;
        if (!alive) return;
        if (done) {
            si++;
            if (si >= exam.stages.length) return Finish();
            const bye = 'Thank you. That is the end of this part.';
            Bubble('examiner', bye); await Say(bye);
            return StartStage();
        }
        Examiner(next);
    }
    async function Finish() {
        clearInterval(clock); stopVoice(); alive = false;
        const bye = 'Thank you. That is the end of the speaking test.';
        Say(bye);
        const transcript = exam.stages.map((s, i) => `### ${s.name}${s.scored === false ? ' (warm-up, not marked)' : ''}\nTask: ${s.task}\n` + log[i].map(l => `${l.who === 'student' ? 'CANDIDATE' : 'EXAMINER'}: ${l.text}`).join('\n')).join('\n\n');
        const said = log.flat().filter(l => l.who === 'student').map(l => l.text).join(' ');
        const minutes = Math.round((Date.now() - t0) / 60000);
        main.innerHTML = `<div class="lp-page"><div style="max-width:860px;margin:0 auto"><div class="lp-box" id="lp_or_res"></div>
            <div class="lp-box"><details><summary class="fw-bold">A vizsga teljes átirata</summary><div class="small mt-2" style="white-space:pre-wrap">${esc(transcript)}</div></details></div></div></div>`;
        const box = document.getElementById('lp_or_res');
        RestartLink(box);
        if (store.isDemo()) { box.innerHTML = 'Bemutató módban nincs AI-pontozás. Az átiratot lent megtalálod.'; return; }
        if (said.split(/\s+/).length < 15) { box.innerHTML = '<b>Túl kevés volt a válasz az értékeléshez.</b> Az igazi vizsgán is a hosszabb, összefüggő válaszok érnek pontot. <a href="#/oral">Próbáld újra</a>'; return; }
        Grade(box, { family: exam.family, level: exam.level, part: exam.part, transcript, minutes, helped: !!helped, inSim: !!opts.onDone, at: new Date().toISOString() }, opts.onDone);
    }

    mic.addEventListener('click', () => { if (dict) dict.stop(); else Listen(); });
    $('lp_or_send').addEventListener('click', Send);
    ta.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) Send(); });
    $('lp_or_rep').addEventListener('click', () => { if (lastLine) { stopVoice(); Say(lastLine, rate * 0.88); } });
    $('lp_or_quit').addEventListener('click', () => { alive = false; stopVoice(); if (dict) dict.stop(); location.hash = opts.quitHref || '#/oral'; });
    StartStage();
}

export function CriteriaHtml(criteria) {
    return `<div class="lp-skillbars mt-3">${(criteria || []).map(c => { const p = c.max ? Math.round(c.score / c.max * 100) : 0; return `<div><div class="d-flex justify-content-between small"><span>${esc(c.name_hu)}</span><b>${esc(c.score)}/${esc(c.max)}</b></div>
        <div class="progress" style="height:8px"><div class="progress-bar ${p >= 60 ? 'bg-success' : p >= 40 ? 'bg-warning' : 'bg-danger'}" style="width:${p}%"></div></div><div class="small text-muted mt-1">${esc(c.comment_hu)}</div></div>`; }).join('')}</div>`;
}

// ---------- pontozas ----------
// A befejezett szobeli addig megmarad ezen a keszuleken, amig az AI nem ertekelte: ha megszakad a net vagy elfogy a napi keret, nem vesz el.
const PEND_KEY = () => 'lp_oral_pending_' + (store.currentUser() || {}).id;
function Pending() { try { return JSON.parse(localStorage.getItem(PEND_KEY())); } catch (e) { return null; } }

// A kiejtest az atiratbol nem lehet pontozni, ezert kimarad, es az osszeg mindig a latott szempontokbol jon.
export function fairOral(r) {
    const criteria = (r.criteria || []).filter(c => c.max > 0 && !/kiejtés|pronunciation/i.test(c.name_hu));
    const all = criteria.reduce((a, c) => a + c.max, 0);
    const raw = all ? criteria.reduce((a, c) => a + Math.max(0, Math.min(c.max, c.score)), 0) / all * 100 : Number(r.total_pct) || 0;
    const pct = Math.max(0, Math.min(100, Math.round(raw)));
    return { ...r, criteria, total_pct: pct, pass: pct >= 60 };
}

// Az eredmeny ugyanazon a cimen (#/oral) latszik, ezert az ide mutato link magatol nem csinalna semmit: ujra kirajzoljuk a kezdokepernyot.
function RestartLink(box) {
    box.onclick = e => {
        if (location.hash !== '#/oral' || !e.target.closest('a[href="#/oral"]')) return;
        e.preventDefault(); stopVoice();
        viewOral(document.getElementById('lp_main')); window.scrollTo(0, 0);
    };
}

async function Grade(box, job, onDone) {
    RestartLink(box);
    try { localStorage.setItem(PEND_KEY(), JSON.stringify(job)); } catch (e) { /* tele a tarhely */ }
    box.innerHTML = '<i class="fa-solid fa-spinner fa-spin me-1"></i>A vizsgáztató értékel a vizsga szempontjai szerint… (kb. fél perc)';
    let r;
    try { r = fairOral(await store.aiCall('oral_score', { exam: job.family, level: job.level, part: job.part, transcript: job.transcript })); }
    catch (e) {
        box.innerHTML = `<div class="text-danger">${esc(e.message)}</div><p class="small mt-2 mb-2">A szóbelid nem veszett el: elmentettük ezen a készüléken, és később is értékelheted az AI szóbeli vizsgáztató oldalán.</p>
            <button type="button" class="btn btn-lp" id="lp_or_retry"><i class="fa-solid fa-rotate-right me-1"></i>Értékelés újra</button>`;
        box.querySelector('#lp_or_retry').addEventListener('click', () => Grade(box, job, onDone));
        return;
    }
    localStorage.removeItem(PEND_KEY());
    const pct = r.total_pct, rec = { ...r, exam: job.family, level: job.level, part: job.part || '', minutes: job.minutes };
    if (!job.helped) {
        // egy kulon gyakorolt resz nem szamit teljes szobelinek (jegybecsles, haladas)
        if (job.part) logActivity('speaking', 10);
        else {
            const all = oralResults(); all[job.family + '|' + job.level] = { pct, pass: r.pass, at: new Date().toISOString() }; localStorage.setItem(ORAL_KEY, JSON.stringify(all));
            try { await store.progressSet(oralId(job.family, job.level), pct); } catch (e) { /* */ }
        }
        try { await store.writingAdd(`oral/${job.family}/${job.level}`, job.transcript.slice(0, 20000), rec); } catch (e) { toast('Az eredményt nem sikerült elmenteni az eredményeid közé.', 4000); }
    }
    for (const mk of (r.mistakes || []).slice(0, 10)) { try { await store.mistakeAdd({ category: mk.category || 'beszéd', wrong: mk.wrong, correct: mk.correct, note: mk.explanation_hu }); } catch (e) { /* */ } }
    box.innerHTML = (job.helped ? HELP_HTML : '') + OralResultHtml(rec) + (job.inSim ? '' : NextHtml(rec));
    const hear = box.querySelector('#lp_or_hear');
    if (hear) mountHear(hear, { target: ReadAloud(rec), level: job.level });
    onDone && onDone({ pct, pass: r.pass, r });
}

// meg nem ertekelt szobeli a kezdokepernyon
function PendingCard(el) {
    const job = Pending();
    if (!el || !job) return;
    el.innerHTML = `<div class="lp-tip"><b>Van egy szóbelid, amit még nem értékelt az AI:</b> ${esc(job.family)} ${esc(job.level)}${job.part ? ', ' + esc(job.part) : ''} (${DateHu(job.at)}).
        <div class="d-flex flex-wrap gap-2 mt-2"><button type="button" class="btn btn-sm btn-lp" data-p="go">Értékelés most</button><button type="button" class="btn btn-sm btn-light" data-p="del">Törlöm</button></div></div>`;
    el.querySelector('[data-p="go"]').addEventListener('click', () => { el.innerHTML = '<div class="lp-box"></div>'; Grade(el.firstElementChild, job); });
    el.querySelector('[data-p="del"]').addEventListener('click', () => { localStorage.removeItem(PEND_KEY()); el.innerHTML = ''; });
}

// a kiejteshez: a legjobb feljavitott valasz eleje, hogy beleferjen a felvetelbe
function ReadAloud(r) {
    const text = String(((r.better_answers || [])[0] || {}).better || '').trim();
    const words = text.split(/\s+/);
    if (words.length <= 70) return text;
    const cut = words.slice(0, 70).join(' '), end = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('? '), cut.lastIndexOf('! '));
    return end > 60 ? cut.slice(0, end + 1) : cut;
}

function NextHtml(r) {
    return `${ReadAloud(r) ? '<h4 class="h6 mt-4"><i class="fa-solid fa-ear-listen text-danger me-1"></i>És a kiejtésed? Olvasd fel a jobb választ, és az AI meghallgatja</h4><div id="lp_or_hear"></div>' : ''}
        <div class="d-flex flex-wrap gap-2 mt-3"><a class="btn btn-lp" href="#/oral"><i class="fa-solid fa-rotate-left me-1"></i>Új szóbeli</a><a class="btn btn-ink" href="#/errors">A hibáim gyakorlása</a><a class="btn btn-light" href="#/oral/history">Eredményeim</a><a class="btn btn-light" href="#/predict">Mi lesz a jegyem?</a></div>`;
}

function OralResultHtml(r) {
    const pct = Math.round(r.total_pct);
    return `<div class="lp-result ${r.pass ? 'pass' : 'fail'}" style="border-top-width:0">
        <div class="d-flex flex-wrap align-items-center gap-3"><div class="lp-result-big">${pct}%</div>
            <div><b>${r.part ? (r.pass ? 'Ez a rész már megy! 🎉' : 'Ezt a részt még gyakorold') : r.pass ? 'Ez a szóbeli átmenne! 🎉' : 'Ez most még nem lenne meg'}</b>
            <div class="small text-muted">${esc(r.exam)} ${esc(r.level)} szóbeli${r.part ? ' · ' + esc(r.part) : ''}${r.minutes ? ` · ${r.minutes} perc` : ''} · tájékoztató becslés, sikerhatár kb. 60%, a kiejtés nincs benne</div></div></div>
        <p class="mt-3 mb-1">${esc(r.summary_hu)}</p>
        ${CriteriaHtml(r.criteria)}
        <div class="row g-3 mt-1"><div class="col-md-6"><h4 class="h6 mt-2"><i class="fa-solid fa-thumbs-up text-success me-1"></i>Erősségeid</h4><ul class="small">${(r.strengths_hu || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
            <div class="col-md-6"><h4 class="h6 mt-2"><i class="fa-solid fa-bullseye text-danger me-1"></i>Ezt gyakorold</h4><ul class="small">${(r.improve_hu || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></div>
        ${(r.better_answers || []).length ? `<h4 class="h6 mt-2">Így lett volna még jobb</h4>${r.better_answers.map(b => `<div class="lp-ex"><div class="small text-muted">${esc(b.question)}</div><div class="small"><s>${esc(b.answer)}</s></div><div class="lp-en">${esc(b.better)}</div></div>`).join('')}` : ''}
        ${(r.mistakes || []).length ? `<details class="mt-2"><summary class="small fw-bold">Nyelvi hibák (${r.mistakes.length}) – a Hibaprofilodba is bekerültek</summary>${r.mistakes.map(x => `<div class="lp-fix"><span class="wrong">${esc(x.wrong)}</span> → <span class="right">${esc(x.correct)}</span><span class="cat">${esc(x.category)}</span><div class="small mt-1">${esc(x.explanation_hu)}</div></div>`).join('')}</details>` : ''}
    </div>`;
}

// ---------- korabbi szobelik ----------
const DateHu = d => new Date(d).toLocaleDateString('hu-HU', { year: 'numeric', month: 'short', day: 'numeric' });
function TabsHtml(on) {
    return `<ul class="nav nav-tabs mb-3"><li class="nav-item"><a class="nav-link ${on ? '' : 'active'}" href="#/oral">Új szóbeli</a></li>
        <li class="nav-item"><a class="nav-link ${on ? 'active' : ''}" href="#/oral/history"><i class="fa-solid fa-chart-line me-1"></i>Eredményeim, fejlődés</a></li></ul>`;
}

// az ertekelt szobelik idorendben: { id, at, text, r }; a regi bejegyzesekben a vizsga es a szint csak az azonositoban van
export async function oralHistory(userId) {
    return (await store.writingList(userId)).filter(w => /^oral\//.test(String(w.module_id)) && w.feedback && w.feedback.criteria)
        .sort((a, b) => String(a.created_at).localeCompare(String(b.created_at)))
        .map(w => { const [, exam, level] = w.module_id.split('/'); return { id: w.id, at: w.created_at, text: w.text, r: { exam, level, ...fairOral(w.feedback) } }; });
}

async function History(main) {
    setAiContext('Szóbeli eredményeim');
    main.innerHTML = '<div class="lp-page"><i class="fa-solid fa-spinner fa-spin"></i></div>';
    let list = [], failed = false;
    try { list = await oralHistory(); } catch (e) { failed = true; }
    main.innerHTML = `<div class="lp-page"><div class="lp-box" style="max-width:860px;margin:0 auto">
        <h2 style="font-size:24px;font-weight:700"><i class="fa-solid fa-user-tie text-danger me-2"></i>AI szóbeli vizsgáztató</h2>
        ${TabsHtml('history')}
        ${failed ? '<p class="text-danger">Az eredményeidet most nem sikerült betölteni. Próbáld újra később.</p>' : list.length ? `
        ${scoreChart(list.map(x => ({ pct: x.r.total_pct, pass: x.r.pass, title: `${DateHu(x.at)}: ${x.r.total_pct}% (${x.r.exam} ${x.r.level})` })))}
        ${list.slice().reverse().map(x => `<details class="lp-hist" data-oid="${esc(x.id)}"><summary><b>${x.r.total_pct}%</b> · ${esc(x.r.exam)} ${levelBadge(x.r.level)}${x.r.part ? ' · ' + esc(x.r.part) : ' · teljes szóbeli'} <span class="text-muted small">· ${DateHu(x.at)}</span></summary><div></div></details>`).join('')}`
        : '<div class="text-center py-3"><p class="mb-2">Még nincs értékelt szóbelid.</p><a class="btn btn-lp" href="#/oral">Az első szóbeli</a></div>'}
    </div></div>`;
    main.querySelectorAll('[data-oid]').forEach(d => d.addEventListener('toggle', () => {
        const box = d.lastElementChild, x = list.find(y => String(y.id) === d.dataset.oid);
        if (d.open && !box.innerHTML) box.innerHTML = OralResultHtml(x.r) + `<details class="mt-2"><summary class="small fw-bold">Amit mondtál (teljes átirat)</summary><div class="small mt-2" style="white-space:pre-wrap">${esc(x.text)}</div></details>`;
    }));
}
