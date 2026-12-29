// B1: The Submarine. Present perfect, elso felteteles, to / by, until / as soon as, utasitasok hallas utan.
// Lanc: radio -> kapcsolok -> szekreny (melyseg) -> cso javitasa -> hajonaplo -> kormany -> periszkop -> nyilas.
import { buildRoom } from './builder.js';
import { hot, N } from './kit.js';
import * as P from './props.js';
const { box, dot, line, words } = P.draw;

const CAPTAIN = { hair: 'bun', hairColor: '#c9ccd0', clothes: '#1d3a52', extra: { cap: '#12283a', scarf: '#e6edf2' }, mood: 0 };
const pipe = (d, c = '#c98a1b') => line(d, 'rgba(0,0,0,.35)', 26) + line(d, c, 20);
const lampDot = (x, y, c, t) => dot(x, y, 13, c, 'stroke="#26313a" stroke-width="4"') + words(x, y + 32, 13, '#e6edf2', t);

const scene = () => `<svg class="esc-svg" viewBox="0 0 1200 700">${P.backdrop({ wall: '#2f6b70', wall2: '#1f4f58', pattern: 'panels', mark: 'rgba(5,30,36,.35)', trim: '#143a42', floor: '#4b5660', floor2: '#37424c', floorKind: 'metal', floorMark: 'rgba(255,255,255,.1)' })}
    ${pipe('M0 70h1200')}${pipe('M250 70v90h700v-90', '#a8683a')}
    ${hot('door', 'hatch', P.door(46, { kind: 'steel', color: '#7d8894', dark: '#4b5660', frame: '#143a42', out: 'sea' }))}
    ${hot('window', 'window', P.porthole(320, 270, 56, 'deep', '#7d8894'))}
    ${hot('radio', 'radio', P.table(330, 545, 150, 120, '#5b6670', '#37424c') + P.radio(330, 424, 1, '#8a3a2c'))}
    ${hot('panel', 'control panel', box(425, 200, 210, 150, '#143a42', 8) + lampDot(465, 238, '#e0503c', 'PUMP') + lampDot(530, 238, '#5a4a20', 'DOORS') + lampDot(595, 238, '#4fc98a', 'POWER') + [0, 1, 2, 3].map(i => box(446 + i * 46, 296, 28, 40, '#7d8894', 5) + box(452 + i * 46, 302, 16, 16, '#26313a', 3)).join(''))}
    ${hot('pipe', 'broken pipe', pipe('M690 160v372') + P.off('pipe', line('M702 330q34-16 44 14M702 340q40 6 46 40M700 350q24 20 26 54', '#9fd6e0', 5)) + P.on('pipe', box(674, 318, 32, 50, '#c9d1d8', 4)))}
    ${hot('scope', 'periscope', box(790, 88, 40, 300, '#c9d1d8') + box(766, 380, 88, 60, '#7d8894', 10) + dot(810, 410, 17, '#0d2c3a') + line('M738 410h28M854 410h28', '#26313a', 13))}
    ${hot('steer', 'steering console', P.consoleDesk(960, 560, 220) + P.screen(960, 434, 130, 82, line('M10 50h30l10-20 14 34 12-14h30', '#8dffdf', 3)))}
    ${hot('locker', 'locker', P.cabinet(1130, 532, 90, 320, '#8a3a2c', '#5e2418', 3))}
    ${hot('log', 'logbook', P.crate(560, 660, 120, 74, '#5b6670', '#37424c') + P.book(560, 586, 1, '#1d3a52'))}
    ${hot('bunk', 'bed', box(980, 640, 210, 24, '#37424c') + box(984, 612, 202, 30, '#3c6b5a', 8) + box(1130, 594, 52, 26, '#fff', 8))}</svg>`;

