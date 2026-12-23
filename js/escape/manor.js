// C1 szoba: The Manor Library. Sorok kozott olvasas, ironia, brit visszafogottsag, idiomak, jogi szoveg, inverzio.
// Lanc: ugyved levele -> ki vetette meg (Beatrix) -> negy konyvcim -> szef 1606 (ujsag) -> vegrendelet (kepeslap, tavirat) -> pecset (Thorne)
// -> a komornyik mondatai -> felirat az ajton inverzioval.
import { N, hot, useOn, codeLock, pick, order, tiles, dialog, leave } from './kit.js';

const KIN = { edmund: ['Edmund', '#7a3b3b', '#efc5a2', '#5a3a1e'], beatrix: ['Beatrix', '#5b4a7a', '#f3d5b8', '#d8d3cb'], thorne: ['Mr Thorne', '#5c6b3a', '#d9a47c', '#8b8780'], cordelia: ['Cordelia', '#2f6b7a', '#f0caa8', '#8a3f22'] };
const person = (k) => { const [, coat, skin, hair] = KIN[k]; return `<path d="M-34 62c0-28 14-36 34-36s34 8 34 36Z" fill="${coat}"/>${k === 'cordelia' ? `<path d="M-26 34q-10-66 26-66t26 66Z" fill="${hair}"/>` : ''}<path d="M-8 18h16v14q-8 7-16 0Z" fill="${skin}"/><path d="M-19-4c0-17 9-23 19-23s19 6 19 23c0 19-9 29-19 29s-19-10-19-29Z" fill="${skin}"/>${{
    edmund: `<path d="M-21-6q-3-28 21-28t21 28q-4-14-14-16-14 4-28 0-0 6 0 16Z" fill="${hair}"/><path d="M-9 11q9-7 18 0-9 4-18 0Z" fill="${hair}"/><path d="m-7 32 7 8 7-8 0 14-7-5-7 5Z" fill="#e8b64c"/>`,
    beatrix: `<path d="M-23-2q-4-32 23-32t23 32q-3-13-12-18-11 5-22 0-9 5-12 18Z" fill="${hair}"/><circle cx="0" cy="-38" r="11" fill="${hair}"/><g fill="#fff7e8">${N(7, i => `<circle cx="${-15 + i * 5}" cy="${34 + Math.sin(i / 6 * Math.PI) * 6}" r="3"/>`)}</g>`,
    thorne: `<path d="M-30-16q30-14 60 0-30 10-60 0Z" fill="#a58a4a"/><path d="M-18-18q2-20 18-20t18 20Z" fill="#b99b55"/><path d="M-19 4q4 26 19 26t19-26q-8 8-19 8T-19 4Z" fill="${hair}"/>`,
    cordelia: `<path d="M-21-2q-2-28 21-28t21 28q-8-16-22-18-12 4-20 18Z" fill="${hair}"/>` }[k]}<circle cx="-7" cy="-3" r="2.4" fill="#241a14"/><circle cx="7" cy="-3" r="2.4" fill="#241a14"/><path d="M-11-9q4-3 8 0M3-9q4-3 8 0" stroke="#241a14" stroke-width="1.8" fill="none"/><path d="${k === 'beatrix' ? 'M-5 13q5-3 10 0' : 'M-6 12q6 5 12 0'}" stroke="#9a4436" stroke-width="2.2" fill="none" stroke-linecap="round"/>`; };
const bust = k => `<svg viewBox="-42 -54 84 116">${person(k)}</svg>`;
const BOOKS = [['straw', 'The Last Straw', '#6b4a5e'], ['silence', 'A Deafening Silence', '#2f5f7a'], ['away', 'Passing Away', '#5b3f2a'], ['gifts', 'Free Gifts', '#8f2f3c'], ['storm', 'A Storm in a Teacup', '#3f6b52'], ['beans', 'Spilling the Beans', '#a8762c']];
const ICON = {
    brass: '<svg viewBox="0 0 48 48"><g fill="none" stroke="#c98a1b" stroke-width="5"><circle cx="13" cy="24" r="8"/><path d="M21 24h22M36 24v9M43 24v7"/></g><circle cx="13" cy="24" r="2.5" fill="#c98a1b"/></svg>',
    seal: '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="18" fill="#a5262c"/><circle cx="24" cy="24" r="12" fill="none" stroke="#e58a86" stroke-width="2.5"/><path d="M24 32V18M24 24l-6-5M24 24l6-5M24 29l-5-4M24 29l5-4" stroke="#f7c9c4" stroke-width="2.5"/></svg>',
};

