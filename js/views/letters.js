// Szokirako (#/letters): osszekevert betukbol kell kirakni az angol szot, a magyar jelentes alapjan.
// A szavak a tematikus szotarbol jonnek (js/data/vocab), szint es tema szerint. Koronkent 10 szo, szavankent
// legfeljebb 3 csillag: minden segitseg (betu, meghallgatas) egy csillagba kerul. Az eredmeny a szotar
// ismetlesebe is beszamit, igy a nehez szavak kesobb a Szavak temankent > Esedekes ismetlesben is elojonnek.
import * as store from '../store.js';
import { esc, speak, levelBadge } from '../ui.js';
import { setAiContext, setAiVisible } from '../ai.js';
import { featureOn } from '../features.js';
import { logActivity } from '../activity.js';
import { VOCAB_GROUPS, VOCAB_TOPICS, VOCAB_LEVELS, topicById, loadTopic } from '../data/vocab/index.js';
import { SrsMark } from './vocab.js';

const ROUND = 10;
const STARS = 3;
const BEST_KEY = 'lp_letters_best';     // { szint: legtobb csillag egy teljes korben }
const SET_KEY = 'lp_letters_set';       // utoljara valasztott { level, topic }
const LEN = { A1: [3, 7], A2: [3, 8], B1: [4, 10], B2: [5, 11], C1: [5, 12], C2: [5, 13] };

const Shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const Read = (k) => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } };
const Write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* tele */ } };
const StarRow = (n) => `<span class="lp-lt-stars" role="img" aria-label="${n} csillag a ${STARS}-ból">${Array.from({ length: STARS }, (_, i) => `<i class="fa-${i < n ? 'solid' : 'regular'} fa-star"></i>`).join('')}</span>`;

// a kirakando alak: nevelo es "to" nelkul; csak egyszavas, a szinthez illo hosszusagu szo jatszhato
function Target(w) {
    const t = w.en.replace(/^(to|a|an|the) /i, '');
    if (!/^[A-Za-z][a-z]+$/.test(t)) return null;
    const [min, max] = LEN[w.level] || [3, 12];
    if (t.length < min || t.length > max || new Set(t.toLowerCase()).size < 2) return null;
    if (w.hu.toLowerCase() === t.toLowerCase()) return null;   // pl. park = park: nincs mit kitalalni
    return t.toLowerCase();
}

async function PickWords(level, topic) {
    const seen = new Set(), pool = [];
    const Add = (words) => {
        for (const w of words) {
            const t = w.level === level && Target(w);
            if (t && !seen.has(t)) { seen.add(t); pool.push({ ...w, target: t }); }
        }
    };
    if (topic) { Add(await loadTopic(topic)); return Shuffle(pool).slice(0, ROUND); }
    // vegyesen: nehany veletlen tema eleg, nem kell az egesz szotarat letolteni
    const topics = Shuffle(VOCAB_TOPICS.filter(t => t.counts[level]));
    let failed = null;
    for (let i = 0; i < topics.length && pool.length < ROUND * 4; i += 6) {
        const lists = await Promise.all(topics.slice(i, i + 6).map(t => loadTopic(t.id).catch(e => { failed = e; return []; })));
        lists.forEach(Add);
    }
    if (!pool.length && failed) throw failed;
    return Shuffle(pool).slice(0, ROUND);
}

// kor kozben nincs AI segito (verseny, nem csalunk); a kor utan visszajon, ha a felhasznalonak be van kapcsolva
function AiHelp(on) {
    const { app, mine } = store.settingsNow();
    setAiVisible(on && featureOn('ai', store.currentUser(), app, mine));
}
// a heti bajnoksag ezekbol az esemenyekbol tudja, hogy egy teljes kor elindult es veget ert
const Emit = (detail) => document.dispatchEvent(new CustomEvent('lp:game', { detail: { game: 'wordbuild', ...detail } }));

