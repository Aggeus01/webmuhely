// Beszelo vizsgaztato-avatar (SVG, ingyenes, nincs kulso szolgaltatas): a felolvasassal egyutt mozog a szaja,
// pislog, neha bolint vagy oldalra nez, es a vizsgaztato szemelyisegehez illik az arca (kedves, szigoru, siető).
// A szajmozgas a felolvasott szoveg betuibol jon (maganhangzo = nyitott, o/u/w = kerek, m/b/p = zart),
// a bongeszo szohatar-esemenyeivel szinkronizalva, ha a hang kuld ilyet.

const LOOKS = {
    kind: {   // mosolygos noi vizsgaztato, meleg szinek
        gender: 'f', skin: '#f2c9a5', skinDark: '#d9a47e', hair: '#6b3f22', hairHi: '#8a5530', eye: '#4b7f52', suit: '#7a3b52', shirt: '#f6e6d8',
        lipTop: '#b5525a', lipBot: '#c9636b', brow: -2, smile: 3.5, blush: 0.35, glasses: false, style: 'long', bg: ['#fbe9dc', '#f3d2c0'],
    },
    strict: { // idosebb ferfi, szemuveg, osszehuzott szemoldok
        gender: 'm', skin: '#ecc3a0', skinDark: '#c99572', hair: '#8d8d8d', hairHi: '#b4b4b4', eye: '#3c5a7a', suit: '#2f3a48', shirt: '#eef2f6',
        lipTop: '#a8655a', lipBot: '#b97466', brow: 3, smile: -1.5, blush: 0, glasses: true, style: 'short', bg: ['#e4e9ef', '#cfd8e2'], tie: '#8a1c22',
    },
    fast: {   // fiatal ferfi, felhuzott szemoldok, laza
        gender: 'm', skin: '#e9b98f', skinDark: '#c88d63', hair: '#2b2118', hairHi: '#4a382a', eye: '#5a3d22', suit: '#2d6a8a', shirt: '#ffffff',
        lipTop: '#a85a50', lipBot: '#bd6a5e', brow: -4, smile: 1, blush: 0.1, glasses: false, style: 'quiff', bg: ['#e2f2ec', '#c8e6dc'],
    },
};
export const looksGender = (persona) => (LOOKS[persona] || LOOKS.kind).gender;

