// Service worker: offline is megnyilik (a sajat fajlokat elmenti), es ertesitesre kattintva megnyitja az ismetlest.
const CACHE = 'lp-v64';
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

self.addEventListener('notificationclick', (e) => {
    e.notification.close();
    e.waitUntil(self.clients.matchAll({ type: 'window' }).then(list => {
        for (const c of list) { c.navigate('./#/review'); return c.focus(); }
        return self.clients.openWindow('./#/review');
    }));
});