function Scene() {
    const px = { edmund: 596, beatrix: 702, thorne: 808, cordelia: 914 };
    return `<svg class="esc-svg" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid meet"><defs>
        <linearGradient id="mnWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a1f2b"/><stop offset="1" stop-color="#74303a"/></linearGradient>
        <pattern id="mnPat" width="56" height="72" patternUnits="userSpaceOnUse"><path d="M28 8c12 10 12 20 0 32C16 28 16 18 28 8ZM28 40v14M14 54q14-10 28 0" fill="none" stroke="#e8b64c" stroke-width="2" opacity=".17"/></pattern>
        <linearGradient id="mnOak" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a2114"/><stop offset=".5" stop-color="#54301d"/><stop offset="1" stop-color="#3a2114"/></linearGradient>
        <radialGradient id="mnFire"><stop offset="0" stop-color="#ffb14e" stop-opacity=".6"/><stop offset="1" stop-color="#ffb14e" stop-opacity="0"/></radialGradient>
        <linearGradient id="mnSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3a4d"/><stop offset="1" stop-color="#5f7488"/></linearGradient></defs>
      <rect width="1200" height="540" fill="url(#mnWall)"/><rect width="1200" height="540" fill="url(#mnPat)"/><path d="M0 0h1200v26H0Z" fill="#3a2114"/><path d="M0 26h1200v7H0Z" fill="#c98a1b"/>
      <path d="M0 440h1200v100H0Z" fill="#3a2114"/><path d="M0 434h1200v9H0Z" fill="#6a3d25"/>${N(12, i => `<rect x="${i * 102 + 8}" y="456" width="84" height="68" fill="none" stroke="#5a3420" stroke-width="3"/>`)}
      <path d="M0 540h1200v160H0Z" fill="#6b4128"/>${N(20, i => `<path d="M${i * 66 - 20} 540l33 80-33 80M${i * 66 + 13} 540l33 80-33 80" stroke="#50301d" stroke-width="2.5" fill="none"/>`)}
      <path d="M330 582h640l60 104H270Z" fill="#24425c"/><path d="M350 592h600l44 84H306Z" fill="none" stroke="#c98a1b" stroke-width="5"/><path d="M650 608l40 26-40 26-40-26Z" fill="#c98a1b" opacity=".55"/>

      ${hot('door', 'oak door', `<path d="M18 92h192v450H18Z" fill="#2b170d"/><g class="door-out"><path d="M34 540V200q0-92 80-92t80 92v340Z" fill="#b9d6e2"/><path d="M34 440q80-60 160-10v110H34Z" fill="#6d9a62"/><path d="M96 540q10-70 22-96 22 40 40 96Z" fill="#d8c7a0"/><circle cx="146" cy="190" r="20" fill="#fff0bf"/></g><g class="door-leaf"><path d="M34 540V200q0-92 80-92t80 92v340Z" fill="#6a3d25"/><path d="M74 130v410M114 108v432M154 130v410" stroke="#54301d" stroke-width="4"/><path d="M34 236h70M34 460h70" stroke="#26282b" stroke-width="13" stroke-linecap="round"/><rect x="66" y="284" width="96" height="40" rx="3" fill="#c98a1b"/><path d="M76 296h76M76 304h60M76 312h70" stroke="#6b4508" stroke-width="3"/><circle cx="172" cy="370" r="13" fill="none" stroke="#c98a1b" stroke-width="6"/><circle cx="172" cy="402" r="5" fill="#1b0f08"/></g>`)}
      ${hot('bell', 'bell rope', `<rect x="220" y="33" width="34" height="330" fill="transparent"/><path d="M237 33v284" stroke="#c98a1b" stroke-width="8"/><path d="M237 33v284" stroke="#8f2f3c" stroke-width="3" stroke-dasharray="9 7"/><path d="M228 316h18l6 40h-30Z" fill="#c98a1b"/><circle cx="237" cy="314" r="9" fill="#e8b64c"/>`)}

      ${hot('bookcase', 'bookcase', `<path d="M266 66h262v476H266Z" fill="url(#mnOak)"/><path d="M258 58h278v14H258Z" fill="#6a3d25"/>${[84, 176, 370, 458].map((y, r) => `<rect x="280" y="${y}" width="234" height="76" fill="#1c0e07"/>${N(16, i => { const h = [60, 52, 66, 56, 62][(i + r * 2) % 5]; return `<rect x="${283 + i * 14.4}" y="${y + 76 - h}" width="13" height="${h}" fill="${['#6b4a5e', '#8c6a42', '#3f5f58', '#7a3a34', '#4a5678', '#8a7a58', '#54402e'][(i * 3 + r) % 7]}"/><path d="M${285.5 + i * 14.4} ${y + 86 - h}h8" stroke="#d9c79a" stroke-width="2"/>`; })}`).join('')}
        <rect x="280" y="268" width="234" height="88" fill="#1c0e07"/><g class="case-door">${BOOKS.map(([, , c], i) => `<rect x="${288 + i * 37}" y="276" width="33" height="80" rx="2" fill="${c}"/><path d="M${293 + i * 37} 288h23M${293 + i * 37} 344h23" stroke="#e8c777" stroke-width="3"/>`).join('')}</g>
        <g class="case-hole"><rect x="310" y="272" width="174" height="84" fill="#59636b"/><rect x="318" y="279" width="158" height="70" fill="#87939b"/><circle cx="372" cy="314" r="22" fill="#59636b"/><path d="M372 296v36M354 314h36" stroke="#d5dce0" stroke-width="5"/><rect x="416" y="300" width="44" height="26" fill="#14222b"/><path d="M421 313h34" stroke="#8dffdf" stroke-width="4" stroke-dasharray="5 4"/></g>`)}
      <path d="M492 60l44 482M524 60l44 482" stroke="#8a5232" stroke-width="7" pointer-events="none"/>${N(8, i => `<path d="M${497 + i * 5} ${112 + i * 54}h32" stroke="#8a5232" stroke-width="6" pointer-events="none"/>`)}

      ${hot('portraits', 'four portraits', Object.entries(px).map(([k, x]) => `<g class="pt-${k}"><rect x="${x - 45}" y="56" width="90" height="124" fill="#c98a1b"/><rect x="${x - 37}" y="64" width="74" height="108" fill="#2c3a3a"/><svg x="${x - 37}" y="64" width="74" height="108" viewBox="-37 -46 74 108">${person(k)}</svg></g>`).join('') + `<g class="pt-hole"><rect x="661" y="60" width="82" height="116" fill="#1c0e07"/></g>`)}

      <circle cx="720" cy="470" r="230" fill="url(#mnFire)" pointer-events="none"/>
      ${hot('fire', 'fireplace', `<path d="M596 268h248v274H596Z" fill="#cbbfae"/><path d="M640 330h160v212H640Z" fill="#1b0f0a"/><path d="M640 372q80-70 160 0v-42H640Z" fill="#cbbfae"/><path d="M612 300v242M828 300v242" stroke="#a69a88" stroke-width="7"/><path d="M666 516h108" stroke="#54301d" stroke-width="16" stroke-linecap="round"/><g class="flame"><path d="M680 512c-22-34 8-52 10-86 22 18 26 34 24 48 10-10 12-24 10-34 28 26 40 48 24 72Z" fill="#e8652c"/><path d="M698 512c-12-22 6-34 10-52 18 20 34 34 20 52Z" fill="#ffc34e"/></g><path d="M652 524h136v7H652Z" fill="#26282b"/>`)}
      <path d="M576 254h288v17H576Z" fill="#e0d6c6"/>
      ${hot('postcard', 'postcard', `<g transform="rotate(-5 636 232)"><path d="M600 208h72v47h-72Z" fill="#fff7e8"/><path d="M604 212h36v39h-36Z" fill="#5fa8c9"/><path d="M604 236l12-12 10 8 14-14v33h-36Z" fill="#e8a04c"/><path d="M646 220h20M646 228h20M646 236h14" stroke="#8a7a60" stroke-width="2"/></g>`)}
      ${hot('telegram', 'telegram', `<g transform="rotate(4 806 230)"><path d="M766 206h80v49h-80Z" fill="#efdca4"/><path d="M774 216h40" stroke="#8f2f3c" stroke-width="5"/><path d="M774 228h64M774 236h64M774 244h44" stroke="#7a6a48" stroke-width="2.6"/></g>`)}
      <g pointer-events="none"><path d="M700 254v-30q0-20 20-20t20 20v30Z" fill="#54301d"/><circle cx="720" cy="226" r="13" fill="#fff7e0"/><path d="M720 226v-8M720 226l6 4" stroke="#241a14" stroke-width="2.4"/></g>

      ${hot('window', 'window', `<path d="M1020 74h152v262h-152Z" fill="#cbbfae"/><path d="M1032 324V150q0-64 64-64t64 64v174Z" fill="url(#mnSky)"/><path d="M1032 288q60-30 128-6v42h-128Z" fill="#3c5548"/><path d="M1120 284v-44l-14 8 14-30 14 30-14-8" stroke="#22342c" stroke-width="5" fill="#22342c"/><g stroke="#cfe0ea" stroke-width="2" opacity=".7">${N(16, i => `<path d="M${1044 + (i * 37) % 112} ${110 + (i * 53) % 190}l-5 16"/>`)}</g><path d="M1096 86v238M1032 176h128M1032 250h128" stroke="#cbbfae" stroke-width="6"/><path d="M1008 60h28q8 160-20 300h-18ZM1184 60h-28q-8 160 20 300h18Z" fill="#24425c"/><path d="M1000 52h192v13h-192Z" fill="#c98a1b"/>`)}
      ${hot('desk', 'desk', `<path d="M888 424h276v18H888Z" fill="#7a4629"/><path d="M898 442h256v100H898Z" fill="#54301d"/><path d="M908 452h76v82h-76ZM1068 452h76v82h-76Z" fill="#6a3d25" stroke="#3a2114" stroke-width="3"/><path d="M994 452h64v90h-64Z" fill="#241208"/><circle cx="946" cy="492" r="5" fill="#c98a1b"/><circle cx="1106" cy="492" r="5" fill="#c98a1b"/><path d="m914 420 72-10 20 10-72 8Z" fill="#fff7e0"/><path d="m930 419 48-6M938 422l48-6" stroke="#8a7a60" stroke-width="2"/><path d="m990 412 30-40 6 4-26 38Z" fill="#e8e3d8"/>`)}
      ${hot('seals', 'box of seals', `<rect x="1048" y="362" width="96" height="64" fill="transparent"/><path d="M1054 390h84v34h-84Z" fill="#8a5232"/><path class="sl-lid" d="M1050 380h92v13h-92Z" fill="#a5683f"/><path class="sl-open" d="M1056 352h80l6 38h-92Z" fill="#a5683f"/><g class="sl-open" fill="#a5262c"><circle cx="1068" cy="390" r="8"/><circle cx="1087" cy="390" r="8"/><circle cx="1106" cy="390" r="8"/><circle cx="1125" cy="390" r="8"/></g><circle cx="1096" cy="406" r="5" fill="#e8b64c"/>`)}
      ${hot('paper', 'newspaper', `<ellipse cx="452" cy="606" rx="96" ry="19" fill="#7a4629"/><path d="M446 612h12v56h-12ZM418 668h68v8h-68Z" fill="#54301d"/><path d="m392 602 84-17 34 14-84 18Z" fill="#f4efe4"/><path d="m410 601 62-13" stroke="#241a14" stroke-width="5"/><path d="m420 606 34-7M428 611l34-8M466 597l24-5M474 602l20-4" stroke="#8a8378" stroke-width="2"/>`)}
    </svg>`;
}

