// Utazos mondatok (#/travel/<helyzet>[/quiz]): helyzetenkent par minta, bennuk egy cserelheto szo, rovid gyakorlas,
// es magyar kereso arra az esetre, ha uton elfelejtene. Belepes es internet nelkul is mukodik, csak a mentes kivetel.
import * as store from '../store.js';
import { esc, toast, speak } from '../ui.js';
import { setAiContext } from '../ai.js';
import { logActivity } from '../activity.js';
import { PLACES, SENTENCES, Plain, search, loadMore } from '../data/travel.js';
import { askResume, dropPlace, keepPlace, savedPlace } from '../resume.js';
import { shuffle } from '../util.js';

const Key = (en) => en.trim().toLowerCase();
const Say = (en) => `<button type="button" class="tv-b" data-say="${esc(en)}"><i class="fa-solid fa-volume-high me-2"></i>Meghallgatom</button>`;
const Big = (en) => `<button type="button" class="tv-b" data-big="${esc(en)}"><i class="fa-solid fa-expand me-2"></i>Megmutatom</button>`;
// a mondat, benne pirossal a cserelheto resz
function Marked(s) {
    const [a, b] = s.pattern.frame.split('_');
    return `${esc(a)}<em>${esc(s.swap)}</em>${esc(s.en.slice(a.length + s.swap.length) || b)}`;
}

let saved = new Set();
const SaveBtn = (s) => !store.currentUser() ? ''
    : saved.has(Key(s.en)) ? '<button type="button" class="tv-b on" disabled><i class="fa-solid fa-check me-2"></i>Ismétlésben</button>'
    : `<button type="button" class="tv-b" data-save="${esc(s.en)}"><i class="fa-solid fa-plus me-2"></i>Megtanulom</button>`;
async function Save(list) {
    for (const s of list) {
        await store.glossaryAdd({ word: s.en, meaning: s.hu, phonetic: s.ph, example: s.en, source: 'utazás' });
        saved.add(Key(s.en));
    }
    document.dispatchEvent(new CustomEvent('lp:glossary-changed'));
}

// a masik embernek megmutathato nagy betus mondat
function ShowBig(s) {
    const d = document.createElement('dialog');
    d.className = 'tv-big';
    d.innerHTML = `<p lang="en">${esc(s.en)}</p><small>${esc(s.hu)}</small><div>${Say(s.en)}<button type="button" class="tv-b" data-x>Bezárom</button></div>`;
    d.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b?.dataset.say) speak(s.en); else if (b) d.close(); });
    d.addEventListener('close', () => d.remove());
    window.addEventListener('hashchange', () => d.remove(), { once: true });
    document.body.append(d);
    d.showModal();
}

