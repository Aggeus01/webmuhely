// Szemelyre szabott hibaprofil (#/errors) es napi 10 perces gyakorlo "csak a te hibaidbol" (#/errors/drill).
// Minden oldal, ami hibat rogzit (leckek, vizsgak, iras, beszed, igek, magyar hibak, ismetles), ide gyujt.
// Egy hiba akkor "legyozott", ha a gyakorloban ket kulon napon jol oldottad meg.
import * as store from '../store.js';
import { esc, toast, norm } from '../ui.js';
import { setAiContext } from '../ai.js';
import { registerPlanSource, logActivity } from '../activity.js';
import { MODULES } from '../modules.js';

const FIX_KEY = 'lp_err_fix';       // { mistakeId: { ok: [nap, ...], bad: n } }
const AI_KEY = 'lp_err_ai';         // { day, cats, items } – naponta egyszer kerunk AI feladatot
const DRILL_SECONDS = 600;

function Fix() { try { return JSON.parse(localStorage.getItem(FIX_KEY)) || {}; } catch (e) { return {}; } }
function SaveFix(f) { localStorage.setItem(FIX_KEY, JSON.stringify(f)); }
export const isBeaten = (f, id) => f[id] && new Set(f[id].ok || []).size >= 2;

registerPlanSource(({ mistakes }, kinds) => {
    const f = Fix();
    const open = (mistakes || []).filter(m => !isBeaten(f, m.id) && Itemize(m));
    if (open.length < 3) return null;
    return { id: 'errors', icon: 'fa-bolt', title: '10 perc a saját hibáidból', sub: `${open.length} hiba vár legyőzésre`, href: '#/errors/drill', min: 10, done: (kinds.errors || 0) > 0 };
});

// egy rogzitett hibabol gyakorlo feladat lesz (ha lehet)
function Itemize(m) {
    const wrong = String(m.wrong || '').trim(), right = String(m.correct || '').trim();
    if (!wrong || !right || m.category === 'kiejtés') return null;
    // "kerdes ___ → rossz valasz" formatum (leckek, vizsgak, magyar hibak)
    const arrow = wrong.split(' → ');
    if (arrow.length >= 2 && /___/.test(arrow[0])) return { kind: 'gap', q: arrow[0], bad: arrow.slice(1).join(' → '), a: [right], why: m.note && !/^[gwrs]-|^x-/.test(m.note) ? m.note : '' };
    if (m.category === 'rendhagyó igék') { const v1 = right.split(/\s*[–-]\s*/)[0]; return { kind: 'verb', q: `Írd le a három alakját: ${v1}`, bad: wrong, a: [right], why: '' }; }
    // AI-tol jott hiba: a rossz reszletet kell kijavitani
    if (wrong.length > 140 || right.length > 160) return null;
    return { kind: 'fix', q: wrong, a: [right], why: m.note || '' };
}

function Similar(a, b) {
    const x = norm(a).replace(/[^a-z0-9' ]/g, ''), y = norm(b).replace(/[^a-z0-9' ]/g, '');
    if (x === y) return true;
    // kis elteres (egy-ket betu) meg elfogadhato hosszabb mondatnal
    if (Math.abs(x.length - y.length) > 2 || y.length < 12) return false;
    let d = 0; for (let i = 0, j = 0; i < x.length || j < y.length; i++, j++) { if (x[i] !== y[j]) { d++; if (x[i + 1] === y[j]) j--; else if (x[i] === y[j + 1]) i--; } if (d > 2) return false; }
    return true;
}

