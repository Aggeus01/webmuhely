// A1 szoba: Grandpa's Study. Elojarok (hol, melyik), szinek, szamok, etelek, napok, orak, how many, can I...
// Lanc: level -> kabat zsebe (kis kulcs) -> fiok (elemlampa, kartya) -> macska etetese -> konyvek sorrendje
// -> naplo -> ora 3:30 (elem) -> sotetben harom kerdes -> szef 542 -> ajto: udvarias kerdes.
const W = 1200, H = 700;
const N = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const hot = (id, name, body) => `<g data-h="${id}" tabindex="0" role="button" aria-label="${name}">${body}</g>`;

// ---------- kis rajzok ----------
const ICON = {
    smallkey: '<svg viewBox="0 0 48 48"><g fill="none" stroke="#c98a1b" stroke-width="5"><circle cx="15" cy="24" r="8"/><path d="M23 24h19M36 24v8M42 24v6"/></g></svg>',
    doorkey: '<svg viewBox="0 0 48 48"><g fill="none" stroke="#7d8894" stroke-width="5"><path d="M15 12c-6 0-9 5-9 12s3 12 9 12 9-5 9-12-3-12-9-12Z"/><path d="M24 24h20M34 24v10M42 24v10"/></g></svg>',
    torch: '<svg viewBox="0 0 48 48"><path d="M4 18h20l8-5v22l-8-5H4Z" fill="#c0392b"/><path d="M32 13h7v22h-7Z" fill="#e8b64c"/><circle cx="15" cy="24" r="3" fill="#fff"/></svg>',
    light: '<svg viewBox="0 0 48 48"><path d="M30 16 47 6v36L30 32Z" fill="#ffe27a"/><path d="M2 19h16l7-4v18l-7-4H2Z" fill="#c0392b"/><path d="M25 15h6v18h-6Z" fill="#e8b64c"/></svg>',
    battery: '<svg viewBox="0 0 48 48"><rect x="6" y="15" width="32" height="18" rx="3" fill="#2f7d5b"/><rect x="27" y="15" width="11" height="18" rx="3" fill="#e8b64c"/><rect x="38" y="20" width="4" height="8" fill="#7d8894"/><path d="M12 24h8M16 20v8" stroke="#fff" stroke-width="3"/></svg>',
    fish: '<svg viewBox="0 0 48 48"><path d="M6 24c7-11 21-12 29-1l9-8v18l-9-8c-8 11-22 10-29-1Z" fill="#5b9bc9"/><circle cx="14" cy="22" r="2.2" fill="#17303f"/><path d="M22 17c3 4 3 10 0 14" stroke="#3a769f" stroke-width="2" fill="none"/></svg>',
    milk: '<svg viewBox="0 0 48 48"><path d="M17 5h14v8l5 8v22H12V21l5-8Z" fill="#fff" stroke="#8fb3c9" stroke-width="2"/><path d="M12 26h24v10H12Z" fill="#5b9bc9"/><path d="M17 5h14v5H17Z" fill="#c0392b"/></svg>',
    cheese: '<svg viewBox="0 0 48 48"><path d="M4 28 34 10c6 3 10 9 10 18Z" fill="#f6cf57"/><path d="M4 28h40v12H4Z" fill="#e8b233"/><g fill="#c98a1b"><circle cx="16" cy="34" r="3"/><circle cx="30" cy="35" r="2.4"/><circle cx="31" cy="21" r="3"/></g></svg>',
    meat: '<svg viewBox="0 0 48 48"><path d="M8 27c-3-12 10-20 21-16 12 4 14 16 7 23-8 8-25 6-28-7Z" fill="#a8413a"/><path d="M13 26c-2-8 7-13 15-10 8 3 9 10 4 15-5 5-17 4-19-5Z" fill="#d97a6c"/><circle cx="27" cy="22" r="4" fill="#fff3e4"/></svg>',
};
const BOOKS = { yellow: ['#e8b64c', 'The Sun'], red: ['#c0392b', 'My Family'], green: ['#3c8d5a', 'In the Garden'], blue: ['#3a6ea5', 'The Sea'] };
const SHELF = ['blue', 'yellow', 'green', 'red'];

const CAT_SLEEP = `<g class="cat-sleep"><path d="M1012 452c0-38 38-52 74-48 40 4 60 26 58 54-2 20-30 28-66 28s-66-10-66-34Z" fill="#d9813a"/>
    <path d="M1138 452c10 30-26 42-70 38" fill="none" stroke="#c06a27" stroke-width="15" stroke-linecap="round"/><path d="M1066 406l4 22M1086 404l2 22M1106 410l-2 20" stroke="#b55f1f" stroke-width="6" stroke-linecap="round"/>
    <path d="m1003 436 3-32 18 14h20l18-14 3 32c4 24-14 38-31 38s-35-14-31-38Z" fill="#e6934c"/><path d="M1009 412l2 12 8-6ZM1059 412l-2 12-8-6Z" fill="#f6c6a2"/>
    <path d="M1016 440q6 6 12 0M1040 440q6 6 12 0M1034 450v4q-5 5-9 1M1034 454q5 5 9 1" fill="none" stroke="#5a2f12" stroke-width="2.6" stroke-linecap="round"/><path d="m1030 447 8 0-4 5Z" fill="#7a3c1c"/></g>`;
const CAT_EAT = `<g class="cat-eat"><path d="M914 628c-6-50 14-82 42-82s50 30 44 82Z" fill="#d9813a"/><path d="M998 620c30 4 34-28 18-40" fill="none" stroke="#c06a27" stroke-width="13" stroke-linecap="round"/>
    <path d="m920 530 2-34 20 14h22l20-14 2 34c4 26-15 40-33 40s-37-14-33-40Z" fill="#e6934c"/><path d="M927 506l2 12 9-7ZM981 506l-2 12-9-7Z" fill="#f6c6a2"/><circle cx="941" cy="532" r="4.5" fill="#3b2413"/><circle cx="967" cy="532" r="4.5" fill="#3b2413"/>
    <path d="m950 541 8 0-4 5ZM954 546q-5 7-10 2M954 546q5 7 10 2" fill="#7a3c1c" stroke="#5a2f12" stroke-width="2"/><path d="M884 612h54l-7 20h-40Z" fill="#3a6ea5"/><path d="M892 612q18-13 38 0Z" fill="#8fb3c9"/></g>`;