const NOTES = {
    pym: { who: 'Pym', lines: ['To whoever has had the misfortune to be locked in,', 'The late Lord Ashcombe was nothing if not eccentric. Under the terms of his will, nobody may leave this room until his heir has been established. I, for one, gave up on Tuesday.', 'Four people have written a few words in his memory. Three of them, however grudgingly, were fond of him. The fourth could not stand the man, and was far too well bred to say so.', 'His lordship hid his next instruction behind that person’s portrait.', 'Yours, with little hope, Septimus Pym, solicitor'] },
    memory: { cls: 'diary', lines: ['EDMUND, his nephew: “Uncle could be insufferable, and we seldom saw eye to eye. That said, I would have walked through fire for him.”', 'BEATRIX, his cousin: “He was a man of truly rare generosity. In sixty years, I cannot recall a second instance of it.”', 'MR THORNE, the gardener: “Never once did he say thank you. Never once did he forget my birthday, either.”', 'CORDELIA, his niece: “He bored us all rigid with those endless war stories. What I wouldn’t give to sit through one more.”'] },
    books: { who: 'Lord', lines: ['So, you can read between the lines. Let us see whether you can read the spines.', 'Take down four of my books, in this order:', 'first, the one whose title says the same thing twice;', 'next, the one whose title contradicts itself;', 'then, the one too delicate to call a thing by its name;', 'and finally, the one that is about to give a secret away.'] },
    safe: { who: 'Lord', cls: 'diary', lines: ['The safe opens to the day on which I ought to have been married: the day first, then the month.', 'We would have gone ahead with it, too, had the bridge not given way exactly a fortnight before the ceremony, with my bride on the far side of it. She took it as a sign.'] },
    news: { cls: 'news', lines: ['THE ASHCOMBE HERALD · Thursday, 3 June 1954', 'BRIDGE COLLAPSES', 'The old bridge over the River Ash gave way shortly before midnight last night. Mercifully, no one was crossing at the time. The council, which had been warned about its condition in April, described the news as “wholly unexpected”.'] },
    will: { who: 'Lord', lines: ['I leave the house to my nephew Edmund, save in the event that he has set foot abroad since my last birthday, in which case he shall receive nothing but my regrets.', 'Failing him, it shall pass to my niece Cordelia, provided that she remain unmarried.', 'Should neither of them qualify, the house shall go to whichever of the remaining two bore me no ill will.', 'Break the seal of the rightful heir. Break the wrong one, and I shall think less of you.'] },
    postcard: { who: 'Edmund', lines: ['Lisbon, 9 April', 'Dear Uncle, belated birthday wishes! I hope last week’s celebrations weren’t too much of an ordeal.', 'The weather here is glorious, and I dare say you would loathe every minute of it.', 'Yours, Edmund'] },
    telegram: { cls: 'news', lines: ['TELEGRAM · 2 May', 'DEAR UNCLE STOP CEREMONY WENT OFF WITHOUT A HITCH STOP HUGO ONLY FAINTED ONCE STOP HONEYMOON IN SCOTLAND STOP LOVE CORDELIA'] },
};
const ITEMS = { seal: { name: 'broken seal', svg: ICON.seal }, brass: { name: 'brass key', svg: ICON.brass } };
const HINTS = {
    pym: { at: 'desk', text: ['Az íróasztalon egy levél vár.', 'Az ügyvéd írja le, mi a feladat.', 'Koppints az íróasztalra.'] },
    portraits: { at: 'portraits', text: ['A négy arckép mellett négy emlékező mondat olvasható.', 'Keresd a mérgező dicséretet! „I cannot recall a second instance of it”: hatvan év alatt nem emlékszik MÁSODIK esetre, vagyis egyszer volt nagylelkű.', 'Beatrix.'] },
    books: { at: 'bookcase', text: ['Hat könyvcím közül négy kell.', 'Szószaporítás (kétszer ugyanaz), önellentmondás, szépítő kifejezés, végül egy szólás a titok kikotyogására.', 'Free Gifts, A Deafening Silence, Passing Away, Spilling the Beans.'] },
    safe: { at: 'bookcase', text: ['A széfhez dátum kell. A híd leomlásának napját az újságból tudod meg.', 'had the bridge not given way = ha a híd nem omlott volna le; a fortnight = két hét. Az újság június 3-i, de a híd „last night” omlott le!', 'Június 2. + 14 nap = június 16., vagyis 1606.'] },
    will: { at: 'seals', text: ['A pecsétes doboz az íróasztalon van. Ki az örökös? A párkányon két fontos küldemény áll.', 'save in the event that = kivéve, ha. Edmund a születésnap UTÁN külföldről írt. „Went off without a hitch” = simán lezajlott, tehát Cordelia férjnél van. A maradék kettőből az örököl, aki nem viselt haragot (ill will).', 'Mr Thorne, a kertész.'] },
    butler: { at: 'bell', text: ['Megvan az örökös, de a kulcs a komornyiknál van. Hívd ide!', 'Az angolok gyakran enyhén fogalmaznak: a „very brave” itt azt jelenti, hogy őrültség, az „a little disappointed” pedig azt, hogy dühös.', '„You think I’m being foolish.”, „Nobody was sorry she was away.”, „You were furious.”'] },
    door: { at: 'door', text: ['Megvan a kulcs az ajtóhoz.', 'Ha a mondat Never szóval kezdődik, fordított szórend jön: Never have I…', 'Never before have I been so glad to leave'] },
};
function Step(g) {
    const f = g.s.f, n = g.s.notes;
    if (g.has('brass') || f.key) return 'door';
    if (g.has('seal')) return 'butler';
    if (n.includes('will')) return 'will';
    if (f.case) return 'safe';
    if (n.includes('books')) return 'books';
    return n.includes('pym') ? 'portraits' : 'pym';
}

