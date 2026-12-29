// A1: The Snow Cabin. Ruhak, idojaras, utasitasok (do / don't), telefonszam, ora, can, present continuous.
// Lanc: cetli -> ruhak -> tuz -> kapcsolok -> radio (telefonszam hallas utan) -> telefon -> ebresztoora -> ajto.
import { buildRoom } from './builder.js';
import { hot } from './kit.js';
import * as P from './props.js';
const { box, dot, line, shape } = P.draw;

const jacket = (x, y, c, d) => shape(`M${x - 16} ${y}q16-10 32 0l26 24 8 92-18 3-8-66v92h-50v-92l-8 66-18-3 8-92Z`, c) + line(`M${x} ${y + 4}v138`, d, 3);
const bear = P.at(0, 0, 1, dot(-22, -104, 10, '#fff') + dot(22, -104, 10, '#fff') + dot(0, -84, 30, '#fff') + `<ellipse cx="0" cy="-20" rx="46" ry="44" fill="#fff"/>` + dot(-11, -90, 4, '#26313a') + dot(11, -90, 4, '#26313a') + `<ellipse cx="0" cy="-74" rx="9" ry="6" fill="#26313a"/>`);

const scene = () => `<svg class="esc-svg" viewBox="0 0 1200 700">${P.backdrop({ wall: '#8a5a38', wall2: '#a8744a', pattern: 'boards', mark: 'rgba(60,25,8,.4)', trim: '#5a311d', floor: '#7a4a2d', floor2: '#94603c', floorMark: 'rgba(40,18,6,.45)' })}
    ${P.rug(560, 622, 230, '#3d6a96', '#dfeaf5')}
    ${hot('door', 'door', P.door(46, { kind: 'wood', color: '#7a4629', dark: '#4b2a1a', out: 'snow' }))}
    ${hot('coats', 'clothes', box(240, 196, 150, 12, '#5a311d', 3) + P.off('dressed', jacket(275, 206, '#c0392b', '#8f2a20') + jacket(354, 206, '#3a6ea5', '#28507a')) + P.on('dressed', jacket(354, 206, '#3a6ea5', '#28507a')) + P.chest(318, 530, 150, '#9b6340', '#5b6670'))}
    ${hot('fire', 'fireplace', P.on('fire', P.glow(530, 470, 240) + P.fireplace(530, 532, 1.15)) + P.off('fire', P.fireplace(530, 532, 1.15, '#cfc6b4', false)) + line('M500 520h60M508 508h46', '#8a5a34', 11))}
    ${hot('clock', 'alarm clock', dot(478, 240, 9, '#c9d1d8') + dot(522, 240, 9, '#c9d1d8') + P.clock(500, 262, 24, 12, 0, '#c0392b'))}
    ${hot('window', 'window', P.windowAt(760, 330, 170, 170, 'snow', { curtain: '#c0392b' }) + P.on('call', `<g transform="translate(760 220)">${shape('M-34 0q0-18 30-18 26 0 30 18-2 12-26 12-30 0-34-12Z', '#e8622c')}${line('M20-6h42M-60-26h110M-2-26v8M58-14v14', '#26313a', 4)}</g>`))}
    ${hot('table', 'table', P.table(790, 540, 250, 120, '#a8683a', '#7a4629'))}
    ${hot('radio', 'radio', P.radio(730, 420, .95, '#2f7a55'))}${hot('phone', 'phone', P.phone(860, 420, .95))}
    ${hot('switches', 'switch box', box(930, 240, 86, 116, '#7d8894', 6) + box(940, 250, 66, 96, '#c9d1d8', 4) + [0, 1, 2].map(i => box(950, 262 + i * 27, 46, 17, '#4b5660', 8) + dot(960, 270 + i * 27, 7, '#e8b64c')).join(''))}
    ${hot('bed', 'bed', P.bed(1070, 560, 210, '#3d6a96', '#5a311d'))}
    ${hot('note', 'note', P.paper(1096, 480, .9))}
    ${hot('toy', 'toy bear', P.at(250, 660, .75, bear))}
    ${P.on('power', P.hanging(620, 90, .8, '#c0392b'))}</svg>`;

