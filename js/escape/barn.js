// A1: The Old Barn. Allatok, etelek, likes / doesn't like, eats, szamok, napirend.
// Lanc: cetli -> etetes -> tojasok szama -> csont a kutyanak -> a gazda reggele -> tabla -> kulcs.
import { buildRoom } from './builder.js';
import { hot, N } from './kit.js';
import * as P from './props.js';
const { box, dot, line, shape } = P.draw;

const hay = (x, y, w = 130) => box(x - w / 2, y - 70, w, 70, '#e0b04c', 6) + line(N(7, i => `M${x - w / 2 + 10 + i * 17} ${y - 58}l8 46`), '#b98528', 3) + line(`M${x - w / 2 + 28} ${y - 70}v70M${x + w / 2 - 28} ${y - 70}v70`, '#8a5232', 4);
const nest = (x, y, eggs) => `<ellipse cx="${x}" cy="${y}" rx="52" ry="18" fill="#a5762c"/>` + N(eggs, i => `<ellipse cx="${x - (eggs - 1) * 10 + i * 20}" cy="${y - 9}" rx="10" ry="13" fill="#fff4e0" stroke="#d9c49a"/>`);
const bowl = (x, y, c) => shape(`M${x - 34} ${y - 22}h68l-12 22h-44Z`, '#5b6670') + `<ellipse cx="${x}" cy="${y - 22}" rx="34" ry="8" fill="${c}"/>`;

const scene = () => `<svg class="esc-svg" viewBox="0 0 1200 700">${P.backdrop({ wall: '#7a3f2a', wall2: '#9c5638', pattern: 'planks', mark: 'rgba(40,15,5,.35)', trim: '#4b2415', floor: '#c49a52', floor2: '#a87e3c', floorKind: 'plain' })}
    ${line(N(26, i => `M${(i * 97) % 1190} ${560 + (i * 41) % 130}l18-6`), '#e6c47a', 3)}
    ${hot('door', 'door', P.door(50, { w: 190, kind: 'barn', color: '#a93b2c', dark: '#7a2418', frame: '#4b2415', out: 'field' }))}
    ${hot('window', 'window', P.windowAt(350, 210, 110, 100, 'day', { frame: '#e8d8b4', sill: false }))}
    ${hot('note', 'note', P.paper(300, 340, 1) + dot(306, 300, 4, '#c0392b'))}
    ${hot('cow', 'cow', `<g transform="translate(470 540)">${hay(110, 0, 110)}</g>` + P.cow(470, 545, 1.12))}
    ${box(660, 330, 330, 14, '#5e3420')}${box(660, 344, 14, 190, '#5e3420')}${box(976, 344, 14, 190, '#5e3420')}
    ${hot('hens', 'hens', box(674, 200, 300, 130, 'transparent') + P.off('feed', nest(720, 326, 0) + nest(824, 326, 0) + nest(930, 326, 0) + P.hen(720, 322, .92) + P.hen(824, 322, .92, '#a8683a') + P.hen(930, 322, .92, '#3b3029')) + P.on('feed', nest(720, 326, 3) + nest(824, 326, 2) + nest(930, 326, 4) + P.hen(700, 560, .8) + P.hen(770, 575, .8, '#a8683a') + P.hen(842, 562, .8, '#3b3029')))}
    ${hot('box', 'old box', P.chest(735, 470, 110, '#6b4a5e', '#c9d1d8', 'box'))}
    ${hot('cupboard', 'cupboard', P.wardrobe(910, 532, 110, 170, '#8a5232', '#4b2a1a', 'day', line('M890 400v90M925 400v90', '#7d8894', 8)))}
    ${hot('bowls', 'food', bowl(330, 640, '#e0b04c') + bowl(420, 660, '#f0d060') + bowl(510, 645, '#b0523c'))}
    ${hot('dog', 'dog', P.on('dog', P.paper(1080, 690, .8)) + P.off('dog', P.dog(1080, 670, 1.05)) + P.on('dog', P.dog(1000, 690, 1.05)))}
    ${hot('board', 'blackboard', P.board(1100, 330, 150, 130, 4, { c: '#26433a', ink: '#e8f3ea', title: 'FARM' }))}
    ${P.lantern(1020, 420, .9)}</svg>`;

