// A2 szoba: Rosa's Kitchen. Mult ido, kozepfok, too / enough, sorrend (first, before, after), because.
// Lanc: uzenet -> uveg (bab) -> huto kulcsa -> recept -> tal -> suto 170 fok, 40 perc -> papagaj -> 3497 -> mondat.
import { N, hot, useOn, codeLock, pick, order, tiles, leave } from './kit.js';

const PARROT = (s = '') => `<g ${s}><path d="M-4 60C-10 96-4 118 4 132 12 116 16 92 12 60Z" fill="#2c6fb0"/><path d="M-26-6C-34 34-18 74 4 74S36 40 30-4Z" fill="#d2392f"/><path d="M8 4C34 6 40 40 20 66 4 54 0 24 8 4Z" fill="#2c6fb0"/><path d="M12 8C32 14 32 36 20 52 10 40 8 22 12 8Z" fill="#f0b429"/><circle cx="0" cy="-20" r="26" fill="#d2392f"/><circle cx="-8" cy="-22" r="11" fill="#fff"/><circle cx="-9" cy="-22" r="4.5" fill="#1d1a16"/><path d="M-22-24C-42-24-44-4-32 4-30-6-24-10-16-10Z" fill="#33302c"/><path d="M-8 74v10M12 74v10" stroke="#6b5136" stroke-width="5"/></g>`;
const CAKE = '<path d="M-46 0h92v34a46 10 0 0 1-92 0Z" fill="#c98148"/><ellipse cx="0" cy="0" rx="46" ry="12" fill="#fbe3e6"/><path d="M-46 0v8q6 10 12 0 6 12 14 1 8 12 16 0 8 12 16 0 8 10 14-1 8 10 20-2V0Z" fill="#fbe3e6"/><circle cx="0" cy="-8" r="7" fill="#d2392f"/><circle cx="-24" cy="-3" r="6" fill="#d2392f"/><circle cx="24" cy="-3" r="6" fill="#d2392f"/>';
const JARS = [['beans', 78, '#a5523a'], ['pasta', 90, '#ecc766'], ['salt', 32, '#fff'], ['rice', 64, '#f4ecd8'], ['coffee', 54, '#5a3a22'], ['sugar', 43, '#fbf7f0'], ['flour', 100, '#efe3cb']];

const ICON = {
    fridgekey: '<svg viewBox="0 0 48 48"><g fill="none" stroke="#2c8aa0" stroke-width="5"><circle cx="15" cy="24" r="8"/><path d="M23 24h19M36 24v8M42 24v6"/></g></svg>',
    mix: '<svg viewBox="0 0 48 48"><path d="M4 20h40c0 14-8 22-20 22S4 34 4 20Z" fill="#5fa8b5"/><ellipse cx="24" cy="20" rx="20" ry="6" fill="#f6dfa4"/><path d="m28 20 12-16" stroke="#8a5232" stroke-width="4" stroke-linecap="round"/></svg>',
    cake: `<svg viewBox="-52 -26 104 80">${CAKE}</svg>`,
    butter: '<svg viewBox="0 0 48 48"><path d="M6 24 18 14h26L34 24Z" fill="#ffe99a"/><path d="M6 24h28v14H6Z" fill="#f8d560"/><path d="m34 24 10-10v14L34 38Z" fill="#e0b437"/></svg>',
    egg: '<svg viewBox="0 0 48 48"><path d="M24 6c9 0 14 14 14 22a14 14 0 0 1-28 0C10 20 15 6 24 6Z" fill="#f3d3b0"/></svg>',
    milk: '<svg viewBox="0 0 48 48"><path d="M17 5h14v8l5 8v22H12V21l5-8Z" fill="#fff" stroke="#8fb3c9" stroke-width="2"/><path d="M12 26h24v10H12Z" fill="#5b9bc9"/></svg>',
    onion: '<svg viewBox="0 0 48 48"><path d="M24 12c4 6 16 8 16 18S32 44 24 44 8 40 8 30s12-12 16-18Z" fill="#c08ab0"/><path d="M24 14V4M24 16c-8 8-8 18 0 27M24 16c8 8 8 18 0 27" stroke="#8d5a80" stroke-width="2" fill="none"/></svg>',
    sugar: '<svg viewBox="0 0 48 48"><path d="M10 14h28v28H10Z" fill="#fff" stroke="#c9b9a0" stroke-width="2"/><path d="M8 8h32v8H8Z" fill="#b5653a"/><path d="M14 24h20v10H14Z" fill="#f2a8b0"/></svg>',
    flour: '<svg viewBox="0 0 48 48"><path d="M10 8h28l3 34H7Z" fill="#efe3cb" stroke="#c9b9a0" stroke-width="2"/><path d="M24 18v18M24 24l-6-5M24 24l6-5M24 31l-6-5M24 31l6-5" stroke="#b58a3c" stroke-width="2.5"/></svg>',
};