function Svg(L, id) {
    const hair = L.style === 'long'
        ? `<path d="M52 104 C40 40 78 20 104 22 C140 22 166 48 156 110 C160 150 168 186 176 214 L140 214 C150 170 148 130 146 96 C130 70 92 66 66 92 C60 132 58 176 66 214 L30 214 C40 180 50 140 52 104 Z" fill="url(#${id}h)"/>`
        : L.style === 'quiff'
        ? `<path d="M58 96 C52 52 76 26 108 24 C126 18 150 26 152 44 C162 56 156 80 150 96 C146 78 132 62 110 60 C92 70 74 66 62 74 Z" fill="url(#${id}h)"/>`
        : `<path d="M56 100 C50 58 74 34 104 32 C136 32 156 56 150 100 C146 82 140 70 128 66 C110 60 90 60 76 68 C64 74 60 86 56 100 Z" fill="url(#${id}h)"/>`;
    const backHair = L.style === 'long' ? `<path d="M44 120 C40 170 44 200 50 214 L156 214 C162 196 166 160 160 118 Z" fill="${L.hair}"/>` : '';
    return `<svg viewBox="0 0 200 214" class="lp-av-svg" aria-hidden="true">
      <defs>
        <linearGradient id="${id}bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${L.bg[0]}"/><stop offset="1" stop-color="${L.bg[1]}"/></linearGradient>
        <radialGradient id="${id}s" cx="0.45" cy="0.4" r="0.65"><stop offset="0" stop-color="${L.skin}"/><stop offset="0.8" stop-color="${L.skin}"/><stop offset="1" stop-color="${L.skinDark}"/></radialGradient>
        <linearGradient id="${id}h" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${L.hairHi}"/><stop offset="1" stop-color="${L.hair}"/></linearGradient>
        <linearGradient id="${id}c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${L.suit}"/><stop offset="1" stop-color="#1d2228"/></linearGradient>
        <clipPath id="${id}m"><path class="lp-av-mclip" d=""/></clipPath>
      </defs>
      <rect width="200" height="214" fill="url(#${id}bg)"/>
      <rect x="0" y="150" width="200" height="64" fill="rgba(0,0,0,.04)"/>
      <g class="lp-av-body">
        ${backHair}
        <path d="M30 214 C34 180 58 168 84 164 L116 164 C142 168 166 180 170 214 Z" fill="url(#${id}c)"/>
        <path d="M84 164 L100 196 L116 164 Z" fill="${L.shirt}"/>
        ${L.tie ? `<path d="M96 172 L104 172 L107 200 L100 210 L93 200 Z" fill="${L.tie}"/>` : ''}
        <path d="M86 140 L86 168 C92 176 108 176 114 168 L114 140 Z" fill="${L.skinDark}"/>
      </g>
      <g class="lp-av-head">
        <ellipse cx="57" cy="108" rx="7" ry="12" fill="${L.skinDark}"/><ellipse cx="143" cy="108" rx="7" ry="12" fill="${L.skinDark}"/>
        <path d="M58 96 C56 52 80 34 100 34 C120 34 144 52 142 96 C142 132 124 156 100 158 C76 156 58 132 58 96 Z" fill="url(#${id}s)"/>
        <ellipse cx="76" cy="122" rx="10" ry="6" fill="#e8737a" opacity="${L.blush}"/><ellipse cx="124" cy="122" rx="10" ry="6" fill="#e8737a" opacity="${L.blush}"/>
        ${hair}
        <g class="lp-av-brows" style="transform:translateY(${L.brow * 0.4}px)">
          <path d="M70 ${84 + (L.brow > 0 ? 2 : 0)} Q80 ${78 + L.brow} 91 ${84 - (L.brow > 0 ? 1 : 0)}" stroke="${L.hair}" stroke-width="3.4" fill="none" stroke-linecap="round"/>
          <path d="M109 ${84 - (L.brow > 0 ? 1 : 0)} Q120 ${78 + L.brow} 130 ${84 + (L.brow > 0 ? 2 : 0)}" stroke="${L.hair}" stroke-width="3.4" fill="none" stroke-linecap="round"/>
        </g>
        <g class="lp-av-eyes">
          <ellipse cx="81" cy="98" rx="8.5" ry="5.6" fill="#fff"/><ellipse cx="119" cy="98" rx="8.5" ry="5.6" fill="#fff"/>
          <g class="lp-av-pupils"><circle cx="81" cy="98" r="4" fill="${L.eye}"/><circle cx="119" cy="98" r="4" fill="${L.eye}"/>
            <circle cx="81" cy="98" r="1.9" fill="#111"/><circle cx="119" cy="98" r="1.9" fill="#111"/>
            <circle cx="82.4" cy="96.6" r="1" fill="#fff"/><circle cx="120.4" cy="96.6" r="1" fill="#fff"/></g>
          <g class="lp-av-lids"><rect x="71" y="90" width="20" height="0" fill="${L.skinDark}"/><rect x="109" y="90" width="20" height="0" fill="${L.skinDark}"/></g>
          <path d="M72 96 Q81 91 90 96" stroke="#3a2a22" stroke-width="1.3" fill="none"/><path d="M110 96 Q119 91 128 96" stroke="#3a2a22" stroke-width="1.3" fill="none"/>
        </g>
        ${L.glasses ? `<g fill="none" stroke="#2b2b2b" stroke-width="2"><rect x="68" y="88" width="26" height="19" rx="5"/><rect x="106" y="88" width="26" height="19" rx="5"/><path d="M94 96 Q100 93 106 96"/><path d="M68 95 L58 92"/><path d="M132 95 L142 92"/></g>` : ''}
        <path d="M100 100 C98 110 95 118 94 122 C97 125 103 125 106 122" stroke="${L.skinDark}" stroke-width="2" fill="none" stroke-linecap="round"/>
        <g class="lp-av-mouth">
          <path class="lp-av-cav" d="" fill="#5a1d22"/>
          <g clip-path="url(#${id}m)"><rect class="lp-av-teeth" x="80" y="0" width="40" height="5" fill="#f7f4ef"/><ellipse class="lp-av-tongue" cx="100" cy="0" rx="9" ry="4" fill="#c4545d"/></g>
          <path class="lp-av-lip1" d="" fill="${L.lipTop}"/>
          <path class="lp-av-lip2" d="" fill="${L.lipBot}"/>
        </g>
      </g>
    </svg>`;
}