function Portraits(g) {
    if (g.s.f.port) { g.panel('Behind Beatrix’s portrait', g.paper('books')); return; }
    g.note('memory');
    pick(g, { title: 'The four portraits', text: 'A few words have been framed beneath each portrait. Whose do you look behind?', html: g.paper('memory'), cls: 'esc-opts pics', ans: 'beatrix',
        opts: Object.keys(KIN).map(k => ({ id: k, html: bust(k) + KIN[k][0] })),
        bad: { edmund: 'There is only wallpaper. For all his complaints, Edmund was devoted to him.', thorne: 'There is only wallpaper. Mr Thorne noticed the kindness behind the silence.', cordelia: 'There is only wallpaper. Cordelia clearly misses the old man.' },
        onOk() { g.note('books'); g.flag('port'); g.panel('Behind Beatrix’s portrait', `<p lang="en">A backhanded compliment if ever there was one. There is an envelope behind the frame.</p>${g.paper('books')}`); g.cap('The bookcase, then. Mind the titles.'); } });
}
function Bookcase(g) {
    if (g.s.notes.includes('will')) { g.panel('The will', g.paper('will')); return; }
    if (g.s.f.case) return Safe(g);
    order(g, { title: 'The middle shelf', text: 'Six volumes stand out from the rest. Which four do you take down, and in what order?', cls: 'esc-books six', btn: 'Take them down',
        opts: BOOKS.map(([id, name, c]) => ({ id, name, html: `<span>${name}</span>`, style: `background:${c}` })), ans: ['gifts', 'silence', 'away', 'beans'],
        bad: 'Nothing stirs. The books slide back into place, somewhat smugly.',
        onOk() { g.note('safe'); g.flag('case'); g.cap('The shelf has swung open to reveal a safe.'); Safe(g); } });
}
function Safe(g) {
    codeLock(g, { title: 'The hidden safe', text: 'A card has been pinned to the safe.', html: g.paper('safe'), ans: '1606', btn: 'Open the safe', bad: 'The safe remains resolutely shut.', onOk() {
        g.note('will'); g.flag('safe'); g.panel('The last will of Lord Ashcombe', g.paper('will')); g.cap('Who is the rightful heir? There must be some evidence in this room.');
    } });
}
function Seals(g) {
    if (g.s.f.seals) { g.cap('Mr Thorne’s seal has been broken. The others had better be left alone.'); return; }
    if (!g.s.notes.includes('will')) { g.cap('Four wax seals, each bearing a name. It would be unwise to break one without good reason.'); return; }
    pick(g, { title: 'The box of seals', text: 'Whose seal do you break?', cls: 'esc-opts pics', ans: 'thorne', opts: Object.keys(KIN).map(k => ({ id: k, html: bust(k) + KIN[k][0] })),
        bad: { edmund: 'Edmund? Has he really stayed at home since the birthday? Look at his postcard again.', cordelia: 'Cordelia? Check what became of the ceremony mentioned in her telegram.', beatrix: 'Beatrix? After what she wrote about him?' },
        onOk() { g.close(); g.s.f.seals = true; g.add('seal'); g.cap('The gardener! Inside the seal, a tiny note reads: “Ring for Crane. He has the key.”'); } });
}
function Bell(g) {
    if (!g.has('seal')) { g.cap(g.s.f.seals ? 'Crane has done his duty. There is no need to disturb him again.' : 'You ring. A distant voice replies: “Not until an heir has been found, I’m afraid.”'); return; }
    dialog(g, { title: 'Crane, the butler', intro: 'Crane opens a small hatch in the wall. He never says quite what he means. Show him that you understand.', turns: [
        { text: 'So it’s to be the gardener. That is a very brave conclusion, if I may say so.', opts: ['You admire my courage.', 'You think I’m being foolish.', 'You had reached the same conclusion.'], ok: 1, bad: '“Quite. Perhaps we might begin again.”' },
        { text: 'I see. I wouldn’t go so far as to say that Miss Beatrix was missed at the funeral.', opts: ['Nobody was sorry she was away.', 'Everyone wished she had come.', 'She arrived too late for the service.'], ok: 0, bad: '“With respect, that is one way of looking at it. Shall we start over?”' },
        { text: 'Indeed. When she left with the silver spoons, I was a little disappointed.', opts: ['You hardly noticed.', 'You had rather expected it.', 'You were furious.'], ok: 2, bad: '“How interesting. Once more, from the beginning.”' },
    ], onOk() { g.close(); g.s.f.bell = true; g.drop('seal'); g.add('brass'); g.cap('“You’ll do very nicely.” Crane passes you a brass key through the hatch.'); } });
}
function Door(g) {
    if (g.s.f.key) return Motto(g);
    useOn(g, 'The oak door', 'The door is locked, and a brass plate on it bears half a sentence. Not even Mr Pym could talk his way out.', { brass() { g.s.f.key = true; g.drop('brass'); g.sound('open'); Motto(g); } }, 'That is of no use here.');
}
function Motto(g) {
    tiles(g, { title: 'The brass plate', html: '<p class="esc-lion" lang="en">The key turns, but the door will not budge. The plate reads: <b>“Leave as my guests always have: with a sentence that begins with the word NEVER.”</b></p>',
        words: ['glad', 'have', 'I', 'Never', 'been', 'to', 'was', 'before', 'so', 'leave', 'leaving'], ok: ['never before have i been so glad to leave', 'never have i been so glad to leave', 'never have i before been so glad to leave'], btn: 'Say it aloud',
        hint: q => (!q.startsWith('never') ? 'It has to begin with NEVER.' : /i have|i was/.test(q) ? 'Hardly. Once NEVER comes first, the rest must be turned around.' : 'The door is unmoved. Something is still out of place.'),
        onOk() { leave(g, 'With a sigh that sounds suspiciously like laughter, the door swings open.'); } });
}