function Scene() {
    return `<svg class="esc-svg" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid meet"><defs>
        <linearGradient id="cfWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7d9a8"/><stop offset="1" stop-color="#fbe7c4"/></linearGradient>
        <pattern id="cfTile" width="48" height="36" patternUnits="userSpaceOnUse"><rect width="48" height="36" fill="#e9f3ef"/><path d="M0 0h48M0 18h48M0 0v18M24 18v18" stroke="#b9d3ca" stroke-width="2"/></pattern>
        <pattern id="cfFloor" width="100" height="56" patternUnits="userSpaceOnUse"><rect width="100" height="56" fill="#c55a44"/><path d="M0 0h50v28H0ZM50 28h50v28H50Z" fill="#f3e3c8"/></pattern></defs>
      <rect width="1200" height="540" fill="url(#cfWall)"/><path d="M0 268h1200v272H0Z" fill="url(#cfTile)"/><path d="M0 262h1200v9H0Z" fill="#c55a44"/><path d="M0 540h1200v160H0Z" fill="url(#cfFloor)"/><path d="M0 536h1200v8H0Z" fill="#7e3427"/>

      ${hot('door', 'back door', `<path d="M24 104h180v438H24Z" fill="#5d7a4a"/><g class="door-out"><path d="M40 120h148v422H40Z" fill="#26324f"/><circle cx="150" cy="170" r="17" fill="#fdf0c4"/><path d="M40 470h148v72H40Z" fill="#48526b"/><path d="M62 470V320h54v150Z" fill="#3a4563"/><path d="M72 340h12v14H72ZM94 340h12v14H94ZM72 372h12v14H72Z" fill="#ffd77a"/></g>
        <g class="door-leaf"><path d="M40 120h148v422H40Z" fill="#7fa066"/><path d="M58 142h112v124H58Z" fill="#26324f"/><path d="M114 142v124M58 204h112" stroke="#7fa066" stroke-width="7"/><path d="M58 300h112v214H58Z" fill="none" stroke="#5d7a4a" stroke-width="5"/><circle cx="58" cy="286" r="7" fill="#f0c25a"/></g>
        <rect x="212" y="296" width="42" height="62" rx="5" fill="#33424a"/><rect x="218" y="302" width="30" height="13" fill="#8dffdf"/><g fill="#dfe6e8">${N(9, i => `<rect x="${218 + (i % 3) * 11}" y="${321 + Math.floor(i / 3) * 11}" width="8" height="8" rx="1"/>`)}</g>`)}

      ${hot('phone', 'telephone', `<rect x="222" y="196" width="62" height="82" rx="8" fill="#d2392f"/><circle cx="253" cy="246" r="18" fill="#fff3e0"/><circle cx="253" cy="246" r="6" fill="#d2392f"/><path d="M216 196q37-22 74 0l-4 14h-16v-6h-34v6h-16Z" fill="#a92a22"/><circle class="blink" cx="277" cy="222" r="5" fill="#ffe27a"/>`)}

      ${hot('fridge', 'fridge', `<path d="M306 176h152v366H306Z" fill="#4f9fae"/><path d="M314 184h136v112H314Z" fill="#68b8c6"/><g class="fr-shut"><path d="M314 306h136v226H314Z" fill="#68b8c6"/><path d="M324 326v60" stroke="#eef7f8" stroke-width="8" stroke-linecap="round"/><rect x="322" y="404" width="16" height="24" rx="3" fill="#f0c25a"/><circle cx="330" cy="413" r="3.5" fill="#3b2413"/><path d="M330 415v7" stroke="#3b2413" stroke-width="3"/></g>
        <g class="fr-open"><path d="M314 306h136v226H314Z" fill="#eaf6f7"/><path d="M314 380h136M314 456h136" stroke="#a9cdd3" stroke-width="5"/><g transform="translate(320 326) scale(1.1)">${ICON.milk.replace(/<\/?svg[^>]*>/g, '')}</g><g transform="translate(378 332)">${ICON.butter.replace(/<\/?svg[^>]*>/g, '')}</g><g transform="translate(326 412) scale(.9)">${ICON.egg.replace(/<\/?svg[^>]*>/g, '')}</g><g transform="translate(362 412) scale(.9)">${ICON.egg.replace(/<\/?svg[^>]*>/g, '')}</g><g transform="translate(398 412) scale(.9)">${ICON.egg.replace(/<\/?svg[^>]*>/g, '')}</g><g transform="translate(356 480)">${ICON.onion.replace(/<\/?svg[^>]*>/g, '')}</g></g>
        <path d="M324 206v44" stroke="#eef7f8" stroke-width="8" stroke-linecap="round"/><path d="M372 208h50v38h-50Z" fill="#fff7e0" transform="rotate(-5 397 227)"/><path d="m392 222c5-8 15 0 5 9-10-9 0-17 5-9" fill="#d2392f"/><path d="M318 542h20v10h-20ZM426 542h20v10h-20Z" fill="#2f5f69"/>`)}

      ${hot('jars', 'shelf with jars', `<rect x="478" y="58" width="336" height="124" fill="transparent"/>${JARS.map(([k, h, c], i) => { const x = 490 + i * 46, hh = h * 1.02; return `<rect x="${x}" y="${170 - hh}" width="38" height="${hh}" rx="5" fill="#e6f1f3" stroke="#8fb3c9" stroke-width="2"/><rect x="${x + 3}" y="${170 - hh * .76}" width="32" height="${hh * .76 - 3}" rx="3" fill="${c}"/><rect x="${x + 2}" y="${166 - hh}" width="34" height="9" rx="2" fill="#b5653a"/>`; }).join('')}<path d="M478 170h336v13H478Z" fill="#8a5232"/><path d="M500 183v20l22-20ZM792 183v20l-22-20Z" fill="#6a3d25"/>`)}

      ${hot('board', 'blackboard', `<path d="M842 62h196v170H842Z" fill="#8a5232"/><path d="M850 70h180v154H850Z" fill="#2c3d38"/><g fill="#f4efe2" font-family="Georgia, serif" font-size="17"><text x="862" y="94" font-weight="700" font-size="19">Rosa’s Café</text><text x="862" y="124">Mon – Sat</text><text x="1018" y="124" text-anchor="end">6.00</text><text x="862" y="148">Sunday</text><text x="1018" y="148" text-anchor="end" fill="#f0c25a">? ? ?</text><text x="862" y="182">coffee</text><text x="1018" y="182" text-anchor="end">£2</text><text x="862" y="206">cake</text><text x="1018" y="206" text-anchor="end">£3</text></g>`)}

      <path d="M478 394h460v18H478Z" fill="#8a5232"/><path d="M486 412h226v130H486Z" fill="#c7794a"/><path d="M498 424h96v106h-96ZM604 424h96v106h-96Z" fill="#d98d5d" stroke="#a45c33" stroke-width="3"/><circle cx="584" cy="472" r="5" fill="#fff3e0"/><circle cx="614" cy="472" r="5" fill="#fff3e0"/>
      ${hot('bowl', 'bowl', `<rect x="528" y="312" width="120" height="82" fill="transparent"/><path d="m606 352 30-52" stroke="#8a5232" stroke-width="8" stroke-linecap="round"/><path d="M534 346h108c0 32-22 48-54 48s-54-16-54-48Z" fill="#5fa8b5"/><ellipse cx="588" cy="346" rx="54" ry="10" fill="#3f7f8b"/><ellipse class="dough" cx="588" cy="347" rx="46" ry="7" fill="#f6dfa4"/><path d="M548 362q40 18 80 0" stroke="#fff" stroke-width="4" fill="none" opacity=".6"/>`)}
      ${hot('oven', 'oven', `<path d="M716 394h222v148H716Z" fill="#3d4a52"/><path d="M716 384h222v14H716Z" fill="#5d6c75"/><g fill="#f4efe2"><circle cx="744" cy="416" r="9"/><circle cx="774" cy="416" r="9"/><circle cx="880" cy="416" r="9"/><circle cx="910" cy="416" r="9"/></g><rect x="800" y="406" width="54" height="20" rx="3" fill="#14222b"/><path d="M806 416h40" stroke="#ff8d5c" stroke-width="4" stroke-dasharray="7 4"/><path d="M738 438h178v90H738Z" fill="#232d33"/><path class="oven-on" d="M746 446h162v74H746Z" fill="#ffb257"/><path d="M746 446h162v74H746Z" fill="#fff" opacity=".07"/><path d="M746 436h162" stroke="#cfd8dc" stroke-width="7" stroke-linecap="round"/>`)}
      <g pointer-events="none"><path d="M752 340h62v44h-62Z" fill="#9aa7ad"/><path d="M744 336h78v9h-78Z" fill="#cfd8dc"/><path d="M822 352h26" stroke="#5d6c75" stroke-width="8" stroke-linecap="round"/></g>
      ${hot('ovennote', 'note on the oven', `<g transform="rotate(4 890 340)"><path d="M854 302h74v78h-74Z" fill="#ffe99a"/><path d="M864 322h52M864 336h48M864 350h52M864 364h30" stroke="#9a7a3c" stroke-width="3"/><path d="M878 296h26v12h-26Z" fill="#d2392f" opacity=".75"/></g>`)}

      ${hot('parrot', 'parrot', `<rect x="1000" y="250" width="170" height="292" fill="transparent"/><path d="M1086 520V296" stroke="#6b5136" stroke-width="10"/><path d="M1034 534h104v10h-104Z" fill="#6b5136"/><path d="M1026 396h122" stroke="#6b5136" stroke-width="10" stroke-linecap="round"/>${PARROT('transform="translate(1072 314)"')}<path d="M1118 392h38l-5 18h-28Z" fill="#5fa8b5"/><g class="fed-cake" transform="translate(1137 386) scale(.34)">${CAKE}</g>`)}
      ${hot('window', 'window', `<path d="M1072 74h112v140h-112Z" fill="#fff7e8"/><path d="M1080 82h96v124h-96Z" fill="#26324f"/><path d="M1128 82v124M1080 144h96" stroke="#fff7e8" stroke-width="6"/><circle cx="1152" cy="110" r="10" fill="#fdf0c4"/><path d="M1066 66h124l-8 34q-10 12-18 0-10 12-20 0-10 12-20 0-10 12-20 0-10 12-22 0Z" fill="#d2392f"/>`)}
      ${hot('table', 'table', `<path d="M300 606h270v14H300Z" fill="#8a5232"/><path d="M316 620h14v66h-14ZM540 620h14v66h-14Z" fill="#6a3d25"/><path d="M330 588q22-18 44 0v18h-44Z" fill="#fff"/><path d="M374 592q14 0 0 12" stroke="#fff" stroke-width="5" fill="none"/><path d="M420 600h96v6h-96Z" fill="#cfd8dc"/><path d="M432 588h30v12h-30ZM470 584h30v16h-30Z" fill="#e0a35c"/>`)}
    </svg>`;
}

