// Reels: fuggolegesen lapozhato, hangos mini-leckek (mint a rovid videok), bongeszoben animalva.
// Dramak csavarral, tipikus magyar hibak, a nap szava, kifejezesek. Minden reel vegen egy kerdes.
import * as store from '../store.js';
import { esc, toast, levelBadge } from '../ui.js';
import { setAiContext } from '../ai.js';
import { REELS } from '../data/reels.js';
import { reelFromItem } from '../teachercontent.js';
import { reelPlayer, sceneHtml, propsFor } from '../reelplayer.js';
import { stopVoice, voicesReady } from '../voice.js';
import { logActivity } from '../activity.js';
import { levelIndex } from '../modules.js';
import { LEVELS } from '../data/content.js';
import { readJson, shuffle } from '../util.js';

const SEEN = 'lp_reels_seen', LIKED = 'lp_reels_liked';
const Load = k => readJson(k) || {};
const Save = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const TYPE_HU = { drama: '🎭 Történet', mistakes: '🇭🇺 Magyar hibák', word: '💡 A nap szava', idiom: '🗣️ Kifejezés' };

let unlocked = false; // a bongeszo csak felhasznaloi erintes utan enged hangot

let opened = 0;
export async function viewReels(main, startId) {
    const mine = ++opened;
    setAiContext('Reels: rövid tanító videók');
    const user = store.currentUser();
    await voicesReady();
    // a lejatszok menet kozben is innen olvassak a beallitast
    const sound = { accent: localStorage.getItem('lp_accent') || 'GB', rate: Number(localStorage.getItem('lp_reel_rate')) || 0.9 };
    let filter = sessionStorage.getItem('lp_reel_lv') || 'auto';
    const seen = Load(SEEN), liked = Load(LIKED);
    // a tanarok altal irt reelek a kozos bankbol (jovahagyott, vagy a sajat)
    let ALL = REELS;
    try { ALL = [...REELS, ...(await store.contentListFull('reel', 200)).filter(c => c.status === 'approved' || c.created_by === user.id).map(reelFromItem)]; } catch (e) { /* nincs bank */ }
    // betoltes kozben elleptek innen (vagy ujra megnyitottak): ne irjuk felul az uj oldalt, es ne tiltsuk le a gorgetest
    if (mine !== opened || !/^#\/reels/.test(location.hash)) return;

    function List() {
        const ul = levelIndex(user.level);
        let list = ALL.filter(r => filter === 'auto' ? levelIndex(r.level) <= ul + 1 : filter === 'all' || r.level === filter);
        if (!list.length) list = ALL;
        // ujak elol, tipusok keverve
        const fresh = shuffle(list.filter(r => !seen[r.id])), old = shuffle(list.filter(r => seen[r.id]));
        const out = [...fresh, ...old];
        if (startId) { const i = out.findIndex(r => r.id === startId); if (i > 0) out.unshift(...out.splice(i, 1)); else if (i < 0) { const r = ALL.find(x => x.id === startId); if (r) out.unshift(r); } }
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

    const players = new Map();
    const NewPlayer = (sec, r) => reelPlayer(sec, r, sound, (right) => { seen[r.id] = right ? 2 : 1; Save(SEEN, seen); logActivity('reels', right ? 3 : 1); });

    function Draw(sec, r) {
        const g = r.bg || ['#343a40', '#111'];
        const vocab = String(r.vocab || '').split('\n').map(l => l.split('|')).filter(l => l[1]);
        sec.innerHTML = `<div class="lp-reel-box"><div class="lp-reel-in" style="background:linear-gradient(160deg,${g[0]},${g[1]})">
            <div class="lp-reel-scene" aria-hidden="true">${sceneHtml(propsFor(r.type === 'drama' ? (r.scenes[0] || {}).set : r.title || r.word, r.type))}</div>
            <div class="lp-reel-floor" aria-hidden="true"></div>
            <div class="lp-reel-bar"><span></span></div>
            <div class="lp-reel-head"><span class="lp-reel-type">${TYPE_HU[r.type]}</span> ${levelBadge(r.level)}</div>
            ${r.title && r.type === 'drama' ? `<div class="lp-reel-title lp-en">${esc(r.title)}</div>` : ''}
            <div class="lp-reel-stage">${r.type === 'drama' ? `<div class="lp-reel-hook">${esc(r.hook)}</div>` : ''}</div>
            <div class="lp-reel-rail">
                <button data-act="like" class="${liked[r.id] ? 'on' : ''}" title="Tetszik"><i class="fa-solid fa-heart"></i></button>
                <button data-act="play" title="Szünet / lejátszás"><i class="fa-solid fa-pause"></i></button>
                <button data-act="again" title="Újra"><i class="fa-solid fa-rotate-left"></i></button>
                <button data-act="acc" title="Akcentus">${sound.accent === 'US' ? '🇺🇸' : '🇬🇧'}</button>
                <button data-act="rate" title="Sebesség"><small>${sound.rate.toFixed(2).replace(/0$/, '')}×</small></button>
            </div>
            ${!unlocked ? '<button class="lp-reel-tap" data-act="unlock"><i class="fa-solid fa-play"></i><span>Koppints az indításhoz</span><small>Kapcsold be a hangot 🔊</small></button>' : ''}
        </div>
        <aside class="lp-reel-side">
            <div class="lp-reel-side-h">${TYPE_HU[r.type]} ${levelBadge(r.level)}</div>
            <h3 class="lp-en">${esc(r.title || r.word || '')}</h3>
            ${r.hook ? `<p class="small text-white-50">${esc(r.hook)}</p>` : ''}
            <div class="lp-reel-side-t">Felirat</div>
            <div class="lp-reel-log"></div>
            ${vocab.length ? `<div class="lp-reel-side-t">Szavak</div><div class="lp-reel-svocab">${vocab.map(([e, h]) => `<div><b class="lp-en">${esc(e)}</b> <span>${esc(h)}</span></div>`).join('')}</div>` : ''}
            <div class="small text-white-50 mt-auto pt-2"><i class="fa-solid fa-keyboard me-1"></i>↑ ↓ lapozás · szóköz: szünet</div>
        </aside></div>`;
        sec.querySelector('.lp-reel-in').addEventListener('click', e => {
            const b = e.target.closest('[data-act]');
            if (!b) return;
            const p = players.get(sec);
            const a = b.dataset.act;
            if (a === 'unlock') { unlocked = true; feed.querySelectorAll('.lp-reel-tap').forEach(x => x.remove()); p.restart(); }
            if (a === 'play') p.toggle();
            if (a === 'again') p.restart();
            if (a === 'like') { liked[r.id] = !liked[r.id]; Save(LIKED, liked); b.classList.toggle('on', !!liked[r.id]); if (liked[r.id]) toast('Elmentve a kedvencek közé ❤️'); }
            if (a === 'acc') { sound.accent = sound.accent === 'US' ? 'GB' : 'US'; localStorage.setItem('lp_accent', sound.accent); feed.querySelectorAll('[data-act=acc]').forEach(x => { x.textContent = sound.accent === 'US' ? '🇺🇸' : '🇬🇧'; }); Rebuild(sec, r); }
            if (a === 'rate') { const rs = [0.75, 0.9, 1.0, 1.1]; sound.rate = rs[(rs.indexOf(sound.rate) + 1) % rs.length] || 0.9; localStorage.setItem('lp_reel_rate', sound.rate); feed.querySelectorAll('[data-act=rate] small').forEach(x => { x.textContent = sound.rate.toFixed(2).replace(/0$/, '') + '×'; }); Rebuild(sec, r); }
        });
        players.set(sec, NewPlayer(sec, r));
    }
    function Rebuild(sec, r) { const p = players.get(sec); p.stop(); players.set(sec, NewPlayer(sec, r)); players.get(sec).restart(); }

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