export default buildRoom({
    scene, voices: { Captain: 'f' }, rate: .92, ending: P.portrait(CAPTAIN, '#9fd6e0'),
    start: 'The engine has stopped. A red light is flashing on the control panel.',
    intro: 'You are the only visitor on an old submarine. A few minutes ago you were taking photos in this room. Then there was a loud bang, the hatch closed, and the submarine started to sink. The crew are on the other side!',
    words: ['submarine', 'crew', 'pump', 'pressure', 'to sink', 'leak', 'surface', 'depth', 'as soon as|amint', 'until', 'to repair', 'hatch|fedélzeti ajtó, nyílás'],
    vocab: 'hatch|fedélzeti ajtó, nyílás|HECS\nleak|szivárgás; szivárog|LÍK\nsink|süllyed|SZINK\nbang|durranás|BENG\nsurface|felszín; felszínre jön|SZÖRFISZ\nvisitor|látogató|VIZITÖR\nvalve|szelep|VELV\nsteer|kormányoz|SZTIÖR\nperiscope|periszkóp|PERISZKÓUP\n',
    items: { tape: ['strong tape', 'tape', '#c9d1d8', 'Waterproof tape. It can stop a leak for a few hours.'], spanner: ['spanner', 'tool', '#c0392b', 'A big red spanner. You can turn a valve with it.'] },
    notes: {
        captain: { who: 'Captain', lines: ['This is Captain Reed. Can anybody hear me?', 'We have hit something, and one of the pipes has started to leak.', 'Nobody has been hurt, but we can’t open the hatch from our side.', 'You will have to repair the pipe yourself. I’ll tell you how.', 'First of all, look at the control panel. Don’t touch the engine yet!'] },
        rules: { who: 'Captain', lines: ['CONTROL PANEL', 'If the PUMP light is red, switch on the second pump.', 'If the DOORS light is on, open the doors. If it is off, leave them alone.', 'If the POWER light is green, you can use the lamps.', 'You won’t need the engine until the leak has stopped.'] },
        depth: { who: 'Captain', cls: 'diary', lines: ['The code for the red locker is our depth in metres.', 'This morning we went down TO 200 metres.', 'At noon we went down BY another 60.', 'An hour ago we came up BY 45.'] },
        leak: { who: 'Captain', lines: ['HOW TO STOP A LEAK', 'Don’t use the tape until the pipe is dry.', 'As soon as you have closed the valve, the water will stop.', 'Then dry the pipe.', 'After you have put on the tape, wait for a minute, and only then open the valve again.'] },
        course: { who: 'Captain', lines: ['Well done! The leak has stopped. Now listen carefully.', 'We are too heavy, so empty the tanks. If you fill them, we will sink!', 'Go up slowly. If we go up too fast, we will feel ill.', 'There is a big rock to the east, so turn the other way.'] },
    },
    things: {
        window: [{ if: 'steer', say: 'The water is getting lighter. We are going up!' }, { say: 'An orange fish has been looking at you for a while.' }],
        bunk: [{ say: 'Somebody has left a pillow here. This isn’t a good time to sleep.' }],
        radio: [{ if: 'radio', read: 'captain' }, { play: { kind: 'pick', title: 'The radio', text: 'Listen to the captain. What has happened?', listen: 'captain', opts: [['a', 'Somebody has been hurt.'], ['b', 'A pipe is leaking.'], ['c', 'The crew have left the submarine.'], ['d', 'The captain has repaired the pipe.']], ans: 'b', bad: { a: 'No. “Nobody has been hurt.”', c: 'No. They are behind the hatch.', d: 'No. YOU will have to repair it.' } }, set: 'radio', read: ['captain', 'rules'], say: 'You have to repair the pipe. But first look at the control panel.', why: 'We have hit something: present perfect, mert az eredménye most is látszik (szivárog a cső). Nem az a fontos, mikor történt.' }],
        panel: [{ if: 'panel', say: 'The second pump is working. That gives you some time.' }, { if: '!radio', say: 'Lots of lights and switches. You don’t know what they do.' },
            { play: { kind: 'switches', title: 'The control panel', text: 'The PUMP light is red. The DOORS light is off. The POWER light is green. It is dark in the room.', items: ['second pump', 'doors', 'lamps', 'engine'], on: [0, 2], start: [3], bad: 'A loud alarm! Something is on that shouldn’t be, or the other way round.' }, set: 'panel', read: 'depth', show: 'The second pump starts, and the lamps come on. Now you can read a note on the wall.', say: 'You need some tools. Look in the red locker.', why: 'If the light is red, switch on… = ha piros, kapcsold be. Az if után jelen idő áll, akkor is, ha a jövőre gondolunk.' }],
        locker: [{ if: 'locker', say: 'The locker is empty now.' }, { if: '!panel', say: 'It is a red locker with a number lock. The note next to it is too dark to read.' },
            { play: { kind: 'code', title: 'The red locker', text: 'How deep is the submarine now?', ans: '215', bad: 'No. Be careful with TO and BY!' }, set: 'locker', give: ['tape', 'spanner'], read: 'leak', show: 'There are some tools in the locker. You take the tape and the spanner.', say: 'Now you can repair the pipe.', why: 'went down TO 200 = 200 méterre süllyedt. BY 60 = még 60-nal. Tehát 200 + 60 – 45 = 215.' }],
        pipe: [{ if: 'pipe', say: 'The tape is strong enough. The leak has stopped.' }, { if: '!locker', say: 'Water is coming out of the pipe. You can’t stop it with your hands.' },
            { play: { kind: 'order', title: 'The broken pipe', text: 'You have the tape and the spanner. What do you have to do?', opts: [['tape', 'put the tape on'], ['close', 'close the valve'], ['open', 'open the valve again'], ['dry', 'dry the pipe'], ['wait', 'wait for a minute']], ans: ['close', 'dry', 'tape', 'wait', 'open'], bad: 'It is still leaking! Look at the words UNTIL, AS SOON AS and AFTER.' }, set: 'pipe', drop: ['tape', 'spanner'], show: 'The leak has stopped! But the engine won’t start: “Please complete the logbook first.”', say: 'Find the logbook.', why: 'not … until = addig ne, amíg. As soon as you have closed it, the water will stop: az as soon as után sem használunk will-t.' }],
        log: [{ if: 'log', read: 'course' }, { if: '!pipe', say: 'It is the captain’s logbook. You haven’t got time to read it now.' },
            { play: { kind: 'gaps', title: 'The logbook', text: 'Write down what has happened.', lines: ['10:15 – We {hit|have hit|were hit} a rock at quarter past ten.', 'The crew {have been|were|are being} behind the hatch since then.', 'So far I {have repaired|repaired|repair} one pipe.', 'I {found|have found|find} the tools ten minutes ago.', 'We {haven’t reached|didn’t reach|don’t reach} the surface yet.'], bad: 'Is there a finished time in the sentence, for example “ten minutes ago”? Or is it still true?' }, set: 'log', read: 'course', say: 'The engine is ready. Take the controls!', why: 'Kész időpont (at quarter past ten, ten minutes ago): sima múlt. since, so far, yet: máig tart, ezért have + 3. alak.' }],
        steer: [{ if: 'steer', say: 'The submarine is going up, slowly and safely.' }, { if: '!log', say: 'You can steer the submarine from here, but the engine isn’t running.' },
            { play: { kind: 'dials', title: 'The controls', text: 'Take the submarine up to the surface.', rows: [['tanks', ['fill', 'leave them', 'empty'], 2], ['speed', ['stop', 'slow', 'fast'], 1], ['direction', ['east', 'west'], 1]], btn: 'Go up', bad: '“Stop! If you do that, we will be in trouble!” shouts the captain.' }, set: 'steer', show: 'The submarine is moving. 200 metres… 100 metres… 10 metres…', say: 'Look through the periscope. Is it safe up there?' }],
        scope: [{ if: 'scope', say: 'There is nothing but the sea and the sky.' }, { if: '!steer', say: 'You can only see dark water.' },
            { play: { kind: 'match', title: 'The periscope', text: 'What can you see? Put the sentences together.', pairs: [['If that ship doesn’t turn,', 'it will hit us.'], ['The ship has turned,', 'so we are safe now.'], ['Although it is raining,', 'the sea is quite calm.'], ['We can go up', 'as soon as the ship has passed.']], bad: 'Those two halves don’t make sense together.' }, set: 'scope', show: 'The ship has passed. You can hear waves above your head. You are on the surface!', say: 'It’s time to open the hatch.' }],
        door: [{ if: '!scope', say: 'You can’t open the hatch under water!' }, { play: { kind: 'tiles', title: 'The hatch', text: 'The captain is waiting for your report: “Elértük a felszínt.”', words: ['reached', 'We', 'surface', 'the', 'have', 'has', 'reach'], ok: ['we have reached the surface'], hints: [[/has/, 'WE has? Try again.'], [/^we reach/, '“When? Have you done it?” asks the captain.']], bad: '“Say again?” asks the captain.' }, set: 'door', leave: '“Great work! You have saved us all,” says the captain. You can smell fresh air.' }],
    },
    steps: [
        ['radio', 'radio', 'A kapitány üzenetet hagyott a rádión.', 'leak = szivárog, nobody has been hurt = senki sem sérült meg.', 'A pipe is leaking.'],
        ['panel', 'panel', 'Állítsd be a kapcsolókat a szabályok szerint.', 'A PUMP lámpa piros: kell a második szivattyú. A DOORS nem ég: hagyd békén. Az áram zöld: jöhet a lámpa. A motor még nem kell.', 'Csak a second pump és a lamps legyen felkapcsolva.'],
        ['locker', 'locker', 'A piros szekrény kódja a mélység.', 'down TO 200 = 200-ra, BY 60 = 60-nal lejjebb, up BY 45 = 45-tel feljebb.', '200 + 60 – 45 = 215'],
        ['pipe', 'pipe', 'Javítsd meg a csövet!', 'valve = szelep. Előbb elzárod, megszárítod (dry), rájön a szalag (tape), vársz, végül kinyitod.', 'close, dry, tape, wait, open'],
        ['log', 'log', 'Írd meg a hajónaplót!', 'Ha van kész időpont, sima múlt kell. since, so far, yet mellett have + 3. alak.', 'hit, have been, have repaired, found, haven’t reached'],
        ['steer', 'steer', 'Irányítsd a hajót a felszínre!', 'empty = kiürít, slowly = lassan. Keleten (east) szikla van.', 'empty, slow, west'],
        ['scope', 'scope', 'Nézz ki a periszkópon!', 'although = bár, as soon as = amint, so = ezért.', 'doesn’t turn – will hit us; has turned – safe; raining – calm; go up – has passed'],
        ['door', 'door', 'Jelentsd a kapitánynak, hogy felértetek.', 'reach = elér. Most lett kész: have + 3. alak.', 'We have reached the surface'],
    ],
});
