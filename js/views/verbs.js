// Rendhagyo igek: lista kiejtessel, kereses, szoszedetbe tetel, es gyakorlo (2. es 3. alak beirasa).
import * as store from '../store.js';
import { esc, toast, norm, speak } from '../ui.js';
import { VERBS, FREQ_NAMES } from '../data/verbs.js';
import { setAiContext, openAi } from '../ai.js';

const ROUND = 10;

export async function viewVerbs(main) {
    setAiContext('Rendhagyó igék listája');
    let freq = Number(sessionStorage.getItem('lp_verbs_freq') || 1);
    let q = '';
    const known = new Set((await store.glossaryList()).map(g => g.word));
    main.innerHTML = `<div class="lp-page">
        <div class="lp-section-title"><i class="fa-solid fa-shuffle"></i>Rendhagyó igék</div>
        <p class="text-muted">A rendhagyó igéknek a múlt ideje (2. alak) és a befejezett alakja (3. alak) nem <b>-ed</b> végű, ezért ezeket meg kell tanulni. Kezdd az <b>alap</b> listával: ezeket használod a legtöbbet. Koppints a 🔊 gombra, és mondd utána hangosan!</p>
        <div class="lp-box">
            <div class="d-flex flex-wrap gap-2 align-items-center mb-3">
                ${[1, 2, 3, 0].map(f => `<button class="btn btn-sm ${f === freq ? 'btn-ink' : 'btn-outline-secondary'}" data-freq="${f}">${f ? FREQ_NAMES[f] : 'Mind'} <span class="badge text-bg-light">${VERBS.filter(v => !f || v.freq === f).length}</span></button>`).join('')}
                <input class="form-control form-control-sm ms-auto" style="max-width:220px" id="lp_vsearch" placeholder="Keresés (angol vagy magyar)…">
                <button class="btn btn-lp btn-sm" id="lp_vpractice"><i class="fa-solid fa-dumbbell me-1"></i>Gyakorlás (${ROUND} ige)</button>
            </div>
            <div id="lp_vpractice_box"></div>
            <div class="table-responsive"><table class="table table-sm align-middle lp-verbs"><thead><tr><th></th><th>Alapalak (1.)</th><th>Múlt idő (2.)</th><th>3. alak</th><th>Jelentés</th><th></th></tr></thead><tbody id="lp_vbody"></tbody></table></div>
        </div>
        <div class="lp-box"><h3><i class="fa-solid fa-lightbulb text-danger me-2"></i>Trükkök a tanuláshoz</h3>
            <ul class="mb-0"><li><b>Csoportosíts:</b> sok igének egyforma a 2. és 3. alakja (buy – bought – bought, teach – taught – taught), némelyiknek mindhárom (put – put – put, cut – cut – cut).</li>
            <li><b>Hangosan, ritmusra:</b> mondd mindig hármasban: <span class="lp-en">go – went – gone</span>.</li>
            <li><b>Mondatban:</b> <span class="lp-en">Yesterday I <b>went</b> to work. I have <b>gone</b> home.</span> – a 2. alak az egyszerű múlt, a 3. alak a have / had után és a szenvedő szerkezetben kell.</li>
            <li><b>Kevés, de naponta:</b> napi 5 ige 5 percben többet ér, mint hetente egyszer 50.</li></ul>
            <button class="btn btn-sm btn-ink mt-2" id="lp_vai"><i class="fa-solid fa-robot me-1"></i>Kérj az AI-tól mondatokat a mai igékkel</button>
        </div></div>`;

    const Draw = () => {
        const list = VERBS.filter(v => (!freq || v.freq === freq) && (!q || [v.v1, v.v2, v.v3, v.hu].some(x => x.toLowerCase().includes(q))));
        document.getElementById('lp_vbody').innerHTML = list.map((v, i) => `<tr>
            <td><button class="btn btn-sm btn-light" data-say="${esc(v.v1)}" title="Kiejtés"><i class="fa-solid fa-volume-high"></i></button></td>
            <td><span class="lp-en fw-bold">${esc(v.v1)}</span><div class="lp-phon small">${esc(v.p1)}</div></td>
            <td><span class="lp-en">${esc(v.v2)}</span><div class="lp-phon small">${esc(v.p2)}</div></td>
            <td><span class="lp-en">${esc(v.v3)}</span><div class="lp-phon small">${esc(v.p3)}</div></td>
            <td class="small">${esc(v.hu)}</td>
            <td>${known.has(v.v1) ? '<i class="fa-solid fa-check text-success" title="Már a szószedetedben"></i>' : `<button class="btn btn-sm btn-outline-secondary" data-add="${esc(v.v1)}" title="Szószedetbe"><i class="fa-solid fa-plus"></i></button>`}</td></tr>`).join('')
            || '<tr><td colspan="6" class="text-muted">Nincs találat.</td></tr>';
        main.querySelectorAll('[data-say]').forEach(b => b.addEventListener('click', () => {
            const v = VERBS.find(x => x.v1 === b.dataset.say);
            speak(`${v.v1}. ${v.v2.replace(' / ', ', or ')}. ${v.v3.replace(' / ', ', or ')}.`, 0.8);
        }));
        main.querySelectorAll('[data-add]').forEach(b => b.addEventListener('click', async () => {
            const v = VERBS.find(x => x.v1 === b.dataset.add);
            await AddToGlossary(v);
            known.add(v.v1);
            b.outerHTML = '<i class="fa-solid fa-check text-success"></i>';
        }));
    };
    Draw();
    main.querySelectorAll('[data-freq]').forEach(b => b.addEventListener('click', () => {
        freq = Number(b.dataset.freq);
        sessionStorage.setItem('lp_verbs_freq', String(freq));
        main.querySelectorAll('[data-freq]').forEach(x => x.className = `btn btn-sm ${Number(x.dataset.freq) === freq ? 'btn-ink' : 'btn-outline-secondary'}`);
        Draw();
    }));
    document.getElementById('lp_vsearch').addEventListener('input', (e) => { q = e.target.value.trim().toLowerCase(); Draw(); });
    document.getElementById('lp_vpractice').addEventListener('click', () => Practice(freq, known, Draw));
    document.getElementById('lp_vai').addEventListener('click', () => {
        const pick = Shuffle(VERBS.filter(v => !freq || v.freq === freq)).slice(0, 5).map(v => `${v.v1} – ${v.v2} – ${v.v3}`).join(', ');
        openAi(`Ezeket a rendhagyó igéket tanulom: ${pick}. Írj mindegyikkel két rövid, hétköznapi angol mondatot (egyet múlt időben, egyet present perfecttel), magyar fordítással, és a kiejtést magyaros átírással.`);
    });
}