// osszekevert betuk, amelyek nem adjak ki rogton a szot
function Mix(word) {
    let a;
    do { a = Shuffle(word.split('')); } while (a.join('') === word);
    return a;
}

export async function viewLetters(main) {
    setAiContext('Szókirakó játék');
    const saved = Read(SET_KEY);
    const own = (store.currentUser() || {}).level;
    let level = [saved.level, own].find(l => VOCAB_LEVELS.includes(l)) || 'A1';
    let topic = topicById(saved.topic)?.counts[level] ? saved.topic : '';

    const Menu = () => {
        AiHelp(true);
        const best = Read(BEST_KEY);
        main.innerHTML = `<div class="lp-page lp-lt">
            <div class="lp-section-title"><i class="fa-solid fa-puzzle-piece"></i>Szókirakó</div>
            <div class="lp-box">
                <p class="mb-3">Látod a magyar jelentést és az összekevert betűket. Koppints a betűkre a jó sorrendben, és rakd ki az angol szót! Gépen gépelhetsz is.</p>
                <div class="fw-bold mb-2">Melyik szinten játszol?</div>
                <div class="lp-lt-levels">${VOCAB_LEVELS.map(l => `<button type="button" class="lp-lt-level ${l === level ? 'on' : ''}" data-l="${l}" aria-pressed="${l === level}"><b>${l}</b><small>${best[l] ? `<i class="fa-solid fa-star"></i> ${best[l]} / ${ROUND * STARS}` : 'új'}</small></button>`).join('')}</div>
                <label class="fw-bold mt-3 mb-2 d-block" for="lp_lt_topic">Miről legyenek a szavak?</label>
                <select class="form-select" id="lp_lt_topic"><option value="">🌈 Vegyesen, minden témából</option>
                    ${VOCAB_GROUPS.map(g => {
                        const items = g.items.filter(i => topicById(i.id).counts[level]);
                        return items.length ? `<optgroup label="${esc(g.group)}">${items.map(i => `<option value="${i.id}" ${i.id === topic ? 'selected' : ''}>${i.emoji} ${esc(i.name)}</option>`).join('')}</optgroup>` : '';
                    }).join('')}</select>
                <button type="button" class="btn btn-lp btn-lg w-100 mt-3" id="lp_lt_go"><i class="fa-solid fa-play me-1"></i>Kezdjük!</button>
                <div class="small text-muted mt-3">Egy kör ${ROUND} szó. Szavanként ${STARS} csillagot kapsz, minden segítség egy csillagba kerül. Rossz sorrendért nincs levonás. Játék közben az AI segítő nem elérhető.</div>
            </div></div>`;
        main.querySelectorAll('[data-l]').forEach(b => b.addEventListener('click', () => {
            level = b.dataset.l;
            if (topic && !topicById(topic).counts[level]) topic = '';
            Menu();
            main.querySelector(`[data-l="${level}"]`).focus();
        }));
        main.querySelector('#lp_lt_topic').addEventListener('change', (e) => { topic = e.target.value; });
        main.querySelector('#lp_lt_go').addEventListener('click', NewRound);
    };

    const NewRound = async () => {
        Write(SET_KEY, { level, topic });
        main.innerHTML = '<div class="lp-page lp-lt"><div class="text-muted p-4">Betűk keverése…</div></div>';
        const page = main.firstElementChild;
        let words = [], err = '';
        try { words = await PickWords(level, topic); } catch (e) { err = 'A szavak most nem tölthetők be. Próbáld újra egy kicsit később.'; }
        if (!page.isConnected) return;   // kozben masik oldalra lepett
        if (words.length < 3) {
            page.innerHTML = `<div class="lp-box"><p>${err || 'Ebben a témában ezen a szinten kevés az egyszavas szó. Válassz másik témát vagy szintet.'}</p><button type="button" class="btn btn-lp" id="lp_lt_back">Vissza</button></div>`;
            page.querySelector('#lp_lt_back').addEventListener('click', Menu);
            return;
        }
        Game(main, words, { level, full: words.length === ROUND, onMenu: Menu, onNew: NewRound });
    };

    Menu();
}

