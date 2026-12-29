// A2: The Lighthouse. Egyszeru mult, rendhagyo igek, utasitasok, iranyok, evszamok, ha (if) + felszolitas.
// Lanc: naplo -> szekreny (ev) -> lepcso (igek) -> lampa -> tavcso -> radio -> terkep -> ajto.
import { buildRoom } from './builder.js';
import { hot, N } from './kit.js';
import * as P from './props.js';
const { box, dot, line, shape, words } = P.draw;

const KEEPER = { hair: 'bald', hairColor: '#e4ddd0', clothes: '#24506e', extra: { beard: '#f2efe8', cap: '#1d3a52' } };
const stairs = N(7, i => box(560 + i * 30, 500 - i * 46, 130, 14, '#7d8894', 2) + line(`M${566 + i * 30} ${500 - i * 46}v-52`, '#4b5660', 4)) + line('M566 448L746 172', '#4b5660', 7);

const scene = () => `<svg class="esc-svg" viewBox="0 0 1200 700">${P.backdrop({ wall: '#dfe6ea', wall2: '#b9c6cf', pattern: 'bricks', mark: 'rgba(80,110,130,.16)', trim: '#c0392b', floor: '#7f8f9a', floor2: '#667682', floorKind: 'tiles' })}
    ${hot('door', 'door', P.door(46, { kind: 'panel', color: '#c0392b', dark: '#8f2a20', frame: '#4b5660', out: 'sea' }))}
    ${hot('window', 'window', P.on('map', P.windowAt(330, 300, 140, 160, 'sea', { frame: '#fff' })) + P.off('map', P.windowAt(330, 300, 140, 160, 'storm', { frame: '#fff' })))}
    ${hot('cupboard', 'cupboard', P.cabinet(500, 532, 90, 230, '#24506e', '#163a52', 3))}
    ${hot('log', 'logbook', P.desk(330, 545, 210, 116, '#8a5232', '#5e3420') + P.book(290, 430, 1, '#24506e') + P.lantern(376, 430, .7))}
    ${hot('stairs', 'stairs', stairs)}
    ${hot('lamp', 'big lamp', P.on('lamp', P.glow(930, 180, 260)) + box(840, 296, 180, 18, '#4b5660', 3) + box(862, 80, 136, 216, '#c9d8df', 14) + N(6, i => box(868, 92 + i * 34, 124, 5, '#8aa0ac')) + P.off('lamp', dot(930, 190, 34, '#7d8894')) + P.on('lamp', dot(930, 190, 40, '#ffe27a')) + shape('M850 80q80-60 160 0Z', '#c0392b') + box(920, 314, 20, 216, '#4b5660'))}
    ${hot('telescope', 'telescope', line('M1110 530l-34-150M1010 530l40-150M1060 530v-150', '#8a5232', 8) + `<g transform="rotate(-18 1060 370)">${box(1000, 352, 90, 34, '#c98a1b', 4)}${box(1090, 346, 60, 46, '#e8b64c', 4)}${box(984, 358, 18, 22, '#5e3420', 3)}</g>`)}
    ${hot('radio', 'radio', P.table(820, 660, 180, 90, '#8a5232', '#5e3420') + P.radio(820, 568, 1.05, '#4b5660'))}
    ${hot('map', 'sea map', P.board(1100, 230, 150, 110, 0, { c: '#a9d4ea', frame: '#8a5232' }) + shape('M1040 140q30-14 50 6t-10 40-40-46ZM1130 180q24-10 32 12t-30 20-2-32Z', '#7db95f'))}
    ${hot('boots', 'boots', shape('M560 690v-58h26v40h26v18ZM620 690v-58h26v40h26v18Z', '#f0c25a'))}</svg>`;

