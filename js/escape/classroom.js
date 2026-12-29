// A1: The Empty Classroom. Tantargyak, napok, nevelok, tobbes szam, testreszek, kerdoszavak, before / in front of.
// Lanc: tabla hibai -> orarend -> ulesrend -> csontvaz -> tanari asztal -> ora -> ajto.
import { buildRoom } from './builder.js';
import { hot, N } from './kit.js';
import * as P from './props.js';
const { box, dot, line, words } = P.draw;

const skeleton = P.at(1100, 540, 1.05, line('M0-300v170', '#e9e6da', 7) + dot(0, -322, 28, '#f7f4ea') + dot(-10, -326, 7, '#26313a') + dot(10, -326, 7, '#26313a') + line('M-8-308h16', '#26313a', 3) + line(N(4, i => `M${-34 + i * 3} ${-262 + i * 22}q34-14 ${68 - i * 6} 0`), '#f7f4ea', 6) + line('M-34-268l-20 60 6 56M34-268l20 60-6 56M-22-130h44M-18-128l-8 62 4 60M18-128l8 62-4 60', '#f7f4ea', 8) + line('M-40 0h80', '#5b6670', 8));
const pupil = (x, y) => box(x - 62, y - 66, 124, 12, '#d9a45c', 3) + line(`M${x - 50} ${y - 54}V${y}M${x + 50} ${y - 54}V${y}`, '#5b6670', 6) + box(x - 30, y - 74, 34, 8, '#3a6ea5', 2);
const GREEN = { hair: 'bun', hairColor: '#7a3f22', clothes: '#3c8d5a', extra: { glasses: true } };

const scene = () => `<svg class="esc-svg" viewBox="0 0 1200 700">${P.backdrop({ wall: '#d9e4c8', wall2: '#c3d4ae', trim: '#7a9a5a', floor: '#b9a27a', floor2: '#a08a62', floorKind: 'tiles', floorMark: 'rgba(80,60,30,.25)' })}
    ${hot('door', 'door', P.door(46, { kind: 'panel', color: '#4a7a9a', dark: '#2f5a78', frame: '#f4f0e6', out: 'hall' }))}
    ${hot('timetable', 'timetable', P.board(310, 260, 130, 150, 6, { title: 'TIMETABLE', size: 15, frame: '#c0392b' }))}
    ${hot('board', 'blackboard', P.board(590, 350, 360, 220, 0, { c: '#2a4a3e', frame: '#a8683a' }) + line('M440 180h230M440 214h260M440 248h200M440 282h240', '#e8f3ea', 5) + box(420, 356, 340, 10, '#8a5232'))}
    ${hot('clock', 'clock', P.clock(590, 76, 34, 12, 0, '#4b5660'))}
    ${hot('window', 'window', P.windowAt(890, 290, 150, 180, 'day', { frame: '#fff' }))}
    ${hot('teacher', 'teacher’s desk', P.desk(800, 540, 220, 110, '#a8683a', '#7a4629') + P.book(760, 430, 1, '#3c8d5a') + dot(838, 414, 15, '#c0392b') + line('M838 400q2-8 9-8', '#3c8d5a', 4))}
    ${hot('skeleton', 'skeleton', skeleton)}
    ${hot('locker', 'lockers', ['MO', 'TU', 'WE', 'TH', 'FR'].map((d, i) => box(236 + i * 45, 390, 42, 142, ['#c0392b', '#f0c25a', '#3a6ea5', '#3c8d5a', '#a8683a'][i], 3) + words(257 + i * 45, 414, 15, '#fff', d) + dot(270 + i * 45, 466, 4, '#26313a')).join(''))}
    ${hot('desks', 'desks', box(268, 556, 340, 140, 'transparent') + pupil(360, 632) + pupil(530, 632) + pupil(330, 692) + pupil(545, 692))}
    ${hot('bag', 'school bag', box(930, 610, 84, 74, '#d4483c', 14) + box(944, 646, 56, 28, '#a32a22', 8) + line('M956 610q16-24 32 0', '#8f2a20', 6))}
    ${P.on('desk', words(590, 338, 26, '#ffe27a', 'HOME TIME: 2.30'))}</svg>`;

