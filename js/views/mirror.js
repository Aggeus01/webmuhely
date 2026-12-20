// Magyar-angol tukormondatok (#/mirror): beirsz egy magyar mondatot, megmutatja, hogyan mondana egy angol,
// darabonkent elmagyarazva, miert ugy. Masodik ful: Hunglish-szuro (angol szovegben a magyaros reszek).
import * as store from '../store.js';
import { esc, toast } from '../ui.js';
import { setAiContext } from '../ai.js';
import { say, stopVoice } from '../voice.js';

const HIST_KEY = 'lp_mirror_hist';
const EXAMPLES = ['Már két éve tanulok angolul.', 'Holnap csinálok egy képet a családról.', 'Mióta laksz itt?', 'Nem tudom, hogy hol van a pályaudvar.', 'Ha lett volna időm, eljöttem volna.', 'Megkérdezhetem, mennyibe kerül?', 'Nagyon örülök, hogy megismerhetlek.', 'Ezt a könyvet a barátomtól kaptam kölcsön.'];
const HUNGLISH_EXAMPLE = 'Dear Mr Smith, I am working at this company since 5 years. Yesterday I have sent you the documents. Please make a photo about the contract and send me back. I am waiting your answer.';

function Hist() { try { return JSON.parse(localStorage.getItem(HIST_KEY)) || []; } catch (e) { return []; } }

export async function viewMirror(main, tab) {
    const user = store.currentUser();
    tab = tab === 'hunglish' ? 'hunglish' : 'mirror';
    setAiContext(tab === 'mirror' ? 'Magyar-angol tükörmondatok' : 'Hunglish-szűrő');
    main.innerHTML = `<div class="lp-page"><div style="max-width:900px;margin:0 auto">
        <a href="#/plus" class="small"><i class="fa-solid fa-arrow-left me-1"></i>Csak nálunk</a>
        <div class="lp-section-title mt-2"><i class="fa-solid fa-arrows-left-right"></i>Magyar-angol tükör</div>
        <ul class="nav nav-tabs mb-3"><li class="nav-item"><a class="nav-link ${tab === 'mirror' ? 'active' : ''}" href="#/mirror">Tükörmondatok (magyar → angol)</a></li>
            <li class="nav-item"><a class="nav-link ${tab === 'hunglish' ? 'active' : ''}" href="#/mirror/hunglish">Hunglish-szűrő (angol szövegedben)</a></li></ul>
        <div id="lp_mi_body"></div></div></div>`;
    const body = document.getElementById('lp_mi_body');
    if (store.isDemo()) { body.innerHTML = '<div class="lp-box">Ehhez AI kell (bemutató módban nem működik).</div>'; return; }
    if (tab === 'hunglish') return Hunglish(body, user);
    body.innerHTML = `<div class="lp-box">
        <p class="text-muted mb-2">Írj be bármilyen magyar mondatot. Megmutatom, hogyan mondaná egy angol (nem tükörfordítással), darabról darabra: melyik magyar rész melyik angolnak felel meg, és miért.</p>
        <form id="lp_mi_f"><textarea class="form-control" id="lp_mi_in" rows="2" lang="hu" placeholder="pl. Már két éve tanulok angolul."></textarea>
        <div class="d-flex flex-wrap gap-1 mt-2 align-items-center"><span class="small text-muted me-1">Példák:</span>${EXAMPLES.map(e => `<button type="button" class="btn btn-sm btn-light" data-ex="${esc(e)}">${esc(e)}</button>`).join('')}</div>
        <button class="btn btn-lp mt-3"><i class="fa-solid fa-wand-magic-sparkles me-1"></i>Hogy mondaná egy angol?</button></form></div>
        <div id="lp_mi_res"></div>
        <div id="lp_mi_hist"></div>`;
    const inp = document.getElementById('lp_mi_in');
    body.querySelectorAll('[data-ex]').forEach(b => b.addEventListener('click', () => { inp.value = b.dataset.ex; inp.focus(); }));
    const DrawHist = () => {
        const h = Hist();
        document.getElementById('lp_mi_hist').innerHTML = h.length ? `<div class="lp-box"><h3 class="h6">Korábbi tükörmondataid</h3>${h.slice(0, 15).map((x, k) => `<div class="lp-mi-hist" data-h="${k}"><span class="text-muted">${esc(x.hu)}</span> → <b>${esc(x.r.natural)}</b></div>`).join('')}</div>` : '';
        document.querySelectorAll('[data-h]').forEach(d => d.addEventListener('click', () => { const x = Hist()[+d.dataset.h]; Show(x.hu, x.r); window.scrollTo({ top: 0, behavior: 'smooth' }); }));
    };
    DrawHist();
    document.getElementById('lp_mi_f').addEventListener('submit', async (e) => {
        e.preventDefault();
        const hu = inp.value.trim();
        if (hu.length < 3) { toast('Írj be egy magyar mondatot!'); return; }
        const res = document.getElementById('lp_mi_res');
        res.innerHTML = '<div class="lp-box"><i class="fa-solid fa-spinner fa-spin me-1"></i>Gondolkodom, hogyan mondaná egy angol…</div>';
        try {
            const r = await store.aiCall('mirror', { text: hu, level: user.level });
            const h = Hist().filter(x => x.hu !== hu); h.unshift({ hu, r }); localStorage.setItem(HIST_KEY, JSON.stringify(h.slice(0, 40)));
            Show(hu, r); DrawHist();
        } catch (ex) { res.innerHTML = `<div class="lp-box text-danger">${esc(ex.message)}</div>`; }
    });
}