export default buildRoom({
    scene, voices: { Emma: 'f', Radio: 'm' }, rate: .85, ending: P.portrait(P.at(80, 142, 1.1, bear), '#5f7fa8'),
    start: 'Brrr! It is very cold in the cabin. There is a note on the bed.',
    intro: 'You are in the mountains. It is snowing and the wind is very strong. You find a small cabin and go in. But now there is a lot of snow behind the door, and you can’t open it!',
    words: ['snow', 'cold', 'warm', 'wind', 'gloves', 'scarf', 'boots', 'wood', 'fire', 'to wear', 'turn on|bekapcsol', 'helicopter'],
    vocab: 'emma|Emma (név)|EMÖ\n',
    items: { matches: ['matches', 'fuse', '#c0392b', 'A box of matches. You can make a fire!'] },
    notes: {
        note: { who: 'Emma', lines: ['Welcome to my cabin!', 'Are you cold? There are some clothes next to the door.', 'Put on five warm things. Then make a fire.', 'Don’t go out! It is dangerous.', 'Emma, mountain rescue'] },
        fire: { who: 'Emma', lines: ['HOW TO MAKE A FIRE', '1. Put some paper in the fireplace.', '2. Put small wood on the paper.', '3. Light the paper with a match.', '4. Wait five minutes. Then put on the big wood.'] },
        power: { who: 'Emma', lines: ['THE SWITCH BOX', 'Turn on the light.', 'Don’t turn on the TV. It is broken.', 'Turn on the radio.', 'Don’t touch the red switch!'] },
        radio: { who: 'Radio', lines: ['Good evening! This is Mountain Radio.', 'It is minus twelve degrees, and it is snowing.', 'Do you need help? Call mountain rescue.', 'The number is five, five, oh, eight.', 'I repeat: double five, oh, eight.'] },
        time: { who: 'Emma', lines: ['Our helicopter is coming at quarter to eight.', 'Set the alarm clock and don’t sleep!'] },
    },
    things: {
        note: [{ read: 'note', set: 'note', say: 'You can put on some warm clothes.' }],
        toy: [{ say: 'A small white bear. It isn’t cold!' }],
        bed: [{ say: 'The bed is warm, but don’t sleep now!' }],
        window: [{ if: 'time', say: 'The helicopter is here!' }, { if: 'call', say: 'You can see a small light in the sky. Is it a helicopter?' }, { say: 'It is snowing. You can’t see the road.' }],
        table: [{ say: 'There is a radio and a phone on the table.' }],
        coats: [{ if: 'dressed', say: 'You are wearing warm clothes now.' }, { if: '!note', say: 'There are a lot of clothes here.' },
            { play: { kind: 'choose', title: 'The clothes', text: 'Put on five warm things for the snow.', opts: ['a hat', 'gloves', 'a scarf', 'boots', 'a coat', 'sunglasses', 'a T-shirt', 'sandals', 'shorts'], ans: [0, 1, 2, 3, 4], cls: 'three', btn: 'Put them on', bad: 'Is that right for the snow? You need five warm things.' }, set: 'dressed', give: 'matches', read: 'fire', show: 'There is something in the coat: a box of matches and a card!', say: 'You are warm now. Make a fire!' }],
        fire: [{ if: 'fire', say: 'The fire is hot. That’s better!' }, { if: '!dressed', say: 'There is no fire. You haven’t got any matches.' },
            { play: { kind: 'order', title: 'The fireplace', text: 'Make a fire. What is first?', opts: [['big', 'put on the big wood'], ['paper', 'put in some paper'], ['wait', 'wait five minutes'], ['match', 'light the paper'], ['small', 'put small wood on the paper']], ans: ['paper', 'small', 'match', 'wait', 'big'], btn: 'Make the fire', bad: 'There is smoke, but there is no fire. Try again!' }, set: 'fire', drop: 'matches', read: 'power', show: 'The fire is burning! Now you can read the card on the wall.', say: 'It is warm. But there is no light and no radio.', why: 'Put…, light…, wait…: így adunk utasítást angolul. Csak az ige áll ott, személy (you) nélkül.' }],
        switches: [{ if: 'power', say: 'The light and the radio are on. Don’t touch the red one!' }, { if: '!fire', say: 'It is a box with four switches. It is too dark to read.' },
            { play: { kind: 'switches', title: 'The switch box', text: 'What can you turn on? Read Emma’s card.', items: ['light', 'TV', 'radio', 'the red switch'], on: [0, 2], start: [1], bad: 'Bzzz! No. What does Emma say?' }, set: 'power', say: 'The light is on, and the radio is talking!', show: 'Yes! The light and the radio are working.', why: 'Turn on = kapcsold be. Don’t turn on = NE kapcsold be. A tiltáshoz elég egy don’t az ige elé.' }],
        radio: [{ if: 'number', read: 'radio' }, { if: '!power', say: 'The radio isn’t working. There is no power.' },
            { play: { kind: 'code', title: 'Mountain Radio', text: 'Listen to the radio. What is the phone number?', listen: 'radio', ans: '5508', btn: 'Write the number', bad: 'No. Listen again.' }, set: 'number', read: 'radio', say: 'Now you have got the number. Use the phone!', why: 'Telefonszámban a nullát „oh”-nak mondják (óu), a double five pedig két ötöst jelent: 55.' }],
        phone: [{ if: 'call', read: 'time', say: 'The helicopter is coming at quarter to eight.' }, { if: '!number', say: 'You can use the phone, but who can you call? You need a number.' },
            { play: { kind: 'talk', title: 'Mountain rescue', text: 'Beep… beep…', turns: [
                ['Hello, this is Emma, mountain rescue. Where are you?', ['I’m in your cabin.', 'I’m from Hungary.', 'I’m fine, thank you.'], 0, 'Sorry, I don’t understand. Where ARE you now?'],
                ['Oh! What is the weather like?', ['I like the weather.', 'It is snowing.', 'It snow.'], 1, 'Sorry? Is it raining? Is it snowing?'],
                ['I see. What are you wearing?', ['I wear a hat every winter.', 'I am a coat and boots.', 'I’m wearing a coat and boots.'], 2, 'No, no. What are you wearing NOW?'],
                ['Good! Can you wait for us?', ['Yes, I can.', 'Yes, I am.', 'Yes, I like.'], 0, 'Sorry? Can you wait or not?'],
            ] }, set: 'call', read: 'time', say: 'Help is coming! Look at the alarm clock.', why: 'What are you wearing? = Mi van rajtad most? Ami éppen most történik: am / is / are + -ing. I’m wearing…, it is snowing.' }],
        clock: [{ if: 'time', say: 'Beep! Beep! It’s quarter to eight!' }, { if: '!call', say: 'An alarm clock. It isn’t right.' }, { play: { kind: 'clock', title: 'The alarm clock', text: 'The helicopter is coming at quarter to eight.', ans: [7, 45], bad: 'No. “Quarter TO eight” is before eight.' }, set: 'time', show: 'Beep, beep! The helicopter is here. People are moving the snow. You can open the door!', say: 'Go to the door!', why: 'quarter to eight = negyed óra MÚLVA nyolc, vagyis háromnegyed nyolc (7:45). A to azt mutatja, mi felé tartunk.' }],
        door: [{ if: '!time', say: 'There is a lot of snow behind the door. You can’t open it.' }, { play: { kind: 'pick', title: 'The door', text: 'Emma is at the door. She says: “Hello! How are you?” What do you say?', opts: [['fine', 'I’m fine now, thank you!'], ['wear', 'I’m wearing boots, thank you!'], ['cabin', 'It’s a cabin, thank you!']], ans: 'fine', bad: '“Sorry?” says Emma. “Are you OK?”' }, set: 'door', leave: '“Great! Come with me,” says Emma. You are flying home!' }],
    },
    steps: [
        ['note', 'note', 'Van egy üzenet az ágyon.', 'Koppints a papírra, és olvasd el.', 'A papír az ágyon van, jobb oldalt.'],
        ['dressed', 'coats', 'Öltözz fel melegen! A ruhák az ajtó mellett vannak.', 'gloves = kesztyű, scarf = sál, boots = csizma. A sandals (szandál) és a shorts (rövidnadrág) nem télre való.', 'hat, gloves, scarf, boots, coat'],
        ['fire', 'fire', 'Gyújts tüzet a kandallóban!', 'Előbb papír, rá apró fa (small wood), meggyújtod (light), vársz (wait), végül nagy fa.', 'paper, small wood, light, wait, big wood'],
        ['power', 'switches', 'A falon van egy kapcsolódoboz.', 'Turn on = kapcsold be, don’t = ne.', 'Csak a light és a radio legyen felkapcsolva.'],
        ['number', 'radio', 'A rádió működik. Hallgasd meg!', 'A „double five” két ötös, az „oh” nulla.', 'A szám: 5 5 0 8.'],
        ['call', 'phone', 'Hívd fel a hegyimentőket!', 'Arra válaszolj, amit most kérdez: hol vagy, milyen az idő, mi van rajtad most (-ing).', 'I’m in your cabin. – It is snowing. – I’m wearing a coat and boots. – Yes, I can.'],
        ['time', 'clock', 'Állítsd be az ébresztőórát a kandalló fölött.', 'quarter to eight = háromnegyed nyolc.', '7:45: az óra 7, a perc 45.'],
        ['door', 'door', 'Megjött a segítség, menj az ajtóhoz!', 'How are you? = Hogy vagy?', 'I’m fine now, thank you!'],
    ],
});
