// A2: The Midnight Supermarket. some / any / much / many, csomagolas, arak, osszeadas, boltos beszed.
// Lanc: hangosbemondo -> lista -> polcok -> csomagok -> fagyaszto -> penztar -> biztonsagi robot.
import { buildRoom } from './builder.js';
import { hot, N } from './kit.js';
import * as P from './props.js';
const { box, dot, line, shape, words } = P.draw;

const goods = (x, y, w, h, colors, kind) => N(Math.floor(w / 24), i => { const c = colors[i % colors.length], px = x + i * 24; return kind === 'round' ? dot(px + 11, y - 11, 11, c) : kind === 'bottle' ? P.bottle(px + 11, y, h / 78, c) : box(px + 1, y - h + (i % 2) * 6, 21, h - (i % 2) * 6, c, 2) + box(px + 4, y - h * .6, 15, 8, 'rgba(255,255,255,.6)'); });
const aisle = (x, w, rows, title, c) => box(x, 170, w, 362, '#e6edf2', 4) + box(x, 132, w, 38, c, 4) + words(x + w / 2, 158, 20, '#fff', title) + rows.map((r, i) => box(x + 8, 186 + i * 86, w - 16, 74, '#b9c6cf') + goods(x + 14, 260 + i * 86, w - 28, 54, ...r)).join('');
const scene = () => `<svg class="esc-svg" viewBox="0 0 1200 700">${P.backdrop({ wall: '#24443a', wall2: '#2f5a4a', trim: '#7dd08a', floor: '#cfd8d4', floor2: '#aebab4', floorKind: 'tiles', floorMark: 'rgba(40,70,60,.2)' })}
    ${P.hanging(420, 96, .8, '#e6edf2')}${P.hanging(860, 96, .8, '#e6edf2')}
    ${hot('door', 'door', P.door(46, { kind: 'glass', color: '#8fc3da', dark: '#2f7a55', frame: '#16302a', out: 'night', sign: 'EXIT' }))}
    ${hot('speaker', 'loudspeaker', box(236, 60, 74, 50, '#26313a', 6) + dot(273, 85, 17, '#7d8894') + dot(273, 85, 7, '#26313a') + line('M320 70q12 14 0 30M332 62q18 22 0 46', '#7dd08a', 4))}
    ${hot('shelves', 'shelves', aisle(270, 190, [[['#f0c25a', '#c0392b'], 'box'], [['#fff', '#5b9bc9'], 'bottle'], [['#8a5232', '#d9a45c'], 'box'], [['#c0392b', '#7dd08a', '#f0a02b'], 'round']], 'FOOD', '#2f7a55'))}
    ${hot('packs', 'packets', aisle(480, 190, [[['#5b9bc9', '#7a4fa0', '#f0c25a'], 'box'], [['#c0392b', '#3c8d5a'], 'bottle'], [['#e07a2c', '#fff'], 'box'], [['#4b2a1a', '#c98a1b'], 'box']], 'PACKETS', '#c0392b'))}
    ${hot('freezer', 'freezer', box(700, 260, 190, 272, '#dfeaf5', 6) + [0, 1].map(i => box(710 + i * 88, 274, 82, 244, '#7fb3cf', 3) + line(`M${722 + i * 88} 400l40-90`, 'rgba(255,255,255,.7)', 6) + goods(714 + i * 88, 510, 72, 50, ['#fff', '#d9e4f0'], 'box')).join('') + box(700, 226, 190, 34, '#3a6ea5', 4) + words(795, 250, 19, '#fff', 'FROZEN'))}
    ${hot('robot', 'security robot', P.robot(1150, 538, 1.05, '#7d8894'))}
    ${hot('till', 'till', P.desk(990, 640, 240, 110, '#c0392b', '#7d2a20') + box(940, 476, 90, 54, '#26313a', 5) + box(948, 484, 74, 26, '#0d2c3a') + words(985, 503, 17, '#8dffdf', '£0.00') + box(1050, 518, 44, 12, '#7d8894', 3))}
    ${hot('trolley', 'trolley', line('M300 566h30l24 80h120l20-60H340', '#5b6670', 7) + line('M350 604h136M360 628h118M390 588l8 56M430 588v56', '#8a97a0', 3) + dot(368, 672, 11, '#26313a') + dot(464, 672, 11, '#26313a') + P.on('freezer', box(376, 570, 34, 40, '#f0c25a') + P.bottle(440, 612, .7, '#fff')))}
    ${hot('list', 'shopping list', P.paper(640, 640, 1))}</svg>`;

