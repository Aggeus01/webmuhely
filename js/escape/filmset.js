// B1: The Film Set. Kotoszavak, vonatkozo mellekmondat, -ed / -ing melleknevek, too / enough, szenvedo szerkezet.
// Lanc: forgatokonyv -> kellekek -> jelmezek -> csapo -> kamera -> jelenet -> rendezoi szek -> ajto.
import { buildRoom } from './builder.js';
import { hot } from './kit.js';
import * as P from './props.js';
const { box, dot, line, shape, words } = P.draw;

const DIRECTOR = { hair: 'long', hairColor: '#26190f', skin: '#c98a5a', clothes: '#3a3a4f', extra: { cap: '#c0392b', glasses: true } };
const spotLight = (x, y, flip = 1) => `<g transform="translate(${x} ${y}) scale(${flip} 1)">${line('M0 0v300M-40 300 0 230l40 70', '#26313a', 7)}${shape('M-34-40l56-20 10 56-56 20Z', '#37424c')}${shape('M22-60l26-8 14 70-30 8Z', '#ffe08a')}</g>`;
const scene = () => `<svg class="esc-svg" viewBox="0 0 1200 700">${P.backdrop({ wall: '#2b2b3b', wall2: '#3f3f55', trim: '#1a1a26', floor: '#6b6470', floor2: '#524c58', floorKind: 'plain' })}
    ${hot('door', 'studio door', P.door(46, { kind: 'steel', color: '#5b5f7a', dark: '#33364a', frame: '#14141e', out: 'city', sign: 'STUDIO 7' }))}
    ${box(430, 110, 430, 424, '#8fb8d6')}${dot(760, 180, 34, '#fff3c9')}${shape('M430 430q110-90 220-20t210-30v154H430Z', '#c98a5a')}
    ${shape('M470 534V330h150v204Z', '#a5703f')}${shape('M450 334l95-60 95 60Z', '#7a4629')}${box(520, 440, 46, 94, '#3b2413')}${words(545, 366, 26, '#fff3d6', 'SALOON')}${line('M430 110v424M860 110v424M420 110h450', '#e8d8b4', 9)}
    ${spotLight(400, 230)}${spotLight(890, 230, -1)}
    ${hot('props', 'props table', P.table(690, 600, 230, 100, '#8a5232', '#5e3420') + P.phone(620, 498, .6, '#26313a') + P.bottle(676, 498, .8) + dot(728, 478, 18, '#e8b64c') + P.lantern(774, 500, .7))}
    ${hot('costumes', 'costumes', line('M924 250h230M930 250v282M1148 250v282', '#7d8894', 7) + ['#c0392b', '#f0c25a', '#3c8d5a', '#7a4fa0'].map((c, i) => shape(`M${952 + i * 50} 262l14-10 14 10 14 130h-56Z`, c)).join(''))}
    ${hot('camera', 'camera', line('M330 560l-44 120M330 560l44 120M330 560v110', '#26313a', 8) + box(270, 490, 120, 70, '#26313a', 8) + dot(300, 474, 24, '#4b5660') + dot(350, 468, 30, '#4b5660') + shape('M390 506l40-14v66l-40-14Z', '#7d8894') + P.on('camera', dot(284, 506, 6, '#e0503c')))}
    ${hot('clapper', 'clapperboard', `<g transform="translate(560 640) rotate(-6)">${box(-60, -70, 120, 72, '#1a1a26', 4)}${shape('M-60-74l116-28 4 18-116 28Z', '#fff')}${line('M-40-76l12-16M-8-84l12-16M24-92l12-14', '#1a1a26', 9)}${words(0, -38, 15, '#fff', 'SCENE __')}${words(0, -14, 15, '#fff', 'TAKE __')}</g>`)}
    ${hot('chair', 'director’s chair', line('M930 660l90-70M1020 660l-90-70M928 590v-90M1022 590v-90', '#c98a1b', 9) + box(922, 580, 106, 20, '#c0392b') + box(922, 500, 106, 42, '#c0392b') + words(975, 527, 15, '#fff', 'DIRECTOR'))}
    ${hot('script', 'script', P.crate(1120, 660, 110, 80) + P.paper(1120, 580, 1))}
    ${hot('actor', 'actor', box(690, 330, 90, 110, 'transparent') + P.on('camera', P.person(735, 440, .85, { hair: 'short', clothes: '#7a4629', extra: { hat: '#5a3a22', scarf: true } })))}</svg>`;

