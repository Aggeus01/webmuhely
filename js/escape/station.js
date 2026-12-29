// B1: The Space Station. Szenvedo szerkezet, kovetkeztetes (must / might / can't be), must / mustn't / don't have to.
// Lanc: robot -> vizrendszer -> szekrenyek -> szabalyok -> foldi uzenet -> ora -> urruha -> kapszula.
import { buildRoom } from './builder.js';
import { hot, N } from './kit.js';
import * as P from './props.js';
const { box, dot, line, shape, words } = P.draw;

const suit = P.at(0, 0, 1, box(-40, -190, 80, 100, '#f4f4f0', 22) + box(-38, -96, 32, 96, '#e2e2dc', 12) + box(6, -96, 32, 96, '#e2e2dc', 12) + line('M-44-176q-22 40-14 80M44-176q22 40 14 80', '#f4f4f0', 24) + dot(0, -218, 42, '#f4f4f0') + `<ellipse cx="0" cy="-216" rx="30" ry="26" fill="#d9a02c"/>` + box(-20, -160, 40, 28, '#3a6ea5', 4));
const ASTRO = { hair: 'curly', hairColor: '#26190f', skin: '#8a5a3a', clothes: '#f4f4f0', extra: { helmet: true } };
const scene = () => `<svg class="esc-svg" viewBox="0 0 1200 700">${P.backdrop({ wall: '#d3dae6', wall2: '#aab5c8', pattern: 'panels', mark: 'rgba(50,70,110,.2)', trim: '#4a5a86', floor: '#7f8cab', floor2: '#66728f', floorKind: 'metal', floorMark: 'rgba(255,255,255,.2)' })}
    ${hot('door', 'capsule', P.door(46, { kind: 'steel', color: '#e6edf2', dark: '#7d8bb0', frame: '#26316b', out: 'space', sign: 'CAPSULE' }))}
    ${hot('window', 'window', P.porthole(600, 210, 110, 'space', '#7d8bb0'))}
    ${hot('robot', 'robot', P.robot(300, 610, 1.15, '#8fa8d6', 'robot'))}
    ${hot('water', 'water system', box(390, 330, 120, 202, '#4a5a86', 8) + [0, 1, 2].map(i => box(404 + i * 34, 346, 24, 110, '#dff1f7', 8) + box(404 + i * 34, 390 - i * 14, 24, 66 + i * 14, ['#8aa06a', '#8fc3d6', '#5bb0e0'][i], 8)).join('') + line('M416 476h70M416 494h50', '#8dffdf', 5))}
    ${hot('plants', 'plants', P.table(610, 545, 150, 90, '#e6edf2', '#7d8bb0') + P.plant(570, 454, .5, '#4a5a86') + P.plant(650, 454, .62, '#4a5a86'))}
    ${hot('console', 'computer', P.consoleDesk(790, 545, 180, '#5b6a94', '#3a466b') + P.screen(790, 430, 150, 96, line('M10 40h40l12-22 14 44 12-22h40', '#8dffdf', 3) + dot(112, 20, 5, '#e0503c')))}
    ${hot('clock', 'clock', P.clock(790, 262, 34, 12, 0, '#4a5a86'))}
    ${hot('lockers', 'crew lockers', ['1', '2', '3', '4'].map((n, i) => box(886 + (i % 2) * 74, 250 + Math.floor(i / 2) * 142, 70, 136, ['#c0392b', '#3a6ea5', '#f0c25a', '#3c8d5a'][i], 5) + words(921 + (i % 2) * 74, 290 + Math.floor(i / 2) * 142, 24, '#fff', n) + box(906 + (i % 2) * 74, 340 + Math.floor(i / 2) * 142, 30, 7, 'rgba(0,0,0,.4)', 3)).join(''))}
    ${hot('suit', 'spacesuit', `<g transform="translate(1110 540) scale(1.05)">${suit}</g>`)}
    ${hot('rules', 'safety rules', P.board(404, 290, 124, 130, 5, { title: 'SAFETY', size: 18, ink: '#a3202f' }))}</svg>`;

