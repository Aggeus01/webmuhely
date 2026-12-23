// Service worker: offline is megnyilik (a sajat fajlokat elmenti), es fogadja a napi emlekeztetot.
const CACHE = 'lp-v66';
const OWN = ['./', 'index.html', 'css/app.css', 'manifest.webmanifest', 'icons/icon-192.png'];

self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(OWN)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => {
    e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// sajat fajlok: halozat elobb (no-cache: mindig ellenorzi, van-e ujabb valtozat), ha nincs net, a mentett valtozat. Supabase / API hivasokhoz nem nyulunk.
// Atmeneti szerverhiba (pl. GitHub Pages 503 egy frissites utan) eseten par masodpercen belul ujraprobalja,
// es ha akkor sem megy, a mentett valtozatot adja. Hibas valaszt (5xx/404) soha nem ment el.
const wait = ms => new Promise(r => setTimeout(r, ms));
async function fetchRetry(req) {
    let last = null;
    for (let i = 0; i < 3; i++) {
        if (i) await wait(600 * i);
        try {
            const r = await fetch(req, { cache: 'no-cache' });
            if (r.ok || r.status < 500) return r;
            last = r;
        } catch (e) { last = null; }
    }
    if (last) return last;
    throw new Error('network');
}
self.addEventListener('fetch', (e) => {
    const url = new URL(e.request.url);
    if (e.request.method !== 'GET' || url.origin !== location.origin) return;
    e.respondWith(fetchRetry(e.request).then(async r => {
        if (r.ok) {
            const copy = r.clone();
            caches.open(CACHE).then(c => c.put(e.request, copy));
            return r;
        }
        return (await caches.match(e.request)) || r;
    }).catch(async () => (await caches.match(e.request)) || Response.error()));
});

// napi emlekezteto: a szerver kuldi (supabase/functions/emlekezteto), zart oldalnal is megjon
self.addEventListener('push', (e) => {
    let m = {};
    try { m = e.data.json(); } catch (err) { /* ures uzenet */ }
    e.waitUntil(self.registration.showNotification(m.title || 'Jöhet a mai angol?', {
        body: m.body || 'Koppints a mai feladatodért.', icon: 'icons/icon-192.png', badge: 'icons/badge-96.png', tag: 'lp-napi', lang: 'hu',
    }));
});

// koppintasra a mai feladat nyilik meg (#/ma), a mar nyitott ablakban, ha van
self.addEventListener('notificationclick', (e) => {
    e.notification.close();
    const url = new URL('./#/ma', self.registration.scope).href;
    e.waitUntil((async () => {
        const open = (await self.clients.matchAll({ type: 'window' }))[0];
        if (!open) return self.clients.openWindow(url);
        await open.focus().catch(() => {});
        return open.navigate(url).catch(() => self.clients.openWindow(url));
    })());
});