export async function viewTravel(main, placeId, quiz) {
    let place = PLACES.find(p => p.id === placeId) || PLACES[0];
    let pat = place.patterns[0], cur = pat.items[0], extra = [], q = '';
    if (store.currentUser()) { try { saved = new Set((await store.glossaryList()).map(g => g.word)); } catch (e) { /* offline */ } }
    const Find = (en) => cur.en === en ? cur : SENTENCES.find(s => s.en === en) || extra.map(x => x.s).find(s => s.en === en);
    main.innerHTML = '<div class="lp-page tv" data-noword></div>';
    const root = main.firstChild;
    root.addEventListener('click', async (e) => {
        const b = e.target.closest('[data-say], [data-big], [data-save]');
        if (!b) return;
        if (b.dataset.say) return speak(b.dataset.say);
        if (b.dataset.big) return ShowBig(Find(b.dataset.big));
        const s = Find(b.dataset.save);
        b.disabled = true;
        try { await Save([s]); b.outerHTML = SaveBtn(s); toast('Bekerült az ismétlésbe, vissza fogom kérdezni.'); }
        catch (ex) { b.disabled = false; toast(navigator.onLine ? ex.message : 'A mentéshez internet kell.'); }
    });
    if (quiz) return Quiz(root, place);

    root.innerHTML = `<h1>Utazáshoz</h1>
        <label class="tv-q"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i><input type="search" id="tv_q" autocomplete="off" enterkeyhint="search" aria-label="Mit szeretnél mondani? Írd be magyarul" placeholder="Mit mondanál? Írd be magyarul"></label>
        <div id="tv_res" aria-live="polite"></div>
        <div id="tv_learn"><div class="tv-tabs" role="tablist" aria-label="Helyzetek"></div><div class="tv-g"><div class="tv-card"></div><div class="tv-pats"></div></div></div>`;
    const $ = (s) => root.querySelector(s);
    const input = $('#tv_q');

    const Draw = () => {
        $('.tv-tabs').innerHTML = PLACES.map(p => `<button type="button" role="tab" data-place="${p.id}" aria-selected="${p === place}"><i class="fa-solid ${p.icon}" aria-hidden="true"></i>${esc(p.name)}</button>`).join('');
        $('.tv-card').innerHTML = `<p class="tv-en" lang="en">${Marked(cur)}</p><p class="lp-phon">${esc(cur.ph)}</p><p class="tv-hu">${esc(cur.hu)}</p>
            <p class="tv-h">Cseréld ki a piros részt:</p>
            <div class="tv-sw">${pat.items.map((s, i) => `<button type="button" lang="en" data-i="${i}" aria-pressed="${s === cur}">${esc(s.swap)}</button>`).join('')}</div>
            <div class="tv-acts">${Say(cur.en)}${Big(cur.en)}${SaveBtn(cur)}</div>
            <p class="tv-why">${esc(pat.why)}</p>
            <div class="tv-re"><span>Ezt válaszolhatják:</span><button type="button" data-say="${esc(pat.reply)}" aria-label="Meghallgatom a választ"><i class="fa-solid fa-volume-high"></i></button><b lang="en">${esc(pat.reply)}</b><small class="lp-phon">${esc(pat.replyPh)}</small><small>${esc(pat.replyHu)}</small></div>`;
        $('.tv-pats').innerHTML = `<h2>${esc(place.name)}: ${place.patterns.length} minta</h2>${place.patterns.map((p, i) => `<button type="button" data-p="${i}" aria-pressed="${p === pat}"><b lang="en">${esc(p.frame.replace(/_\.$/, '_')).replace('_', '<em>…</em>')}</b><small>${esc(p.hu)}</small></button>`).join('')}
            <a class="btn btn-lp" href="#/travel/${place.id}/quiz"><i class="fa-solid fa-dumbbell me-2"></i>Gyakorlom ezeket</a>`;
        setAiContext(`Utazós mondatok: ${place.name}`, `${cur.en} = ${cur.hu} ${pat.why}`);
    };
    const Open = (p, t = p.patterns[0], s = t.items[0]) => {
        if (p !== place) history.replaceState(history.state, '', '#/travel/' + p.id);
        place = p; pat = t; cur = s;
        Draw();
    };
    const CardUp = () => { if ($('.tv-card').getBoundingClientRect().top < 60) $('.tv-card').scrollIntoView({ behavior: 'smooth', block: 'start' }); };
    const Results = () => {
        const on = !!Plain(q);
        $('#tv_learn').hidden = on;
        if (!on) { $('#tv_res').innerHTML = ''; return; }
        const list = search(q, extra);
        const Row = (s) => `<li><p class="tv-en" lang="en">${s.pattern ? Marked(s) : esc(s.en)}</p><p class="lp-phon">${esc(s.ph)}</p><p class="tv-hu">${esc(s.hu)}</p>
            ${!s.pattern && s.ex && Plain(s.ex) !== Plain(s.en) ? `<p class="tv-ex" lang="en">${esc(s.ex)}</p>` : ''}
            <div class="tv-acts">${Say(s.en)}${Big(s.en)}${SaveBtn(s)}${s.pattern ? `<button type="button" class="tv-b" data-learn="${esc(s.en)}"><i class="fa-solid fa-shuffle me-2"></i>Mire cserélhetem?</button>` : ''}</div></li>`;
        // ha nincs talalat, ezekkel barhol boldogul
        const base = ['Could you help me, please?', 'How much is this?', 'Could you write it down, please?'].map(Find);
        $('#tv_res').innerHTML = list.length ? `<ul class="tv-list">${list.map(Row).join('')}</ul>`
            : `<p class="tv-none">Erre nincs kész mondat. Próbáld egyetlen szóval, vagy mutass rá arra, amit szeretnél, és mondd ezek közül valamelyiket:</p><ul class="tv-list">${base.map(Row).join('')}</ul>`;
    };
    root.addEventListener('click', (e) => {
        const b = e.target.closest('button');
        if (!b) return;
        const d = b.dataset;
        if (d.place) { Open(PLACES.find(p => p.id === d.place)); $(`[data-place="${d.place}"]`).focus({ preventScroll: true }); }
        else if (d.p) { Open(place, place.patterns[+d.p]); $(`[data-p="${d.p}"]`).focus({ preventScroll: true }); CardUp(); }
        else if (d.i) { cur = pat.items[+d.i]; Draw(); $(`[data-i="${d.i}"]`).focus({ preventScroll: true }); }
        else if (d.learn) { const s = Find(d.learn); q = input.value = ''; Results(); Open(s.pattern.place, s.pattern, s); window.scrollTo(0, 0); }
    });
    input.addEventListener('input', () => { q = input.value; Results(); });
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') input.blur(); });    // telefonon eltunik a billentyuzet
    Draw();
    loadMore().then(m => { extra = m; if (q && document.contains(root)) Results(); });
}