// ---------------- profil ----------------
export async function viewErrors(main, sub) {
    if (sub === 'drill') return Drill(main);
    setAiContext('Személyes hibaprofil');
    const list = await store.mistakeList();
    const f = Fix();
    const now = Date.now(), WEEK = 7 * 86400000;
    const cats = {};
    for (const m of list) {
        const c = cats[m.category] || (cats[m.category] = { name: m.category, all: 0, week: 0, prev: 0, beaten: 0, items: [] });
        c.all++; c.items.push(m);
        const t = new Date(m.created_at).getTime();
        if (now - t < WEEK) c.week++; else if (now - t < 2 * WEEK) c.prev++;
        if (isBeaten(f, m.id)) c.beaten++;
    }
    const sorted = Object.values(cats).sort((a, b) => (b.all - b.beaten) - (a.all - a.beaten));
    const open = list.filter(m => !isBeaten(f, m.id) && Itemize(m)).length;
    const beaten = list.filter(m => isBeaten(f, m.id)).length;
    const max = Math.max(1, ...sorted.map(c => c.all));
    const days = list.map(m => store.localDay(new Date(m.created_at)));
    const heat = Array.from({ length: 28 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 27 + i); const ds = store.localDay(d); return { ds, n: days.filter(x => x === ds).length }; });
    const hmax = Math.max(1, ...heat.map(h => h.n));
    main.innerHTML = `<div class="lp-page"><div style="max-width:960px;margin:0 auto">
        <a href="#/plus" class="small"><i class="fa-solid fa-arrow-left me-1"></i>Csak nálunk</a>
        <div class="lp-section-title mt-2"><i class="fa-solid fa-fingerprint"></i>Személyes hibaprofilom</div>
        <p class="text-muted">Az oldal minden hibádat megjegyzi (leckék, próbavizsgák, írás, szóbeli, igék, ismétlés), és ebből rakja össze a napi 10 perces gyakorlódat. Egy hiba akkor számít legyőzöttnek, ha két külön napon is jól oldottad meg.</p>
        <div class="row g-3 mb-3">
            <div class="col-6 col-md-3"><div class="lp-box lp-stat"><div class="num">${list.length}</div><div class="lbl">rögzített hiba</div></div></div>
            <div class="col-6 col-md-3"><div class="lp-box lp-stat"><div class="num text-success">${beaten}</div><div class="lbl">legyőzve</div></div></div>
            <div class="col-6 col-md-3"><div class="lp-box lp-stat"><div class="num text-danger">${open}</div><div class="lbl">gyakorolható</div></div></div>
            <div class="col-6 col-md-3"><div class="lp-box lp-stat"><div class="num">${sorted.length}</div><div class="lbl">hibatípus</div></div></div>
        </div>
        <div class="lp-box lp-err-cta"><div class="d-flex flex-wrap align-items-center gap-3"><div style="font-size:38px">⚡</div>
            <div class="flex-grow-1"><h3 class="mb-1">Napi 10 perc a saját hibáidból</h3><div class="small text-muted">A régi hibáid újra elé kerülnek, kiegészítve ${store.isDemo() ? '' : 'az AI friss feladataival a leggyakoribb hibatípusaidból, és '}a szavaiddal, amiket gyakran elrontasz.</div></div>
            <a class="btn btn-lp btn-lg" href="#/errors/drill"><i class="fa-solid fa-play me-1"></i>Indulás</a></div></div>
        ${!list.length ? '<div class="lp-box">Még nincs rögzített hibád. Csinálj meg néhány leckét vagy egy próbavizsgát, és itt meglátod, mire figyelj. 🙂</div>' : `
        <div class="row g-3">
            <div class="col-lg-7"><div class="lp-box h-100 mb-0"><h3>Hibatípusaid</h3>
                ${sorted.map(c => { const lesson = MODULES.find(m => m.type === 'grammar' && m.tag === c.name); const tr = c.week - c.prev;
                    return `<div class="lp-err-row"><div class="d-flex align-items-center gap-2"><b class="me-auto">${esc(c.name)}</b>
                        ${tr ? `<span class="small ${tr > 0 ? 'text-danger' : 'text-success'}" title="ezen a héten az előzőhöz képest">${tr > 0 ? '▲' : '▼'} ${Math.abs(tr)}</span>` : ''}
                        <span class="small text-muted">${c.beaten}/${c.all} legyőzve</span>${lesson ? `<a class="small" href="#/m/${lesson.id}">lecke</a>` : ''}</div>
                        <div class="lp-err-bar"><span class="b" style="width:${c.beaten / max * 100}%"></span><span class="o" style="width:${(c.all - c.beaten) / max * 100}%"></span></div></div>`; }).join('')}
            </div></div>
            <div class="col-lg-5"><div class="lp-box h-100 mb-0"><h3>Az elmúlt 4 hét</h3>
                <div class="lp-heat">${heat.map(h => `<span title="${h.ds}: ${h.n} hiba" style="opacity:${h.n ? 0.25 + 0.75 * h.n / hmax : 1}" class="${h.n ? 'on' : ''}"></span>`).join('')}</div>
                <div class="small text-muted mt-2">Minél sötétebb egy nap, annál több hiba került aznap a profilodba. A hiba nem baj: abból tanulsz, amit itt látsz.</div>
                ${sorted[0] ? `<div class="lp-tip mt-3 mb-0"><b>A legnagyobb ellenfeled:</b> ${esc(sorted[0].name)} (${sorted[0].all - sorted[0].beaten} nyitott hiba). Ezt célozza meg a mai gyakorló.</div>` : ''}
            </div></div>
        </div>
        <div class="lp-box mt-3"><h3>Legutóbbi hibáid</h3>
            ${list.slice().sort((a, b) => String(b.created_at).localeCompare(String(a.created_at))).slice(0, 12).map(m => `<div class="lp-fix ${isBeaten(f, m.id) ? 'beaten' : ''}"><span class="wrong">${esc(m.wrong)}</span> → <span class="right">${esc(m.correct)}</span><span class="cat">${esc(m.category)}</span>${isBeaten(f, m.id) ? ' <span class="badge text-bg-success">legyőzve</span>' : ''}</div>`).join('')}
            <a href="#/mistakes" class="small">Mind témánként</a></div>`}
    </div></div>`;
}