const NOTES = {
    msg: { who: 'Rosa', lines: ['Hi, it’s Rosa! I’m so sorry! I closed the café and I didn’t see you.', 'The back door needs a code. I changed it yesterday, and then I lost the paper!', 'But Pepper, my parrot, heard the code. He only talks when he gets some cake.', 'You can bake one! My recipe is in the fridge, and I put the fridge key in a jar.', 'The jar is taller than the sugar, but it is shorter than the pasta. It isn’t the coffee, and it isn’t next to the coffee.'] },
    recipe: { who: 'Rosa', lines: ['My grandmother’s cake', 'First, put the butter in the bowl.', 'Add the sugar after the butter.', 'Before you add the flour, put in three eggs, one after another.', 'Add the milk at the end. Don’t use any salt!'] },
    oven: { who: 'Rosa', cls: 'diary', lines: ['Dear Rosa, don’t forget!', 'Last week I baked the cake at 180 degrees. That was too hot.', 'On Monday I tried 160 degrees. That wasn’t hot enough.', 'Half an hour is too short for this cake, but fifty minutes is too long.'] },
    pepper: { who: 'Pepper', cls: 'glow', lines: ['Hello! Hello! Pepper knows four numbers!', 'One: Rosa baked ten cakes yesterday. She sold seven. How many cakes didn’t she sell?', 'Two: Rosa has got two cats. She has got twice as many dogs. How many dogs?', 'Three: On Sunday the café opens three hours later than on Monday. What time?', 'Four: How many letters are there in the day before Wednesday?'] },
};
const ITEMS = { fridgekey: { name: 'fridge key', svg: ICON.fridgekey }, mix: { name: 'cake mix', svg: ICON.mix }, cake: { name: 'cake', svg: ICON.cake } };