// ---------- gyakorlas: a cserelheto resz, a varhato valasz es a mondat kirakasa ----------
const Tiles = (en) => en.replace(/[,.?!]/g, '').split(' ').map((w, i) => (i || /^(I|I'm|I'd|I've)$/.test(w) ? w : w.toLowerCase()));

function Quiz(root, place, fresh = false) {
    const pats = shuffle(place.patterns), used = new Set(), qs = [], wrong = [];
    let i = 0, ok = 0;
    const Pick = (k) => { const p = pats[k % pats.length], s = shuffle(p.items).find(x => !used.has(x)) || p.items[0]; used.add(s); return s; };
    // felbehagyott kor: ugyanazok a kerdesek, a kovetkezotol
    const placeId = 'travel:' + place.id, old = fresh ? null : savedPlace(placeId), sentences = place.patterns.flatMap(p => p.items);
    const oldQs = (old?.qs || []).map(([type, en]) => ({ type, s: sentences.find(s => s.en === en) }));
    const resumed = oldQs.length > old?.i && oldQs.every(q => q.s);
    if (resumed) { qs.push(...oldQs); i = old.i; ok = old.ok; wrong.push(...sentences.filter(s => old.wrong.includes(s.en))); }
    else ['swap', 'swap', 'reply', 'swap', 'order', 'reply', 'order', 'order'].forEach((type, k) => qs.push({ type, s: Pick(k) }));
    setAiContext(`Utazós mondatok gyakorlása: ${place.name}`);

    const Show = () => {
        const { type, s } = qs[i], p = s.pattern;
        let body, right;
        if (type === 'swap') {
            const others = [...shuffle(p.items.filter(x => x !== s)), ...shuffle(place.patterns.filter(x => x !== p).flatMap(x => x.items))].map(x => x.swap);
            right = s.swap;
            const opts = shuffle([right, ...[...new Set(others)].filter(x => x !== right).slice(0, 3)]);
            body = `<p>Mi hiányzik?</p><h2>${esc(s.hu)}</h2><p class="tv-en" lang="en">${esc(p.frame.slice(0, -1) + s.en.slice(-1)).replace('_', '<span class="tv-gap"></span>')}</p>
                <div class="ph-opts">${opts.map(o => `<button type="button" data-o="${esc(o)}" lang="en">${esc(o)}</button>`).join('')}</div>`;
        } else if (type === 'reply') {
            right = p.replyHu;
            const opts = shuffle([right, ...shuffle(place.patterns.filter(x => x !== p).map(x => x.replyHu)).slice(0, 2)]);
            body = `<p>Ezt mondtad: <b lang="en">${esc(s.en)}</b></p><h2>Mit válaszoltak?</h2>
                <div class="tv-acts"><button type="button" class="tv-b" data-say="${esc(p.reply)}"><i class="fa-solid fa-volume-high me-2"></i>Meghallgatom újra</button><button type="button" class="tv-b" data-text>Elolvasom</button></div><p class="tv-en" lang="en" id="tv_text" hidden>${esc(p.reply)}</p>
                <div class="ph-opts">${opts.map(o => `<button type="button" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div>`;
        } else {
            body = `<p>Rakd ki angolul!</p><h2>${esc(s.hu)}</h2><div class="tv-line" aria-label="A mondatod"></div><div class="tv-tiles"></div>`;
        }
        root.innerHTML = `<h1>${esc(place.name)}</h1><div class="lp-box ph-q"><p class="ph-n">${i + 1}. kérdés a ${qs.length}-ből</p>${body}<div id="tv_fb" aria-live="polite"></div></div>
            <a class="ph-link" href="#/travel/${place.id}">Vissza a mondatokhoz</a>`;
        const box = root.querySelector('.ph-q');
        const Done = (good) => {
            if (good) ok++; else if (!wrong.includes(s)) wrong.push(s);
            if (i + 1 < qs.length) keepPlace(placeId, { qs: qs.map(q => [q.type, q.s.en]), i: i + 1, ok, wrong: wrong.map(x => x.en) }); else dropPlace(placeId);
            const en = type === 'reply' ? p.reply : s.en;
            box.querySelector('#tv_fb').innerHTML = `<p class="ph-res ${good ? 'good' : 'bad'}">${good ? 'Helyes!' : 'Nem ez az. Így jó:'}</p>
                <p class="tv-en" lang="en">${type === 'reply' ? esc(en) : Marked(s)}</p><p class="lp-phon">${esc(type === 'reply' ? p.replyPh : s.ph)}</p><p class="tv-hu">${esc(type === 'reply' ? p.replyHu : s.hu)}</p>
                <button type="button" class="btn btn-lp" id="tv_next">${i + 1 < qs.length ? 'Következő' : 'Eredmény'}</button>`;
            if (type !== 'reply') speak(en);
            const n = box.querySelector('#tv_next');
            n.focus({ preventScroll: true });
            n.scrollIntoView({ block: 'nearest' });
            n.addEventListener('click', () => { i++; if (i < qs.length) Show(); else End(); });
        };
        box.querySelector('[data-text]')?.addEventListener('click', () => { box.querySelector('#tv_text').hidden = false; });
        box.querySelectorAll('[data-o]').forEach(b => b.addEventListener('click', () => {
            const good = b.dataset.o === right;
            box.querySelectorAll('[data-o]').forEach(x => { x.disabled = true; if (x.dataset.o === right) x.classList.add('good'); });
            if (!good) b.classList.add('bad');
            Done(good);
        }));
        if (type === 'reply') speak(p.reply);
        if (type === 'order') {
            const words = Tiles(s.en), tiles = shuffle(words.map((w, k) => ({ w, k }))), put = [];
            const T = (t) => `<button type="button" lang="en" data-k="${t.k}">${esc(t.w)}</button>`;
            const line = box.querySelector('.tv-line'), pool = box.querySelector('.tv-tiles');
            const Paint = () => { line.innerHTML = put.map(T).join(''); pool.innerHTML = tiles.filter(t => !put.includes(t)).map(T).join(''); };
            Paint();
            box.addEventListener('click', (e) => {
                const b = e.target.closest('[data-k]');
                if (!b || b.disabled) return;
                const t = tiles.find(x => x.k === +b.dataset.k), at = put.indexOf(t);
                if (at >= 0) put.splice(at, 1); else put.push(t);
                Paint();
                if (put.length === words.length) {
                    line.querySelectorAll('button').forEach(x => { x.disabled = true; });
                    Done(put.map(x => x.w).join(' ') === words.join(' '));
                } else (pool.querySelector('button')).focus({ preventScroll: true });
            });
        }
    };
    const End = () => {
        if (store.currentUser()) logActivity('vocab', Math.max(3, ok));
        const next = PLACES[(PLACES.indexOf(place) + 1) % PLACES.length], todo = wrong.filter(s => !saved.has(Key(s.en)));
        root.innerHTML = `<h1>${esc(place.name)}</h1><div class="lp-box ph-q"><h2>${ok} jó válasz a ${qs.length}-ből</h2>
            ${wrong.length ? `<p>Ezeket nézd meg még egyszer:</p><ul class="tv-list">${wrong.map(s => `<li><p class="tv-en" lang="en">${Marked(s)}</p><p class="lp-phon">${esc(s.ph)}</p><p class="tv-hu">${esc(s.hu)}</p></li>`).join('')}</ul>` : '<p>Hibátlan!</p>'}
            <div class="tv-acts">${todo.length && store.currentUser() ? '<button type="button" class="btn btn-lp" id="tv_all">Mehetnek az ismétlésbe</button>' : ''}
            <button type="button" class="btn btn-outline-secondary" id="tv_again">Új kör</button><a class="btn btn-outline-secondary" href="#/travel/${next.id}">Következő: ${esc(next.name)}</a></div></div>
            <a class="ph-link" href="#/travel/${place.id}">Vissza a mondatokhoz</a>`;
        root.querySelector('#tv_again').addEventListener('click', () => Quiz(root, place, true));
        root.querySelector('#tv_all')?.addEventListener('click', async (e) => {
            const b = e.currentTarget;
            b.disabled = true;
            try { await Save(todo); b.innerHTML = '<i class="fa-solid fa-check me-2"></i>Ismétlésben'; }
            catch (ex) { b.disabled = false; toast(navigator.onLine ? ex.message : 'A mentéshez internet kell.'); }
        });
    };
    Show();
    if (resumed) askResume(root.querySelector('.ph-q'), { where: `${i + 1}. kérdés, összesen ${qs.length}`, again: () => { dropPlace(placeId); Quiz(root, place, true); } });
}