export default buildRoom({
    scene, voices: { Orion: 'm', Earth: 'f' }, rate: .92, ending: P.portrait(ASTRO, '#26316b'),
    start: 'A robot is lying in wait for you: “Stop! Your face is not in my system.”',
    intro: 'You have been asleep in your cabin for sixteen hours. While you were sleeping, the rest of the crew went back to Earth. They must have forgotten you! There is one capsule left, but the robot thinks that you are an alien.',
    words: ['space station|űrállomás', 'crew', 'astronaut', 'alien', 'oxygen', 'gravity', 'to breathe', 'to be cleaned|megtisztítják', 'must be|biztosan az', 'can’t be|nem lehet az', 'to launch', 'to look forward to|alig várja'],
    vocab: 'station|állomás|SZTÉJSN\norion|Orion (név)|ÖRÁJEN\ncapsule|kapszula, űrkabin|KEPSZJÚL\nalien|földönkívüli|ÉJLIEN\nspacesuit|űrruha|SZPÉJSZSZÚT\nlaunch|indít, kilő; indítás|LÓNCS\nglove|kesztyű|GLAV\nyuki|Yuki (név)|JUKI\ntokyo|Tokió|TÓUKIÓU\nmarco|Marco (név)|MÁRKÓU\nellen|Ellen (név)|ELÖN\nsuit|space suit: űrruha; öltöny|SZÚT\n',
    items: { card: ['crew card', 'card', '#3c8d5a', 'Your crew card. Now you are officially human.'], glove: ['glove', 'glove', '#e6e6e0', 'The left glove of the spacesuit. You can’t go without it!'] },
    notes: {
        orion: { who: 'Orion', cls: 'glow', lines: ['OK, HUMAN. YOU ARE PROBABLY NOT AN ALIEN.', 'BUT YOU NEED YOUR CREW CARD. IT IS IN YOUR LOCKER.', 'THE LOCKERS WON’T OPEN UNTIL THE WATER REPORT IS FINISHED.'] },
        lockers: { who: 'Orion', cls: 'glow', lines: ['WHOSE LOCKER IS IT?', 'NUMBER 1 IS FULL OF RUNNING SHOES.', 'IN NUMBER 2 THERE ARE LETTERS IN JAPANESE.', 'NUMBER 3 SMELLS OF COFFEE AND CHOCOLATE.', 'NUMBER 4 HASN’T BEEN OPENED FOR SIXTEEN HOURS.'] },
        crew: { who: 'Orion', cls: 'glow', lines: ['THE CREW:', 'YUKI WRITES TO HER PARENTS IN TOKYO EVERY DAY.', 'MARCO CAN’T STAND SPORT, BUT HE LOVES SWEET THINGS.', 'ELLEN RUNS FOR TWO HOURS EVERY MORNING.', 'AND YOU HAVE BEEN ASLEEP.'] },
        rules: { lines: ['SAFETY RULES', 'Astronauts must wear a spacesuit in the capsule.', 'You mustn’t eat in the capsule: food can fly into the machines.', 'You don’t have to be a pilot. The computer flies the capsule.'] },
        earth: { who: 'Earth', lines: ['Hello, station! We are so sorry. We thought you were in the second capsule!', 'Don’t worry, you’ll be home soon.', 'I’m going to give you the launch code, but somebody might be listening.', 'So I’ll say it backwards: seven, zero, four, one.', 'You have to type it the other way round.'] },
        time: { who: 'Earth', lines: ['You will be launched at twenty past six in the evening, London time.', 'The clock on the station shows Budapest time.', 'As you know, Budapest is an hour ahead of London.'] },
    },
    things: {
        window: [{ say: 'The Earth is beautiful from here. You can see the whole of Africa.' }],
        plants: [{ say: 'These tomatoes were planted by Marco. They are watered by a machine twice a day.' }],
        robot: [{ if: 'robot', read: 'orion' }, { play: { kind: 'choose', title: 'Are you human?', text: '“PROVE IT! WHICH THREE THINGS CAN ONLY A HUMAN SAY?”', cls: 'one', opts: ['I’m looking forward to seeing my family.', 'I felt embarrassed when I forgot his name.', 'I can’t help laughing when I’m nervous.', 'My battery needs to be changed.', 'I was built in a factory in 2031.', 'I have never been hungry in my life.'], ans: [0, 1, 2], btn: 'I am human!', bad: '“A HUMAN WOULD NOT SAY THAT. TRY AGAIN, ALIEN.”' }, set: 'robot', read: 'orion', say: 'The robot has let you pass. You need to finish the water report.', why: 'look forward to + -ing = alig várja, hogy… can’t help + -ing = nem bírja ki, hogy ne… Itt a to után is -ing áll!' }],
        water: [{ if: 'water', say: 'The water is clean. It’s better not to think about where it comes from.' }, { if: '!robot', say: '“DON’T TOUCH THE WATER SYSTEM, ALIEN!”' },
            { play: { kind: 'gaps', title: 'The water report', text: 'How does the water system work?', lines: ['The air on the station {is cleaned|cleans|is cleaning} every hour.', 'Water {is collected|collects|is collecting} from the air and from the showers.', 'Then it {is heated|heats|heated it} to 120 degrees.', 'The machine {was built|built|is building} by a team in Japan.', 'Last month 400 litres of water {were used|used|are using} by the crew.'], bad: 'Does the water DO it, or does something HAPPEN to the water?' }, set: 'water', read: ['lockers', 'crew'], say: 'The report is finished. The lockers can be opened now.', why: 'Water is collected = a vizet összegyűjtik. be + 3. alak: nem az a fontos, ki csinálja, hanem hogy mi történik vele. Múltban: was / were.' }],
        lockers: [{ if: 'lockers', read: 'crew' }, { if: '!water', say: 'Four lockers. They can’t be opened yet.' },
            { play: { kind: 'place', title: 'The crew lockers', text: 'Whose locker is it? Read the robot’s two notes.', cols: 2, slots: [['Locker 1 must be…', 'Ellen’s'], ['Locker 2 must be…', 'Yuki’s'], ['Locker 3 must be…', 'Marco’s'], ['Locker 4 must be…', 'mine']], bad: '“THAT CAN’T BE TRUE,” says the robot.' }, set: 'lockers', give: 'card', show: 'Locker 4 is yours! You take your crew card.', say: 'Now you can use the capsule. But do you know the safety rules?', why: 'It must be Ellen’s = biztosan Ellené (következtetek). It can’t be Marco’s = nem lehet Marcóé. It might be… = lehet, hogy…' }],
        rules: [{ if: 'rules', read: 'rules' }, { if: '!lockers', read: 'rules', say: 'You should remember these rules.' },
            { play: { kind: 'sort', title: 'The safety test', text: 'You are in the capsule. What are the rules?', boxes: ['You must', 'You mustn’t', 'You don’t have to'], items: [['wear a spacesuit', 0], ['eat a sandwich', 1], ['be a pilot', 2], ['close the door before launch', 0], ['open the door during the flight', 1], ['wash the capsule before you leave', 2], ['listen to the people on Earth', 0], ['smoke', 1]], bad: 'Is it necessary, forbidden, or just not necessary?' }, set: 'rules', show: 'You have passed the test. The computer switches on: there is a message from Earth!', say: 'Somebody is calling you from Earth. Go to the computer.', why: 'mustn’t = TILOS. don’t have to = nem kell, de szabad. Magyarul mindkettőben ott a „nem”, angolul viszont óriási a különbség.' }],
        console: [{ if: 'console', read: 'earth' }, { if: '!rules', say: 'The screen says: “Please pass the safety test first.”' },
            { play: { kind: 'code', title: 'A message from Earth', text: 'Listen to the message and type in the launch code.', listen: 'earth', ans: '1407', btn: 'Type it in', bad: 'Wrong code. She said it BACKWARDS.' }, set: 'console', read: ['earth', 'time'], say: 'The code is right. Now set the station clock.' }],
        clock: [{ if: 'clock', say: 'The launch is at 7.20, station time.' }, { if: '!console', say: 'The clock has stopped.' }, { play: { kind: 'clock', title: 'The station clock', text: 'When will you be launched in STATION time?', ans: [7, 20], btn: 'Set it', bad: 'The station uses Budapest time. Is it later or earlier there?' }, set: 'clock', give: 'glove', show: 'The clock is running again. A glove was hidden behind it! It must belong to the spacesuit.', say: 'Put on the spacesuit.', why: 'an hour ahead of = egy órával előrébb. twenty past six = 6:20 Londonban, tehát 7:20 Budapesten.' }],
        suit: [{ if: 'suit', say: 'You are already wearing it. It’s very warm.' }, { if: '!has:glove', say: 'Your spacesuit. One of the gloves is missing.' }, { play: { kind: 'use', title: 'The spacesuit', text: 'Everything has been checked, but the left glove is still missing.', item: 'glove', bad: 'That isn’t part of the suit.' }, set: 'suit', say: 'You’re ready. Go to the capsule!' }],
        door: [{ if: '!suit', say: '“YOU MUST WEAR A SPACESUIT,” says the robot.' }, { play: { kind: 'tiles', title: 'The capsule', text: 'Earth asks: “How do you feel?” Say: “Alig várom, hogy lássam a családomat.”', words: ['I’m', 'looking forward to', 'seeing', 'see', 'my family', 'look forward', 'waiting'], ok: ['i’m looking forward to seeing my family'], hints: [[/to see\b/, 'Almost! After LOOKING FORWARD TO you need -ing.'], [/waiting/, 'That’s Hungarian thinking. There is a better expression.']], bad: '“Say that again, please,” says Earth.' }, set: 'door', drop: 'card', leave: 'Three, two, one… “GOODBYE, HUMAN,” says Orion. “I WILL WATER THE TOMATOES.”' }],
    },
    steps: [
        ['robot', 'robot', 'Győzd meg a robotot, hogy ember vagy!', 'Az ember érez: várja a családját, zavarba jön (embarrassed), nevet.', 'looking forward…, felt embarrassed…, can’t help laughing…'],
        ['water', 'water', 'Fejezd be a jelentést a vízrendszerről!', 'A vízzel történik valami: is / are + 3. alak. Múltban was / were.', 'is cleaned, is collected, is heated, was built, were used'],
        ['lockers', 'lockers', 'Melyik szekrény kié? A jegyzeteidben két lista van.', 'Futócipő: aki fut. Japán levelek: Tokió. Csoki: aki az édeset szereti. 16 órája zárva: te aludtál.', '1 Ellen, 2 Yuki, 3 Marco, 4 mine'],
        ['rules', 'rules', 'Tedd le a biztonsági tesztet a táblánál.', 'must = kell, mustn’t = tilos, don’t have to = nem kötelező.', 'must: spacesuit, close, listen; mustn’t: eat, open, smoke; don’t have to: pilot, wash'],
        ['console', 'console', 'Üzenet jött a Földről.', 'backwards = visszafelé. Hallod: 7, 0, 4, 1.', '1407'],
        ['clock', 'clock', 'Állítsd be az órát a számítógép fölött.', 'twenty past six = 6:20 londoni idő. Budapest egy órával előrébb jár.', '7:20'],
        ['suit', 'suit', 'Hiányzik valami az űrruháról.', 'Megtaláltad a kesztyűt (glove).', 'Koppints az űrruhára, majd a kesztyűre.'],
        ['door', 'door', 'Szállj be a kapszulába!', 'look forward to + -ing = alig várja.', 'I’m looking forward to seeing my family'],
    ],
});
