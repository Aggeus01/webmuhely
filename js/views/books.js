// Konyvtar (#/books) konyvesbolt-szeru kirakattal, es lapozos konyvolvaso (#/book/:id):
// borito, cimoldal tartalomjegyzekkel, kepes fejezetkezdok, oldalankenti kerdesek, hatso borito.
// Barmelyik szora kattintva a globalis szokartya (wordpop.js) felugrik.
import * as store from '../store.js';
import { esc, speak, levelBadge, toast } from '../ui.js';
import { setAiContext } from '../ai.js';
import { loadBooks, booksError } from '../data/books/load.js';
import { GENRES } from '../data/books/parse.js';
import { ART } from '../data/books/art.js';
import { scene, cover, GENRE_SCENE, imageSvg } from '../bookart.js';
import { BookGenBox, aiBookList, loadAiBook } from '../bookgen.js';
import { readJson } from '../util.js';

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
const KEY = id => 'lp_book_' + id;
const Load = id => readJson(KEY(id)) || { page: -2, ans: {} };
const Store = (id, st) => localStorage.setItem(KEY(id), JSON.stringify(st));
const Paras = (t, drop) => esc(t).split(/\n\s*\n/).map((p, i) => `<p${drop && i === 0 ? ' class="lp-drop"' : ''}>${p.replace(/\n/g, ' ')}</p>`).join('');
const coverCache = new Map();
const ArtOf = b => ART[b.id] || b.art || {};
const Cover = b => { const a0 = b.art || {}, k = [b.id, b.title, b.genre, a0.cover, a0.colors, a0.imgTitle, a0.img?.length].join('|'); if (!coverCache.has(k)) coverCache.set(k, cover(b, ArtOf(b))); return coverCache.get(k); };
const ChapterScene = (b, ch) => { const a = ArtOf(b), img = a.chImg?.[ch]; return img ? imageSvg(img, 800, 450, ch) : scene((a.ch || {})[ch] || GENRE_SCENE[b.genre] || 'day hills', { seed: b.id + ch, label: ch }); };
const Genre = g => GENRES[g]?.[0] || '';
// folytatasos sorozat: b.series = { name, n } -> kotetszam-jelveny, a sorozat kotetei sorrendben
const SeriesBadge = b => b.series ? `<span class="badge text-bg-dark"><i class="fa-solid fa-layer-group me-1"></i>${b.series.n}. kötet</span>` : '';
const SeriesOf = (all, b) => b?.series ? all.filter(x => x.series?.name === b.series.name).sort((x, y) => x.series.n - y.series.n) : [];
const Pct = (b, st) => b.pages ? Math.round(100 * Math.min(Math.max(st.page, 0), b.pages.length) / b.pages.length) : 0;
const ReadLabel = st => st.done ? 'Újraolvasom' : st.page > 0 ? 'Folytatom' : 'Olvasom';
const Words = w => (Math.round((w || 0) / 100) * 100).toLocaleString('hu-HU');

// egy konyv a polcon / kirakatban
const Card = (b) => {
    const st = Load(b.id), pct = Pct(b, st);
    return `<a class="lp-shop-card" href="#/book/${b.id}">
        <div class="lp-cover-sm">${Cover(b)}</div>
        <div class="lp-shop-title">${esc(b.title)}</div>
        <div class="lp-shop-author">${b.series ? `<i class="fa-solid fa-layer-group me-1"></i>${esc(b.series.name)}` : b.ai ? 'AI-val írt · Londinium' : 'Londinium Originals'}</div>
        <div class="d-flex flex-wrap justify-content-center gap-1 mb-1">${levelBadge(b.level)}<span class="badge text-bg-light border">${esc(Genre(b.genre))}</span>${SeriesBadge(b)}${b.unfinished ? '<span class="badge text-bg-warning">félkész</span>' : ''}${b.status === 'pending' ? '<span class="badge text-bg-secondary">jóváhagyásra vár</span>' : ''}</div>
        <div class="small text-muted mb-2">kb. ${Words(b.words)} szó${b.pages ? ` · ${b.pages.length} oldal` : ''}</div>
        ${st.page > 0 && b.pages ? `<div class="progress mb-1" style="height:5px"><div class="progress-bar bg-danger" style="width:${pct}%"></div></div>` : ''}
        <span class="btn btn-sm ${st.done ? 'btn-outline-secondary' : 'btn-lp'}">${ReadLabel(st)}${st.page > 0 && !st.done && b.pages ? ` · ${pct}%` : ''}</span></a>`;
};