const candle = (x, y) => `<path d="M${x - 9} ${y}h18l-3 6h-12Z" fill="#c98a1b"/><rect x="${x - 5}" y="${y - 26}" width="10" height="26" rx="2" fill="#f7ead0"/><path d="M${x} ${y - 26}v-7" stroke="#3b2b20" stroke-width="2"/>`;
const plant = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><g fill="#3c8d5a"><path d="M0-40C-10-90-46-96-62-84-52-60-30-42 0-40Z"/><path d="M0-40C10-96 46-104 64-88 52-62 30-42 0-40Z"/><path d="M0-40C-24-100-8-136 4-146 22-124 20-80 0-40Z" fill="#4fa56e"/><path d="M0-40C-30-60-60-50-68-36-46-26-22-28 0-40ZM0-40C30-62 62-50 70-34 46-24 22-28 0-40Z" fill="#2f7448"/></g><path d="M-32-42h64L24 0h-48Z" fill="#c4683f"/><path d="M-36-46h72v12h-72Z" fill="#d97f54"/></g>`;
const bird = (x, y, k = 1) => `<path d="M${x - 11 * k} ${y - 4 * k}q${6 * k} ${-7 * k} ${11 * k} ${3 * k}q${5 * k} ${-10 * k} ${11 * k} ${-3 * k}" fill="none" stroke="#24333d" stroke-width="${2.6 * k}" stroke-linecap="round"/>`;
const PIC = `<rect width="190" height="134" fill="#f3d9a4"/><circle cx="150" cy="36" r="15" fill="#f0a04b"/><path d="M0 78h190v56H0Z" fill="#4d8fa8"/><path d="M0 92q24-8 48 0t48 0 48 0 48 0v42H0Z" fill="#3a7690"/><path d="M62 92h54l-9 14H71Z" fill="#8c3b2a"/><path d="M88 90V50l26 36ZM84 90V58L66 86Z" fill="#fff7e8"/>${bird(28, 30)}${bird(56, 20)}${bird(100, 28)}${bird(166, 64)}`;

const GRANDPA = `<svg viewBox="0 0 160 160" class="esc-gp" aria-hidden="true"><circle cx="80" cy="80" r="78" fill="#f1d9ae"/><path d="M22 160c4-34 26-46 58-46s54 12 58 46Z" fill="#2f6b63"/><path d="M66 112h28v14l-14 12-14-12Z" fill="#f0c4a0"/><path d="M80 134l-15-9v18ZM80 134l15-9v18Z" fill="#c0392b"/>
    <path d="M44 72c0-30 16-44 36-44s36 14 36 44c0 28-16 46-36 46S44 100 44 72Z" fill="#f5d0ad"/><path d="M42 76c-8-26 4-44 14-48-6 14-6 24-7 34ZM118 76c8-26-4-44-14-48 6 14 6 24 7 34Z" fill="#fff"/><path d="M46 88c4 28 20 38 34 38s30-10 34-38c-10 6-20 4-34 4s-24 2-34-4Z" fill="#fff"/><path d="M58 90c8-8 16-6 22-2 6-4 14-6 22 2-8 6-16 5-22 1-6 4-14 5-22-1Z" fill="#ece6db"/>
    <path d="M72 101q8 7 16 0" stroke="#a24b3a" stroke-width="3" fill="none" stroke-linecap="round"/><g fill="none" stroke="#3b2b20" stroke-width="2.6"><circle cx="64" cy="72" r="11"/><circle cx="96" cy="72" r="11"/><path d="M75 72h10"/></g><circle cx="64" cy="73" r="3.4" fill="#3b2b20"/><circle cx="96" cy="73" r="3.4" fill="#3b2b20"/><path d="M54 56q9-6 18 0M88 56q9-6 18 0" stroke="#e4ddd0" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M80 76q6 10-1 11" stroke="#d9a47e" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;