function Show(hu, r) {
    const res = document.getElementById('lp_mi_res');
    res.innerHTML = `<div class="lp-box lp-mirror">
        <div class="lp-mi-pair"><div class="hu"><small>Magyarul</small>${esc(hu)}</div><div class="arrow"><i class="fa-solid fa-arrow-right"></i></div>
            <div class="en"><small>Ahogy egy angol mondaná</small>${esc(r.natural)}<div class="mt-1"><button class="btn btn-sm btn-light" data-say="0"><i class="fa-solid fa-volume-high me-1"></i>Meghallgatom</button> <button class="btn btn-sm btn-light" data-say="1">Lassan</button></div>
            <div class="lp-ph mt-1">${esc(r.phonetic_hu)}</div></div></div>
        <div class="lp-tip"><b>Szó szerint visszafordítva:</b> „${esc(r.literal_back_hu)}” <span class="small text-muted">– így látod, hogyan épül fel az angol mondat.</span></div>
        <h3 class="h6 mt-3">Darabonként</h3>
        <div class="lp-mi-chunks">${(r.chunks || []).map(c => `<div class="lp-mi-chunk"><div class="d-flex gap-2 align-items-baseline flex-wrap"><span class="hu">${esc(c.hu)}</span><i class="fa-solid fa-arrow-right small text-muted"></i><span class="en">${esc(c.en)}</span></div><div class="small text-muted">${esc(c.why_hu)}</div></div>`).join('')}</div>
        ${r.word_order_hu ? `<div class="small mt-2"><b>Szórend:</b> ${esc(r.word_order_hu)}</div>` : ''}
        ${r.trap && r.trap.wrong ? `<div class="lp-fix mt-3"><b>Magyaros csapda:</b> <span class="wrong">${esc(r.trap.wrong)}</span><div class="small mt-1">${esc(r.trap.why_hu)}</div></div>` : ''}
        ${(r.alternatives || []).length ? `<h3 class="h6 mt-3">Így is mondhatod</h3>${r.alternatives.map(a => `<div class="lp-ex"><span class="lp-en">${esc(a.en)}</span> <span class="badge text-bg-light">${esc(a.note_hu)}</span></div>`).join('')}` : ''}
        ${(r.words || []).length ? `<h3 class="h6 mt-3">Szavak a mondatból</h3><div class="d-flex flex-wrap gap-2">${r.words.map((w, k) => `<button class="btn btn-sm btn-outline-secondary" data-w="${k}" title="Szószedetbe"><b>${esc(w.en)}</b> = ${esc(w.hu)} <span class="text-muted">[${esc(w.ph)}]</span> <i class="fa-solid fa-plus ms-1"></i></button>`).join('')}</div>` : ''}
    </div>`;
    res.querySelectorAll('[data-say]').forEach(b => b.addEventListener('click', () => { stopVoice(); say(r.natural, { rate: b.dataset.say === '1' ? 0.7 : 0.95, accent: localStorage.getItem('lp_accent') === 'US' ? 'US' : 'GB' }); }));
    res.querySelectorAll('[data-w]').forEach(b => b.addEventListener('click', async () => {
        const w = r.words[+b.dataset.w];
        try { const x = await store.glossaryAdd({ word: w.en, meaning: w.hu, phonetic: w.ph, example: r.natural, source: 'Tükörmondat' }); toast(x.existed ? 'Már benne van a szószedetben.' : 'Bekerült a szószedetbe.'); b.disabled = true; document.dispatchEvent(new CustomEvent('lp:glossary-changed')); }
        catch (e) { toast('Nem sikerült: ' + e.message); }
    }));
}

