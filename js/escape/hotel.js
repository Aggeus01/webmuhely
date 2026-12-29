// A2: Room 13. Szallodai kifejezesek, udvarias keres, rendhagyo mult, kozepfok, arak, tukoriras.
// Lanc: telefon -> naplo -> borondok -> minibar -> tukor -> szekreny -> ajto (kilincs).
import { buildRoom } from './builder.js';
import { hot } from './kit.js';
import * as P from './props.js';
const { box, dot, line, shape, words } = P.draw;

const LADY = { hair: 'bun', hairColor: '#2b2b33', clothes: '#7a2f3f', extra: { tie: '#c98a1b' }, mood: 0 };
const scene = () => `<svg class="esc-svg" viewBox="0 0 1200 700">${P.backdrop({ wall: '#5b2338', wall2: '#7d3a50', pattern: 'stripes', mark: 'rgba(255,220,180,.07)', trim: '#c98a1b', floor: '#3b4a5a', floor2: '#2f3b48', floorKind: 'plain' })}
    ${P.rug(600, 630, 330, '#7a2f3f', '#e8b64c')}
    ${hot('door', 'door', P.door(46, { kind: 'panel', color: '#e9dcc4', dark: '#b9a27a', frame: '#c98a1b', out: 'hall', extra: `<g>${words(82, 66, 40, '#8a5c10', '13')}</g>${dot(146, 190, 17, '#3b2413')}` }))}
    ${hot('wardrobe', 'wardrobe', P.wardrobe(300, 532, 150, 330, '#6d4429', '#3f2415', 'wardrobe', line('M240 236h120', '#c98a1b', 5) + shape('M282 240l18-10 18 10 10 90h-56Z', '#3a6ea5')))}
    ${hot('mirror', 'mirror', P.mirror(470, 240, 56, 84) + `<g transform="translate(940 0) scale(-1 1)">${words(470, 246, 19, 'rgba(60,90,100,.75)', 'WARDROBE')}</g>`)}
    ${hot('minibar', 'minibar', box(410, 410, 120, 122, '#e6edf2', 6) + box(420, 420, 100, 102, '#26313a', 4) + P.bottle(442, 516, .9, '#5b9bc9') + P.bottle(470, 516, .9, '#e07a2c') + P.bottle(498, 516, .9, '#5a2a1a'))}
    ${hot('bed', 'bed', P.bed(730, 545, 320, '#c98a1b', '#4b2a1a') + P.off('diary', P.book(650, 440, .8, '#3c8d5a')))}
    ${hot('picture', 'picture', P.picture(740, 330, 180, 120, P.landscape('sea', 180, 120)))}
    ${hot('phone', 'phone', P.table(950, 545, 100, 110, '#6d4429', '#3f2415') + P.phone(950, 434, .9, '#26313a'))}
    ${hot('window', 'window', P.windowAt(1070, 340, 150, 210, 'city', { curtain: '#c98a1b' }))}
    ${hot('cases', 'suitcases', P.suitcase(1070, 640, 1.2, '#c0392b') + P.suitcase(930, 670, .85, '#3a6ea5') + P.suitcase(1160, 680, .7, '#3c8d5a') + P.suitcase(1010, 690, 1, '#26313a'))}</svg>`;

