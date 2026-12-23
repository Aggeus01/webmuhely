// B2 szoba: The Inventor's Lab. Szenvedo szerkezet, modalis segedigek a multrol, fuggo beszed, unless / otherwise, szokepzes, harmadik feltetel.
// Lanc: naplo -> kapcsolok (piros, kek, sarga) -> asszisztensek vallomasa -> szekreny (lencse) -> mikroszkop -> MAGNET -> magnes
// -> racs alol fogaskerek -> gep beinditasa sorrendben -> az ajto kerdese (harmadik feltetel).
import { N, hot, useOn, pick, order, tiles, wordLock, leave } from './kit.js';

const gear = (cx, cy, r, teeth, fill, cls = '') => `<g class="${cls}" style="transform-origin:${cx}px ${cy}px"><g fill="${fill}">${N(teeth, i => `<rect x="${cx - r * .13}" y="${cy - r * 1.2}" width="${r * .26}" height="${r * .4}" rx="2" transform="rotate(${i * 360 / teeth} ${cx} ${cy})"/>`)}<circle cx="${cx}" cy="${cy}" r="${r}"/></g><circle cx="${cx}" cy="${cy}" r="${r * .62}" fill="none" stroke="#000" stroke-opacity=".18" stroke-width="${r * .12}"/><circle cx="${cx}" cy="${cy}" r="${r * .22}" fill="#26313a"/></g>`;
const ICON = {
    lens: '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="19" fill="#d79a3c"/><circle cx="24" cy="24" r="14" fill="#bfe6ee"/><path d="M15 22q3-8 11-9" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/></svg>',
    magnet: '<svg viewBox="0 0 48 48"><path d="M8 6h11v19q0 6 5 6t5-6V6h11v19q0 17-16 17T8 25Z" fill="#cf3f34"/><path d="M8 6h11v9H8ZM29 6h11v9H29Z" fill="#dfe6ea"/></svg>',
    gear: `<svg viewBox="0 0 48 48">${gear(24, 24, 15, 8, '#e0a83f')}</svg>`,
};
const TEAM = { finch: ['Finch', '#c26a3a', '#f0c7a0', '#6b3f22'], marlow: ['Marlow', '#3f6f9f', '#e9bd98', '#d9b15c'], okoro: ['Okoro', '#2f7d5b', '#7d4f36', '#1c1512'], tess: ['Tess', '#8a4a86', '#f2cfae', '#a83a2a'] };
const face = (k, x, y, s = 1) => { const [, coat, skin, hair] = TEAM[k]; return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-26 40c0-20 12-26 26-26s26 6 26 26Z" fill="${coat}"/><path d="M-15-4c0-14 7-19 15-19s15 5 15 19c0 15-7 23-15 23s-15-8-15-23Z" fill="${skin}"/>${k === 'finch' ? `<path d="M-17-6q-1-22 17-22T17-6q-6-10-17-10T-17-6Z" fill="${hair}"/><path d="M-8 7q8-5 16 0-8 5-16 0Z" fill="${hair}"/>` : k === 'marlow' ? `<path d="M-17-4q-3-25 17-25 20 0 17 25l-5-11h-24Z" fill="${hair}"/><g fill="none" stroke="#26313a" stroke-width="2"><circle cx="-6" cy="-3" r="5"/><circle cx="6" cy="-3" r="5"/></g>` : k === 'okoro' ? `<path d="M-17-4q-2-24 17-24T17-4q-3-12-17-12T-17-4Z" fill="${hair}"/><path d="M-9 13q9 6 18 0l-3 8h-12Z" fill="${hair}"/>` : `<path d="M-19 20q-6-48 19-48t19 48q-6-4-5-26-14 0-22-8-6 6-6 8 1 22-5 26Z" fill="${hair}"/>`}<circle cx="-6" cy="-3" r="2" fill="#1c1512"/><circle cx="6" cy="-3" r="2" fill="#1c1512"/><path d="M-5 9q5 3 10 0" stroke="#8a3b30" stroke-width="2" fill="none"/></g>`; };
const SW = { red: '#cf3f34', green: '#3f9f5f', blue: '#3a7fc0', yellow: '#eab63e' };

function Scene() {
    return `<svg class="esc-svg" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid meet"><defs>
        <pattern id="lbBrick" width="80" height="44" patternUnits="userSpaceOnUse"><rect width="80" height="44" fill="#7c4a3e"/><path d="M0 0h80M0 22h80M0 0v22M40 22v22" stroke="#633a30" stroke-width="3"/></pattern>
        <linearGradient id="lbMetal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6d8791"/><stop offset="1" stop-color="#4b626c"/></linearGradient>
        <radialGradient id="lbGlow"><stop offset="0" stop-color="#ffe2a0" stop-opacity=".55"/><stop offset="1" stop-color="#ffe2a0" stop-opacity="0"/></radialGradient>
        <pattern id="lbFloor" width="120" height="60" patternUnits="userSpaceOnUse"><rect width="120" height="60" fill="#4a555c"/><path d="M0 0h120M0 0v60M60 0v60" stroke="#3a4349" stroke-width="3"/><g fill="#66747c"><circle cx="8" cy="9" r="2.5"/><circle cx="52" cy="9" r="2.5"/><circle cx="68" cy="9" r="2.5"/><circle cx="112" cy="9" r="2.5"/></g></pattern></defs>
      <rect width="1200" height="542" fill="url(#lbBrick)"/><rect y="536" width="1200" height="164" fill="url(#lbFloor)"/><path d="M0 532h1200v8H0Z" fill="#2f373c"/>
      <g fill="none" stroke="#c98a3b" stroke-width="16" stroke-linejoin="round"><path d="M0 40h560v48h330V30h310"/></g><g fill="none" stroke="#e6b063" stroke-width="4"><path d="M0 36h564v48h322V26h314"/></g>${[[200, 40], [560, 64], [890, 60], [1060, 30]].map(([x, y]) => `<rect x="${x - 12}" y="${y - 13}" width="24" height="26" rx="3" fill="#a56d28"/>`).join('')}

      ${hot('door', 'iron door', `<path d="M18 104h192v438H18Z" fill="#2f373c"/><g class="door-out"><path d="M34 120h160v422H34Z" fill="#9ed0e6"/><path d="M34 380q50-50 90-20t70-26v208H34Z" fill="#5c9a57"/><circle cx="150" cy="176" r="22" fill="#ffe9ae"/></g><g class="door-leaf"><path d="M34 120h160v422H34Z" fill="url(#lbMetal)"/><g fill="#c3d0d5">${N(7, i => `<circle cx="46" cy="${140 + i * 64}" r="4"/><circle cx="182" cy="${140 + i * 64}" r="4"/>`)}</g><path d="M62 150h104v92H62Z" fill="#26313a"/><path d="M72 160h84v72H72Z" fill="#14222b"/><path class="voice" d="M80 196h8l5-16 8 34 8-46 8 48 8-30 5 10h18" fill="none" stroke="#8dffdf" stroke-width="4"/><circle cx="114" cy="350" r="50" fill="none" stroke="#d79a3c" stroke-width="12"/><path d="M114 300v100M64 350h100M79 315l70 70M149 315l-70 70" stroke="#d79a3c" stroke-width="8"/><circle cx="114" cy="350" r="14" fill="#e6b063"/></g>`)}

      ${hot('fuse', 'switch box', `<rect x="232" y="150" width="128" height="150" rx="6" fill="#3d4a52"/><rect x="242" y="160" width="108" height="130" rx="4" fill="#55666f"/>${Object.entries(SW).map(([k, c], i) => `<rect x="${250 + i * 25}" y="200" width="18" height="46" rx="4" fill="#26313a"/><rect class="sw-dn" x="${252 + i * 25}" y="224" width="14" height="20" rx="3" fill="${c}"/><rect class="sw-up" x="${252 + i * 25}" y="${k === 'green' ? 224 : 202}" width="14" height="20" rx="3" fill="${c}"/><circle cx="${259 + i * 25}" cy="184" r="5" fill="${c}"/>`).join('')}<path d="M262 262h68v18h-68Z" fill="#ffe9ae"/><path d="M296 300v240" stroke="#26313a" stroke-width="9"/>`)}

      ${hot('photo', 'photo of the assistants', `<path d="M388 116h206v132H388Z" fill="#a56d28"/><path d="M397 125h188v114H397Z" fill="#d8e3dc"/>${Object.keys(TEAM).map((k, i) => face(k, 424 + i * 45, 196, 1.05)).join('')}<path d="M397 236h188" stroke="#a56d28" stroke-width="3"/>`)}
      ${hot('lockers', 'lockers', `${Object.entries(TEAM).map(([k, t], i) => { const x = 384 + i * 54; return `<g><rect x="${x}" y="284" width="52" height="258" fill="#46606b"/><rect x="${x + 4}" y="290" width="44" height="246" rx="2" fill="${t[1]}"/>${k === 'finch' ? `<g class="lk-open"><rect x="${x + 4}" y="290" width="44" height="246" fill="#1b252b"/><path d="M${x + 4} 400h44" stroke="#46606b" stroke-width="5"/><path d="M${x + 14} 300q12-12 24 0l3 70h-30Z" fill="#dfe6ea"/></g>` : ''}<path d="M${x + 13} 304h26M${x + 13} 312h26M${x + 13} 320h26" stroke="#000" stroke-opacity=".3" stroke-width="3"/><rect x="${x + 9}" y="336" width="34" height="14" fill="#fff7e0"/><text x="${x + 26}" y="347" text-anchor="middle" font-size="10" font-weight="700" fill="#26313a" font-family="Georgia, serif">${t[0]}</text><circle cx="${x + 40}" cy="416" r="4" fill="#fff"/></g>`; }).join('')}`)}

      <path d="M628 408h316v16H628Z" fill="#9b6340"/><path d="M640 424h18v118h-18ZM914 424h18v118h-18Z" fill="#6a3d25"/><path d="M658 490h256v10H658Z" fill="#6a3d25"/>
      ${hot('log', 'logbook', `<rect x="640" y="372" width="96" height="38" fill="transparent"/><path d="m646 402 8-18q18-8 34 0 16-8 34 0l8 18q-24-8-42 0-18-8-42 0Z" fill="#fff7e0"/><path d="M688 384v18" stroke="#b9a884" stroke-width="2"/><path d="M640 404q24-8 48 0 24-8 48 0v5h-96Z" fill="#8a3b30"/>`)}
      ${hot('micro', 'microscope', `<rect x="758" y="296" width="92" height="114" fill="transparent"/><path d="M770 398h72v11h-72Z" fill="#26313a"/><path d="M828 398c22-40 6-72-20-76" fill="none" stroke="#26313a" stroke-width="12"/><path d="m790 300 22-8 24 62-22 8Z" fill="#d79a3c"/><path d="m786 290 30-12 5 13-30 12Z" fill="#26313a"/><path class="no-lens" d="m812 366 20-8 3 8-20 8Z" fill="#1b252b"/><path class="has-lens" d="m812 366 20-8 5 13-20 8Z" fill="#bfe6ee"/><path d="M788 384h42v7h-42Z" fill="#55666f"/>`)}
      ${hot('flasks', 'bottles', `<path d="M872 356h14v18l16 30q2 5-4 5h-38q-6 0-4-5l16-30Z" fill="#d6ebee"/><path d="m864 388-8 16q-2 5 4 5h38q6 0 4-5l-8-16Z" fill="#7fc06a"/><path d="M914 372h16v37h-16Z" fill="#d6ebee"/><path d="M914 388h16v21h-16Z" fill="#c25a8a"/>`)}
      ${hot('cabinet', 'steel cabinet', `<rect x="664" y="196" width="150" height="84" rx="4" fill="#3d4a52"/><rect class="cb-shut" x="672" y="204" width="134" height="68" rx="3" fill="#8fa3ab"/><rect class="cb-open" x="672" y="204" width="134" height="68" rx="3" fill="#1b252b"/><g class="cb-shut"><rect x="690" y="226" width="98" height="24" rx="3" fill="#14222b"/><text x="739" y="244" text-anchor="middle" font-size="17" font-family="Georgia, serif" font-weight="700" letter-spacing="5" fill="#8dffdf">A–Z</text></g><path d="M664 280h150v7H664Z" fill="#26313a"/>`)}
      <g pointer-events="none"><path d="M846 88v54" stroke="#26313a" stroke-width="5"/><path d="M816 160q0-22 30-22t30 22Z" fill="#d79a3c"/><circle class="lb-lamp" cx="846" cy="166" r="12" fill="#ffe9ae"/><circle class="lb-glow" cx="846" cy="230" r="240" fill="url(#lbGlow)"/></g>

      ${hot('machine', 'machine', `<path d="M966 196h206v346H966Z" fill="url(#lbMetal)"/><path d="M958 188h222v18H958Z" fill="#d79a3c"/><path d="M958 528h222v14H958Z" fill="#2f373c"/><rect x="984" y="224" width="170" height="142" rx="8" fill="#26313a"/>${gear(1028, 290, 32, 10, '#b5762c', 'gr gr-a')}${gear(1118, 322, 28, 9, '#cfd8dc', 'gr gr-a')}<circle class="gr-gap" cx="1078" cy="262" r="20" fill="none" stroke="#e6b063" stroke-width="3" stroke-dasharray="6 5"/><g class="gr-new">${gear(1078, 262, 21, 8, '#e0a83f', 'gr gr-b')}</g><circle cx="1016" cy="410" r="24" fill="#fff7e0"/><path d="M1016 410l-12-14" stroke="#cf3f34" stroke-width="4" class="dial-a"/><circle cx="1076" cy="410" r="17" fill="none" stroke="#cf3f34" stroke-width="7"/><path d="M1076 393v34M1059 410h34" stroke="#cf3f34" stroke-width="5"/><path class="lever" d="M1128 432v-50" stroke="#dfe6ea" stroke-width="9" stroke-linecap="round"/><circle class="lever" cx="1128" cy="378" r="11" fill="#cf3f34"/><path d="M1112 428h32v14h-32Z" fill="#26313a"/><g fill="#26313a">${N(4, i => `<path d="M992 ${462 + i * 14}h154v6H992Z"/>`)}</g>`)}
      ${hot('plan', 'instructions', `<path d="M1000 112h132v64h-132Z" fill="#2f5f9a"/><path d="M1008 120h116v48h-116Z" fill="none" stroke="#bcd6f0" stroke-width="2"/><circle cx="1034" cy="144" r="14" fill="none" stroke="#bcd6f0" stroke-width="3"/><path d="M1058 134h56M1058 144h56M1058 154h36" stroke="#bcd6f0" stroke-width="3"/>`)}
      ${hot('grate', 'grating in the floor', `<path d="M540 590h230l22 66H516Z" fill="#26313a"/><g class="gr-under">${gear(640, 628, 13, 8, '#e0a83f')}</g><g stroke="#8fa3ab" stroke-width="6">${N(9, i => `<path d="M${552 + i * 26} 590l${(i - 4) * 5.4} 66"/>`)}<path d="M528 622h252"/></g><path d="M540 590h230l22 66H516Z" fill="none" stroke="#8fa3ab" stroke-width="7"/>`)}
      ${hot('robot', 'little robot', `<g transform="translate(330 566)"><path d="M-34 0h68v58h-68Z" fill="#e6b063"/><path d="M-24-44h48v36h-48Z" fill="#cfd8dc"/><path d="M0-44v-14" stroke="#26313a" stroke-width="4"/><circle cx="0" cy="-62" r="6" fill="#cf3f34"/><g class="rb-eyes"><circle cx="-11" cy="-28" r="6"/><circle cx="11" cy="-28" r="6"/></g><path d="M-10-15h20" stroke="#26313a" stroke-width="3"/><path d="M-34 14h-16v24M34 14h16v24" stroke="#8fa3ab" stroke-width="8" fill="none"/><path d="M-20 14h40v18h-40Z" fill="#26313a"/><circle cx="-20" cy="64" r="11" fill="#26313a"/><circle cx="20" cy="64" r="11" fill="#26313a"/></g>`)}
      <rect class="lb-dark" width="1200" height="700" fill="#07111a" opacity=".5" pointer-events="none"/>
    </svg>`;
}

const NOTES = {
    log: { who: 'Ada', lines: ['17 November. The power was cut off by the storm, so the door has locked itself. It can’t be opened until the machine has been restarted.', 'First of all, the switches have to be set correctly. The blue one controls the lights, and you won’t get far without those.', 'Never touch the blue switch unless the red one is already on.', 'The yellow switch must be on as well; otherwise, the door won’t get any power.', 'Whatever happens, green and yellow should never be on at the same time.', 'Professor Ada Quill'] },
    team: { who: 'Ada', cls: 'diary', lines: ['The lens has been taken from my microscope! It must have been one of my four assistants, so I questioned them all.', 'Okoro claimed that Marlow had taken it.', 'Marlow insisted that it had been Tess.', 'Tess denied taking it.', 'Finch said that he hadn’t touched it either.', 'I have since found out that only one of the four was telling the truth. The lens must still be in the thief’s locker.'] },
    slide: { who: 'Ada', cls: 'glow', lines: ['Six answers, six first letters, one word:', '1. the opposite of “ancient”', '2. the noun formed from “able”', '3. the past participle of “grow”', '4. the opposite of “wide”', '5. the noun formed from “evident”', '6. the past participle of “take”'] },
    grate: { who: 'Ada', lines: ['If only I had been more careful! The small steel wheel came loose and must have fallen through the grating in the floor.', 'I would have picked it up myself if my arm had been longer. It will have to be pulled out with something strong.', 'Without it, the machine can’t be started.'] },
    plan: { who: 'Ada', cls: 'glow', lines: ['HOW TO START THE MACHINE', 'The wheel cannot be fitted until the axle has been oiled.', 'Having fitted the wheel, tighten the screw straight away.', 'The lever must be pulled last. Prior to that, the valve has to be opened, but not while the screw is still loose.'] },
};
const ITEMS = { lens: { name: 'lens', svg: ICON.lens }, magnet: { name: 'magnet', svg: ICON.magnet }, gear: { name: 'steel wheel', svg: ICON.gear } };
const HINTS = {
    log: { at: 'log', text: ['Az asztalon egy nyitott napló fekszik.', 'Olvasd el, mit írt a professzor az áramszünetről.', 'Koppints a naplóra.'] },
    fuse: { at: 'fuse', text: ['A kapcsolószekrényt kell beállítani.', 'unless = hacsak nem; otherwise = különben. A kéket csak a piros UTÁN szabad felkapcsolni. A sárga kell, tehát a zöld nem lehet bekapcsolva.', 'Előbb a piros, aztán a kék és a sárga. A zöld marad lekapcsolva, majd húzd meg a kart.'] },
    team: { at: 'photo', text: ['Az asszisztensek képe segít.', 'Már van fény, ezért el tudod olvasni, mi van a fénykép hátulján.', 'Koppints a fényképre.'] },
    lockers: { at: 'lockers', text: ['Négy szekrény, egy tolvaj.', 'claimed = állította, insisted = erősködött, denied = tagadta. Csak EGY ember mondott igazat. Próbáld végig: ha X vitte el, hány állítás igaz?', 'Finch. Ekkor csak Tess mond igazat.'] },
    lens: { at: 'micro', text: ['Megvan a lencse. Honnan hiányzott?', 'Tedd vissza a mikroszkópba.', 'Mikroszkóp, majd „lens”.'] },
    word: { at: 'cabinet', text: ['A hat válasz első betűje egy szót ad ki. A fémszekrény kéri.', 'ancient (ősi) ellentéte: modern; able főneve: ability; grow harmadik alakja: grown; wide ellentéte: narrow…', 'MAGNET (modern, ability, grown, narrow, evidence, taken)'] },
    grate: { at: 'grate', text: ['Valami csillog a padlórács alatt.', 'A mágnes kihúzza a rács alá esett acélkereket.', 'Rács, majd „magnet”.'] },
    machine: { at: 'machine', text: ['A kerék a gépbe való. A használati utasítás a gép fölött lóg.', 'not until = csak azután, hogy; having fitted = miután beszerelted; prior to = előtt; loose = laza.', 'Olaj, kerék, csavar, szelep, kar.'] },
    door: { at: 'door', text: ['Jár a gép, az ajtó megszólalt.', 'Harmadik feltétel: If you hadn’t …, I would have … Múltbeli, meg nem történt dolog.', 'I would have stayed locked forever'] },
};
function Step(g) {
    const f = g.s.f, n = g.s.notes;
    if (f.run) return 'door';
    if (g.has('gear')) return 'machine';
    if (g.has('magnet')) return 'grate';
    if (f.lens) return 'word';
    if (g.has('lens')) return 'lens';
    if (n.includes('team')) return 'lockers';
    if (f.power) return 'team';
    return n.includes('log') ? 'fuse' : 'log';
}
const Dark = g => { if (g.s.f.power) return false; g.cap('It’s too dark to see any details. The power has to be switched on first.'); return true; };

function Fuse(g) {
    if (g.s.f.power) { g.cap('The switches have been set correctly. The power is on.'); return; }
    const on = { red: 0, green: 0, blue: 0, yellow: 0 };
    g.panel('The switch box', `<p lang="en">There are four switches and a handle. All the switches are off.</p><div class="esc-sw">${Object.keys(SW).map(k => `<button data-s="${k}" style="--c:${SW[k]}" aria-pressed="false"><i></i><span>${k}</span></button>`).join('')}</div><button class="btn btn-lp" data-ok>Pull the handle</button><p class="esc-msg" lang="en"></p>`, body => {
        const Draw = () => body.querySelectorAll('[data-s]').forEach(b => b.setAttribute('aria-pressed', !!on[b.dataset.s]));
        const Trip = text => { g.wrong(); for (const k in on) on[k] = 0; Draw(); body.querySelector('.esc-msg').textContent = text; };
        body.onclick = e => {
            const b = e.target.closest('[data-s]'), msg = body.querySelector('.esc-msg');
            if (b) {
                const k = b.dataset.s; on[k] = on[k] ? 0 : 1; g.sound('tap'); msg.textContent = '';
                if (on.blue && !on.red) { Trip('Bang! Blue was on without red. All the switches have been reset.'); return; }
                if (on.green && on.yellow) { Trip('Bang! Green and yellow were on together. All the switches have been reset.'); return; }
                Draw(); return;
            }
            if (!e.target.closest('[data-ok]')) return;
            if (on.red && on.blue && on.yellow) { g.close(); g.flag('power'); g.sound('open'); g.cap('The lights come on! Now the whole laboratory can be seen.'); return; }
            g.wrong(); msg.textContent = 'Nothing happens. Something is still missing.';
        };
    });
}
function Lockers(g) {
    if (Dark(g)) return;
    if (g.s.f.lock) { g.cap('Finch’s locker is open. There’s only a white coat left in it.'); return; }
    pick(g, { title: 'Four lockers', text: 'You can only force one of these open before the alarm goes off. Whose locker is it?', cls: 'esc-opts pics', ans: 'finch',
        opts: Object.keys(TEAM).map(k => ({ id: k, html: `<svg viewBox="-34 -36 68 78">${face(k, 0, 0)}</svg>${TEAM[k][0]}` })),
        bad: { okoro: 'If Okoro were the thief, both Tess and Finch would be telling the truth.', marlow: 'If it had been Marlow, three people would have told the truth.', tess: 'If it had been Tess, both Marlow and Finch would have told the truth.' },
        onOk() { g.close(); g.s.f.lock = true; g.add('lens'); g.cap('The lens was hidden in Finch’s coat! It should be put back where it belongs.'); } });
}
function Micro(g) {
    if (Dark(g)) return;
    if (g.s.f.lens) { g.panel('Under the microscope', g.paper('slide')); return; }
    useOn(g, 'The microscope', 'The lens has been removed, so nothing can be seen through it.', { lens() {
        g.s.f.lens = true; g.drop('lens'); g.sound('open'); g.note('slide');
        g.panel('Under the microscope', `<p lang="en">Tiny words have been written on the glass.</p>${g.paper('slide')}`); g.cap('Six letters… The steel cabinet might need a word.');
    } });
}
function Cabinet(g) {
    if (Dark(g)) return;
    if (g.s.f.cab) { g.panel('The steel cabinet', g.paper('grate')); return; }
    wordLock(g, { title: 'The steel cabinet', text: 'The cabinet is protected by a password with six letters.', ans: 'magnet', bad: 'Access denied. That isn’t the password.', onOk() {
        g.s.f.cab = true; g.note('grate'); g.add('magnet'); g.panel('The cabinet is open!', `<p lang="en">A powerful magnet has been left inside, along with a note.</p>${g.paper('grate')}`); g.cap('What could be pulled out with a magnet?');
    } });
}
function Grate(g) {
    if (g.s.f.got) { g.cap('There’s nothing left under the grating.'); return; }
    if (Dark(g)) return;
    useOn(g, 'The grating', 'Something shiny is lying under the bars, but it can’t be reached by hand.', { magnet() {
        g.close(); g.s.f.got = true; g.drop('magnet'); g.sound('open'); g.add('gear'); g.cap('Click! The steel wheel has been pulled out. Where does it belong?');
    } });
}
function Machine(g) {
    if (Dark(g)) return;
    if (g.s.f.run) { g.cap('The machine is running smoothly.'); return; }
    if (!g.has('gear')) { g.cap('One of the wheels is missing. The machine can’t be started without it.'); return; }
    order(g, { title: 'The machine', text: 'All the tools are here. In what order should things be done?', btn: 'Start the machine', cls: 'esc-opts',
        opts: [['valve', 'open the valve'], ['fit', 'fit the wheel'], ['lever', 'pull the lever'], ['oil', 'oil the axle'], ['screw', 'tighten the screw']].map(([id, name]) => ({ id, name, html: name })), ans: ['oil', 'fit', 'screw', 'valve', 'lever'],
        bad: 'The machine shakes, coughs and stops. Check the instructions above it.',
        onOk() { g.close(); g.s.f.run = true; g.sound('open'); g.drop('gear'); g.cap('It works! The wheels are turning, and a voice can be heard from the door.'); } });
}
function Door(g) {
    if (!g.s.f.run) { g.cap(g.s.f.power ? 'The door has got power, but it can’t be opened until the machine has been restarted.' : 'The iron door is locked. The screen on it is black.'); return; }
    tiles(g, { title: 'The door speaks', html: '<p class="esc-lion" lang="en">“I only open for people who finish what I say. Listen: <b>If you hadn’t started the machine, …”</b></p>',
        words: ['stayed', 'would', 'stay', 'forever', 'I', 'have', 'locked', 'will'], ok: ['i would have stayed locked forever', 'i would have stayed forever locked'], btn: 'Finish the sentence',
        hint: q => (/will/.test(q) ? '“But you DID start it. It’s in the past, so we are only imagining.”' : /would stay/.test(q) ? '“Close! But we’re talking about the past.”' : '“That makes no sense to a door.”'),
        onOk() { leave(g, '“Exactly. How sad that would have been! Goodbye, clever human.” The door is open.'); } });
}

const ADA = `<svg viewBox="0 0 160 160" class="esc-gp" aria-hidden="true"><circle cx="80" cy="80" r="78" fill="#bcd9d6"/><path d="M22 160c4-34 26-44 58-44s54 10 58 44Z" fill="#f2efe8"/><path d="m66 114 14 24 14-24 10 6-16 40H72l-16-40Z" fill="#8a3b30"/><path d="M68 104h24v18q-12 10-24 0Z" fill="#dca98a"/><path d="M50 72c0-22 14-32 30-32s30 10 30 32c0 26-14 42-30 42S50 98 50 72Z" fill="#eec3a3"/><path d="M46 78C32 60 40 30 62 28c6-14 30-14 36 0 22 2 30 32 16 50-2-16-10-26-18-30-14 6-34 4-34 4-8 4-14 12-16 26Z" fill="#c9ccd0"/><circle cx="80" cy="20" r="13" fill="#c9ccd0"/><path d="M48 52h64" stroke="#6a3d25" stroke-width="6"/><circle cx="66" cy="50" r="12" fill="#d79a3c"/><circle cx="94" cy="50" r="12" fill="#d79a3c"/><circle cx="66" cy="50" r="7.5" fill="#bfe6ee"/><circle cx="94" cy="50" r="7.5" fill="#bfe6ee"/><circle cx="68" cy="78" r="3.8" fill="#26313a"/><circle cx="92" cy="78" r="3.8" fill="#26313a"/><path d="M60 70q7-5 14-1M86 69q7-4 14 1" stroke="#8b8f94" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M68 96q12 9 24 0" stroke="#a3392f" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M80 80q5 8-2 10" stroke="#c98f6d" stroke-width="3" fill="none"/></svg>`;

const VOCAB = `
november|november|NOUVEMBÖR
storm|vihar|SZTÓRM
power|áram; erő|PAUER
cut|vág; cut off: elzár, megszakít|KAT
itself|önmaga|ITSZELF
machine|gép|MÖSÍN
been|volt (be); szenvedő szerkezetben: ...-va, -ve|BÍN
restart|újraindít|RÍSZTÁRT
restarted|újraindított|RÍSZTÁRTID
switch|kapcsoló|SZVICS
switches|kapcsolók|SZVICSIZ
set|beállít|SZET
correctly|helyesen|KEREKTLI
control|irányít|KENTRÓUL
controls|irányítja|KENTRÓULZ
far|messze, messzire|FÁR
touch|megérint, hozzányúl|TACS
unless|hacsak nem|ANLESZ
otherwise|különben|ADZERVÁJZ
whatever|bármi|VOTEVER
happen|történik|HEPN
happens|történik|HEPNZ
same|ugyanaz|SZÉJM
professor|professzor|PROFESZER
lens|lencse|LENZ
taken|elvett, elvitt (take)|TÉJKN
microscope|mikroszkóp|MÁJKRÖSZKÓUP
assistant|asszisztens|ESZISZTENT
assistants|asszisztensek|ESZISZTENTSZ
finch|Finch (név)|FINCS
marlow|Marlow (név)|MÁRLÓU
okoro|Okoro (név)|OKÓRÓU
tess|Tess (név)|TESZ
ada|Ada (név)|ÉJDE
quill|Quill (név); tollszár|KVIL
had|volt neki; (past perfect segédige)|HED
claim|állít|KLÉJM
to claim|állítani|TU KLÉJM
insist|erősködik, kitart amellett|INSZISZT
to insist|erősködni, kitartani mellette|TU INSZISZT
deny|tagad|DINÁJ
denied|tagadta; megtagadva|DINÁJD
to deny|tagadni|TU DINÁJ
said|mondta (say)|SZED
hadn't|(had not) nem ... (past perfect)|HEDNT
either|sem (tagadásban)|ÁJDZER
truth|igazság|TRÚSZ
thief|tolvaj|SZÍF
thief's|a tolvaj ...-ja|SZÍFSZ
locker|öltözőszekrény|LOKER
lockers|öltözőszekrények|LOKERZ
noun|főnév|NAUN
form|képez, alkot|FÓRM
formed|képzett|FÓRMD
able|képes|ÉJBL
past|múlt|PÁSZT
participle|igenév (3. alak: melléknévi igenév)|PÁRTISZIPL
opposite|ellentét|OPÖZIT
ancient|ősi, ókori|ÉJNSENT
wide|széles|VÁJD
evident|nyilvánvaló|EVIDENT
evidence|bizonyíték|EVIDENSZ
careful|óvatos|KERFUL
steel|acél|SZTÍL
wheel|kerék|VÍL
came|jött (come)|KÉJM
loose|laza, meglazult|LÚSZ
fallen|leesett (fall)|FÓLN
grating|rács|GRÉJTING
myself|én magam|MÁJSZELF
longer|hosszabb|LONGER
pull|húz|PUL
pulled|húzott|PULD
cannot|nem lehet, nem tud|KENOT
fit|beszerel; illik|FIT
fitted|beszerelt|FITID
axle|tengely|EKSZL
oil|olaj; megolajoz|OJL
oiled|megolajozott|OJLD
tighten|meghúz, megszorít|TÁJTN
to tighten|meghúzni, megszorítani|TU TÁJTN
screw|csavar|SZKRÚ
straight|egyenesen; straight away: azonnal|SZTRÉJT
away|el, távol|EVÉJ
lever|kar (gépen)|LÍVER
prior|előzetes; prior to: előtt|PRÁJER
prior to|(valami) előtt|PRÁJER TU
valve|szelep|VELV
while|miközben, amíg|VÁJL
detail|részlet|DÍTÉJL
details|részletek|DÍTÉJLZ
box|doboz|BOKSZ
switched|kapcsolt|SZVICST
handle|fogantyú, kar|HENDL
bang|bumm|BENG
reset|visszaállít|RÍSZET
laboratory|laboratórium|LEBORETRI
seen|látott (see)|SZÍN
missing|hiányzó|MISZING
there's|(there is) van|DZERZ
coat|köpeny, kabát|KÓUT
left|otthagyott (leave); bal|LEFT
force|erő; erővel kinyit|FÓRSZ
alarm|riasztó|ELÁRM
whose|kié, akinek a|HÚZ
both|mindkettő|BÓUSZ
told|mondott (tell)|TÓULD
hidden|elrejtett|HIDN
belong|tartozik valahová|BILONG
belongs|tartozik valahová|BILONGZ
removed|eltávolított|RIMÚVD
tiny|apró|TÁJNI
written|írott (write)|RITN
glass|üveg|GLÁSZ
cabinet|szekrény|KEBINET
protected|védett|PRÖTEKTID
password|jelszó|PÁSZVÖRD
access|hozzáférés|EKSZESZ
powerful|erős|PAUERFUL
magnet|mágnes|MEGNIT
inside|benne, belül|INSZÁJD
along|mentén; along with: valamivel együtt|ÖLONG
shiny|fényes, csillogó|SÁJNI
lying|fekszik (lie)|LÁJING
bars|rudak|BÁRZ
reach|elér|RÍCS
reached|elért|RÍCST
hand|kéz|HEND
click|katt|KLIK
smoothly|simán, zökkenőmentesen|SZMÚDZLI
tools|szerszámok|TÚLZ
things|dolgok|SZINGZ
done|megcsinált (do)|DAN
shake|ráz, remeg|SÉJK
shakes|remeg|SÉJKSZ
coughs|köhög|KOFSZ
instructions|utasítások|INSZTRAKSNZ
above|fölött|ÖBAV
voice|hang|VOJSZ
iron|vas|ÁJEN
screen|képernyő|SZKRÍN
forever|örökre|FEREVER
sentence|mondat|SZENTENSZ
we're|(we are) mi vagyunk|VÍR
sense|értelem; makes sense: van értelme|SZENSZ
exactly|pontosan|IGZEKTLI
sad|szomorú|SZED
human|ember|HJÚMEN
abandoned|elhagyatott|ÖBENDÖND
supposed|be supposed to: kellene, elvileg|SZEPÓUZD
imagining|elképzel|IMEDZSINING
logbook|napló|LOGBUK
workbench|munkaasztal|VÖRKBENCS
attracts|vonz|ETREKTSZ
labelled|felcímkézett|LÉJBLD
ability|képesség|EBILITI
grown|nőtt (grow)|GRÓUN
`;

export default {
    rate: .95, voices: { Ada: 'f' }, notes: NOTES, items: ITEMS, hints: HINTS, step: Step, scene: Scene, ending: ADA,
    start: 'The storm is over, but the laboratory is dark. A logbook has been left on the workbench.',
    intro: 'You were supposed to meet Professor Ada Quill, but her laboratory seems to have been abandoned. The iron door has just closed behind you, and it can’t be opened from the inside.',
    words: ['switch', 'otherwise', 'unless', 'to deny', 'to claim', 'to insist', 'assistant', 'lens', 'evidence', 'magnet', 'to tighten', 'loose', 'valve', 'lever', 'prior to'],
    vocab: VOCAB,
    tap(id, g) {
        if (id === 'log') { g.note('log'); g.flag('log'); g.panel('The logbook', g.paper('log')); g.cap('The switches have to be set in the right way.'); return; }
        if (id === 'photo') { if (Dark(g)) return; g.note('team'); g.panel('On the back of the photo', g.paper('team')); g.cap('Who was telling the truth?'); return; }
        if (id === 'plan') { if (Dark(g)) return; g.note('plan'); g.panel('The instructions', g.paper('plan')); g.cap('The instructions have been added to your notebook.'); return; }
        if (id === 'flasks') { g.cap('These bottles haven’t been labelled. They had better not be opened.'); return; }
        if (id === 'robot') { g.cap(g.s.f.power ? '“Good evening! I would help you if I had been given hands that work.”' : 'The little robot has been switched off.'); return; }
        ({ fuse: Fuse, lockers: Lockers, micro: Micro, cabinet: Cabinet, grate: Grate, machine: Machine, door: Door })[id](g);
    },
    item(id, g) { g.cap({ lens: 'A glass lens. It must have been taken from the microscope.', magnet: 'A powerful magnet. It attracts anything made of steel.', gear: 'A small steel wheel. It must be part of the machine.' }[id]); },
};