export default buildRoom({
    scene, voices: { Voice: 'f', Max: 'm' }, rate: .88, ending: P.portrait(P.at(80, 150, .72, P.robot(0, 0, 1, '#7d8894')), '#d9efe2'),
    start: 'All the people have gone home. Only the loudspeaker is talking.',
    intro: 'You were looking for some nice cheese, and you didn’t hear the message: “We are closing!” Now it is midnight. The doors are locked, and a security robot called Max is watching you.',
    words: ['customer', 'shopping list|bevásárlólista', 'a loaf of bread|egy kenyér, egy vekni', 'a bar of chocolate|egy tábla csokoládé', 'a packet of crisps|egy zacskó csipsz', 'cheap', 'to pay', 'receipt', 'change|visszajáró', 'frozen', 'how much|mennyi (nem számolható)', 'how many|hány (számolható)'],
    vocab: 'change|visszajáró pénz; változik|CSÉJNDZS\nbar|tábla (csokié); rúd|BÁR\nmax|Max (név)|MEKSZ\n',
    items: { card: ['staff card', 'card', '#3a6ea5', 'A staff card. You can open the freezer with it.'], receipt: ['receipt', 'paper', '#fff', 'The receipt for your shopping. Robots love receipts.'] },
    notes: {
        voice: { who: 'Voice', lines: ['Dear customer, the shop is closed.', 'If you are still here, you must finish your shopping.', 'You can’t leave without a receipt!', 'The shopping list is on the floor.'] },
        list: { lines: ['SHOPPING LIST', 'some bread', 'a lot of apples', 'some milk', 'chocolate (not much!)', 'no fish, please'] },
        freeze: { who: 'Max', lines: ['ATTENTION! THE FREEZER IS TOO WARM.', 'ICE CREAM NEEDS MINUS EIGHTEEN DEGREES.', 'CLOSE THE LEFT DOOR. DON’T CLOSE THE RIGHT DOOR.', 'TURN THE LIGHT OFF.'] },
        prices: { lines: ['TODAY’S PRICES', 'bread: £2 a loaf', 'milk: £1 a bottle. Buy two, get one free!', 'apples: £3 a kilo', 'chocolate: £4 a bar. Today it is half price!'] },
        buy: { who: 'Voice', lines: ['You are buying:', 'two loaves of bread,', 'three bottles of milk,', 'a kilo of apples', 'and one bar of chocolate.'] },
    },
    things: {
        speaker: [{ if: 'voice', read: 'voice' }, { play: { kind: 'pick', title: 'The loudspeaker', text: 'Listen to the message. How can you leave the shop?', listen: 'voice', opts: [['a', 'You need a receipt.'], ['b', 'You need a new shopping list.'], ['c', 'You have to call the police.'], ['d', 'You can’t leave before the morning.']], ans: 'a', bad: 'No. Listen again: “You can’t leave without…”' }, set: 'voice', read: 'voice', say: 'You need a receipt. The shopping list is on the floor!', why: 'without a receipt = blokk nélkül. You can’t leave without… = nem mehetsz el … nélkül, tehát kell hozzá.' }],
        list: [{ if: 'list', read: 'list' }, { if: '!voice', say: 'There is some paper on the floor.' },
            { play: { kind: 'gaps', title: 'The shopping list', text: 'Somebody was talking about the list. Complete the sentences.', lines: ['We don’t have {any|some|many} milk at home.', 'We need {some|any|many} bread, too.', 'How {many|much|any} apples do you want?', 'How {much|many|some} chocolate do we need? Not {much|many|some}!', 'There are too {many|much|any} fish in the freezer.'], bad: 'Can you count it? One apple, two apples… but one milk?' }, set: 'list', read: 'list', say: 'Now find the food on the green shelves.', why: 'many = sok, amit meg lehet számolni (apples). much = sok, amit nem (milk, chocolate). any: tagadásban és kérdésben, some: állításban.' }],
        shelves: [{ if: 'shelves', say: 'You have got the food from these shelves.' }, { if: '!list', say: 'There is a lot of food here. What do you need?' },
            { play: { kind: 'sort', title: 'The green shelves', text: 'Everything is in the wrong place! Where does it go?', boxes: ['Bakery', 'Fruit and vegetables', 'Milk and cheese'], items: [['a loaf of bread', 0], ['apples', 1], ['butter', 2], ['carrots', 1], ['rolls', 0], ['yoghurt', 2], ['onions', 1], ['a birthday cake', 0], ['cream', 2]], bad: 'No, you can’t find it there in a supermarket.' }, set: 'shelves', give: 'card', show: 'All the shelves are nice now. There was a staff card behind the yoghurt!', say: 'You have a staff card. Now go to the red shelves.' }],
        packs: [{ if: 'packs', say: 'You know all the packets now.' }, { if: '!shelves', say: 'Packets, bottles and boxes. Start with the green shelves!' },
            { play: { kind: 'match', title: 'The red shelves', text: 'What goes together?', pairs: [['a bar of', 'chocolate'], ['a packet of', 'crisps'], ['a bottle of', 'milk'], ['a tin of', 'tomatoes'], ['a jar of', 'jam'], ['a dozen', 'eggs']], bad: 'You can’t buy it like that.' }, set: 'packs', read: 'freeze', show: 'You have everything from the shelves. But the robot is saying something!', say: 'There is a problem with the freezer.', why: 'A megszámolhatatlan dolgot csomagban mérjük: a bar of chocolate, a bottle of milk. a dozen eggs = egy tucat tojás (of nélkül).' }],
        freezer: [{ if: 'freezer', say: 'The ice cream is safe.' }, { if: '!packs', say: 'It’s cold in there. You need a card to open the control box.' },
            { play: { kind: 'dials', title: 'The freezer', text: 'You open the control box with the staff card.', rows: [['temperature', ['+18', '-8', '-18', '-80'], 2], ['left door', ['open', 'closed'], 1], ['right door', ['closed', 'open'], 1], ['light', ['on', 'off'], 1]], bad: '“WRONG!” says Max. “READ MY MESSAGE.”' }, set: 'freezer', drop: 'card', read: ['prices', 'buy'], show: '“THANK YOU, HUMAN,” says Max. “NOW YOU CAN PAY.”', say: 'How much is your shopping? Go to the till.' }],
        till: [{ if: 'till', say: 'Thank you for shopping with us!' }, { if: '!freezer', say: 'The till is closed.' },
            { play: { kind: 'code', title: 'The till', text: 'How much is it all together? (£7 is 07.)', ans: '11', btn: 'Pay', bad: 'No. Look at today’s prices: what is free, and what is half price?' }, set: 'till', give: 'receipt', show: 'Two loaves: £4. Three bottles of milk: £2, because one is free. Apples: £3. Chocolate: only £2, because it’s half price. That’s £11!', say: 'You have a receipt! Show it to Max.' }],
        robot: [{ if: 'robot', say: '“GOOD NIGHT, HUMAN.”' }, { if: '!has:receipt', say: '“STOP! WHERE IS YOUR RECEIPT?”' }, { play: { kind: 'use', title: 'Max', text: '“SHOW ME YOUR RECEIPT, PLEASE.”', item: 'receipt', bad: '“THAT IS NOT A RECEIPT.”' }, set: 'robot', say: '“EVERYTHING IS OK. GO TO THE DOOR.”' }],
        trolley: [{ if: 'freezer', say: 'Your trolley is full of food.' }, { say: 'An empty trolley. One of its wheels is broken, of course.' }],
        door: [{ if: '!robot', say: 'The door is closed. A red light says: “No receipt, no exit!”' }, { play: { kind: 'talk', title: 'The door', text: 'The door has some last questions.', turns: [
            ['Did you find everything?', ['Yes, I did, thank you.', 'Yes, I find.', 'Yes, I was.'], 0, 'Sorry? DID you find everything?'],
            ['Do you need a bag?', ['No, I’m not a bag.', 'No, thanks. I’ve got one.', 'No, I don’t bag.'], 1, 'A bag? Yes or no?'],
            ['Have a nice evening!', ['Yes, I have.', 'No, thank you.', 'Thanks, you too!'], 2, 'That was not very polite!'],
        ] }, set: 'door', leave: 'The door opens. Mmm, fresh air! And you have chocolate, too.' }],
    },
    steps: [
        ['voice', 'speaker', 'A hangosbemondó mond valamit.', 'without = nélkül, receipt = blokk. Mi nélkül nem mehetsz el?', 'You need a receipt.'],
        ['list', 'list', 'A földön van egy bevásárlólista.', 'Megszámolható (apples, fish): many. Nem megszámolható (milk, chocolate): much. Tagadásban any, állításban some.', 'any, some, many, much, much, many'],
        ['shelves', 'shelves', 'Rakj rendet a zöld feliratú polcon!', 'Bakery = pékség, fruit and vegetables = gyümölcs és zöldség.', 'Pékáru: bread, rolls, cake; zöldség, gyümölcs: apples, carrots, onions; tejes: butter, yoghurt, cream'],
        ['packs', 'packs', 'Mi miben van? Nézd meg a piros feliratú polcot.', 'bar = tábla, packet = zacskó, tin = konzerv, jar = befőttesüveg, dozen = tucat.', 'bar–chocolate, packet–crisps, bottle–milk, tin–tomatoes, jar–jam, dozen–eggs'],
        ['freezer', 'freezer', 'Baj van a fagyasztóval.', 'minus eighteen = mínusz tizennyolc, close = csukd be, don’t close = ne csukd be, turn off = kapcsold le.', '-18, bal ajtó closed, jobb ajtó open, light off'],
        ['till', 'till', 'Számold ki, mennyit fizetsz!', 'free = ingyen, half price = fél ár. Kenyér 4, tej 2, alma 3, csoki 2.', '11'],
        ['robot', 'robot', 'Mutasd meg a robotnak, amit kér!', 'receipt = blokk.', 'Koppints a robotra, majd a blokkra.'],
        ['door', 'door', 'Az ajtó még kérdez hármat.', 'Did you…? – Yes, I did. A búcsúra: you too = neked is.', 'Yes, I did, thank you. – No, thanks. I’ve got one. – Thanks, you too!'],
    ],
});
