// Mesekonyv-szeru, sajat rajzolasu illusztraciok es boritok a Konyvtarhoz.
// Minden kep kodbol keszul (SVG), igy nincs kepfajl, nincs koltseg, es azonnal betolt.
// scene('night forest house moon figure') -> 800x450-es jelenet; cover(book) -> 400x600-as borito.
// Szavak: napszak (day, dusk, night, storm, snow, fog), helyszin (forest, hills, mountains, sea, lake, river,
// island, village, city, house, castle, lighthouse, pier, field, road, snowfield; belso: room, attic, cave,
// lab, office, court, kitchen, hotel, church), targyak (moon, sun, stars, rain, lightning, birds, bats, dragon,
// egg, bell, ghost, piano, boat, fire, figure, figures, child, car, map, peach, candle, key, fountain, tower,
// sheep, dog, crown, rock, sword, screen, chair, door, window, jar, book, lamp, waterfall).

const W = 800, H = 450;
const hash = s => { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const f = n => Math.round(n * 10) / 10;

const PAL = {
    day:   { sky: ['#7cc0ff', '#e3f3ff'], far: '#9cc7b4', mid: '#6fae7f', near: '#4c8a5c', ground: '#3f7650', light: '#fff6c9', ink: '#24372b', win: '#bfe3ff', water: ['#4aa3d8', '#1f6e9c'] },
    dusk:  { sky: ['#5b3f8c', '#ffb37a'], far: '#a7708b', mid: '#7c5277', near: '#523a5c', ground: '#3d2c47', light: '#ffd27a', ink: '#2a1d33', win: '#ffd27a', water: ['#c2779a', '#5a3b6b'] },
    night: { sky: ['#071328', '#1f3a66'], far: '#22385c', mid: '#1a2c4a', near: '#122039', ground: '#0d182b', light: '#ffe08a', ink: '#050b16', win: '#ffd76a', water: ['#1b3358', '#0a1730'] },
    storm: { sky: ['#2c3440', '#6b7685'], far: '#56616e', mid: '#434d59', near: '#333c47', ground: '#28303a', light: '#dfe7f2', ink: '#161b22', win: '#f2d58a', water: ['#4b5d6e', '#25323f'] },
    snow:  { sky: ['#a9bdd6', '#eef3f9'], far: '#d7e1ec', mid: '#c3d0df', near: '#ffffff', ground: '#f4f7fb', light: '#ffffff', ink: '#41546b', win: '#ffd98a', water: ['#9fb8cf', '#6f8aa5'] },
    fog:   { sky: ['#8d969e', '#d6dadd'], far: '#b9bfc4', mid: '#9ea6ad', near: '#7d868e', ground: '#656e76', light: '#f1f1e6', ink: '#3b4249', win: '#f0d48a', water: ['#8d9aa5', '#5d6a75'] },
};
const INDOOR = ['room', 'attic', 'cave', 'lab', 'office', 'court', 'kitchen', 'hotel', 'church'];

// ---------- alap rajzelemek ----------
const ridge = (r, y, amp, col, rough = 6, op = 1) => {
    let d = `M0 ${H}L0 ${f(y)}`;
    const n = 12, ph = r() * 6, ph2 = r() * 6;
    for (let i = 1; i <= n; i++) { const x = i * W / n; d += `L${f(x)} ${f(y - amp * (0.55 + 0.45 * Math.sin(i * 0.9 + ph)) - rough * Math.sin(i * 2.7 + ph2))}`; }
    return `<path d="${d}L${W} ${H}Z" fill="${col}" opacity="${op}"/>`;
};
const peaks = (r, y, col, cap) => {
    let s = '';
    for (let i = 0; i < 5; i++) {
        const x = -60 + i * 190 + r() * 60, h = 120 + r() * 90, w = 150 + r() * 80;
        s += `<path d="M${f(x - w / 2)} ${y}L${f(x)} ${f(y - h)}L${f(x + w / 2)} ${y}Z" fill="${col}"/>`;
        if (cap) s += `<path d="M${f(x - w * 0.14)} ${f(y - h * 0.72)}L${f(x)} ${f(y - h)}L${f(x + w * 0.14)} ${f(y - h * 0.72)}L${f(x + w * 0.05)} ${f(y - h * 0.66)}L${f(x - w * 0.04)} ${f(y - h * 0.74)}Z" fill="${cap}"/>`;
    }
    return s;
};
const pine = (x, y, s, c) => `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s * 100) / 100})"><rect x="-3" y="-8" width="6" height="12" fill="${c}"/><path d="M0 -70L18 -36H9L24 -10H-24L-9 -36H-18Z" fill="${c}"/></g>`;
const oak = (x, y, s, c, c2) => `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s * 100) / 100})"><rect x="-4" y="-22" width="8" height="24" fill="${c2 || c}"/><circle cx="0" cy="-40" r="24" fill="${c}"/><circle cx="-16" cy="-30" r="16" fill="${c}"/><circle cx="16" cy="-30" r="16" fill="${c}"/></g>`;
const forest = (r, y, col, n, smin, smax, kind) => {
    let s = '';
    for (let i = 0; i < n; i++) { const x = (i + r() * 0.8) * W / n, sc = smin + r() * (smax - smin); s += (kind === 'oak' || (kind !== 'pine' && r() < 0.35)) ? oak(x, y + r() * 8, sc, col) : pine(x, y + r() * 8, sc, col); }
    return s;
};
const house = (x, y, w, h, wall, roof, win, opt = {}) => {
    const rh = h * 0.55;
    let s = `<rect x="${f(x)}" y="${f(y - h)}" width="${f(w)}" height="${f(h)}" fill="${wall}"/>`;
    s += `<path d="M${f(x - w * 0.08)} ${f(y - h)}L${f(x + w / 2)} ${f(y - h - rh)}L${f(x + w * 1.08)} ${f(y - h)}Z" fill="${roof}"/>`;
    if (opt.chimney) s += `<rect x="${f(x + w * 0.7)}" y="${f(y - h - rh * 0.8)}" width="${f(w * 0.1)}" height="${f(rh * 0.5)}" fill="${roof}"/>`;
    const ww = w * 0.18, wh = h * 0.26;
    s += `<rect x="${f(x + w * 0.14)}" y="${f(y - h * 0.72)}" width="${f(ww)}" height="${f(wh)}" fill="${win}"/><rect x="${f(x + w * 0.68)}" y="${f(y - h * 0.72)}" width="${f(ww)}" height="${f(wh)}" fill="${win}"/>`;
    s += `<rect x="${f(x + w * 0.42)}" y="${f(y - h * 0.5)}" width="${f(w * 0.16)}" height="${f(h * 0.5)}" fill="${roof}" opacity=".85"/>`;
    if (opt.attic) s += `<circle cx="${f(x + w / 2)}" cy="${f(y - h - rh * 0.4)}" r="${f(w * 0.07)}" fill="${win}"/>`;
    return s;
};
const person = (x, y, s, c, opt = {}) => `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s * 100) / 100})">
    <circle cx="0" cy="-62" r="10" fill="${c}"/>${opt.hat ? `<rect x="-13" y="-73" width="26" height="4" fill="${c}"/><rect x="-8" y="-84" width="16" height="12" fill="${c}"/>` : ''}
    ${opt.scarf ? `<path d="M-11 -66Q0 -82 11 -66L13 -56H-13Z" fill="${c}"/>` : ''}
    <path d="M-13 -48Q0 -54 13 -48L${opt.dress ? '19 0H-19' : '9 -12L10 0H3L0 -14L-3 0H-10L-9 -12'}Z" fill="${c}"/>
    <path d="M-13 -47L-18 -22M13 -47L18 -22" stroke="${c}" stroke-width="6" stroke-linecap="round"/>${opt.lamp ? `<circle cx="20" cy="-20" r="5" fill="#ffe08a"/><circle cx="20" cy="-20" r="16" fill="#ffe08a" opacity=".25"/>` : ''}</g>`;
const moon = (x, y, r0, c) => `<circle cx="${x}" cy="${y}" r="${r0 * 2.2}" fill="${c}" opacity=".12"/><circle cx="${x}" cy="${y}" r="${r0}" fill="${c}"/><circle cx="${x - r0 * 0.3}" cy="${y - r0 * 0.2}" r="${r0 * 0.18}" fill="#000" opacity=".06"/><circle cx="${x + r0 * 0.35}" cy="${y + r0 * 0.3}" r="${r0 * 0.12}" fill="#000" opacity=".06"/>`;
const sun = (x, y, r0, c) => `<circle cx="${x}" cy="${y}" r="${r0 * 2}" fill="${c}" opacity=".25"/><circle cx="${x}" cy="${y}" r="${r0}" fill="${c}"/>`;
const stars = (r, n, maxY) => { let s = ''; for (let i = 0; i < n; i++) s += `<circle cx="${f(r() * W)}" cy="${f(r() * maxY)}" r="${f(0.6 + r() * 1.6)}" fill="#fff" opacity="${f(0.4 + r() * 0.6)}"/>`; return s; };
const water = (y, pal, r, id) => {
    let s = `<rect x="0" y="${y}" width="${W}" height="${H - y}" fill="url(#${id}w)"/>`;
    for (let i = 0; i < 14; i++) { const wy = y + 8 + r() * (H - y - 10), wx = r() * W, wl = 30 + r() * 70; s += `<path d="M${f(wx)} ${f(wy)}q${f(wl / 4)} -4 ${f(wl / 2)} 0t${f(wl / 2)} 0" stroke="#fff" stroke-opacity=".28" fill="none" stroke-width="2"/>`; }
    return s;
};

// ---------- targyak ----------
const ITEMS = {
    dragon: (p, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${p.dragon || '#2f6f5e'}"><path d="M-80 10Q-40 -10 0 0Q40 8 70 -10Q90 -24 110 -18L96 -8Q80 0 70 6Q40 30 0 26Q-40 24 -80 10Z"/><path d="M-10 0L-60 -80L-20 -40L-5 -90L10 -40L40 -70L25 2Z" opacity=".85"/><circle cx="104" cy="-17" r="2.5" fill="#ffd76a"/><path d="M-80 10Q-120 20 -140 0Q-120 30 -84 22Z"/></g>`,
    egg: (p, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="60" ry="40" fill="#7fd1ff" opacity=".25"/><ellipse cx="0" cy="-4" rx="20" ry="27" fill="#5aa9e6"/><path d="M-12 -14l6 6 5 -8 6 8 6 -6" stroke="#cdeeff" stroke-width="2.5" fill="none"/><ellipse cx="-7" cy="-14" rx="4" ry="7" fill="#fff" opacity=".5"/></g>`,
    bell: (p, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-6 -86h12v10h-12z" fill="#6b4a22"/><path d="M0 -78C-28 -78 -34 -50 -36 -20C-38 6 -50 14 -56 20H56C50 14 38 6 36 -20C34 -50 28 -78 0 -78Z" fill="#b8863b"/><path d="M-56 20H56V28H-56Z" fill="#8a6128"/><circle cx="0" cy="34" r="8" fill="#8a6128"/><path d="M-22 -56C-26 -36 -26 -10 -34 8" stroke="#f0cf8a" stroke-width="5" fill="none" opacity=".6"/></g>`,
    ghost: (p, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" opacity=".85"><path d="M-26 0V-50C-26 -76 26 -76 26 -50V0L17 -8L8 0L0 -8L-8 0L-17 -8Z" fill="#eef3ff"/><circle cx="-9" cy="-48" r="4" fill="#1b2433"/><circle cx="9" cy="-48" r="4" fill="#1b2433"/><ellipse cx="0" cy="-34" rx="4" ry="6" fill="#1b2433"/></g>`,
    piano: (p, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-60" y="-70" width="120" height="70" rx="4" fill="#1a1a1f"/><rect x="-60" y="-34" width="120" height="10" fill="#f5f2ea"/>${Array.from({ length: 11 }, (_, i) => `<rect x="${-56 + i * 11}" y="-34" width="5" height="6" fill="#1a1a1f"/>`).join('')}<rect x="-54" y="0" width="6" height="16" fill="#1a1a1f"/><rect x="48" y="0" width="6" height="16" fill="#1a1a1f"/></g>`,
    boat: (p, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-50 0H50L36 18H-36Z" fill="#7a4a2a"/><path d="M0 0V-70L40 -6Z" fill="#f4efe4"/><path d="M-2 0V-60L-34 -6Z" fill="#e2d6c2"/></g>`,
    fire: (p, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-16" r="50" fill="#ffb347" opacity=".18"/><path d="M-22 0L22 0M-18 4L18 -4" stroke="#5b3a1e" stroke-width="7" stroke-linecap="round"/><path d="M0 -40C14 -24 16 -10 0 0C-16 -10 -12 -24 0 -40Z" fill="#ff7a2e"/><path d="M0 -24C7 -14 6 -6 0 0C-6 -6 -6 -14 0 -24Z" fill="#ffd35a"/></g>`,
    figure: (p, x, y, s) => person(x, y, s, p.ink),
    child: (p, x, y, s) => person(x, y, s * 0.72, p.ink),
    figures: (p, x, y, s) => person(x - 26 * s, y, s, p.ink) + person(x + 26 * s, y, s * 0.92, p.ink, { dress: true }),
    lampfigure: (p, x, y, s) => person(x, y, s, p.ink, { lamp: true }),
    oldwoman: (p, x, y, s) => person(x, y, s * 0.85, p.ink, { scarf: true, dress: true }),
    hatman: (p, x, y, s) => person(x, y, s, p.ink, { hat: true }),
    car: (p, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-60 0V-20Q-58 -30 -40 -32L-26 -50H26L44 -32Q60 -30 62 -20V0Z" fill="${p.ink}"/><circle cx="-34" cy="0" r="11" fill="#111"/><circle cx="36" cy="0" r="11" fill="#111"/><path d="M62 -18L220 -50V20Z" fill="${p.light}" opacity=".25"/><circle cx="60" cy="-18" r="4" fill="${p.light}"/></g>`,
    map: (p, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s}) rotate(-6)"><path d="M-70 -46L-24 -40L24 -48L70 -42V46L24 40L-24 48L-70 42Z" fill="#efe0b9" stroke="#b49b62" stroke-width="2"/><path d="M-50 20Q-20 -10 0 10T50 -24" stroke="#8a5a2b" stroke-width="3" stroke-dasharray="6 6" fill="none"/><path d="M44 -32l10 10M54 -32l-10 10" stroke="#b02a2a" stroke-width="4"/></g>`,
    peach: (p, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="0" r="22" fill="#ffa36c"/><path d="M0 -20Q-6 0 0 20" stroke="#e27a4b" stroke-width="3" fill="none"/><path d="M2 -22Q16 -34 26 -24Q14 -18 2 -22Z" fill="#5d9c4a"/></g>`,
    candle: (p, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-46" r="34" fill="#ffd77a" opacity=".2"/><rect x="-7" y="-34" width="14" height="34" fill="#f4ecd8"/><path d="M0 -50C6 -42 6 -38 0 -34C-6 -38 -6 -42 0 -50Z" fill="#ffb02e"/></g>`,
    key: (p, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="#d6a640" stroke-width="7"><circle cx="-24" cy="0" r="14"/><path d="M-10 0H40M28 0V12M38 0V10"/></g>`,
    jar: (p, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-20" y="-50" width="40" height="50" rx="8" fill="#7b2d4a"/><rect x="-22" y="-58" width="44" height="10" fill="#d9c7a2"/><rect x="-12" y="-34" width="24" height="16" fill="#f3e9cf"/></g>`,
    book: (p, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -6Q-30 -20 -60 -10V30Q-30 20 0 34Q30 20 60 30V-10Q30 -20 0 -6Z" fill="#f6efe0" stroke="#9c845a" stroke-width="2"/><path d="M0 -6V34" stroke="#9c845a" stroke-width="2"/></g>`,
    lamp: (p, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-30" r="60" fill="#ffe08a" opacity=".15"/><path d="M-18 -40H18L10 -60H-10Z" fill="#c9a25b"/><rect x="-2" y="-40" width="4" height="40" fill="#555"/><circle cx="0" cy="-38" r="6" fill="#ffe08a"/></g>`,
    crown: (p, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 0V-30L-15 -14L0 -36L15 -14L30 -30V0Z" fill="#e3b341"/></g>`,
    sword: (p, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s}) rotate(-30)"><rect x="-3" y="-90" width="6" height="80" fill="#d7dde5"/><rect x="-16" y="-12" width="32" height="6" fill="#8a6128"/><rect x="-3" y="-6" width="6" height="18" fill="#5b3a1e"/></g>`,
    sheep: (p, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="-16" rx="22" ry="14" fill="#f4f1ea"/><circle cx="22" cy="-20" r="7" fill="#333"/><rect x="-14" y="-4" width="4" height="10" fill="#333"/><rect x="10" y="-4" width="4" height="10" fill="#333"/></g>`,
    dog: (p, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${p.ink}"><ellipse cx="0" cy="-18" rx="22" ry="10"/><circle cx="24" cy="-28" r="9"/><path d="M28 -34l8 -6 -2 10z"/><rect x="-16" y="-12" width="5" height="14"/><rect x="12" y="-12" width="5" height="14"/><path d="M-22 -20Q-34 -30 -30 -38" stroke="${p.ink}" stroke-width="4" fill="none"/></g>`,
    chair: (p, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 -20H40L30 0H-30Z" fill="#e8edf2"/><path d="M30 -20L50 -80H64L46 -20Z" fill="#e8edf2"/><rect x="-4" y="0" width="8" height="30" fill="#9aa5b1"/><rect x="-30" y="30" width="60" height="6" fill="#9aa5b1"/><path d="M52 -82Q70 -96 86 -82" stroke="#5ac8fa" stroke-width="4" fill="none"/></g>`,
    screen: (p, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-50" y="-70" width="100" height="62" rx="4" fill="#0e1a2b"/><rect x="-44" y="-64" width="88" height="50" fill="#1e4b7a"/><rect x="-36" y="-56" width="50" height="5" fill="#7fd1ff"/><rect x="-36" y="-46" width="70" height="4" fill="#7fd1ff" opacity=".6"/><rect x="-36" y="-38" width="40" height="4" fill="#7fd1ff" opacity=".6"/><rect x="-6" y="-8" width="12" height="8" fill="#0e1a2b"/></g>`,
    fountain: (p, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-4 0Q-8 -120 0 -200Q8 -120 4 0Z" fill="#fff" opacity=".85"/><path d="M0 -200Q-30 -160 -40 -80M0 -200Q30 -160 40 -80" stroke="#fff" stroke-opacity=".5" stroke-width="4" fill="none"/></g>`,
    tower: (p, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${p.ink}"><rect x="-16" y="-120" width="32" height="120"/><path d="M-22 -120L0 -170L22 -120Z"/><rect x="-6" y="-100" width="12" height="16" fill="${p.win}"/></g>`,
    rock: (p, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-140 0Q-150 -60 -100 -80Q-60 -110 0 -96Q60 -104 100 -70Q140 -50 130 0Z" fill="#9a9a92"/><path d="M-96 -62Q-80 -74 -60 -68M-70 -40Q-56 -34 -40 -40M-20 -60Q-30 -40 -14 -30" stroke="#6d6d66" stroke-width="5" fill="none"/><path d="M-100 -80L-92 -104L-84 -82L-74 -108L-66 -84L-56 -102L-52 -82" fill="#7f7f78"/></g>`,
    waterfall: (p, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-60 -120Q-70 -60 -50 0H60Q70 -60 60 -120Z" fill="#7c7f84"/><path d="M-14 -110V0H14V-110Z" fill="#cfefff" opacity=".9"/><ellipse cx="0" cy="4" rx="50" ry="10" fill="#cfefff" opacity=".7"/></g>`,
    door: (p, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-28" y="-110" width="56" height="110" fill="#6b7280"/><rect x="-22" y="-104" width="44" height="104" fill="#4b5563"/><rect x="34" y="-64" width="12" height="18" rx="2" fill="#111"/><circle cx="40" cy="-55" r="3" fill="#22c55e"/></g>`,
    stall: (p, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-70" y="-40" width="140" height="40" fill="#8a5a2b"/><path d="M-80 -90H80L70 -60H-70Z" fill="#e74c3c"/>${[-60, -20, 20, 60].map(v => `<path d="M${v - 10} -90H${v + 10}L${v + 8} -60H${v - 8}Z" fill="#fff"/>`).join('')}<rect x="-68" y="-60" width="4" height="22" fill="#5b3a1e"/><rect x="64" y="-60" width="4" height="22" fill="#5b3a1e"/><circle cx="-40" cy="-46" r="8" fill="#f39c12"/><circle cx="-22" cy="-46" r="8" fill="#e67e22"/><circle cx="10" cy="-46" r="8" fill="#27ae60"/><rect x="30" y="-56" width="26" height="16" fill="#f1c40f"/></g>`,
    hive: (p, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-26" y="-60" width="52" height="60" fill="#e6b54a"/><path d="M-26 -40H26M-26 -20H26" stroke="#b5862b" stroke-width="3"/><path d="M-32 -60H32L0 -80Z" fill="#9c6b2e"/>${[[34, -70], [44, -56], [-40, -66]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="3" fill="#222"/><ellipse cx="${a}" cy="${b - 3}" rx="3" ry="2" fill="#fff" opacity=".8"/>`).join('')}</g>`,
    cage: (p, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-70" y="-90" width="140" height="90" fill="${p.ink}" opacity=".25"/>${Array.from({ length: 8 }, (_, i) => `<rect x="${-70 + i * 20}" y="-90" width="4" height="90" fill="#555"/>`).join('')}<rect x="-74" y="-94" width="148" height="8" fill="#444"/><rect x="-74" y="-4" width="148" height="8" fill="#444"/><path d="M-20 -30Q0 -60 30 -40Q20 -20 -20 -30Z" fill="#5aa9e6"/></g>`,
    ship: (p, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-90 0H90L74 26H-80Z" fill="#2f3e4e"/><rect x="-50" y="-28" width="90" height="28" fill="#f1f1ee"/><rect x="-30" y="-50" width="40" height="22" fill="#f1f1ee"/><rect x="0" y="-70" width="12" height="20" fill="#c0392b"/>${[-42, -26, -10, 6, 22].map(v => `<rect x="${v}" y="-20" width="8" height="8" fill="${p.win}"/>`).join('')}</g>`,
    wheelchair: (p, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${p.ink}" stroke-width="5"><circle cx="0" cy="-18" r="18"/><path d="M-10 -40H18V-70M-10 -40V-60"/></g>` + person(x - 40 * s, y, s, p.ink),
    pierlight: (p, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-10" y="-60" width="20" height="60" fill="#f6f6f2"/><path d="M-14 -60H14L0 -78Z" fill="#c0392b"/></g>`,
};

// ---------- belso terek ----------
const interior = (kind, p, r, sp) => {
    let s = '';
    if (kind === 'cave') {
        s += `<rect width="${W}" height="${H}" fill="#14110f"/><ellipse cx="400" cy="250" rx="${sp.lamp ? 300 : 380}" ry="230" fill="#3a302a"/><ellipse cx="400" cy="260" rx="250" ry="170" fill="#4a3d34"/>`;
        for (let i = 0; i < 16; i++) { const x = r() * W, h = 30 + r() * 80, w = 8 + r() * 16; s += `<path d="M${f(x - w)} 0L${f(x)} ${f(h)}L${f(x + w)} 0Z" fill="#26201b"/>`; }
        for (let i = 0; i < 8; i++) { const x = r() * W, h = 20 + r() * 60, w = 10 + r() * 16; s += `<path d="M${f(x - w)} ${H}L${f(x)} ${f(H - h)}L${f(x + w)} ${H}Z" fill="#2c241f"/>`; }
        s += `<path d="M0 0H${W}V60Q600 20 400 40Q200 20 0 70Z" fill="#0d0b0a"/><path d="M0 ${H}V380Q200 350 400 370Q600 350 ${W} 380V${H}Z" fill="#1c1714"/>`;
        return s;
    }
    const wall = { room: '#e9dcc4', kitchen: '#f1e2c2', attic: '#8a6e52', lab: '#e8eef4', office: '#d9dde3', court: '#e7e1d6', hotel: '#c9b18e', church: '#cfc6b6' }[kind] || '#e9dcc4';
    const floor = { attic: '#5b4532', lab: '#b9c3cf', office: '#8b8f97', court: '#b08a5c', church: '#8d8577' }[kind] || '#9b7653';
    s += `<rect width="${W}" height="${H}" fill="${wall}"/><rect y="330" width="${W}" height="120" fill="${floor}"/><rect y="326" width="${W}" height="6" fill="#000" opacity=".12"/>`;
    if (kind === 'attic') {
        s += `<path d="M0 0L400 -10L${W} 0V120L400 20L0 120Z" fill="#4a3826"/>`;
        for (let i = 0; i < 5; i++) s += `<path d="M${120 + i * 140} 0L${100 + i * 150} 330" stroke="#5a4430" stroke-width="10"/>`;
        s += `<circle cx="400" cy="140" r="40" fill="${p.sky[1]}" stroke="#3b2c1d" stroke-width="8"/><path d="M360 140H440M400 100V180" stroke="#3b2c1d" stroke-width="5"/>`;
        s += `<rect x="70" y="270" width="90" height="62" fill="#7a5c3e"/><rect x="170" y="290" width="70" height="42" fill="#6a4e33"/><rect x="600" y="250" width="110" height="80" fill="#efe9dd" opacity=".85"/>`;
    } else if (kind === 'church') {
        for (let i = 0; i < 3; i++) s += `<path d="M${160 + i * 240} 300V120Q${200 + i * 240} 60 ${240 + i * 240} 120V300Z" fill="${p.sky[1]}" opacity=".8"/>`;
        s += `<rect x="0" y="300" width="${W}" height="30" fill="#7a5c3e"/>`;
    } else {
        // ablak
        const wx = kind === 'court' ? 520 : 470;
        s += `<rect x="${wx}" y="70" width="200" height="170" fill="url(#skyg)"/><path d="M${wx} 155H${wx + 200}M${wx + 100} 70V240" stroke="#5b4a3a" stroke-width="6"/><rect x="${wx}" y="70" width="200" height="170" fill="none" stroke="#5b4a3a" stroke-width="10"/>`;
        if (sp.night) s += moon(wx + 150, 110, 14, '#fff6d8');
        if (sp.city || kind === 'office' || kind === 'hotel') for (let i = 0; i < 7; i++) { const bx = wx + 8 + i * 28, bh = 40 + r() * 70; s += `<rect x="${bx}" y="${240 - bh}" width="24" height="${f(bh)}" fill="${p.mid}"/>`; }
        else s += `<path d="M${wx} 240V200Q${wx + 50} 170 ${wx + 100} 190T${wx + 200} 180V240Z" fill="${p.far}"/><path d="M${wx} 240V220Q${wx + 70} 200 ${wx + 140} 215T${wx + 200} 212V240Z" fill="${p.mid}"/>`;
        if (kind === 'room' || kind === 'hotel') s += `<rect x="80" y="250" width="230" height="80" rx="8" fill="#8d6e63"/><rect x="80" y="236" width="70" height="30" rx="10" fill="#f3efe6"/>`;
        if (kind === 'kitchen') s += `<rect x="60" y="250" width="300" height="20" fill="#7a5c3e"/><rect x="80" y="270" width="12" height="60" fill="#7a5c3e"/><rect x="330" y="270" width="12" height="60" fill="#7a5c3e"/><path d="M60 250H360" stroke="#c0392b" stroke-width="4" stroke-dasharray="10 10"/>`;
        if (kind === 'office' || kind === 'court') s += `<rect x="60" y="270" width="380" height="16" fill="#5d4632"/><rect x="80" y="286" width="12" height="44" fill="#5d4632"/><rect x="410" y="286" width="12" height="44" fill="#5d4632"/>`;
        if (kind === 'lab') s += `<rect x="40" y="90" width="140" height="90" rx="6" fill="#0e1a2b"/><path d="M52 150L80 120L100 140L130 100L168 130" stroke="#5ac8fa" stroke-width="3" fill="none"/>`;
    }
    return s;
};

// ---------- jelenet ----------
export function scene(spec, opt = {}) {
    const words = String(spec || '').toLowerCase().split(/[\s,]+/).filter(Boolean);
    const has = w => words.includes(w);
    const r = rng(hash(spec + '|' + (opt.seed || '')));
    const time = ['night', 'dusk', 'storm', 'snow', 'fog', 'day'].find(has) || 'day';
    const p = { ...PAL[time] };
    const id = 'g' + (hash(spec + (opt.seed || '')) % 1e6);
    const indoor = INDOOR.find(has);
    let s = `<defs><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.sky[0]}"/><stop offset="1" stop-color="${p.sky[1]}"/></linearGradient>
        <linearGradient id="${id}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.water[0]}"/><stop offset="1" stop-color="${p.water[1]}"/></linearGradient>
        <radialGradient id="${id}v" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient></defs>`;
    const sp = { night: time === 'night', city: has('city'), lamp: has('lamp') || has('lampfigure') };
    if (indoor) {
        s += interior(indoor, p, r, sp).replace(/url\(#skyg\)/g, `url(#${id}s)`);
    } else {
        s += `<rect width="${W}" height="${H}" fill="url(#${id}s)"/>`;
        if (time === 'night') s += stars(r, 70, 260);
        if (has('moon') || (time === 'night' && !has('nomoon'))) s += moon(f(560 + r() * 160), f(70 + r() * 40), 26, '#fff6d8');
        if (has('sun') || (time === 'day' && !has('nosun'))) s += sun(110 + r() * 120, 80, 30, p.light);
        if (time === 'dusk') s += sun(400 + r() * 200, 290, 46, '#ffcf70');
        if (time === 'storm' || time === 'fog') for (let i = 0; i < 6; i++) s += `<ellipse cx="${f(r() * W)}" cy="${f(30 + r() * 90)}" rx="${f(90 + r() * 90)}" ry="${f(24 + r() * 20)}" fill="${time === 'storm' ? '#2a313b' : '#fff'}" opacity="${time === 'storm' ? .55 : .35}"/>`;
        const horizon = has('sea') || has('lake') || has('island') || has('pier') ? 300 : 0;
        if (has('mountains') || has('snowfield')) s += peaks(r, 300, p.far, time === 'night' ? '#c8d4e6' : '#fff');
        if (!horizon) {
            s += ridge(r, has('mountains') ? 305 : 250, 40, p.far, 8);
            if (has('forest') || has('hills') || !has('city')) s += forest(r, 262, p.mid, 18, 0.5, 0.8, has('pine') ? 'pine' : '');
            s += ridge(r, 310, 30, p.mid, 5);
        }
        if (horizon) {
            if (has('island')) s += `<path d="M380 ${horizon}Q470 ${horizon - 80} 600 ${horizon - 40}Q680 ${horizon - 20} 720 ${horizon}Z" fill="${p.near}"/>` + forest(r, horizon - 30, p.ink, 6, 0.3, 0.45, 'pine').replace(/translate\((\d+(\.\d+)?)/g, (m, x) => `translate(${f(420 + (+x) * 0.35)}`);
            else s += ridge(r, horizon - 6, 26, p.far, 4, 0.9);
            s += water(horizon, p, r, id);
        }
        if (has('city')) for (let i = 0; i < 16; i++) { const bx = i * 52 + r() * 10, bh = 80 + r() * 140, by = horizon || 330; s += `<rect x="${f(bx)}" y="${f(by - bh)}" width="44" height="${f(bh)}" fill="${p.near}"/>`; for (let k = 0; k < 6; k++) if (r() < (time === 'night' ? 0.5 : 0.25)) s += `<rect x="${f(bx + 6 + (k % 3) * 12)}" y="${f(by - bh + 12 + Math.floor(k / 3) * 22 + r() * 40)}" width="7" height="10" fill="${p.win}"/>`; }
        if (has('river')) s += `<path d="M330 450Q380 380 470 360T560 300Q600 290 640 292L660 300Q600 300 580 320T500 380Q440 410 450 450Z" fill="url(#${id}w)"/>`;
        if (has('road')) s += `<path d="M320 450L390 320H410L480 450Z" fill="#3b3f45" opacity=".85"/><path d="M400 330V450" stroke="#e8e2c8" stroke-width="3" stroke-dasharray="14 14"/>`;
        if (has('field')) s += `<rect y="340" width="${W}" height="110" fill="${time === 'night' ? '#18283f' : '#c9b35a'}"/>` + Array.from({ length: 10 }, (_, i) => `<path d="M0 ${350 + i * 11}H${W}" stroke="#000" stroke-opacity=".06" stroke-width="3"/>`).join('');
        if (!horizon && !has('field')) s += ridge(r, 370, 18, p.ground, 3);
        if (time === 'snow' || has('snowfield')) s += `<path d="M0 ${H}V380Q200 360 400 375T${W} 370V${H}Z" fill="#fff"/>`;
        // epuletek
        if (has('village')) { for (let i = 0; i < 6; i++) { const hx = 40 + i * 125 + r() * 30, hw = 60 + r() * 30; s += house(hx, 372, hw, 44 + r() * 14, time === 'night' ? '#3b4a66' : '#f2ebdc', '#a2452f', time === 'night' ? p.win : '#5a6e84'); } s += ITEMS.tower(p, 400, 372, 0.9); }
        if (has('house')) s += house(470, 378, 190, 130, has('horror') || time === 'night' || time === 'fog' ? '#2e3442' : '#f1e8d6', has('horror') || time === 'fog' ? '#1d222c' : '#9c3b2b', time === 'night' || time === 'fog' ? p.win : '#6b7f95', { chimney: true, attic: true });
        if (has('castle')) s += `<g fill="${p.ink}"><rect x="470" y="200" width="240" height="170"/><rect x="440" y="150" width="60" height="220"/><rect x="680" y="150" width="60" height="220"/>${[440, 460, 480, 680, 700, 720].map(x => `<rect x="${x}" y="138" width="12" height="14"/>`).join('')}<path d="M435 150L470 100L505 150ZM675 150L710 100L745 150Z"/><path d="M560 370V310Q590 280 620 310V370Z" fill="${p.win}" opacity=".6"/></g>`;
        if (has('lighthouse')) s += `<path d="M560 ${horizon || 380}Q620 ${(horizon || 380) - 70} 740 ${(horizon || 380) - 60}L800 ${horizon || 380}Z" fill="${p.ink}"/><path d="M646 ${(horizon || 380) - 64}L656 ${(horizon || 380) - 200}H684L694 ${(horizon || 380) - 64}Z" fill="#f2efe8"/><path d="M650 ${(horizon || 380) - 120}H690M653 ${(horizon || 380) - 160}H687" stroke="#c0392b" stroke-width="12"/><rect x="652" y="${(horizon || 380) - 218}" width="36" height="20" fill="${p.light}"/>${time === 'night' || time === 'storm' ? `<path d="M670 ${(horizon || 380) - 208}L120 ${(horizon || 380) - 290}V${(horizon || 380) - 160}Z" fill="${p.light}" opacity=".18"/>` : ''}`;
        if (has('pier')) s += `<path d="M120 ${horizon + 30}L520 ${horizon + 2}V${horizon + 10}L120 ${horizon + 44}Z" fill="#8a6a48"/>${Array.from({ length: 8 }, (_, i) => `<rect x="${130 + i * 50}" y="${horizon + 24 - i * 3}" width="5" height="${26 - i * 2}" fill="#5b4530"/>`).join('')}` + ITEMS.pierlight(p, 520, horizon + 4, 0.7);
        if (has('forest') && !horizon) s += forest(r, 420, p.near, 7, 1.0, 1.6, has('pine') ? 'pine' : '').replace(/translate\((\d+(\.\d+)?)/g, (m, x) => (+x > 230 && +x < 570 ? `translate(${f((+x) < 400 ? +x - 200 : +x + 200)}` : m));
    }
    // targyak elrendezese
    const items = words.filter(w => ITEMS[w] && !['tower'].includes(w) || (w === 'tower' && indoor));
    const slots = indoor ? [[400, 360], [230, 365], [600, 360], [140, 370], [680, 370]] : [[400, 400], [250, 405], [560, 405], [130, 410], [690, 410]];
    const scaleOf = w => ({ dragon: indoor ? 0.9 : 1.1, bell: indoor ? 1.4 : 1, rock: 1.3, fountain: 1, waterfall: 1.3, piano: 1.3, chair: 1.4, screen: 1.2, door: 1.3, map: 1.2, boat: 1.1, car: 1 }[w] || 1.1);
    items.forEach((w, i) => {
        let [x, y] = slots[i % slots.length];
        if (w === 'dragon' && !indoor) { x = 470; y = 130; }
        if (w === 'birds' || w === 'bats') return;
        if (w === 'boat' || w === 'ship') { y = 330; x = 230; }
        if (has('pier') && ['figure', 'figures', 'child', 'oldwoman', 'hatman', 'dog'].includes(w)) { x = 380 + i * 50; y = 318; }
        if (w === 'fountain') { y = 300; x = 260; }
        if (w === 'ghost') { x = indoor ? 600 : 300; y = indoor ? 290 : 330; }
        if (w === 'lamp' && indoor) { x = 150; y = 330; }
        s += ITEMS[w](p, x, y, scaleOf(w));
    });
    if (has('birds') || has('bats')) for (let i = 0; i < 7; i++) { const bx = 200 + r() * 420, by = 60 + r() * 120; s += `<path d="M${f(bx - 9)} ${f(by)}q4.5 -6 9 0q4.5 -6 9 0" stroke="${p.ink}" stroke-width="2.5" fill="none"/>`; }
    if (time === 'storm' || has('rain')) { for (let i = 0; i < 90; i++) { const x = r() * W, y = r() * H; s += `<path d="M${f(x)} ${f(y)}l-6 16" stroke="#cfd8e3" stroke-opacity=".45" stroke-width="1.5"/>`; } }
    if (has('lightning')) s += `<path d="M520 0L490 90H520L480 190L560 70H528L556 0Z" fill="#fff8c4" opacity=".9"/>`;
    if (time === 'snow' || has('snowing')) for (let i = 0; i < 80; i++) s += `<circle cx="${f(r() * W)}" cy="${f(r() * H)}" r="${f(1 + r() * 2.4)}" fill="#fff" opacity=".9"/>`;
    if (time === 'fog' || has('mist')) s += `<rect y="250" width="${W}" height="200" fill="#fff" opacity=".18"/><ellipse cx="200" cy="360" rx="340" ry="40" fill="#fff" opacity=".22"/><ellipse cx="620" cy="320" rx="300" ry="34" fill="#fff" opacity=".2"/>`;
    s += `<rect width="${W}" height="${H}" fill="url(#${id}v)"/>`;
    return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(opt.label || 'illusztráció')}" preserveAspectRatio="xMidYMid slice">${s}</svg>`;
}

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// mufajonkenti alapjelenet, ha a fejezethez nincs kulon megadva
export const GENRE_SCENE = {
    horror: 'night house fog moon', fantasy: 'dusk mountains forest dragon', crime: 'storm sea island lighthouse',
    scifi: 'night city', adventure: 'day forest hills map', romance: 'dusk lake pier figures', thriller: 'night city car', mystery: 'fog village',
    drama: 'night city figures',
};
export const GENRE_COLOR = { horror: ['#1d2333', '#8fa3c7'], fantasy: ['#2c1f4a', '#f0c75e'], crime: ['#14283a', '#e8d9a8'], scifi: ['#0b1730', '#5ad1ff'], adventure: ['#1f3d2b', '#f4d27a'], romance: ['#4a1f33', '#ffc2d1'], thriller: ['#241414', '#ff6b5a'], mystery: ['#262433', '#c9c2ff'], drama: ['#2a0f1f', '#f5c451'] };

// konyvborito (400x600): felul a cim, alatta a jelenet, alul a szint es a "kiado"
// kesz jelenetek a tanari szerkesztohoz (magyar nev -> jelenet-kulcsszavak)
export const SCENE_PRESETS = [
    ['Kísértetház éjjel', 'night house fog moon ghost'], ['Hegyek és sárkány', 'dusk mountains forest dragon'], ['Világítótorony viharban', 'storm sea island lighthouse lightning'],
    ['Éjszakai város', 'night city'], ['Erdő és dombok térképpel', 'day forest hills map'], ['Stég a tónál, naplemente', 'dusk lake pier figures'], ['Ködös falu', 'fog village'],
    ['Havas hegyek', 'snow mountains forest pine'], ['Vár holdfényben', 'night castle moon'], ['Tenger, sziget, hajó', 'day sea island ship birds'], ['Falusi utca', 'day village figures birds'],
    ['Út a dombok között', 'day road hills figures'], ['Folyó az erdőben', 'day river forest'], ['Mező és ház alkonyatkor', 'dusk field house'], ['Éjszakai út autóval', 'night road car'],
    ['Szoba gyertyával', 'room night candle'], ['Padlás zongorával', 'attic piano candle'], ['Barlang lámpással', 'cave lampfigure'], ['Iroda', 'office lamp book'],
    ['Konyha', 'kitchen figures'], ['Hotel', 'hotel figures lamp'], ['Labor', 'lab screen figure'], ['Templom', 'church figures'], ['Tárgyalóterem', 'court figures'],
    ['Piac', 'day village stall figures'], ['Kincs és kard', 'cave key sword lampfigure'],
];

// sajat (feltoltott) kep SVG-be csomagolva, hogy a boritok/fejezetkepek CSS-e ugyanugy mukodjon
export function imageSvg(src, w, h, label = '') {
    return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(label)}" preserveAspectRatio="xMidYMid slice"><image href="${esc(src)}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"/></svg>`;
}

export function cover(b, art = {}) {
    if (art.img && /^data:image\/(jpeg|png|webp);base64,/.test(art.img)) {
        if (!art.imgTitle) return imageSvg(art.img, 400, 600, b.title + ' borító').replace('</svg>', '<rect width="14" height="600" fill="#000" opacity=".22"/></svg>');
        const t = String(b.title || '');
        return `<svg viewBox="0 0 400 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(t)} borító">
            <image href="${esc(art.img)}" width="400" height="600" preserveAspectRatio="xMidYMid slice"/>
            <defs><linearGradient id="ct${hash(b.id || t) % 1e6}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".7"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient></defs>
            <rect width="400" height="200" fill="url(#ct${hash(b.id || t) % 1e6})"/>
            <text x="200" y="80" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="${t.length > 22 ? 30 : 40}" fill="#fff">${esc(t)}</text>
            <rect x="170" y="560" width="60" height="22" rx="11" fill="#fff" opacity=".9"/><text x="200" y="576" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="13" fill="#222">${esc(b.level || '')}</text>
            <rect width="14" height="600" fill="#000" opacity=".22"/></svg>`;
    }
    const [bg, ac] = Array.isArray(art.colors) && art.colors.length === 2 ? art.colors : GENRE_COLOR[b.genre] || ['#23303f', '#f4d27a'];
    const sc = scene(art.cover || GENRE_SCENE[b.genre] || 'day hills', { seed: b.id, label: b.title });
    const inner = sc.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
    const words = String(b.title).split(' ');
    const lines = []; let cur = '';
    for (const w of words) { if ((cur + ' ' + w).trim().length > 14 && cur) { lines.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); }
    if (cur) lines.push(cur);
    const fs = lines.length > 2 ? 38 : 46;
    return `<svg viewBox="0 0 400 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(b.title)} borító">
        <defs><linearGradient id="cv${hash(b.id) % 1e6}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".14"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></linearGradient></defs>
        <rect width="400" height="600" fill="${bg}"/>
        <svg x="0" y="190" width="400" height="330" viewBox="200 0 400 450" preserveAspectRatio="xMidYMid slice">${inner}</svg>
        <rect x="0" y="186" width="400" height="6" fill="${ac}"/>
        <text x="200" y="44" text-anchor="middle" font-family="Georgia, serif" font-size="13" letter-spacing="4" fill="${ac}">${esc((GENRE_SCENE[b.genre] ? ({ horror: 'HORROR', fantasy: 'FANTASY', crime: 'KRIMI', scifi: 'SCI-FI', adventure: 'KALAND', romance: 'ROMANTIKUS', thriller: 'THRILLER', mystery: 'REJTÉLY', drama: 'DRÁMA' })[b.genre] : ''))}</text>
        ${lines.map((l, i) => `<text x="200" y="${(lines.length > 2 ? 86 : 100) + i * (fs + 4)}" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-weight="700" font-size="${fs}" fill="#fff">${esc(l)}</text>`).join('')}
        <rect x="0" y="520" width="400" height="80" fill="${bg}"/>
        <text x="200" y="556" text-anchor="middle" font-family="Georgia, serif" font-size="15" letter-spacing="3" fill="${ac}">LINGUAPORT ORIGINALS</text>
        <rect x="155" y="564" width="90" height="30" rx="15" fill="${ac}"/><text x="200" y="586" text-anchor="middle" font-family="Arial, sans-serif" font-weight="800" font-size="21" letter-spacing="1" fill="${bg}">${esc(b.level || '')}</text>
        <rect width="14" height="600" fill="#000" opacity=".22"/><rect x="14" width="2" height="600" fill="#fff" opacity=".12"/>
        <rect width="400" height="600" fill="url(#cv${hash(b.id) % 1e6})"/></svg>`;
}
