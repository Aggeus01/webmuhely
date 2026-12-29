// A1: Captain Pip's Ship. Bemutatkozas, sorszamok, utbaigazitas, egtajak, there is / there are.
// Lanc: papagaj -> harmadik hordo (terkep) -> terkep -> kormany -> lada (betuk) -> kincs valogatasa -> ajto.
import { buildRoom } from './builder.js';
import { hot, N } from './kit.js';
import * as P from './props.js';
const { box, dot, line, shape, words } = P.draw;

const wheel = (x, y, r) => N(8, i => `<path d="M${x} ${y}V${y - r - 22}" stroke="#8a5232" stroke-width="10" stroke-linecap="round" transform="rotate(${i * 45} ${x} ${y})"/>`) + dot(x, y, r, 'none', 'stroke="#a8683a" stroke-width="15"') + dot(x, y, 18, '#c98a1b');
const flag = (x, c, t) => shape(`M${x} 60h70v44l-35 16-35-16Z`, c) + words(x + 35, 96, 26, '#fff', t);
const PIP = { hair: 'long', hairColor: '#8a3b1f', clothes: '#2f3f6b', extra: { pirate: true, beard: true } };

const scene = () => `<svg class="esc-svg" viewBox="0 0 1200 700">${P.backdrop({ wall: '#5a3a26', wall2: '#7a5034', pattern: 'boards', mark: 'rgba(30,12,4,.4)', trim: '#c98a1b', floor: '#8a5a38', floor2: '#6d4429', floorMark: 'rgba(30,12,4,.45)' })}
    ${hot('door', 'door', P.door(46, { kind: 'wood', color: '#8a4b2a', dark: '#3b2413', out: 'sea' }))}
    ${hot('window', 'window', P.porthole(330, 200, 62, 'sea') + P.porthole(500, 200, 62, 'sea'))}
    ${hot('flags', 'flags', line('M610 60h340', '#e8d8b4', 5) + flag(620, '#3c8d5a', '1') + flag(704, '#e07a2c', '2') + flag(788, '#d9b52c', '3') + flag(872, '#7a4a2d', '4'))}
    ${hot('barrels', 'barrels', ['#a8683a', '#3a6ea5', '#a8683a', '#c0392b', '#a8683a'].map((c, i) => P.barrel(270 + i * 86, 540, .82, c)).join(''))}
    ${hot('table', 'table', P.table(790, 540, 220, 120, '#a8683a', '#5a311d') + P.on('map', shape('M716 418l130-10 18 12-140 12Z', '#f3dfae') + line('M740 420q30-8 50 0t50-6', '#a32a22', 3)) + P.candle(866, 420, .8))}
    ${hot('wheel', 'wheel', box(1040, 400, 20, 134, '#5a311d') + wheel(1050, 370, 74))}
    ${hot('parrot', 'parrot', line('M690 534V300M650 300h80', '#c98a1b', 8) + P.parrot(690, 290, 1.05))}
    ${hot('chest', 'chest', P.on('sail', P.chest(560, 668, 180, '#7a3320', '#e8b64c', 'chest') + P.on('chest', dot(520, 604, 12, '#f0c25a') + dot(548, 598, 13, '#f0c25a') + dot(580, 602, 12, '#f0c25a') + dot(604, 598, 11, '#5b9bc9'))))}
    ${hot('hat', 'hat', shape('M1080 650q10-52 56-52t60 46q-56-22-116 6Z', '#26190f') + dot(1138, 624, 8, '#fff'))}</svg>`;

