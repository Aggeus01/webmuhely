// Szobeli puska rolad (#/selfpack): megadod magyarul a sajat adataidat (munka, csalad, hobbi, terv),
// az AI megirja belole a sajat, szintednek megfelelo angol szobeli valaszaidat a tipikus vizsgakerdesekre,
// magyaros kiejtessel, aztan be is gyakoroltatja: meghallgatod, kimondod (a gep ellenorzi), es fokozatosan
// eltunnek a szavak, amig fejbol nem megy.
import * as store from '../store.js';
import { esc, toast, levelBadge } from '../ui.js';
import { setAiContext } from '../ai.js';
import { say, stopVoice } from '../voice.js';
import { canDictate, startDictation, alignWords } from '../mic.js';
import { logActivity } from '../activity.js';
import '../pagebuttons.js';

const KEY = 'lp_selfpack';
const FAMILIES = ['LanguageCert', 'ECL', 'Origó', 'BME', 'Cambridge'];
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
const FACTS = [
    ['name', 'Hogy hívnak, hány éves vagy?', 'pl. Kovács Anna, 34'],
    ['home', 'Hol laksz, milyen ott élni?', 'pl. Debrecenben, panellakásban, csendes környék'],
    ['work', 'Mivel foglalkozol / mit tanulsz? Mit szeretsz benne?', 'pl. ápoló vagyok egy kórházban, szeretek segíteni'],
    ['family', 'A családod', 'pl. férjem és két gyerekem van, 6 és 9 évesek'],
    ['free', 'Mit csinálsz szabadidődben?', 'pl. futok, kertészkedem, sorozatokat nézek'],
    ['travel', 'Egy emlékezetes utazás', 'pl. tavaly Horvátországban voltunk sátorral'],
    ['english', 'Miért tanulsz angolul? Mi nehéz benne?', 'pl. a diplomámhoz kell, a hallás nehéz'],
    ['plans', 'Terveid a következő években', 'pl. szeretnék külföldön dolgozni pár évig'],
    ['food', 'Kedvenc ételed, főzöl-e', 'pl. a lecsó, hétvégén én főzök'],
    ['extra', 'Valami érdekes rólad', 'pl. régen kosaraztam a megyei csapatban'],
];

function Load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }

export async function viewSelfpack(main) {
    setAiContext('Szóbeli puska rólad');
    const user = store.currentUser();
    const d = Load();
    if (d.answers && d.answers.length && !d.editing) return Practice(main, d);
    const facts = d.facts || {};
    main.innerHTML = `<div class="lp-page"><div class="lp-box" style="max-width:820px;margin:0 auto">
        <a href="#/plus" class="small"><i class="fa-solid fa-arrow-left me-1"></i>Csak nálunk</a>
        <h2 class="mt-2" style="font-size:24px;font-weight:700"><i class="fa-solid fa-id-card text-danger me-2"></i>Szóbeli puska rólad</h2>
        <p class="text-muted">A szóbeli első kérdései mindig rólad szólnak. Írd le magyarul, pár szóban, ami igaz rád, és az AI megírja a <b>saját</b> angol válaszaidat a tipikus vizsgakérdésekre, a szintedhez igazítva, magyaros kiejtéssel. Utána addig gyakoroltatja, amíg fejből nem megy.</p>
        <form id="lp_sp_f">
            <div class="row g-2 mb-3"><div class="col-sm-6"><label class="form-label small">Vizsga</label><select class="form-select" name="exam">${FAMILIES.map(f => `<option ${f === (d.exam || 'ECL') ? 'selected' : ''}>${esc(f)}</option>`).join('')}</select></div>
                <div class="col-sm-6"><label class="form-label small">Szint</label><select class="form-select" name="level">${LEVELS.map(l => `<option ${l === (d.level || user.level) ? 'selected' : ''}>${l}</option>`).join('')}</select></div></div>
            ${FACTS.map(([k, q, ph]) => `<div class="mb-2"><label class="form-label small mb-1 fw-bold">${esc(q)}</label><input class="form-control" name="${k}" lang="hu" value="${esc(facts[k] || '')}" placeholder="${esc(ph)}"></div>`).join('')}
            <div class="small text-muted mb-2">Elég 5-6 mezőt kitölteni. Az adataid csak ebben a böngészőben maradnak (és az AI-hoz mennek a megíráshoz).</div>
            <button class="btn btn-lp btn-lg" ${store.isDemo() ? 'disabled' : ''}><i class="fa-solid fa-wand-magic-sparkles me-1"></i>Írd meg a válaszaimat</button>
            ${d.answers ? '<a class="btn btn-light ms-2" href="#/selfpack" id="lp_sp_back">Vissza a puskámhoz</a>' : ''}
        </form><div id="lp_sp_msg" class="mt-2"></div></div></div>`;
    const back = document.getElementById('lp_sp_back');
    if (back) back.addEventListener('click', (e) => { e.preventDefault(); const x = Load(); delete x.editing; localStorage.setItem(KEY, JSON.stringify(x)); viewSelfpack(main); });
    document.getElementById('lp_sp_f').addEventListener('submit', async (e) => {
        e.preventDefault();
        const f = e.target;
        const facts = Object.fromEntries(FACTS.map(([k]) => [k, f[k].value.trim()]));
        const filled = FACTS.filter(([k]) => facts[k]);
        if (filled.length < 3) { toast('Tölts ki legalább 3 mezőt!'); return; }
        const msg = document.getElementById('lp_sp_msg');
        const btn = f.querySelector('button'); btn.disabled = true;
        msg.innerHTML = '<i class="fa-solid fa-spinner fa-spin me-1"></i>Megírom a válaszaidat (fél perc is lehet)…';
        try {
            const r = await store.aiCall('self_pack', { exam: f.exam.value, level: f.level.value, facts: filled.map(([k, q]) => ({ q, a: facts[k] })) });
            const nd = { exam: f.exam.value, level: f.level.value, facts, answers: r.answers || [], learned: {}, at: Date.now() };
            localStorage.setItem(KEY, JSON.stringify(nd));
            Practice(main, nd);
        } catch (ex) { msg.innerHTML = `<span class="text-danger">${esc(ex.message)}</span>`; btn.disabled = false; }
    });
}