async function AddToGlossary(v) {
    try {
        const { existed } = await store.glossaryAdd({ word: v.v1, meaning: v.hu, phonetic: v.p1, example: `${v.v1} – ${v.v2} – ${v.v3}`, source: 'verbs' });
        toast(existed ? 'Már benne volt a szószedetben.' : `„${v.v1}” bekerült a szószedetbe, ismétlésre is.`);
        document.dispatchEvent(new CustomEvent('lp:glossary-changed'));
    } catch (e) { toast('Nem sikerült: ' + e.message); }
}

function Shuffle(a) { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }

// "bought" vagy "burnt / burned": barmelyik elfogadott
export function FormOk(form, val) {
    const n = norm(val);
    if (!n) return false;
    const opts = form.split('/').map(s => norm(s.replace(/[()]/g, '')));
    return opts.includes(n) || (form.includes('/') && norm(form) === n);
}

function Practice(freq, known, redraw) {
    const box = document.getElementById('lp_vpractice_box');
    const set = Shuffle(VERBS.filter(v => (!freq || v.freq === freq) && !v.v3.startsWith('('))).slice(0, ROUND);
    let i = 0, ok = 0;
    const wrong = [];
    const Card = () => {
        if (i >= set.length) {
            const pct = Math.round(ok / set.length * 100);
            box.innerHTML = `<div class="lp-card mb-3"><div class="big">${ok} / ${set.length}</div><p>${pct >= 90 ? 'Szuper, mehet a következő kör! 🎉' : pct >= 60 ? 'Szép munka! A rontottakat még gyakorold.' : 'Nem baj, a rontottak bekerültek a szószedetedbe ismétlésre.'}</p>
                ${wrong.length ? `<div class="text-start small mb-2">${wrong.map(v => `<div><b class="lp-en">${esc(v.v1)} – ${esc(v.v2)} – ${esc(v.v3)}</b> <span class="text-muted">${esc(v.hu)}</span></div>`).join('')}</div>` : ''}
                <button class="btn btn-lp" id="lp_vagain">Új kör</button> <button class="btn btn-outline-secondary" id="lp_vclose">Bezár</button></div>`;
            document.getElementById('lp_vagain').addEventListener('click', () => Practice(freq, known, redraw));
            document.getElementById('lp_vclose').addEventListener('click', () => { box.innerHTML = ''; redraw(); });
            if (store.currentUser()) store.progressSet(`verbs-${freq || 'all'}`, pct).catch(() => {});
            return;
        }
        const v = set[i];
        box.innerHTML = `<div class="lp-card mb-3"><div class="small text-muted mb-1">${i + 1} / ${set.length}</div>
            <div class="big lp-en">${esc(v.v1)}</div><div class="text-muted mb-3">${esc(v.hu)}</div>
            <div class="row g-2 justify-content-center"><div class="col-6"><label class="small text-muted">Múlt idő (2.)</label><input class="form-control" id="lp_v2" autocomplete="off" autocapitalize="off" spellcheck="false"></div>
            <div class="col-6"><label class="small text-muted">3. alak</label><input class="form-control" id="lp_v3" autocomplete="off" autocapitalize="off" spellcheck="false"></div></div>
            <div id="lp_vfb" class="mt-2"></div>
            <button class="btn btn-lp mt-3" id="lp_vcheck">Ellenőrzés</button></div>`;
        const i2 = document.getElementById('lp_v2'), i3 = document.getElementById('lp_v3');
        i2.focus();
        let checked = false;
        const Check = async () => {
            if (checked) { i++; Card(); return; }
            checked = true;
            const good2 = FormOk(v.v2, i2.value), good3 = FormOk(v.v3, i3.value);
            i2.classList.add(good2 ? 'is-valid' : 'is-invalid');
            i3.classList.add(good3 ? 'is-valid' : 'is-invalid');
            speak(`${v.v1}, ${v.v2.split(' / ')[0]}, ${v.v3.split(' / ')[0]}`, 0.8);
            const fb = document.getElementById('lp_vfb');
            if (good2 && good3) { ok++; fb.innerHTML = '<div class="text-success fw-bold">Helyes! 👏</div>'; }
            else {
                wrong.push(v);
                fb.innerHTML = `<div class="text-danger">Helyesen: <b class="lp-en">${esc(v.v1)} – ${esc(v.v2)} – ${esc(v.v3)}</b></div><div class="lp-phon small">${esc(v.p1)} – ${esc(v.p2)} – ${esc(v.p3)}</div>`;
                if (store.currentUser()) {
                    try { await store.mistakeAdd({ category: 'rendhagyó igék', wrong: `${v.v1} – ${i2.value || '?'} – ${i3.value || '?'}`, correct: `${v.v1} – ${v.v2} – ${v.v3}`, note: v.hu }); } catch (e) { /* */ }
                    if (!known.has(v.v1)) { try { await store.glossaryAdd({ word: v.v1, meaning: v.hu, phonetic: v.p1, example: `${v.v1} – ${v.v2} – ${v.v3}`, source: 'verbs' }); known.add(v.v1); document.dispatchEvent(new CustomEvent('lp:glossary-changed')); } catch (e) { /* */ } }
                }
            }
            document.getElementById('lp_vcheck').textContent = i + 1 < set.length ? 'Következő →' : 'Eredmény';
        };
        document.getElementById('lp_vcheck').addEventListener('click', Check);
        [i2, i3].forEach(el => el.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); if (el === i2 && !checked) i3.focus(); else Check(); } }));
    };
    Card();
    box.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// szoszedet / ismetles: ha a szo rendhagyo ige (barmelyik alakja), visszaadja mind a harom alakot
export function verbOf(word) {
    const w = norm(String(word || '').replace(/^to\s+/i, ''));
    if (!w) return null;
    return VERBS.find(v => norm(v.v1) === w) || VERBS.find(v => [v.v2, v.v3].some(f => f.split('/').some(x => norm(x) === w))) || null;
}