// betu -> szajforma: [nyitottsag 0..1, szelesseg 0.7..1.2]
export function Shape(ch) {
    if (!ch || /[\s.,!?;:]/.test(ch)) return [0.04, 1];
    ch = ch.toLowerCase();
    if ('a'.includes(ch)) return [0.85, 1.08];
    if ('e'.includes(ch)) return [0.55, 1.15];
    if ('i'.includes(ch) || ch === 'y') return [0.4, 1.2];
    if ('ou'.includes(ch)) return [0.6, 0.72];
    if (ch === 'w' || ch === 'q') return [0.3, 0.7];
    if ('mbp'.includes(ch)) return [0, 0.95];
    if ('fv'.includes(ch)) return [0.12, 1.02];
    if ('lnrtdsz'.includes(ch)) return [0.28, 1.05];
    return [0.32, 1];
}

export function createAvatar(el, persona = 'kind', name = '') {
    const L = LOOKS[persona] || LOOKS.kind;
    const id = 'av' + Math.random().toString(36).slice(2, 7);
    el.innerHTML = `<div class="lp-av lp-av-${persona}">${Svg(L, id)}<div class="lp-av-tag"><span class="lp-av-dot"></span><b>${name.replace(/[<>&"]/g, '')}</b><small class="lp-av-state">vizsgáztató</small></div></div>`;
    const svg = el.querySelector('svg');
    const q = s => svg.querySelector(s);
    const head = q('.lp-av-head'), body = q('.lp-av-body'), pupils = q('.lp-av-pupils'), brows = q('.lp-av-brows');
    const lids = [...svg.querySelectorAll('.lp-av-lids rect')];
    const cav = q('.lp-av-cav'), lip1 = q('.lp-av-lip1'), lip2 = q('.lp-av-lip2'), clip = q('.lp-av-mclip'), teeth = q('.lp-av-teeth'), tongue = q('.lp-av-tongue');
    const stateEl = el.querySelector('.lp-av-state'), wrap = el.querySelector('.lp-av');
    let open = 0, wide = 1, talk = null, state = 'idle', alive = true;
    let nextBlink = performance.now() + 1500, blinkT = -1, look = [0, 0], lookTarget = [0, 0], nextLook = 0;
    const cps = 13;

    function Mouth(o, w) {
        const cx = 100, cy = 138, hw = 13 * w + (L.smile > 0 ? 1 : 0);
        const corner = -L.smile * (1 - o * 0.6);       // mosoly: a szajszeglet feljebb
        const top = cy - 1.5 - o * 3, bot = cy + 1 + o * 13;
        const cavity = `M${cx - hw} ${cy + corner} Q${cx} ${top - 1} ${cx + hw} ${cy + corner} Q${cx} ${bot + 2} ${cx - hw} ${cy + corner} Z`;
        cav.setAttribute('d', cavity); clip.setAttribute('d', cavity);
        teeth.setAttribute('y', top - 1); teeth.setAttribute('height', Math.min(5, 1 + o * 6));
        tongue.setAttribute('cy', bot - 1); tongue.setAttribute('opacity', o > 0.3 ? 1 : 0);
        lip1.setAttribute('d', `M${cx - hw - 1} ${cy + corner} Q${cx - hw / 2} ${top - 3.2} ${cx} ${top - 1.6} Q${cx + hw / 2} ${top - 3.2} ${cx + hw + 1} ${cy + corner} Q${cx} ${top + 1.4} ${cx - hw - 1} ${cy + corner} Z`);
        lip2.setAttribute('d', `M${cx - hw - 1} ${cy + corner} Q${cx} ${bot + 0.5} ${cx + hw + 1} ${cy + corner} Q${cx} ${bot + 5} ${cx - hw - 1} ${cy + corner} Z`);
    }
    function Frame(now) {
        if (!alive) return;
        if (!document.body.contains(el)) { alive = false; return; }
        // szajforma a felolvasott szovegbol
        let to = [0.02, 1];
        if (talk) {
            const pos = talk.pos + (now - talk.t) / 1000 * cps * talk.rate;
            const ch = talk.text[Math.floor(pos)];
            to = pos >= talk.text.length ? [0.02, 1] : Shape(ch);
            if (to[0] > 0.1) to[0] *= 0.8 + 0.25 * Math.sin(now / 45);
        }
        open += (to[0] - open) * 0.38; wide += (to[1] - wide) * 0.3;
        Mouth(open, wide);
        // pislogas
        if (blinkT < 0 && now > nextBlink) { blinkT = now; }
        let lid = 0;
        if (blinkT >= 0) { const k = (now - blinkT) / 140; lid = k < 1 ? k : k < 2 ? 2 - k : 0; if (k >= 2) { blinkT = -1; nextBlink = now + 2200 + Math.random() * 3500; } }
        lids.forEach(r => r.setAttribute('height', 12 * lid));
        // szem: beszed kozben a jelolt fele, gondolkodaskor felfele, figyeleskor neha oldalra
        if (now > nextLook) {
            nextLook = now + 1200 + Math.random() * 2200;
            lookTarget = state === 'think' ? [2.5, -2.2] : state === 'listen' ? [(Math.random() - 0.5) * 2, 0.4] : Math.random() < 0.7 ? [0, 0] : [(Math.random() - 0.5) * 4, (Math.random() - 0.5) * 1.5];
        }
        look[0] += (lookTarget[0] - look[0]) * 0.12; look[1] += (lookTarget[1] - look[1]) * 0.12;
        pupils.setAttribute('transform', `translate(${look[0].toFixed(2)} ${look[1].toFixed(2)})`);
        // fej: lelegzes, beszed kozben enyhe biccentes, figyeleskor bolintas
        const t = now / 1000;
        const breathe = Math.sin(t * 1.6) * 0.8;
        const nod = state === 'listen' ? Math.max(0, Math.sin(t * 2.2)) * 2.2 : talk ? Math.sin(t * 3.1) * 1.1 : 0;
        const tilt = (state === 'think' ? 4 : 0) + Math.sin(t * 0.7) * 1.6 + (talk ? Math.sin(t * 1.9) * 1.2 : 0);
        head.setAttribute('transform', `translate(0 ${(breathe * 0.5 + nod).toFixed(2)}) rotate(${tilt.toFixed(2)} 100 150)`);
        body.setAttribute('transform', `translate(0 ${(breathe * 0.6).toFixed(2)})`);
        brows.style.transform = `translateY(${(L.brow * 0.4 - (talk && open > 0.6 ? 1.2 : 0) - (state === 'think' ? 1.5 : 0)).toFixed(2)}px)`;
        requestAnimationFrame(Frame);
    }
    requestAnimationFrame(Frame);
    const LABEL = { idle: 'vizsgáztató', talk: 'beszél…', listen: 'figyel rád', think: 'gondolkodik…' };
    function SetState(s) { state = s; stateEl.textContent = LABEL[s] || ''; wrap.dataset.state = s; nextLook = 0; }
    return {
        // a voice.say-nek atadhato esemenyek
        speechHooks(text, rate = 1) {
            return {
                onStart: () => { talk = { text, pos: 0, t: performance.now(), rate }; SetState('talk'); },
                onWord: (w, i) => { if (talk) { talk.pos = i; talk.t = performance.now(); } },
                onEnd: () => { talk = null; SetState('idle'); },
            };
        },
        setState: SetState,
        destroy() { alive = false; },
    };
}