export default buildRoom({
    scene, voices: { Keeper: 'm', Captain: 'f' }, rate: .88, ending: P.portrait(KEEPER, '#8cc3da'),
    start: 'You can hear the wind and the sea. The big lamp isn’t working!',
    intro: 'You came to visit old Tom, the lighthouse keeper. But Tom isn’t here, and the wind shut the heavy door behind you. A storm is coming… and there is a ship on the sea. It can’t see the rocks without the light!',
    words: ['lighthouse', 'storm', 'ship', 'rock', 'to save', 'stairs', 'light', 'fuse|biztosíték', 'to clean', 'between', 'dangerous', 'safe|biztonságos'],
    vocab: 'safe|biztonságos|SZÉJF\nlight|fény; lámpa|LÁJT\nkeeper|őr (toronyé)|KÍPÖR\ntom|Tom (név)|TOM\naurora|Aurora (a hajó neve)|ÓRÓRÖ\n',
    items: { fuse: ['fuse', 'fuse', '#c98a1b', 'A new fuse for the big lamp.'], cloth: ['cloth', 'paper', '#5b9bc9', 'A clean cloth. You can clean glass with it.'] },
    notes: {
        log: { who: 'Keeper', cls: 'diary', lines: ['15 May', 'My grandfather built this lighthouse a long time ago.', 'He started in nineteen oh five and finished three years later.', 'He put the year on the door of the blue cupboard, but not the year when he started!'] },
        stairs: { who: 'Keeper', lines: ['If you want to go up to the lamp, be careful!', 'Some of the steps are broken.', 'Step only on the PAST forms.'] },
        lamp: { who: 'Keeper', lines: ['HOW TO START THE LAMP', 'If the glass is dirty, clean it first.', 'Take out the old fuse before you put in the new one.', 'When the new fuse is in, turn on the power.', 'Don’t look into the light!'] },
        ship: { who: 'Captain', lines: ['This is the ship Aurora. We saw your light!', 'But we can’t see the rocks. Where can we go?'] },
        map: { who: 'Keeper', lines: ['The safe way to the harbour:', 'Go straight on from the open sea.', 'Turn left between Bird Island and the Black Rocks.', 'The harbour is at the end, on the right.', 'Never turn right! The water isn’t deep there.'] },
    },
    things: {
        window: [{ if: 'map', say: 'The storm is over. The sea is blue again.' }, { say: 'The sky is black, and the waves are very high.' }],
        boots: [{ say: 'Tom’s yellow boots. They are still wet. He was here this morning.' }],
        log: [{ if: 'log', read: 'log' }, { play: { kind: 'spot', title: 'Tom’s logbook', text: 'Tom was tired when he wrote this. Find his four mistakes!', lines: ['Yesterday I *get>got* up at five.', 'I *go>went* up the stairs and cleaned the lamp.', 'In the afternoon I *seed>saw* three big ships.', 'I didn’t *had>have* any dinner. I was too tired.'], bad: 'That word is right.' }, set: 'log', read: 'log', say: 'There is something about the blue cupboard on the next page.', why: 'Tegnap történt, tehát múlt idő: get – got, go – went, see – saw. A didn’t már maga a múlt, utána alapalak jön: didn’t have.' }],
        cupboard: [{ if: 'cupboard', say: 'There is nothing else in the cupboard.' }, { if: '!log', say: 'A blue cupboard. The lock has four numbers.' },
            { play: { kind: 'code', title: 'The blue cupboard', text: 'When did Tom’s grandfather FINISH the lighthouse?', ans: '1908', bad: 'No. He started in 1905, and he finished three years later.' }, set: 'cupboard', give: ['fuse', 'cloth'], read: 'stairs', show: 'The cupboard is open. There is a fuse and a clean cloth in it.', say: 'Now you can go up the stairs to the lamp.', why: 'Az évszámot kettesével mondjuk: nineteen oh five = 1905, nineteen oh eight = 1908. three years later = három évvel később.' }],
        stairs: [{ if: 'stairs', say: 'You know the safe steps now.' }, { if: '!cupboard', say: 'The stairs go up to the lamp. Some steps are broken.' },
            { play: { kind: 'walk', title: 'The stairs', text: 'Step only on verbs in the PAST. Start at the bottom.', rows: [['swim', '*flew', 'give', 'know'], ['teach', '*brought', '*thought', 'fall'], ['find', 'buy', '*caught', 'sleep'], ['*wrote', '*took', '*made', 'drive'], ['*ran', 'sing', 'break', 'leave']], bad: 'Crack! That step was broken. It wasn’t a past form.' }, set: 'stairs', read: 'lamp', say: 'You are at the top. There are some instructions next to the lamp.', why: 'run – ran, write – wrote, take – took, make – made, catch – caught, think – thought, bring – brought, fly – flew.' }],
        lamp: [{ if: 'lamp', say: 'The light is turning. Don’t look into it!' }, { if: '!stairs', say: 'The big lamp is up there. You can’t reach it from here.' },
            { play: { kind: 'order', title: 'The big lamp', text: 'The glass is very dirty, and the old fuse is black.', opts: [['on', 'turn on the power'], ['clean', 'clean the glass'], ['new', 'put in the new fuse'], ['old', 'take out the old fuse']], ans: ['clean', 'old', 'new', 'on'], btn: 'Start the lamp', bad: 'It isn’t working. Read the instructions again.' }, set: 'lamp', drop: ['fuse', 'cloth'], show: 'The lamp is on! Its light goes far out to the sea.', say: 'The light is working! Can the ship see it? Look through the telescope.', why: 'If the glass is dirty, clean it. = Ha koszos az üveg, tisztítsd meg. Az if után jelen idő áll, utána jöhet az utasítás.' }],
        telescope: [{ if: 'scope', say: 'You can see the Aurora. She is waiting for you.' }, { if: '!lamp', say: 'It is too dark. You can’t see anything.' },
            { play: { kind: 'pick', title: 'The telescope', text: 'You can see three ships. The radio says: “We are on the white ship. It’s longer than the fishing boat, and it hasn’t got any sails.” Which one is it?', opts: [['a', 'a short white boat with a fishing net'], ['b', 'a long white ship with two sails'], ['c', 'a long white ship with a red chimney']], ans: 'c', bad: { a: 'That’s the fishing boat.', b: 'That one has got sails.' } }, set: 'scope', say: 'It’s the Aurora! Talk to her on the radio.' }],
        radio: [{ if: 'radio', read: 'ship' }, { if: '!scope', say: 'You can hear a voice, but who is it? You can’t see the ship.' },
            { play: { kind: 'talk', title: 'The radio', text: 'The captain of the Aurora is calling you.', turns: [
                ['Hello, lighthouse! Who’s there? Where is Tom?', ['I don’t know. He isn’t here.', 'I not know. He not here.', 'I know Tom is a lighthouse.'], 0, 'What? I can’t hear you very well.'],
                ['What happened to the light?', ['It breaks now.', 'It was broken, but I repaired it.', 'It is break, but I repair it tomorrow.'], 1, 'What HAPPENED? Tell me about the past!'],
                ['Well done! Can you help us? What do we have to do?', ['You had to wait yesterday.', 'You have wait a minute.', 'You have to wait. I’m going to look at the map.'], 2, 'Sorry? What do we HAVE TO do NOW?'],
            ] }, set: 'radio', read: ['ship', 'map'], say: 'The ship is waiting. Look at the sea map!', why: 'You have to wait = várnotok kell. A have to után mindig az ige alapalakja áll.' }],
        map: [{ if: 'map', say: 'The Aurora is in the harbour.' }, { if: '!radio', say: 'It’s a map of the sea and the islands.' },
            { play: { kind: 'map', title: 'The sea map', text: 'The arrow is the ship. Where is the harbour? Follow the safe way in your notebook.', cells: [['~ A ~', 'Bird Island', '', 'Cold Island', '~ B ~'], ['', '', '', '', ''], ['~ C ~', 'Black Rocks', '', 'White Rocks', '~ D ~'], ['~', '~', '↑', '~', '~']], ans: '~ A ~', bad: { '~ C ~': 'That’s at the end, but on the left.', '~ B ~': 'No! You turned right. The water isn’t deep there.', '~ D ~': 'No! You turned right. The water isn’t deep there.', other: 'Crash! There are rocks or islands there.' } }, set: 'map', show: '“Thank you, lighthouse! We are in the harbour,” says the captain. The storm is over.', say: 'Everybody is safe. And who is that at the door?', why: 'between = kettő között. A hajó szemével nézd: ő felfelé megy, balra fordul, így a jobb keze felé eső hely van FENT.' }],
        door: [{ if: '!map', say: 'The wind is pushing the door. You can’t open it.' }, { play: { kind: 'tiles', title: 'Tom is at the door', text: 'Tom is asking: “What happened?” Tell him: “Megmentettem a hajót.”', words: ['the', 'saved', 'I', 'ship', 'save', 'did'], ok: ['i saved the ship', 'i did save the ship'], bad: '“What?” asks Tom. “Tell me what you DID.”' }, set: 'door', leave: '“You are a real lighthouse keeper!” says Tom, and he opens the door.' }],
    },
    steps: [
        ['log', 'log', 'Az asztalon ott a toronyőr naplója.', 'Tegnapról ír, ezért múlt idő kell. A didn’t után viszont alapalak.', 'get, go, seed, had'],
        ['cupboard', 'cupboard', 'A kék szekrény számzára négy szám.', 'nineteen oh five = 1905, three years later = három évvel később.', '1908'],
        ['stairs', 'stairs', 'Menj fel a lépcsőn, de csak a múlt idejű igéken!', 'Alul kezdd: a „ran” a run múlt ideje. Utána felfelé: wrote…', 'ran, wrote, took, made, caught, thought, brought, flew'],
        ['lamp', 'lamp', 'Indítsd el a nagy lámpát!', 'Előbb tisztítás (clean), aztán ki a régi (take out), be az új (put in), végül áram (power).', 'clean, take out, put in, turn on'],
        ['scope', 'telescope', 'Nézz bele a távcsőbe!', 'longer than = hosszabb, mint; sails = vitorlák, ilyen NINCS rajta.', 'a long white ship with a red chimney'],
        ['radio', 'radio', 'Beszélj a kapitánnyal a rádión!', 'He isn’t here. A lámpa el volt romolva (was broken), de megjavítottam (repaired). have to = kell.', 'I don’t know. He isn’t here. – It was broken, but I repaired it. – You have to wait.'],
        ['map', 'map', 'Vezesd be a hajót a térkép alapján!', 'Menj felfelé, fordulj balra Bird Island és Black Rocks között, a kikötő (harbour) a végén jobbra van.', 'A bal felső „A” hely.'],
        ['door', 'door', 'Megjött Tom, válaszolj neki!', 'save – saved = megment, megmentett.', 'I saved the ship'],
    ],
});
