// Az osszes ikon elkeszitese az icons/logo.svg rajzbol.
// Uj logo: csereld le az icons/logo.svg fajlt, majd: node tools/ikonok.mjs  (Playwright kell hozza)
// Android / aruhaz kepei egy kulon mappaba: node tools/ikonok.mjs --android <mappa>
import { createRequire } from 'node:module';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const ICONS = join(dirname(fileURLToPath(import.meta.url)), '..', 'icons');
const svg = 'data:image/svg+xml;base64,' + readFileSync(join(ICONS, 'logo.svg')).toString('base64');

// kind: feher (feher hatter), matrica (atlatszo, feher szegellyel), jel (egyszinu feher sziluett az ertesiteshez)
// fill: a rajz mekkora reszet toltse ki a kepnek; kor: a rajz a megadott aranyu korbe ferjen (kerekre vagott ikonok)
async function draw(page, { size, kind, fill = 0.94, kor = 0, type = 'png' }) {
    const url = await page.evaluate(async ({ svg, size, kind, fill, kor, type }) => {
        const img = new Image(); img.src = svg; await img.decode();
        const S = 1600, cv = (w, h = w) => Object.assign(document.createElement('canvas'), { width: w, height: h });
        const src = cv(S, Math.round(S * img.naturalHeight / img.naturalWidth)), sx = src.getContext('2d', { willReadFrequently: true });
        sx.drawImage(img, 0, 0, src.width, src.height);
        const px = sx.getImageData(0, 0, src.width, src.height), d = px.data;
        let x0 = S, y0 = S, x1 = 0, y1 = 0; const pts = [];
        for (let y = 0; y < src.height; y++) for (let x = 0; x < S; x++) if (d[(y * S + x) * 4 + 3] > 127) {
            x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
            if (x % 4 === 0 && y % 4 === 0) pts.push([x, y]);
        }
        let cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, half = Math.max(x1 - x0, y1 - y0) / 2 / fill;
        if (kor) {    // a legkisebb befoglalo kor kozepe (kozelites)
            const far = (a, b) => pts.reduce((m, p) => Math.max(m, Math.hypot(p[0] - a, p[1] - b)), 0);
            let best = far(cx, cy);
            for (let step = 64; step >= 2; step /= 2) for (let ok = true; ok;) {
                ok = false;
                for (const [a, b] of [[step, 0], [-step, 0], [0, step], [0, -step]]) { const f = far(cx + a, cy + b); if (f < best) { best = f; cx += a; cy += b; ok = true; break; } }
            }
            half = best / kor;
        }
        if (kind === 'jel') {
            for (let i = 0; i < d.length; i += 4) { const lum = (d[i] + d[i + 1] + d[i + 2]) / 3; d[i + 3] *= 1 - Math.min(1, Math.max(0, (lum - 120) / 80)); d[i] = d[i + 1] = d[i + 2] = 255; }
            sx.putImageData(px, 0, 0);
        }
        const W = Math.round(half * 2), big = cv(W), g = big.getContext('2d');
        if (kind === 'feher') { g.fillStyle = '#fff'; g.fillRect(0, 0, W, W); }
        const ox = W / 2 - cx, oy = W / 2 - cy;
        if (kind === 'matrica') {
            const w = cv(src.width, src.height), h = w.getContext('2d');
            h.drawImage(src, 0, 0); h.globalCompositeOperation = 'source-in'; h.fillStyle = '#fff'; h.fillRect(0, 0, w.width, w.height);
            const r = W * 0.013;
            for (const q of [r, r * 0.6]) for (let i = 0; i < 48; i++) g.drawImage(w, ox + q * Math.cos(i * Math.PI / 24), oy + q * Math.sin(i * Math.PI / 24));
        }
        g.drawImage(src, ox, oy);
        let cur = big;
        while (cur.width / 2 > size) { const n = cv(Math.round(cur.width / 2)); const c = n.getContext('2d'); c.imageSmoothingQuality = 'high'; c.drawImage(cur, 0, 0, n.width, n.width); cur = n; }
        const out = cv(size), o = out.getContext('2d'); o.imageSmoothingQuality = 'high'; o.drawImage(cur, 0, 0, size, size);
        return out.toDataURL('image/' + type, 0.92);
    }, { svg, size, kind, fill, kor, type });
    return Buffer.from(url.split(',')[1], 'base64');
}

const web = [
    ['icon-64.png', { size: 64, kind: 'matrica', fill: 0.97 }],
    ['logo-96.png', { size: 96, kind: 'matrica', fill: 0.97 }],
    ['logo.webp', { size: 720, kind: 'matrica', fill: 0.97, type: 'webp' }],
    ['icon-192.png', { size: 192, kind: 'feher' }],
    ['icon-512.png', { size: 512, kind: 'feher' }],
    ['maskable-512.png', { size: 512, kind: 'feher', kor: 0.82 }],
    ['badge-96.png', { size: 96, kind: 'jel', fill: 0.97 }],
];
const android = [['store_icon.png', { size: 512, kind: 'feher' }]];
for (const [dpi, k] of [['mdpi', 1], ['hdpi', 1.5], ['xhdpi', 2], ['xxhdpi', 3], ['xxxhdpi', 4]]) {
    android.push([`mipmap-${dpi}/ic_launcher.png`, { size: 48 * k, kind: 'feher' }], [`mipmap-${dpi}/ic_maskable.png`, { size: Math.round(82 * k), kind: 'feher', kor: 0.82 }],
        [`drawable-${dpi}/ic_notification_icon.png`, { size: 24 * k, kind: 'jel', fill: 0.97 }], [`drawable-${dpi}/splash.png`, { size: 300 * k, kind: 'matrica', fill: 0.9 }]);
}

const at = process.argv.indexOf('--android');
const [dir, list] = at > 0 ? [process.argv[at + 1], android] : [ICONS, web];
const browser = await chromium.launch();
const page = await browser.newPage();
for (const [name, opt] of list) {
    const file = join(dir, name);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, await draw(page, opt));
}
await browser.close();
console.log(`${list.length} kép kész: ${dir}`);