const LORD = `<svg viewBox="0 0 160 160" class="esc-gp" aria-hidden="true"><circle cx="80" cy="80" r="78" fill="#d9c08a"/><path d="M20 160c4-34 28-44 60-44s56 10 60 44Z" fill="#24425c"/><path d="m64 114 16 26 16-26 8 6-14 40H70l-14-40Z" fill="#fff7e8"/><path d="M70 122h20l-5 10 7 28H68l7-28Z" fill="#8f2f3c"/><path d="M66 102h28v18q-14 12-28 0Z" fill="#e6b795"/><path d="M48 70c0-24 14-36 32-36s32 12 32 36c0 28-14 44-32 44S48 98 48 70Z" fill="#f2cbab"/><path d="M46 74C36 44 54 24 82 26c26-2 40 20 32 48-4-14-10-20-18-24-16 6-32 2-40-2-4 8-8 14-10 26Z" fill="#eceae5"/><path d="M80 92c-10-9-26-4-34 4 6 0 8 6 16 6 8 1 14-2 18-6 4 4 10 7 18 6 8 0 10-6 16-6-8-8-24-13-34-4Z" fill="#eceae5"/><circle cx="66" cy="74" r="3.8" fill="#241a14"/><circle cx="94" cy="74" r="13" fill="none" stroke="#c98a1b" stroke-width="3.5"/><path d="M105 82q8 20 2 46" stroke="#c98a1b" stroke-width="2.5" fill="none"/><circle cx="94" cy="74" r="3.8" fill="#241a14"/><path d="M57 64q9-7 17-1M86 58q9-6 17 1" stroke="#d5d1c8" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M80 76q7 10-1 13" stroke="#cf9c7a" stroke-width="3.5" fill="none"/></svg>`;

