// A Londinium modszer bemutatoja (#/method): teljes kepernyos, felmondott eloadas nagy tablaval, belepes nelkul is.
// A nyitooldalon (previewMethod) kicsiben, nemitva, felirattal magatol megy; kattintasra ez a nagy oldal nyilik meg, hanggal, az elejetol, vagy onnan, ahol legutobb abbahagyta.
// A hang elore elkeszitett fajl, nem a bongeszo felolvasoja; a kep a hang idejet koveti.
import * as store from '../store.js';
import { esc } from '../ui.js';
import { CONFIG } from '../config.js';
import { CHAPTERS } from '../data/method.js';
import { METHOD_TIME } from '../data/method_time.js';
import { createStage, T, STARTS, DUR, SAID, chapterAt } from '../methodstage.js';
import { dropPlace, keepPlace, savedPlace } from '../resume.js';

// egy kozos hangelem: a nyitooldal gombja mar a koppintaskor elinditja, kulonben az iPhone nem engedne megszolalni
let audio = null, armed = false;
function Sound() {
    if (!audio) { audio = new Audio(); audio.preload = 'auto'; audio.src = METHOD_TIME.file; }
    return audio;
}
// hol hagyta abba (mp); az elso par es az utolso par masodperc nem szamit
const StartAt = () => { const t = savedPlace('method') || 0; return t > 8 && t < DUR - 8 ? t : 0; };
export function armMethod() {
    const a = Sound();
    armed = true;
    a.currentTime = StartAt();
    a.play().catch(() => { armed = false; });
}
const Clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export async function viewMethod(main) {
    const a = Sound(), user = store.currentUser();
    const from = StartAt();
    const go = user ? ['#/', 'Tovább a kezdőlapra'] : ['#/login', 'Kezdjük! Belépés, regisztráció'];
    main.innerHTML = `<section class="mt" aria-label="A ${esc(CONFIG.APP_NAME)} módszer bemutatása">
        <header class="mt-top"><b>A ${esc(CONFIG.APP_NAME)} módszer</b><span class="mt-ch" aria-live="polite"></span>
            <a class="mt-x" href="#/" title="Bezárás" aria-label="Bezárás"><i class="fa-solid fa-xmark"></i></a></header>
        <div class="mt-stage"><div class="mt-svg"></div>${from ? '<div class="mt-resume" role="status"><span>Örülök, hogy visszajöttél! 😃 Innen folytatjuk.</span><button type="button" class="btn btn-light">Az elejéről</button></div>' : ''}
            <button class="mt-big" type="button"><i class="fa-solid fa-play"></i><span>Indítás</span></button>
            <div class="mt-end" hidden><h2>Értsd meg a rendszert!</h2><p>A nyelvtani leckék is erre a módszerre épülnek.</p>
                <a class="btn btn-light btn-lg fw-bold" href="${go[0]}">${go[1]}</a><button class="btn btn-outline-light" type="button" data-a="again"><i class="fa-solid fa-rotate-left me-2"></i>Megnézem újra</button><small>A bemutató hangja mesterséges intelligenciával készült.</small></div>
        </div>
        <div class="mt-cap" lang="hu"></div>
        <footer class="mt-ctl">
            <button type="button" data-a="play" aria-label="Lejátszás"><i class="fa-solid fa-play"></i></button>
            <div class="mt-bar">${CHAPTERS.map((c, i) => `<button type="button" data-c="${i}" style="flex:${((STARTS[i + 1] ?? DUR) - STARTS[i]).toFixed(1)}" title="${esc(c.title)}" aria-label="${i + 1}. fejezet: ${esc(c.title)}"><i></i></button>`).join('')}</div>
            <span class="mt-time"></span>
            <button type="button" data-a="cap" aria-label="Felirat" title="Felirat"><i class="fa-solid fa-closed-captioning"></i></button>
            <button type="button" data-a="full" aria-label="Teljes képernyő" title="Teljes képernyő"><i class="fa-solid fa-expand"></i></button>
        </footer></section>`;
    const root = main.querySelector('.mt'), $ = s => root.querySelector(s);
    const stage = createStage($('.mt-svg'));
    const bars = [...root.querySelectorAll('.mt-bar button')], cap = $('.mt-cap'), big = $('.mt-big'), end = $('.mt-end'), playBtn = $('[data-a=play]');
    document.body.classList.add('mt-on');
    let closed = false, playing = false, over = false, wait = 0, t = from, base = from, stamp = 0, said = null, ch = -1, sec = -1;
    let capOn = localStorage.getItem('lp_method_cap') !== '0';

    const Keep = () => { if (t > 8 && !over) keepPlace('method', Math.floor(t)); };
    // a hang ideje csak lassan frissul: ket frissites kozott az oraval simitjuk
    const Now = () => {
        if (!playing) return t;
        const n = performance.now(), c = a.currentTime, est = base + (n - stamp) / 1000;
        if (a.paused || a.readyState < 3) { base = c; stamp = n; return c; }
        if (Math.abs(est - c) > 0.18) { base = c; stamp = n; return c; }
        return est;
    };
    function Draw() {
        stage.render(t);
        const c = chapterAt(t);
        if (c !== ch) { ch = c; $('.mt-ch').textContent = `${c + 1}/${CHAPTERS.length} · ${CHAPTERS[c].title}`; bars.forEach((b, i) => b.classList.toggle('on', i === c)); }
        bars.forEach((b, i) => { const e = STARTS[i + 1] ?? DUR; b.firstChild.style.transform = `scaleX(${Math.max(0, Math.min(1, (t - STARTS[i]) / (e - STARTS[i]))).toFixed(3)})`; });
        if (Math.floor(t) !== sec) { sec = Math.floor(t); if (playing && sec % 15 === 0) Keep(); $('.mt-time').textContent = `${Clock(t)} / ${Clock(DUR)}`; if (playing) document.dispatchEvent(new CustomEvent('lp:alive')); }
        const s = capOn ? SAID.filter(p => t >= p.t0 - 0.05).pop() : null, live = s && t < s.t1 + 0.9 ? s : null;
        if (live !== said) { said = live; cap.innerHTML = live ? `<span class="${live.lang}" ${live.lang === 'en' ? 'lang="en"' : ''}>${esc(live.text)}</span>` : ''; }
    }
    function Ui() {
        playBtn.innerHTML = `<i class="fa-solid fa-${playing ? 'pause' : 'play'}"></i>`;
        playBtn.setAttribute('aria-label', playing ? 'Szünet' : 'Lejátszás');
        big.hidden = playing || over; big.classList.toggle('is-paused', t > 0.5); big.querySelector('span').textContent = t > 0.5 ? 'Folytatás' : 'Indítás';
        end.hidden = !over;
        root.classList.toggle('cap-off', !capOn);
        $('[data-a=cap]').classList.toggle('on', capOn);
        stage.play(playing);
    }
    function Loop() {
        if (!root.isConnected) return Close();
        if (playing) { t = Math.min(DUR, Now()); Draw(); }
        requestAnimationFrame(Loop);
    }
    async function Play() {
        if (over) { over = false; t = 0; }
        if (Math.abs(a.currentTime - t) > 0.3) a.currentTime = t;
        big.hidden = true; end.hidden = true;
        clearTimeout(wait); wait = setTimeout(() => { cap.innerHTML = '<span>Töltődik a hang…</span>'; said = null; }, 500);
        try { await a.play(); } catch (e) {
            clearTimeout(wait); cap.textContent = ''; playing = false; Ui();
            if (e.name !== 'NotAllowedError' && e.name !== 'AbortError') cap.textContent = 'A hang most nem töltődött be. Nézd meg az internetet, és indítsd újra.';
            return;
        }
        clearTimeout(wait); cap.textContent = ''; said = null;
        if (closed) { a.pause(); return; }
        base = a.currentTime; stamp = performance.now(); playing = true; Ui();
    }
    function Pause() { t = Now(); playing = false; a.pause(); Keep(); Ui(); }
    function Seek(to) { t = Math.max(0, Math.min(DUR - 0.05, to)); over = false; a.currentTime = t; base = t; stamp = performance.now(); Draw(); if (playing) Ui(); else Play(); }
    const Toggle = () => (playing ? Pause() : Play());
    const Ended = () => { dropPlace('method'); t = DUR; playing = false; over = true; Draw(); Ui(); };
    // ha a rendszer allitja meg (hivas, masik app), a kep is alljon meg
    const Paused = () => { if (playing && !a.ended) { t = a.currentTime; playing = false; Ui(); } };
    const Keys = (e) => {
        if (e.target.closest('button, a') && (e.key === ' ' || e.key === 'Enter')) return;
        if (e.key === ' ') { e.preventDefault(); Toggle(); }
        else if (e.key === 'ArrowRight') Seek(t + 5); else if (e.key === 'ArrowLeft') Seek(t - 5);
        else if (e.key === 'Escape' && !document.fullscreenElement) location.hash = '#/';
    };
    const Hidden = () => { if (document.hidden && playing) Pause(); };
    function Close() {
        if (closed) return;
        if (playing) t = Now();
        Keep();
        closed = true; clearTimeout(wait); playing = false; armed = false; a.pause(); stage.destroy();
        document.body.classList.remove('mt-on');
        document.removeEventListener('keydown', Keys); document.removeEventListener('visibilitychange', Hidden); window.removeEventListener('hashchange', Close);
        a.removeEventListener('ended', Ended); a.removeEventListener('pause', Paused);
        if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    }
    document.addEventListener('keydown', Keys); document.addEventListener('visibilitychange', Hidden); window.addEventListener('hashchange', Close);
    a.addEventListener('ended', Ended); a.addEventListener('pause', Paused);

    playBtn.addEventListener('click', Toggle); big.addEventListener('click', Play);
    $('.mt-svg').addEventListener('click', Toggle);
    $('[data-a=again]').addEventListener('click', Play);
    $('[data-a=cap]').addEventListener('click', () => { capOn = !capOn; localStorage.setItem('lp_method_cap', capOn ? '1' : '0'); Ui(); Draw(); });
    const full = $('[data-a=full]');
    if (!root.requestFullscreen) full.remove();
    else full.addEventListener('click', () => (document.fullscreenElement ? document.exitFullscreen() : root.requestFullscreen()).catch(() => {}));
    bars.forEach((b, i) => b.addEventListener('click', (e) => {
        const r = b.getBoundingClientRect(), e1 = STARTS[i + 1] ?? DUR;
        // egerrel a sav barmely pontjara, billentyuvel a fejezet elejere
        Seek(e.detail ? STARTS[i] + (e1 - STARTS[i]) * (e.clientX - r.left) / r.width * (matchMedia('(pointer:coarse)').matches ? 0 : 1) : STARTS[i]);
    }));
    const hello = $('.mt-resume');
    if (hello) {
        hello.querySelector('button').addEventListener('click', () => { hello.remove(); Seek(0); });
        setTimeout(() => hello.remove(), 12000);
    }
    Draw(); Ui(); requestAnimationFrame(Loop);
    if (armed) Play();
}

