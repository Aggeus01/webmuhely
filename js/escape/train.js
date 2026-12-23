// B1 szoba: The Night Train. Present perfect, used to, vonatkozo mellekmondat, elso es masodik feltetel, menetrend, hallas utani ertes.
// Lanc: level a parna alatt -> jo borond -> menetrendi kod 0055 -> ablak + forro viz -> tukor -> radio 96.4 -> esernyo -> kalauz.
import { N, hot, codeLock, pick, dialog, leave } from './kit.js';

const CASES = [
    { id: 'a', body: '#7a3b3b', handle: '#1f1d1b', hn: 'black', to: ['Vienna', 'Rome', 'Paris'] },
    { id: 'b', body: '#3b5f7a', handle: '#c0392b', hn: 'red', to: ['Vienna', 'Prague'] },
    { id: 'c', body: '#b08a45', handle: '#7a4a24', hn: 'brown', to: ['Vienna', 'Paris'] },
    { id: 'd', body: '#4f6b4a', handle: '#7a4a24', hn: 'brown', to: ['Paris', 'Prague'] },
];
const STICK = { Vienna: '#e8b64c', Rome: '#d9694f', Paris: '#7fb4d6', Prague: '#a9c77e' };
const bigCase = c => `<svg viewBox="0 0 150 110" aria-hidden="true"><path d="M55 22V10q0-6 6-6h28q6 0 6 6v12" fill="none" stroke="${c.handle}" stroke-width="7"/><rect x="6" y="20" width="138" height="84" rx="9" fill="${c.body}"/><path d="M30 20v84M120 20v84" stroke="#000" opacity=".22" stroke-width="6"/>${c.to.map((t, i) => `<g transform="rotate(${[-5, 4, -3][i]} 75 ${38 + i * 25})"><rect x="42" y="${27 + i * 25}" width="66" height="21" rx="3" fill="${STICK[t]}"/><text x="75" y="${42 + i * 25}" text-anchor="middle" font-size="14" font-weight="700" fill="#2b2019" font-family="Georgia, serif">${t}</text></g>`).join('')}</svg>`;
const smallCase = (c, x, y, w, h) => `<path d="M${x + w / 2 - 16} ${y + 3}v-9h32v9" fill="none" stroke="${c.handle}" stroke-width="6"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${c.body}"/><path d="M${x + 16} ${y}v${h}M${x + w - 16} ${y}v${h}" stroke="#000" opacity=".2" stroke-width="5"/>${c.to.map((t, i) => `<rect x="${x + 26 + i * 24}" y="${y + 14 + (i % 2) * 16}" width="21" height="14" rx="2" fill="${STICK[t]}"/>`).join('')}`;
const TIMES = [['Budapest', '–', '20:10'], ['Győr', '21:25', '21:30'], ['Vienna', '22:45', '23:05'], ['Linz', '00:30', '00:35'], ['Salzburg', '01:50', '02:00'], ['Munich', '03:40', '–']];

