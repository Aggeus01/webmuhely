// Sajat szoszedet es ismetles (leiras, kimondas, mondatalkotas).
import * as store from '../store.js';
import { esc, toast, norm, speak, listen, canListen } from '../ui.js';
import { isDue, nextReview, boxLabel, remindTomorrow } from '../srs.js';
import { phoneticHu } from '../phonetic.js';
import { setAiContext } from '../ai.js';
import { verbOf, FormOk } from './verbs.js';

// a szoszedet kisbetuvel menti a szavakat; ha a pelda maga a mondat, azt mutatjuk (nagybetu, irasjel)
const Shown = (g) => ((g.example || '').toLowerCase() === g.word ? g.example : g.word);
// egesz mondatnal a vesszo nem szamit hibanak
const Same = (a, b) => norm(a.replace(/,/g, ' ')) === norm(b.replace(/,/g, ' '));

export async function viewGlossary(main) {
    setAiContext('Saját szószedet');
    let list = await store.glossaryList();
    let filter = 'all';
    let q = '';
    main.innerHTML = `<div class="lp-page">
        <div class="lp-section-title"><i class="fa-solid fa-book"></i>Saját szószedet <span class="badge text-bg-secondary">${list.length}</span></div>
        <div class="lp-box">
            <form class="row g-2 mb-3" id="lp_add">
                <div class="col-12 col-md-3"><input class="form-control" name="word" placeholder="Új szó angolul" required autocapitalize="off"></div>
                <div class="col-12 col-md-4"><input class="form-control" name="meaning" placeholder="Jelentés (ha üres, az AI kitölti)"></div>
                <div class="col-8 col-md-3"><input class="form-control" name="phonetic" placeholder="Kiejtés (pl. JÚ)"></div>
                <div class="col-4 col-md-2"><button class="btn btn-lp w-100">Hozzáad</button></div>
            </form>
            <div class="d-flex flex-wrap gap-2 mb-3 align-items-center">
                <input class="form-control form-control-sm" style="max-width:220px" id="lp_q" placeholder="Keresés…">
                <div class="btn-group btn-group-sm">
                    <button class="btn btn-outline-secondary active" data-f="all">Mind</button>
                    <button class="btn btn-outline-secondary" data-f="due">Esedékes</button>
                    <button class="btn btn-outline-secondary" data-f="remind">Emlékeztetős</button>
                    <button class="btn btn-outline-secondary" data-f="hard">Nehéz</button>
                </div>
                <a href="#/review" class="btn btn-sm btn-ink ms-auto"><i class="fa-solid fa-repeat me-1"></i>Gyakorlás</a>
            </div>
            <div class="table-responsive"><table class="table table-sm lp-table align-middle"><thead><tr><th>Szó</th><th>Kiejtés</th><th>Jelentés</th><th class="d-none d-md-table-cell">Példa</th><th>Ismétlés</th><th></th></tr></thead>
            <tbody id="lp_gl"></tbody></table></div>
        </div></div>`;
    const Draw = () => {
        let rows = list;
        if (filter === 'due') rows = rows.filter(isDue);
        if (filter === 'remind') rows = rows.filter(g => g.remind);
        if (filter === 'hard') rows = rows.filter(g => (g.wrong || 0) > (g.correct || 0));
        if (q) rows = rows.filter(g => g.word.includes(q) || (g.meaning || '').toLowerCase().includes(q));
        document.getElementById('lp_gl').innerHTML = rows.map(g => `<tr data-id="${esc(g.id)}">
            <td><b class="lp-en">${esc(Shown(g))}</b>${verbOf(g.word) ? `<div class="small lp-en text-muted">${esc((v => `${v.v1} – ${v.v2} – ${v.v3}`)(verbOf(g.word)))}</div>` : ''} <button class="btn btn-sm btn-link p-0" data-a="say"><i class="fa-solid fa-volume-high"></i></button></td>
            <td class="lp-phon" contenteditable="true" data-f="phonetic">${esc(g.phonetic)}</td>
            <td contenteditable="true" data-f="meaning">${esc(g.meaning)}</td>
            <td class="d-none d-md-table-cell small text-muted">${esc(g.example)}</td>
            <td class="small">${isDue(g) ? '<span class="text-danger fw-bold">most</span>' : new Date(g.due_at).toLocaleDateString('hu-HU')}<br><span class="text-muted">${boxLabel(g.box)}${g.remind ? ' · <i class="fa-regular fa-bell"></i>' : ''}</span></td>
            <td class="text-nowrap"><button class="btn btn-sm btn-light" data-a="remind" title="Emlékeztess holnap"><i class="fa-regular fa-bell"></i></button>
                ${store.isDemo() ? '' : '<button class="btn btn-sm btn-light" data-a="ai" title="AI tölti ki"><i class="fa-solid fa-robot"></i></button>'}
                <button class="btn btn-sm btn-light" data-a="del" title="Törlés"><i class="fa-solid fa-trash text-danger"></i></button></td></tr>`).join('')
            || '<tr><td colspan="6" class="text-muted p-3">Még nincs itt szó. Ha valahol nem értesz egy szót, nyomd meg a lebegő segítő gombot, válaszd a „Mit jelent?” pontot, koppints a szóra, majd a „Szószedetbe” gombra.</td></tr>';
    };
    Draw();
    document.getElementById('lp_q').addEventListener('input', (e) => { q = e.target.value.toLowerCase().trim(); Draw(); });
    main.querySelectorAll('[data-f].btn').forEach(b => b.addEventListener('click', () => {
        filter = b.dataset.f;
        main.querySelectorAll('[data-f].btn').forEach(x => x.classList.toggle('active', x === b));
        Draw();
    }));
    document.getElementById('lp_add').addEventListener('submit', async (e) => {
        e.preventDefault();
        const f = e.target;
        const word = f.word.value.trim();
        let meaning = f.meaning.value.trim();
        let phonetic = f.phonetic.value.trim() || phoneticHu(word).phon;
        let example = '';
        if (!meaning && !store.isDemo()) {
            try { const r = await store.aiCall('word', { word }); meaning = r.meaning; phonetic = f.phonetic.value.trim() || r.phonetic_hu || phonetic; example = r.example || ''; } catch (ex) { toast(ex.message); }
        }
        const { existed } = await store.glossaryAdd({ word, meaning, phonetic, example, source: 'kézi' });
        toast(existed ? 'Már benne van.' : 'Hozzáadva.');
        f.reset();
        list = await store.glossaryList();
        Draw();
        document.dispatchEvent(new CustomEvent('lp:glossary-changed'));
    });
    const tbody = document.getElementById('lp_gl');
    tbody.addEventListener('click', async (e) => {
        const b = e.target.closest('[data-a]');
        if (!b) return;
        const id = b.closest('tr').dataset.id;
        const g = list.find(x => String(x.id) === id);
        if (b.dataset.a === 'say') { const v = verbOf(g.word); speak(v ? VerbSay(v) : g.word, v ? 0.8 : 0.9); }
        if (b.dataset.a === 'del') { await store.glossaryRemove(g.id); list = list.filter(x => x !== g); Draw(); document.dispatchEvent(new CustomEvent('lp:glossary-changed')); }
        if (b.dataset.a === 'remind') { Object.assign(g, await store.glossaryUpdate(g.id, { remind: true, due_at: remindTomorrow() })); toast('Holnap emlékeztetlek.'); Draw(); }
        if (b.dataset.a === 'ai') {
            try {
                const r = await store.aiCall('word', { word: g.word, context: g.example });
                Object.assign(g, await store.glossaryUpdate(g.id, { meaning: r.meaning || g.meaning, phonetic: r.phonetic_hu || g.phonetic, example: g.example || r.example || '' }));
                Draw();
            } catch (ex) { toast(ex.message); }
        }
    });
    tbody.addEventListener('focusout', async (e) => {
        const td = e.target.closest('[contenteditable][data-f]');
        if (!td) return;
        const g = list.find(x => String(x.id) === td.closest('tr').dataset.id);
        const val = td.textContent.trim();
        if (g[td.dataset.f] === val) return;
        g[td.dataset.f] = val;
        await store.glossaryUpdate(g.id, { [td.dataset.f]: val });
        toast('Mentve.');
    });
}

