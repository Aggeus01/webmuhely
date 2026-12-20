// Konyvtar (#/books) es lapozos konyvolvaso (#/book/:id): oldalankenti kerdesek, mentett haladas.
// Barmelyik szora kattintva a globalis szokartya (wordpop.js) felugrik.
import * as store from '../store.js';
import { esc, speak, levelBadge, toast } from '../ui.js';
import { setAiContext } from '../ai.js';
import { BOOKS } from '../data/books/index.js';
import { GENRES } from '../data/books/parse.js';
import { BookGenBox, aiBookList, loadAiBook } from '../bookgen.js';

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
const KEY = id => 'lp_book_' + id;
const Load = id => { try { return JSON.parse(localStorage.getItem(KEY(id))) || { page: 0, ans: {} }; } catch (e) { return { page: 0, ans: {} }; } };
const Store = (id, st) => localStorage.setItem(KEY(id), JSON.stringify(st));
const Paras = t => esc(t).split(/\n\s*\n/).map(p => `<p>${p.replace(/\n/g, ' ')}</p>`).join('');

// ---------------- konyvtar ----------------
export function viewBooks(main) {
    setAiContext('Könyvtár: hosszú, saját angol könyvek szintenként, oldalanként kérdésekkel.');
    const user = store.currentUser();
    let lv = localStorage.getItem('lp_books_level') || (user && LEVELS.includes(user.level) ? user.level : 'all');
    let gn = localStorage.getItem('lp_books_genre') || 'all';
    let kd = localStorage.getItem('lp_books_kind') || 'book';
    let ai = [];
    main.innerHTML = `<div class="lp-page">
            <div class="lp-section-title"><i class="fa-solid fa-book-open-reader"></i>Könyvtár</div>
            <p class="text-muted">Hosszú, saját írású könyvek, lapozva, mint egy igazi könyv. Minden oldal után van egy-két kérdés, és a gép megjegyzi, hol tartasz. Bármelyik szóra koppintva látod a jelentését, és el is mentheted. Ha mindet kiolvastad, az AI-val bármikor írathatsz újat.</p>
            <div id="lp_bk_body"></div>
            <div class="lp-box mt-3" id="lp_bkgen_box"></div></div>`;
    const bodyEl = main.querySelector('#lp_bk_body');
    const Draw = () => {
        if (!document.body.contains(bodyEl)) return;
        const ALL = BOOKS.concat(ai.filter(x => !x.empty && (x.status !== 'rejected' || x.mine)));
        const list = ALL.filter(b => (kd === 'long') === !!b.long && (lv === 'all' || b.level === lv) && (gn === 'all' || b.genre === gn));
        const usedGenres = Object.keys(GENRES).filter(g => ALL.some(b => b.genre === g));
        bodyEl.innerHTML = `
            <div class="d-flex flex-wrap gap-1 mb-2"><button class="btn ${kd === 'book' ? 'btn-ink' : 'btn-outline-secondary'}" data-kd="book"><i class="fa-solid fa-book me-1"></i>Könyvek (10 000+ szó)</button><button class="btn ${kd === 'long' ? 'btn-ink' : 'btn-outline-secondary'}" data-kd="long"><i class="fa-solid fa-file-lines me-1"></i>Hosszú olvasmányok (2000+ szó)</button></div>
            <div class="d-flex flex-wrap gap-1 mb-2"><button class="btn btn-sm ${lv === 'all' ? 'btn-lp' : 'btn-outline-secondary'}" data-lv="all">Minden szint</button>
                ${LEVELS.map(l => `<button class="btn btn-sm ${l === lv ? 'btn-lp' : 'btn-outline-secondary'}" data-lv="${l}">${l} (${ALL.filter(b => b.level === l && (kd === 'long') === !!b.long).length})</button>`).join('')}</div>
            <div class="d-flex flex-wrap gap-1 mb-3"><button class="btn btn-sm ${gn === 'all' ? 'btn-ink' : 'btn-outline-secondary'}" data-gn="all">Minden műfaj</button>
                ${usedGenres.map(g => `<button class="btn btn-sm ${g === gn ? 'btn-ink' : 'btn-outline-secondary'}" data-gn="${g}"><i class="fa-solid ${GENRES[g][1]} me-1"></i>${GENRES[g][0]}</button>`).join('')}</div>
            ${list.length ? `<div class="lp-tiles">${list.map(b => {
                const st = Load(b.id);
                const pct = b.pages ? Math.round(100 * Math.min(st.page, b.pages.length) / b.pages.length) : 0;
                return `<a class="lp-tile ${st.done ? 'done' : ''}" href="#/book/${b.id}">
                    <div class="d-flex justify-content-between align-items-start"><div class="lp-tile-icon"><i class="fa-solid ${b.icon || GENRES[b.genre]?.[1] || 'fa-book'}"></i></div>${levelBadge(b.level)}</div>
                    <div class="lp-tile-title">${esc(b.title)}</div>
                    <p class="lp-tile-text">${esc(GENRES[b.genre]?.[0] || '')} · ${b.pages ? `${b.pages.length} oldal · ${b.chapters.length} fejezet` : `${b.chN} fejezet`} · kb. ${Math.round(b.words / 100) * 100} szó</p>
                    ${b.ai ? `<div class="small mb-1"><span class="badge text-bg-light border"><i class="fa-solid fa-wand-magic-sparkles text-danger me-1"></i>AI-val írt</span>${b.unfinished ? ' <span class="badge text-bg-warning">félkész</span>' : ''}${b.status === 'pending' ? ' <span class="badge text-bg-secondary">jóváhagyásra vár</span>' : ''}</div>` : ''}
                    <p class="small text-muted mb-1">${esc(b.blurb || '')}</p>
                    ${st.page > 0 ? (b.pages ? `<div class="progress" style="height:6px"><div class="progress-bar bg-danger" style="width:${pct}%"></div></div><div class="small text-muted mt-1">${st.done ? 'Kiolvasva' : `${pct}% – folytasd`}</div>` : `<div class="small text-muted mt-1">${st.done ? 'Kiolvasva' : 'Elkezdted – folytasd'}</div>`) : ''}</a>`;
            }).join('')}</div>` : '<div class="lp-box">Ezzel a szűréssel még nincs könyv. Lent az AI-val írathatsz egyet.</div>'}`;
        bodyEl.querySelectorAll('[data-lv]').forEach(b => b.addEventListener('click', () => { lv = b.dataset.lv; localStorage.setItem('lp_books_level', lv); Draw(); }));
        bodyEl.querySelectorAll('[data-kd]').forEach(b => b.addEventListener('click', () => { kd = b.dataset.kd; localStorage.setItem('lp_books_kind', kd); Draw(); }));
        bodyEl.querySelectorAll('[data-gn]').forEach(b => b.addEventListener('click', () => { gn = b.dataset.gn; localStorage.setItem('lp_books_genre', gn); Draw(); }));
    };
    Draw();
    // AI-val irt konyvek a kozos bankbol: a kesz (jovahagyott vagy sajat) konyvek csempekent, a sajat felbemaradtak folytathatok
    const Gen = () => BookGenBox(main.querySelector('#lp_bkgen_box'), { unfinished: ai.filter(x => x.mine && x.unfinished), onDone: () => Fetch(false) });
    const Fetch = async (withBox) => {
        const rows = (await aiBookList()).filter(r => r.meta);
        ai = rows.filter(r => r.meta.done >= r.meta.total || r.created_by === user?.id).map(r => ({
            id: 'ai-' + r.id, level: r.level, genre: r.meta.genre, title: r.title, blurb: r.meta.blurb, words: r.meta.words || 0, chN: r.meta.done,
            ai: true, status: r.status, mine: r.created_by === user?.id, unfinished: r.meta.done < r.meta.total, empty: !r.meta.done, meta: r.meta,
        }));
        Draw();
        if (withBox) Gen();
    };
    Gen();
    Fetch(true);
}