function Hunglish(body, user) {
    body.innerHTML = `<div class="lp-box">
        <p class="text-muted mb-2">Másold be bármilyen angol szövegedet (munkahelyi e-mail, vizsgalevél, üzenet). Megkeresem benne, ami <b>magyarosan</b> hangzik: tükörfordítást, magyar szórendet, rossz elöljárót vagy igeidőt, és megmondom, milyen magyar gondolkodásból jött.</p>
        <textarea class="form-control" id="lp_hg_in" rows="6" spellcheck="false" placeholder="Paste your English text here…"></textarea>
        <div class="d-flex flex-wrap gap-2 mt-2"><button class="btn btn-lp" id="lp_hg_go"><i class="fa-solid fa-filter me-1"></i>Szűrd ki a Hunglisht</button><button class="btn btn-light btn-sm" id="lp_hg_ex">Példa betöltése</button></div></div>
        <div id="lp_hg_res"></div>`;
    const ta = document.getElementById('lp_hg_in');
    document.getElementById('lp_hg_ex').addEventListener('click', () => { ta.value = HUNGLISH_EXAMPLE; });
    document.getElementById('lp_hg_go').addEventListener('click', async () => {
        const text = ta.value.trim();
        if (text.split(/\s+/).length < 4) { toast('Ehhez legalább egy-két mondat kell.'); return; }
        const res = document.getElementById('lp_hg_res');
        res.innerHTML = '<div class="lp-box"><i class="fa-solid fa-spinner fa-spin me-1"></i>Keresem a magyaros részeket…</div>';
        try {
            const r = await store.aiCall('hunglish', { text, level: user.level });
            let marked = esc(text);
            for (const it of r.issues || []) { const w = esc(it.wrong); if (w && marked.includes(w)) marked = marked.replace(w, `<mark class="lp-hg-mark">${w}</mark>`); }
            res.innerHTML = `<div class="lp-box"><div class="d-flex align-items-center gap-3 mb-2"><div class="lp-result-big" style="font-size:38px">${Math.round(r.score)}</div><div><b>Mennyire hangzik angolosan</b><div class="small text-muted">100 = mintha anyanyelvi írta volna. ${(r.issues || []).length} magyaros rész.</div></div></div>
                <div class="lp-reading small" style="white-space:pre-wrap">${marked}</div></div>
                ${(r.issues || []).length ? `<div class="lp-box">${r.issues.map(x => `<div class="lp-fix"><span class="wrong">${esc(x.wrong)}</span> → <span class="right">${esc(x.correct)}</span>
                    <div class="small mt-1"><b>Magyar logika:</b> ${esc(x.hu_logic)}</div><div class="small">${esc(x.explain_hu)}</div></div>`).join('')}</div>` : '<div class="lp-box text-success fw-bold">Nem találtam magyaros részt. Szép munka!</div>'}
                <div class="lp-box"><h3 class="h6">Természetes angolsággal</h3><div class="lp-reading small" style="white-space:pre-wrap">${esc(r.natural)}</div></div>`;
            for (const x of (r.issues || []).slice(0, 8)) { try { await store.mistakeAdd({ category: 'Hunglish (tükörfordítás)', wrong: x.wrong, correct: x.correct, note: x.explain_hu }); } catch (e) { /* */ } }
        } catch (ex) { res.innerHTML = `<div class="lp-box text-danger">${esc(ex.message)}</div>`; }
    });
}
