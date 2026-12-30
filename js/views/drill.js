// Vegtelen mondatgyakorlo: szorend (szokartyak sorba rakasa), hallas utani iras, kimondas.
// A mondatokat a js/data/sentgen.js allitja elo AI nelkul, igy barmennyit lehet gyakorolni.
import * as store from '../store.js';
import { esc, toast, norm, speak, listen, canListen } from '../ui.js';
import { setAiContext } from '../ai.js';
import { boardKeyOfTopic } from '../data/gramsum.js';
import { practiceHelp } from '../practicehelp.js';
import { makeSentence, TOPICS, LEVEL_INFO, LEVEL_CODES } from '../data/sentgen.js';
import { readJson, shuffle } from '../util.js';

const MODES = [['order', 'Rakd sorba', 'fa-arrows-left-right'], ['dictation', 'Hallás után', 'fa-headphones'], ['speak', 'Mondd ki', 'fa-microphone']];
const LV = { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5 };
const STATS_KEY = 'lp_drill_stats';
// melyik mondattípust melyik nyelvtani rész magyarázza (data/gramgen.js témái); a többihez nincs a nagy táblán
const GRAM_OF = { 'present-simple': 'ps', frequency: 'ps', 'present-continuous': 'pc', 'past-simple': 'past', 'present-perfect': 'pp', future: 'will', can: 'can',
    'past-continuous': 'pastc', 'past-perfect': 'pastp', 'pres-perf-cont': 'ppc', cond1: 'c1', cond2: 'c2', cond3: 'c3' };
let INST = 0; // csak a legutobb megnyitott gyakorlo figyeli a billentyuzetet

function Stats() {
    const s = readJson(STATS_KEY) || {};
    const today = new Date().toISOString().slice(0, 10);
    if (s.day !== today) { s.day = today; s.today = 0; s.todayOk = 0; }
    return Object.assign({ total: 0, ok: 0, streak: 0, best: 0, today: 0, todayOk: 0 }, s);
}
const SaveStats = s => localStorage.setItem(STATS_KEY, JSON.stringify(s));

const Words = t => norm(t).replace(/[.,!?]/g, ' ').split(/\s+/).filter(Boolean);
const Same = (a, b) => a.length === b.length && a.every((w, i) => w === b[i]);