const HINTS = {
    msg: { at: 'phone', text: ['Villog a telefon. Valaki üzenetet hagyott.', 'Rosa hagyott üzenetet: abból tudod meg, mit kell csinálnod.', 'Koppints a piros telefonra a falon.'] },
    jar: { at: 'jars', text: ['A hűtő kulcsa az egyik üvegben van a polcon.', 'taller than = magasabb, mint; shorter than = alacsonyabb, mint. A keresett üveg a cukor és a tészta között van magasságban, és nem áll a kávé mellett.', 'A bab (beans) üvegében.'] },
    fridge: { at: 'fridge', text: ['Megvan a hűtő kulcsa.', 'Nyisd ki vele a hűtőt, abban van a recept.', 'Koppints a hűtőre, majd a kulcsra.'] },
    bowl: { at: 'bowl', text: ['Tál kell és a recept.', 'after = után, before = előtt, at the end = a végén. A tojásból három kell, ezért háromszor koppints rá.', 'Vaj, cukor, tojás, tojás, tojás, liszt, tej.'] },
    oven: { at: 'ovennote', text: ['Olvasd el a sárga cetlit a sütő fölött.', 'too hot = túl meleg, not hot enough = nem elég meleg. A jó hőfok a kettő között van. Az idő fél óra és ötven perc között van.', '170 fok, 40 perc.'] },
    parrot: { at: 'parrot', text: ['Kész a süti. Ki kért belőle?', 'Pepper, a papagáj csak akkor beszél, ha sütit kap.', 'Koppints a papagájra, és add oda neki a sütit.'] },
    code: { at: 'door', text: ['Pepper négy számot mondott. A kód az ajtó mellett kell.', '1: tízet sütött, hetet eladott. 2: twice as many = kétszer annyi. 3: hétfőn hatkor nyitnak (a tábla szerint), vasárnap három órával később. 4: számold meg a „szerda előtti nap” betűit angolul!', '3, 4, 9, 7 (Tuesday = 7 betű).'] },
    say: { at: 'door', text: ['Rosa kérdezett valamit. Válaszolj neki az ajtónál.', 'Múlt idő kell: bake helyett baked. „Sütöttem egy sütit Peppernek.”', 'I baked a cake for Pepper'] },
};

