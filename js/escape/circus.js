// A2: The Circus Wagon. Kozepfok, felsofok, ruhak, sorrend (before / after), going to, logikai rejtveny.
// Lanc: plakat -> jelmez -> majom -> poharak -> muveszek kepe -> varazskonyv -> varazsdoboz (kijarat).
import { buildRoom } from './builder.js';
import { hot, N } from './kit.js';
import * as P from './props.js';
const { box, dot, line, shape, words } = P.draw;

const monkey = (x, y, k) => P.at(x, y, k, line('M30-20q40 6 34-44', '#7a4f2a', 8) + `<ellipse cx="0" cy="-34" rx="32" ry="38" fill="#7a4f2a"/><ellipse cx="0" cy="-30" rx="18" ry="24" fill="#d9a877"/>` + dot(-32, -92, 12, '#d9a877') + dot(32, -92, 12, '#d9a877') + dot(0, -92, 32, '#7a4f2a') + `<ellipse cx="0" cy="-84" rx="24" ry="20" fill="#d9a877"/>` + dot(-9, -94, 4.5, '#26190f') + dot(9, -94, 4.5, '#26190f') + line('M-12-78q12 10 24 0', '#7a3c1c', 3) + box(-20, -140, 40, 18, '#c0392b', 3) + dot(0, -142, 5, '#f0c25a'));
const cup = (x, c) => shape(`M${x - 26} 420l8-54h36l8 54Z`, c) + box(x - 29, 414, 58, 9, 'rgba(0,0,0,.25)', 3);
const ZORO = { hair: 'short', hairColor: '#26190f', clothes: '#2b1f4a', extra: { hat: '#1d1530', moustache: true, tie: '#c0392b' } };
const costume = (x, y) => shape(`M${x - 22} ${y}h44l26 34-14 16-12-14v96h-44v-96l-12 14-14-16Z`, '#f0c25a') + N(3, i => dot(x, y + 28 + i * 28, 7, '#c0392b')) + `<ellipse cx="${x}" cy="${y + 4}" rx="34" ry="9" fill="#fff"/>`;

const scene = () => `<svg class="esc-svg" viewBox="0 0 1200 700">${P.backdrop({ wall: '#a3302a', wall2: '#c14a3a', pattern: 'stripes', mark: 'rgba(255,240,210,.55)', trim: '#e8b64c', floor: '#9c6a3c', floor2: '#7d5230' })}
    ${line('M0 40' + N(12, i => 'q50 40 100 0'), '#3b2413', 3)}${N(24, i => dot(25 + i * 50, 56, 8, ['#ffe08a', '#5b9bc9', '#7dd08a'][i % 3]))}
    ${hot('door', 'door', P.door(46, { kind: 'wood', color: '#2f6b8a', dark: '#1d4a63', frame: '#e8b64c', out: 'field' }))}
    ${hot('poster', 'poster', P.board(312, 330, 140, 200, 5, { title: 'TONIGHT!', size: 20, ink: '#a3302a', c: '#fff3d6', frame: '#3a6ea5' }))}
    ${hot('trunk', 'costume trunk', P.off('trunk', costume(320, 380)) + P.chest(320, 600, 170, '#3a6ea5', '#e8b64c', 'trunk'))}
    ${hot('cups', 'three cups', P.table(540, 540, 230, 118, '#5e3420', '#3b2115') + cup(470, '#c0392b') + cup(540, '#3a6ea5') + cup(610, '#3c8d5a'))}
    ${hot('photos', 'photos', [0, 1, 2, 3].map(i => P.framed(452 + i * 88, 268, .47, [{ hair: 'bald', extra: { moustache: true }, clothes: '#c0392b' }, { hair: 'long', hairColor: '#d9b04c', clothes: '#7a4fa0' }, { hair: 'curly', hairColor: '#e07a2c', clothes: '#3c8d5a', extra: { nose: true } }, { hair: 'bun', skin: '#c98a5a', clothes: '#3a6ea5' }][i], '#f1e3c6')).join(''))}
    ${hot('monkey', 'monkey', P.barrel(790, 660, .9, '#e8b64c') + monkey(790, 566, .95))}
    ${hot('book', 'magic book', P.table(900, 530, 90, 130, '#5e3420', '#3b2115') + P.book(900, 398, 1.1, '#5a3a8a') + P.candle(870, 398, .7))}
    ${hot('magic', 'magic box', box(1000, 190, 170, 350, '#2b1f4a', 6) + box(1012, 202, 146, 326, '#3f2f6b', 4) + N(9, i => shape(`M${1040 + (i * 53) % 100} ${230 + i * 32}l4 9 10 1-8 7 3 10-9-6-9 6 3-10-8-7 10-1Z`, '#f0c25a')) + P.on('spell', box(1030, 230, 110, 290, '#0e0a1c') + P.glow(1085, 380, 90)))}
    ${hot('ball', 'big ball', dot(620, 640, 50, '#f0c25a') + shape('M620 590q-40 50 0 100q40-50 0-100Z', '#c0392b') + shape('M572 626q48 24 96 0l2 22q-50 24-100 0Z', '#3a6ea5', 'opacity=".9"'))}</svg>`;