export async function viewDrill(main, topicArg) {
    const me = ++INST;
    const user = store.currentUser();
    const topic = TOPICS[topicArg] ? topicArg : 'mixed';
    let level = Number(sessionStorage.getItem('lp_drill_level')) || LV[user.level] || 1;
    let mode = localStorage.getItem('lp_drill_mode') || 'order';
    if (mode === 'speak' && !canListen()) mode = 'order';
    setAiContext(`Mondatgyakorló: ${TOPICS[topic].name}`);
    let cur = null, built = [], pool = [], checked = false, hinted = false;
    const help = practiceHelp(topic === 'questions' ? 'quest' : boardKeyOfTopic(GRAM_OF[topic]));
    let said = '';
    let stats = Stats();
    let roundOk = 0, roundN = 0;

    main.innerHTML = `<div class="lp-page" style="max-width:900px">
        <div class="lp-section-title"><i class="fa-solid fa-infinity"></i>Végtelen mondatgyakorló</div>
        <div class="lp-box">
            <div class="d-flex flex-wrap gap-2 mb-2">${Object.entries(TOPICS).map(([k, t]) => `<a class="btn btn-sm ${k === topic ? 'btn-ink' : 'btn-outline-secondary'}" href="#/drill/${k}"><i class="fa-solid ${t.icon} me-1"></i>${t.name}</a>`).join('')}</div>
            <div class="d-flex flex-wrap gap-3 align-items-center">
                <div class="btn-group btn-group-sm">${MODES.map(([k, l, ic]) => `<button class="btn btn-outline-secondary ${k === mode ? 'active' : ''}" data-mode="${k}" ${k === 'speak' && !canListen() ? 'disabled title="Ez a böngésző nem tud beszédet felismerni"' : ''}><i class="fa-solid ${ic} me-1"></i>${l}</button>`).join('')}</div>
                <div class="d-flex align-items-center gap-1"><span class="small text-muted">Szint:</span>${[1, 2, 3, 4, 5].map(n => `<button class="btn btn-sm lp-lvbtn ${n === level ? 'btn-lp' : 'btn-light'}" data-lv="${n}" title="${LEVEL_INFO[n]}">${LEVEL_CODES[n]}</button>`).join('')}</div>
            </div>
            <div class="small text-muted mt-1" id="lp_lvinfo">${LEVEL_INFO[level]}${topic !== 'mixed' && topic !== 'compound' ? '' : ''}</div>
        </div>
        <div class="lp-drill-stats" id="lp_dstats"></div>
        <div class="lp-box lp-drill" id="lp_drill"></div>
        <p class="small text-muted text-center">Tipp: <b>Enter</b> = ellenőrzés / következő. A mondatokat a gép rakja össze, ezért néha viccesek lesznek, de a nyelvtanuk mindig helyes.</p>
    </div>`;

    main.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', () => { mode = b.dataset.mode; localStorage.setItem('lp_drill_mode', mode); main.querySelectorAll('[data-mode]').forEach(x => x.classList.toggle('active', x === b)); Show(); }));
    main.querySelectorAll('[data-lv]').forEach(b => b.addEventListener('click', () => {
        level = Number(b.dataset.lv); sessionStorage.setItem('lp_drill_level', level);
        main.querySelectorAll('[data-lv]').forEach(x => x.className = `btn btn-sm lp-lvbtn ${Number(x.dataset.lv) === level ? 'btn-lp' : 'btn-light'}`);
        document.getElementById('lp_lvinfo').textContent = LEVEL_INFO[level];
        Next();
    }));

    function DrawStats() {
        const pct = stats.today ? Math.round(stats.todayOk / stats.today * 100) : 0;
        document.getElementById('lp_dstats').innerHTML = `
            <div><b>${stats.today}</b><span>ma</span></div><div><b>${pct}%</b><span>mai pontosság</span></div>
            <div><b>${stats.streak}</b><span>sorozat <i class="fa-solid fa-fire text-danger"></i></span></div><div><b>${stats.best}</b><span>legjobb sorozat</span></div><div><b>${stats.total}</b><span>összesen</span></div>`;
    }

    function Next() { cur = makeSentence({ level, topic }); hinted = false; Show(); }

    function HintHtml() {
        return `<div class="lp-drill-hu">${cur.hu.map(([k, v]) => `<span><small>${esc(k)}</small>${esc(v)}</span>`).join('')}</div>
            <div class="small text-muted mt-1"><span class="badge text-bg-light">${esc(cur.label)}</span> <span class="badge text-bg-light">${esc(cur.form)}</span></div>`;
    }

    function Show() {
        checked = false;
        built = [];
        // a mondatkezdo nagybetu elarulna a sorrendet: kisbetuvel mutatjuk (kiveve I es a nevek)
        const starts = cur.starts || [0];
        pool = shuffle(cur.tiles.map((w, i) => ({ w: starts.includes(i) && !/^(I|I'm|I'd|I've|Anna|Tom|London)[.,?]?$/.test(w) && !/^I /.test(w) ? w.charAt(0).toLowerCase() + w.slice(1) : w, id: i })));
        // ha veletlenul eppen jo sorrendben jott, keverjuk ujra
        if (pool.length > 2 && pool.every((t, i) => t.id === i)) pool.reverse();
        const box = document.getElementById('lp_drill');
        const end = cur.end ?? cur.text.slice(-1);
        if (mode === 'order') {
            box.innerHTML = `<div class="small text-muted mb-1">Rakd helyes sorrendbe a szavakat!</div>${HintHtml()}
                <div class="lp-built" id="lp_built" aria-label="A mondatod"></div><div class="lp-end">${esc(end)}</div>
                <div class="lp-pool" id="lp_pool"></div>
                <div class="d-flex flex-wrap gap-2 mt-3"><button class="btn btn-lp" id="lp_dcheck">Ellenőrzés</button><button class="btn btn-light" id="lp_dundo"><i class="fa-solid fa-rotate-left me-1"></i>Vissza</button><button class="btn btn-light" id="lp_dhint"><i class="fa-regular fa-lightbulb me-1"></i>Súgó</button><button class="btn btn-link ms-auto" id="lp_dskip">Másikat kérek</button></div>
                <div id="lp_dres"></div>`;
            DrawTiles();
            document.getElementById('lp_dundo').addEventListener('click', () => { if (checked || !built.length) return; pool.push(built.pop()); DrawTiles(); });
            document.getElementById('lp_dhint').addEventListener('click', () => {
                if (checked) return;
                hinted = true;
                // a kovetkezo helyes szot rakjuk a helyere (ha eddig jo)
                const target = cur.tiles;
                let k = 0; while (k < built.length && norm(built[k].w) === norm(target[k])) k++;
                while (built.length > k) pool.push(built.pop());
                const t = pool.findIndex(x => norm(x.w) === norm(target[k]));
                if (t >= 0) built.push(pool.splice(t, 1)[0]);
                DrawTiles();
                toast(`Tipp: ${cur.tip}`, 3500);
            });
        } else if (mode === 'dictation') {
            box.innerHTML = `<div class="small text-muted mb-1">Hallgasd meg, és írd le pontosan!</div>
                <div class="d-flex gap-2 mb-2"><button class="btn btn-ink" id="lp_dplay"><i class="fa-solid fa-volume-high me-1"></i>Lejátszás</button><button class="btn btn-light" id="lp_dslow"><i class="fa-solid fa-gauge-simple me-1"></i>Lassan</button></div>
                <details class="small mb-2"><summary>Súgó: a mondat részei magyarul</summary>${HintHtml()}</details>
                <input class="form-control form-control-lg" id="lp_dinput" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Írd ide, amit hallasz…">
                <div class="d-flex gap-2 mt-3"><button class="btn btn-lp" id="lp_dcheck">Ellenőrzés</button><button class="btn btn-link ms-auto" id="lp_dskip">Másikat kérek</button></div><div id="lp_dres"></div>`;
            document.getElementById('lp_dplay').addEventListener('click', () => speak(cur.text, 0.9));
            document.getElementById('lp_dslow').addEventListener('click', () => speak(cur.text, 0.6));
            setTimeout(() => speak(cur.text, 0.9), 250);
            document.getElementById('lp_dinput').focus();
        } else {
            box.innerHTML = `<div class="small text-muted mb-1">Mondd ki angolul! (Előbb meghallgathatod.)</div>${HintHtml()}
                <div class="lp-say-target lp-en mt-2">${esc(cur.text)}</div>
                <div class="d-flex flex-wrap gap-2 mt-2 align-items-center"><button class="btn btn-light" id="lp_dplay"><i class="fa-solid fa-volume-high me-1"></i>Meghallgatom</button>
                <button class="btn btn-light" id="lp_dhide"><i class="fa-regular fa-eye-slash me-1"></i>Elrejtem (fejből)</button>
                <button class="btn btn-lp rounded-circle ms-2" id="lp_dmic" style="width:64px;height:64px"><i class="fa-solid fa-microphone fa-lg"></i></button>
                <button class="btn btn-link ms-auto" id="lp_dskip">Másikat kérek</button></div><div id="lp_dres"></div>`;
            document.getElementById('lp_dplay').addEventListener('click', () => speak(cur.text, 0.85));
            document.getElementById('lp_dhide').addEventListener('click', (e) => { document.querySelector('.lp-say-target').classList.toggle('lp-blur'); });
            document.getElementById('lp_dmic').addEventListener('click', async (e) => {
                if (checked) return;
                const btn = e.currentTarget; btn.classList.add('mic-on');
                try {
                    const alts = await listen();
                    btn.classList.remove('mic-on');
                    if (!alts.length) { toast('Nem hallottam semmit, próbáld újra.'); return; }
                    const target = Words(cur.text);
                    const best = alts.map(a => { const w = Words(a); const hit = target.filter((t, i) => w.includes(t)).length; return { a, score: hit / target.length }; }).sort((x, y) => y.score - x.score)[0];
                    Finish(best.score >= 0.85, best.a, `${Math.round(best.score * 100)}% egyezés`);
                } catch (ex) { btn.classList.remove('mic-on'); toast(ex.message, 4000); }
            });
        }
        document.getElementById('lp_dcheck')?.addEventListener('click', Check);
        document.getElementById('lp_dskip').addEventListener('click', Next);
        DrawStats();
    }

    function DrawTiles() {
        const b = document.getElementById('lp_built'), p = document.getElementById('lp_pool');
        if (!b) return;
        b.innerHTML = built.map((t, i) => `<button class="lp-wtile in" data-b="${i}">${esc(t.w)}</button>`).join('') || '<span class="text-muted small">Koppints a lenti szavakra ebben a sorrendben…</span>';
        p.innerHTML = pool.map((t, i) => `<button class="lp-wtile" data-p="${i}">${esc(t.w)}</button>`).join('');
        b.querySelectorAll('[data-b]').forEach(x => x.addEventListener('click', () => { if (checked) return; pool.push(...built.splice(Number(x.dataset.b), 1)); DrawTiles(); }));
        p.querySelectorAll('[data-p]').forEach(x => x.addEventListener('click', () => { if (checked) return; built.push(...pool.splice(Number(x.dataset.p), 1)); DrawTiles(); if (!pool.length) Check(); }));
    }

    async function Check() {
        if (checked) return Next();
        if (mode === 'order') {
            if (pool.length) { toast('Még nem raktad le az összes szót.'); return; }
            const got = built.map(t => norm(t.w));
            const ok = cur.alts.some(a => Same(a.map(norm), got));
            // jo/rossz szavak jelolese az elso helyes sorrendhez kepest
            document.querySelectorAll('#lp_built .lp-wtile').forEach((el, i) => el.classList.add(norm(cur.tiles[i]) === got[i] || ok ? 'good' : 'bad'));
            Finish(ok, built.map(t => t.w).join(' '));
        } else if (mode === 'dictation') {
            const val = document.getElementById('lp_dinput').value;
            if (!val.trim()) return;
            const ok = Same(Words(val), Words(cur.text));
            document.getElementById('lp_dinput').disabled = true;
            Finish(ok, val);
        }
    }

    async function Finish(ok, given, extra = '') {
        checked = true; said = given;
        const perfect = ok && !hinted;
        stats.total++; stats.today++; roundN++;
        if (perfect) { stats.ok++; stats.todayOk++; stats.streak++; roundOk++; stats.best = Math.max(stats.best, stats.streak); }
        else stats.streak = 0;
        SaveStats(stats);
        if (!ok) { try { await store.mistakeAdd({ category: mode === 'dictation' ? 'hallás utáni írás' : 'szórend', wrong: given, correct: cur.text, note: cur.tip }); } catch (e) { /* */ } }
        if (roundN % 10 === 0) { try { await store.progressSet('drill-' + topic, Math.round(roundOk / roundN * 100)); } catch (e) { /* */ } }
        const up = perfect && stats.streak > 0 && stats.streak % 10 === 0 && level < 5;
        document.getElementById('lp_dres').innerHTML = `<div class="lp-drill-res ${ok ? 'ok' : 'bad'}">
            <div class="fw-bold">${ok ? (hinted ? '<i class="fa-solid fa-check"></i> Jó, súgóval' : `<i class="fa-solid fa-check"></i> Tökéletes!${stats.streak >= 3 ? ` ${stats.streak} egymás után!` : ''}`) : '<i class="fa-solid fa-xmark"></i> Nem egészen. A helyes mondat:'}</div>
            <div class="lp-en fs-5 mt-1">${esc(cur.text)} <button class="btn btn-sm btn-light" id="lp_dsay"><i class="fa-solid fa-volume-high"></i></button></div>
            ${cur.alts.length > 1 ? `<div class="small text-muted">Így is jó: ${esc(cur.alts[1].join(' '))}${cur.end ?? cur.text.slice(-1)}</div>` : ''}
            ${extra ? `<div class="small text-muted">${esc(extra)}${given && mode === 'speak' ? ` · ezt hallottam: „${esc(given)}”` : ''}</div>` : ''}
            ${!ok ? `<div class="small mt-1"><i class="fa-regular fa-lightbulb me-1"></i>${esc(cur.tip)}</div>` : ''}
            ${up ? `<div class="mt-2"><button class="btn btn-sm btn-ink" id="lp_dup"><i class="fa-solid fa-arrow-up me-1"></i>Ügyes vagy! Jöhet a ${LEVEL_CODES[level + 1]} szint?</button></div>` : ''}
            <button class="btn btn-ink mt-2" id="lp_dnext">Következő <i class="fa-solid fa-arrow-right"></i></button></div>${mode === 'order' ? help.offer(ok) || (ok ? '' : `<div class="mt-2">${help.button}</div>`) : ''}`;
        document.getElementById('lp_dres').querySelector('[data-help=ask]')?.addEventListener('click', () => help.ask({ ask: `Rakd sorba: ${cur.tiles.join(' / ')}`, good: cur.text, said, why: cur.tip }));
        document.getElementById('lp_dsay').addEventListener('click', () => speak(cur.text, 0.85));
        document.getElementById('lp_dnext').addEventListener('click', Next);
        document.getElementById('lp_dup')?.addEventListener('click', () => main.querySelector(`[data-lv="${level + 1}"]`).click());
        document.getElementById('lp_dnext').focus();
        if (ok && mode !== 'speak') speak(cur.text, 0.9);
        DrawStats();
    }

    // Enter: ellenorzes / kovetkezo
    const onKey = (e) => {
        if (me !== INST || !document.getElementById('lp_drill')) { document.removeEventListener('keydown', onKey); return; }
        if (e.key === 'Enter' && !e.target.closest('textarea, #ai_panel')) { e.preventDefault(); if (checked) Next(); else Check(); }
    };
    document.addEventListener('keydown', onKey);
    Next();
}