function Step(g) {
    const f = g.s.f, n = g.s.notes;
    if (f.code) return 'say';
    if (f.fed) return 'code';
    if (g.has('cake')) return 'parrot';
    if (g.has('mix')) return 'oven';
    if (n.includes('recipe')) return 'bowl';
    if (g.has('fridgekey')) return 'fridge';
    return n.includes('msg') ? 'jar' : 'msg';
}

function Jars(g) {
    if (g.s.f.jar) { g.cap('The jars are on the shelf. You found the key in the beans.'); return; }
    pick(g, { title: 'Seven jars', text: 'There are seven jars on the shelf. Which one do you open?', cls: 'esc-jars', ans: 'beans',
        opts: JARS.map(([k, h, c]) => ({ id: k, html: `<span>${k}</span>`, style: `--h:${h * 1.8}px;--c:${c}` })),
        bad: Object.fromEntries(JARS.map(([k]) => [k, `There is only ${k} in this jar.`])),
        onOk() { g.close(); g.s.f.jar = true; g.add('fridgekey'); g.cap('You found a key in the beans! It is the fridge key.'); } });
}
function Fridge(g) {
    if (g.s.f.fridge) { g.panel('The fridge', `<p lang="en">There is some milk, some butter, an onion and some eggs in the fridge.</p>${g.paper('recipe')}`); return; }
    useOn(g, 'The fridge', 'Rosa locks the fridge every night, because Pepper can open it.', { fridgekey() {
        g.s.f.fridge = true; g.drop('fridgekey'); g.sound('open'); g.note('recipe');
        g.panel('The fridge is open!', `<p lang="en">There is some food in the fridge, and there is a recipe on the door.</p>${g.paper('recipe')}`); g.cap('Now you can use the food in the kitchen. Look at the bowl!');
    } });
}
function Bowl(g) {
    if (g.has('mix') || g.has('cake') || g.s.f.fed) { g.cap('You don’t need the bowl any more.'); return; }
    if (!g.s.f.fridge) { g.cap('This is a big blue bowl. It is empty. You need a recipe and some food first.'); return; }
    order(g, { title: 'The blue bowl', text: 'What do you put in the bowl? Follow the recipe.', cls: 'esc-opts three', btn: 'Mix it!',
        opts: ['flour', 'egg', 'milk', 'sugar', 'onion', 'butter'].map(k => ({ id: k, name: k === 'egg' ? 'an egg' : k, html: ICON[k] + k })), ans: ['butter', 'sugar', 'egg', 'egg', 'egg', 'flour', 'milk'],
        bad: 'Oh no, this looks terrible! Read the recipe and start again.',
        onOk() { g.close(); g.flag('mixed'); g.add('mix'); g.cap('The cake mix looks great! Now you need the oven.'); } });
}
function Oven(g) {
    if (!g.has('mix')) { g.cap(g.has('cake') || g.s.f.fed ? 'The oven is still warm.' : 'The oven is empty. You haven’t got anything to bake.'); return; }
    let t = 200, m = 20;
    g.panel('The oven', `<p lang="en">You put the cake mix in the oven. How hot, and how long?</p><div class="esc-dial"><button data-t="-10" aria-label="hidegebb">−</button><b data-v="t"></b><button data-t="10" aria-label="melegebb">+</button><button data-m="-10" aria-label="rövidebb">−</button><b data-v="m"></b><button data-m="10" aria-label="hosszabb">+</button></div><button class="btn btn-lp" data-ok>Bake the cake</button><p class="esc-msg" lang="en"></p>`, body => {
        const Draw = () => { body.querySelector('[data-v="t"]').textContent = `${t} °C`; body.querySelector('[data-v="m"]').textContent = `${m} min`; };
        Draw();
        body.onclick = e => {
            const b = e.target.closest('button'); if (!b) return;
            if (b.dataset.t) t = Math.max(100, Math.min(250, t + Number(b.dataset.t)));
            if (b.dataset.m) m = Math.max(10, Math.min(90, m + Number(b.dataset.m)));
            Draw();
            if (!('ok' in b.dataset)) return;
            if (t === 170 && m === 40) { g.close(); g.s.f.baked = true; g.sound('open'); g.drop('mix'); g.add('cake'); g.cap('Mmm! The cake is ready, and it smells wonderful.'); return; }
            g.wrong();
            body.querySelector('.esc-msg').textContent = t > 170 ? 'Stop! That is too hot.' : t < 170 ? 'That is not hot enough.' : m > 40 ? 'Stop! That is too long.' : 'That is too short.';
        };
    });
}
function Parrot(g) {
    if (g.s.f.fed) { g.panel('Pepper the parrot', g.paper('pepper')); return; }
    if (!g.s.items.length) { g.cap('“Hello! Pepper is hungry! Hello!” The parrot is looking at you.'); return; }
    useOn(g, 'Pepper the parrot', '“Hello! Hello! Pepper is hungry!”', { cake() {
        g.s.f.fed = true; g.drop('cake'); g.note('pepper'); g.sound('open');
        g.panel('Pepper is talking!', `<p lang="en">Pepper eats some cake. Then he starts to talk.</p>${g.paper('pepper')}`); g.cap('Pepper gave you four questions. The answers open the back door.');
    } }, '“No! No! Pepper wants cake!”');
}
function Door(g) {
    if (!g.s.f.code) {
        codeLock(g, { title: 'The back door', text: 'The door has got a lock with four numbers.', ans: '3497', btn: 'Open the door', bad: 'Beep! That is the wrong code.', onOk() { g.flag('code'); Phone(g); } });
        return;
    }
    Phone(g);
}
function Phone(g) {
    tiles(g, { title: 'Rosa is on the phone!', html: '<p class="esc-lion" lang="en">“The code is right! But I can smell something on the kitchen camera… well, I can see it. What did you do in my kitchen?”</p>',
        words: ['cake', 'bake', 'for', 'I', 'did', 'a', 'Pepper', 'baked'], ok: ['i baked a cake for pepper'], btn: 'Tell Rosa',
        hint: q => (/\bbake\b/.test(q) ? '“Sorry? Was it yesterday, today or every day?”' : '“Sorry, I didn’t understand that.”'),
        onOk() { leave(g, '“For Pepper? You are so kind! Goodnight!” The door is open.'); } });
}

