// A Londinium modszer bemutatojanak szinpada: nagy tabla, mellette (telefonon alatta) a rajzolt tanar.
// Az egesz kep a hang idejebol szamolodik: render(t). Fekvo es allo elrendezes, az atmeretezest magatol koveti.
import { createTeacher } from './teacher.js';
import { Shape } from './avatar.js';
import { SCENES, BW, BH } from './methodboard.js';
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

// londoni latkep korvonala a hatterben (sajat rajz), 900 szeles, az alja y = 0
const SKYLINE = 'M0 0 V-34 H36 V-52 H70 V-30 H96 V-60 L101 -84 L106 -60 V-30 H150 V-46 H176 V-118 H172 V-128 H176 V-140 L188 -172 L200 -140 V-128 H204 V-118 H200 V-46 H232 V-58 H262 V-36 H300 V-24 H420 V-40 H438 V-92 L444 -104 L450 -92 V-62 Q486 -34 522 -62 V-92 L528 -104 L534 -92 V-40 H552 V-24 H590 V-66 H616 V-44 H640 L668 -176 L696 -44 H716 V-70 H728 Q730 -124 746 -134 Q762 -124 764 -70 V-40 H800 V-58 H834 V-30 H900 V0 Z';

function Layout(w, h) {
    const a = w / h, tall = a < 1.05, cw = tall ? 460 : 700, ch = tall ? 640 : 392;
    const W = Math.max(cw, ch * a), H = Math.max(ch, cw / a), ox = (W - cw) / 2, oy = (H - ch) / 2;
    return tall
        ? { tall, W, H, b: { x: ox + 8, y: Math.max(8, oy * 0.6 + 8), w: 444, h: 304, k: 0.975 }, floor: H - 58, scale: 1.62, ground: H - 12, rest: ox + 290 }
        : { tall, W, H, b: { x: ox + 14, y: oy + 14, w: 512, h: 340, k: 1.12 }, floor: H - oy - 46, scale: 1.28, ground: H - oy - 10, rest: ox + 616 };
}

function Back(l, id) {
    const { W, H, b, floor } = l;
    const sk = Math.max(0.75, W / 900), sx = (W - 900 * sk) / 2;
    return `<defs>
        <linearGradient id="${id}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2026"/><stop offset="1" stop-color="#39424b"/></linearGradient>
        <radialGradient id="${id}l" cx="${(l.rest / W).toFixed(2)}" cy=".62" r=".5"><stop offset="0" stop-color="#ffe3b8" stop-opacity=".34"/><stop offset="1" stop-color="#ffe3b8" stop-opacity="0"/></radialGradient>
        <linearGradient id="${id}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a4030"/><stop offset="1" stop-color="#33241b"/></linearGradient>
        <linearGradient id="${id}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#25463a"/><stop offset=".5" stop-color="#1d3a30"/><stop offset="1" stop-color="#183128"/></linearGradient>
        <radialGradient id="${id}s"><stop offset="0" stop-color="#fff" stop-opacity=".07"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
        <linearGradient id="${id}r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a6a45"/><stop offset="1" stop-color="#5f4730"/></linearGradient>
        <clipPath id="${id}c"><rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}"/></clipPath>
      </defs>
      <rect width="${W}" height="${H}" fill="url(#${id}w)"/>
      <path d="${SKYLINE}" transform="translate(${sx.toFixed(1)} ${floor}) scale(${sk.toFixed(3)} ${(sk * (l.tall ? 1.25 : 1)).toFixed(3)})" fill="#7d1b20" opacity=".5"/>
      <rect width="${W}" height="${H}" fill="url(#${id}l)"/>
      <rect y="${floor}" width="${W}" height="${H - floor}" fill="url(#${id}f)"/><rect y="${floor}" width="${W}" height="2.5" fill="#7a5a43"/>
      <rect x="${b.x - 8}" y="${b.y - 4}" width="${b.w + 16}" height="${b.h + 18}" rx="6" fill="#000" opacity=".35"/>
      <rect x="${b.x - 8}" y="${b.y - 8}" width="${b.w + 16}" height="${b.h + 16}" rx="5" fill="url(#${id}r)"/>
      <rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" fill="url(#${id}b)"/>
      <g clip-path="url(#${id}c)"><ellipse cx="${b.x + b.w * 0.3}" cy="${b.y + b.h * 0.35}" rx="${b.w * 0.4}" ry="${b.h * 0.3}" fill="url(#${id}s)"/><ellipse cx="${b.x + b.w * 0.75}" cy="${b.y + b.h * 0.7}" rx="${b.w * 0.35}" ry="${b.h * 0.3}" fill="url(#${id}s)"/></g>
      <rect x="${b.x + 26}" y="${b.y + b.h + 4}" width="34" height="4" rx="2" fill="#f5f2ea"/><rect x="${b.x + 66}" y="${b.y + b.h + 4}" width="18" height="4" rx="2" fill="#e2343a"/>`;
}

// poster: allo kep a nyitooldalra, a tanar mosolyog es pislog
export function createStage(el, { poster = false } = {}) {
    let tch = null, l = null, scenes = [], ping = null, lastT = 0, live = false, shown = -1;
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
        scenes = SCENES.map((make) => {
            const g = document.createElementNS(NSV, 'g');
            g.setAttribute('opacity', 0);
            root.appendChild(g);
            return { g, ...make(g, T, Z, { name: CONFIG.APP_NAME, logo: 'icons/logo.webp' }) };
        });
        ping = document.createElementNS(NSV, 'circle');
        ping.setAttribute('fill', 'none'); ping.setAttribute('stroke', '#fff'); ping.setAttribute('stroke-width', 2.5); ping.setAttribute('opacity', 0);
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
