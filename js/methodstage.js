// A Londinium modszer bemutatojanak szinpada: nagy tabla, mellette (telefonon alatta) a rajzolt tanar.
// Az egesz kep a hang idejebol szamolodik: render(t). Fekvo es allo elrendezes, az atmeretezest magatol koveti.
import { createTeacher } from './teacher.js';
import { Shape } from './avatar.js';
import { SCENES, Cover, COVER_BTN, BW, BH } from './methodboard.js';
import { CHAPTERS, pieces } from './data/method.js';
import { METHOD_TIME } from './data/method_time.js';
import { CONFIG } from './config.js';

const L = METHOD_TIME.lines;
export const T = (id, i = 0) => L[id][Math.min(i, L[id].length - 1)][0];
export const Z = (id, i = 0) => L[id][Math.min(i, L[id].length - 1)][1];
export const DUR = METHOD_TIME.dur;
// a fejezetek eleje: a tabla kicsit a hang elott valt
export const STARTS = CHAPTERS.map((c, i) => (i ? T(c.lines[0][0]) - 0.45 : 0));
export const chapterAt = (t) => { let k = 0; STARTS.forEach((s, i) => { if (t >= s) k = i; }); return k; };

// minden kimondott mondat egy listaban, a szajmozgashoz es a felirathoz
export const SAID = CHAPTERS.flatMap((c, ch) => c.lines.flatMap(([id, text]) => pieces(text).map((p, i) => ({ ...p, id, ch, t0: T(id, i), t1: Z(id, i) }))));

function Layout(w, h) {
    const a = w / h, tall = a < 1.05, cw = tall ? 460 : 700, ch = tall ? 640 : 392;
    const W = Math.max(cw, ch * a), H = Math.max(ch, cw / a), ox = (W - cw) / 2, oy = (H - ch) / 2;
    return tall
        ? { tall, W, H, b: { x: ox + 8, y: Math.max(8, oy * 0.6 + 8), w: 444, h: 304, k: 0.975 }, floor: H - 58, scale: 1.62, ground: H - 12, rest: ox + 290 }
        : { tall, W, H, b: { x: ox + 14, y: oy + 14, w: 512, h: 340, k: 1.12 }, floor: H - oy - 46, scale: 1.28, ground: H - oy - 10, rest: ox + 616 };
}

// a weboldal arculata: feher fal a plakat varoskepevel, bordo padlo, feher tabla bordo keretben
const CITY = 'img/london.webp', CITY_R = 632 / 850;    // magassag / szelesseg; a hid alja a kep 80%-anal van
function Back(l, id) {
    const { W, H, b, floor } = l;
    const cw = l.tall ? W : 600, ch = cw * CITY_R, cy = floor - ch * 0.8;
    // a toronyora a tanar mellett latszik; fekvo kepen a tabla bal oldalan is van varos
    const city = x => `<image href="${CITY}" x="${x.toFixed(1)}" y="${cy.toFixed(1)}" width="${cw.toFixed(1)}" height="${ch.toFixed(1)}" preserveAspectRatio="none"/>`;
    const right = b.x + b.w;    // a tabla ket oldalan kulon kep, a tabla mogott vagjuk el
    return `<defs>
        <radialGradient id="${id}w" cx="${(l.rest / W).toFixed(2)}" cy=".5" r=".8"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#f3dfe3"/></radialGradient>
        <linearGradient id="${id}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a30f2d"/><stop offset="1" stop-color="#610313"/></linearGradient>
        <linearGradient id="${id}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fbf3f4"/></linearGradient>
        <linearGradient id="${id}r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8c1029"/><stop offset="1" stop-color="#610313"/></linearGradient>
        <radialGradient id="${id}s"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".7" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
        <clipPath id="${id}cl"><rect width="${b.x}" height="${H}"/></clipPath><clipPath id="${id}cr"><rect x="${right}" width="${W - right}" height="${H}"/></clipPath>
      </defs>
      <rect width="${W}" height="${H}" fill="url(#${id}w)"/>
      <g opacity=".5">${l.tall ? city(0) : `<g clip-path="url(#${id}cl)">${city(Math.min(0, b.x - 8 - cw * 0.34))}</g><g clip-path="url(#${id}cr)">${city(l.rest + 62 - cw * 0.87)}</g>`}</g>
      <path d="M0 ${floor + 5} Q${W * 0.3} ${floor - 9} ${W * 0.62} ${floor + 1} T${W} ${floor - 3} V${H} H0 Z" fill="#fff"/>
      <path d="M0 ${floor + 9} Q${W * 0.3} ${floor - 4} ${W * 0.62} ${floor + 5} T${W} ${floor + 2} V${H} H0 Z" fill="url(#${id}f)"/>
      <ellipse cx="${l.rest}" cy="${l.ground - 1}" rx="${46 * l.scale}" ry="${6.5 * l.scale}" fill="url(#${id}s)"/>
      <rect x="${b.x - 8}" y="${b.y - 3}" width="${b.w + 16}" height="${b.h + 18}" rx="8" fill="#3a0510" opacity=".25"/>
      <rect x="${b.x - 8}" y="${b.y - 8}" width="${b.w + 16}" height="${b.h + 16}" rx="7" fill="url(#${id}r)"/>
      <rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="2" fill="url(#${id}b)"/>
      <rect x="${b.x + 26}" y="${b.y + b.h + 2.5}" width="30" height="4" rx="2" fill="#fff"/><rect x="${b.x + 62}" y="${b.y + b.h + 2.5}" width="22" height="4" rx="2" fill="#f2b632"/><rect x="${b.x + 90}" y="${b.y + b.h + 2.5}" width="22" height="4" rx="2" fill="#5a9bdc"/>`;
}