function Scene() {
    return `<svg class="esc-svg" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid meet"><defs>
        <linearGradient id="trWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7d4526"/><stop offset="1" stop-color="#64341b"/></linearGradient>
        <linearGradient id="trSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f1b3d"/><stop offset="1" stop-color="#3f5688"/></linearGradient>
        <radialGradient id="trGlow"><stop offset="0" stop-color="#ffd98a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>
        <clipPath id="trWin"><rect x="474" y="196" width="300" height="190"/></clipPath></defs>
      <rect width="1200" height="700" fill="url(#trWood)"/><path d="M0 0h1200v58H0Z" fill="#3a2a4d"/><path d="M0 54h1200v10H0Z" fill="#d9a441"/>${N(9, i => `<rect x="${i * 134 + 10}" y="84" width="114" height="430" rx="6" fill="none" stroke="#a3683f" stroke-width="3" opacity=".6"/>`)}
      <path d="M0 540h1200v160H0Z" fill="#3a2a4d"/><path d="M0 532h1200v12H0Z" fill="#472412"/>${N(24, i => `<path d="M${i * 52 + 10} 620l16-18 16 18-16 18Z" fill="#d9a441" opacity=".35"/>`)}<path d="M0 566h1200M0 676h1200" stroke="#d9a441" stroke-width="3" opacity=".5"/>

      ${hot('door', 'compartment door', `<path d="M20 98h178v444H20Z" fill="#472412"/><g class="door-out"><path d="M34 112h150v430H34Z" fill="#c9b48c"/><path d="M34 420h150v122H34Z" fill="#8f2f3c"/><path d="M60 150h98v150H60Z" fill="#1a2850"/><circle cx="130" cy="186" r="12" fill="#fdf0c4"/></g>
        <g class="door-leaf"><path d="M34 112h150v430H34Z" fill="#935731"/><path d="M52 132h114v176H52Z" fill="#d9c69c"/><path d="M52 132h114v176H52Z" fill="none" stroke="#d9a441" stroke-width="5"/><path d="M52 160q28 14 57 0t57 0v148H52Z" fill="#8f2f3c"/><path d="M80 166v142M108 160v148M138 168v140" stroke="#6e222d" stroke-width="4"/><path d="M52 336h114v184H52Z" fill="none" stroke="#6b3c20" stroke-width="5"/><rect x="152" y="330" width="16" height="50" rx="5" fill="#d9a441"/><path d="M150 352h-22" stroke="#d9a441" stroke-width="8" stroke-linecap="round"/></g>
        <text x="109" y="90" text-anchor="middle" font-family="Georgia, serif" font-size="22" font-weight="700" fill="#d9a441">No. 7</text>`)}

      ${hot('basin', 'sink', `<path d="M226 424h148v118H226Z" fill="#935731"/><path d="M238 438h124v92H238Z" fill="none" stroke="#6b3c20" stroke-width="4"/><path d="M222 400h156v16q-10 22-78 22t-78-22Z" fill="#f2efe8"/><ellipse cx="300" cy="402" rx="66" ry="9" fill="#cfd8dc"/><path d="M300 396v-28q0-12 14-12h6v12" fill="none" stroke="#d9a441" stroke-width="8"/><circle cx="264" cy="382" r="10" fill="#c0392b"/><circle cx="336" cy="382" r="10" fill="#3a6ea5"/><path d="M264 390v10M336 390v10" stroke="#d9a441" stroke-width="6"/>`)}
      ${hot('mirror', 'mirror', `<ellipse cx="300" cy="234" rx="72" ry="96" fill="#d9a441"/><ellipse cx="300" cy="234" rx="61" ry="85" fill="#b9d2d6"/><path d="M262 200l44-46M264 236l72-76" stroke="#fff" stroke-width="7" opacity=".5"/><g class="steam"><ellipse cx="300" cy="234" rx="61" ry="85" fill="#e9eff0"/><text x="300" y="228" text-anchor="middle" font-family="Georgia, serif" font-size="26" font-weight="700" fill="#5d8087">RADIO</text><path d="M262 250q12-8 24 0t24 0 24 0" fill="none" stroke="#5d8087" stroke-width="4"/></g>`)}

      ${hot('map', 'timetable', `<path d="M396 96h62v92h-62Z" fill="#d9a441"/><path d="M402 102h50v80h-50Z" fill="#fff7e0"/><path d="M408 114h38M408 126h38M408 138h38M408 150h38M408 162h38" stroke="#7a6a50" stroke-width="3"/><path d="M430 110v58" stroke="#c0392b" stroke-width="2"/>`)}

      ${hot('window', 'window', `<path d="M456 178h336v226H456Z" fill="#d9a441"/><path d="M466 188h316v206H466Z" fill="#472412"/><rect x="474" y="196" width="300" height="190" fill="url(#trSky)"/><g clip-path="url(#trWin)"><circle cx="708" cy="236" r="21" fill="#fdf0c4"/><g fill="#fff">${[[500, 214], [540, 236], [590, 210], [640, 226], [520, 260], [670, 214], [752, 214]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2"/>`).join('')}</g><path d="M474 330l70-62 56 40 62-72 76 72 36-26v110H474Z" fill="#26365f"/><path d="m662 236-22 26 14 4 10-10 12 12 12-8ZM544 268l-18 16 12 4 8-6 10 8 6-8Z" fill="#dfe8f5"/><g class="moving">${N(10, i => { const x = 400 + i * 100, b = i % 2 ? 0 : 8; return `<path d="M${x} 386v-${30 + b}l18-34 18 34v${30 + b}Z" fill="#0d1a2c"/>`; })}</g></g>
        <path class="win-open" d="M474 196h300v60H474Z" fill="#0f1b3d"/><path class="win-bar" d="M474 254h300v9H474Z" fill="#d9a441"/><g class="wind" stroke="#dfe8f5" stroke-width="4" fill="none" stroke-linecap="round" opacity=".85"><path d="M500 232q30-16 60 0t60 0M600 216q26-12 52 0t52 0"/></g>
        <path d="M446 172h48q6 120-28 238h-20ZM802 172h-48q-6 120 28 238h20Z" fill="#8f2f3c"/><path d="M440 164h368v13H440Z" fill="#d9a441"/>`)}

      <circle cx="664" cy="410" r="150" fill="url(#trGlow)" pointer-events="none"/>
      ${hot('table', 'table', `<path d="M474 462h300v14H474Z" fill="#b5713f"/><path d="M604 476h40v66h-40Z" fill="#6b3c20"/><path d="M664 414v42" stroke="#d9a441" stroke-width="7"/><path d="M640 454h48v8h-48Z" fill="#d9a441"/><path d="M640 384h48l16 36h-80Z" fill="#ffe3a0"/><path d="M716 444h30v12q-3 8-15 8t-15-8Z" fill="#fff"/><path d="M746 447q12 0 0 12" stroke="#fff" stroke-width="4" fill="none"/>`)}
      ${hot('radio', 'radio', `<rect x="494" y="400" width="116" height="62" rx="8" fill="#a5522c"/><circle cx="526" cy="431" r="21" fill="#e9d6a8"/><path d="M512 424h28M509 431h34M512 438h28" stroke="#8a7446" stroke-width="3"/><rect x="556" y="410" width="46" height="17" rx="2" fill="#ffe9ae"/><path class="needle" d="M566 411v15" stroke="#c0392b" stroke-width="3"/><circle cx="567" cy="446" r="7" fill="#d9a441"/><circle cx="591" cy="446" r="7" fill="#d9a441"/><path d="M600 400l22-46" stroke="#cfd8dc" stroke-width="3"/>`)}

      <path d="M826 64v486h16V64ZM1170 64v486h16V64Z" fill="#472412"/>
      ${hot('rack', 'suitcases', `<rect x="846" y="66" width="322" height="112" fill="transparent"/>${smallCase(CASES[0], 850, 108, 92, 62)}${smallCase(CASES[1], 946, 118, 74, 52)}${smallCase(CASES[2], 1024, 112, 74, 58)}${smallCase(CASES[3], 1102, 122, 66, 48)}<path d="M842 170h328v10H842Z" fill="#d9a441"/><path d="M842 188h328" stroke="#d9a441" stroke-width="4" stroke-dasharray="10 8"/>`)}
      ${hot('upper', 'upper bed', `<path d="M838 282h336v24H838Z" fill="#935731"/><path d="M846 252h320v32H846Z" fill="#f2efe8"/><path d="M930 240h236v44H930Z" fill="#2f6b63"/><path d="M930 252h236" stroke="#d9a441" stroke-width="4"/><rect x="852" y="232" width="76" height="34" rx="13" fill="#fff"/>`)}
      ${hot('bed', 'lower bed', `<path d="M838 478h336v64H838Z" fill="#935731"/><path d="M846 440h320v40H846Z" fill="#f2efe8"/><path d="M944 426h222v54H944Z" fill="#2f6b63"/><path d="M944 442h222" stroke="#d9a441" stroke-width="4"/><path class="pil-note" d="m896 436 44-10 6 20-42 10Z" fill="#ffe99a"/><rect x="850" y="408" width="82" height="40" rx="15" fill="#fff"/><path d="M862 500h130v30H862ZM1010 500h150v30h-150Z" fill="none" stroke="#6b3c20" stroke-width="4"/>`)}
      ${hot('ladder', 'ladder', `<path d="M1108 212v330M1148 212v330" stroke="#d9a441" stroke-width="7"/>${N(6, i => `<path d="M1108 ${250 + i * 50}h40" stroke="#d9a441" stroke-width="6"/>`)}`)}
      ${hot('umbrella', 'umbrella', `<rect x="392" y="392" width="58" height="154" fill="transparent"/><path d="M420 400v128" stroke="#472412" stroke-width="6"/><path d="M420 400q0-14 11-14t11 14" fill="none" stroke="#472412" stroke-width="7" stroke-linecap="round"/><path d="M420 414c-16 20-17 74-6 112h12c11-38 10-92-6-112Z" fill="#6a4c93"/><path d="M420 414v112M410 470h20" stroke="#4b3370" stroke-width="3"/>`)}
    </svg>`;
}

const RADIO = ['Good evening. This is a message for the passenger in number seven.', 'The guard’s key is no longer under the lamp. Someone has already looked there, so I have moved it.', 'It is inside the thing you would use if it started to rain.', 'Hurry up. We are arriving soon.'];
const NOTES = {
    letter: { who: 'Nora', lines: ['Hello, whoever you are.', 'If you are reading this, I have already left the train. Someone has been following me since Budapest, and now they have locked you in by mistake. I’m sorry!', 'I have left you some help in my suitcase. It is the one that has been to Vienna but has never been to Rome. It used to have a red handle, but I have changed it.', 'The lock has four numbers. They are the time when this train will leave the station after Vienna, if it is twenty minutes late.', 'Nora Vale, private detective'] },
    diary: { who: 'Nora', cls: 'diary', lines: ['I don’t like leaving secrets on paper, so I have written the next clue on the mirror with soap.', 'You can’t see it now. You will only see it if the room is full of steam.', 'If the window is open, the steam will go straight out, so think before you touch the water!'] },
    mirror: { cls: 'glow', lines: ['TURN ON THE RADIO: 96.4'] },
    radio: { who: 'Nora', cls: 'glow', lines: RADIO },
    guard: { who: 'Nora', lines: ['The key is broken, so you will have to talk to the guard. He is friendly, but he is careful.', 'He doesn’t open the door unless he trusts you. Be polite.', 'Say that you are my colleague, not my friend: he knows all my friends.', 'He will ask where I have gone. Tell him the truth: you don’t know.', 'Whatever you do, don’t say anything about the suitcase.'] },
};
const ITEMS = { brokenkey: { name: 'broken key', svg: '<svg viewBox="0 0 48 48"><g fill="none" stroke="#7d8894" stroke-width="5"><circle cx="14" cy="24" r="8"/><path d="M22 24h7l3-5"/><path d="m36 28 3-4h6M42 24v8"/></g></svg>' } };

const HINTS = {
    letter: { at: 'bed', text: ['Nézd meg az alsó ágyat.', 'A párna alól kilóg egy papír.', 'Koppints az alsó ágyra.'] },
    cases: { at: 'rack', text: ['A bőröndök fent vannak a csomagtartón.', 'has been to Vienna = járt már Bécsben; has never been to Rome = sosem járt Rómában. used to have a red handle, but I have changed it = régen piros volt a füle, de már NEM az.', 'A sárgásbarna bőrönd: Vienna és Paris matrica, barna fogantyú.'] },
    code: { at: 'map', text: ['A kódhoz a falon lévő menetrend kell.', 'A Bécs UTÁNI állomás Linz. Az indulás (leaves) számít, nem az érkezés (arrives), és adj hozzá húsz percet.', '00:35 + 20 perc = 0055.'] },
    window: { at: 'window', text: ['Gőz kell a tükörre. Mi viszi ki a gőzt?', 'Ha nyitva az ablak, a gőz kimegy. Előbb csukd be az ablakot.', 'Koppints az ablakra, és csukd be.'] },
    steam: { at: 'basin', text: ['Az ablak már csukva. Honnan lesz gőz?', 'Forró víz (hot water) kell a mosdóba.', 'Mosdó, „Turn on the hot water”.'] },
    mirror: { at: 'mirror', text: ['Bepárásodott a tükör.', 'Nézd meg, mi jelent meg rajta.', 'Koppints a tükörre.'] },
    radio: { at: 'radio', text: ['A tükör a rádióról írt.', 'Állítsd a rádiót a tükörre írt számra.', '96.4'] },
    umbrella: { at: 'umbrella', text: ['Hallgasd meg újra a rádiót, vagy nézd meg a szövegét.', 'the thing you would use if it started to rain = az a dolog, amit akkor használnál, ha elkezdene esni.', 'Az esernyőben, a mosdó mellett.'] },
    guard: { at: 'door', text: ['Beszélj a kalauzzal az ajtónál.', 'Nora cetlije megmondja, mit mondj: a kollégája vagy, nem tudod, hová ment, és a bőröndről ne beszélj. Legyél udvarias.', 'Sorban: „I’m a colleague of Nora Vale’s…”, „I’m afraid I don’t know…”, „Could you possibly open the door…?”'] },
};
function Step(g) {
    const f = g.s.f, n = g.s.notes;
    if (f.umb) return 'guard';
    if (n.includes('radio')) return 'umbrella';
    if (n.includes('mirror')) return 'radio';
    if (f.steam) return 'mirror';
    if (n.includes('diary')) return f.shut ? 'steam' : 'window';
    if (f.case) return 'code';
    return n.includes('letter') ? 'cases' : 'letter';
}

function Rack(g) {
    if (g.s.notes.includes('diary')) { g.panel('Nora’s suitcase', g.paper('diary')); return; }
    if (g.s.f.case) {
        codeLock(g, { title: 'Nora’s suitcase', text: 'This is the right suitcase. There is a small clock on the lock.', ans: '0055', bad: 'The lock doesn’t open. Have you checked the timetable?', onOk() {
            g.note('diary'); g.flag('sc'); g.panel('The suitcase is open!', `<p lang="en">There are some old clothes in it, a bar of soap and a page from a diary.</p>${g.paper('diary')}`); g.cap('The next clue is on the mirror, but you can’t see it yet.');
        } });
        return;
    }
    pick(g, { title: 'Four suitcases', text: 'Every suitcase has stickers from the cities it has been to. Which one is Nora’s?', cls: 'esc-opts pics', ans: 'c',
        opts: CASES.map(c => ({ id: c.id, html: bigCase(c) + `${c.hn} handle` })),
        bad: { a: 'This one has been to Rome. It isn’t Nora’s.', b: 'This one still has a red handle. Nora has changed hers.', d: 'This one has never been to Vienna.' },
        onOk() { g.flag('case'); Rack(g); } });
}
function Table(g) {
    g.panel('The timetable', `<table class="esc-table" lang="en"><thead><tr><th>Station</th><th>arrives</th><th>leaves</th></tr></thead><tbody>${TIMES.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table><p lang="en">Night train 347, Budapest to Munich</p>`);
}
function Win(g) {
    const shut = g.s.f.shut;
    g.panel('The window', `<p lang="en">${shut ? 'The window is closed now. It is much quieter.' : 'The window is half open, and cold air is coming in. The train is moving too fast to climb out.'}</p><button class="btn btn-lp" data-w>${shut ? 'Open the window' : 'Close the window'}</button>`, body => {
        body.querySelector('[data-w]').onclick = () => { g.close(); if (g.s.f.steam) { g.cap('You need the steam. Keep the window closed.'); return; } g.flag('shut', !shut); g.cap(shut ? 'The window is open. It is cold again.' : 'You have closed the window.'); };
    });
}
function Basin(g) {
    if (g.s.f.steam) { g.cap('The room is full of steam. Have you looked at the mirror?'); return; }
    g.panel('The sink', '<p lang="en">There is a hot tap and a cold tap.</p><div class="esc-opts"><button data-tap="hot">Turn on the hot water</button><button data-tap="cold">Turn on the cold water</button></div><p class="esc-msg" lang="en"></p>', body => {
        body.onclick = e => {
            const b = e.target.closest('[data-tap]'); if (!b) return;
            const msg = body.querySelector('.esc-msg');
            if (b.dataset.tap === 'cold') { msg.textContent = 'The water is freezing. Nothing happens.'; return; }
            if (!g.s.f.shut) { g.wrong(); msg.textContent = 'There is some steam, but it goes straight out of the window.'; return; }
            if (!g.s.notes.includes('diary')) { msg.textContent = 'The water is hot, but you don’t need to wash your hands now.'; return; }
            g.close(); g.flag('steam'); g.sound('open'); g.cap('The room fills with steam. Something is appearing on the mirror!');
        };
    });
}
function Mirror(g) {
    if (!g.s.f.steam) { g.cap('You look tired. There is something strange on the glass, but you can’t read it.'); return; }
    g.note('mirror'); g.panel('A message on the mirror', g.paper('mirror')); g.cap('Now you know what to do with the radio.');
}
function Radio(g) {
    let hz = 902;
    const heard = g.s.notes.includes('radio');
    g.panel('The radio', `<p lang="en">It is an old radio. You can change the station.</p><div class="esc-dial"><button data-z="-2" aria-label="lejjebb">−</button><b></b><button data-z="2" aria-label="feljebb">+</button></div><input type="range" class="form-range" min="880" max="1080" step="2" aria-label="Állomás"><button class="btn btn-lp mt-2" data-ok>Listen</button><p class="esc-msg" lang="en"></p><div data-out>${heard ? g.paper('radio') : ''}</div>`, body => {
        const r = body.querySelector('input'), Draw = () => { r.value = hz; body.querySelector('.esc-dial b').textContent = (hz / 10).toFixed(1); };
        Draw();
        r.oninput = () => { hz = Number(r.value); Draw(); };
        body.onclick = e => {
            const z = e.target.closest('[data-z]');
            if (z) { hz = Math.max(880, Math.min(1080, hz + Number(z.dataset.z))); Draw(); return; }
            if (e.target.closest('[data-text]')) { g.s.f.read = true; body.querySelector('[data-out]').innerHTML = g.paper('radio'); return; }
            if (!e.target.closest('[data-ok]')) return;
            const msg = body.querySelector('.esc-msg');
            if (hz !== 964) { msg.textContent = 'You can only hear some old music.'; return; }
            msg.textContent = '';
            if (!g.s.notes.includes('mirror')) { msg.textContent = 'Shhh… nobody is speaking yet.'; return; }
            g.sound('get'); g.note('radio'); g.cap('Nora has left you a message on the radio.');
            // eloszor csak hallas utan; a szoveget kulon gomb mutatja meg
            body.querySelector('[data-out]').innerHTML = '<div class="d-flex flex-wrap gap-2"><button class="btn btn-ink" data-read="radio"><i class="fa-solid fa-volume-high me-1"></i>Meghallgatom újra</button><button class="btn btn-outline-secondary" data-text>Mutasd a szövegét</button></div>';
            g.read('radio');
        };
    });
}
function Umbrella(g) {
    if (g.s.f.umb) { g.panel('Inside the umbrella', g.paper('guard')); return; }
    if (!g.s.notes.includes('radio')) { g.cap('It is a purple umbrella. Somebody has forgotten it here.'); return; }
    g.panel('The umbrella', '<p lang="en">You open the umbrella very carefully…</p><button class="btn btn-lp" data-o>Look inside</button>', body => {
        body.querySelector('[data-o]').onclick = () => { g.s.f.umb = true; g.note('guard'); g.add('brokenkey'); g.panel('Inside the umbrella', `<p lang="en">A key falls out, but it is broken! There is also a note.</p>${g.paper('guard')}`); g.cap('The key is broken. You have to talk to the guard at the door.'); };
    });
}
function Door(g) {
    if (!g.s.f.umb) { g.panel('The compartment door', `<p lang="en">The door is locked from the outside. You can hear the guard walking up and down.</p>${g.s.f.knock ? '<p lang="en">He doesn’t trust you yet. You need more information.</p>' : ''}<button class="btn btn-lp" data-k>Knock on the door</button><p class="esc-msg" lang="en"></p>`, body => { body.querySelector('[data-k]').onclick = () => { g.s.f.knock = true; body.querySelector('.esc-msg').textContent = '“Who is it? I don’t open doors for strangers at night!”'; }; }); return; }
    dialog(g, { title: 'The guard', intro: 'You knock on the door. The guard stops.', turns: [
        { text: 'Who’s there? This compartment belongs to Miss Vale!', opts: ['I’m an old friend of Miss Vale’s. We went to school together.', 'I’m a colleague of Nora Vale’s. I’ve been locked in by mistake.', 'Open the door! Now!'], ok: 1, bad: '“Hm. I don’t believe you. Let’s start again.”' },
        { text: 'A colleague? I see. And where has Miss Vale gone?', opts: ['She has gone to Rome with her suitcase.', 'That’s none of your business.', 'I’m afraid I don’t know. She had left before I woke up.'], ok: 2, bad: '“That doesn’t sound right. Tell me again: who are you?”' },
        { text: 'All right. She said the same thing. What can I do for you?', opts: ['Could you possibly open the door for me, please? My key has broken.', 'You must open the door because I want to go.', 'I would like to talk about the suitcase.'], ok: 0, bad: '“Now I’m not so sure about you. Once more, please.”' },
    ], onOk() { leave(g, '“Of course. Here you are. Have a good journey!” The door is open.'); } });
}

const NORA = `<svg viewBox="0 0 160 160" class="esc-gp" aria-hidden="true"><circle cx="80" cy="80" r="78" fill="#cbb7d9"/><path d="M22 160c4-34 26-44 58-44s54 10 58 44Z" fill="#b08a45"/><path d="M62 112 40 128l28 28 12-24 12 24 28-28-22-16Z" fill="#caa560"/><path d="M68 104h24v20q-12 12-24 0Z" fill="#8a5a3c"/><path d="M50 72c0-20 14-30 30-30s30 10 30 30c0 26-14 42-30 42S50 98 50 72Z" fill="#a56e4b"/><path d="M46 84c-6-34 8-48 34-48s40 14 34 48c-4 8-8-14-10-22-14 0-34 0-48 0-2 8-6 30-10 22Z" fill="#1f1614"/><path d="M28 50q52-20 104 0-6 12-52 12T28 50Z" fill="#4b3370"/><path d="M50 46q-2-30 30-30t30 30q-30 8-60 0Z" fill="#6a4c93"/><path d="M50 40q30 9 60 0v7q-30 8-60 0Z" fill="#d9a441"/><circle cx="68" cy="78" r="3.8" fill="#1f1614"/><circle cx="92" cy="78" r="3.8" fill="#1f1614"/><path d="M61 70q7-4 13-1M86 69q7-3 13 1" stroke="#1f1614" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M70 97q12 7 21-2" stroke="#7a2f2f" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M80 80q5 7-2 9" stroke="#84553a" stroke-width="3" fill="none"/></svg>`;

const VOCAB = `
message|üzenet|MESZIDZS
passenger|utas|PESZINDZSER
guard|kalauz; őr|GÁRD
guard's|a kalauzé, a kalauz ...-ja|GÁRDZ
no longer|már nem, többé nem|NÓU LONGER
longer|hosszabb; no longer: már nem|LONGER
lamp|lámpa|LEMP
someone|valaki|SZAMVAN
somebody|valaki|SZAMBADI
nobody|senki|NÓUBADI
inside|benne, belül|INSZÁJD
outside|kint, kívül|AUTSZÁJD
rain|eső; esik|RÉJN
hurry|siet; hurry up: siess|HARI
soon|hamarosan|SZÚN
whoever|bárki|HÚEVER
whatever|bármi|VOTEVER
left|elment, itt hagyott (leave); bal|LEFT
train|vonat|TRÉJN
been|volt, járt (be)|BÍN
gone|elment (go)|GON
by mistake|tévedésből|BÁJ MISZTÉJK
suitcase|bőrönd|SZÚTKÉJSZ
suitcases|bőröndök|SZÚTKÉJSZIZ
budapest|Budapest|BÚDEPESZT
vienna|Bécs|VIENE
rome|Róma|RÓUM
munich|München|MJÚNIK
handle|fogantyú, fül|HENDL
station|állomás|SZTÉJSN
late|késő; késik|LÉJT
to be late|késni|TU BÍ LÉJT
private|magán-, privát|PRÁJVIT
detective|nyomozó|DITEKTIV
secret|titok|SZÍKRIT
secrets|titkok|SZÍKRITSZ
written|írott, megírt (write)|RITN
mirror|tükör|MIRÖR
full|tele|FUL
steam|gőz|SZTÍM
straight|egyenesen|SZTRÉJT
touch|megérint, hozzányúl|TACS
radio|rádió|RÉJDIÓU
broken|törött|BRÓUKN
friendly|barátságos|FRENDLI
careful|óvatos|KERFUL
unless|hacsak nem|ANLESZ
trust|megbízik|TRASZT
trusts|megbízik|TRASZTSZ
to trust|megbízni|TU TRASZT
to follow|követni|TU FOLÓU
polite|udvarias|PÖLÁJT
truth|igazság|TRÚSZ
timetable|menetrend|TÁJMTÉJBL
clothes|ruhák|KLÓUDZ
bar|darab (szappan); rúd|BÁR
page|oldal|PÉJDZS
sticker|matrica|SZTIKER
stickers|matricák|SZTIKERZ
keep|tart, megtart|KÍP
sink|mosdókagyló|SZINK
tap|csap|TEP
happen|történik|HEPN
happens|történik|HEPNZ
wash|mos|VOS
hand|kéz|HEND
hands|kezek|HENDZ
fill|megtölt|FIL
fills|megtelik|FILZ
appear|megjelenik|EPÍR
appearing|megjelenik|EPÍRING
strange|furcsa|SZTRÉJNDZS
strangers|idegenek|SZTRÉJNDZSERZ
glass|üveg, pohár|GLÁSZ
music|zene|MJÚZIK
umbrella|esernyő|AMBRELE
purple|lila|PÖRPL
forgotten|elfelejtett, ott hagyott|FERGOTN
fall|esik|FÓL
falls|esik, kiesik|FÓLZ
compartment|fülke|KEMPÁRTMENT
down|le|DAUN
who's|(who is) ki (van)|HÚZ
belong|tartozik valakihez|BILONG
belongs|valakié, valakihez tartozik|BILONGZ
miss|kisasszony; hiányzik, lekésik|MISZ
went|ment (go)|VENT
let's|(let us) gyerünk, ...-junk|LETSZ
none|egyik sem|NAN
business|dolog, ügy; üzlet|BIZNISZ
afraid|I'm afraid: attól tartok, sajnos|EFRÉJD
had|volt neki; (past perfect segédige)|HED
woke|felébredt (wake)|VÓUK
sound|hangzik; hang|SZAUND
said|mondta (say)|SZED
same|ugyanaz|SZÉJM
possibly|esetleg, lehetséges módon|POSZIBLI
sure|biztos|SÚR
once|egyszer; once more: még egyszer|VANSZ
course|of course: természetesen|KÓRSZ
colleague|munkatárs, kolléga|KOLÍG
hm|hm|HM
nora|Nora (név)|NÓRE
pillow|párna|PILÓU
used to|régen (szokott, volt)|JÚSZT TU
soap|szappan|SZÓUP
climb|mászik|KLÁJM
freezing|jéghideg|FRÍZING
ladder|létra|LEDER
`;

export default {
    voices: { Nora: 'f' }, notes: NOTES, items: ITEMS, hints: HINTS, step: Step, scene: Scene, ending: NORA,
    start: 'The train is moving, and the door is locked. Somebody has slept in the lower bed.',
    intro: 'You have fallen asleep on the night train to Munich. When you wake up, you are in the wrong compartment, and somebody has locked the door from the outside!',
    words: ['suitcase', 'handle', 'station', 'to be late', 'steam', 'mirror', 'tap', 'umbrella', 'guard', 'to follow', 'by mistake', 'colleague', 'to trust', 'used to', 'unless'],
    vocab: VOCAB,
    tap(id, g) {
        if (id === 'bed') { g.note('letter'); g.flag('letter'); g.panel('Under the pillow', `<p lang="en">There is a letter under the pillow.</p>${g.paper('letter')}`); g.cap('Nora has left you some help. Find the right suitcase.'); return; }
        const look = { upper: 'Nobody has slept in the upper bed.', ladder: 'This ladder goes to the upper bed.', table: 'There is a cup of tea on the table. It has gone cold.' };
        if (look[id]) { g.cap(look[id]); return; }
        ({ rack: Rack, map: Table, window: Win, basin: Basin, mirror: Mirror, radio: Radio, umbrella: Umbrella, door: Door })[id](g);
    },
    item(id, g) { g.cap('The guard’s key is broken. It won’t open anything.'); },
};