export default buildRoom({
    scene, voices: { Director: 'f' }, rate: .92, ending: P.portrait(DIRECTOR, '#f0c25a'),
    start: 'The lights are still on, but the crew have gone home. There is a script on a box.',
    intro: 'You wanted to see how films are made, so you hid behind a camera. Unfortunately, everybody has left, and the studio door can only be opened when the last scene is finished. It looks like you will have to be the director!',
    words: ['script', 'scene', 'director', 'costume', 'props|kellékek', 'to invent', 'although', 'therefore|ezért', 'disappointed', 'exciting', 'bright enough|elég világos', 'to act'],
    vocab: 'props|kellékek|PROPSZ\ntake|felvétel (filmben); vesz, visz|TÉJK\nact|játszik, szerepel; cselekszik|EKT\nset|díszlet; beállít|SZET\nshoot|felvesz, forgat; lő|SÚT\ncut|vége, elég! (forgatáson); vág|KAT\nstudio|stúdió|SZTYÚDIÓU\n',
    items: { chalk: ['chalk', 'battery', '#e9e6da', 'White chalk. You can write on the clapperboard with it.'] },
    notes: {
        script: { who: 'Director', lines: ['THE LAST TRAIN – final scene', 'The film takes place in the year 1885.', 'Jack, who is a poor farmer, is waiting outside the saloon.', 'Rose, whose father owns the bank, is leaving town for ever.', 'He has to say something before she gets on the train!'] },
        people: { who: 'Director', lines: ['The costumes got mixed up! Here is what I remember:', 'The person who wears yellow has never been on a horse.', 'The green one belongs to the man whose job is to keep the town safe.', 'The purple one was made for a woman who is very rich.', 'The red one is for the boy who sells newspapers.'] },
        takes: { who: 'Director', lines: ['The last scene is number fourteen.', 'We tried it twice this afternoon.', 'The first time, Jack fell off his horse. The second time, Rose couldn’t stop laughing.', 'So the next one has to be perfect!'] },
        camera: { lines: ['NOTES FROM THE CAMERAMAN', 'Jack is too far away. We can’t see his eyes.', 'The picture isn’t bright enough.', 'The music is so loud that nobody can hear the actors.'] },
        end: { who: 'Director', lines: ['When the scene is over, the director says one short word.', 'It is the same word that you use for paper and scissors.', 'Everybody stops, and the door opens.'] },
    },
    things: {
        script: [{ if: 'script', read: 'script' }, { play: { kind: 'gaps', title: 'The script', text: 'Coffee has been spilled on the script. Which words are missing?', lines: ['Jack loves Rose, {but|so|because} he has never told her.', 'She is leaving today {because|although|so} her father wants her to live in the city.', '{Although|Because|But} it is very cold, Jack is waiting outside.', 'He hasn’t got any money, {so|because|although} he can’t buy a ticket.', 'He has to hurry, {or|so|because} he will lose her!'], bad: 'Is it a reason, a result, or something surprising?' }, set: 'script', read: 'script', say: 'The film takes place in 1885. Are the props all right?', why: 'because = mert (ok), so = ezért (következmény), although = bár (ellentét), or = különben. Az although után egész mondat jön.' }],
        props: [{ if: 'props', say: 'Everything on the table is from the right time now.' }, { if: '!script', say: 'There are lots of old things on the table. Some of them aren’t so old.' },
            { play: { kind: 'choose', title: 'The props table', text: 'The film takes place in 1885. Take away the four things that hadn’t been invented yet!', opts: ['a plastic bottle', 'a wristwatch with numbers that light up', 'a ballpoint pen', 'a credit card', 'an oil lamp', 'a pocket watch', 'a newspaper', 'a train ticket', 'a pair of glasses'], ans: [0, 1, 2, 3], cls: 'two', btn: 'Take them away', bad: 'Hm. Four things are too modern for 1885. Did they have plastic?' }, set: 'props', give: 'chalk', read: 'people', show: 'Much better! You find some chalk in a box, and a note about the costumes.', say: 'You’d better look at the costumes.' }],
        costumes: [{ if: 'costumes', say: 'The costumes are ready.' }, { if: '!props', say: 'Red, yellow, green and purple. Who are they for?' },
            { play: { kind: 'match', title: 'The costumes', text: 'Who wears which costume?', pairs: [['the red one', 'Billy, a boy who shouts “Morning paper!”'], ['the yellow one', 'Grace, who is afraid of horses'], ['the green one', 'Sam, the sheriff'], ['the purple one', 'Rose, whose father owns the bank']], bad: 'Read the director’s note again: WHO does what? WHOSE job or father is it?' }, set: 'costumes', read: 'takes', say: 'Now you need the number of the scene. Look at the clapperboard.', why: 'who = aki, whose = akinek a (valamije). the man whose job is… = az a férfi, akinek a munkája…' }],
        clapper: [{ if: 'clapper', say: 'Scene fourteen, take three.' }, { if: '!costumes', say: 'Somebody has cleaned the clapperboard. There are no numbers on it.' },
            { play: { kind: 'code', title: 'The clapperboard', text: 'Write the number of the scene and the number of the take.', ans: '143', btn: 'Write it', bad: 'How many times have they tried it? What comes next?' }, set: 'clapper', drop: 'chalk', read: 'camera', say: 'Scene fourteen, take three! Now check the camera.' }],
        camera: [{ if: 'camera', say: 'The camera is running!' }, { if: '!clapper', say: 'It’s a big old camera. You don’t know what to film yet.' },
            { play: { kind: 'dials', title: 'The camera', text: 'Something is wrong with the picture. What should you do?', rows: [['the camera', ['move it back', 'move it closer', 'leave it there'], 1], ['the lights', ['make them brighter', 'make them darker', 'turn them off'], 0], ['the music', ['turn it up', 'turn it down', 'leave it'], 1]], btn: 'Look at the picture', bad: 'It’s even worse now! Read the cameraman’s notes.' }, set: 'camera', show: 'The picture is perfect. Suddenly an actor walks in: “Sorry I’m late! Are we shooting?”', say: 'Jack is here! Practise the scene with him.', why: 'too far = túl messze, not bright enough = nem elég világos. Az enough a melléknév UTÁN áll: bright enough. turn down = lehalkít.' }],
        actor: [{ if: 'actor', say: '“Was I good?” asks the actor. “I’m so nervous!”' }, { if: '!camera', say: 'This is where the actor should stand.' },
            { play: { kind: 'talk', title: 'The last scene', text: 'The actor has forgotten his lines. Tell him what Jack should say.', turns: [
                ['Rose is getting on the train! What do I say?', ['Don’t go! There’s something I’ve never told you.', 'Have a nice trip. Bye.', 'You must to stay here.'], 0, 'Hm, that isn’t very romantic. Or it isn’t good English…'],
                ['She says: “It’s too late, Jack.” What now?', ['I have loved you since the day we met.', 'I love you since the day we met.', 'I loved you for next week.'], 0, 'Since the day… That needs a different tense, doesn’t it?'],
                ['She says: “But what would we live on?”', ['If we will work together, we’ll be fine.', 'If we work together, we’ll be fine.', 'If we worked together yesterday, we’re fine.'], 1, 'IF and WILL in the same half? Rose is going to leave!'],
            ] }, set: 'actor', show: 'The actor is crying. “That was so beautiful!” He gives you the director’s last notes.', say: 'There is one more thing to correct on the director’s chair.', why: 'I have loved you since… = azóta szeretlek (és most is): present perfect. Az if mellett jelen idő áll: If we work together, we’ll be fine.' }],
        chair: [{ if: 'chair', read: 'end' }, { if: '!actor', say: 'It’s the director’s chair. You’re the director now, but don’t sit down yet.' },
            { play: { kind: 'spot', title: 'The film poster', text: 'This text is for the poster. Find the four mistakes before it is printed!', lines: ['The most *excited>exciting* film of the year!', 'You will never be *boring>bored*!', 'It was *make>made* in only three weeks.', 'A story about a man *which>who* waited too long.'], bad: 'That word is fine. Look at the endings, for example.' }, set: 'chair', read: 'end', say: 'What does the director say when the scene is over?', why: '-ing: amilyen hatást kelt (an exciting film). -ed: amit te érzel (I am bored). Emberre who, tárgyra which. was made = készült.' }],
        door: [{ if: '!chair', say: 'The red light above the door is on: “Silence! We are filming.”' }, { play: { kind: 'word', title: 'The studio door', text: 'The scene is over. What do you shout?', ans: 'cut', btn: 'Shout it!', bad: 'Nobody stops. It’s a very short word: you do it with scissors.' }, set: 'door', leave: '“CUT! Thank you, everybody!” The red light goes out, and the door opens. What a film!' }],
    },
    steps: [
        ['script', 'script', 'A forgatókönyv egy ládán fekszik, jobb oldalt.', 'but = de, because = mert, although = bár, so = ezért, or = különben.', 'but, because, Although, so, or'],
        ['props', 'props', 'Nézd meg a kellékes asztalt! 1885-ben járunk.', 'Ami még nem létezett: műanyag (plastic), világító számos karóra, golyóstoll (ballpoint pen), bankkártya.', 'plastic bottle, wristwatch, ballpoint pen, credit card'],
        ['costumes', 'costumes', 'Kié melyik jelmez?', 'who = aki, whose = akinek a. A sárga még sosem ült lovon, a zöld vigyáz a városra.', 'red–Billy, yellow–Grace, green–Sam, purple–Rose'],
        ['clapper', 'clapper', 'Írd fel a csapóra a jelenet és a felvétel számát.', 'fourteen = 14. Kétszer (twice) már próbálták.', '14 és 3: 143'],
        ['camera', 'camera', 'Állítsd be a kamerát!', 'too far = túl messze, not bright enough = nem elég világos, too loud = túl hangos.', 'closer, brighter, turn it down'],
        ['actor', 'actor', 'Megjött a színész, segíts neki a szövegben!', 'since = óta: have loved. Az if mellett nincs will.', 'Don’t go!… – I have loved you since… – If we work together…'],
        ['chair', 'chair', 'A rendezői széken egy plakátszöveg van, hibákkal.', '-ing: amilyen a film, -ed: amit érzel. Emberre who.', 'excited, boring, make, which'],
        ['door', 'door', 'Mit kiált a rendező a jelenet végén?', 'Ollóval csinálod: vág.', 'cut'],
    ],
});
