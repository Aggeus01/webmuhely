// A1: The Toy Shop. Szinek, szamok, have got / has got, birtokos s, arak, can.
// Lanc: cetli -> polc (rend) -> robot (elem) -> vonat szamai -> babahaz -> penztar -> ajto.
import { buildRoom } from './builder.js';
import { hot } from './kit.js';
import * as P from './props.js';
const { box, dot, line, shape, words } = P.draw;

const teddy = (x, y, k, c = '#b9824e', bow = '#c0392b') => P.at(x, y, k, dot(-22, -100, 12, c) + dot(22, -100, 12, c) + `<ellipse cx="0" cy="-34" rx="34" ry="36" fill="${c}"/>` + dot(0, -82, 28, c) + `<ellipse cx="0" cy="-32" rx="20" ry="22" fill="#e9cfa0"/><ellipse cx="0" cy="-74" rx="13" ry="10" fill="#e9cfa0"/>` + dot(-10, -88, 3.5, '#26190f') + dot(10, -88, 3.5, '#26190f') + dot(0, -78, 4, '#26190f') + shape('M0-56l-18-9v18ZM0-56l18-9v18Z', bow) + `<ellipse cx="-24" cy="-6" rx="14" ry="10" fill="${c}"/><ellipse cx="24" cy="-6" rx="14" ry="10" fill="${c}"/>`);
const wagon = (x, y, c, n) => box(x - 32, y - 44, 64, 34, c, 4) + words(x, y - 19, 24, '#fff', n) + dot(x - 18, y - 8, 9, '#26313a') + dot(x + 18, y - 8, 9, '#26313a');
const house = P.at(0, 0, 1, box(-90, -150, 180, 150, '#f2c9d4') + shape('M-104-146L0-216 104-146Z', '#a9403a') + [[-78, -138, '#bfe0f0'], [6, -138, '#ffe3a0'], [-78, -68, '#d8e8b8'], [6, -68, '#e6d2f0']].map(([x, y, c]) => box(x, y, 72, 60, c)).join('') + box(-66, -106, 40, 22, '#7a4629') + box(-66, -116, 14, 12, '#fff') + dot(40, -112, 13, '#c98a5a') + box(36, -100, 8, 18, '#7a4629') + box(-60, -36, 30, 24, '#7d8894') + box(22, -40, 44, 28, '#fff', 8));

const scene = () => `<svg class="esc-svg" viewBox="0 0 1200 700">${P.backdrop({ wall: '#7a3f78', wall2: '#a85f8c', pattern: 'dots', mark: 'rgba(255,255,255,.13)', trim: '#f0c25a', floor: '#e0b27a', floor2: '#c98f58', floorKind: 'tiles', floorMark: 'rgba(120,60,20,.3)' })}
    ${hot('door', 'door', P.door(44, { kind: 'glass', color: '#8fc3da', dark: '#c0392b', frame: '#5a2145', out: 'night', sign: 'TOYS' }))}
    ${hot('window', 'window', P.windowAt(330, 280, 150, 150, 'city', { curtain: '#d4483c' }))}
    ${hot('shelf', 'shelf', P.shelf(600, 530, 300, 400, 4, '#8a5232', '#4b2440') + P.off('shelf', teddy(500, 214, .62) + dot(600, 186, 28, '#3a6ea5') + box(664, 158, 44, 56, '#3c8d5a', 6)) + P.on('shelf', dot(500, 186, 28, '#3a6ea5') + teddy(600, 214, .62) + box(664, 158, 44, 56, '#3c8d5a', 6))
        + teddy(494, 316, .6, '#e6e0d2', '#3a6ea5') + teddy(548, 316, .6, '#7a5a40', '#f0c25a') + N3(620, 316) + dot(510, 388, 24, '#f0c25a') + dot(566, 392, 20, '#c0392b') + dot(616, 386, 26, '#3c8d5a') + dot(676, 390, 22, '#5b9bc9') + [0, 1, 2, 3].map(i => box(476 + i * 62, 462 + (i % 2) * 10, 50, 50 - (i % 2) * 10, ['#c0392b', '#3a6ea5', '#f0c25a', '#3c8d5a'][i], 4)).join(''))}
    ${hot('robot', 'robot', P.robot(822, 540, 1.05, '#5b9bc9', 'robot'))}
    ${hot('train', 'toy train', line('M330 652h330', '#7a4629', 6) + shape('M352 604h30v-22h34v22h12v34h-76Z', '#c0392b') + box(388, 588, 20, 14, '#bfe0f0') + box(356, 586, 10, 20, '#26313a') + dot(368, 642, 11, '#26313a') + dot(410, 642, 11, '#26313a') + wagon(470, 650, '#f0a02b', '5') + wagon(544, 650, '#3c8d5a', '9') + wagon(618, 650, '#3a6ea5', '2'))}
    ${hot('house', 'dolls’ house', P.table(1010, 540, 220, 110) + P.at(1010, 432, 1, house))}
    ${hot('till', 'till', P.desk(960, 690, 300, 100, '#d4483c', '#8f2f2c') + box(900, 530, 110, 62, '#4b5660', 6) + box(912, 512, 60, 24, '#0d2c3a', 3) + words(942, 531, 17, '#8dffdf', '£ ?') + P.on('till', box(888, 578, 134, 14, '#c9d1d8', 2)))}
    ${hot('note', 'note', P.paper(440, 520, .9))}
    ${hot('bear', 'big teddy bear', teddy(236, 660, 1.5, '#c98f58', '#3c8d5a'))}</svg>`;