// ---------------- konyvtar (konyvesbolt) ----------------
const LOADING = '<div class="lp-page"><div class="lp-box"><i class="fa-solid fa-spinner fa-spin me-1"></i>Könyvtár betöltése…</div></div>';
// a konyvtar fajljait csak itt toltjuk be; hiba eseten csak ez a resz ir ki hibat, nem lesz feher az oldal
async function Books(main) {
    const h = location.hash;
    main.innerHTML = LOADING;
    try { const m = await loadBooks(); return location.hash === h ? m.BOOKS : null; }
    catch (e) { console.error(e); if (location.hash === h) booksError(main, e); return null; }
}

export async function viewBooks(main) {
    const BOOKS = await Books(main);
    if (!BOOKS) return;
    setAiContext('Könyvtár: hosszú, saját angol könyvek szintenként, oldalanként kérdésekkel.', '', 'Könyvtár');
    const user = store.currentUser();
    let lv = localStorage.getItem('lp_books_level') || (user && LEVELS.includes(user.level) ? user.level : 'all');
    let gn = localStorage.getItem('lp_books_genre') || 'all';
    let kd = localStorage.getItem('lp_books_kind') || 'book';
    let ai = [];
    main.innerHTML = `<div class="lp-page lp-shop">
            <div class="lp-section-title"><i class="fa-solid fa-book-open-reader"></i>Könyvtár</div>
            <div id="lp_bk_body"></div>
            <div class="lp-box mt-4" id="lp_bkgen_box"></div></div>`;
    const bodyEl = main.querySelector('#lp_bk_body');
    const Draw = () => {
        if (!document.body.contains(bodyEl)) return;
        const ALL = BOOKS.concat(ai.filter(x => !x.empty && (x.status !== 'rejected' || x.mine)));
        const books = ALL.filter(b => !b.long);
        // kiemelt: amit eppen olvasol, kulonben a te szinted legujabb konyve
        const reading = books.filter(b => { const s = Load(b.id); return s.page > 0 && !s.done; });
        const mine = books.filter(b => !user?.level || b.level === user.level);
        const feat = reading[0] || mine[mine.length - 1] || books[books.length - 1];
        const newest = books.slice().reverse().slice(0, 12);
        const day = Math.floor(Date.now() / 864e5);
        const tips = books.filter(b => b !== feat).map((b, i) => [((i + 1) * 7919 + day * 104729) % 1009, b]).sort((x, y) => x[0] - y[0]).map(x => x[1]).slice(0, 4);
        const list = ALL.filter(b => (kd === 'long') === !!b.long && (lv === 'all' || b.level === lv) && (gn === 'all' || b.genre === gn));
        const usedGenres = Object.keys(GENRES).filter(g => ALL.some(b => b.genre === g));
        const series = [...new Set(books.filter(b => b.series).map(b => b.series.name))].map(nm => SeriesOf(books, books.find(b => b.series?.name === nm)));
        const fst = feat ? Load(feat.id) : null;
        bodyEl.innerHTML = `
            ${feat ? `<div class="lp-shop-hero">
                <a class="lp-cover-3d" href="#/book/${feat.id}">${Cover(feat)}</a>
                <div class="lp-shop-hero-text">
                    <div class="text-uppercase small text-muted mb-1" style="letter-spacing:2px">${reading.length ? 'Most ezt olvasod' : 'Ajánlat neked'}</div>
                    <h2>${esc(feat.title)}</h2>
                    <div class="d-flex flex-wrap gap-1 mb-2">${levelBadge(feat.level)}<span class="badge text-bg-light border">${esc(Genre(feat.genre))}</span><span class="badge text-bg-light border">kb. ${Words(feat.words)} szó</span></div>
                    <p class="lead mb-3">${esc(feat.blurb || '')}</p>
                    <a class="btn btn-lp btn-lg" href="#/book/${feat.id}"><i class="fa-solid fa-book-open me-2"></i>${ReadLabel(fst)}</a>
                    <p class="small text-muted mt-3 mb-0">Saját írású, igazi könyvek, képekkel és oldalanként kérdésekkel. Bármelyik szóra koppintva látod a jelentését.</p>
                </div></div>` : ''}
            <div class="lp-shop-head"><h3>Legújabb könyveink</h3><div class="d-flex gap-1 align-items-center"><a href="#/books" class="small me-2" id="lp_full_link">Teljes lista</a>
                <button class="btn btn-sm btn-outline-secondary" data-car="-1" aria-label="Előző"><i class="fa-solid fa-chevron-left"></i></button><button class="btn btn-sm btn-outline-secondary" data-car="1" aria-label="Következő"><i class="fa-solid fa-chevron-right"></i></button></div></div>
            <div class="lp-shop-row" id="lp_car">${newest.map(Card).join('')}</div>
            ${tips.length ? `<div class="lp-shop-head"><h3>Mai tippek</h3></div><div class="lp-shop-grid">${tips.map(Card).join('')}</div>` : ''}
            ${series.length ? `<div class="lp-shop-head"><h3><i class="fa-solid fa-layer-group me-2"></i>Folytatásos sorozatok</h3></div>
                ${series.map(vs => `<div class="small text-muted mb-1"><b>${esc(vs[0].series.name)}</b> · ${vs[0].level} · ${vs.length} kötet${vs.length < (vs[0].series.of || 0) ? ` (${vs[0].series.of} lesz)` : ''}</div><div class="lp-shop-row mb-3">${vs.map(Card).join('')}</div>`).join('')}` : ''}
            <div class="lp-shop-head" id="lp_full"><h3>Teljes lista</h3></div>
            <div class="d-flex flex-wrap gap-1 mb-2"><button class="btn ${kd === 'book' ? 'btn-ink' : 'btn-outline-secondary'}" data-kd="book"><i class="fa-solid fa-book me-1"></i>Könyvek (10 000+ szó)</button><button class="btn ${kd === 'long' ? 'btn-ink' : 'btn-outline-secondary'}" data-kd="long"><i class="fa-solid fa-file-lines me-1"></i>Hosszú olvasmányok (2000+ szó)</button></div>
            <div class="d-flex flex-wrap gap-1 mb-2"><button class="btn btn-sm ${lv === 'all' ? 'btn-lp' : 'btn-outline-secondary'}" data-lv="all">Minden szint</button>
                ${LEVELS.map(l => `<button class="btn btn-sm ${l === lv ? 'btn-lp' : 'btn-outline-secondary'}" data-lv="${l}">${l} (${ALL.filter(b => b.level === l && (kd === 'long') === !!b.long).length})</button>`).join('')}</div>
            <div class="d-flex flex-wrap gap-1 mb-3"><button class="btn btn-sm ${gn === 'all' ? 'btn-ink' : 'btn-outline-secondary'}" data-gn="all">Minden műfaj</button>
                ${usedGenres.map(g => `<button class="btn btn-sm ${g === gn ? 'btn-ink' : 'btn-outline-secondary'}" data-gn="${g}"><i class="fa-solid ${GENRES[g][1]} me-1"></i>${GENRES[g][0]}</button>`).join('')}</div>
            ${list.length ? `<div class="lp-shop-grid">${list.map(Card).join('')}</div>` : '<div class="lp-box">Ezzel a szűréssel még nincs könyv. Lent az AI-val írathatsz egyet.</div>'}`;
        bodyEl.querySelectorAll('[data-lv]').forEach(b => b.addEventListener('click', () => { lv = b.dataset.lv; localStorage.setItem('lp_books_level', lv); Draw(); }));
        bodyEl.querySelectorAll('[data-kd]').forEach(b => b.addEventListener('click', () => { kd = b.dataset.kd; localStorage.setItem('lp_books_kind', kd); Draw(); }));
        bodyEl.querySelectorAll('[data-gn]').forEach(b => b.addEventListener('click', () => { gn = b.dataset.gn; localStorage.setItem('lp_books_genre', gn); Draw(); }));
        const car = bodyEl.querySelector('#lp_car');
        bodyEl.querySelectorAll('[data-car]').forEach(b => b.addEventListener('click', () => car.scrollBy({ left: +b.dataset.car * car.clientWidth * 0.8, behavior: 'smooth' })));
        bodyEl.querySelector('#lp_full_link').addEventListener('click', e => { e.preventDefault(); bodyEl.querySelector('#lp_full').scrollIntoView({ behavior: 'smooth' }); });
    };
    Draw();
    // AI-val irt konyvek a kozos bankbol: a kesz (jovahagyott vagy sajat) konyvek, a sajat felbemaradtak folytathatok
    const Gen = () => BookGenBox(main.querySelector('#lp_bkgen_box'), { unfinished: ai.filter(x => x.mine && x.unfinished), onDone: () => Fetch(false) });
    const Fetch = async (withBox) => {
        const rows = (await aiBookList()).filter(r => r.meta);
        ai = rows.filter(r => r.meta.done >= r.meta.total || r.created_by === user?.id).map(r => ({
            id: 'ai-' + r.id, level: r.level, genre: r.meta.genre, title: r.title, blurb: r.meta.blurb, words: r.meta.words || 0, chN: r.meta.done,
            ai: true, art: r.meta.art, status: r.status, mine: r.created_by === user?.id, unfinished: r.meta.done < r.meta.total, empty: !r.meta.done, meta: r.meta,
        }));
        Draw();
        if (withBox) Gen();
    };
    Gen();
    Fetch(true);
}

