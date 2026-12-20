// AI-val irt konyvek a Konyvtarban: az AI eloszor megtervezi a konyvet (cim, szereplok, fejezetek),
// aztan fejezetenkent megirja, oldalankenti kerdesekkel. Minden fejezet utan mentunk a kozos bankba
// (content_items, kind 'book'), igy a munka barmikor folytathato, akar masik geprol is.
// A szoveg ugyanabban a forrasformatumban tarolodik, mint a kezzel irt konyvek (lasd data/books/parse.js).
import * as store from './store.js';
import { esc, toast } from './ui.js';
import { GENRES, parseBook } from './data/books/parse.js';

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
// minden konyv legalabb 10 000 szo (a felhasznalo szabalya), A1-en is
// konyvhossz szintenkent (a felhasznalo kerese): A1 10 000, A2 15 000, B1 25 000, B2 40 000, C1 60 000 szo.
// [fejezetek szama, szo/fejezet] – a fejezetenkenti szoszamot a szerver is ugyanigy szamolja (edge: BOOK_SIZE)
export const BOOK_SIZE = { A1: [12, 850], A2: [14, 1100], B1: [18, 1400], B2: [22, 1800], C1: [26, 2300] };
export const sizeText = (lv) => { const [n, w] = BOOK_SIZE[lv] || BOOK_SIZE.A1; return `${n} fejezet, kb. ${(Math.round(n * w / 1000) * 1000).toLocaleString('hu-HU')} szó`; };
const IDEAS = ['egy titokzatos sziget', 'elveszett kincs a nagyapa padlásán', 'robot, aki érezni tanul', 'nyomozás egy kisvárosi hotelben', 'barátság egy beszélő macskával', 'túlélés egy havas hegyen', 'időutazás egy régi órával', 'szellem az iskolában', 'első szerelem egy nyári táborban', 'űrhajó, ami eltéved'];