function Scene() {
    return `<svg class="esc-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet"><defs>
        <linearGradient id="escWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#234c4d"/><stop offset="1" stop-color="#346a66"/></linearGradient>
        <linearGradient id="escFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a4a2d"/><stop offset="1" stop-color="#99623d"/></linearGradient>
        <linearGradient id="escWood" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5e3420"/><stop offset=".5" stop-color="#7a4629"/><stop offset="1" stop-color="#5a311d"/></linearGradient>
        <linearGradient id="escSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16264a"/><stop offset="1" stop-color="#4a6390"/></linearGradient>
        <radialGradient id="escGlow"><stop offset="0" stop-color="#ffd98a" stop-opacity=".62"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>
        <radialGradient id="escBeam"><stop offset="0" stop-color="#000"/><stop offset=".72" stop-color="#000"/><stop offset="1" stop-color="#fff"/></radialGradient>
        <pattern id="escPaper" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M30 14c7 8 7 14 0 22-7-8-7-14 0-22ZM0 44c7 8 7 14 0 22-7-8-7-14 0-22ZM60 44c7 8 7 14 0 22-7-8-7-14 0-22Z" fill="#fff" opacity=".055"/></pattern>
        <mask id="escMask"><rect width="${W}" height="${H}" fill="#fff"/><circle class="esc-beam" cx="600" cy="350" r="125" fill="url(#escBeam)"/></mask></defs>
      <rect width="${W}" height="530" fill="url(#escWall)"/><rect width="${W}" height="530" fill="url(#escPaper)"/><path d="M0 0h${W}v16H0Z" fill="#173637"/>
      <path d="M0 420h${W}v110H0Z" fill="#4b2a1a"/><path d="M0 414h${W}v9H0Z" fill="#7a4629"/><path d="M0 518h${W}v14H0Z" fill="#32190e"/>${N(13, i => `<rect x="${i * 96 + 8}" y="436" width="76" height="70" rx="3" fill="none" stroke="#6a3d25" stroke-width="3"/>`)}
      <path d="M0 532h${W}v168H0Z" fill="url(#escFloor)"/><g stroke="#5e3420" stroke-width="2.5" opacity=".7"><path d="M0 562h${W}M0 602h${W}M0 650h${W}"/>${N(11, i => `<path d="M${i * 118 + 40} 532v30M${i * 118 + 90} 562v40M${i * 118 + 10} 602v48M${i * 118 + 70} 650v50"/>`)}</g>
      ${hot('rug', 'rug', `<ellipse cx="560" cy="624" rx="290" ry="52" fill="#8f2f2c"/><ellipse cx="560" cy="624" rx="262" ry="43" fill="none" stroke="#e8b64c" stroke-width="5"/><ellipse cx="560" cy="624" rx="200" ry="29" fill="#a9403a"/>`)}

      ${hot('door', 'door', `<path d="M28 108h196v424H28Z" fill="#3d2115"/><g class="door-out"><path d="M44 124h164v408H44Z" fill="#dcecf5"/><path d="M44 124h164v220H44Z" fill="#a9cfe6"/><path d="M44 400q40-40 82-14t82-20v166H44Z" fill="#fff"/><path d="m92 392 24-70 24 70ZM98 350l18-54 18 54Z" fill="#3c8d5a"/><circle cx="172" cy="170" r="20" fill="#ffe9ae"/></g>
        <g class="door-leaf"><path d="M44 124h164v408H44Z" fill="#8a4b2a"/><g fill="none" stroke="#6a3519" stroke-width="5"><path d="M62 144h56v138H62ZM134 144h56v138h-56ZM62 372h56v140H62ZM134 372h56v140h-56Z"/></g>
        <circle cx="126" cy="326" r="27" fill="#c98a1b"/><circle cx="126" cy="324" r="17" fill="#f0c25a"/><circle cx="112" cy="306" r="6" fill="#c98a1b"/><circle cx="140" cy="306" r="6" fill="#c98a1b"/><circle cx="120" cy="321" r="2.6" fill="#3b2413"/><circle cx="132" cy="321" r="2.6" fill="#3b2413"/><path d="m122 328 8 0-4 5Z" fill="#3b2413"/><path d="M114 336a12 14 0 1 0 24 0" fill="none" stroke="#e8b64c" stroke-width="5"/>
        <rect x="180" y="318" width="17" height="42" rx="4" fill="#e8b64c"/><circle cx="188" cy="330" r="6" fill="#8a5c10"/><path d="M188 340v10" stroke="#3b2413" stroke-width="5" stroke-linecap="round"/></g>`)}

      ${hot('coat', 'coat', `<path d="M238 158h104v12H238Z" fill="#7a4629"/><g stroke="#e8b64c" stroke-width="6" stroke-linecap="round"><path d="M262 170v14M318 170v14"/></g>
        <path d="M268 186q22-14 44 0l24 30 10 150-20 4-6-86v128H260V284l-6 86-20-4 10-150Z" fill="#3a5a8a"/><path d="M290 196v216" stroke="#294268" stroke-width="3"/><path d="m270 186 20 44 20-44-20-10Z" fill="#e9dfc9"/><path d="m268 186-6 30 28 22-14-46ZM312 186l6 30-28 22 14-46Z" fill="#46699e"/>
        <g fill="#2d4a76" stroke="#22395c" stroke-width="1.5"><path d="M264 256h18v20h-18ZM298 256h18v20h-18ZM262 334h24v34h-24ZM295 334h24v34h-24Z"/></g><g fill="#e8b64c"><circle cx="273" cy="265" r="2.4"/><circle cx="304" cy="265" r="2.4"/><circle cx="311" cy="265" r="2.4"/><circle cx="269" cy="346" r="2.8"/><circle cx="279" cy="346" r="2.8"/><circle cx="307" cy="346" r="2.8"/></g>`)}

      ${hot('candles', 'candles', `<rect x="378" y="56" width="164" height="50" fill="transparent"/>${candle(404, 100)}${candle(460, 100)}${candle(516, 100)}`)}
      ${hot('bookcase', 'bookcase', `<path d="M356 100h212v432H356Z" fill="url(#escWood)"/><path d="M348 98h228v14H348Z" fill="#8a5232"/><path d="M370 122h184v82H370ZM370 216h184v90H370ZM370 318h184v78H370Z" fill="#2b150c"/>
        ${N(13, i => { const h = [62, 54, 68, 58, 64][i % 5]; return `<rect x="${374 + i * 13.6}" y="${204 - h}" width="12.4" height="${h}" rx="1" fill="${['#6b4a5e', '#8c6a42', '#4f5f5a', '#7a4038', '#566080', '#8a7a58'][i % 6]}"/><path d="M${376.5 + i * 13.6} ${214 - h}h7.4" stroke="#d9c79a" stroke-width="2"/>`; })}
        <g class="case-door">${SHELF.map((c, i) => `<rect x="${388 + i * 40}" y="230" width="34" height="76" rx="2" fill="${BOOKS[c][0]}"/><path d="M${393 + i * 40} 242h24M${393 + i * 40} 292h24" stroke="#fff3d6" stroke-width="3"/>`).join('')}</g>
        <g class="case-hole"><rect x="382" y="224" width="160" height="82" fill="#150a05"/><rect x="432" y="258" width="60" height="46" rx="3" fill="#7b2f45"/><path d="M438 258v46" stroke="#e8b64c" stroke-width="3"/><path d="M450 272h32M450 282h24" stroke="#f1d9ae" stroke-width="3"/></g>
        ${N(5, i => `<rect x="${378 + i * 15}" y="${336 + (i % 2) * 6}" width="13" height="${60 - (i % 2) * 6}" fill="${['#8c6a42', '#4f5f5a', '#7a4038', '#566080', '#6b4a5e'][i]}"/>`)}<circle cx="512" cy="358" r="25" fill="#5b9bc9"/><path d="M494 348q12-14 22-8 4 10-6 14-8 10-16-6ZM520 362q12-4 14 6-6 12-14 8Z" fill="#6fae6d"/><path d="M500 392h24M512 383v9" stroke="#c98a1b" stroke-width="5"/>`)}
      ${hot('cupboard', 'cupboard', `<path d="M368 408h188v112H368Z" fill="#8a5232"/><path d="M374 414h84v100h-84ZM466 414h84v100h-84Z" fill="#9b6340" stroke="#6a3519" stroke-width="3"/><circle cx="450" cy="464" r="5" fill="#e8b64c"/><circle cx="474" cy="464" r="5" fill="#e8b64c"/>`)}

      <g class="safe-hole"><rect x="624" y="112" width="178" height="126" rx="4" fill="#4b5660"/><rect x="634" y="122" width="158" height="106" rx="4" fill="#7d8894"/><circle cx="700" cy="175" r="25" fill="#4b5660"/><circle cx="700" cy="175" r="16" fill="#c9d1d8"/><path d="M700 159v32M684 175h32" stroke="#4b5660" stroke-width="4"/><rect x="744" y="160" width="32" height="30" rx="3" fill="#20303a"/><path d="M750 175h20" stroke="#7ee0c2" stroke-width="4" stroke-dasharray="4 4"/></g>
      ${hot('picture', 'picture', `<rect class="safe-touch" x="618" y="106" width="190" height="138" fill="transparent"/><g class="pic"><path d="M610 98h206v150H610Z" fill="#c98a1b"/><path d="M616 104h194v138H616Z" fill="#e8b64c"/><g transform="translate(618 106)">${PIC}</g></g>`)}
      ${hot('lamp', 'lamp', `<circle class="lamp-glow" cx="812" cy="312" r="190" fill="url(#escGlow)" pointer-events="none"/><path d="M784 384h52v8h-52Z" fill="#c98a1b"/><path d="M810 334v50" stroke="#c98a1b" stroke-width="7"/><path class="lamp-shade" d="M784 284h52l18 52h-88Z" fill="#ffe3a0"/><path d="M766 334h88" stroke="#c0392b" stroke-width="5"/>`)}
      ${hot('desk', 'desk', `<path d="M596 390h266v16H596Z" fill="#a9683f"/><path d="M606 406h246v52H606Z" fill="#7a4629"/><path d="M610 458h18v78h-18ZM830 458h18v78h-18Z" fill="#5e3420"/><g class="drawer"><path d="M654 414h150v36H654Z" fill="#9b6340" stroke="#5e3420" stroke-width="3"/><circle cx="729" cy="426" r="5" fill="#e8b64c"/><path d="M729 432v8" stroke="#2b150c" stroke-width="4" stroke-linecap="round"/></g>`)}
      ${hot('candle2', 'candle', `<rect x="740" y="344" width="28" height="48" fill="transparent"/>${candle(754, 390)}`)}
      ${hot('letter', 'letter', `<path d="m626 384 74-8 14 14h-84Z" fill="#fff7e0"/><path d="m640 384 46-5M644 388l50-5" stroke="#9a8765" stroke-width="2"/><rect x="610" y="336" width="116" height="54" fill="transparent"/><path d="m664 376 44-34 7 6-40 32Z" fill="#c0392b"/>`)}

      ${hot('clock', 'clock', `<path d="M880 148q42-46 84 0v26h-84Z" fill="#7a4629"/><path d="M876 166h92v364h-92Z" fill="url(#escWood)"/><path d="M868 506h108v26H868Z" fill="#4b2a1a"/><circle cx="922" cy="206" r="37" fill="#e8b64c"/><circle cx="922" cy="206" r="31" fill="#fff7e0"/>${N(12, i => `<path d="M922 179v${i % 3 ? 4 : 8}" stroke="#3b2413" stroke-width="2.5" transform="rotate(${i * 30} 922 206)"/>`)}
        <g class="hands-a"><path d="M922 206V190" stroke="#3b2413" stroke-width="5" stroke-linecap="round" transform="rotate(300 922 206)"/><path d="M922 206V183" stroke="#3b2413" stroke-width="3" stroke-linecap="round"/></g><g class="hands-b"><path d="M922 206V190" stroke="#3b2413" stroke-width="5" stroke-linecap="round" transform="rotate(105 922 206)"/><path d="M922 206v23" stroke="#3b2413" stroke-width="3" stroke-linecap="round"/></g>
        <path d="M894 262h56v206h-56Z" fill="#2b150c"/><g class="pendulum"><path d="M922 266v136" stroke="#e8b64c" stroke-width="4"/><circle cx="922" cy="412" r="17" fill="#e8b64c"/></g><path d="M894 262h56v206h-56Z" fill="#cfe3e6" opacity=".12"/>`)}

      ${hot('window', 'window', `<path d="M1000 96h166v206h-166Z" fill="#f1e3c6"/><path d="M1012 108h142v178h-142Z" fill="url(#escSky)"/><circle cx="1120" cy="146" r="19" fill="#fdf0c4"/><circle cx="1111" cy="141" r="17" fill="#26395f"/><g fill="#fff">${[[1030, 128], [1058, 150], [1040, 184], [1092, 196], [1140, 206], [1068, 118]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2"/>`).join('')}<path d="M1012 254q36-22 72-6t70-8v46h-142Z"/></g><path d="M1083 108v178M1012 196h142" stroke="#f1e3c6" stroke-width="8"/>
        <path d="M986 88h40q4 120-34 214h-12ZM1180 88h-40q-4 120 34 214h12Z" fill="#a9403a"/><path d="M976 80h214v14H976Z" fill="#c98a1b"/><path d="M990 300h188v13H990Z" fill="#fff3d6"/>`)}
      ${hot('candle3', 'candle', `<rect x="1016" y="254" width="30" height="48" fill="transparent"/>${candle(1031, 300)}`)}
      ${hot('plant2', 'plant', plant(1112, 301, .5))}
      ${hot('chair', 'chair', `<path d="M976 398q0-62 56-62h90q56 0 56 62v110H976Z" fill="#2c7a6b"/><path d="M1000 392q2-36 40-36h74q38 0 40 36v70h-154Z" fill="#37917f"/><path d="M1000 462h154v34h-154Z" fill="#46a894"/><path d="M962 430q0-20 20-20t20 20v90h-40ZM1152 430q0-20 20-20t20 20v90h-40Z" fill="#256a5d"/><path d="M976 518h202v14H976Z" fill="#1c5147"/><path d="M984 532h12v18h-12ZM1158 532h12v18h-12Z" fill="#3d2115"/><path class="chair-note" d="m1048 446 58-6 6 18-60 6Z" fill="#fff7e0"/>`)}
      ${hot('cat', 'cat', CAT_SLEEP + CAT_EAT)}
      ${hot('plant', 'plant', plant(300, 606, 1.05))}

      <g class="secrets" pointer-events="none" lang="en"><text x="126" y="190"><tspan x="126">1. How many</tspan><tspan x="126" dy="30">candles</tspan><tspan x="126" dy="30">are there?</tspan></text><text x="560" y="622"><tspan x="560">2. How many birds</tspan><tspan x="560" dy="28">are in the picture?</tspan></text><text x="1080" y="396"><tspan x="1080">3. How many</tspan><tspan x="1080" dy="30">plants are there?</tspan></text></g>
      <rect class="night" width="${W}" height="${H}" mask="url(#escMask)" pointer-events="none"/>
      <g class="eyes" fill="#b9f06a" pointer-events="none"><ellipse cx="1022" cy="440" rx="6" ry="4.5"/><ellipse cx="1046" cy="440" rx="6" ry="4.5"/></g>
    </svg>`;
}

// szokartyahoz: ami az alapszotarban nincs benne, vagy itt mast jelent
const VOCAB = `
door|ajtó|DÓR
blue|kék|BLÚ
coat|kabát|KÓUT
got|(have got) van neki|GOT
two|kettő, két|TÚ
button|gomb|BATN
luck|szerencse|LAK
grandpa|nagypapa|GRENPÁ
cat|macska|KET
chair|szék|CSER
all|egész, minden|ÓL
up|fel|AP
milk|tej|MILK
cheese|sajt|CSÍZ
meat|hús|MÍT
sunday|vasárnap|SZANDÉJ
monday|hétfő|MANDÉJ
bookcase|könyvespolc|BUKKÉJSZ
secret|titok, titkos|SZÍKRIT
push|tol, megnyom|PUS
four|négy|FÓR
green|zöld|GRÍN
first|első|FÖRSZT
red|piros|RED
yellow|sárga|JELÓU
last|utolsó|LÁSZT
seven|hét (7)|SZEVN
o'clock|óra (egész órakor)|ÖKLOK
lunch|ebéd|LANCS
half|fél|HÁF
past|után, múlt|PÁSZT
half past three|fél négy (3:30)|HÁF PÁSZT SZRÍ
twelve|tizenkettő|TVELV
tea|tea|TÍ
three|három|SZRÍ
ten|tíz|TEN
clock|óra (falon vagy állva)|KLOK
put|tesz, rak|PUT
then|aztán, azután|DZEN
turn|fordít; turn off: lekapcsol|TÖRN
off|le, ki (kikapcsolva)|OF
lamp|lámpa|LEMP
dark|sötét|DÁRK
number|szám|NAMBER
safe|széf; biztonságos|SZÉJF
picture|kép|PIKCSER
bird|madár|BÖRD
plant|növény|PLÁNT
around|körbe, körül|ÖRAUND
garden|kert|GÁRDN
drawer|fiók|DRÓER
one|egy|VAN
paper|papír|PÉJPER
shelf|polc|SELF
place|hely|PLÉJSZ
move|mozgat|MÚV
hands|mutatók (órán); kezek|HENDZ
little|kicsi|LITL
note|üzenet, cetli|NÓUT
boat|hajó, csónak|BÓUT
sea|tenger|SZÍ
sky|ég|SZKÁJ
gold|arany|GÓULD
lion|oroszlán|LÁJEN
bus|busz|BASZ
ticket|jegy|TIKIT
sweet|cukorka; édes|SZVÍT
glove|kesztyű|GLAV
warm|meleg|VÓRM
empty|üres|EMPTI
fish|hal|FIS
meow|miau|MIÁU
something|valami|SZAMSZING
nothing|semmi|NASZING
happen|történik|HEPN
out|ki, kint|AUT
count|számol|KAUNT
outside|kint|AUTSZÁJD
rug|szőnyeg|RAG
brown|barna|BRAUN
pot|cserép (virágé)|POT
next|következő; next to: mellett|NEKSZT
window|ablak|VINDÓU
moon|hold|MÚN
snow|hó|SZNÓU
front|eleje; in front of: előtt|FRANT
torch|elemlámpa|TÓRCS
battery|elem|BETÖRI
cupboard|szekrény|KABERD
candle|gyertya|KENDL
key|kulcs|KÍ
pocket|zseb|POKIT
behind|mögött|BIHÁJND
polite|udvarias|PÖLÁJT
diary|napló|DÁJERI
card|kártya|KÁRD
magic|varázs-, varázslatos|MEDZSIK
`;

// ---------- angol szovegek ----------
const NOTES = {
    letter: { who: 'Grandpa', lines: ['Hello!', 'The door is locked. The key is in this room. Can you find it?', 'Start with my blue coat. There is a small key in the coat.', 'It is in a big pocket. The pocket has got two buttons.', 'Good luck! Grandpa'] },
    cat: { who: 'Grandpa', lines: ['This is Biscuit, my cat.', 'He sleeps on my chair all day. He gets up only when he sees good food.', 'He does not like milk. He never eats cheese.', 'He eats meat only on Sunday. Today is Monday.'] },
    books: { who: 'Grandpa', lines: ['My bookcase has got a secret! Push the four big books.', 'The green book is first.', 'The red book is before the blue book.', 'The yellow book is last.'] },
    diary: { who: 'Grandpa', cls: 'diary', lines: ['My day', 'I get up at seven o’clock.', 'I have lunch at half past twelve.', 'I drink my tea at half past three.', 'I go to bed at ten o’clock.', 'My old clock opens at tea time.'] },
    dark: { who: 'Grandpa', lines: ['Put the battery in the torch.', 'Then turn off the lamp.', 'Look for three questions in the dark. The answers are three numbers.', 'The safe is behind the picture.'] },
    q1: { cls: 'glow', lines: ['1. How many candles are there?'] },
    q2: { cls: 'glow', lines: ['2. How many birds are in the picture?'] },
    q3: { cls: 'glow', lines: ['3. How many plants are there?'] },
};
const ITEMS = {
    smallkey: { name: 'small key', svg: ICON.smallkey }, torch: { name: 'torch', svg: ICON.torch }, light: { name: 'torch', svg: ICON.light }, battery: { name: 'battery', svg: ICON.battery }, doorkey: { name: 'door key', svg: ICON.doorkey },
    fish: { name: 'fish', svg: ICON.fish }, milk: { name: 'milk', svg: ICON.milk }, cheese: { name: 'cheese', svg: ICON.cheese }, meat: { name: 'meat', svg: ICON.meat },
};
const FOOD = ['milk', 'fish', 'cheese', 'meat'];

const HINTS = {
    letter: { at: 'letter', text: ['Nézd meg az asztalt. Van rajta egy levél.', 'Nagypapa levelet írt neked. Koppints az asztalon lévő papírra, és olvasd el.', 'Koppints az asztalon a piros tollas levélre.'] },
    coat: { at: 'coat', text: ['A kék kabátot nézd meg.', 'A levél szerint a kis kulcs egy nagy zsebben van (big pocket), és azon a zseben két gomb van (two buttons).', 'A bal alsó zsebben van.'] },
    drawer: { at: 'desk', text: ['Az asztal fiókja zárva van.', 'A kis kulcs az asztal fiókját nyitja. Koppints a fiókra, aztán a kulcsra.', 'Asztal, majd „small key”.'] },
    cat: { at: 'cat', text: ['A macska rajta fekszik valamin. Etesd meg!', 'A kártya szerint a tejet nem szereti, sajtot sosem eszik, húst pedig csak vasárnap (Sunday), de ma hétfő van (Monday). Az étel a szekrényben van, a könyvespolc alján.', 'Vedd ki a halat (fish) a szekrényből, koppints a macskára, és add oda neki.'] },
    chair: { at: 'chair', text: ['Nézd meg a széket, ahol a macska aludt.', 'A macska felállt, és egy papír maradt a széken.', 'Koppints a székre.'] },
    books: { at: 'bookcase', text: ['A könyvespolcon a négy nagy könyv számít.', 'first = első, last = utolsó, before = előtt. A piros a kék előtt jön.', 'Zöld, piros, kék, sárga.'] },
    diary: { at: 'bookcase', text: ['Kinyílt egy titkos rekesz a könyvespolcon.', 'Van benne egy napló. Vedd ki, és olvasd el.', 'Koppints a könyvespolcra.'] },
    clock: { at: 'clock', text: ['Az álló óra teaidőben nyílik. Mikor teázik nagypapa?', 'Teát „half past three”-kor iszik. Vigyázz: a „half past three” három óra UTÁN fél órával van, vagyis magyarul fél négy!', 'Állítsd az órát 3:30-ra (fél négyre).'] },
    torch: { at: 'desk', text: ['Nézd meg a táskádat.', 'Az elem (battery) az elemlámpába (torch) való. Koppints a táskádban az elemlámpára.', 'Koppints az elemlámpára, majd arra, hogy „Put the battery in”.'] },
    dark: { at: 'lamp', text: ['Sötétben kell keresned.', 'Kapcsold le a lámpát az asztalon (turn off the lamp), és világíts körbe az elemlámpával. Három kérdés van elrejtve.', 'Az 1. kérdés az ajtón, a 2. a szőnyegen, a 3. a széken van.'] },
    safe: { at: 'picture', text: ['A szám a három kérdésre adott három válasz. A széf a kép mögött van.', 'Számold meg a gyertyákat (candles), a madarakat a képen (birds in the picture) és a növényeket (plants). Nézz körbe az egész szobában, az ablakpárkányon is!', '5 gyertya (3 a könyvespolcon, 1 az asztalon, 1 az ablaknál), 4 madár, 2 növény. A kód: 5 4 2.'] },
    door: { at: 'door', text: ['Megvan a kulcs. Irány az ajtó!', 'Az oroszlán szép, udvarias kérdést vár. Azt kérdezd meg, hogy kimehetsz-e. A „Can I…?” jelentése: „…-hatok/-hetek?”', 'Can I go out please'] },
};

function Step(g) {
    const f = g.s.f, n = g.s.notes;
    if (g.has('doorkey') || f.key) return 'door';
    if (f.asked) return 'safe';
    if (g.has('light')) return 'dark';
    if (f.clock) return 'torch';
    if (n.includes('diary')) return 'clock';
    if (f.case) return 'diary';
    if (n.includes('books')) return 'books';
    if (f.fed) return 'chair';
    if (f.drawer) return 'cat';
    if (g.has('smallkey')) return 'drawer';
    return n.includes('letter') ? 'coat' : 'letter';
}

// ---------- rejtvenyek ----------
const COAT = `<svg viewBox="0 0 320 300" class="esc-art" role="group"><path d="M88 10q72-34 144 0l54 60 20 230H14L34 70Z" fill="#3a5a8a"/><path d="M160 30v270" stroke="#294268" stroke-width="4"/><path d="m108 4 52 78 52-78-52-12Z" fill="#e9dfc9"/><path d="m104 6-22 50 78 50-40-90ZM216 6l22 50-78 50 40-90Z" fill="#46699e"/>
    ${[['a', 78, 118, 46, 40, 1], ['b', 196, 118, 46, 40, 2], ['c', 58, 192, 82, 84, 2], ['d', 180, 192, 82, 84, 1]].map(([k, x, y, w, h, b]) => `<g data-pocket="${k}" tabindex="0" role="button" aria-label="${w > 50 ? 'big' : 'small'} pocket, ${b === 1 ? 'one button' : 'two buttons'}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="#2d4a76" stroke="#1c3152" stroke-width="3"/><path d="M${x} ${y}h${w}v${h * .32}h${-w}Z" fill="#35568a" stroke="#1c3152" stroke-width="3"/>${b === 1 ? `<circle cx="${x + w / 2}" cy="${y + h * .2}" r="${w > 50 ? 7 : 5}" fill="#e8b64c"/>` : `<circle cx="${x + w * .28}" cy="${y + h * .2}" r="${w > 50 ? 7 : 5}" fill="#e8b64c"/><circle cx="${x + w * .72}" cy="${y + h * .2}" r="${w > 50 ? 7 : 5}" fill="#e8b64c"/>`}</g>`).join('')}</svg>`;
const POCKET = { a: 'There is an old bus ticket in this pocket. No key!', b: 'There is a sweet in this pocket. No key!', d: 'There is a glove in this pocket. No key!' };

function Coat(g) {
    if (g.s.f.coat) { g.cap('It is a warm blue coat. The pockets are empty now.'); return; }
    g.panel('A blue coat', `<p lang="en">The coat has got four pockets. Where is the small key?</p>${COAT}<p class="esc-msg" lang="en"></p>`, body => {
        const pick = e => {
            const p = e.target.closest('[data-pocket]'); if (!p) return;
            if (p.dataset.pocket === 'c') { g.close(); g.s.f.coat = true; g.add('smallkey'); g.cap('You have got a small key! What does it open?'); } else { g.wrong(); body.querySelector('.esc-msg').textContent = POCKET[p.dataset.pocket]; }
        };
        body.onclick = pick; body.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(e); } };
    });
}

