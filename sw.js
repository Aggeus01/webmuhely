// Service worker: offline is megnyilik (a sajat fajlokat elmenti), es fogadja a napi emlekeztetot.
const CACHE = 'lp-v164';
const OWN = ['./', 'index.html', 'css/app.css', 'css/travel.css', 'css/quick.css', 'css/londinium.css', 'fonts/open-sans-normal.woff2', 'fonts/open-sans-ext-normal.woff2', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/logo-96.png'];

// a kulso stiluslapok es betuk (rogzitett verziok): net nelkul is rendesen nezzen ki az oldal
const CDN = ['https://cdn.jsdelivr.net/npm/bootstrap@', 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/'];
// az utazos mondatok net nelkul is kellenek, akkor is, ha meg sosem nyitottak meg
const TRAVEL = ['js/views/travel.js', 'js/data/travel.js', ...'airport hotel restaurant directions transport train tickets travel travelproblems carrental doctor pharmacy police emergency inshop payments beach tourism'.split(' ').map(t => `js/data/vocab/t/${t}.js`)];

self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then(c => c.addAll([...OWN, ...TRAVEL])).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => {
    e.waitUntil((async () => {
        // a regi mentesbol atvesszuk, ami az ujban meg nincs: frissites utan is megnyiljon net nelkul
        const now = await caches.open(CACHE);
        for (const k of (await caches.keys()).filter(x => x !== CACHE)) {
            const old = await caches.open(k);
            for (const req of await old.keys()) if (!(await now.match(req))) await now.put(req, await old.match(req));
            await caches.delete(k);
        }
        await self.clients.claim();
    })());
});

// sajat fajlok: halozat elobb (no-cache: mindig ellenorzi, van-e ujabb valtozat), ha nincs net, a mentett valtozat. Supabase / API hivasokhoz nem nyulunk.
// Atmeneti szerverhiba (pl. GitHub Pages 503 egy frissites utan) eseten par masodpercen belul ujraprobalja,
// es ha akkor sem megy, a mentett valtozatot adja. Hibas valaszt (5xx/404) soha nem ment el.
const wait = ms => new Promise(r => setTimeout(r, ms));
async function fetchRetry(req) {
    let last = null;
    if (self.navigator.onLine === false) throw new Error('network');    // nincs net: rogton a mentett valtozat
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
    if (e.request.method === 'GET' && CDN.some(u => e.request.url.startsWith(u))) {
        e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(r => {
            if (r.ok || r.type === 'opaque') { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
            return r;
        })));
        return;
    }
    // a hangfajlt a bongeszo reszletekben keri: ahhoz nem nyulunk
    if (e.request.method !== 'GET' || url.origin !== location.origin || e.request.headers.has('range')) return;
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
        actions: [{ action: 'quick', title: 'Csak 5 percem van' }],
    }));
});

// koppintasra a mai feladat nyilik meg (#/ma), a gombra egy 5 perces kor; a mar nyitott ablakban, ha van
self.addEventListener('notificationclick', (e) => {
    e.notification.close();
    const url = new URL(e.action === 'quick' ? './#/quick/5' : './#/ma', self.registration.scope).href;
    e.waitUntil((async () => {
        const open = (await self.clients.matchAll({ type: 'window' }))[0];
        if (!open) return self.clients.openWindow(url);
        await open.focus().catch(() => {});
        return open.navigate(url).catch(() => self.clients.openWindow(url));
    })());
});