const VOCAB = `
thorne|Thorne (név)|SZÓRN
edmund|Edmund (név)|EDMÖND
beatrix|Beatrix (név)|BIETRIKSZ
cordelia|Cordelia (név)|KORDÍLIE
hugo|Hugo (név)|HJÚGÓU
septimus|Septimus (név)|SZEPTIMÖSZ
pym|Pym (név)|PIM
crane|Crane (név); daru|KRÉJN
ashcombe|Ashcombe (név)|ESKÖM
heir|örökös|ER
will|végrendelet; fog (jövő idő)|VIL
ill will|harag, rosszindulat|IL VIL
ill|beteg; rossz|IL
save|kivéve (jogi, régies); megment|SZÉJV
solicitor|ügyvéd|SZÖLISZITER
fond|fond of: szeret, kedvel|FOND
fond of|kedvel valakit|FOND OV
seldom|ritkán|SZELDÖM
to see eye to eye|egyetérteni|TU SZÍ ÁJ TU ÁJ
saw|látott (see)|SZÓ
eye|szem|ÁJ
generosity|nagylelkűség|DZSENÖROSZITI
grudgingly|kelletlenül, morogva|GRADZSINGLI
to give way|leszakadni, megadni magát|TU GIV VÉJ
given|adott (give)|GIVN
way|út, mód|VÉJ
fortnight|két hét|FÓRTNÁJT
a fortnight|két hét|Ö FÓRTNÁJT
hitch|fennakadás, bökkenő|HICS
without a hitch|zökkenőmentesen|VIDZAUT Ö HICS
belated|megkésett|BILÉJTID
furious|dühös, tomboló|FJÚRIESZ
straw|szalma, szalmaszál; the last straw: az utolsó csepp a pohárban|SZTRÓ
deafening|fülsiketítő|DEFNING
silence|csend|SZÁJLENSZ
pass|átmegy, átszáll|PÁSZ
passes|átad, átmegy|PÁSZIZ
passing|passing away: elhunyás|PÁSZING
away|el, távol|EVÉJ
gifts|ajándékok|GIFTSZ
storm|vihar|SZTÓRM
teacup|teáscsésze; a storm in a teacup: sok hűhó semmiért|TÍKAP
spill|kiönt; spill the beans: kikotyogja a titkot|SZPIL
spilling|kiönt; spill the beans: kikotyogja a titkot|SZPILING
beans|bab|BÍNZ
join|csatlakozik|DZSOJN
whoever|bárki, aki|HÚEVER
whichever|bármelyik|VICSEVER
had|volt neki; (past perfect segédige)|HED
misfortune|balszerencse|MISZFÓRCSÜN
late|néhai; késő|LÉJT
lord|lord, nemesúr|LÓRD
lordship|lordság, őlordsága|LÓRDSIP
eccentric|különc|IKSZENTRIK
terms|feltételek|TÖRMZ
nobody|senki|NÓUBADI
been|volt (be)|BÍN
established|megállapított|ISZTEBLIST
written|írott (write)|RITN
few|kevés; a few: néhány|FJÚ
stand|áll; can't stand: ki nem állhatja|SZTEND
far|messze; sokkal, túlságosan|FÁR
bred|nevelt; well bred: jól nevelt|BRED
instruction|utasítás|INSZTRAKSN
person's|a személy ...-ja|PÖRSZNZ
little|kevés, kis|LITL
hope|remény|HÓUP
fourth|negyedik|FÓRSZ
uncle|nagybácsi|ANKL
insufferable|elviselhetetlen|INSZAFERÖBL
said|mondta; that said: ennek ellenére|SZED
fire|tűz|FÁJER
truly|igazán|TRÚLI
rare|ritka|RER
sixty|hatvan|SZIKSZTI
cannot|nem tud, nem lehet|KENOT
recall|felidéz|RIKÓL
instance|eset, példa|INSZTENSZ
gardener|kertész|GÁRDNER
once|egyszer|VANSZ
thank|megköszön|SZENK
either|sem; bármelyik|ÁJDZER
niece|unokahúg|NÍSZ
bored|untatott; unott|BÓRD
rigid|merev; bored us rigid: halálra untatott|RIDZSID
endless|végtelen|ENDLESZ
war|háború|VÓR
stories|történetek|SZTÓRIZ
sit|ül|SZIT
let|hagy, enged|LET
spines|könyvgerincek|SZPÁJNZ
down|le|DAUN
finally|végül|FÁJNÖLI
secret|titok|SZÍKRIT
contradicts|ellentmond|KONTRÖDIKTSZ
itself|önmaga|ITSZELF
delicate|tapintatos, finom|DELIKET
call|nevez, hív|KÓL
by|által, szerint; mellett|BÁJ
ought|ought to: kellene|ÓT
gone|elment (go)|GON
ahead|előre; go ahead: véghez visz|ÖHED
bridge|híd|BRIDZS
exactly|pontosan|IGZEKTLI
side|oldal|SZÁJD
took|vette (take)|TUK
herald|hírnök (újságcím)|HERÖLD
thursday|csütörtök|SZÖRZDÉJ
june|június|DZSÚN
collapses|összeomlik|KÖLEPSZIZ
over|fölött, át|ÓUVER
river|folyó|RIVER
ash|kőris; hamu|ES
shortly|röviddel|SÓRTLI
midnight|éjfél|MIDNÁJT
mercifully|szerencsére|MÖRSZIFULI
crossing|átkel|KROSZING
council|tanács, önkormányzat|KAUNSZIL
warned|figyelmeztetett|VÓRND
condition|állapot; feltétel|KÖNDISN
april|április|ÉJPRÖL
described|leírt, jellemzett|DISZKRÁJBD
wholly|teljesen|HÓULI
unexpected|váratlan|ANIKSZPEKTID
event|esemény; in the event that: abban az esetben, ha|IVENT
set|set foot: beteszi a lábát|SZET
foot|láb|FUT
abroad|külföldön, külföldre|ÖBRÓD
case|eset|KÉJSZ
shall|fog, kell (hivatalos)|SEL
regrets|sajnálat, részvét|RIGRETSZ
failing|failing him: ha ő nem|FÉJLING
provided|feltéve, hogy|PRÖVÁJDID
remain|marad|RIMÉJN
remains|marad|RIMÉJNZ
remaining|megmaradt|RIMÉJNING
unmarried|nem házas|ANMERID
neither|egyikük sem|NÁJDZER
qualify|megfelel a feltételnek|KVOLIFÁJ
bore|táplált, viselt (bear); untat|BÓR
break|feltör, eltör|BRÉJK
seal|pecsét|SZÍL
seals|pecsétek|SZÍLZ
rightful|jogos|RÁJTFUL
less|kevesebb; think less of: rosszabb véleménnyel van|LESZ
lisbon|Lisszabon|LIZBÖN
wishes|kívánságok|VISIZ
week's|a hét ...-ja|VÍKSZ
celebrations|ünneplés|SZELIBRÉJSNZ
weren't|(were not) nem voltak|VÖRNT
ordeal|megpróbáltatás|ÓRDÍL
glorious|gyönyörű, pompás|GLÓRIESZ
dare|mer; I dare say: gondolom|DER
loathe|utál|LÓUDZ
telegram|távirat|TELIGREM
went|ment; went off: lezajlott|VENT
fainted|elájult|FÉJNTID
honeymoon|nászút|HANIMÚN
scotland|Skócia|SZKOTLÖND
ceremony|szertartás|SZERIMÖNI
broken|törött, feltört|BRÓUKN
brass|sárgaréz|BRÁSZ
beatrix's|Beatrix ...-ja|BIETRIKSZIZ
thorne's|Thorne ...-ja|SZÓRNZ
beneath|alatt|BINÍSZ
each|minden egyes|ÍCS
whose|kinek a|HÚZ
wallpaper|tapéta|VÓLPÉJPER
complaints|panaszok|KÖMPLÉJNTSZ
devoted|odaadó; devoted to: nagyon ragaszkodik hozzá|DIVÓUTID
kindness|kedvesség|KÁJNDNÖSZ
clearly|egyértelműen|KLÍRLI
misses|hiányolja|MISZIZ
miss|hiányol; kisasszony|MISZ
missed|hiányolt; elmulasztott|MISZT
backhanded|kétélű (bók)|BEKHENDID
compliment|bók|KOMPLIMÖNT
ever|valaha|EVER
bookcase|könyvszekrény|BUKKÉJSZ
mind|figyel, vigyáz; elme|MÁJND
titles|címek|TÁJTLZ
title|cím|TÁJTL
middle|középső|MIDL
volumes|kötetek|VOLJÚMZ
rest|többi; pihenés|RESZT
stirs|moccan|SZTÖRZ
slide|csúszik|SZLÁJD
into|bele|INTU
place|hely|PLÉJSZ
somewhat|némileg|SZAMVOT
smugly|önelégülten|SZMAGLI
swung|kilendült (swing)|SZVANG
swings|lendül|SZVINGZ
reveal|felfed|RIVÍL
hidden|elrejtett|HIDN
pinned|odatűzött|PIND
resolutely|eltökélten|REZÖLÚTLI
shut|zárva; becsuk|SAT
others|többiek|ADZERZ
better|jobb; had better: jobb volna|BETER
left|hagyott (leave); bal|LEFT
wax|viasz|VEKSZ
bearing|visel|BERING
bears|visel, rajta áll|BERZ
name|név|NÉJM
unwise|nem bölcs|ANVÁJZ
reason|ok|RÍZN
box|doboz|BOKSZ
really|tényleg|RIÖLI
postcard|képeslap|PÓUSZTKÁRD
became|lett belőle (become)|BIKÉJM
mentioned|említett|MENSÖND
wrote|írt (write)|RÓUT
inside|benne|INSZÁJD
tiny|apró|TÁJNI
ring|csenget; gyűrű|RING
done|megtett (do)|DAN
duty|kötelesség|DJÚTI
disturb|zavar|DISZTÖRB
distant|távoli|DISZTÖNT
voice|hang|VOJSZ
replies|válaszol|RIPLÁJZ
afraid|I'm afraid: sajnos|EFRÉJD
butler|komornyik|BATLER
hatch|kis ajtó, ablak a falban|HECS
wall|fal|VÓL
quite|egészen, eléggé|KVÁJT
means|gondol, jelent|MÍNZ
show|megmutat|SÓU
brave|bátor (udvariasan: őrültség)|BRÉJV
conclusion|következtetés|KÖNKLÚZSN
admire|csodál|EDMÁJER
courage|bátorság|KARIDZS
foolish|ostoba|FÚLIS
reached|elért, jutott|RÍCST
same|ugyanaz|SZÉJM
perhaps|talán|PÖRHEPSZ
begin|kezd|BIGIN
begins|kezdődik|BIGINZ
beginning|kezdet|BIGINING
funeral|temetés|FJÚNERÖL
everyone|mindenki|EVRIVAN
wished|kívánta|VIST
service|szertartás; szolgáltatás|SZÖRVISZ
respect|tisztelet|RISZPEKT
indeed|valóban|INDÍD
silver|ezüst|SZILVER
disappointed|csalódott|DISZÖPOJNTID
hardly|alig; aligha|HÁRDLI
rather|inkább, meglehetősen|RÁDZER
expected|várt, számított rá|IKSZPEKTID
interesting|érdekes|INTRÖSZTING
nicely|jól, szépen|NÁJSZLI
oak|tölgy|ÓUK
sentence|mondat|SZENTENSZ
even|még ... is|ÍVN
budge|moccan|BADZS
guests|vendégek|GESZTSZ
glad|örül, boldog|GLED
aloud|hangosan|ÖLAUD
unmoved|nem hatódik meg; mozdulatlan|ANMÚVD
sigh|sóhaj|SZÁJ
sounds|hangzik|SZAUNDZ
suspiciously|gyanúsan|SZÖSZPISÖSZLI
laughter|nevetés|LÁFTER
cousin|unokatestvér|KAZN
lashing|ver, csapkod (eső)|LESING
barely|alighogy|BERLI
flair|érzék, tehetség|FLER
`;