const ROSA = `<svg viewBox="0 0 160 160" class="esc-gp" aria-hidden="true"><circle cx="80" cy="80" r="78" fill="#f7d9a8"/><path d="M36 92C24 40 50 22 80 22s56 18 44 70c10 22-6 34-14 34H50c-8 0-24-12-14-34Z" fill="#4a2a1c"/><path d="M24 160c4-32 26-42 56-42s52 10 56 42Z" fill="#fff"/><path d="M56 122h48l8 38H48Z" fill="#d2392f"/><path d="M68 106h24v18q-12 10-24 0Z" fill="#c98a62"/><path d="M48 70c0-22 14-32 32-32s32 10 32 32c0 26-16 44-32 44S48 96 48 70Z" fill="#dba077"/><path d="M46 62c10-26 50-34 68 0-22-2-34-10-40-16-4 8-14 14-28 16Z" fill="#4a2a1c"/><circle cx="67" cy="74" r="3.8" fill="#2b1810"/><circle cx="93" cy="74" r="3.8" fill="#2b1810"/><path d="M60 64q7-5 13 0M87 64q7-5 13 0" stroke="#4a2a1c" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M66 90q14 14 28 0Z" fill="#fff" stroke="#a3392f" stroke-width="3" stroke-linejoin="round"/><path d="M80 76q5 7-1 9" stroke="#b57a55" stroke-width="3" fill="none"/><path d="M50 38q30-24 60 0l-4-20q-26-14-52 0Z" fill="#fff"/></svg>`;