// ---------------- olvaso ----------------
let keyHandler = null;
export async function viewBook(main, id) {
    let b = BOOKS.find(x => x.id === id);
    if (!b && /^ai-/.test(id)) {
        main.innerHTML = '<div class="lp-page"><div class="lp-box"><i class="fa-solid fa-spinner fa-spin me-1"></i>Könyv betöltése…</div></div>';
        try { b = await loadAiBook(id); } catch (e) { b = null; }
        if (b && !b.pages.length) b = null;
    }
    if (!document.body.contains(main)) return;
    if (!b) { main.innerHTML = '<div class="lp-page"><div class="lp-box">Nincs ilyen könyv. <a href="#/books">Vissza a könyvtárba</a></div></div>'; return; }
    const st = Load(id);
    st.page = Math.min(st.page || 0, b.pages.length);
    if (keyHandler) document.removeEventListener('keydown', keyHandler);

    const Go = (n) => { st.page = Math.max(0, Math.min(b.pages.length, n)); Store(id, st); Draw(); window.scrollTo({ top: 0, behavior: 'smooth' }); };

    const Draw = () => {
        if (!document.body.contains(main)) return;
        speechSynthesis?.cancel?.();
        if (st.page >= b.pages.length) return End();
        const i = st.page, p = b.pages[i];
        setAiContext(`Könyv: ${b.title} (${b.level}), ${i + 1}. oldal. Az oldal szövege:\n${p.text}`);
        main.innerHTML = `<div class="lp-page"><div class="lp-box" style="max-width:760px;margin:0 auto">
            <div class="d-flex flex-wrap align-items-center gap-2 mb-2">
                <a href="#/books" class="small me-auto"><i class="fa-solid fa-arrow-left me-1"></i>Könyvtár</a>
                <span class="small text-muted">${esc(b.title)} ${levelBadge(b.level)}</span></div>
            <div class="progress mb-3" style="height:4px"><div class="progress-bar bg-danger" style="width:${Math.round(100 * (i + 1) / b.pages.length)}%"></div></div>
            ${p.segments.map((g, n) => {
                const no = b.chapters.indexOf(g.chapter) + 1;
                return (g.chapterStart ? `<div class="text-muted small text-uppercase mb-1 ${n ? 'mt-4' : ''}">${no}. fejezet</div><h2 style="font-size:24px;font-weight:700" class="mb-3">${esc(g.chapter)}</h2>`
                    : n === 0 ? `<div class="small text-muted mb-2">${no}. fejezet · ${esc(g.chapter)}</div>` : '') + `<div class="lp-reading lp-selectable">${Paras(g.text)}</div>`;
            }).join('')}
            <div class="d-flex gap-2 mb-3"><button class="btn btn-sm btn-outline-secondary" id="lp_bk_say" data-noword><i class="fa-solid fa-volume-high me-1"></i>Felolvasás</button>
                <button class="btn btn-sm btn-outline-secondary" id="lp_bk_slow" data-noword><i class="fa-solid fa-gauge-simple me-1"></i>Lassan</button></div>
            ${p.q.length ? `<div class="mb-3"><div class="fw-bold small mb-1"><i class="fa-solid fa-circle-question text-danger me-1"></i>Kérdések az oldalhoz</div>${p.q.map((q, j) => {
                const k = `${i}.${j}`, v = st.ans[k];
                const done = v != null;
                return `<div class="lp-ex ${done ? (v === q.a ? 'ok' : 'bad') : ''}"><div class="mb-1">${esc(q.q)}</div>
                    ${q.o.map((o, n) => `<label class="lp-opt ${done && n === q.a ? 'right' : ''}"><input type="radio" name="q${k}" data-k="${k}" value="${n}" ${v === n ? 'checked' : ''} ${done ? 'disabled' : ''}> ${esc(o)}</label>`).join('')}
                    ${done ? `<div class="hint">${v === q.a ? 'Helyes!' : 'Nem egészen. A helyes válasz zölddel jelölve.'}</div>` : ''}</div>`;
            }).join('')}</div>` : ''}
            <div class="d-flex justify-content-between align-items-center">
                <button class="btn btn-outline-secondary" id="lp_bk_prev" ${i === 0 ? 'disabled' : ''}><i class="fa-solid fa-chevron-left me-1"></i>Előző</button>
                <span class="small text-muted">${i + 1} / ${b.pages.length}. oldal</span>
                <button class="btn btn-lp" id="lp_bk_next">${i === b.pages.length - 1 ? 'Befejezés' : 'Következő'}<i class="fa-solid fa-chevron-right ms-1"></i></button></div>
        </div></div>`;
        main.querySelector('#lp_bk_prev').addEventListener('click', () => Go(i - 1));
        main.querySelector('#lp_bk_next').addEventListener('click', () => {
            if (p.q.some((_, j) => st.ans[`${i}.${j}`] == null)) toast('Tipp: válaszolj a kérdésre is, mielőtt lapozol. Később is visszajöhetsz.');
            Go(i + 1);
        });
        main.querySelector('#lp_bk_say').addEventListener('click', () => speak(p.text.replace(/\n+/g, ' ')));
        main.querySelector('#lp_bk_slow').addEventListener('click', () => speak(p.text.replace(/\n+/g, ' '), 0.7));
        main.querySelectorAll('input[data-k]').forEach(r => r.addEventListener('change', () => { st.ans[r.dataset.k] = +r.value; Store(id, st); Draw(); }));
    };

    const End = async () => {
        const all = b.pages.flatMap((p, i) => p.q.map((q, j) => st.ans[`${i}.${j}`] === q.a));
        const ok = all.filter(Boolean).length;
        const score = all.length ? Math.round(100 * ok / all.length) : 100;
        if (!st.done) { st.done = true; Store(id, st); }
        if (store.currentUser()) { try { await store.progressSet(b.id, score); } catch (e) { /* */ } }
        if (!document.body.contains(main)) return;
        main.innerHTML = `<div class="lp-page"><div class="lp-box text-center" style="max-width:640px;margin:0 auto">
            <div style="font-size:48px">📖</div><h2 style="font-weight:700">Kiolvastad: ${esc(b.title)}</h2>
            <p class="lead">Kérdések: <b>${ok} / ${all.length}</b> helyes (${score}%).</p>
            <p class="text-muted">${score >= 80 ? 'Szép munka! Jöhet a következő könyv, akár egy szinttel feljebb.' : 'Jó gyakorlás volt. Érdemes a nehezebb oldalakat még egyszer elolvasni.'}</p>
            <div class="d-flex flex-wrap justify-content-center gap-2">
                <button class="btn btn-outline-secondary" id="lp_bk_again"><i class="fa-solid fa-rotate-left me-1"></i>Újraolvasom</button>
                <a class="btn btn-lp" href="#/books"><i class="fa-solid fa-book me-1"></i>Vissza a könyvtárba</a></div></div></div>`;
        main.querySelector('#lp_bk_again').addEventListener('click', () => { st.page = 0; st.ans = {}; st.done = false; Store(id, st); Draw(); });
    };

    keyHandler = (e) => {
        if (!location.hash.startsWith('#/book/') || e.target.closest?.('input, textarea, select')) return;
        if (e.key === 'ArrowRight') Go(st.page + 1);
        if (e.key === 'ArrowLeft') Go(st.page - 1);
    };
    document.addEventListener('keydown', keyHandler);
    Draw();
}
