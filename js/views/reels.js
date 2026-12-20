// Reels: fuggolegesen lapozhato, hangos mini-leckek (mint a rovid videok), bongeszoben animalva.
// Dramak csavarral, tipikus magyar hibak, a nap szava, kifejezesek. Minden reel vegen egy kerdes.
import * as store from '../store.js';
import { esc, toast, levelBadge } from '../ui.js';
import { setAiContext } from '../ai.js';
import { REELS } from '../data/reels.js';
import { castVoices, say, stopVoice, voicesReady } from '../voice.js';
import { logActivity } from '../activity.js';
import { levelIndex } from '../modules.js';
import { LEVELS } from '../data/content.js';

const SEEN = 'lp_reels_seen', LIKED = 'lp_reels_liked';
const Load = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } };
const Save = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const Shuffle = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const Wait = ms => new Promise(r => setTimeout(r, ms));
const Who = n => n.replace(/_/g, ' ');
const TYPE_HU = { drama: '🎭 Történet', mistakes: '🇭🇺 Magyar hibák', word: '💡 A nap szava', idiom: '🗣️ Kifejezés' };

let unlocked = false; // a bongeszo csak felhasznaloi erintes utan enged hangot

export async function viewReels(main, startId) {
    setAiContext('Reels: rövid tanító videók');
    const user = store.currentUser();
    await voicesReady();
    let accent = localStorage.getItem('lp_accent') || 'GB';
    let rate = Number(localStorage.getItem('lp_reel_rate')) || 0.9;
    let filter = sessionStorage.getItem('lp_reel_lv') || 'auto';
    const seen = Load(SEEN), liked = Load(LIKED);

    function List() {
        const ul = levelIndex(user.level);
        let list = REELS.filter(r => filter === 'auto' ? levelIndex(r.level) <= ul + 1 : filter === 'all' || r.level === filter);
        if (!list.length) list = REELS;
        // ujak elol, tipusok keverve
        const fresh = Shuffle(list.filter(r => !seen[r.id])), old = Shuffle(list.filter(r => seen[r.id]));
        const out = [...fresh, ...old];
        if (startId) { const i = out.findIndex(r => r.id === startId); if (i > 0) out.unshift(...out.splice(i, 1)); }
        return out;
    }
    let list = List();

    main.innerHTML = `<div class="lp-reels" id="lp_reels">
        <div class="lp-reels-top"><span class="fw-bold"><i class="fa-solid fa-clapperboard me-1"></i>Reels</span>
            <select class="form-select form-select-sm" id="lp_reel_lv" aria-label="Szint">
                <option value="auto">Az én szintem</option><option value="all">Minden szint</option>${LEVELS.map(l => `<option value="${l}">${l}</option>`).join('')}</select></div>
        ${list.map((r, i) => `<section class="lp-reel" data-i="${i}" id="reel-${esc(r.id)}"></section>`).join('')}
        <section class="lp-reel lp-reel-end"><div class="lp-reel-in" style="background:linear-gradient(160deg,#343a40,#111)"><div class="lp-reel-center text-center">
            <div style="font-size:56px">🎉</div><h3 class="text-white">Mindet megnézted!</h3><p class="text-white-50">Hamarosan jönnek újak. Addig gyakorolj a napi terved szerint.</p>
            <a class="btn btn-lp" href="#/">Mai tervem</a> <button class="btn btn-outline-light" id="lp_reel_again">Elölről</button></div></div></section>
    </div>`;
    const feed = document.getElementById('lp_reels');
    const sel = document.getElementById('lp_reel_lv');
    sel.value = filter;
    sel.addEventListener('change', () => { sessionStorage.setItem('lp_reel_lv', sel.value); Cleanup(); viewReels(main); });
    document.getElementById('lp_reel_again').addEventListener('click', () => { feed.scrollTo({ top: 0, behavior: 'smooth' }); });
    // a fejlec es az also sav kozott toltse ki a kepernyot
    const Fit = () => { const nav = document.querySelector('.lp-nav'); const tab = document.getElementById('lp_tabbar'); feed.style.top = (nav ? nav.getBoundingClientRect().bottom : 0) + 'px'; feed.style.bottom = (tab && getComputedStyle(tab).display !== 'none' ? tab.offsetHeight : 0) + 'px'; };
    Fit(); window.addEventListener('resize', Fit);
    document.body.classList.add('lp-reels-on');

    // ---------- egy reel lejatszoja ----------
    const players = new Map();
    function Player(sec, r) {
        let steps = [], idx = 0, token = 0, paused = false, finished = false;
        const cast = r.type === 'drama' ? castVoices(Object.fromEntries(Object.entries(r.cast).map(([k, v]) => [k, v.g])), accent) : null;
        const stage = () => sec.querySelector('.lp-reel-stage');
        const bar = () => sec.querySelector('.lp-reel-bar span');
        const Say = (text, who) => say(text, { ...(cast && who ? cast[who] : {}), rate, accent });
        // lepesek: fuggveny, ami kirajzol es kimond; a lepesek kozott lehet megallitani
        if (r.type === 'drama') {
            for (const sc of r.scenes) {
                steps.push(async () => { stage().innerHTML = `<div class="lp-reel-set">${esc(sc.set)}</div>`; await Wait(1300); });
                for (const [who, text] of sc.lines) steps.push(async () => {
                    const narr = who === 'Narrator';
                    stage().innerHTML = `<div class="lp-reel-cast">${Object.entries(r.cast).filter(([k]) => k !== 'Narrator').map(([k, c]) => `<div class="${k === who ? 'on' : ''}"><span>${c.e}</span><small>${esc(Who(k))}</small></div>`).join('')}</div>
                        <div class="lp-reel-sub ${narr ? 'narr' : ''}">${narr ? '' : `<b>${esc(Who(who))}</b>`}<span class="lp-en">${esc(text)}</span></div>`;
                    await Say(text, who); await Wait(250);
                });
            }
            steps.push(async () => {
                stage().innerHTML = `<div class="lp-reel-twist"><div class="lp-reel-twist-h">🤯 A csavar</div><span class="lp-en">${esc(r.twist)}</span></div>`;
                await Say(r.twist, 'Narrator'); await Wait(400);
            });
        } else if (r.type === 'mistakes') {
            steps.push(async () => { stage().innerHTML = `<div class="lp-reel-set big">${esc(r.title)}</div>`; await Wait(1800); });
            r.items.forEach(([bad, good, why], k) => steps.push(async () => {
                stage().innerHTML = `<div class="lp-reel-num">${k + 1}/${r.items.length}</div><div class="lp-reel-bad">❌ <span class="lp-en">${esc(bad)}</span></div>`;
                await Wait(1600);
                stage().insertAdjacentHTML('beforeend', `<div class="lp-reel-good">✅ <span class="lp-en">${esc(good)}</span></div><div class="lp-reel-why">${esc(why)}</div>`);
                await Say(good); await Wait(1200);
            }));
        } else {
            steps.push(async () => {
                stage().innerHTML = `<div class="lp-reel-word"><div class="lp-reel-wtag">${r.type === 'word' ? 'A nap szava' : 'Kifejezés'}</div><div class="w lp-en">${esc(r.word)}</div>${r.ph ? `<div class="lp-phon">${esc(r.ph)}</div>` : ''}</div>`;
                await Say(r.word); await Wait(500);
                await say(r.word, { rate: Math.max(0.6, rate - 0.25), accent }); await Wait(300);
            });
            steps.push(async () => { stage().querySelector('.lp-reel-word').insertAdjacentHTML('beforeend', `<div class="hu">= ${esc(r.hu)}</div>`); await Wait(1600); });
            r.ex.forEach(x => steps.push(async () => {
                const old = stage().querySelector('.lp-reel-ex'); if (old) old.remove();
                stage().insertAdjacentHTML('beforeend', `<div class="lp-reel-ex lp-en">${esc(x)}</div>`);
                await Say(x); await Wait(700);
            }));
            if (r.note) steps.push(async () => { stage().insertAdjacentHTML('beforeend', `<div class="lp-reel-why">💡 ${esc(r.note)}</div>`); await Wait(2200); });
        }
        steps.push(async () => Quiz());

        function Quiz() {
            finished = true;
            let q = r.quiz;
            if (!q && r.type === 'mistakes') { const it = r.items[Math.floor(Math.random() * r.items.length)]; q = { q: 'Melyik a helyes?', o: [it[1], it[0].replace(/\s*\(=.*\)$/, '')], a: 0, en: true }; }
            if (!q) { const others = Shuffle(REELS.filter(x => (x.type === 'word' || x.type === 'idiom') && x.id !== r.id)).slice(0, 2).map(x => x.hu); q = { q: `Mit jelent: „${r.word}”?`, o: [r.hu, ...others], a: 0 }; }
            const opts = Shuffle(q.o.map((o, i) => ({ o, i })));
            stage().innerHTML = `<div class="lp-reel-quiz"><div class="lp-reel-twist-h">❓ Gyors kérdés</div><div class="qq ${r.quiz || q.en ? 'lp-en' : ''}">${esc(q.q)}</div>
                ${opts.map(x => `<button class="lp-reel-opt" data-o="${x.i}" data-noword><span>${esc(x.o)}</span></button>`).join('')}<div class="lp-reel-after"></div></div>`;
            stage().querySelectorAll('[data-o]').forEach(b => b.addEventListener('click', () => {
                const right = Number(b.dataset.o) === q.a;
                stage().querySelectorAll('[data-o]').forEach(x => { x.disabled = true; x.classList.add(Number(x.dataset.o) === q.a ? 'right' : (x === b ? 'wrong' : 'dim')); });
                if (right) say(['Great!', 'Well done!', 'Correct!', 'Nice one!'][Math.floor(Math.random() * 4)], { accent, rate: 1 });
                const vocab = String(r.vocab || '').split('\n').map(l => l.split('|')).filter(l => l[1]);
                stage().querySelector('.lp-reel-after').innerHTML = `<div class="mt-2 fw-bold">${right ? '✓ Szuper!' : '✗ Majdnem!'}</div>
                    ${vocab.length ? `<div class="lp-reel-vocab">${vocab.map(([e, h]) => `<span><b class="lp-en">${esc(e)}</b> ${esc(h)}</span>`).join('')}</div>` : ''}
                    <button class="btn btn-light btn-sm mt-2" data-next><i class="fa-solid fa-arrow-down me-1"></i>Következő</button>`;
                stage().querySelector('[data-next]').addEventListener('click', () => { const nx = sec.nextElementSibling; if (nx) nx.scrollIntoView({ behavior: 'smooth' }); });
                seen[r.id] = right ? 2 : 1; Save(SEEN, seen);
                logActivity('reels', right ? 3 : 1);
            }));
        }

        async function Run() {
            const my = ++token;
            while (idx < steps.length) {
                if (my !== token || paused) return;
                const n = idx;
                bar().style.width = Math.round(n / steps.length * 100) + '%';
                await steps[n]();
                if (my !== token || paused) return;
                idx = n + 1;
            }
            bar().style.width = '100%';
        }
        return {
            start() { if (finished && idx >= steps.length) return; paused = false; Run(); Icon(); },
            stop() { paused = true; token++; stopVoice(); Icon(); },
            toggle() { if (paused) { this.start(); } else { this.stop(); } },
            restart() { token++; stopVoice(); idx = 0; finished = false; paused = false; Run(); Icon(); },
            get paused() { return paused; },
        };
        function Icon() { const b = sec.querySelector('[data-act=play] i'); if (b) b.className = `fa-solid ${paused ? 'fa-play' : 'fa-pause'}`; }
    }

    function Draw(sec, r) {
        const g = r.bg || ['#343a40', '#111'];
        sec.innerHTML = `<div class="lp-reel-in" style="background:linear-gradient(160deg,${g[0]},${g[1]})">
            <div class="lp-reel-bar"><span></span></div>
            <div class="lp-reel-head"><span class="lp-reel-type">${TYPE_HU[r.type]}</span> ${levelBadge(r.level)}</div>
            ${r.title && r.type === 'drama' ? `<div class="lp-reel-title lp-en">${esc(r.title)}</div>` : ''}
            <div class="lp-reel-stage">${r.type === 'drama' ? `<div class="lp-reel-hook">${esc(r.hook)}</div>` : ''}</div>
            <div class="lp-reel-rail">
                <button data-act="like" class="${liked[r.id] ? 'on' : ''}" title="Tetszik"><i class="fa-solid fa-heart"></i></button>
                <button data-act="play" title="Szünet / lejátszás"><i class="fa-solid fa-pause"></i></button>
                <button data-act="again" title="Újra"><i class="fa-solid fa-rotate-left"></i></button>
                <button data-act="acc" title="Akcentus">${accent === 'US' ? '🇺🇸' : '🇬🇧'}</button>
                <button data-act="rate" title="Sebesség"><small>${rate.toFixed(2).replace(/0$/, '')}×</small></button>
            </div>
            ${!unlocked ? '<button class="lp-reel-tap" data-act="unlock"><i class="fa-solid fa-play"></i><span>Koppints az indításhoz</span><small>Kapcsold be a hangot 🔊</small></button>' : ''}
        </div>`;
        sec.querySelector('.lp-reel-in').addEventListener('click', e => {
            const b = e.target.closest('[data-act]');
            if (!b) return;
            const p = players.get(sec);
            const a = b.dataset.act;
            if (a === 'unlock') { unlocked = true; feed.querySelectorAll('.lp-reel-tap').forEach(x => x.remove()); p.restart(); }
            if (a === 'play') p.toggle();
            if (a === 'again') p.restart();
            if (a === 'like') { liked[r.id] = !liked[r.id]; Save(LIKED, liked); b.classList.toggle('on', !!liked[r.id]); if (liked[r.id]) toast('Elmentve a kedvencek közé ❤️'); }
            if (a === 'acc') { accent = accent === 'US' ? 'GB' : 'US'; localStorage.setItem('lp_accent', accent); feed.querySelectorAll('[data-act=acc]').forEach(x => { x.textContent = accent === 'US' ? '🇺🇸' : '🇬🇧'; }); Rebuild(sec, r); }
            if (a === 'rate') { const rs = [0.75, 0.9, 1.0, 1.1]; rate = rs[(rs.indexOf(rate) + 1) % rs.length] || 0.9; localStorage.setItem('lp_reel_rate', rate); feed.querySelectorAll('[data-act=rate] small').forEach(x => { x.textContent = rate.toFixed(2).replace(/0$/, '') + '×'; }); Rebuild(sec, r); }
        });
        players.set(sec, Player(sec, r));
    }
    function Rebuild(sec, r) { const p = players.get(sec); p.stop(); players.set(sec, Player(sec, r)); players.get(sec).restart(); }

    // lusta kirajzolas + automatikus lejatszas, amikor a reel kepernyore er
    let active = null;
    const io = new IntersectionObserver(entries => {
        for (const e of entries) {
            const sec = e.target;
            const i = Number(sec.dataset.i);
            if (e.isIntersecting && !sec.firstChild && list[i]) Draw(sec, list[i]);
            if (e.intersectionRatio >= 0.6 && active !== sec) {
                if (active && players.get(active)) players.get(active).stop();
                active = sec;
                const p = players.get(sec);
                if (p && unlocked) p.restart();
                // a kovetkezot elore kirajzoljuk
                const nx = sec.nextElementSibling;
                if (nx && nx.dataset.i && !nx.firstChild) Draw(nx, list[Number(nx.dataset.i)]);
            }
        }
    }, { root: feed, threshold: [0.01, 0.6] });
    feed.querySelectorAll('.lp-reel[data-i]').forEach(s => io.observe(s));

    // billentyuzet: le/fel nyil, szokoz
    const Key = e => {
        if (!document.getElementById('lp_reels')) return;
        if (e.target.closest && e.target.closest('input, textarea, select')) return;
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); const t = e.key === 'ArrowDown' ? active?.nextElementSibling : active?.previousElementSibling; if (t && t.classList.contains('lp-reel')) t.scrollIntoView({ behavior: 'smooth' }); }
        if (e.key === ' ' && active && players.get(active)) { e.preventDefault(); if (!unlocked) { unlocked = true; feed.querySelectorAll('.lp-reel-tap').forEach(x => x.remove()); players.get(active).restart(); } else players.get(active).toggle(); }
    };
    document.addEventListener('keydown', Key);
    function Cleanup() {
        stopVoice(); io.disconnect(); document.removeEventListener('keydown', Key); window.removeEventListener('resize', Fit);
        document.body.classList.remove('lp-reels-on'); window.removeEventListener('hashchange', Cleanup);
        for (const p of players.values()) p.stop();
    }
    window.addEventListener('hashchange', Cleanup);
}