const LOOK = { window: 'It is night. The street is empty, and all the shops are closed.', table: 'There is a cup of cold tea and some bread on the table.', board: 'The café opens at six from Monday to Saturday. Someone cleaned the Sunday time off the board.' };

const VOCAB = `
cake|sütemény, torta|KÉJK
bake|süt (tésztát)|BÉJK
recipe|recept|RESZIPI
tall|magas|TÓL
taller|magasabb|TÓLER
taller than|magasabb, mint|TÓLER DZEN
shorter|alacsonyabb; rövidebb|SÓRTER
than|mint|DZEN
sugar|cukor|SUGER
pasta|tészta (főtt)|PESZTA
coffee|kávé|KOFI
grandmother's|nagymamáé, nagymama ...-ja|GRENDMADZERZ
butter|vaj|BATER
bowl|tál|BÓUL
egg|tojás|EG
eggs|tojások|EGZ
milk|tej|MILK
flour|liszt|FLAUER
beans|bab|BÍNZ
jar|befőttesüveg|DZSÁR
rosa|Rosa (név)|RÓUZA
sold|eladott (sell)|SZÓULD
sell|elad|SZEL
cat|macska|KET
cats|macskák|KETSZ
dog|kutya|DOG
dogs|kutyák|DOGZ
mix|kever; keverék|MIKSZ
fridge|hűtőszekrény|FRIDZS
oven|sütő|AVN
kitchen|konyha|KICSN
parrot|papagáj|PEROT
terrible|szörnyű|TERIBL
mmm|nyami|MMM
beep|bíp|BÍP
camera|kamera|KEMRA
goodnight|jó éjszakát|GUDNÁJT
street|utca|SZTRÍT
shop|bolt|SOP
shops|boltok|SOPSZ
cup|csésze|KAP
tea|tea|TÍ
bread|kenyér|BRED
degrees|fok|DIGRÍZ
too hot|túl meleg, túl forró|TÚ HOT
hot enough|elég meleg, elég forró|HOT INAF
twice as many|kétszer annyi|TVÁJSZ EZ MENI
onion|hagyma|ANJÖN
smell|szag; megszagol, illatozik|SZMEL
`;