// ---------------- napi gyakorlo ----------------
async function Drill(main) {
    setAiContext('Napi 10 perc a saját hibáimból. Ne add meg a helyes választ, csak magyarázz, ha kérdezem.');
    const [list, gloss] = await Promise.all([store.mistakeList(), store.glossaryList().catch(() => [])]);
    const f = Fix();
    const today = store.localDay();
    // prioritas: nem legyozott, a gyakori kategoriabol, a frissebb elol; ma mar jol megoldottat kihagyjuk
    const catN = list.reduce((a, m) => { a[m.category] = (a[m.category] || 0) + 1; return a; }, {});
    const own = list.filter(m => !isBeaten(f, m.id) && !(f[m.id] && (f[m.id].ok || []).includes(today)))
        .map(m => ({ m, it: Itemize(m) })).filter(x => x.it)
        .sort((a, b) => (catN[b.m.category] - catN[a.m.category]) || String(b.m.created_at).localeCompare(String(a.m.created_at)));
    // ugyanabbol a hibabol csak egyszer (ugyanaz a helyes valasz)
    const seen = new Set();
    const items = [];
    for (const x of own) { const k = norm(x.it.a[0]); if (seen.has(k)) continue; seen.add(k); items.push({ ...x.it, mid: x.m.id, cat: x.m.category }); }
    // szavak, amiket gyakran elrontasz
    for (const g of gloss.filter(g => (g.wrong || 0) > (g.correct || 0) && g.meaning).slice(0, 6)) items.splice(Math.min(items.length, 3 + items.length % 4), 0, { kind: 'word', q: g.meaning, a: [g.word], why: g.phonetic ? `Kiejtés: ${g.phonetic}` : '', cat: 'szókincs', gid: g.id });
    main.innerHTML = `<div class="lp-page"><div style="max-width:760px;margin:0 auto">
        <div class="lp-exam-bar"><div class="me-auto"><b>⚡ 10 perc a hibáidból</b></div><span class="lp-clock" id="lp_ed_clock">10:00</span><a class="btn btn-sm btn-outline-light" href="#/errors">Kilépés</a></div>
        <div class="lp-drill-stats c3" id="lp_ed_stats"></div>
        <div class="lp-box" id="lp_ed_card"></div></div></div>`;
    let i = 0, ok = 0, n = 0, t0 = Date.now(), ended = false;
    const aiBox = { loading: false };
    // AI friss feladatok a 2 leggyakoribb kategoriabol (naponta egyszer, a tobbit a gyorsitotarbol)
    const topCats = Object.entries(catN).filter(([c]) => c !== 'kiejtés').sort((a, b) => b[1] - a[1]).slice(0, 2).map(([c]) => c);
    const cache = (() => { try { return JSON.parse(localStorage.getItem(AI_KEY)); } catch (e) { return null; } })();
    const AddAi = (exs) => { for (const e of exs) items.splice(Math.min(items.length, i + 2 + Math.floor(Math.random() * 4)), 0, { kind: 'ai', q: e.q, a: e.answers, why: e.explain_hu, cat: e.cat }); Stats(); };
    if (topCats.length && !store.isDemo()) {
        if (cache && cache.day === today && cache.cats === topCats.join('|')) AddAi(cache.items);
        else {
            aiBox.loading = true;
            Promise.all(topCats.map(c => store.aiCall('exercises', { topic: `${c} (a tanuló gyakori hibája; a hibái pl.: ${list.filter(m => m.category === c).slice(-4).map(m => m.wrong).join(' | ').slice(0, 300)})`, level: store.currentUser().level, count: 4, kind: 'gap' })
                .then(r => (r.exercises || []).map(e => ({ ...e, cat: c }))).catch(() => [])))
                .then(rs => { const exs = rs.flat().filter(e => e.q && (e.answers || []).length); localStorage.setItem(AI_KEY, JSON.stringify({ day: today, cats: topCats.join('|'), items: exs })); aiBox.loading = false; AddAi(exs); });
        }
    }
    const clockEl = document.getElementById('lp_ed_clock');
    const timer = setInterval(() => {
        if (!document.body.contains(clockEl)) { clearInterval(timer); return; }
        const left = DRILL_SECONDS - Math.floor((Date.now() - t0) / 1000);
        clockEl.textContent = `${Math.floor(Math.max(0, left) / 60)}:${String(Math.max(0, left) % 60).padStart(2, '0')}`;
        clockEl.classList.toggle('late', left <= 30);
        if (left <= 0 && !ended) End();
    }, 1000);
    function Stats() {
        const el = document.getElementById('lp_ed_stats');
        if (el) el.innerHTML = `<div><b>${n}</b><span>megoldva</span></div><div><b>${n ? Math.round(ok / n * 100) : 0}%</b><span>pontosság</span></div><div><b>${Math.max(0, items.length - i)}</b><span>vár még${aiBox.loading ? ' (+AI)' : ''}</span></div>`;
    }
    function Card() {
        Stats();
        const box = document.getElementById('lp_ed_card');
        if (!box) return;
        if (i >= items.length) {
            if (aiBox.loading) { box.innerHTML = '<i class="fa-solid fa-spinner fa-spin me-1"></i>Az AI friss feladatokat készít a hibáidból…'; setTimeout(Card, 1200); return; }
            return End();
        }
        const it = items[i];
        const label = { gap: 'Töltsd ki helyesen (ezt egyszer elrontottad)', fix: 'Javítsd ki: ezt a hibát egyszer elkövetted', verb: 'Rendhagyó ige', word: 'Hogy mondod angolul?', ai: 'Új feladat a gyakori hibádból' }[it.kind];
        box.innerHTML = `<div class="d-flex align-items-center mb-2"><span class="badge text-bg-light me-auto">${esc(it.cat || '')}</span><span class="small text-muted">${esc(label)}</span></div>
            <div class="lp-ed-q">${it.kind === 'fix' ? `<span class="wrong-soft">${esc(it.q)}</span>` : esc(it.q).replace('___', '<span class="lp-gapmark">______</span>')}</div>
            ${it.bad ? `<div class="small text-muted mb-2">Legutóbb ezt írtad: <s>${esc(it.bad)}</s></div>` : ''}
            <form id="lp_ed_f" class="d-flex gap-2"><input class="form-control" id="lp_ed_in" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${it.kind === 'fix' ? 'A helyes változat…' : it.kind === 'verb' ? 'pl. go – went – gone' : 'Válasz…'}"><button class="btn btn-lp">OK</button></form>
            <div id="lp_ed_res" class="mt-2"></div>`;
        const inp = document.getElementById('lp_ed_in'); inp.focus();
        document.getElementById('lp_ed_f').addEventListener('submit', (e) => { e.preventDefault(); if (box.dataset.answered === '1') { box.dataset.answered = ''; i++; Card(); return; } Check(inp.value); });
        box.dataset.answered = '';
    }
    function Check(v) {
        const it = items[i];
        if (!v.trim()) return;
        const good = it.kind === 'verb' ? norm(v).replace(/\s*[-–,\/]\s*/g, ' ') === norm(it.a[0]).replace(/\s*[-–,\/]\s*/g, ' ') : it.a.some(a => Similar(v, a));
        n++; if (good) ok++;
        const fx = Fix();
        if (it.mid) { const r = fx[it.mid] || (fx[it.mid] = { ok: [], bad: 0 }); if (good) { if (!r.ok.includes(today)) r.ok.push(today); } else r.bad++; SaveFix(fx); }
        if (!good) items.push({ ...it, again: true }); // a vegen meg egyszer elojon
        const beatNow = it.mid && good && isBeaten(fx, it.mid);
        const box = document.getElementById('lp_ed_card');
        box.dataset.answered = '1';
        document.getElementById('lp_ed_in').disabled = true;
        document.getElementById('lp_ed_res').innerHTML = `<div class="${good ? 'text-success' : 'text-danger'} fw-bold">${good ? (beatNow ? '🏆 Legyőzted ezt a hibát!' : '✓ Most jó!') : '✗ Még nem az igazi'}</div>
            ${good ? '' : `<div>Helyesen: <b>${esc(it.a[0])}</b></div>`}${it.why ? `<div class="small text-muted">${esc(it.why)}</div>` : ''}
            <button class="btn btn-sm btn-ink mt-2" id="lp_ed_next">Tovább <span class="small">(Enter)</span></button>`;
        document.getElementById('lp_ed_next').addEventListener('click', () => { i++; Card(); });
        document.getElementById('lp_ed_f').querySelector('button').disabled = false;
        setTimeout(() => { const inp = document.getElementById('lp_ed_in'); if (inp) { inp.disabled = false; inp.readOnly = true; inp.focus(); } }, 30);
    }
    function End() {
        if (ended) return; ended = true; clearInterval(timer);
        const mins = Math.max(1, Math.round((Date.now() - t0) / 60000));
        if (n) logActivity('errors', Math.min(15, 5 + Math.round(ok / 2)));
        const box = document.getElementById('lp_ed_card');
        if (!box) return;
        box.innerHTML = `<div class="text-center py-3"><div style="font-size:44px">${n && ok / n >= 0.8 ? '🏆' : '💪'}</div><h3>${n ? 'Mára kész!' : 'Most nincs gyakorolható hibád'}</h3>
            <p class="text-muted">${n ? `${mins} perc alatt ${n} feladat, ${Math.round(ok / n * 100)}% helyes. A rosszakat holnap újra eléd teszem.` : 'Csinálj meg néhány leckét vagy próbavizsgát: amit elrontasz, holnap itt vár rád.'}</p>
            <div class="d-flex flex-wrap gap-2 justify-content-center"><a class="btn btn-lp" href="#/errors">Hibaprofilom</a><a class="btn btn-light" href="#/">Kezdőlap</a></div></div>`;
        Stats();
    }
    if (!items.length && !aiBox.loading) { End(); return; }
    Card();
    toast('10 perc indul. Hajrá!', 1800);
}