export default buildRoom({
    scene, voices: { Reception: 'f', Guest: 'm' }, rate: .88, ending: P.portrait(LADY, '#e9dcc4'),
    start: 'You are in a hotel room. The door has no handle on this side.',
    intro: 'You arrived at the Hotel Mirador late last night. You were so tired that you didn’t look at the number on your door. This morning you wake up in room 13. But this hotel doesn’t have a room 13!',
    words: ['guest', 'reception', 'key card|kulcskártya', 'suitcase', 'heavy', 'heavier than|nehezebb, mint', 'to arrive', 'wardrobe', 'mirror', 'handle', 'left', 'upside down|fejjel lefelé'],
    vocab: 'mirador|Mirador (a szálloda neve)|MIRÖDOR\ncola|kóla|KÓULÖ\n',
    items: { coins: ['five pounds', 'coin', '#e8b64c', 'Five pounds, in coins.'], handle: ['door handle', 'tool', '#c98a1b', 'A door handle. You know where it goes!'] },
    notes: {
        card: { who: 'Reception', lines: ['Hotel Mirador: information for our guests', 'Breakfast is from 7 to 10.', 'We do not have a room 13. If you are in it, please don’t worry.', 'The last guest of room 13 forgot a green diary. It is on the bed.'] },
        cases: { who: 'Guest', lines: ['I had four suitcases, and I wanted to put the heaviest one at the bottom.', 'The black one was the heaviest.', 'The red one was heavier than the blue one.', 'The green one was lighter than the blue one.'] },
        bar: { lines: ['MINIBAR', 'water £1.50', 'orange juice £2.00', 'cola £3.50', 'crisps £1.00', 'cheese sandwich £3.00', 'chocolate with nuts £2.00', 'Pay with coins. The minibar does not give change!'] },
        receipt: { who: 'Guest', cls: 'diary', lines: ['Smart! That’s what I bought, too.', 'Now look at the mirror. The word is for people who can read from right to left.'] },
        end: { who: 'Guest', lines: ['I found the handle, but I didn’t need it.', 'I left through the window. I was young and fast.', 'You can take the handle. Please look at the number on the door when you go!'] },
    },
    things: {
        window: [{ say: 'You are on the ninth floor. You can’t leave this way.' }],
        picture: [{ say: 'It is a picture of the sea. It is a bit boring.' }],
        phone: [{ if: 'phone', read: 'card' }, { play: { kind: 'talk', title: 'Reception', text: 'You call reception.', turns: [
            ['Good morning, reception. How can I help you?', ['Good morning. I want out!', 'Good morning. Could you open my door, please?', 'Good morning. Do you open my door yesterday?'], 1, 'I’m sorry? We are a very polite hotel.'],
            ['Of course. What’s your room number?', ['It’s room 13.', 'I’m 13.', 'There are 13 rooms.'], 0, 'I’m sorry, I asked for your ROOM number.'],
            ['Room 13? But we haven’t got a room 13! When did you arrive?', ['I arrive last night.', 'I arrived last night.', 'I’m arriving last night.'], 1, 'Sorry, I don’t understand. WHEN DID you arrive?'],
            ['How strange! Would you like some information about the room?', ['Yes, I like.', 'Yes, please.', 'Yes, I would like it is.'], 1, 'Is that a yes?'],
        ] }, set: 'phone', read: 'card', say: 'Reception can’t help you. But there is some information. Look at the bed!', why: 'Udvarias kérés: Could you…, please? Tegnap esti dologról múlt időben beszélünk: I arrived last night.' }],
        bed: [{ if: 'diary', read: 'cases' }, { if: '!phone', say: 'There is a green book on the bed.' },
            { play: { kind: 'gaps', title: 'The green diary', text: 'Some words are missing from the diary.', lines: ['Yesterday I {came|come|comed} to this hotel.', 'I {was|were|am} very tired.', 'I {ate|eat|eated} a sandwich and {drank|drink|drinked} some juice.', 'Then I {heard|hear|heared} a strange noise.', 'I {didn’t sleep|didn’t slept|don’t slept} all night!'], bad: 'It was yesterday! Some verbs are irregular.' }, set: 'diary', read: 'cases', say: 'The diary says something about the suitcases.', why: 'Rendhagyó múlt: come – came, eat – ate, drink – drank, hear – heard. A didn’t után viszont mindig az alapalak jön: didn’t sleep.' }],
        cases: [{ if: 'cases', say: 'The suitcases are in the right order. They are empty.' }, { if: '!diary', say: 'Four old suitcases. They aren’t yours.' },
            { play: { kind: 'order', title: 'Four suitcases', text: 'Put the suitcases on top of each other. Start with the heaviest.', opts: [['green', 'the green one'], ['black', 'the black one'], ['blue', 'the blue one'], ['red', 'the red one']], ans: ['black', 'red', 'blue', 'green'], bad: 'Crash! They fall down. Which one is heavier?' }, set: 'cases', give: 'coins', read: 'bar', show: 'You put the green suitcase on the top. Some coins fall out of it: five pounds!', say: 'You have five pounds. Are you hungry?', why: 'heavy – heavier – the heaviest: rövid szónál -er és -est. A than jelentése: mint. heavier than = nehezebb, mint.' }],
        minibar: [{ if: 'bar', read: 'receipt' }, { if: '!cases', read: 'bar', say: 'You are hungry, but you don’t have any coins.' },
            { play: { kind: 'choose', title: 'The minibar', text: 'You want one drink and something to eat. You can’t eat nuts. Spend exactly five pounds!', opts: ['water £1.50', 'orange juice £2.00', 'cola £3.50', 'crisps £1.00', 'cheese sandwich £3.00', 'chocolate with nuts £2.00'], ans: [1, 4], btn: 'Pay', bad: 'The minibar says: “One drink, one snack, exactly five pounds!”' }, set: 'bar', drop: 'coins', read: 'receipt', say: 'The juice is cold and the sandwich is nice. There is a message in the sandwich box!' }],
        mirror: [{ if: 'mirror', say: 'The word in the mirror was WARDROBE.' }, { if: '!bar', say: 'There is a strange word on the mirror. You can’t read it.' },
            { play: { kind: 'word', title: 'The mirror', text: 'Read the word from right to left: E B O R D R A W', ans: 'wardrobe', btn: 'Say it', bad: 'No. Start with the last letter: W, A, R…' }, set: 'mirror', show: 'Click! You hear a sound. Something in the room is open now.', say: 'The word was WARDROBE.' }],
        wardrobe: [{ if: 'wardrobe', read: 'end' }, { if: '!mirror', say: 'The wardrobe is locked.' },
            { play: { kind: 'match', title: 'In the wardrobe', text: 'There are five signs in the wardrobe. What do they mean?', pairs: [['Do not disturb', 'Don’t come in, I’m sleeping.'], ['Out of order', 'It doesn’t work.'], ['Fully booked', 'There are no free rooms.'], ['Checkout by 11 a.m.', 'You must leave before eleven.'], ['Lift to all floors', 'You don’t need to use the stairs.']], bad: 'No, that sign means something different.' }, set: 'wardrobe', give: 'handle', read: 'end', show: 'Behind the last sign there is a door handle!', say: 'You have found the handle!' }],
        door: [{ if: '!has:handle', say: 'There is a hole in the door, but there is no handle.' }, { play: { kind: 'use', title: 'The door', text: 'There is a hole in the door. What goes in it?', item: 'handle', bad: 'It doesn’t fit.' }, set: 'door', leave: 'The door opens. You look at the number. The two numbers were in the wrong order: it’s room 31!' }],
    },
    steps: [
        ['phone', 'phone', 'Hívd fel a recepciót!', 'Udvariasan kérj: Could you…, please? A tegnapi dolgot múlt időben mondd: arrived.', 'Could you open my door, please? – It’s room 13. – I arrived last night. – Yes, please.'],
        ['diary', 'bed', 'Az ágyon van egy zöld napló.', 'Tegnap történt, múlt idő kell. A didn’t után az alapalak jön.', 'came, was, ate, drank, heard, didn’t sleep'],
        ['cases', 'cases', 'Négy bőrönd van a padlón. Melyik a legnehezebb?', 'the heaviest = a legnehezebb, heavier than = nehezebb, mint, lighter than = könnyebb, mint.', 'black, red, blue, green'],
        ['bar', 'minibar', 'Van öt fontod. Vegyél egy italt és egy ennivalót!', 'Pontosan 5 font legyen, dió (nuts) nélkül.', 'orange juice (2) + cheese sandwich (3)'],
        ['mirror', 'mirror', 'A tükrön van egy szó, visszafelé írva.', 'Olvasd jobbról balra: W-A-R-D…', 'wardrobe'],
        ['wardrobe', 'wardrobe', 'Kinyílt a szekrény. Táblák vannak benne.', 'disturb = zavar, out of order = nem működik, fully booked = telt ház, checkout = kijelentkezés.', 'Do not disturb: I’m sleeping; Out of order: doesn’t work; Fully booked: no free rooms; Checkout: leave; Lift: stairs'],
        ['door', 'door', 'Megvan a kilincs!', 'Tedd be az ajtón lévő lyukba.', 'Koppints az ajtóra, majd a kilincsre.'],
    ],
});
