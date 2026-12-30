// Beszedgyakorlo kozpont: vizsgatemak idore, kepleiras, szerepjatek az AI-val, gyors kerdesek, utanmondas.
import * as store from '../store.js';
import { esc, toast, speak, canListen } from '../ui.js';
import { setAiContext } from '../ai.js';
import { EvalHtml } from './exam.js';
import { TALK_TOPICS, SCENES, ROLEPLAYS, QUICK_QUESTIONS } from '../data/speaking.js';
import { keepPlace, savedPlace } from '../resume.js';
import { randomItem } from '../util.js';

const TABS = [['topics', 'Vizsgatémák', 'fa-comments'], ['picture', 'Képleírás', 'fa-image'], ['roleplay', 'Szerepjáték AI-val', 'fa-masks-theater'], ['quick', 'Villámkérdések', 'fa-bolt'], ['shadow', 'Utánmondás', 'fa-repeat']];
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];

// folyamatos beszedfelismeres: amit mondasz, folyamatosan iródik a szovegdobozba
function Recorder(box, { seconds = 90, onStop } = {}) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    let rec = null, running = false, finalText = '', timer = null, left = seconds;
    const ta = box.querySelector('.lp-rec-text'), btn = box.querySelector('.lp-rec-btn'), clock = box.querySelector('.lp-rec-clock');
    const Clock = () => { clock.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`; clock.classList.toggle('late', left <= 10); };
    Clock();
    function Stop() {
        running = false; clearInterval(timer); btn.classList.remove('mic-on');
        btn.innerHTML = '<i class="fa-solid fa-microphone"></i> Újra';
        try { rec && rec.stop(); } catch (e) { /* */ }
        onStop && onStop(ta.value.trim());
    }
    btn.addEventListener('click', () => {
        if (running) return Stop();
        if (!SR) { toast('Ez a böngésző nem ismeri fel a beszédet. Írd be a válaszodat a dobozba, úgy is értékelem.', 4500); ta.focus(); return; }
        finalText = ta.value ? ta.value.trim() + ' ' : '';
        rec = new SR(); rec.lang = 'en-GB'; rec.continuous = true; rec.interimResults = true;
        rec.onresult = (e) => {
            let interim = '';
            for (let i = e.resultIndex; i < e.results.length; i++) {
                if (e.results[i].isFinal) finalText += e.results[i][0].transcript.trim() + '. ';
                else interim += e.results[i][0].transcript;
            }
            ta.value = (finalText + interim).replace(/\s+/g, ' ');
        };
        rec.onerror = (e) => { if (e.error === 'not-allowed') toast('Engedélyezd a mikrofont a böngészőben.', 4000); };
        rec.onend = () => { if (running) { try { rec.start(); } catch (e) { /* */ } } };
        rec.start(); running = true; left = seconds; Clock();
        btn.classList.add('mic-on'); btn.innerHTML = '<i class="fa-solid fa-stop"></i> Kész';
        timer = setInterval(() => { left--; Clock(); if (left <= 0) Stop(); }, 1000);
    });
    return { stop: () => running && Stop() };
}

function RecorderHtml(seconds, hint = 'Nyomd meg, és beszélj! Amit mondasz, itt megjelenik (javíthatod is).') {
    return `<div class="lp-rec">
        <div class="d-flex align-items-center gap-2"><button class="btn btn-lp lp-rec-btn"><i class="fa-solid fa-microphone"></i> Beszélek</button>
        <span class="lp-clock lp-rec-clock"></span><span class="small text-muted">${esc(hint)}</span></div>
        <textarea class="form-control lp-rec-text mt-2" rows="4" spellcheck="false" placeholder="${canListen() ? 'Itt jelenik meg, amit mondasz…' : 'Ez a böngésző nem ismeri fel a beszédet: írd be ide a válaszodat.'}"></textarea>
        <div class="d-flex flex-wrap gap-2 mt-2"><button class="btn btn-ink btn-sm lp-rec-eval"><i class="fa-solid fa-robot me-1"></i>AI értékelés</button><button class="btn btn-light btn-sm lp-rec-say"><i class="fa-solid fa-volume-high me-1"></i>Visszahallgatom (gépi hang)</button></div>
        <div class="lp-rec-res"></div></div>`;
}

async function Evaluate(box, task, level) {
    const text = box.querySelector('.lp-rec-text').value.trim();
    const res = box.querySelector('.lp-rec-res');
    if (text.split(/\s+/).length < 4) { toast('Mondj egy kicsit többet (legalább pár mondatot)!'); return; }
    res.innerHTML = '<div class="mt-2"><i class="fa-solid fa-spinner fa-spin"></i> Az AI értékel…</div>';
    try {
        const r = await store.aiCall('check_text', { text, task, level, kind: 'speaking' });
        res.innerHTML = EvalHtml(r);
        for (const m of (r.mistakes || []).slice(0, 8)) { try { await store.mistakeAdd({ category: m.category || 'beszéd', wrong: m.wrong, correct: m.correct, note: m.explanation_hu }); } catch (e) { /* */ } }
        try { await store.writingAdd('speak/' + task.slice(0, 40), text, r); } catch (e) { /* */ }
    } catch (e) { res.innerHTML = `<div class="text-danger small mt-2">${esc(e.message)}</div>`; }
}

function WireRecorder(box, task, level, seconds) {
    const rec = Recorder(box, { seconds });
    box.querySelector('.lp-rec-eval').addEventListener('click', () => { rec.stop(); Evaluate(box, task, level); });
    box.querySelector('.lp-rec-say').addEventListener('click', () => { const t = box.querySelector('.lp-rec-text').value.trim(); if (t) speak(t, 0.9); });
    return rec;
}

export async function viewSpeak(main, tabArg) {
    const user = store.currentUser();
    const tab = TABS.some(t => t[0] === tabArg) ? tabArg : 'topics';
    let level = sessionStorage.getItem('lp_speak_level') || (LEVELS.includes(user.level) ? user.level : 'A1');
    setAiContext('Beszédgyakorlás: ' + TABS.find(t => t[0] === tab)[1]);
    main.innerHTML = `<div class="lp-page" style="max-width:960px">
        <div class="lp-section-title"><i class="fa-solid fa-microphone-lines"></i>Beszédgyakorló</div>
        <div class="lp-box"><div class="d-flex flex-wrap gap-2">${TABS.map(([k, l, ic]) => `<a class="btn btn-sm ${k === tab ? 'btn-ink' : 'btn-outline-secondary'}" href="#/speak/${k}"><i class="fa-solid ${ic} me-1"></i>${l}</a>`).join('')}</div>
            <div class="d-flex align-items-center gap-1 mt-2"><span class="small text-muted me-1">Szint:</span>${LEVELS.map(l => `<button class="btn btn-sm ${l === level ? 'btn-lp' : 'btn-light'}" data-slv="${l}">${l}</button>`).join('')}</div>
            ${!canListen() ? '<div class="small text-warning mt-2"><i class="fa-solid fa-triangle-exclamation me-1"></i>Ez a böngésző nem ismeri fel a beszédet (Chrome vagy Android ajánlott). Gépeléssel is gyakorolhatsz.</div>' : ''}
        </div><div id="lp_speak"></div></div>`;
    main.querySelectorAll('[data-slv]').forEach(b => b.addEventListener('click', () => { sessionStorage.setItem('lp_speak_level', b.dataset.slv); viewSpeak(main, tab); }));
    const box = document.getElementById('lp_speak');
    ({ topics: Topics, picture: Picture, roleplay: Roleplay, quick: Quick, shadow: Shadow })[tab](box, level);
}

function Topics(box, level) {
    const list = TALK_TOPICS[level];
    box.innerHTML = `<div class="lp-tiles">${list.map((t, i) => `<button class="lp-tile text-start" data-t="${i}"><b>${esc(t[1])}</b><div class="small text-muted lp-en">${esc(t[0])}</div><div class="small mt-1">${t.length - 2} kérdés</div></button>`).join('')}</div>`;
    box.querySelectorAll('[data-t]').forEach(b => b.addEventListener('click', () => {
        const t = list[Number(b.dataset.t)];
        const secs = { A1: 45, A2: 60, B1: 75, B2: 90, C1: 120 }[level];
        // a tema ott nyilik ki, ahol abbahagyta; az utolso kerdes utan elolrol
        const placeId = `speak:${level}:${b.dataset.t}`, at = savedPlace(placeId) || 0;
        let q = at < t.length - 3 ? at : 0;
        const Draw = () => {
            keepPlace(placeId, q);
            box.innerHTML = `<div class="lp-box"><a href="#" class="small text-muted" id="lp_sback"><i class="fa-solid fa-arrow-left me-1"></i>Témák</a>
                <h3 class="mt-2">${esc(t[1])} <small class="text-muted lp-en">${esc(t[0])}</small></h3>
                <div class="small text-muted">${q + 1}. kérdés / ${t.length - 2} · kb. ${secs} másodperc a válaszra, mint a vizsgán</div>
                <div class="lp-say-target lp-en mt-2">${esc(t[q + 2])} <button class="btn btn-sm btn-light" id="lp_sq"><i class="fa-solid fa-volume-high"></i></button></div>
                <div class="small text-muted mt-1">Tipp: válaszolj 3–5 mondatban, mondj példát és indokot (because, for example, on the other hand).</div>
                ${RecorderHtml(secs)}
                <div class="d-flex gap-2 mt-3">${q > 0 ? '<button class="btn btn-light" id="lp_sprev">Előző kérdés</button>' : ''}${q < t.length - 3 ? '<button class="btn btn-ink" id="lp_snext">Következő kérdés <i class="fa-solid fa-arrow-right"></i></button>' : ''}</div></div>`;
            box.querySelector('#lp_sback').addEventListener('click', (e) => { e.preventDefault(); Topics(box, level); });
            box.querySelector('#lp_sq').addEventListener('click', () => speak(t[q + 2], 0.85));
            box.querySelector('#lp_snext')?.addEventListener('click', () => { q++; Draw(); });
            box.querySelector('#lp_sprev')?.addEventListener('click', () => { q--; Draw(); });
            WireRecorder(box, `Szóbeli vizsga, ${level}. Téma: ${t[0]}. Kérdés: ${t[q + 2]}`, level, secs);
            speak(t[q + 2], 0.85);
        };
        Draw();
    }));
}

function Picture(box, level) {
    const sc = randomItem(SCENES);
    const secs = { A1: 45, A2: 60, B1: 75, B2: 90, C1: 90 }[level];
    box.innerHTML = `<div class="lp-box">
        <div class="lp-scene" aria-label="${esc(sc[1])}">${sc[0]}</div>
        <div class="text-center small text-muted">${esc(sc[1])}</div>
        <div class="mt-2"><b>Feladat:</b> Írd le, mit látsz a képen! Ki van rajta, hol vannak, mit csinálnak, milyen az idő, és szerinted mi történik utána?
        ${['B1', 'B2', 'C1'].includes(level) ? ' Használj Present Continuous-t (They are…ing), és mondj véleményt is (I think…, It looks like…).' : ' Használd: There is / There are…, He is…ing.'}</div>
        <details class="small mt-1"><summary>Segítő szavak</summary><span class="lp-en">${esc(sc[2])}</span></details>
        ${RecorderHtml(secs)}
        <button class="btn btn-light mt-3" id="lp_snew"><i class="fa-solid fa-shuffle me-1"></i>Másik kép</button></div>`;
    WireRecorder(box, `Képleírás szóban, ${level}. A kép (emojikkal): ${sc[0]} – ${sc[1]}. Segítő szavak: ${sc[2]}. Értékeld, mennyire írta le a képet és milyen nyelvi szinten.`, level, secs);
    box.querySelector('#lp_snew').addEventListener('click', () => Picture(box, level));
}

function Roleplay(box, level) {
    const list = ROLEPLAYS.filter(r => LEVELS.indexOf(r[2]) <= LEVELS.indexOf(level) + 1);
    box.innerHTML = `<div class="lp-tiles">${list.map((r, i) => `<button class="lp-tile text-start" data-r="${i}"><b>${esc(r[1])}</b> <span class="lp-level ${r[2]}">${r[2]}</span><div class="small text-muted mt-1">${esc(r[4])}</div></button>`).join('')}</div>`;
    box.querySelectorAll('[data-r]').forEach(b => b.addEventListener('click', () => RoleplayRun(box, level, list[Number(b.dataset.r)])));
}

function RoleplayRun(box, level, r) {
    const [, title, rl, aiRole, goal, opening, phrases] = r;
    const setup = `Let's do a role-play to practise speaking English. You are ${aiRole}. I am a learner at ${level} level. Stay in your role, speak naturally but simply enough for my level, and keep each reply short (1-3 sentences) so that I can answer. Ask me questions to keep the conversation going. Do not correct me during the role-play. When I write "END", step out of the role and give me feedback in Hungarian: what went well, my 3-5 most important mistakes with corrections, and 3 useful phrases I could have used.`;
    const history = [{ role: 'user', content: setup }, { role: 'assistant', content: opening }];
    box.innerHTML = `<div class="lp-box"><a href="#" class="small text-muted" id="lp_sback"><i class="fa-solid fa-arrow-left me-1"></i>Szerepjátékok</a>
        <h3 class="mt-2">${esc(title)} <span class="lp-level ${rl}">${rl}</span></h3>
        <div class="small"><b>A te feladatod:</b> ${esc(goal)}</div>
        <details class="small mt-1"><summary>Hasznos kifejezések</summary>${phrases.map(p => `<span class="badge text-bg-light lp-en me-1">${esc(p)}</span>`).join('')}</details>
        <div class="lp-chat mt-3" id="lp_chat"></div>
        <div class="d-flex gap-2 mt-2 align-items-end"><textarea class="form-control" id="lp_rin" rows="2" placeholder="Mondd vagy írd a válaszodat angolul…" spellcheck="false"></textarea>
            <button class="btn btn-lp rounded-circle" id="lp_rmic" style="width:52px;height:52px" title="Mikrofon"><i class="fa-solid fa-microphone"></i></button>
            <button class="btn btn-ink" id="lp_rsend"><i class="fa-solid fa-paper-plane"></i></button></div>
        <div class="d-flex gap-2 mt-2"><button class="btn btn-sm btn-outline-secondary" id="lp_rend"><i class="fa-solid fa-flag-checkered me-1"></i>Befejezem, kérem az értékelést</button>
        <label class="small ms-auto"><input type="checkbox" class="form-check-input me-1" id="lp_rvoice" checked>Felolvassa a válaszokat</label></div></div>`;
    box.querySelector('#lp_sback').addEventListener('click', (e) => { e.preventDefault(); Roleplay(box, level); });
    const chat = box.querySelector('#lp_chat'), inp = box.querySelector('#lp_rin');
    const Draw = () => {
        chat.innerHTML = history.slice(1).map(m => `<div class="ai-msg ${m.role === 'user' ? 'user' : 'bot'}">${esc(m.content === 'END' ? 'Befejeztem, kérem az értékelést.' : m.content)}</div>`).join('');
        chat.scrollTop = chat.scrollHeight;
    };
    const Voice = t => { if (box.querySelector('#lp_rvoice').checked) speak(t, 0.9); };
    Draw(); Voice(opening);
    async function Send(text) {
        text = text.trim(); if (!text) return;
        history.push({ role: 'user', content: text });
        history.push({ role: 'assistant', content: '…' });
        Draw();
        try {
            // a szerep-leiras (elso uzenet) mindig maradjon benne, a tobbibol az utolso 10
            const rest = history.slice(1, -1);
            let from = Math.max(0, rest.length - 10); if (from % 2) from++;
            const res = await store.aiCall('chat', { messages: [history[0], ...rest.slice(from)], context: { title: 'Szerepjáték: ' + title }, level });
            history[history.length - 1] = { role: 'assistant', content: res.text };
            if (text !== 'END') Voice(res.text);
        } catch (e) { history.pop(); history.pop(); toast(e.message, 4500); }
        Draw();
    }
    box.querySelector('#lp_rsend').addEventListener('click', () => { const t = inp.value; inp.value = ''; Send(t); });
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); const t = inp.value; inp.value = ''; Send(t); } });
    box.querySelector('#lp_rend').addEventListener('click', () => Send('END'));
    box.querySelector('#lp_rmic').addEventListener('click', async (e) => {
        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SR) { toast('Ez a böngésző nem ismeri fel a beszédet, írd be a válaszodat.'); return; }
        const btn = e.currentTarget; btn.classList.add('mic-on');
        const rec = new SR(); rec.lang = 'en-GB'; rec.interimResults = true;
        rec.onresult = (ev) => { inp.value = [...ev.results].map(x => x[0].transcript).join(' '); };
        rec.onend = () => { btn.classList.remove('mic-on'); if (inp.value.trim()) { const t = inp.value; inp.value = ''; Send(t); } };
        rec.onerror = () => btn.classList.remove('mic-on');
        rec.start();
    });
}