function Desk(g) {
    if (g.s.f.drawer) { g.panel('The drawer', `<p lang="en">The drawer is open. There is only a card in it now.</p>${g.paper('cat')}`); return; }
    g.panel('The drawer', `<p lang="en">The desk has got one drawer. It is locked.</p>${g.useBar()}<p class="esc-msg" lang="en"></p>`, body => {
        body.onclick = e => {
            const b = e.target.closest('[data-use]'); if (!b) return;
            if (b.dataset.use !== 'smallkey') { g.wrong(); body.querySelector('.esc-msg').textContent = 'That does not open the drawer.'; return; }
            g.s.f.drawer = true; g.drop('smallkey'); g.sound('open'); g.note('cat'); g.add('torch');
            g.panel('The drawer is open!', `<p lang="en">There is a torch in the drawer. You take it. There is a card, too.</p>${g.paper('cat')}`);
            g.cap('You have got a torch. But it does not work.');
        };
    });
}

function Cupboard(g) {
    if (g.s.f.fed) { g.cap('This is the food cupboard. Biscuit is not hungry now.'); return; }
    g.panel('The food cupboard', `<p lang="en">There is some food in the cupboard. You can take one thing.</p><div class="esc-food">${FOOD.map(f => `<button data-food="${f}">${ICON[f]}<span>${f}</span></button>`).join('')}</div>`, body => {
        body.onclick = e => {
            const b = e.target.closest('[data-food]'); if (!b) return;
            g.s.items = g.s.items.filter(i => !FOOD.includes(i));
            g.add(b.dataset.food); g.close(); g.cap(`You have got the ${b.dataset.food}. Who is hungry?`);
        };
    });
}