function Game(main, words, opt) {
    const { level, onMenu, onNew } = opt;
    const results = [];
    let i = 0, total = 0;
    AiHelp(false);
    if (opt.full) Emit({ phase: 'start' });
    main.innerHTML = `<div class="lp-page lp-lt">
        <div class="d-flex align-items-center justify-content-between mb-2">
            <button type="button" class="btn btn-sm btn-link text-muted p-0" id="lp_lt_quit"><i class="fa-solid fa-arrow-left me-1"></i>Kilépés</button>
            <span>${levelBadge(level)} <b id="lp_lt_n"></b></span>
            <b class="lp-lt-total"><i class="fa-solid fa-star"></i> <span id="lp_lt_sum">0</span></b>
        </div>
        <div class="progress mb-3" style="height:6px"><div class="progress-bar bg-danger" id="lp_lt_bar"></div></div>
        <div class="lp-box" id="lp_lt_box"></div></div>`;
    const page = main.firstElementChild;
    const box = page.querySelector('#lp_lt_box');
    page.querySelector('#lp_lt_quit').addEventListener('click', () => { Emit({ phase: 'stop' }); onMenu(); });

    // az aktualis szo allapota
    let w, tiles, slots, locked, hints, heard, done;

    const Load = () => {
        w = words[i];
        tiles = Mix(w.target);
        slots = Array(w.target.length).fill(null);   // melyik betu (tiles index) all az adott helyen
        locked = Array(w.target.length).fill(false); // segitsegkent berakott betu, mar nem veheto ki
        hints = 0; heard = false; done = false;
        page.querySelector('#lp_lt_n').textContent = `${i + 1} / ${words.length}`;
        page.querySelector('#lp_lt_bar').style.width = `${i / words.length * 100}%`;
        box.innerHTML = `<div class="lp-lt-q" data-noword>${w.emoji ? `<div class="lp-lt-emoji">${esc(w.emoji)}</div>` : ''}
                <div class="lp-lt-hu">${esc(w.hu)}</div>
                <div id="lp_lt_stars"></div></div>
            <div class="lp-lt-slots" id="lp_lt_slots" style="--n:${slots.length}"></div>
            <div class="lp-lt-msg" id="lp_lt_msg" aria-live="polite"></div>
            <div class="lp-lt-tiles" id="lp_lt_tiles"></div>
            <div id="lp_lt_foot"><div class="lp-lt-tools">
                <button type="button" class="btn btn-outline-secondary" data-a="hint"><i class="fa-regular fa-lightbulb"></i><span>Egy betű</span></button>
                <button type="button" class="btn btn-outline-secondary" data-a="hear"><i class="fa-solid fa-volume-high"></i><span>Kimondja</span></button>
                <button type="button" class="btn btn-outline-secondary" data-a="mix"><i class="fa-solid fa-shuffle"></i><span>Keverés</span></button>
                <button type="button" class="btn btn-outline-secondary" data-a="skip"><i class="fa-solid fa-flag"></i><span>Feladom</span></button>
            </div></div>`;
        Draw();
    };
    const Stars = () => Math.max(0, STARS - hints);
    const Draw = () => {
        box.querySelector('#lp_lt_stars').innerHTML = StarRow(Stars());
        box.querySelector('#lp_lt_slots').innerHTML = slots.map((t, p) => {
            const c = t === null ? '' : tiles[t];
            return `<button type="button" class="lp-lt-slot ${c ? 'full' : ''} ${locked[p] ? 'lock' : ''}" data-p="${p}" ${!c || locked[p] || done ? 'disabled' : ''} aria-label="${p + 1}. hely${c ? ': ' + c : ', üres'}">${c}</button>`;
        }).join('');
        box.querySelector('#lp_lt_tiles').innerHTML = done ? '' : tiles.map((c, t) =>
            `<button type="button" class="lp-lt-tile" data-t="${t}" ${slots.includes(t) ? 'disabled' : ''} aria-label="${c} betű">${c}</button>`).join('');
    };
    const Msg = (t) => { box.querySelector('#lp_lt_msg').textContent = t; };

    const Put = (t) => {
        const p = slots.indexOf(null);
        if (done || p < 0 || slots.includes(t)) return;
        slots[p] = t;
        Msg('');
        Draw(); Check();
    };
    const Take = (p) => {
        if (done || slots[p] === null || locked[p]) return;
        slots[p] = null;
        Msg('');
        Draw();
    };
    const Check = () => {
        if (slots.includes(null)) return;
        if (slots.map(t => tiles[t]).join('') === w.target) { Finish(true); return; }
        Msg('Még nem jó a sorrend. Koppints egy betűre, és visszakerül.');
        const el = box.querySelector('#lp_lt_slots');
        el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake');
    };
    // az elso rossz vagy ures helyre beteszi a jo betut
    const Hint = () => {
        const p = slots.findIndex((t, k) => t === null || tiles[t] !== w.target[k]);
        if (p < 0) return;
        let t = tiles.findIndex((c, k) => c === w.target[p] && !slots.includes(k));
        if (t < 0) {
            const from = slots.findIndex((x, k) => x !== null && tiles[x] === w.target[p] && w.target[k] !== w.target[p]);
            t = slots[from];
            slots[from] = null;
        }
        slots[p] = t;
        locked[p] = true;
        hints++;
        Msg('');
        Draw(); Check();
    };
    const Finish = (solved) => {
        done = true;
        const stars = solved ? Stars() : 0;
        total += stars;
        results.push({ w, stars });
        SrsMark(w, stars >= 2);
        slots = Shown(); locked.fill(false);
        page.querySelector('#lp_lt_sum').textContent = total;
        Draw();
        box.querySelector('#lp_lt_stars').innerHTML = StarRow(stars);
        box.querySelector('#lp_lt_slots').classList.add(solved ? 'good' : 'shown');
        Msg('');
        box.querySelector('#lp_lt_foot').innerHTML = `<div class="lp-tip"><b class="${solved ? 'text-success' : ''}">${solved ? (stars === STARS ? 'Tökéletes!' : 'Megvan!') : 'Ez volt a szó:'}</b>
            <b class="lp-en ms-1">${esc(w.en)}</b> <button type="button" class="btn btn-sm btn-link p-0" data-a="say" aria-label="Meghallgatom"><i class="fa-solid fa-volume-high"></i></button> <span class="lp-phon">${esc(w.ph)}</span>
            ${w.ex ? `<div class="small text-muted lp-en mt-1">${esc(w.ex)}</div>` : ''}</div>
            <button type="button" class="btn btn-lp btn-lg w-100 mt-3" data-a="next">${i + 1 < words.length ? 'Következő szó' : 'Eredmény'} <i class="fa-solid fa-arrow-right ms-1"></i></button>`;
        box.querySelector('[data-a="next"]').focus({ preventScroll: true });
        speak(w.en);
    };
    // a megoldas betui a helyukon (feladasnal is ezt mutatjuk)
    const Shown = () => {
        const used = new Set();
        return w.target.split('').map(c => { const t = tiles.findIndex((x, k) => x === c && !used.has(k)); used.add(t); return t; });
    };
    const Next = () => { i++; if (i < words.length) Load(); else Result(); };

    const Result = () => {
        document.removeEventListener('keydown', OnKey);
        const max = words.length * STARS;
        const best = Read(BEST_KEY);
        const record = opt.full && total > (best[level] || 0);
        if (record) { best[level] = total; Write(BEST_KEY, best); }
        logActivity('vocab', Math.max(3, results.filter(r => r.stars).length));
        const hard = results.filter(r => r.stars < 2).map(r => r.w);
        const pct = total / max;
        AiHelp(true);
        if (opt.full) Emit({ phase: 'end', pct: Math.round(pct * 100) });
        main.innerHTML = `<div class="lp-page lp-lt"><div class="lp-box">
            <div class="text-center">
                <div class="lp-lt-emoji">${pct >= 0.9 ? '🏆' : pct >= 0.6 ? '👏' : '💪'}</div>
                <div class="lp-lt-hu">${total} / ${max} csillag</div>
                <div class="text-muted">${record ? `Ez az eddigi legjobb köröd ${level} szinten!` : pct >= 0.9 ? 'Szinte hibátlan!' : pct >= 0.6 ? 'Szép munka!' : 'Gyakoroljuk még ezeket a szavakat!'}</div>
            </div>
            <div class="lp-lt-list mt-3">${results.map(r => `<div><span><b class="lp-en">${esc(r.w.en)}</b> <button type="button" class="btn btn-sm btn-link p-0" data-say="${esc(r.w.en)}" aria-label="Meghallgatom"><i class="fa-solid fa-volume-high"></i></button><small class="text-muted d-block">${esc(r.w.hu)}</small></span>${StarRow(r.stars)}</div>`).join('')}</div>
            <div class="d-grid gap-2 mt-3">
                <button type="button" class="btn btn-lp btn-lg" data-r="new">Új kör</button>
                ${hard.length ? `<button type="button" class="btn btn-outline-secondary" data-r="hard">Csak a nehezek újra (${hard.length})</button>` : ''}
                <button type="button" class="btn btn-outline-secondary" data-r="menu">Másik szint vagy téma</button>
            </div></div></div>`;
        window.scrollTo(0, 0);
        main.firstElementChild.addEventListener('click', (e) => {
            const s = e.target.closest('[data-say]');
            if (s) { speak(s.dataset.say); return; }
            const b = e.target.closest('[data-r]');
            if (!b) return;
            if (b.dataset.r === 'new') onNew();
            else if (b.dataset.r === 'menu') onMenu();
            else Game(main, Shuffle(hard), { ...opt, full: false });
        });
    };

    box.addEventListener('click', (e) => {
        const b = e.target.closest('button');
        if (!b || b.disabled) return;
        if (b.dataset.t) { Put(+b.dataset.t); return; }
        if (b.dataset.p) { Take(+b.dataset.p); return; }
        switch (b.dataset.a) {
            case 'hint': Hint(); break;
            case 'hear':   // az elso meghallgatas kerul csillagba, az ismetles nem
                if (!heard) { heard = true; hints++; Draw(); }
                speak(w.en);
                break;
            case 'mix': {
                // csak a meg szabad betuk cserelnek helyet, a mar kirakottak maradnak
                const free = tiles.map((_, t) => t).filter(t => !slots.includes(t));
                const mixed = Shuffle(free.map(t => tiles[t]));
                free.forEach((t, k) => { tiles[t] = mixed[k]; });
                Draw();
                break;
            }
            case 'skip': Finish(false); break;
            case 'say': speak(w.en); break;
            case 'next': Next(); break;
        }
    });

    // gepeles billentyuzettel; ha a jatek mar nincs a lapon, leiratkozik
    function OnKey(e) {
        if (!page.isConnected) { document.removeEventListener('keydown', OnKey); return; }
        if (done || e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
        if (e.key === 'Backspace') {
            e.preventDefault();
            for (let p = slots.length - 1; p >= 0; p--) if (slots[p] !== null && !locked[p]) { Take(p); return; }
        } else if (/^[a-z]$/i.test(e.key)) {
            const t = tiles.findIndex((c, k) => c === e.key.toLowerCase() && !slots.includes(k));
            if (t >= 0) Put(t);
        }
    }
    document.addEventListener('keydown', OnKey);
    Load();
}