const Clean = (t) => String(t || '').replace(/\r/g, '').split('\n').map(l => {
    const x = l.replace(/\s+$/, '');
    if (x.trim() === '---') return '—';
    return x.replace(/^(#|\?)\s/, '$1');
}).join('\n').trim();
const Opt = (o) => String(o || '').replace(/[|\n]/g, '/').replace(/^\*/, '').trim();

// egy fejezet (AI-valasz) atalakitasa a konyvek forrasformatumara
export function chapterToSrc(title, pages) {
    let out = `\n# ${String(title || 'Chapter').replace(/\n/g, ' ').trim()}\n`;
    for (const p of pages || []) {
        const text = Clean(p.text);
        if (!text) continue;
        out += text + '\n';
        const opts = (p.options || []).map(Opt).filter(Boolean);
        if (p.q && opts.length > 1) {
            const a = Math.max(0, Math.min(opts.length - 1, p.answer_index | 0));
            out += `? ${Opt(p.q)} | ${opts.map((o, i) => (i === a ? '*' : '') + o).join(' | ')}\n`;
        }
        out += '---\n';
    }
    return out;
}

const Words = (src) => (String(src).replace(/^[#?].*$/gm, '').match(/[A-Za-z'’-]+/g) || []).length;
const PrevTail = (src) => { const t = String(src).replace(/^\?.*$/gm, '').replace(/^---$/gm, '').trim(); return t.slice(-1400); };

// a bankbeli tetelbol olvashato konyv
export function bookFromItem(it) {
    const d = it.data || {};
    return parseBook({ id: 'ai-' + it.id, level: it.level, genre: d.genre || 'adventure', icon: GENRES[d.genre]?.[1], title: it.title, blurb: d.blurb || '', vocab: d.vocab || '', src: d.src || '', ai: true, teacher: !!d.teacher, art: { ...(d.meta?.art || {}), ...(d.art || {}) }, status: it.status, unfinished: (d.meta?.done || 0) < (d.meta?.total || 0) });
}

export async function loadAiBook(bookId) {
    const it = await store.contentGet(String(bookId).replace(/^ai-/, ''));
    return it ? bookFromItem(it) : null;
}

// konyvtari csempek adatai (szoveg nelkul)
export async function aiBookList() {
    try { return await store.contentList('book'); } catch (e) { return []; }
}

// egy fejezet megirasa es mentese; visszaadja a frissitett tetelt
async function WriteNext(it) {
    const d = it.data;
    const i = d.meta.done;
    const r = await store.aiCall('gen_book_chapter', { level: it.level, genre: GENRES[d.genre]?.[0] || d.genre, title: it.title, characters: d.characters, plan: d.plan, index: i, prev: PrevTail(d.src) });
    if (!r || !Array.isArray(r.pages) || !r.pages.length) throw new Error('Az AI nem küldött szöveget, próbáld újra.');
    const src = d.src + chapterToSrc(d.plan[i].title, r.pages);
    const pages = (src.match(/^---$/gm) || []).length;
    const data = { ...d, src, meta: { ...d.meta, done: i + 1, words: Words(src), pages } };
    return await store.contentUpdate(it.id, { data });
}

// teljes folyamat: terv + fejezetek. onStep(szoveg, kesz, osszes)
export async function createBook({ level, genre, topic }, onStep) {
    const n = (BOOK_SIZE[level] || BOOK_SIZE.A1)[0];
    onStep('Az AI megtervezi a könyvet: cím, szereplők, fejezetek…', 0, n + 1);
    const plan = await store.aiCall('gen_book_plan', { level, genre: GENRES[genre]?.[0] || genre, topic, chapters: n });
    if (!plan || !Array.isArray(plan.chapters) || !plan.chapters.length) throw new Error('Az AI nem küldött tervet, próbáld újra.');
    const chapters = plan.chapters.slice(0, 30);
    const vocab = (plan.vocab || []).map(v => [v.en, v.hu, v.ph].map(x => String(x || '').replace(/[|\n]/g, ' ').trim()).join('|')).join('\n');
    const it = await store.contentAdd({
        kind: 'book', level, topic: topic || GENRES[genre]?.[0] || '', title: String(plan.title || 'Untitled').slice(0, 120),
        data: { genre, blurb: plan.blurb || '', characters: plan.characters || '', vocab, plan: chapters, src: '', meta: { genre, blurb: plan.blurb || '', total: chapters.length, done: 0, words: 0, pages: 0 } },
    });
    return await continueBook(it.id, onStep, it);
}

let lastId = null; // a legutobb elkezdett konyv (hiba eseten innen folytathato)
export async function continueBook(id, onStep, item) {
    id = String(id).replace(/^ai-/, '');
    lastId = id;
    let it = item || await store.contentGet(id);
    if (!it) throw new Error('A könyv nem található.');
    const total = it.data.meta.total;
    while (it.data.meta.done < total) {
        const i = it.data.meta.done;
        onStep(`${i + 1}. fejezet írása: „${it.data.plan[i].title}”…`, i + 1, total + 1);
        let tries = 0;
        for (;;) {
            try { it = await WriteNext(it); break; }
            catch (e) { if (++tries >= 2) throw e; }
        }
    }
    onStep('Kész a könyv!', total + 1, total + 1);
    return it;
}

// "Uj konyv AI-val" doboz a Konyvtar oldalon
export function BookGenBox(box, { onDone, unfinished = [] } = {}) {
    const user = store.currentUser();
    if (!box) return;
    if (!user || store.isDemo()) {
        box.innerHTML = `<b><i class="fa-solid fa-wand-magic-sparkles text-danger me-1"></i>Új könyv AI-val</b><div class="small text-muted mt-1">${!user ? 'Ehhez be kell lépned.' : 'Bemutató módban nincs AI.'}</div>`;
        return;
    }
    const isAdmin = user.role === 'admin';
    box.innerHTML = `<b><i class="fa-solid fa-wand-magic-sparkles text-danger me-1"></i>Új könyv AI-val</b>
        <p class="small text-muted mb-2 mt-1">Válassz szintet és műfajt, és az AI fejezetenként megír neked egy teljesen új könyvet, minden oldal után kérdéssel. A hossz szintenként nő (A1 kb. 10 000, A2 15 000, B1 25 000, B2 40 000, C1 60 000 szó), egy könyv 4–15 perc; maradj ezen az oldalon, amíg elkészül. ${isAdmin ? 'Adminként a könyved rögtön mindenkinek elérhető.' : 'Te rögtön olvashatod; a többiek az admin jóváhagyása után látják.'}</p>
        <form class="row g-2 align-items-end" id="lp_bkgen">
            <div class="col-6 col-md-2"><label class="small text-muted">Szint</label><select class="form-select" name="level">${LEVELS.map(l => `<option ${l === user.level ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
            <div class="col-6 col-md-3"><label class="small text-muted">Műfaj</label><select class="form-select" name="genre">${Object.entries(GENRES).map(([k, g]) => `<option value="${k}">${esc(g[0])}</option>`).join('')}</select></div>
            <div class="col-md-3"><label class="small text-muted">Hossz (a szinttől függ)</label><div class="form-control bg-light" id="lp_bk_size">${esc(sizeText(LEVELS.includes(user.level) ? user.level : 'A1'))}</div></div>
            <div class="col-md-4"><label class="small text-muted">Ötlet (nem kötelező)</label><input class="form-control" name="topic" maxlength="160" list="lp_bkideas" placeholder="pl. ${esc(IDEAS[0])}"><datalist id="lp_bkideas">${IDEAS.map(i => `<option value="${esc(i)}">`).join('')}</datalist></div>
            <div class="col-12"><button class="btn btn-lp"><i class="fa-solid fa-feather-pointed me-1"></i>Írd meg a könyvet</button></div>
        </form>
        <div id="lp_bkgen_st" class="mt-2"></div>
        ${unfinished.length ? `<div class="small mt-2 lp-bk-resume"><b>Félbemaradt könyveid:</b> ${unfinished.map(u => `<button class="btn btn-sm btn-outline-secondary ms-1 mb-1" data-resume="${esc(u.id)}"><i class="fa-solid fa-play me-1"></i>${esc(u.title)} (${u.meta?.done || 0}/${u.meta?.total || 0})</button>`).join('')}</div>` : ''}`;
    const st = box.querySelector('#lp_bkgen_st');
    const form = box.querySelector('#lp_bkgen');
    form.level.addEventListener('change', () => { box.querySelector('#lp_bk_size').textContent = sizeText(form.level.value); });
    let busy = false;
    const Step = (txt, k, n) => {
        st.innerHTML = `<div class="small mb-1">${k < n ? '<i class="fa-solid fa-spinner fa-spin me-1"></i>' : '<i class="fa-solid fa-check text-success me-1"></i>'}${esc(txt)}</div>
            <div class="progress" style="height:8px"><div class="progress-bar bg-danger" style="width:${Math.round(100 * k / n)}%"></div></div>`;
    };
    const Run = async (fn) => {
        if (busy) return;
        busy = true;
        lastId = null;
        box.querySelectorAll('button').forEach(b => { b.disabled = true; });
        const leave = (e) => { e.preventDefault(); e.returnValue = ''; };
        window.addEventListener('beforeunload', leave);
        try {
            const it = await fn();
            toast('Kész a könyv: ' + it.title);
            st.innerHTML = `<div class="small text-success mb-1"><i class="fa-solid fa-check me-1"></i>Kész: <b>${esc(it.title)}</b> (${it.data.meta.pages} oldal, kb. ${Math.round(it.data.meta.words / 100) * 100} szó)</div><a class="btn btn-sm btn-lp" href="#/book/ai-${esc(it.id)}"><i class="fa-solid fa-book-open me-1"></i>Olvasom</a>`;
            box.querySelectorAll('[data-resume]').forEach(b => { if (b.dataset.resume.replace(/^ai-/, '') === String(it.id)) b.remove(); });
            if (!box.querySelector('[data-resume]')) box.querySelector('.lp-bk-resume')?.remove();
            onDone?.(it);
        } catch (ex) {
            st.insertAdjacentHTML('beforeend', `<div class="small text-danger mt-1">${esc(ex.message)}${lastId ? ' A már megírt fejezetek megmaradtak.' : ''}</div>${lastId ? `<button class="btn btn-sm btn-lp mt-1" data-again="${esc(lastId)}"><i class="fa-solid fa-rotate-right me-1"></i>Folytatás innen</button>` : ''}`);
            st.querySelector('[data-again]')?.addEventListener('click', (e) => Run(() => continueBook(e.currentTarget.dataset.again, Step)));
        } finally {
            window.removeEventListener('beforeunload', leave);
            busy = false;
            box.querySelectorAll('button').forEach(b => { b.disabled = false; });
        }
    };
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const f = e.target;
        Run(() => createBook({ level: f.level.value, genre: f.genre.value, topic: f.topic.value.trim() }, Step));
    });
    box.querySelectorAll('[data-resume]').forEach(b => b.addEventListener('click', () => Run(() => continueBook(b.dataset.resume, Step))));
}