export default buildRoom({
    scene, voices: { 'Miss Green': 'f' }, rate: .85, ending: P.portrait(GREEN, '#e3ecd6'),
    start: 'The classroom is empty. There are some sentences on the blackboard.',
    intro: 'You are in the classroom, and you are very tired. You close your eyes for one minute… and now everybody is at home! The door is locked. But Miss Green always leaves a message.',
    words: ['classroom', 'blackboard', 'timetable', 'subject', 'pupil', 'behind', 'in front of|előtt', 'arm', 'leg', 'head', 'question', 'lesson'],
    vocab: 'ben|Ben (név)|BEN\nanna|Anna (név)|ENÖ\nkate|Kate (név)|KÉJT\ndavid|David (név)|DÉJVID\nshoe|cipő|SÚ\n',
    items: { chalk: ['chalk', 'battery', '#e9e6da', 'A piece of white chalk.'], bell: ['bell', 'gem', '#e8b64c', 'The school bell. Ring, ring!'] },
    notes: {
        days: { who: 'Miss Green', cls: 'glow', lines: ['Well done! Your English is good.', 'Now find your locker.', 'It is the day with Music and Sport, but without Maths.'] },
        table: { lines: ['MONDAY: Maths, English, Sport', 'TUESDAY: Music, Maths, Art', 'WEDNESDAY: English, Music, Sport', 'THURSDAY: History, Art, English', 'FRIDAY: Sport, Music, Maths'] },
        seats: { who: 'Miss Green', lines: ['Who sits where?', 'There are two desks at the front and two desks at the back.', 'Ben sits at the front, on the left.', 'Anna sits behind Ben.', 'Kate sits next to Anna.', 'David sits in front of Kate.'] },
        bones: { who: 'Miss Green', lines: ['Mr Bones, our skeleton, has got something for you.', 'Start at the bottom. Step only on parts of the BODY.', 'Go up to the top!'] },
    },
    things: {
        board: [{ if: 'board', read: 'days' }, { play: { kind: 'spot', title: 'The blackboard', text: 'There is one mistake in every sentence. Find it!', lines: ['I have got *a>an* apple in my bag.', 'My brother *have>has* got two dogs.', 'There are ten *childs>children* in the class.', 'She can *to>–* swim very well.'], bad: 'That word is OK. Look again.' }, set: 'board', read: 'days', say: 'The blackboard is right now. Look at the timetable.', why: 'an apple, mert magánhangzóval kezdődik. He has got. Egy child, több children. A can után to nélkül jön az ige: She can swim.' }],
        timetable: [{ read: 'table', say: 'It is the timetable for the week.' }],
        window: [{ say: 'The sun is shining. There is nobody in the garden.' }],
        bag: [{ say: 'It is a red school bag. There is only a sandwich in it. Yum!' }],
        locker: [{ if: 'locker', read: 'seats', say: 'There is a plan of the desks in the locker.' }, { if: '!board', say: 'Five lockers. They have got the names of days on them.' },
            { play: { kind: 'pick', title: 'The lockers', text: 'Which day is it? Look at the timetable, too.', cls: 'esc-opts two', html: '', opts: [['mon', 'Monday'], ['tue', 'Tuesday'], ['wed', 'Wednesday'], ['thu', 'Thursday'], ['fri', 'Friday']], ans: 'wed', bad: { mon: 'There is no Music on Monday.', tue: 'There is Maths on Tuesday.', thu: 'There is no Sport on Thursday.', fri: 'There is Maths on Friday.' } }, set: 'locker', give: 'chalk', read: 'seats', show: 'It’s Wednesday! There is some chalk and a paper in the locker.', say: 'Now look at the four desks.' }],
        desks: [{ if: 'seats', read: 'bones' }, { if: '!locker', say: 'There are four desks. Who sits here?' },
            { play: { kind: 'place', title: 'Four desks', text: 'You are looking from the teacher’s desk. The first two desks are at the front. Write the names on the desks with your chalk.', cols: 2, slots: [['front, left', 'Ben'], ['front, right', 'David'], ['back, left', 'Anna'], ['back, right', 'Kate']], bad: 'No. Behind = mögött, in front of = előtt. Read it again.' }, set: 'seats', drop: 'chalk', read: 'bones', say: 'There is a message in Kate’s desk. It’s about the skeleton!', why: 'behind = mögött, in front of = előtt, next to = mellett. Anna sits behind Ben: Anna van hátrébb.' }],
        skeleton: [{ if: 'bones', say: 'Mr Bones is smiling. He always smiles.' }, { if: '!seats', say: 'Hello, Mr Bones! He is very thin.' },
            { play: { kind: 'walk', title: 'Mr Bones', text: 'Step only on the parts of the body. You can go up, left or right.', rows: [['table', 'pen', '*head', 'window'], ['*neck', '*ear', '*nose', 'book'], ['*arm', 'chair', 'ruler', 'lamp'], ['*hand', '*leg', 'bag', 'door'], ['desk', '*foot', 'cup', 'shoe']], bad: 'That isn’t a part of the body! Start again.' }, set: 'bones', give: 'bell', show: 'Mr Bones opens his hand. There is a small bell in it!', say: 'You have got the school bell. But when is home time?' }],
        teacher: [{ if: 'desk', say: 'Home time is on the blackboard now.' }, { if: '!bones', say: 'It is Miss Green’s desk. There is a test on it.' },
            { play: { kind: 'gaps', title: 'Miss Green’s test', text: 'Complete the questions.', lines: ['{Where|Who|When} do you live? – In London.', '{Who|What|Where} is your teacher? – Miss Green.', '{When|Why|Who} is your birthday? – In May.', '{How|What|Who} old are you? – I’m eleven.', '{Why|Where|What} are you happy? – Because it is Friday!'], bad: 'Read the answers. They help you!' }, set: 'desk', show: 'Perfect! Now there is something new on the blackboard: HOME TIME: 2.30.', say: 'Home time is at half past two.', why: 'Where = hol, who = ki, when = mikor, how old = hány éves, why = miért. A válaszból derül ki, melyik kérdőszó kell.' }],
        clock: [{ if: 'clock', say: 'It’s half past two. Home time!' }, { if: '!desk', say: 'The clock isn’t working. It says twelve o’clock.' }, { play: { kind: 'clock', title: 'The classroom clock', text: 'It’s home time: half past two.', ans: [2, 30], bad: 'No. Half past two is thirty minutes AFTER two.' }, set: 'clock', show: 'Ring, ring! The bell is ringing.', say: 'Home time! Go to the door.', why: 'half past two = fél órával kettő UTÁN, azaz magyarul fél három (2:30).' }],
        door: [{ if: '!clock', say: 'The door is locked. It opens only at home time.' }, { play: { kind: 'word', title: 'The last question', text: 'There is a question on the door: “It isn’t a school. Your bed and your family are there. It has got four letters. Where do you go now?”', ans: 'home', btn: 'Open the door', bad: 'No. I go… (four letters)' }, set: 'door', drop: 'bell', leave: 'Yes! You are going home. See you on Monday!' }],
    },
    steps: [
        ['board', 'board', 'A táblán minden mondatban van egy hiba.', 'Az a / an, a have / has, a gyerekek többes száma (children) és a can utáni felesleges szó a hibás.', 'a, have, childs, to'],
        ['locker', 'locker', 'A szekrényeken napok vannak. Nézd meg az órarendet is!', 'Az a nap kell, amikor van Music és Sport, de nincs (without) Maths.', 'Wednesday'],
        ['seats', 'desks', 'Négy pad van. Ki hol ül?', 'behind = mögött, next to = mellett, in front of = előtt.', 'Elöl Ben és David, hátul Anna és Kate.'],
        ['bones', 'skeleton', 'Mr Bones, a csontváz vár rád.', 'Alulról indulj, és csak testrészekre lépj: foot, leg, hand, arm…', 'foot, leg, hand, arm, neck, ear, nose, head'],
        ['desk', 'teacher', 'Van egy teszt a tanári asztalon.', 'Előbb a választ olvasd el: hely (where), ember (who), idő (when), kor (how old), ok (why).', 'Where, Who, When, How, Why'],
        ['clock', 'clock', 'Állítsd be az órát a tábla fölött.', 'half past two = fél három.', '2:30'],
        ['door', 'door', 'Menj az ajtóhoz, és válaszolj a kérdésre.', 'Hová mész iskola után? Négy betű.', 'home'],
    ],
});