function Practice(main, d) {
    const accent = localStorage.getItem('lp_accent') === 'US' ? 'US' : 'GB';
    const Save = () => localStorage.setItem(KEY, JSON.stringify(d));
    d.learned = d.learned || {};
    const known = Object.values(d.learned).filter(v => v >= 3).length;
    main.innerHTML = `<div class="lp-page"><div style="max-width:860px;margin:0 auto">
        <a href="#/plus" class="small"><i class="fa-solid fa-arrow-left me-1"></i>Csak nálunk</a>
        <div class="d-flex flex-wrap align-items-center gap-2 mt-2 mb-2"><div class="lp-section-title mb-0 me-auto"><i class="fa-solid fa-id-card"></i>A szóbeli puskám</div>
            <span class="small text-muted">${esc(d.exam)} ${levelBadge(d.level)} · ${known}/${d.answers.length} fejből megy</span>
            <button class="btn btn-sm btn-light" id="lp_sp_edit"><i class="fa-solid fa-pen me-1"></i>Adataim módosítása</button>
            <button class="btn btn-sm btn-light" data-page="print"><i class="fa-solid fa-print me-1"></i>Nyomtatás</button></div>
        <div class="lp-tip">Minden kártyán: <b>1.</b> hallgasd meg, <b>2.</b> olvasd fel hangosan a mikrofonba, <b>3.</b> nyomd a „Fejből” gombot: egyre több szó tűnik el, amíg az egészet fejből mondod. Ha háromszor 85% fölött sikerül fejből, a válasz „megy”.</div>
        ${d.answers.map((a, i) => `<div class="lp-box lp-sp-card ${d.learned[i] >= 3 ? 'done' : ''}" data-i="${i}">
            <div class="d-flex align-items-center gap-2 mb-1"><span class="badge text-bg-light">${esc(a.topic_hu)}</span><b class="me-auto">${esc(a.question)}</b>${d.learned[i] >= 3 ? '<span class="badge text-bg-success">megy ✓</span>' : ''}</div>
            <div class="lp-sp-text lp-reading small" data-txt="${i}">${esc(a.answer)}</div>
            <details class="small mt-1"><summary>Magyaros kiejtés</summary><div class="lp-ph">${esc(a.phonetic_hu)}</div></details>
            <div class="small mt-1"><b>Tanuld meg:</b> ${(a.key_phrases || []).map(esc).join(' · ')}</div>
            <div class="d-flex flex-wrap gap-2 mt-2"><button class="btn btn-sm btn-ink" data-say="${i}"><i class="fa-solid fa-volume-high me-1"></i>Meghallgatom</button>
                <button class="btn btn-sm btn-light" data-hide="${i}"><i class="fa-solid fa-eye-slash me-1"></i>Fejből (<span>${HideLevel(d, i)}</span>/4)</button>
                <button class="btn btn-sm btn-lp" data-mic="${i}" ${canDictate() ? '' : 'disabled'}><i class="fa-solid fa-microphone me-1"></i>Elmondom</button></div>
            <div class="small mt-2" data-res="${i}"></div></div>`).join('')}
        <div class="text-center mb-4"><a class="btn btn-lp" href="#/oral"><i class="fa-solid fa-user-tie me-1"></i>Kipróbálom élesben az AI vizsgáztatóval</a></div>
    </div></div>`;
    document.getElementById('lp_sp_edit').addEventListener('click', () => { d.editing = true; Save(); viewSelfpack(main); });
    const hide = {};
    const Render = (i) => {
        const el = main.querySelector(`[data-txt="${i}"]`);
        const lvl = hide[i] || 0;
        const words = d.answers[i].answer.split(/(\s+)/);
        let n = 0;
        el.innerHTML = words.map(w => { if (!w.trim()) return w; n++; const gone = lvl >= 4 || (lvl > 0 && n % (5 - lvl) === 0); return gone ? `<span class="lp-sp-gap">${'_'.repeat(Math.min(10, w.length))}</span>` : esc(w); }).join('');
    };
    main.querySelectorAll('[data-say]').forEach(b => b.addEventListener('click', () => { stopVoice(); say(d.answers[+b.dataset.say].answer, { accent, rate: 0.9 }); }));
    main.querySelectorAll('[data-hide]').forEach(b => b.addEventListener('click', () => { const i = +b.dataset.hide; hide[i] = ((hide[i] || 0) + 1) % 5; b.querySelector('span').textContent = hide[i]; Render(i); }));
    let dict = null;
    main.querySelectorAll('[data-mic]').forEach(b => b.addEventListener('click', () => {
        const i = +b.dataset.mic, res = main.querySelector(`[data-res="${i}"]`);
        if (dict) { dict.stop(); return; }
        stopVoice();
        try {
            dict = startDictation({ lang: accent === 'US' ? 'en-US' : 'en-GB', silenceMs: 3500,
                onText: t => { res.innerHTML = `<span class="text-muted">${esc(t)}</span>`; },
                onEnd: (t) => {
                    dict = null; b.classList.remove('mic-on'); b.innerHTML = '<i class="fa-solid fa-microphone me-1"></i>Elmondom';
                    if (!t) return;
                    const al = alignWords(d.answers[i].answer, t);
                    const pct = Math.round(al.filter(x => x.ok).length / Math.max(1, al.length) * 100);
                    const fromMemory = (hide[i] || 0) >= 3;
                    if (fromMemory && pct >= 85) { d.learned[i] = (d.learned[i] || 0) + 1; Save(); logActivity('selfpack', 3); }
                    res.innerHTML = `<b class="${pct >= 85 ? 'text-success' : pct >= 60 ? 'text-warning' : 'text-danger'}">${pct}%</b> ${fromMemory ? '(fejből)' : '(felolvasva)'} · <span class="lp-pn-words">${al.map(x => `<span class="${x.ok ? 'ok' : 'bad'}">${esc(x.word)}</span>`).join(' ')}</span>
                        ${pct >= 85 && !fromMemory ? '<div class="small text-muted">Szuper! Most kapcsold a „Fejből” szintet 3-ra vagy 4-re.</div>' : ''}${fromMemory && pct >= 85 ? `<div class="small text-success">Fejből is megy! (${Math.min(3, d.learned[i])}/3)</div>` : ''}`;
                } });
            b.classList.add('mic-on'); b.innerHTML = '<i class="fa-solid fa-stop me-1"></i>Kész';
        } catch (e) { toast(e.message, 4000); }
    }));
}
function HideLevel() { return 0; }