function Cat(g) {
    if (g.s.f.fed) { g.cap('Biscuit is happy. He is eating his fish.'); return; }
    g.panel('Biscuit the cat', `<p lang="en">The cat is sleeping on the chair. There is some paper under the cat!</p>${g.useBar()}<p class="esc-msg" lang="en"></p>`, body => {
        body.onclick = e => {
            const b = e.target.closest('[data-use]'); if (!b) return;
            const u = b.dataset.use, msg = body.querySelector('.esc-msg');
            if (u === 'fish') { g.close(); g.s.f.fed = true; g.drop('fish'); g.sound('open'); g.cap('Meow! Biscuit loves fish. He gets up. Look at the chair!'); return; }
            g.wrong();
            msg.textContent = u === 'milk' ? 'Meow! He does not like milk.' : u === 'cheese' ? 'Meow! He never eats cheese.' : u === 'meat' ? 'Meow! Not today. It is Monday.' : 'The cat opens one eye. This is not food!';
        };
    });
}

function Books(g) {
    if (g.s.f.case) { if (!g.s.notes.includes('diary')) { g.note('diary'); g.sound('get'); } g.panel('A secret place', `<p lang="en">There is a diary behind the books.</p>${g.paper('diary')}`); return; }
    const want = ['green', 'red', 'blue', 'yellow']; let done = [];
    g.panel('The bookcase', `<p lang="en">There are four big books on this shelf. You can push them.</p><div class="esc-books">${SHELF.map(c => `<button data-book="${c}" style="background:${BOOKS[c][0]}" aria-label="the ${c} book"><span>${BOOKS[c][1]}</span></button>`).join('')}</div><p class="esc-msg" lang="en"></p>`, body => {
        body.onclick = e => {
            const b = e.target.closest('[data-book]'); if (!b || done.includes(b.dataset.book)) return;
            done.push(b.dataset.book); b.classList.add('in'); g.sound('tap');
            body.querySelector('.esc-msg').textContent = `${done.length}. the ${b.dataset.book} book`;
            if (done.length < 4) return;
            if (done.join() === want.join()) { g.s.f.case = true; g.note('diary'); g.sound('open'); g.flag('case'); g.panel('Click! It opens!', `<p lang="en">There is a secret place behind the books. You find a diary.</p>${g.paper('diary')}`); g.cap('The diary says something about the clock.'); return; }
            g.wrong(); done = [];
            body.querySelector('.esc-msg').textContent = 'Nothing happens. The books come out again.';
            body.querySelectorAll('.in').forEach(x => x.classList.remove('in'));
        };
    });
}

