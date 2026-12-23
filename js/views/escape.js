// Szabaduloszoba (#/escape): rajzolt szoba, ahol a nyomok, feliratok es zarak angol feladatok.
// Ez a fajl a jatekmotor: szoba kirajzolasa, taska, jegyzetfuzet, segitseg, mentes, zarokepernyo.
// Egy szoba kulon fajl a js/escape/ mappaban (rajz, targyak, rejtvenyek); uj szoba = uj fajl + egy sor a ROOMS-ban.
import * as store from '../store.js';
import { esc, toast, levelBadge } from '../ui.js';
import { setAiContext, setAiVisible } from '../ai.js';
import { lookupWord, setLocalWords } from '../data/words.js';
import { phoneticHu } from '../phonetic.js';
import { COMMON } from '../escape/common.js';
import { castVoices, say, stopVoice, voicesReady } from '../voice.js';

export const ROOMS = [
    { id: 'study', level: 'A1', title: "Grandpa's Study", hu: 'Nagypapa dolgozószobája', minutes: '10–15', text: 'Az ajtó zárva, a kulcs valahol a szobában van. Nagypapa angol üzeneteket hagyott neked. Olvasd el őket, keress, és juss ki!', load: () => import('../escape/study.js') },
    { id: 'cafe', level: 'A2', title: "Rosa's Kitchen", hu: 'Bezárva a kávézó konyhájában', minutes: '12–18', text: 'Elaludtál a konyhában, és Rosa rád zárta a kávézót. A kódot csak a papagája tudja, ő viszont sütiért beszél.', load: () => import('../escape/cafe.js') },
    { id: 'train', level: 'B1', title: 'The Night Train', hu: 'Bezárva egy hálókocsiban', minutes: '15–20', text: 'Rossz fülkében ébredsz, és kívülről rád zárták az ajtót. Egy nyomozónő hagyott neked segítséget, de nem könnyítette meg a dolgod.', load: () => import('../escape/train.js') },
    { id: 'lab', level: 'B2', title: "The Inventor's Lab", hu: 'Egy eltűnt feltaláló laborja', minutes: '15–25', text: 'A vihar elvitte az áramot, és a vasajtó rád zárult. Indítsd újra a gépet, de előbb derítsd ki, ki lopta el a mikroszkóp lencséjét.', load: () => import('../escape/lab.js') },
    { id: 'manor', level: 'C1', title: 'The Manor Library', hu: 'Egy különc lord könyvtára', minutes: '20–30', text: 'Az öreg lord csak akkor enged ki, ha kideríted, ki örökli a kastélyt. Itt senki sem azt mondja, amit gondol: olvass a sorok között!', load: () => import('../escape/manor.js') },
];