export default buildRoom({
    scene, voices: { Joe: 'm' }, rate: .85, ending: P.portrait(`<g transform="translate(92 150) scale(.82)">${P.cow(0, 0, .95)}</g>`, '#bfe0f0'),
    start: 'You are in an old barn with a lot of animals. The door is shut.',
    intro: 'It is a windy morning on the farm. You go into the barn and… bang! The door shuts behind you. Farmer Joe is at the market. The animals are hungry!',
    words: ['farmer', 'cow', 'hen', 'dog', 'egg', 'corn', 'grass', 'meat', 'hungry', 'to feed', 'market', 'breakfast'],
    vocab: 'joe|Joe (név)|DZSÓU\nrex|Rex (név)|REKSZ\n',
    items: { bone: ['bone', 'bone', '#f1e6cf', 'A big bone. Who likes bones?'], key: ['barn key', 'key', '#c98a1b', 'The big key to the barn door!'] },
    notes: {
        note: { who: 'Joe', lines: ['Dear helper,', 'I am at the market. Please feed the animals!', 'The cow eats dry grass. She doesn’t like corn.', 'The hens love corn.', 'Rex, the dog, doesn’t eat grass or corn. He eats meat.', 'Farmer Joe'] },
        eggs: { who: 'Joe', lines: ['My old box has got three numbers.', 'How many eggs has the white hen got?', 'How many eggs has the brown hen got?', 'How many eggs has the black hen got?'] },
        day: { who: 'Joe', cls: 'diary', lines: ['MY MORNING', 'I get up at five o’clock.', 'I have breakfast after I milk the cow.', 'I feed the animals before I milk the cow.', 'After breakfast I drive to the market.'] },
    },
    things: {
        note: [{ read: 'note', set: 'note', say: 'The animals are hungry. The food is on the floor.' }],
        window: [{ say: 'You can see the farm and a small hill. The window is too small for you.' }],
        cow: [{ if: 'feed', say: 'The cow is eating. She is happy.' }, { say: '“Moo!” The cow is hungry.' }],
        bowls: [{ if: 'feed', say: 'All the animals have got food now.' }, { if: '!note', say: 'There is food in the bowls. But who eats what?' },
            { play: { kind: 'dials', title: 'Feed the animals', text: 'Give the right food to the animals.', rows: [['The cow', ['corn', 'meat', 'grass', 'milk'], 2], ['The hens', ['grass', 'corn', 'eggs', 'meat'], 1], ['The dog', ['corn', 'milk', 'grass', 'meat'], 3]], btn: 'Give them the food', bad: 'Somebody isn’t happy with the food. Read Joe’s note again.' }, set: 'feed', read: 'eggs', show: 'The hens jump down and eat. There is a card in the straw!', say: 'Now you can see the eggs. How many are there?', why: 'The cow eats, he doesn’t like: ő (she, he, it) után az ige -s végződést kap, tagadásban pedig doesn’t áll előtte, és az -s eltűnik.' }],
        hens: [{ if: '!feed', say: 'The hens are sitting on their eggs. You can’t count them.' }, { say: 'The white hen’s eggs are on the left. The brown hen’s are in the middle. The black hen’s are on the right.' }],
        box: [{ if: 'box', say: 'The box is empty now.' }, { if: '!feed', say: 'An old box with a lock. It has got three numbers.' }, { play: { kind: 'code', title: 'The old box', text: 'White hen, brown hen, black hen.', ans: '324', bad: 'No. Count the eggs again.' }, set: 'box', give: 'bone', say: 'There is a bone in the box! Rex is looking at you.' }],
        dog: [{ if: 'dog', say: 'Rex loves his bone.' }, { play: { kind: 'use', title: 'Rex the dog', text: 'Rex is sitting on a piece of paper. He doesn’t want to move.', item: 'bone', bad: 'Rex doesn’t want that.' }, set: 'dog', read: 'day', say: 'Rex is your friend now! The paper is about Joe’s morning.' }],
        cupboard: [{ if: 'day', say: 'There are only tools in the cupboard.' }, { if: '!dog', say: 'The cupboard has got a strange lock. It says: “What does Joe do every morning?”' },
            { play: { kind: 'order', title: 'Joe’s morning', text: 'What does Joe do first? And then?', opts: [['up', 'gets up'], ['feed', 'feeds the animals'], ['milk', 'milks the cow'], ['eat', 'has breakfast'], ['drive', 'drives to the market']], ans: ['up', 'feed', 'milk', 'eat', 'drive'], btn: 'Open the cupboard', bad: 'No. Look for the words BEFORE and AFTER.' }, set: 'day', say: 'The cupboard is open. There is some white chalk in it, and an arrow: look at the blackboard!', show: 'Click! The cupboard opens.', why: 'before = előtt, after = után. I feed the animals before I milk the cow: előbb etet, aztán fej.' }],
        board: [{ if: 'board', say: 'All the sentences are right now.' }, { if: '!day', say: 'There are some sentences on the blackboard. Some words are missing.' },
            { play: { kind: 'gaps', title: 'The blackboard', text: 'Joe’s little daughter writes about the farm. Help her!', lines: ['Hens {have|has|is} got two legs.', 'A cow {has|have|are} got four legs.', 'My dad {works|work|working} every day.', 'The dog {doesn’t|don’t|isn’t} like grass.', 'We {don’t|doesn’t|aren’t} live in a big city.'], bad: 'Not yet. One animal, or two?' }, set: 'board', give: 'key', show: 'Behind the blackboard there is… a key!', say: 'You have got the barn key!', why: 'Egy valaki (he, she, it): has, works, doesn’t. Több valaki vagy én, te, mi: have, work, don’t.' }],
        door: [{ if: 'has:key', play: { kind: 'use', title: 'The barn door', text: 'The door is big and heavy.', item: 'key', bad: 'That doesn’t open the door.' }, set: 'door', leave: 'The door is open. “Moo!” says the cow. That means: thank you!' }, { say: 'The door is locked. Joe has got one key, but where is the other one?' }],
    },
    steps: [
        ['note', 'note', 'Van egy cetli a falon, az ajtó mellett.', 'Olvasd el, mit kér Joe, a gazda.', 'Koppints a papírra a falon.'],
        ['feed', 'bowls', 'Három tál étel van a padlón.', 'grass = fű, corn = kukorica, meat = hús. A doesn’t like azt jelenti: nem szereti.', 'A tehén füvet (grass), a tyúkok kukoricát (corn), a kutya húst (meat) kap.'],
        ['box', 'box', 'A lila ládán három szám van. Számold meg a tojásokat!', 'white = fehér (bal oldal), brown = barna (közép), black = fekete (jobb oldal).', 'A kód: 3 2 4.'],
        ['dog', 'dog', 'A kutya rajta ül valamin.', 'Rex a csontot (bone) szereti. A táskádban van.', 'Koppints a kutyára, majd a csontra.'],
        ['day', 'cupboard', 'A szekrény Joe reggelét kérdezi.', 'before = előtt, after = után. Etetés a fejés ELŐTT, reggeli a fejés UTÁN.', 'gets up, feeds the animals, milks the cow, has breakfast, drives to the market'],
        ['board', 'board', 'A fekete táblán hiányoznak szavak.', 'Egy állat vagy ember: has, works, doesn’t. Több: have, don’t.', 'have, has, works, doesn’t, don’t'],
        ['door', 'door', 'Megvan a kulcs!', 'Nyisd ki az ajtót a kulccsal.', 'Koppints az ajtóra, majd a kulcsra.'],
    ],
});