function Quick(box, level) {
    const pool = [...QUICK_QUESTIONS[level]];
    const q = randomItem(pool);
    box.innerHTML = `<div class="lp-box text-center">
        <div class="small text-muted">Válaszolj 20 másodperc alatt, gondolkodás nélkül!</div>
        <div class="lp-say-target lp-en my-3">${esc(q)}</div>
        <div class="text-start">${RecorderHtml(20, 'Indítsd, és beszélj, amíg le nem jár az idő.')}</div>
        <button class="btn btn-ink mt-3" id="lp_snew">Következő kérdés <i class="fa-solid fa-arrow-right"></i></button></div>`;
    speak(q, 0.85);
    WireRecorder(box, `Villámkérdés (20 mp, spontán válasz), ${level}: ${q}`, level, 20);
    box.querySelector('#lp_snew').addEventListener('click', () => Quick(box, level));
}

function Shadow(box) {
    box.innerHTML = `<div class="lp-box">
        <h3>Utánmondás (shadowing)</h3>
        <p>Hallgasd meg a mondatot, és mondd utána ugyanazzal a ritmussal. A végtelen mondatgyakorló „Mondd ki” módja pontosan ezt csinálja: a gép felolvas, te utánamondod, és megmutatja, mennyi egyezett.</p>
        <div class="d-flex flex-wrap gap-2">
            <a class="btn btn-lp" href="#/drill/mixed" id="lp_shgo"><i class="fa-solid fa-microphone me-1"></i>Indítás (vegyes mondatok)</a>
            <a class="btn btn-outline-secondary" href="#/drill/questions" data-sh>Kérdések</a>
            <a class="btn btn-outline-secondary" href="#/drill/past-simple" data-sh>Múlt idő</a>
            <a class="btn btn-outline-secondary" href="#/drill/compound" data-sh>Összetett mondatok</a>
            <a class="btn btn-outline-secondary" href="#/verbs">Rendhagyó igék kimondva</a>
        </div></div>`;
    box.querySelectorAll('#lp_shgo, [data-sh]').forEach(a => a.addEventListener('click', () => localStorage.setItem('lp_drill_mode', canListen() ? 'speak' : 'dictation')));
}
