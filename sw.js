// Service worker: offline is megnyilik (a sajat fajlokat elmenti), es ertesitesre kattintva megnyitja az ismetlest.
const CACHE = 'lp-v34';
const OWN = ['./', 'index.html', 'css/app.css', 'manifest.webmanifest', 'icons/icon-192.png'];

self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(OWN)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => {
    e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// sajat fajlok: halozat elobb (no-cache: mindig ellenorzi, van-e ujabb valtozat), ha nincs net, a mentett valtozat. Supabase / API hivasokhoz nem nyulunk.
self.addEventListener('fetch', (e) => {
    const url = new URL(e.request.url);
    if (e.request.method !== 'GET' || url.origin !== location.origin) return;
    e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => {
        const copy = r.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
        return r;
    }).catch(() => caches.match(e.request)));
});

self.addEventListener('notificationclick', (e) => {
    e.notification.close();
    e.waitUntil(self.clients.matchAll({ type: 'window' }).then(list => {
        for (const c of list) { c.navigate('./#/review'); return c.focus(); }
        return self.clients.openWindow('./#/review');
    }));
});