export default {
    rate: .95, voices: { Pym: 'm', Lord: 'm', Edmund: 'm' }, notes: NOTES, items: ITEMS, hints: HINTS, step: Step, scene: Scene, ending: LORD,
    start: 'Rain is lashing the windows, and the solicitor has left a letter on the desk.',
    intro: 'You had only come to value the late Lord Ashcombe’s books. Barely had you set foot in the library when the door swung shut behind you. His lordship, it seems, had a flair for games.',
    words: ['heir', 'will', 'solicitor', 'fond of', 'to see eye to eye', 'generosity', 'grudgingly', 'to give way', 'a fortnight', 'ill will', 'without a hitch', 'belated', 'seldom', 'furious', 'save'],
    vocab: VOCAB,
    tap(id, g) {
        if (id === 'desk') { g.note('pym'); g.flag('pym'); g.panel('The solicitor’s letter', g.paper('pym')); g.cap('Someone’s kind words are not nearly as kind as they seem.'); return; }
        const read = { paper: ['news', 'The Ashcombe Herald', 'An old newspaper. Someone has kept it all these years.'], postcard: ['postcard', 'A postcard', 'A postcard from Edmund. Note the date.'], telegram: ['telegram', 'A telegram', 'A telegram from Cordelia. Telegrams were charged by the word.'] }[id];
        if (read) { g.note(read[0]); g.panel(read[1], g.paper(read[0])); g.cap(read[2]); return; }
        const look = { window: 'It is pouring with rain. Even if the window could be opened, it’s quite a drop.', fire: 'The fire has all but gone out, though the room is still pleasantly warm.' };
        if (look[id]) { g.cap(look[id]); return; }
        ({ portraits: Portraits, bookcase: Bookcase, seals: Seals, bell: Bell, door: Door })[id](g);
    },
    item(id, g) { g.cap({ seal: 'Mr Thorne’s seal. The note inside says: “Ring for Crane. He has the key.”', brass: 'A heavy brass key. It can only belong to the oak door.' }[id]); },
};