// poster: allo kep a nyitooldalra, a tanar mosolyog es pislog
export function createStage(el, { poster = false } = {}) {
    let tch = null, l = null, cover = null, scenes = [], ping = null, lastT = 0, live = false, shown = -1;
    const id = 'ms' + Math.random().toString(36).slice(2, 7);
    const NSV = 'http://www.w3.org/2000/svg';
    function Build() {
        const w = el.clientWidth, h = el.clientHeight;
        if (!w || !h) return;
        tch?.destroy();
        l = Layout(w, h);
        tch = createTeacher(el, { stage: { W: l.W, H: l.H, back: Back(l, id), scale: l.scale, ground: l.ground, rest: l.rest } });
        const root = document.createElementNS(NSV, 'g');
        root.setAttribute('transform', `translate(${(l.b.x + (l.b.w - BW * l.b.k) / 2).toFixed(1)} ${(l.b.y + (l.b.h - BH * l.b.k) / 2).toFixed(1)}) scale(${l.b.k})`);
        tch.ext().appendChild(root);
        shown = -1;
        cover = document.createElementNS(NSV, 'g');
        root.appendChild(cover);
        Cover(cover, { name: CONFIG.APP_NAME });
        // az Inditas gomb a tabla szabadon hagyott helyere kerul (css: .mt-big)
        const [bx, by] = ToStage(...COVER_BTN);
        el.parentElement.style.setProperty('--bx', `${(bx / l.W * 100).toFixed(2)}%`); el.parentElement.style.setProperty('--by', `${(by / l.H * 100).toFixed(2)}%`); el.parentElement.style.setProperty('--bp', `${((l.b.y + l.b.h) / l.H * 100).toFixed(2)}%`);
        scenes = SCENES.map((make) => {
            const g = document.createElementNS(NSV, 'g');
            g.setAttribute('opacity', 0);
            root.appendChild(g);
            return { g, ...make(g, T, Z, { name: CONFIG.APP_NAME, logo: 'icons/logo.webp' }) };
        });
        ping = document.createElementNS(NSV, 'circle');
        ping.setAttribute('fill', 'none'); ping.setAttribute('stroke', '#a30f2d'); ping.setAttribute('stroke-width', 2.5); ping.setAttribute('opacity', 0);
        root.appendChild(ping);
        tch.enter(); tch.stand();
        tch.freeze(!live && !poster);
        render(lastT);
    }
    const ToStage = (x, y) => [l.b.x + (l.b.w - BW * l.b.k) / 2 + x * l.b.k, l.b.y + (l.b.h - BH * l.b.k) / 2 + y * l.b.k];
    function Mouth(t) {
        const s = SAID.find(p => t >= p.t0 && t < p.t1);
        if (!s || !live) { tch.quiet(); return; }
        const v = parseInt(METHOD_TIME.env[Math.floor(t * METHOD_TIME.fps)] || '0', 36) / 35;
        const [o, w] = Shape(s.text[Math.floor(s.text.length * (t - s.t0) / (s.t1 - s.t0))]);
        tch.level(v < 0.06 ? 0 : (0.35 * v + 0.65 * v * (0.35 + o)) * 0.24, w);
    }
    function render(t) {
        lastT = t;
        if (!tch) return;
        const c = chapterAt(t), k = Math.max(0, Math.min(1, (t - STARTS[c]) / 0.45));
        if (c !== shown) { scenes.forEach((s, i) => { if (i !== c) s.g.setAttribute('opacity', 0); }); shown = c; }
        // fejezetvaltaskor az elozo tabla elhalvanyul, aztan jon az uj
        if (c && k < 1) { scenes[c - 1].g.setAttribute('opacity', Math.max(0, 1 - k * 2).toFixed(2)); } else if (c) scenes[c - 1].g.setAttribute('opacity', 0);
        scenes[c].g.setAttribute('opacity', c ? Math.max(0, k * 2 - 1).toFixed(2) : 1);
        scenes[c].update(t);
        cover.setAttribute('opacity', Math.max(0, 1 - t / 0.5).toFixed(2));
        const a = !poster && scenes[c].acts.find(x => t >= x[0] && t < x[1]);
        if (a) {
            const [x, y] = ToStage(a[2], a[3]), far = Math.hypot(x - l.rest + 24, y - (l.ground - 127 * l.scale)) > 175 * l.scale;
            tch.aim({ x, y, mode: far ? 'point' : 'stick' });
            const p = (t - a[0]) / 0.7;
            ping.setAttribute('cx', a[2]); ping.setAttribute('cy', a[3]);
            ping.setAttribute('r', (4 + 20 * Math.min(1, p)).toFixed(1)); ping.setAttribute('opacity', p < 1 ? (0.8 * (1 - p)).toFixed(2) : 0);
        } else { tch.aim(null); ping.setAttribute('opacity', 0); }
        Mouth(t);
    }
    let rz = 0;
    const ro = new ResizeObserver(() => { clearTimeout(rz); rz = setTimeout(Build, l ? 120 : 0); });
    ro.observe(el);
    Build();
    // a kezirasos betu keson erkezhet: utana ujra kimerjuk a szovegeket
    document.fonts?.load?.('600 30px Caveat', 'őű').then(() => el.isConnected && Build()).catch(() => {});
    return {
        render,
        play(on) { live = on; tch?.freeze(!on && !poster); if (!on) tch?.quiet(); },
        destroy() { ro.disconnect(); clearTimeout(rz); tch?.destroy(); },
    };
}