// ---------------- olvaso ----------------
// oldalak: -2 = elso borito, -1 = cimoldal + tartalomjegyzek, 0..n-1 = szoveg, n = hatso borito (eredmeny)
let keyHandler = null;
export async function viewBook(main, id) {
    let b = null, BOOKS = [];
    if (!/^ai-/.test(id)) {
        BOOKS = await Books(main);
        if (!BOOKS) return;
        b = BOOKS.find(x => x.id === id);
    }
    if (!b && /^ai-/.test(id)) {
        main.innerHTML = '<div class="lp-page"><div class="lp-box"><i class="fa-solid fa-spinner fa-spin me-1"></i>Könyv betöltése…</div></div>';
        try { b = await loadAiBook(id); } catch (e) { b = null; }
        if (b && !b.pages.length) b = null;
    }
    if (!document.body.contains(main)) return;
    if (!b) { main.innerHTML = '<div class="lp-page"><div class="lp-box">Nincs ilyen könyv. <a href="#/books">Vissza a könyvtárba</a></div></div>'; return; }
    setAiContext(`Könyv: ${b.title} (${b.level})`);
    const st = Load(id);
    const n = b.pages.length;
    const vols = SeriesOf(BOOKS, b), nextVol = vols.find(x => x.series.n === b.series?.n + 1);
    st.page = Math.max(-2, Math.min(st.page ?? -2, n));
    if (keyHandler) document.removeEventListener('keydown', keyHandler);
    // fejezet -> elso oldal (tartalomjegyzekhez)
    const chStart = {};
    b.pages.forEach((p, i) => (p.segments || [p]).forEach(g => { if (chStart[g.chapter] == null) chStart[g.chapter] = i; }));
    let dir = 1;

    const Go = (to) => { const t = Math.max(-2, Math.min(n, to)); if (t === st.page) return; dir = t > st.page ? 1 : -1; st.page = t; Store(id, st); Draw(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
    const Shell = (inner, cls = '') => `<div class="lp-page"><div class="lp-bookwrap">
        <div class="d-flex flex-wrap align-items-center gap-2 mb-2">
            <a href="#/books" class="small me-auto"><i class="fa-solid fa-arrow-left me-1"></i>Könyvtár</a>
            ${st.page >= 0 && st.page < n ? `<button class="btn btn-sm btn-link p-0 small" data-go="-1" data-noword><i class="fa-solid fa-list me-1"></i>Tartalom</button>` : ''}
            <span class="small text-muted">${esc(b.title)} ${levelBadge(b.level)}</span></div>
        <div class="lp-bookpage ${cls} ${dir > 0 ? 'turn-next' : dir < 0 ? 'turn-prev' : ''}">${inner}</div></div></div>`;

    const Bind = () => {
        main.querySelectorAll('[data-go]').forEach(x => x.addEventListener('click', () => Go(+x.dataset.go)));
        const pg = main.querySelector('.lp-bookpage');
        let x0 = null, y0 = null;
        pg?.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
        pg?.addEventListener('touchend', e => {
            if (x0 == null || e.target.closest('input, label, button, a')) { x0 = null; return; }
            const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
            if (Math.abs(dx) > 70 && Math.abs(dx) > 2 * Math.abs(dy)) Go(st.page + (dx < 0 ? 1 : -1));
            x0 = null;
        });
    };

    const Front = () => {
        main.innerHTML = Shell(`<div class="lp-book-front">
            <div class="lp-cover-3d lp-cover-big" data-go="-1" role="button" tabindex="0" aria-label="Könyv kinyitása">${Cover(b)}</div>
            ${b.series ? `<div class="mt-3 mb-0"><span class="badge text-bg-dark fs-6"><i class="fa-solid fa-layer-group me-1"></i>${esc(b.series.name)} · ${b.series.n}. kötet</span></div>
                ${vols.length > 1 ? `<div class="small mt-2">${vols.map(v => v.id === b.id ? `<b>${v.series.n}. ${esc(v.title)}</b>` : `<a href="#/book/${v.id}">${v.series.n}. ${esc(v.title)}</a>`).join(' · ')}</div>` : ''}` : ''}
            <p class="lead mt-4 mb-3" style="max-width:520px">${esc(b.blurb || '')}</p>
            <button class="btn btn-lp btn-lg" data-go="${st.page > 0 && !st.done ? st.page : -1}"><i class="fa-solid fa-book-open me-2"></i>${st.page > 0 && !st.done ? 'Folytatom' : 'Kinyitom'}</button>
            <div class="small text-muted mt-3">${n} oldal · ${b.chapters.length} fejezet · kb. ${Words(b.words)} szó · ${b.questions} kérdés</div></div>`, 'cover');
        Bind();
    };

    const Title = () => {
        main.innerHTML = Shell(`<div class="lp-book-title">
            <div class="text-uppercase small text-muted" style="letter-spacing:3px">${esc(Genre(b.genre))} · ${esc(b.level)}</div>
            <h1>${esc(b.title)}</h1>
            <div class="lp-book-imprint">${b.teacher ? 'Tanári könyv · Londinium' : b.ai ? 'AI-val írt könyv · Londinium' : 'Londinium Originals'}</div>
            <div class="lp-book-art">${ArtOf(b).img ? imageSvg(ArtOf(b).img, 800, 450, b.title) : scene(ArtOf(b).cover || GENRE_SCENE[b.genre] || 'day hills', { seed: b.id + 'title', label: b.title })}</div>
            <h3 class="lp-toc-h">Tartalom</h3>
            <ol class="lp-toc">${b.chapters.map(c => `<li data-go="${chStart[c] ?? 0}" role="button"><span>${esc(c)}</span><span class="lp-toc-dots"></span><span>${(chStart[c] ?? 0) + 1}</span></li>`).join('')}</ol>
            <div class="d-flex justify-content-between mt-4">
                <button class="btn btn-outline-secondary" data-go="-2"><i class="fa-solid fa-chevron-left me-1"></i>Borító</button>
                <button class="btn btn-lp" data-go="0">Kezdjük<i class="fa-solid fa-chevron-right ms-1"></i></button></div></div>`);
        Bind();
    };

    const Draw = () => {
        if (!document.body.contains(main)) return;
        speechSynthesis?.cancel?.();
        if (st.page === -2) return Front();
        if (st.page === -1) return Title();
        if (st.page >= n) return End();
        const i = st.page, p = b.pages[i];
        const segs = p.segments || [{ chapter: p.chapter, chapterStart: p.chapterStart, text: p.text }];
        setAiContext(`Könyv: ${b.title} (${b.level}), ${i + 1}. oldal. Az oldal szövege:\n${p.text}`, '', `Könyv: ${b.title} (${b.level})`);
        main.innerHTML = Shell(`
            <div class="lp-runhead"><span>${esc(b.title)}</span><span>${esc(segs[0].chapter)}</span></div>
            ${segs.map((g, k) => {
                const no = b.chapters.indexOf(g.chapter) + 1;
                return (g.chapterStart ? `<div class="lp-chapter-open ${k ? 'mt-4' : ''}"><div class="lp-chapter-art">${ChapterScene(b, g.chapter)}</div>
                        <div class="lp-chapter-no">${no}. fejezet</div><h2 class="lp-chapter-title">${esc(g.chapter)}</h2></div>` : '')
                    + `<div class="lp-reading lp-selectable">${Paras(g.text, g.chapterStart)}</div>`;
            }).join('')}
            <div class="d-flex gap-2 mb-3"><button class="btn btn-sm btn-outline-secondary" id="lp_bk_say" data-noword><i class="fa-solid fa-volume-high me-1"></i>Felolvasás</button>
                <button class="btn btn-sm btn-outline-secondary" id="lp_bk_slow" data-noword><i class="fa-solid fa-gauge-simple me-1"></i>Lassan</button></div>
            ${p.q.length ? `<div class="mb-3"><div class="fw-bold small mb-1"><i class="fa-solid fa-circle-question text-danger me-1"></i>Kérdések az oldalhoz</div>${p.q.map((q, j) => {
                const k = `${i}.${j}`, v = st.ans[k];
                const done = v != null;
                return `<div class="lp-ex ${done ? (v === q.a ? 'ok' : 'bad') : ''}"><div class="mb-1">${esc(q.q)}</div>
                    ${q.o.map((o, m) => `<label class="lp-opt ${done && m === q.a ? 'right' : ''}"><input type="radio" name="q${k}" data-k="${k}" value="${m}" ${v === m ? 'checked' : ''} ${done ? 'disabled' : ''}> ${esc(o)}</label>`).join('')}
                    ${done ? `<div class="hint">${v === q.a ? 'Helyes!' : 'Nem egészen. A helyes válasz zölddel jelölve.'}</div>` : ''}</div>`;
            }).join('')}</div>` : ''}
            <div class="progress mb-2" style="height:3px"><div class="progress-bar bg-danger" style="width:${Math.round(100 * (i + 1) / n)}%"></div></div>
            <div class="d-flex justify-content-between align-items-center">
                <button class="btn btn-outline-secondary" id="lp_bk_prev"><i class="fa-solid fa-chevron-left me-1"></i>Előző</button>
                <span class="lp-folio">${i + 1} / ${n}</span>
                <button class="btn btn-lp" id="lp_bk_next">${i === n - 1 ? 'Befejezés' : 'Következő'}<i class="fa-solid fa-chevron-right ms-1"></i></button></div>`);
        Bind();
        main.querySelector('#lp_bk_prev').addEventListener('click', () => Go(i - 1));
        main.querySelector('#lp_bk_next').addEventListener('click', () => {
            if (p.q.some((_, j) => st.ans[`${i}.${j}`] == null)) toast('Tipp: válaszolj a kérdésre is, mielőtt lapozol. Később is visszajöhetsz.');
            Go(i + 1);
        });
        main.querySelector('#lp_bk_say').addEventListener('click', () => speak(p.text.replace(/\n+/g, ' ')));
        main.querySelector('#lp_bk_slow').addEventListener('click', () => speak(p.text.replace(/\n+/g, ' '), 0.7));
        main.querySelectorAll('input[data-k]').forEach(r => r.addEventListener('change', () => { st.ans[r.dataset.k] = +r.value; Store(id, st); dir = 0; Draw(); }));
    };

    const End = async () => {
        const all = b.pages.flatMap((p, i) => p.q.map((q, j) => st.ans[`${i}.${j}`] === q.a));
        const ok = all.filter(Boolean).length;
        const score = all.length ? Math.round(100 * ok / all.length) : 100;
        if (!st.done) { st.done = true; Store(id, st); }
        if (store.currentUser()) { try { await store.progressSet(b.id, score); } catch (e) { /* */ } }
        if (!document.body.contains(main)) return;
        main.innerHTML = Shell(`<div class="lp-book-back">
            <div class="lp-back-mini">${Cover(b)}</div>
            <div class="text-uppercase small" style="letter-spacing:3px;opacity:.75">Vége</div>
            <h2>Kiolvastad: ${esc(b.title)}</h2>
            <p class="lp-back-blurb">${esc(b.blurb || '')}</p>
            <div class="lp-back-score"><b>${ok} / ${all.length}</b> helyes válasz · ${score}%</div>
            <p style="opacity:.85">${score >= 80 ? 'Szép munka! Jöhet a következő könyv, akár egy szinttel feljebb.' : 'Jó gyakorlás volt. Érdemes a nehezebb oldalakat még egyszer elolvasni.'}</p>
            <div class="d-flex flex-wrap justify-content-center gap-2">
                <button class="btn btn-outline-light" id="lp_bk_again"><i class="fa-solid fa-rotate-left me-1"></i>Újraolvasom</button>
                <button class="btn btn-outline-light" data-go="-1"><i class="fa-solid fa-list me-1"></i>Tartalom</button>
                ${nextVol ? `<a class="btn btn-lp" href="#/book/${nextVol.id}"><i class="fa-solid fa-forward me-1"></i>Következő kötet: ${esc(nextVol.title)}</a>` : ''}
                <a class="btn ${nextVol ? 'btn-outline-light' : 'btn-lp'}" href="#/books"><i class="fa-solid fa-book me-1"></i>Vissza a könyvtárba</a></div>
            ${b.series && !nextVol ? `<p class="small mt-3" style="opacity:.85"><i class="fa-solid fa-hourglass-half me-1"></i>A(z) ${esc(b.series.name)} következő kötete hamarosan érkezik.</p>` : ''}
            <div class="small mt-4" style="opacity:.6">Londinium Originals · ${esc(b.level)} · ${esc(Genre(b.genre))}</div></div>`, 'back');
        Bind();
        main.querySelector('#lp_bk_again').addEventListener('click', () => { st.page = -1; st.ans = {}; st.done = false; Store(id, st); dir = 1; Draw(); });
    };

    keyHandler = (e) => {
        if (!location.hash.startsWith('#/book/') || e.target.closest?.('input, textarea, select')) return;
        if (e.key === 'ArrowRight') Go(st.page + 1);
        if (e.key === 'ArrowLeft') Go(st.page - 1);
    };
    document.addEventListener('keydown', keyHandler);
    Draw();
}
