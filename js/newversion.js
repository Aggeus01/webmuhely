// Uj valtozat eszrevetele a nyitva hagyott lapon: idonkent megkerdezzuk a szervert, mikor frissult az oldal.
// Ha frissult, a kovetkezo menupontra kattintas ujratolt, es egy kis sav is szol. Verseny es probavizsga kozben nem zavarunk.
import { fairOn } from './fairplay.js';

const CHECK_MS = 5 * 60e3, MIN_MS = 60e3;
let loaded = 0, last = 0, fresh = false, closed = false;

// a GitHub Pages minden kozzetetelkor minden fajl idejet atirja, igy egy fajl ideje az egesz oldalet mutatja
async function PublishedAt() {
    const r = await fetch('js/app.js', { method: 'HEAD', cache: 'no-store' });
    return r.ok ? Date.parse(r.headers.get('last-modified')) || 0 : 0;
}

async function Check() {
    if (document.hidden || !navigator.onLine) return;
    if (!fresh && Date.now() - last > MIN_MS) {
        last = Date.now();
        const at = await PublishedAt().catch(() => 0);
        if (!loaded) loaded = at;
        else if (at > loaded) fresh = true;
    }
    if (fresh) ShowBar();
}

function ShowBar() {
    if (closed || fairOn() || document.getElementById('lp_newver')) return;
    const bar = document.createElement('div');
    bar.id = 'lp_newver';
    bar.className = 'lp-newver';
    bar.setAttribute('role', 'status');
    bar.innerHTML = `<span>Frissült az oldal.</span><button type="button" class="btn btn-sm btn-light" data-reload>Betöltöm</button>
        <button type="button" class="btn-close btn-close-white" aria-label="Később"></button>`;
    bar.querySelector('[data-reload]').addEventListener('click', () => location.reload());
    bar.querySelector('.btn-close').addEventListener('click', () => { closed = true; bar.remove(); });
    document.body.append(bar);
}

export function watchNewVersion() {
    if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
    Check();
    setInterval(Check, CHECK_MS);
    window.addEventListener('hashchange', Check);
    document.addEventListener('visibilitychange', Check);
    document.addEventListener('click', (e) => {
        const a = fresh && !e.ctrlKey && !e.metaKey && !e.shiftKey && e.target.closest('.lp-nav a[href^="#/"], .lp-tabbar a[href^="#/"]');
        if (!a) return;
        e.preventDefault(); e.stopPropagation();
        history.pushState(null, '', a.getAttribute('href'));
        location.reload();
    }, true);
}