export default buildRoom({
    scene, voices: { Zoro: 'm' }, rate: .88, ending: P.portrait(ZORO, '#e8b64c'),
    start: 'You are in a circus wagon. The music has just stopped outside.',
    intro: 'You only wanted to look at the magician’s wagon. But the door closed behind you, and the circus is going to leave in one hour! The Great Zoro always disappears from his wagon. How does he do it?',
    words: ['circus', 'wagon', 'magician', 'clown', 'costume', 'the tallest|a legmagasabb', 'the strongest|a legerősebb', 'to disappear', 'trick', 'monkey', 'before', 'after'],
    vocab: 'wagon|lakókocsi, kocsi|VEGÖN\nzoro|Zoro (név)|ZÓRÓU\nboris|Boris (név)|BORISZ\nlola|Lola (név)|LÓULÖ\ncoco|Coco (név)|KÓUKÓU\nmina|Mina (név)|MÍNÖ\nsmaller|kisebb|SZMÓLÖR\nshorter|alacsonyabb, rövidebb|SÓRTÖR\nstrongest|legerősebb|SZTRONGÖSZT\ntallest|legmagasabb|TÓLÖSZT\npuff|puff!|PAF\n',
    items: { banana: ['banana', 'food', '#f0c25a', 'A yellow banana. Somebody here wants it!'], ball: ['silver ball', 'gem', '#c9d1d8', 'A small silver ball. It goes into the magic book.'] },
    notes: {
        poster: { who: 'Zoro', lines: ['TONIGHT AT THE CIRCUS', 'The clowns open the show.', 'The lions come after the clowns.', 'The Great Zoro is the last.', 'The dancing horses come before Zoro, but after the lions.'] },
        clown: { who: 'Zoro', lines: ['Our clown is ill, so you are going to be the clown tonight!', 'Wear a green hat. It’s smaller than the red one.', 'Your trousers are bigger than you, and they are yellow.', 'Your shoes are longer than your arms!', 'Don’t forget the nose. It’s as red as a tomato.'] },
        cups: { who: 'Zoro', lines: ['There is a silver ball under one of the cups.', 'Red cup: “The ball is here.”', 'Blue cup: “The ball isn’t here.”', 'Green cup: “The ball isn’t under the red cup.”', 'Only ONE of the cups tells the truth!'] },
        photos: { who: 'Zoro', lines: ['My circus family:', 'Boris is stronger than everybody, but he isn’t very tall.', 'Lola is taller than Boris and Coco. Mina is shorter than Lola.', 'Coco is funnier than all of us!', 'Mina is only nine years old.'] },
        spell: { who: 'Zoro', cls: 'diary', lines: ['HOW I DISAPPEAR', 'Before I close the door, I walk into the box.', 'After I close the door, I count to three.', 'Then I push the back of the box. It’s a second door!', 'But first of all, I put on my black hat.'] },
    },
    things: {
        ball: [{ say: 'The seals play with this ball. It is bigger than you!' }],
        poster: [{ if: 'poster', read: 'clown' }, { play: { kind: 'place', title: 'Tonight’s show', text: 'The programme isn’t complete. Who comes when? “The clowns open the show. The lions come after the clowns. The Great Zoro is the last. The dancing horses come before Zoro, but after the lions.”', cols: 2, slots: [['8:00', 'the clowns'], ['8:30', 'the lions'], ['9:00', 'the horses'], ['9:30', 'the Great Zoro']], bad: 'No. Who comes before, and who comes after?' }, set: 'poster', read: ['poster', 'clown'], say: 'You are going to be a clown! Look at the costume trunk.', why: 'before = előtt, after = után. be going to = készül valamire, fog: You are going to be a clown.' }],
        trunk: [{ if: 'trunk', say: 'You look very funny.' }, { if: '!poster', say: 'There are clown clothes here. Whose are they?' },
            { play: { kind: 'dials', title: 'The clown’s costume', text: 'Put on the right clothes. Read Zoro’s message.', rows: [['hat', ['the big red hat', 'the small green hat', 'the old black hat'], 1], ['trousers', ['small yellow trousers', 'big blue trousers', 'big yellow trousers'], 2], ['shoes', ['very long shoes', 'very short shoes', 'no shoes'], 0], ['nose', ['a black nose', 'a green nose', 'a red nose'], 2]], btn: 'Look in the mirror', bad: 'That isn’t our clown! Read the message again.' }, set: 'trunk', give: 'banana', show: 'You are the perfect clown! There is a banana in the trousers.', say: 'You have a banana. Who likes bananas?', why: 'small – smaller, big – bigger, long – longer: a than után áll, amihez hasonlítunk. as red as a tomato = olyan piros, mint egy paradicsom.' }],
        monkey: [{ if: 'monkey', read: 'cups', say: 'The monkey is pointing at the cups.' }, { if: '!trunk', say: 'The monkey is looking for its friend, the clown.' }, { play: { kind: 'use', title: 'The monkey', text: 'The monkey thinks that you are the clown. It is holding a card, but it is hungry.', item: 'banana', bad: 'The monkey doesn’t want that.' }, set: 'monkey', read: 'cups', say: 'The monkey gives you a card about the three cups.' }],
        cups: [{ if: 'cups', say: 'The cups are empty now.' }, { if: '!monkey', say: 'Three cups: a red one, a blue one and a green one.' },
            { play: { kind: 'pick', title: 'Three cups', text: 'Only one cup tells the truth. Where is the ball?', cls: 'esc-opts three', opts: [['red', 'the red cup'], ['blue', 'the blue cup'], ['green', 'the green cup']], ans: 'blue', bad: { red: 'If it is under the red cup, then red AND blue tell the truth. That’s two!', green: 'If it is under the green cup, then blue AND green tell the truth. That’s two!' } }, set: 'cups', give: 'ball', read: 'photos', show: 'The ball is under the blue cup! Only the green cup told the truth.', say: 'You have the silver ball. Now look at the photos.' }],
        photos: [{ if: 'photos', say: 'Boris, Lola, Coco and Mina: a nice family.' }, { if: '!cups', say: 'Photos of the circus people.' },
            { play: { kind: 'match', title: 'The circus family', text: 'Who is who?', pairs: [['Boris', 'the strongest'], ['Lola', 'the tallest'], ['Coco', 'the funniest'], ['Mina', 'the youngest']], bad: 'No. Read about the family again.' }, set: 'photos', show: 'Click! The magic book has a lock, and now it is open. There is a hole for a small ball in it.', say: 'Go to the magic book.', why: 'the strongest = a legerősebb. Rövid szónál the + -est: tall – the tallest, funny – the funniest, young – the youngest.' }],
        book: [{ if: 'spell', read: 'spell' }, { if: '!photos', say: 'It’s the magician’s book. It is locked.' }, { play: { kind: 'use', title: 'The magic book', text: 'There is a small round hole in the book.', item: 'ball', bad: 'It doesn’t go into the hole.' }, set: 'spell', read: 'spell', say: 'Now you know the trick! The magic box is open.' }],
        magic: [{ if: 'magic', say: 'There is a second door at the back. You can hear people. You need the magic words at the front door!' }, { if: '!spell', say: 'The magic box is closed.' },
            { play: { kind: 'order', title: 'The Great Zoro’s trick', text: 'What are you going to do? Do it in the right order.', opts: [['push', 'push the back'], ['hat', 'put on the black hat'], ['count', 'count to three'], ['walk', 'walk into the box'], ['close', 'close the door']], ans: ['hat', 'walk', 'close', 'count', 'push'], btn: 'Abracadabra!', bad: 'You are still here! Look for the words FIRST, BEFORE and AFTER.' }, set: 'magic', show: 'You push the back of the box… and it’s a small room with a sign: “The magic words open the front door.”', say: 'Say the magic words at the door.' }],
        door: [{ if: '!magic', say: 'The door is locked. There is a sign: “Only magicians!”' }, { play: { kind: 'tiles', title: 'The magic words', text: 'Tell the door your plan: “El fogok tűnni.” Use GOING TO.', words: ['going', 'am', 'disappear', 'I', 'to', 'will', 'goes'], ok: ['i am going to disappear'], hints: [[/will/, 'That’s good English, but the door wants GOING TO.']], bad: 'Nothing happens. I am…' }, set: 'door', leave: 'Puff! The door is open, and all the people are clapping. What a show!' }],
    },
    steps: [
        ['poster', 'poster', 'A plakátról hiányzik a műsor.', 'after = után, before = előtt, the last = az utolsó.', 'clowns, lions, horses, Zoro'],
        ['trunk', 'trunk', 'Öltözz be bohócnak a kék ládánál!', 'smaller than = kisebb, mint; bigger = nagyobb; longer = hosszabb. A jegyzeteidben megvan a leírás.', 'small green hat, big yellow trousers, very long shoes, red nose'],
        ['monkey', 'monkey', 'A majom éhes.', 'Van egy banánod.', 'Koppints a majomra, majd a banánra.'],
        ['cups', 'cups', 'Három pohár, de csak EGY mond igazat.', 'Próbáld végig: ha a labda a piros alatt van, hányan mondanak igazat? És ha a kék alatt?', 'A kék pohár (the blue cup).'],
        ['photos', 'photos', 'Nézd meg a fényképeket a falon.', 'strong = erős, tall = magas, funny = vicces, young = fiatal; the -est = a leg…', 'Boris: strongest, Lola: tallest, Coco: funniest, Mina: youngest'],
        ['spell', 'book', 'A varázskönyvben van egy kerek lyuk.', 'Az ezüst golyó illik bele.', 'Koppints a könyvre, majd a golyóra.'],
        ['magic', 'magic', 'Csináld végig Zoro trükkjét a dobozban!', 'first of all = legelőször. Előbb belép, aztán csukja be az ajtót, utána számol.', 'hat, walk in, close the door, count, push'],
        ['door', 'door', 'Mondd ki a varázsszavakat az ajtónál.', 'I am going to… = fogok, készülök. disappear = eltűnik.', 'I am going to disappear'],
    ],
});