function Clock(g) {
    if (g.s.f.clock) { g.cap('It is half past three. The little door in the clock is open.'); return; }
    let t = 600; // perc: 10:00-kor allt meg
    const face = () => `<svg viewBox="0 0 220 220" class="esc-art clock"><circle cx="110" cy="110" r="106" fill="#c98a1b"/><circle cx="110" cy="110" r="96" fill="#fff7e0"/>${N(60, i => `<path d="M110 18v${i % 5 ? 4 : 9}" stroke="#3b2413" stroke-width="${i % 5 ? 1.2 : 3}" transform="rotate(${i * 6} 110 110)"/>`)}${N(12, i => { const a = (i + 1) * Math.PI / 6; return `<text x="${110 + 73 * Math.sin(a)}" y="${117 - 73 * Math.cos(a)}">${i + 1}</text>`; })}<path d="M110 118V62" stroke="#3b2413" stroke-width="8" stroke-linecap="round" transform="rotate(${t / 2} 110 110)"/><path d="M110 122V34" stroke="#c0392b" stroke-width="4.5" stroke-linecap="round" transform="rotate(${t * 6 % 360} 110 110)"/><circle cx="110" cy="110" r="7" fill="#3b2413"/></svg>`;
    g.panel('The old clock', `<p lang="en">The clock does not work, but you can move its hands. There is a little door in it.</p><div data-face>${face()}</div>
        <div class="esc-clock"><span><button data-t="-60" aria-label="egy órával vissza">−</button><b lang="en">hour</b><button data-t="60" aria-label="egy órával előre">+</button></span><span><button data-t="-5" aria-label="öt perccel vissza">−</button><b lang="en">minutes</b><button data-t="5" aria-label="öt perccel előre">+</button></span></div>
        <button class="btn btn-lp" data-ok>Open the little door</button><p class="esc-msg" lang="en"></p><p class="esc-tip"></p>`, body => {
        body.onclick = e => {
            const b = e.target.closest('[data-t]');
            if (b) { t = (t + Number(b.dataset.t) + 720) % 720; body.querySelector('[data-face]').innerHTML = face(); return; }
            if (!e.target.closest('[data-ok]')) return;
            if (t === 210) {
                g.s.f.clock = true; g.sound('open'); g.note('dark'); g.add('battery');
                g.panel('Ding dong!', `<p lang="en">The little door opens. There is a battery and a note.</p>${g.paper('dark')}`); g.cap('You have got a battery. What needs a battery?'); return;
            }
            g.wrong();
            body.querySelector('.esc-msg').textContent = 'The little door is closed. This is not tea time.';
            body.querySelector('.esc-tip').textContent = t === 150 ? 'Vigyázz: a half past three nem „fél három”! Három óra UTÁN van fél órával.' : '';
        };
    });
}