export default {
    rate: .8,
    voices: { Rosa: 'f', Pepper: 'm' }, notes: NOTES, items: ITEMS, hints: HINTS, step: Step, scene: Scene, ending: ROSA,
    start: 'You are alone in the kitchen. The phone light is on.',
    intro: 'You work at Rosa’s Café. You were tired and you fell asleep in the kitchen. When you woke up, it was night, and the doors were locked!',
    words: ['kitchen', 'fridge', 'oven', 'bowl', 'jar', 'recipe', 'flour', 'butter', 'bake', 'parrot', 'too hot', 'hot enough', 'taller than', 'twice as many'],
    vocab: VOCAB,
    tap(id, g) {
        if (LOOK[id]) { g.cap(LOOK[id]); return; }
        if (id === 'phone') { g.note('msg'); g.flag('heard'); g.panel('A message from Rosa', g.paper('msg')); g.cap('The key is in a jar. Look at the shelf.'); return; }
        if (id === 'ovennote') { g.note('oven'); g.panel('A note on the wall', g.paper('oven')); g.cap('The oven note is in your notebook.'); return; }
        ({ jars: Jars, fridge: Fridge, bowl: Bowl, oven: Oven, parrot: Parrot, door: Door })[id](g);
    },
    item(id, g) { g.cap({ fridgekey: 'This is the key to the fridge.', mix: 'This is the cake mix. It needs a hot oven.', cake: 'This is a beautiful cake. Somebody here loves cake!' }[id]); },
};