const Load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
const Store = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* tele van vagy tiltott */ } };
const Uid = () => (store.currentUser() || {}).id || '-';
const SaveKey = id => `lp_escape_${Uid()}_${id}`;
const BestKey = id => `lp_escape_best_${Uid()}_${id}`;
const Time = ms => { const s = Math.floor(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const Stars = score => (score >= 85 ? 3 : score >= 60 ? 2 : 1);
const StarRow = n => [1, 2, 3].map(i => `<i class="fa-${i <= n ? 'solid' : 'regular'} fa-star"></i>`).join('');

// ---------- rovid hangok, hangfajl nelkul ----------
let audio = null;
const TUNES = { tap: [[330, 0, .05]], get: [[523, 0, .09], [784, .09, .16]], open: [[294, 0, .1], [392, .1, .1], [587, .2, .22]], wrong: [[196, 0, .12], [156, .12, .2]], win: [[523, 0, .14], [659, .14, .14], [784, .28, .14], [1047, .42, .45]] };
function Sound(name) {
    if (localStorage.getItem('lp_escape_mute')) return;
    try {
        audio = audio || new (window.AudioContext || window.webkitAudioContext)();
        if (audio.state === 'suspended') audio.resume();
        for (const [hz, at, len] of TUNES[name] || []) {
            const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + at;
            o.type = name === 'wrong' ? 'square' : 'triangle'; o.frequency.value = hz;
            g.gain.setValueAtTime(name === 'wrong' ? .03 : .09, t); g.gain.exponentialRampToValueAtTime(.0001, t + len);
            o.connect(g).connect(audio.destination); o.start(t); o.stop(t + len);
        }
    } catch (e) { /* hang nelkul is jatszhato */ }
}

export async function viewEscape(main, roomId) {
    const info = ROOMS.find(r => r.id === roomId);
    if (!info) return List(main);
    const room = (await info.load()).default;
    setLocalWords(room.vocab + COMMON);
    Play(main, info, room);
}

function List(main) {
    setAiContext('Szabadulószoba: angol nyomozós játék');
    main.innerHTML = `<div class="lp-page"><div class="lp-section-title"><i class="fa-solid fa-key"></i>Szabadulószoba</div>
        <p class="text-muted">Be vagy zárva egy szobába, és minden nyom angolul van. Koppints a tárgyakra, olvass, gondolkodj, és találd meg a kiutat.</p>
        <div class="esc-list">${ROOMS.map(r => {
            const best = Load(BestKey(r.id), null), open = Load(SaveKey(r.id), null);
            return `<a class="esc-card" href="#/escape/${r.id}"><span class="esc-card-art"><i class="fa-solid fa-door-closed"></i></span><span class="esc-card-body">
                <span class="d-flex align-items-center gap-2">${levelBadge(r.level)}<span class="small text-muted">kb. ${r.minutes} perc</span></span>
                <b lang="en">${esc(r.title)}</b><span class="esc-card-hu">${esc(r.hu)}</span><span class="small">${esc(r.text)}</span>
                ${best ? `<span class="esc-stars">${StarRow(Stars(best.score))}<small>legjobb idő: ${Time(best.ms)}</small></span>` : ''}
                <span class="btn btn-lp mt-1">${open ? 'Folytatom' : best ? 'Újra játszom' : 'Belépek a szobába'}</span></span></a>`;
        }).join('')}</div></div>`;
}

// a jatekok kozos esemenye (heti bajnoksag figyeli): start indulaskor, end csak kijutaskor
const GameEvent = d => document.dispatchEvent(new CustomEvent('lp:game', { detail: { game: 'escape', ...d } }));

function Fresh() { return { f: {}, items: [], notes: [], hints: {}, wrong: 0, ms: 0 }; }

function Play(main, info, room) {
    setAiContext('Szabadulószoba: ne áruld el a megoldást, csak kis segítséget adj.');
    setAiVisible(false); // a sarokban levo gomb a taskat takarna; itt a jatek sajat segitsege van, es az AI csalas volna
    const saved = Load(SaveKey(info.id), null);
    const s = saved || Fresh();
    let caption = '', cast = {}, last = null;
    voicesReady().then(() => { cast = castVoices(room.voices || {}, localStorage.getItem('lp_accent') || 'GB'); });

    main.innerHTML = `<div class="esc-game" id="esc" data-noai>
        <div class="esc-top"><a href="#/escape" class="esc-ic" aria-label="Kilépés a szobából"><i class="fa-solid fa-arrow-left"></i></a>
            <div class="esc-name"><b lang="en">${esc(info.title)}</b><span id="esc_time">0:00</span></div>
            <button class="esc-ic" data-go="mute" aria-label="Hang ki vagy be"></button>
            <button class="esc-tool" data-go="notes"><i class="fa-solid fa-book"></i><span>Jegyzetek</span><em id="esc_nn"></em></button>
            <button class="esc-tool" data-go="hint"><i class="fa-regular fa-lightbulb"></i><span>Segítség</span></button></div>
        <div class="esc-stage" id="esc_stage"><div class="esc-scroll" id="esc_scroll" data-noword>${room.scene()}</div>
            <button class="esc-pan l" data-pan="-1" aria-label="Balra"><i class="fa-solid fa-chevron-left"></i></button>
            <button class="esc-pan r" data-pan="1" aria-label="Jobbra"><i class="fa-solid fa-chevron-right"></i></button>
            <button class="esc-lampon" data-go="light">Turn on the lamp</button></div>
        <div class="esc-cap" aria-live="polite"><button class="esc-ic" data-go="saycap" aria-label="Felolvasás"><i class="fa-solid fa-volume-high"></i></button><p id="esc_cap" lang="en"></p></div>
        <div class="esc-bag" id="esc_bag"></div>
        <div class="esc-panel" id="esc_panel" hidden><div class="esc-sheet" role="dialog" aria-modal="true" aria-labelledby="esc_ptitle"><div class="esc-phead"><h3 id="esc_ptitle" lang="en"></h3><button class="btn-close" data-go="close" aria-label="Bezárás"></button></div><div class="esc-pbody" id="esc_pbody"></div></div></div>
    </div>`;
    const el = id => document.getElementById(id);
    const root = el('esc'), svg = root.querySelector('svg.esc-svg'), scroll = el('esc_scroll'), panel = el('esc_panel');

    const Save = () => Store(SaveKey(info.id), s);
    const g = {
        s, root, svg,
        has: id => s.items.includes(id),
        flag: (k, v = true) => { s.f[k] = v; Save(); Draw(); },
        add: id => { if (!s.items.includes(id)) s.items.push(id); Save(); Draw(); Sound('get'); },
        drop: id => { s.items = s.items.filter(x => x !== id); Save(); Draw(); },
        note: id => { if (!s.notes.includes(id)) { s.notes.push(id); Save(); Draw(); } },
        wrong: text => { s.wrong++; Save(); Sound('wrong'); if (text) g.cap(text); },
        cap: text => { caption = text; el('esc_cap').textContent = text; },
        sound: Sound,
        read: id => { const n = room.notes[id]; stopVoice(); say(n.lines.join(' '), { ...(cast[n.who] || {}), rate: room.rate || .85 }); },
        close: Close,
        // felugro reszlet: title angol cim, html a tartalom, on(body) az esemenyek bekotese
        panel(title, html, on) {
            last = last || document.activeElement;
            el('esc_ptitle').textContent = title;
            const old = el('esc_pbody'), body = old.cloneNode(false); // az elozo panel esemenyei ne maradjanak rajta
            old.replaceWith(body);
            body.innerHTML = html;
            panel.hidden = false;
            body.scrollTop = 0;
            panel.querySelector('.btn-close').focus({ preventScroll: true });
            if (on) on(body);
        },
        // egy angol uzenet papiron, felolvaso gombbal
        paper: id => { const n = room.notes[id]; return `<div class="esc-paper ${n.cls || ''}" lang="en"><button class="esc-ic" data-read="${id}" aria-label="Felolvasás"><i class="fa-solid fa-volume-high"></i></button>${n.lines.map(l => `<p>${esc(l)}</p>`).join('')}</div>`; },
        // "mit hasznalsz?" gombok a taskaban levo targyakkal
        useBar: () => (s.items.length ? `<div class="esc-use"><span lang="en">What can you use?</span>${s.items.map(i => `<button data-use="${i}">${room.items[i].svg}<span>${esc(room.items[i].name)}</span></button>`).join('')}</div>` : '<div class="esc-use"><span lang="en">Your bag is empty.</span></div>'),
        finish: Finish,
    };

    function Draw() {
        for (const k of [...svg.classList]) if (k.startsWith('is-')) svg.classList.remove(k);
        for (const [k, v] of Object.entries(s.f)) if (v) svg.classList.add('is-' + k);
        root.classList.toggle('dark', !!s.f.dark);
        el('esc_nn').textContent = s.notes.length || '';
        el('esc_bag').innerHTML = s.items.length
            ? s.items.map(i => `<button data-item="${i}">${room.items[i].svg}<span>${esc(room.items[i].name)}</span></button>`).join('')
            : '<span class="esc-empty">A táskád még üres. Amit találsz, ide kerül.</span>';
        root.querySelector('[data-go="mute"]').innerHTML = `<i class="fa-solid ${localStorage.getItem('lp_escape_mute') ? 'fa-volume-xmark' : 'fa-music'}"></i>`;
    }

    function Close() {
        if (panel.hidden) return;
        panel.hidden = true; stopVoice();
        if (last && last.isConnected) last.focus({ preventScroll: true });
        last = null;
    }

    function Notes() {
        g.panel('Notebook', s.notes.length ? s.notes.map(n => g.paper(n)).join('') : '<p>Még nincs jegyzeted. Amit elolvasol a szobában, ide kerül, és bármikor újra megnézheted.</p>');
    }

    // Segitseg harom lepcsoben: melyik targyat nezd, magyarazat magyarul, megoldas
    function Hint() {
        const step = room.step(g), h = room.hints[step];
        const n = s.hints[step] || 0;
        const labels = ['Hol keressek?', 'Magyarul kérem', 'Mutasd a megoldást'];
        g.panel('Help', `${h.text.slice(0, n).map((t, i) => `<div class="esc-hint"><b>${labels[i]}</b><p>${esc(t)}</p></div>`).join('')}
            ${n < 3 ? `<button class="btn btn-lp" data-hint>${labels[n]}</button><p class="small text-muted mt-2 mb-0">Minden segítség levon egy kicsit a pontszámból.</p>` : ''}`, body => {
            const b = body.querySelector('[data-hint]');
            if (b) b.onclick = () => { s.hints[step] = n + 1; Save(); Hint(); Flash(h.at); };
        });
    }
    function Flash(id) {
        const t = svg.querySelector(`[data-h="${id}"]`); if (!t) return;
        t.classList.add('esc-flash'); setTimeout(() => t.classList.remove('esc-flash'), 6000);
        const b = t.getBoundingClientRect(), v = scroll.getBoundingClientRect();
        scroll.scrollBy({ left: b.left + b.width / 2 - v.left - v.width / 2, behavior: 'smooth' });
    }

    async function Finish() {
        const hints = Object.values(s.hints).reduce((a, b) => a + b, 0);
        const score = Math.max(40, 100 - hints * 6 - s.wrong * 3);
        const best = Load(BestKey(info.id), null);
        if (!best || score > best.score || (score === best.score && s.ms < best.ms)) Store(BestKey(info.id), { score, ms: s.ms });
        try { localStorage.removeItem(SaveKey(info.id)); } catch (e) { /* */ }
        clearInterval(tick);
        Sound('win');
        GameEvent({ phase: 'end', pct: score });
        const words = room.words.map(w => { const x = lookupWord(w); return { word: w, hu: (x && x.hu) || '', ph: (x && x.ph) || phoneticHu(w).phon }; });
        root.classList.add('done');
        g.panel('You are free!', `<div class="esc-win">${room.ending}<div class="esc-stars big">${StarRow(Stars(score))}</div>
            <p><b>Kijutottál!</b> Idő: ${Time(s.ms)}, segítség: ${hints}, tévedés: ${s.wrong}.</p></div>
            <h4>Szavak a szobából</h4><div class="esc-words">${words.map(w => `<div><b lang="en" class="lp-en">${esc(w.word)}</b><span class="lp-phon">${esc(w.ph)}</span><span>${esc(w.hu)}</span></div>`).join('')}</div>
            <div class="d-flex flex-wrap gap-2 mt-3"><button class="btn btn-lp" data-all>Mind a szószedetembe</button><button class="btn btn-outline-secondary" data-again>Újra játszom</button><a class="btn btn-outline-secondary" href="#/escape">Vissza a szobákhoz</a></div>`, body => {
            body.querySelector('[data-again]').onclick = () => Play(main, info, room);
            body.querySelector('[data-all]').onclick = async e => {
                e.currentTarget.disabled = true;
                try {
                    for (const w of words) await store.glossaryAdd({ word: w.word, meaning: w.hu, phonetic: w.ph, example: '', source: '#/escape/' + info.id });
                    toast('Bekerültek a szószedetbe.');
                    document.dispatchEvent(new CustomEvent('lp:glossary-changed'));
                } catch (err) { toast('Hiba: ' + err.message); }
            };
        });
        try { await store.progressSet('esc-' + info.id, score); } catch (e) { /* offline: a jatek attol meg kesz */ }
    }

    // ---------- esemenyek ----------
    const Hit = id => { if (s.f.dark) return; Sound('tap'); room.tap(id, g); };
    svg.addEventListener('click', e => { const t = e.target.closest('[data-h]'); if (t) Hit(t.dataset.h); });
    svg.addEventListener('keydown', e => { const t = e.target.closest('[data-h]'); if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); Hit(t.dataset.h); } });
    root.addEventListener('click', e => {
        if (e.target === panel && !root.classList.contains('done')) { Close(); return; }
        const b = e.target.closest('button'); if (!b) return;
        if (b.dataset.pan) scroll.scrollBy({ left: b.dataset.pan * scroll.clientWidth * .6, behavior: 'smooth' });
        if (b.dataset.item) room.item(b.dataset.item, g);
        if (b.dataset.read) g.read(b.dataset.read);
        const go = b.dataset.go;
        if (go === 'close') { if (root.classList.contains('done')) location.hash = '#/escape'; else Close(); }
        if (go === 'notes') Notes();
        if (go === 'hint') Hint();
        if (go === 'light') { g.flag('dark', false); Sound('tap'); g.cap('The lamp is on again.'); }
        if (go === 'saycap' && caption) { stopVoice(); say(caption, { rate: .85 }); }
        if (go === 'mute') { if (localStorage.getItem('lp_escape_mute')) localStorage.removeItem('lp_escape_mute'); else localStorage.setItem('lp_escape_mute', '1'); Draw(); }
    });
    root.addEventListener('keydown', e => { if (e.key === 'Escape' && !root.classList.contains('done')) Close(); });

    // sotetben az elemlampa fenye az egeret / az ujjat koveti, a kep szelenel a szoba tovabbgordul
    const Beam = e => {
        if (!s.f.dark) return;
        const v = scroll.getBoundingClientRect();
        if (e.pointerType === 'touch') { if (e.clientX > v.right - 50) scroll.scrollLeft += 14; else if (e.clientX < v.left + 50) scroll.scrollLeft -= 14; }
        const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
        room.beam(p.x, p.y, g);
    };
    scroll.addEventListener('pointermove', Beam);
    scroll.addEventListener('pointerdown', Beam);

    let lastTick = Date.now();
    const tick = setInterval(() => {
        if (!root.isConnected) { clearInterval(tick); stopVoice(); if (!el('esc')) setLocalWords(); return; }
        const now = Date.now(), d = now - lastTick; lastTick = now;
        if (!document.hidden && d < 5000) s.ms += d;
        el('esc_time').textContent = Time(s.ms);
        if (Math.floor(s.ms / 5000) !== Math.floor((s.ms - d) / 5000)) Save();
    }, 1000);

    GameEvent({ phase: 'start' });
    Draw();
    el('esc_time').textContent = Time(s.ms);
    requestAnimationFrame(() => { scroll.scrollLeft = (scroll.scrollWidth - scroll.clientWidth) * .55; });
    g.cap(saved ? 'Welcome back! The door is still locked.' : room.start);
    if (!saved) g.panel(info.title, `<div class="esc-intro">${room.ending}<p lang="en">${esc(room.intro)}</p></div>
        <ul class="esc-how"><li>Koppints a tárgyakra a szobában.${window.innerWidth < 900 ? ' Húzd oldalra a képet, így látod az egészet.' : ''}</li><li>Ha egy angol szót nem értesz, koppints rá, és megjelenik a jelentése.</li><li>Ha elakadsz, ott a Segítség gomb.</li></ul>
        <button class="btn btn-lp" data-start>Kezdjük!</button>`, body => { body.querySelector('[data-start]').onclick = Close; });
}