// ---------- ismetles ----------
// rendhagyo ige: mindharom alak kiejtessel
function VerbForms(v) {
    return `<div class="lp-vforms">${[[v.v1, v.p1, '1. alak'], [v.v2, v.p2, 'múlt idő'], [v.v3, v.p3, '3. alak']].map(([f, ph, l]) =>
        `<div><div class="big lp-en">${esc(f)}</div><div class="lp-phon">${esc(ph)}</div><div class="small text-muted">${l}</div></div>`).join('<div class="lp-vdash">–</div>')}</div>`;
}
const VerbSay = v => `${v.v1}. ${v.v2.replace(' / ', ', or ')}. ${v.v3.replace(' / ', ', or ')}.`;

export async function viewReview(main) {
    setAiContext('Szóismétlés');
    const all = await store.glossaryList();
    let mode = localStorage.getItem('lp_review_mode') || 'write';
    let queue = all.filter(isDue);
    const free = !queue.length;
    if (free) queue = [...all].sort(() => Math.random() - 0.5).slice(0, 15);
    queue.sort(() => Math.random() - 0.5);
    let i = 0, good = 0;

    main.innerHTML = `<div class="lp-page">
        <div class="d-flex flex-wrap gap-2 justify-content-center mb-3">
            <div class="btn-group">
                <button class="btn btn-outline-secondary" data-m="write"><i class="fa-solid fa-keyboard me-1"></i>Írd le</button>
                <button class="btn btn-outline-secondary" data-m="speak"><i class="fa-solid fa-microphone me-1"></i>Mondd ki</button>
                <button class="btn btn-outline-secondary" data-m="sentence"><i class="fa-solid fa-pen-to-square me-1"></i>Mondatalkotás</button>
            </div></div>
        ${free && all.length ? '<p class="text-center small text-muted">Most nincs esedékes szó, ez szabad gyakorlás (nem módosítja az időzítést).</p>' : ''}
        <div id="lp_card"></div></div>`;
    const Modes = () => main.querySelectorAll('[data-m]').forEach(b => b.classList.toggle('active', b.dataset.m === mode));
    Modes();
    main.querySelectorAll('[data-m]').forEach(b => b.addEventListener('click', () => { mode = b.dataset.m; localStorage.setItem('lp_review_mode', mode); Modes(); Card(); }));

    async function Answer(g, correct, given) {
        if (!free) {
            const nx = nextReview(g.box || 0, correct);
            Object.assign(g, await store.glossaryUpdate(g.id, { ...nx, correct: (g.correct || 0) + (correct ? 1 : 0), wrong: (g.wrong || 0) + (correct ? 0 : 1), remind: correct ? false : g.remind }));
        }
        if (correct) good++;
        else if (given) {
            const v = verbOf(g.word);
            try { await store.mistakeAdd(v ? { category: 'rendhagyó igék', wrong: given, correct: `${v.v1} – ${v.v2} – ${v.v3}`, note: v.hu } : { category: 'helyesírás / szó', wrong: given, correct: g.word, note: g.meaning }); } catch (e) { /* */ }
        }
        document.dispatchEvent(new CustomEvent('lp:glossary-changed'));
    }

    function Result(ok, g, extra = '') {
        const v = verbOf(g.word);
        const right = v ? `${v.v1} – ${v.v2} – ${v.v3}` : Shown(g);
        return `<div class="mt-3 ${ok ? 'text-success' : 'text-danger'} fw-bold">${ok ? '<i class="fa-solid fa-check"></i> Helyes!' : `<i class="fa-solid fa-xmark"></i> Helyesen: ${esc(right)}`}</div>
            <div class="lp-phon">${esc(v ? `${v.p1} – ${v.p2} – ${v.p3}` : g.phonetic)}</div>${extra}
            <button class="btn btn-ink mt-3" id="lp_next">Következő <i class="fa-solid fa-arrow-right"></i></button>`;
    }

    function Card() {
        const box = document.getElementById('lp_card');
        if (!all.length) { box.innerHTML = '<div class="lp-card">Még üres a szószedeted. Olvass egy szöveget, és koppints az ismeretlen szavakra! <div class="mt-3"><a class="btn btn-lp" href="#/learn/reading">Olvasmányok</a></div></div>'; return; }
        if (i >= queue.length) {
            box.innerHTML = `<div class="lp-card"><div class="big">🎉</div><p class="mt-2"><b>${good} / ${queue.length}</b> helyes.</p>
                <a class="btn btn-lp" href="#/glossary">Szószedet</a> <button class="btn btn-outline-secondary" id="lp_more">Még egy kör</button></div>`;
            document.getElementById('lp_more').addEventListener('click', () => viewReview(main));
            return;
        }
        const g = queue[i];
        const head = `<div class="small text-muted mb-2">${i + 1} / ${queue.length}</div>`;
        const next = () => { i++; Card(); };
        const verb = verbOf(g.word);
        if (mode === 'write' && verb) {
            box.innerHTML = `<div class="lp-card">${head}<div class="big">${esc(g.meaning || verb.hu)}</div>
                <div class="small text-muted mb-3">Rendhagyó ige: írd le mind a három alakját!</div>
                <div class="row g-2">${['1. alak', 'Múlt idő (2.)', '3. alak'].map((l, k) => `<div class="col-4"><label class="small text-muted">${l}</label><input class="form-control" data-f="${k}" autocomplete="off" autocapitalize="off" spellcheck="false"></div>`).join('')}</div>
                <div class="mt-2"><button class="btn btn-lp" id="lp_ok">Ellenőrzés</button> <button class="btn btn-link btn-sm" id="lp_hint">Kiejtés súgó</button></div><div id="lp_res"></div></div>`;
            const ins = [...box.querySelectorAll('[data-f]')];
            ins[0].focus();
            document.getElementById('lp_hint').addEventListener('click', () => { speak(VerbSay(verb), 0.8); document.getElementById('lp_hint').textContent = `${verb.p1} – ${verb.p2} – ${verb.p3}`; });
            const check = async () => {
                const forms = [verb.v1, verb.v2, verb.v3];
                const oks = ins.map((x, k) => FormOk(forms[k], x.value));
                ins.forEach((x, k) => { x.classList.add(oks[k] ? 'is-valid' : 'is-invalid'); x.disabled = true; });
                const ok = oks.every(Boolean);
                document.getElementById('lp_ok').disabled = true;
                speak(VerbSay(verb), 0.8);
                await Answer(g, ok, ok ? null : ins.map(x => x.value.trim() || '?').join(' – '));
                document.getElementById('lp_res').innerHTML = Result(ok, g);
                document.getElementById('lp_next').addEventListener('click', next);
                document.getElementById('lp_next').focus();
            };
            document.getElementById('lp_ok').addEventListener('click', check);
            ins.forEach((x, k) => x.addEventListener('keydown', (e) => { if (e.key === 'Enter') { if (k < 2 && !ins[k + 1].value) ins[k + 1].focus(); else check(); } }));
        } else if (mode === 'write') {
            box.innerHTML = `<div class="lp-card">${head}<div class="big">${esc(g.meaning || '(nincs jelentés)')}</div>
                <div class="small text-muted mb-3">Írd le angolul!</div>
                <input class="form-control" id="lp_ans" autocomplete="off" autocapitalize="off" spellcheck="false">
                <div class="mt-2"><button class="btn btn-lp" id="lp_ok">Ellenőrzés</button> <button class="btn btn-link btn-sm" id="lp_hint">Kiejtés súgó</button></div><div id="lp_res"></div></div>`;
            const inp = document.getElementById('lp_ans');
            inp.focus();
            document.getElementById('lp_hint').addEventListener('click', () => { speak(g.word); document.getElementById('lp_hint').textContent = g.phonetic; });
            const check = async () => {
                const ok = Same(inp.value, g.word);
                inp.disabled = true;
                document.getElementById('lp_ok').disabled = true;
                speak(g.word);
                await Answer(g, ok, inp.value);
                document.getElementById('lp_res').innerHTML = Result(ok, g);
                document.getElementById('lp_next').addEventListener('click', next);
                document.getElementById('lp_next').focus();
            };
            document.getElementById('lp_ok').addEventListener('click', check);
            inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') check(); });
        } else if (mode === 'speak') {
            const say = verb ? VerbSay(verb) : g.word;
            box.innerHTML = `<div class="lp-card">${head}${verb ? VerbForms(verb) : `<div class="big lp-en">${esc(Shown(g))}</div><div class="lp-phon fs-5">${esc(g.phonetic)}</div>`}
                <div class="text-muted mb-3">${esc(g.meaning)}</div>
                <button class="btn btn-light mb-3" id="lp_say"><i class="fa-solid fa-volume-high"></i> Meghallgatom</button><br>
                <button class="btn btn-lp btn-lg rounded-circle" id="lp_mic" style="width:72px;height:72px" ${canListen() ? '' : 'disabled'}><i class="fa-solid fa-microphone"></i></button>
                <div class="small text-muted mt-2">${canListen() ? (verb ? 'Nyomd meg, és mondd ki egymás után mind a hármat (pl. „fall, fell, fallen”).' : 'Nyomd meg és mondd ki a szót.') : 'Ez a böngésző nem tud beszédet felismerni (Chrome vagy Android ajánlott).'}</div>
                <div id="lp_res"></div>${canListen() ? '' : '<button class="btn btn-ink mt-3" id="lp_skip">Következő</button>'}</div>`;
            speak(say, verb ? 0.8 : 0.9);
            document.getElementById('lp_say').addEventListener('click', () => speak(say, verb ? 0.8 : 0.9));
            const sk = document.getElementById('lp_skip');
            if (sk) sk.addEventListener('click', next);
            document.getElementById('lp_mic').addEventListener('click', async (e) => {
                const btn = e.currentTarget;
                btn.classList.add('mic-on');
                try {
                    const alts = await listen();
                    btn.classList.remove('mic-on');
                    if (!alts.length) { toast('Nem hallottam semmit, próbáld újra.'); return; }
                    const Heard = (a, f) => f.split('/').some(x => { const t = norm(x.replace(/[()]/g, '')); return norm(a).split(' ').includes(t) || norm(a) === t; });
                    const ok = verb ? alts.some(a => [verb.v1, verb.v2, verb.v3].every(f => Heard(a, f)))
                        : alts.some(a => norm(a).split(' ').includes(norm(g.word)) || Same(a, g.word));
                    await Answer(g, ok, null);
                    document.getElementById('lp_res').innerHTML = `<div class="small mt-2">Ezt hallottam: „${esc(alts[0])}”</div>` + Result(ok, g, ok ? '' : '<div class="small">Hallgasd meg még egyszer, és figyelj a kiejtésre.</div>');
                    document.getElementById('lp_next').addEventListener('click', next);
                } catch (ex) { btn.classList.remove('mic-on'); toast(ex.message, 4000); }
            });
        } else {
            box.innerHTML = `<div class="lp-card">${head}${verb ? VerbForms(verb) : `<div class="big lp-en">${esc(Shown(g))}</div>`}<div class="text-muted mb-3">${esc(g.meaning || (verb ? verb.hu : ''))}</div>
                <div class="small mb-2">${verb ? 'Írj egy mondatot a <b>múlt idejű</b> (2.) VAGY a <b>3. alakkal</b> (pl. <i>I have …</i>, <i>It was …</i>)!' : 'Írj vele egy saját angol mondatot! (Haladóbbaknak: fűzz össze kettőt egy kötőszóval.)'}</div>
                <textarea class="form-control" id="lp_ans" rows="2" spellcheck="false"></textarea>
                <button class="btn btn-lp mt-2" id="lp_ok">Ellenőrzés</button><div id="lp_res"></div></div>`;
            document.getElementById('lp_ok').addEventListener('click', async () => {
                const val = document.getElementById('lp_ans').value.trim();
                const res = document.getElementById('lp_res');
                if (!val) return;
                const uses = verb ? [verb.v1, verb.v2, verb.v3].some(f => f.split('/').some(x => norm(val).split(' ').includes(norm(x.replace(/[()]/g, '')))))
                    : norm(val).includes(norm(g.word).split(' ')[0].slice(0, Math.max(3, g.word.length - 2)));
                if (store.isDemo()) {
                    await Answer(g, uses, null);
                    res.innerHTML = Result(uses, g, `<div class="small">${uses ? 'Benne van a szó. (AI-javítás bemutató módban nincs.)' : 'A mondatban nem találom a szót.'}</div>`);
                } else {
                    res.innerHTML = '<i class="fa-solid fa-spinner fa-spin mt-3"></i>';
                    try {
                        const r = await store.aiCall('check_sentence', { word: verb ? `${verb.v1} – ${verb.v2} – ${verb.v3} (rendhagyó ige; a 2. vagy 3. alakot kellett használnia)` : g.word, meaning: g.meaning, sentence: val, level: (store.currentUser() || {}).level });
                        await Answer(g, !!r.correct && uses, null);
                        for (const mk of r.mistakes || []) { try { await store.mistakeAdd({ category: mk.category, wrong: mk.wrong, correct: mk.correct, note: mk.explanation_hu }); } catch (e) { /* */ } }
                        res.innerHTML = `<div class="mt-3 ${r.correct ? 'text-success' : 'text-danger'} fw-bold">${r.correct ? '<i class="fa-solid fa-check"></i> Jó mondat!' : '<i class="fa-solid fa-xmark"></i> Majdnem!'}</div>
                            ${r.corrected && !r.correct ? `<div class="lp-en">${esc(r.corrected)}</div>` : ''}
                            <div class="small mt-1">${esc(r.feedback_hu || '')}</div>
                            ${r.better ? `<div class="small mt-1">Szebben: <span class="lp-en">${esc(r.better)}</span></div>` : ''}
                            <button class="btn btn-ink mt-3" id="lp_next">Következő <i class="fa-solid fa-arrow-right"></i></button>`;
                    } catch (ex) { res.innerHTML = `<div class="text-danger small mt-2">${esc(ex.message)}</div><button class="btn btn-ink mt-3" id="lp_next">Következő</button>`; }
                }
                document.getElementById('lp_next').addEventListener('click', next);
            });
        }
    }
    Card();
}