function Picture(g) {
    if (!g.s.f.pic) {
        g.panel('A picture of the sea', `<svg viewBox="0 0 190 134" class="esc-art pic-big">${PIC}</svg><p lang="en">There is a boat on the sea. There are some birds in the sky.</p><button class="btn btn-lp" data-behind>Look behind the picture</button>`, body => {
            body.querySelector('[data-behind]').onclick = () => { g.flag('pic'); g.sound('open'); Safe(g); };
        });
        return;
    }
    if (g.has('doorkey') || g.s.f.key) { g.cap('The safe is empty now.'); return; }
    Safe(g);
}
function Safe(g) {
    const d = [0, 0, 0];
    g.panel('A safe!', `<p lang="en">There is a safe behind the picture. You need three numbers.</p><div class="esc-safe">${d.map((_, i) => `<span><button data-d="${i}" data-n="1" aria-label="${i + 1}. szám fel">▲</button><b>0</b><button data-d="${i}" data-n="9" aria-label="${i + 1}. szám le">▼</button></span>`).join('')}</div>
        <div class="d-flex flex-wrap justify-content-center gap-2"><button class="btn btn-lp" data-ok>Open the safe</button><button class="btn btn-outline-secondary" data-see>Look at the picture again</button></div><p class="esc-msg" lang="en"></p>`, body => {
        body.onclick = e => {
            const b = e.target.closest('[data-d]');
            if (b) { const i = Number(b.dataset.d); d[i] = (d[i] + Number(b.dataset.n)) % 10; body.querySelectorAll('.esc-safe b')[i].textContent = d[i]; g.sound('tap'); return; }
            if (e.target.closest('[data-see]')) { g.panel('A picture of the sea', `<svg viewBox="0 0 190 134" class="esc-art pic-big">${PIC}</svg><button class="btn btn-lp" data-back>Back to the safe</button>`, x => { x.querySelector('[data-back]').onclick = () => Safe(g); }); return; }
            if (!e.target.closest('[data-ok]')) return;
            if (d.join('') === '542') { g.close(); g.flag('safe'); g.sound('open'); g.add('doorkey'); g.cap('The safe is open. You have got the door key!'); return; }
            g.wrong(); body.querySelector('.esc-msg').textContent = 'The safe does not open. Count again!';
        };
    });
}