export default buildRoom({
    scene, voices: { Pip: 'm', Polly: 'f' }, rate: .85, ending: P.portrait(PIP, '#8cc3da'),
    start: 'You are on an old ship. A parrot is looking at you.',
    intro: 'You wake up in a small room. The floor is moving. You can hear the sea… You are on a ship! The captain isn’t here, but his parrot can talk.',
    words: ['ship', 'captain', 'parrot', 'map', 'island', 'treasure', 'turn left|fordulj balra', 'turn right|fordulj jobbra', 'north', 'south', 'first', 'third'],
    vocab: 'polly|Polly (név)|POLI\nsam|Sam (név)|SZEM\npip|Pip (név)|PIP\n',
    items: { map: ['map', 'paper', '#f3dfae', 'A map of an island. Put it on the table!'], key: ['gold key', 'key', '#e8b64c', 'A gold key. It opens the door!'] },
    notes: {
        polly: { who: 'Polly', lines: ['My name is Polly. Nice to meet you!', 'There are five barrels.', 'The captain’s map is in the third barrel. It isn’t in the blue barrel!'] },
        route: { who: 'Pip', lines: ['How to find my treasure:', 'Start at the boat.', 'Go straight on. Take the first road on the right.', 'The treasure is at the end of the road, on the left.'] },
        sail: { who: 'Pip', lines: ['How to go home:', 'First go north.', 'Then go east. The sun comes up in the east.', 'Don’t go west now! In the end, go south.'] },
        letters: { who: 'Pip', lines: ['The word for my chest has got four letters.', 'Look at the colours of my four flags.', 'The first letter is the first letter of flag one.', 'The second letter is the first letter of flag two.', 'Letter three is L, for lemon!', 'The last letter is the third letter of “red”.'] },
    },
    things: {
        parrot: [{ if: 'polly', read: 'polly', say: '“The third barrel! The third barrel!”' }, { play: { kind: 'talk', title: 'Polly the parrot', text: 'The parrot wants to talk to you.', turns: [
            ['Hello! What’s your name?', ['My name is Sam.', 'Your name is Sam.', 'I name Sam.'], 0, 'No, no! What’s YOUR name?'],
            ['Where are you from?', ['I’m on a ship.', 'I’m from Hungary.', 'I’m at home.'], 1, 'No! What is your country? Where are you FROM?'],
            ['How old are you?', ['I have twenty.', 'I’m fine, thanks.', 'I’m twenty years old.'], 2, 'How OLD? In English you ARE twenty. You don’t HAVE twenty!'],
        ] }, set: 'polly', read: 'polly', say: 'Polly likes you. Look at the barrels!', why: 'A kort angolul a létigével mondjuk: I am twenty. (Vagyok húsz.) Nem I have.' }],
        window: [{ say: 'You can see the sea and the sun. There is no land.' }],
        flags: [{ say: 'Four flags: number one is green, number two is orange, number three is yellow and number four is brown.' }],
        hat: [{ if: '!sail', say: 'It is the captain’s hat. It is too big for you.' }, { read: 'letters', set: 'letters', say: 'There is a paper in the captain’s hat!' }],
        barrels: [{ if: 'barrel', say: 'You have got the map. The other barrels are full of water and apples.' }, { if: '!polly', say: 'There are five barrels. What is in them?' },
            { play: { kind: 'pick', title: 'Five barrels', text: 'Which barrel is it? Count from the left.', cls: 'esc-opts', opts: [['1', 'the first barrel (brown)'], ['2', 'the second barrel (blue)'], ['3', 'the third barrel (brown)'], ['4', 'the fourth barrel (red)'], ['5', 'the fifth barrel (brown)']], ans: '3', bad: { 1: 'There are only apples in the first barrel.', 2: 'There is only water in the blue barrel.', 4: 'There is an angry crab in the red barrel!', 5: 'There are old shoes in the fifth barrel.' } }, set: 'barrel', give: 'map', read: 'route', show: 'There is a map in the third barrel!', say: 'You have got the map. You need a table.', why: 'first, second, third = első, második, harmadik. A többi egyszerű: fourth, fifth, sixth… a szám végére -th kerül.' }],
        table: [{ if: 'map', read: 'route', say: 'The treasure is in the old house.' }, { if: '!has:map', say: 'A table with a candle.' },
            { play: { kind: 'map', title: 'The map of the island', text: 'Start at the arrow. Go straight on and take the FIRST road on the right. The treasure is at the end of the road, on the left.', cells: [['tree', '', 'lake', 'hill'], ['well', '', '', ''], ['garden', '', 'cave', 'house'], ['church', '', '', ''], ['farm', '↑', 'tower', 'bridge']], ans: 'house', bad: { hill: 'That is the second road.', bridge: 'That is on the right side of the road.', cave: 'Go to the END of the road.', other: 'No. Start at the arrow and go up.' } }, set: 'map', drop: 'map', read: 'sail', show: 'The treasure is in the old house… but there is a line in small letters: “My treasure isn’t there. It’s on the ship!”', say: 'The treasure is on the ship! But first the ship must go the right way.', why: 'go straight on = menj egyenesen, on the right = jobbra, on the left = balra. A bal és a jobb mindig a te irányodból számít.' }],
        wheel: [{ if: 'sail', say: 'The ship is going home.' }, { if: '!map', say: 'It is the ship’s wheel. Where do you want to go?' },
            { play: { kind: 'dials', title: 'The wheel', text: 'Where does the ship go?', rows: [['First', ['south', 'west', 'north', 'east'], 2], ['Then', ['north', 'east', 'west', 'south'], 1], ['In the end', ['west', 'north', 'east', 'south'], 3]], btn: 'Go!', bad: 'Oh no, that isn’t the way home. Read the captain’s paper.' }, set: 'sail', show: 'The ship turns… and an old chest comes out from under the table!', say: 'There is a chest on the floor. The captain’s hat fell down, too.' }],
        chest: [{ if: 'sort', say: 'The chest is empty now.' }, { if: '!sail', say: 'There is nothing here.' }, { if: '!letters', say: 'The chest has got a lock with four letters. Is there a paper about it? Look at the captain’s things.' },
            { if: '!chest', play: { kind: 'word', title: 'The chest', text: 'The word has got four letters.', ans: 'gold', bad: 'No. Look at the flags: green, orange…' }, set: 'chest', say: 'The chest is open! There are a lot of things in it.', show: 'GOLD! The chest is open.' },
            { play: { kind: 'sort', title: 'The treasure', text: 'Put the treasure in two boxes.', boxes: ['There is…', 'There are…'], items: [['a gold ring', 0], ['two hats', 1], ['an old knife', 0], ['three red stones', 1], ['some coins', 1], ['a small mirror', 0], ['some water', 0], ['five fish', 1]], bad: 'One thing or more things?' }, set: 'sort', give: 'key', show: 'Under the last coin there is a gold key!', say: 'You have got the gold key.', why: 'There is = van (egy dolog, vagy amit nem számolunk: water). There are = vannak (több dolog). A fish többes száma is fish: five fish.' }],
        door: [{ if: '!has:key', say: 'The door is locked.' }, { play: { kind: 'tiles', title: 'Captain Pip', text: 'You can hear the captain behind the door: “Who are you?” Ask him: “Hol van a szárazföld?” (szárazföld = the land)', words: ['is', 'land', 'Where', 'the', 'are', 'Who'], ok: ['where is the land'], end: '?', bad: '“I don’t understand you!” says the captain. “Where…?”' }, set: 'door', leave: '“The land? It’s here! Welcome home, my friend!” says Captain Pip.' }],
    },
    steps: [
        ['polly', 'parrot', 'A papagáj beszélgetni szeretne.', 'My name is… = a nevem…, I’m from… = …-ból/-ből jövök, I’m twenty years old = húszéves vagyok.', 'My name is Sam. – I’m from Hungary. – I’m twenty years old.'],
        ['barrel', 'barrels', 'Öt hordó van. Melyikben van a térkép?', 'third = harmadik. Balról számold!', 'A harmadik, barna hordó.'],
        ['map', 'table', 'Tedd a térképet az asztalra!', 'straight on = egyenesen, the first road on the right = az első út jobbra, at the end = a végén, on the left = bal oldalt.', 'A „house” a jó hely.'],
        ['sail', 'wheel', 'A kormánykerékkel hazafelé kell fordulni.', 'north = észak, east = kelet, south = dél, west = nyugat.', 'north, east, south'],
        ['letters', 'hat', 'Leesett valami a padlóra, jobb oldalt.', 'Nézd meg a kapitány kalapját.', 'Koppints a kalapra.'],
        ['chest', 'chest', 'A ládát egy négybetűs szó nyitja.', 'green első betűje G, orange első betűje O, aztán L, a red harmadik betűje D.', 'gold'],
        ['sort', 'chest', 'Koppints újra a ládára, és válogasd szét a kincset.', 'Egy dolog: There is. Több: There are. A víz (water) nem számolható: There is.', 'is: ring, knife, mirror, water; are: hats, stones, coins, fish'],
        ['door', 'door', 'Megvan az aranykulcs!', 'Where = hol, the land = a szárazföld.', 'Where is the land'],
    ],
});