function N3(x, y) { return [0, 1, 2].map(i => box(x + i * 36, y - 40 - i * 8, 28, 40 + i * 8, ['#e8b64c', '#5b9bc9', '#c0392b'][i], 3)).join(''); }

export default buildRoom({
    scene, voices: { Bear: 'm', Robot: 'm' }, rate: .85, ending: P.portrait(P.at(80, 150, 1.1, teddy(0, 0, 1))),
    start: 'The shop is dark. The toys are looking at you!',
    intro: 'It is night. The toy shop is closed, and you are in it! But the toys are not sleeping. They can help you.',
    words: ['toy', 'teddy bear|játékmackó', 'robot', 'ball', 'doll', 'between', 'next to|mellett', 'battery', 'kitchen', 'bedroom', 'cheap', 'expensive'],
    vocab: 'barney|Barney (név)|BÁRNI\nteddy|teddy (bear): játékmackó|TEDI\nwagon|vagon|VEGÖN\nwagons|vagonok|VEGÖNZ\ntom|Tom (név)|TOM\n',
    items: {
        battery: ['battery', 'battery', '#2f7d5b', 'A battery. Who needs it?'],
        coin: ['coins', 'coin', '#e8b64c', 'You have got four pounds.'],
        key: ['door key', 'key', '#7d8894', 'This is the key to the door!'],
    },
    notes: {
        note: { who: 'Bear', lines: ['Hello! I am Barney, the big bear.', 'You can go home, but first you can help us.', 'The top shelf is not right!', 'The ball is on the left. The teddy bear is between the ball and the green box.'] },
        robot: { who: 'Robot', cls: 'glow', lines: ['THANK YOU! I AM RUSTY.', 'The dolls’ house has got a number lock.', 'The number is on the train.', 'First the blue wagon, then the orange wagon, then the green wagon.'] },
        family: { who: 'Bear', lines: ['This is the Button family.', 'Mum has got a book. She is in the bedroom.', 'Dad is hungry. He is in the kitchen.', 'Grandma is in the bathroom.', 'Tom’s sister is in the living room. Her name is Lily.'] },
        prices: { lines: ['PRICES', 'A ball: £2', 'A doll: £6', 'A robot: £9', 'A small teddy bear: £4', 'A key: £4'] },
    },
    things: {
        note: [{ read: 'note', set: 'note', say: 'The big bear is talking to you! Look at the top shelf.' }],
        bear: [{ if: '!note', say: '“Psst! There is a note next to the shelf.”' }, { if: 'house !till', say: '“You have got four pounds. What can you buy at the till?”' }, { say: '“I am Barney. I am big, but I am very nice.”' }],
        window: [{ say: 'It is night. There are no people in the street.' }],
        shelf: [{ if: 'shelf', say: 'The top shelf is right now.' }, { if: '!note', say: 'There are a lot of toys on the shelf.' },
            { play: { kind: 'place', title: 'The top shelf', text: 'Put the three toys in the right place.', slots: [['left', 'the ball'], ['middle', 'the teddy bear'], ['right', 'the green box']], bad: 'No. Read Barney’s note again.' }, set: 'shelf', give: 'battery', show: 'There is a battery in the green box! You take it.', say: 'You have got a battery. Which toy is not working?', why: 'between = kettő között. A maci a labda és a doboz között ül, tehát ő van középen.' }],
        robot: [{ if: 'robot', say: '“I AM HAPPY. I HAVE GOT A BATTERY.”' }, { play: { kind: 'use', title: 'The robot', text: 'The robot can’t walk and it can’t talk. It has not got a battery.', item: 'battery', bad: 'The robot does not need that.' }, set: 'robot', read: 'robot', say: 'The robot is talking! Look at the train.' }],
        train: [{ say: 'The train has got three wagons. They have got numbers: 5 is orange, 9 is green and 2 is blue.' }],
        house: [{ if: 'house', read: 'family', say: 'The Button family is at home.' }, { if: '!robot', say: 'It is a dolls’ house. It has got a lock with three numbers.' },
            { if: '!open', play: { kind: 'code', title: 'The dolls’ house', text: 'The lock has got three numbers.', ans: '259', bad: 'No. Blue, orange, green!' }, set: 'open', read: 'family', say: 'The house is open. Where are the people?' },
            { play: { kind: 'match', title: 'The Button family', text: 'Where is everybody? Put the family in the right rooms.', pairs: [['Mum', 'the room with the bed'], ['Dad', 'the room with the food'], ['Grandma', 'the room with the bath'], ['Lily', 'the room with the sofa and the TV']], bad: 'No, not in that room. Read the note again.' }, set: 'house', give: 'coin', show: 'The Button family is happy. There are four coins under the bed for you: four pounds!', say: 'You have got four pounds. Go to the till.', why: 'Tom’s sister = Tom húga. Az ’s azt mutatja, kié (vagy kinek a rokona). Her name = az ő neve (nőé).' }],
        till: [{ if: 'till', say: 'The till is empty now.' }, { if: '!house', read: 'prices', say: 'You have not got any money.' },
            { play: { kind: 'talk', title: 'Rusty is at the till', text: 'Rusty the robot is the shop assistant now.', turns: [
                ['GOOD EVENING! CAN I HELP YOU?', ['Yes, please. Can I have the key?', 'Yes, I am a key.', 'I can key, please.'], 0, 'I DO NOT UNDERSTAND. Say what you want: Can I have…?'],
                ['HOW MUCH IS THE KEY?', ['It is nine pounds.', 'It is four pounds.', 'It is two pounds.'], 1, 'NO! LOOK AT THE PRICES.'],
                ['HERE YOU ARE. HOW MANY COINS HAVE YOU GOT?', ['I am four coins.', 'I have got four coins.', 'I has got four coins.'], 1, 'THAT IS NOT GOOD ENGLISH. I have got…'],
            ] }, set: 'till', drop: 'coin', give: 'key', read: 'prices', say: 'You have got the key! Go to the door.', why: 'I have got = van nekem, nálam van. I am = vagyok. Ezért nem „I am four coins”: te nem négy érme vagy.' }],
        door: [{ if: '!has:key', say: 'The door is locked. You have not got the key.' }, { play: { kind: 'tiles', title: 'The door', text: 'The toys want to hear one nice sentence before you go: “Köszönöm a segítségeteket.”', words: ['your', 'help', 'Thank', 'you', 'for', 'to'], ok: ['thank you for your help'], bad: '“Hmm… Thank you FOR…”' }, set: 'door', leave: 'The door is open. “Goodbye!” say the toys.' }],
    },
    steps: [
        ['note', 'note', 'Van egy papír a polc bal oldalánál.', 'Koppints a papírra, és olvasd el. Barney, a nagy maci írta.', 'Koppints a papírra a polc mellett.'],
        ['shelf', 'shelf', 'A polc legfelső sora nincs rendben.', 'left = bal oldal, between = kettő között. A labda bal oldalon van, a maci a labda és a zöld doboz között.', 'Balra a labda, középre a maci, jobbra a zöld doboz.'],
        ['robot', 'robot', 'Van egy játék, amelyik nem működik.', 'A robotnak nincs eleme (battery).', 'Koppints a robotra, majd az elemre.'],
        ['open', 'house', 'A babaházon számzár van. A szám a vonaton van.', 'A sorrend: first (először) a kék kocsi, then (aztán) a narancssárga, végül a zöld.', 'A kód: 2 5 9.'],
        ['house', 'house', 'Koppints újra a babaházra. Ki hol van?', 'bedroom = hálószoba, kitchen = konyha, bathroom = fürdőszoba, living room = nappali.', 'Mum: ágy, Dad: étel, Grandma: kád, Lily: kanapé és tévé.'],
        ['till', 'till', 'Van négy fontod. Mit lehet venni a pénztárnál?', 'Kérni így szoktunk: Can I have…? A kulcs ára (key) ott van az árlistán.', 'Can I have the key? – It is four pounds. – I have got four coins.'],
        ['door', 'door', 'Megvan a kulcs, irány az ajtó!', 'Thank you for… = köszönöm (valamit). your help = a segítségeteket.', 'Thank you for your help'],
    ],
});