// kicsi, nemitott elozetes a nyitooldal plakatjan; az egesz kep egy gomb
export function previewMethod(box) {
    box.innerHTML = `<a class="mt-in" href="#/method" aria-label="A ${esc(CONFIG.APP_NAME)} módszer bemutatásának indítása nagyban, hanggal">
        <span class="mt-stage"><span class="mt-svg"></span><span class="mt-cap" lang="hu" aria-hidden="true"></span></span>
        <span class="mt-go"><i class="fa-solid fa-play"></i>Nézd meg a módszert!</span></a>`;
    const root = box.firstElementChild, cap = root.querySelector('.mt-cap');
    const stage = createStage(root.querySelector('.mt-svg'));
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let t = T('c4') + 0.6, last = 0, said = null;    // nem ures tablaval indul
    const Draw = () => {
        stage.render(t);
        const s = SAID.filter(p => t >= p.t0 - 0.05).pop(), live = s && t < s.t1 + 0.9 ? s : null;
        if (live !== said) { said = live; cap.innerHTML = live ? `<span class="${live.lang}">${esc(live.text)}</span>` : ''; }
    };
    const Loop = (n) => {
        if (!root.isConnected) { stage.destroy(); return; }
        if (last) { t += Math.min(0.1, (n - last) / 1000); if (t >= DUR) t = 0; Draw(); }
        last = n;
        requestAnimationFrame(Loop);
    };
    // a hangnak mar a koppintaskor el kell indulnia, kulonben az iPhone nem engedi
    root.addEventListener('click', armMethod);
    Draw();
    if (!still) { stage.play(true); requestAnimationFrame(Loop); }
}
