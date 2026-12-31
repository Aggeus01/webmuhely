// Új változat észrevétele a nyitva hagyott lapon: időnként megkérdezzük a szervert, mikor frissült az oldal.
// A diákot nem kérjük újratöltésre. Az új változat magától jön be a következő megnyitáskor, vagy amikor a menüben
// továbblép, de csak akkor, ha semmi nem veszhet el: nincs félbehagyott szöveg, úton lévő mentés vagy AI-válasz, vizsga, verseny.
import { fairOn } from './fairplay.js';
import { isSending } from './sending.js';
import { hasUnsaved } from './unsaved.js';

const CHECK_MS = 5 * 60e3, MIN_MS = 60e3;
let loaded = 0, last = 0, fresh = false;

// a GitHub Pages minden kozzetetelkor minden fajl idejet atirja, igy egy fajl ideje az egesz oldalet mutatja
async function PublishedAt() {
    const r = await fetch('js/app.js', { method: 'HEAD', cache: 'no-store' });
    return r.ok ? Date.parse(r.headers.get('last-modified')) || 0 : 0;
}

async function Check() {
    if (fresh || document.hidden || !navigator.onLine || Date.now() - last < MIN_MS) return;
    last = Date.now();
    const at = await PublishedAt().catch(() => 0);
    if (!loaded) loaded = at;
    else if (at > loaded) fresh = true;
}

const canReload = () => navigator.onLine && !fairOn() && !isSending() && !hasUnsaved();

export function watchNewVersion() {
    if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
    Check();
    setInterval(Check, CHECK_MS);
    window.addEventListener('hashchange', Check);
    document.addEventListener('visibilitychange', Check);
    document.addEventListener('click', (e) => {
        const a = fresh && !e.ctrlKey && !e.metaKey && !e.shiftKey && e.target.closest('.lp-nav a[href^="#/"], .lp-tabbar a[href^="#/"]');
        if (!a || !canReload()) return;     // ilyenkor sima lapozas, a kovetkezo menupontnal ujra megnezzuk
        e.preventDefault(); e.stopPropagation();
        history.pushState(null, '', a.getAttribute('href'));
        location.reload();
    }, true);
}