function Door(g) {
    if (g.s.f.key) return Lion(g);
    g.panel('The door', `<p lang="en">The door is locked. There is a gold lion on the door. He is looking at you.</p>${g.useBar()}<p class="esc-msg" lang="en"></p>`, body => {
        body.onclick = e => {
            const b = e.target.closest('[data-use]'); if (!b) return;
            if (b.dataset.use !== 'doorkey') { g.wrong(); body.querySelector('.esc-msg').textContent = 'That does not open the door.'; return; }
            g.s.f.key = true; g.drop('doorkey'); g.sound('open'); Lion(g);
        };
    });
}
function Lion(g) {
    const tiles = ['please', 'go', 'Can', 'going', 'out', 'me', 'I'], ok = ['can i go out please', 'please can i go out', 'can i please go out'];
    let line = [];
    g.panel('The lion speaks!', `<p class="esc-lion" lang="en">“Good, you have got the key! But I am a polite lion. You want to leave the room. Ask me a nice question!”</p><div class="esc-line" lang="en"></div><div class="esc-tiles"></div>
        <button class="btn btn-lp" data-ok>Ask the lion</button><p class="esc-msg" lang="en"></p>`, body => {
        const Draw = () => {
            body.querySelector('.esc-line').innerHTML = line.length ? line.map((i, n) => `<button data-out="${n}">${tiles[i]}</button>`).join('') + '<i>?</i>' : '<span class="text-muted">Rakd össze a kérdést a szavakból.</span>';
            body.querySelector('.esc-tiles').innerHTML = tiles.map((t, i) => `<button data-in="${i}" ${line.includes(i) ? 'disabled' : ''}>${t}</button>`).join('');
        };
        Draw();
        body.onclick = e => {
            const a = e.target.closest('[data-in]'), b = e.target.closest('[data-out]');
            if (a) { line.push(Number(a.dataset.in)); Draw(); return; }
            if (b) { line.splice(Number(b.dataset.out), 1); Draw(); return; }
            if (!e.target.closest('[data-ok]')) return;
            const q = line.map(i => tiles[i]).join(' ').toLowerCase();
            if (ok.includes(q)) { g.close(); g.flag('open'); g.cap('“Yes, you can!” The door is open!'); setTimeout(() => { if (g.root.isConnected) g.finish(); }, 1700); return; }
            g.wrong();
            body.querySelector('.esc-msg').textContent = q === 'can i go out' ? '“And the magic word?”' : '“Sorry, I don’t understand. Try again!”';
        };
    });
}

function Lamp(g) {
    if (!g.has('light')) { g.cap('The lamp is on. It is dark outside, so you need the lamp.'); return; }
    g.panel('The lamp', '<p lang="en">The lamp is on.</p><button class="btn btn-lp" data-off>Turn off the lamp</button>', body => {
        body.querySelector('[data-off]').onclick = () => { g.close(); g.flag('dark'); g.cap(g.s.f.asked ? 'It is dark again.' : 'It is dark! Move the light of the torch. Find three questions.'); };
    });
}

const SPOTS = { q1: [126, 218], q2: [560, 636], q3: [1080, 410] };
const LOOK = {
    rug: 'This is a red rug. There is nothing under it.', plant: 'This is a big green plant in a brown pot.', plant2: 'This is a small plant. It is next to the window.',
    window: 'It is night. You can see the moon and the snow. The window is locked, too.', candles: 'These are candles. They are on the bookcase.', candle2: 'This is a candle. It is on the desk.', candle3: 'This is a candle. It is in front of the window.',
};

export default {
    rate: .8,
    voices: { Grandpa: 'm' },
    notes: NOTES, items: ITEMS, hints: HINTS, step: Step, scene: Scene, ending: GRANDPA,
    start: 'You are in Grandpa’s study. The door is locked. Look around!',
    intro: 'You are in Grandpa’s study. Grandpa is in the garden. The door is locked! Find the key and open the door.',
    words: ['door', 'key', 'coat', 'pocket', 'drawer', 'torch', 'battery', 'cupboard', 'candle', 'picture', 'clock', 'chair', 'half past three', 'behind'],
    vocab: VOCAB,
    tap(id, g) {
        if (LOOK[id]) { g.cap(LOOK[id]); return; }
        if (id === 'letter') { g.note('letter'); g.panel('A letter', g.paper('letter')); g.cap('Grandpa says: start with the blue coat.'); return; }
        if (id === 'chair') { if (!g.s.f.fed) return Cat(g); g.note('books'); g.flag('paper'); g.panel('Under the cat', `<p lang="en">There is some paper on the chair.</p>${g.paper('books')}`); return; }
        ({ coat: Coat, desk: Desk, cupboard: Cupboard, cat: Cat, bookcase: Books, clock: Clock, picture: Picture, door: Door, lamp: Lamp })[id](g);
    },
    item(id, g) {
        if (id === 'torch') {
            const can = g.has('battery');
            g.panel('The torch', `<div class="esc-big">${ICON.torch}</div><p lang="en">The torch does not work. ${can ? 'You have got a battery!' : 'It needs a battery.'}</p>${can ? '<button class="btn btn-lp" data-put>Put the battery in</button>' : ''}`, body => {
                const b = body.querySelector('[data-put]');
                if (b) b.onclick = () => { g.close(); g.drop('battery'); g.drop('torch'); g.add('light'); g.cap('The torch works! Now turn off the lamp.'); };
            });
            return;
        }
        g.cap({ light: 'The torch works. You need it in the dark.', battery: 'This is a battery. Your torch needs it.', smallkey: 'This is a small key. It opens something small.', doorkey: 'This is the door key. Go to the door!' }[id] || `This is some ${id}. Who is hungry?`);
    },
    beam(x, y, g) {
        const c = g.svg.querySelector('.esc-beam'); c.setAttribute('cx', x); c.setAttribute('cy', y);
        if (g.s.f.asked) return;
        for (const [q, [qx, qy]] of Object.entries(SPOTS)) if (!g.s.notes.includes(q) && Math.hypot(x - qx, y - qy) < 70) {
            g.note(q); g.sound('get');
            const n = Object.keys(SPOTS).filter(k => g.s.notes.includes(k)).length;
            if (n === 3) g.flag('asked');
            g.cap(`${NOTES[q].lines[0].slice(3)} ${n === 3 ? 'You have got three questions. Turn on the lamp and count!' : ''}`);
        }
    },
};
