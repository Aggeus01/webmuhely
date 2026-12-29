// Hallasfeladat-generator: szintenkent 100 rogzitett (lg-a1-001 ... lg-c1-100) es vegtelen sok veletlen feladat.
// Minden feladat helyzetsablonbol es veletlen adatokbol all (nevek, idopontok, arak, helyek), a vizsgakhoz hasonlo
// csapdakkal (a beszelo kijavitja magat, tobb szam hangzik el). Kerdestipusok:
//   { type: 'mc', q, o:[...], a: index } | { type: 'gap', q: 'Ár: ___', a: ['12.50', ...] } | { type: 'tf', q, a: true|false }
// Ugyanaz az id mindig ugyanazt a feladatot adja (haladas, hazi feladat igy mukodik).
import { capitalize } from '../util.js';

function Rng(seed) {
    let h = 1779033703 ^ seed.length;
    for (let i = 0; i < seed.length; i++) { h = Math.imul(h ^ seed.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
    let a = h >>> 0;
    const next = () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const R = {
        f: next,
        int: (lo, hi) => lo + Math.floor(next() * (hi - lo + 1)),
        pick: arr => arr[Math.floor(next() * arr.length)],
        picks: (arr, n) => { const b = [...arr]; const out = []; while (out.length < n && b.length) out.push(b.splice(Math.floor(next() * b.length), 1)[0]); return out; },
        shuffle: arr => R.picks(arr, arr.length),
    };
    return R;
}

// ---------- adatkeszlet ----------
const F = ['Anna', 'Emma', 'Sophie', 'Kate', 'Lucy', 'Mia', 'Hannah', 'Olivia', 'Grace', 'Laura', 'Rachel', 'Julia', 'Nora', 'Ella', 'Chloe', 'Megan'];
const M = ['Tom', 'Jack', 'Daniel', 'Peter', 'Sam', 'Ben', 'Mark', 'Oliver', 'Harry', 'James', 'Adam', 'David', 'Leo', 'Ryan', 'Chris', 'Luke'];
const SUR = [['Brown', 'B-R-O-W-N'], ['Clark', 'C-L-A-R-K'], ['Wilson', 'W-I-L-S-O-N'], ['Taylor', 'T-A-Y-L-O-R'], ['Morgan', 'M-O-R-G-A-N'], ['Hughes', 'H-U-G-H-E-S'], ['Price', 'P-R-I-C-E'], ['Turner', 'T-U-R-N-E-R'], ['Fisher', 'F-I-S-H-E-R'], ['Baker', 'B-A-K-E-R'], ['Kovacs', 'K-O-V-A-C-S'], ['Novak', 'N-O-V-A-K']];
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const CITIES = ['Oxford', 'Bristol', 'York', 'Leeds', 'Brighton', 'Cambridge', 'Bath', 'Manchester', 'Liverpool', 'Edinburgh', 'Cardiff', 'Norwich'];
const NUMW = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
const ORD = ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth', 'thirteenth', 'fourteenth', 'fifteenth', 'sixteenth', 'seventeenth', 'eighteenth', 'nineteenth', 'twentieth', 'twenty-first', 'twenty-second', 'twenty-third', 'twenty-fourth', 'twenty-fifth', 'twenty-sixth', 'twenty-seventh', 'twenty-eighth'];

const Hour = (h, m = 0) => `${h}:${String(m).padStart(2, '0')}`;
const SayTime = (h, m = 0) => m === 0 ? `${NUMW[h] || h} o'clock` : m === 30 ? `half past ${NUMW[h] || h}` : m === 15 ? `quarter past ${NUMW[h] || h}` : m === 45 ? `quarter to ${NUMW[h + 1] || h + 1}` : `${h} ${m}`;
const Money = (p) => Number.isInteger(p) ? String(p) : p.toFixed(2);
const SayMoney = (p) => { const pounds = Math.floor(p), pence = Math.round((p - pounds) * 100); return pence ? `${pounds} pounds ${pence}` : `${pounds} pounds`; };
const MoneyAns = p => { const s = Money(p); return [s, '£' + s, s.replace(/\.00$/, ''), s + ' pounds']; };
const TimeAns = (h, m) => { const s = Hour(h, m); const h12 = h > 12 ? h - 12 : h; return [s, Hour(h12, m), s.replace(':', '.'), Hour(h12, m).replace(':', '.'), m === 0 ? String(h12) : s, m === 0 ? `${h12} o'clock` : s, m === 0 ? `${h12}am` : s, m === 0 ? `${h12}pm` : s, m === 0 ? `${h12} pm` : s]; };
const Opts = (R, right, wrongs, n = 3) => { const o = R.shuffle([right, ...R.picks([...new Set(wrongs)].filter(w => w !== right), n - 1)]); return { o, a: o.indexOf(right) }; };

// ---------- helyzetsablonok szintenkent ----------
// mindegyik (R) => { title, topic, speakers: {nev: 'f'|'m'}, lines: [[nev, szoveg]], questions: [...] }
const T = {};

T.A1 = [
function Cafe(R) {
    const [c, w] = [R.pick(F), R.pick(M)];
    const drinks = [['a cup of tea', 2.2], ['a coffee', 2.5], ['a hot chocolate', 3], ['an orange juice', 2.8], ['a lemonade', 2.4]];
    const food = [['a cheese sandwich', 4.5], ['a piece of chocolate cake', 3.5], ['a tuna salad', 6], ['a bowl of tomato soup', 5], ['an apple pie', 3.2]];
    const d = R.pick(drinks), f = R.pick(food), other = R.pick(drinks.filter(x => x !== d));
    const size = R.pick(['small', 'large']);
    const sugar = R.f() < 0.5;
    const total = Math.round((d[1] + (size === 'large' ? 0.5 : 0) + f[1]) * 100) / 100;
    return { title: `In the café: ${c}'s order`, topic: 'Kávézó', speakers: { Waiter: 'm', [c]: 'f' },
        lines: [['Waiter', 'Hi there! What can I get you?'], [c, `Hello. Can I have ${other[0]}, please? Oh, no, sorry. ${capitalize(d[0])}, please.`], ['Waiter', `Small or large?`], [c, `${capitalize(size)}, please.`],
            ['Waiter', sugar ? 'Do you want sugar?' : 'Milk or sugar?'], [c, sugar ? 'Yes, one sugar, please.' : 'No, thank you. Nothing in it.'], ['Waiter', 'Anything to eat?'], [c, `Yes. ${capitalize(f[0])}, please.`],
            ['Waiter', `OK. That's ${SayMoney(total)}, please.`], [c, 'Here you are. Thank you!']],
        questions: [
            { type: 'mc', q: `What does ${c} drink?`, ...Opts(R, d[0], drinks.map(x => x[0])) },
            { type: 'mc', q: `What does she eat?`, ...Opts(R, f[0], food.map(x => x[0])) },
            { type: 'tf', q: `She wants a ${size} drink.`, a: true },
            { type: 'tf', q: `She wants sugar.`, a: sugar },
            { type: 'gap', q: 'How much does she pay? £___', a: MoneyAns(total) },
        ] };
},
function Spelling(R) {
    const [rec, cl] = [R.pick(F), R.pick(M)];
    const [sur, spell] = R.pick(SUR);
    const num = `0${R.int(7, 7)}${R.int(100, 999)} ${R.int(100, 999)} ${R.int(100, 999)}`;
    const age = R.int(19, 45);
    const city = R.pick(CITIES);
    const sayNum = num.split('').map(ch => ch === ' ' ? ',' : ch === '0' ? 'oh' : NUMW[Number(ch)]).join(' ').replace(/ , /g, ', ');
    return { title: `At the sports centre: ${cl} ${sur}`, topic: 'Bemutatkozás, adatok', speakers: { Receptionist: 'f', [cl]: 'm' },
        lines: [['Receptionist', 'Hello! Do you want to join the sports centre?'], [cl, 'Yes, please.'], ['Receptionist', 'OK. What\'s your first name?'], [cl, `${cl}.`],
            ['Receptionist', 'And your surname?'], [cl, `${sur}. That's ${spell.split('-').join(', ')}.`], ['Receptionist', 'How old are you?'], [cl, `I'm ${age}.`],
            ['Receptionist', 'Where do you live?'], [cl, `I live here in ${city}.`], ['Receptionist', 'And what\'s your phone number?'], [cl, `It's ${sayNum}.`], ['Receptionist', 'Great, thank you!']],
        questions: [
            { type: 'gap', q: 'Surname: ___', a: [sur] },
            { type: 'gap', q: 'Age: ___', a: [String(age)] },
            { type: 'mc', q: 'Where does he live?', ...Opts(R, city, CITIES) },
            { type: 'gap', q: 'Phone number: ___', a: [num, num.replace(/ /g, '')] },
        ] };
},
function Meeting(R) {
    const [a, b] = [R.pick(F), R.pick(M)];
    const i = R.int(0, 5), wrongDay = DAYS[i], day = DAYS[i + 1];
    const h = R.int(2, 8), m = R.pick([0, 30]);
    const place = R.pick([['the cinema', 'mozi'], ['the park', 'park'], ['the station', 'állomás'], ['the library', 'könyvtár'], ['the swimming pool', 'uszoda'], ['the bus stop', 'buszmegálló']]);
    const act = R.pick(['play tennis', 'see a film', 'go swimming', 'have a pizza', 'go shopping', 'study together']);
    return { title: `Let's meet on ${day}`, topic: 'Időpont, találkozó', speakers: { [a]: 'f', [b]: 'm' },
        lines: [[a, `Hi ${b}! Do you want to ${act} this week?`], [b, 'Yes, great idea! When?'], [a, `Are you free on ${wrongDay}?`], [b, `No, sorry, I work on ${wrongDay}. What about ${day}?`],
            [a, `${day} is fine. What time?`], [b, `At ${SayTime(h, m)}?`], [a, `OK. Where?`], [b, `Let's meet at ${place[0]}.`], [a, `Great. See you on ${day} at ${SayTime(h, m)}!`]],
        questions: [
            { type: 'mc', q: 'Which day do they meet?', ...Opts(R, day, [wrongDay, ...DAYS]) },
            { type: 'gap', q: 'Time: ___', a: TimeAns(h + 12, m).concat(TimeAns(h, m)) },
            { type: 'mc', q: 'Where do they meet?', ...Opts(R, place[0], ['the cinema', 'the park', 'the station', 'the library', 'the swimming pool', 'the bus stop']) },
            { type: 'tf', q: `${b} works on ${wrongDay}.`, a: true },
        ] };
},
function Family(R) {
    const sp = R.pick(F);
    const rel = R.pick([['brother', 'm', 'He', 'his'], ['sister', 'f', 'She', 'her'], ['cousin', 'm', 'He', 'his'], ['aunt', 'f', 'She', 'her']]);
    const name = rel[1] === 'f' ? R.pick(F.filter(x => x !== sp)) : R.pick(M);
    const age = R.int(8, 40), job = R.pick(['a teacher', 'a nurse', 'a student', 'a cook', 'a bus driver', 'a doctor', 'a shop assistant']);
    const city = R.pick(CITIES), pet = R.pick(['a cat', 'a dog', 'two rabbits', 'a parrot', 'three fish']);
    const like = R.pick(['football', 'music', 'books', 'dancing', 'video games', 'cooking']);
    return { title: `${sp}'s ${rel[0]}`, topic: 'Család', speakers: { [sp]: 'f' },
        lines: [[sp, `Hi, I'm ${sp}. This is a photo of my ${rel[0]}, ${name}.`], [sp, `${rel[2]} is ${age} years old.`], [sp, `${rel[2]} is ${job}.`], [sp, `${rel[2]} lives in ${city}, but I live in London.`],
            [sp, `${rel[2]} has got ${pet}.`], [sp, `${rel[2]} likes ${like}, but ${rel[2].toLowerCase()} doesn't like getting up early!`]],
        questions: [
            { type: 'gap', q: `${name} is ___ years old.`, a: [String(age)] },
            { type: 'mc', q: `What is ${rel[3]} job?`, ...Opts(R, job, ['a teacher', 'a nurse', 'a student', 'a cook', 'a bus driver', 'a doctor', 'a shop assistant']) },
            { type: 'mc', q: `Where does ${name} live?`, ...Opts(R, city, [...CITIES, 'London']) },
            { type: 'tf', q: `${sp} lives in ${city} too.`, a: false },
            { type: 'mc', q: `What pet has ${name} got?`, ...Opts(R, pet, ['a cat', 'a dog', 'two rabbits', 'a parrot', 'three fish']) },
        ] };
},
function Clothes(R) {
    const [cu, as] = [R.pick(F), R.pick(M)];
    const item = R.pick(['T-shirt', 'jumper', 'jacket', 'dress', 'shirt', 'scarf']);
    const cols = ['red', 'blue', 'green', 'black', 'white', 'yellow', 'grey'];
    const [c1, c2] = R.picks(cols, 2);
    const size = R.pick(['small', 'medium', 'large']);
    const p1 = R.pick([12, 15, 18, 20, 25, 29, 35]), p2 = p1 + R.pick([3, 5, 7]);
    return { title: `Buying a ${item}`, topic: 'Vásárlás', speakers: { Assistant: 'm', [cu]: 'f' },
        lines: [['Assistant', 'Can I help you?'], [cu, `Yes, I'm looking for a ${item}.`], ['Assistant', 'What colour?'], [cu, `${capitalize(c1)}, please.`],
            ['Assistant', 'What size?'], [cu, `${capitalize(size)}.`], ['Assistant', `Here you are. This one is ${SayMoney(p2)}.`], [cu, 'Hmm, that\'s expensive. Have you got a cheaper one?'],
            ['Assistant', `This ${c1} one is ${SayMoney(p1)}. And we have it in ${c2} too.`], [cu, `I like the ${c1} one. I'll take it!`]],
        questions: [
            { type: 'mc', q: `What colour ${item} does she buy?`, ...Opts(R, c1, cols) },
            { type: 'mc', q: 'What size?', ...Opts(R, size, ['small', 'medium', 'large']) },
            { type: 'gap', q: 'Price: £___', a: MoneyAns(p1) },
            { type: 'tf', q: `The first ${item} was too expensive for her.`, a: true },
        ] };
},
function Directions(R) {
    const [t, l] = [R.pick(F), R.pick(M)];
    const goal = R.pick(['the post office', 'the museum', 'the bank', 'the hospital', 'the train station', 'the supermarket']);
    const turn = R.pick(['left', 'right']), other = turn === 'left' ? 'right' : 'left';
    const at = R.pick(['the church', 'the traffic lights', 'the cinema', 'the big hotel', 'the park']);
    const next = R.pick(['a café', 'a bookshop', 'a pharmacy', 'a bakery', 'a school']);
    const mins = R.pick([2, 5, 10]);
    return { title: `Where is ${goal}?`, topic: 'Útbaigazítás', speakers: { [t]: 'f', [l]: 'm' },
        lines: [[t, `Excuse me, where is ${goal}, please?`], [l, `Go straight on. Then turn ${turn} at ${at}.`], [t, `Turn ${other}?`], [l, `No, ${turn}. Turn ${turn} at ${at}.`],
            [l, `${capitalize(goal)} is on the ${other}, next to ${next}.`], [t, 'Is it far?'], [l, `No, it's about ${NUMW[mins]} minutes on foot.`], [t, 'Thank you very much!']],
        questions: [
            { type: 'mc', q: `Where does she turn?`, ...Opts(R, `${turn} at ${at}`, [`${other} at ${at}`, `${turn} at the bank`, `${other} at the station`]) },
            { type: 'mc', q: `What is next to ${goal}?`, ...Opts(R, next, ['a café', 'a bookshop', 'a pharmacy', 'a bakery', 'a school']) },
            { type: 'gap', q: 'Walking time: ___ minutes', a: [String(mins), NUMW[mins]] },
        ] };
},
];

T.A2 = [
function Hotel(R) {
    const g = R.pick(M), r = R.pick(F);
    const nights = R.int(2, 4), arr = R.int(0, 4);
    const type = R.pick(['single', 'double', 'family']);
    const price = R.pick([65, 75, 85, 95, 110, 120]);
    const bf = R.f() < 0.5;
    const [sur, spell] = R.pick(SUR);
    return { title: `Booking a ${type} room`, topic: 'Szállás', speakers: { Receptionist: 'f', [g]: 'm' },
        lines: [['Receptionist', 'Good afternoon, Park Hotel. How can I help?'], [g, `Hello, I'd like to book a ${type} room, please.`], ['Receptionist', 'For which dates?'],
            [g, `From ${DAYS[arr]}, for ${NUMW[nights + 1]} nights. Sorry, no, for ${NUMW[nights]} nights.`], ['Receptionist', `So ${NUMW[nights]} nights from ${DAYS[arr]}. That's fine.`],
            [g, 'How much is it?'], ['Receptionist', `It's ${price} pounds a night.`], [g, 'Is breakfast included?'],
            ['Receptionist', bf ? 'Yes, breakfast is included.' : 'No, breakfast is twelve pounds extra.'], [g, 'OK. And is there parking?'], ['Receptionist', 'Yes, it\'s free for guests. Can I have your surname?'],
            [g, `${sur}. ${spell.split('-').join(', ')}.`], ['Receptionist', 'Thank you. See you on ' + DAYS[arr] + '!']],
        questions: [
            { type: 'mc', q: 'What kind of room does he book?', ...Opts(R, type, ['single', 'double', 'family']) },
            { type: 'gap', q: 'Number of nights: ___', a: [String(nights), NUMW[nights]] },
            { type: 'mc', q: 'When does he arrive?', ...Opts(R, DAYS[arr], DAYS) },
            { type: 'gap', q: 'Price per night: £___', a: MoneyAns(price) },
            { type: 'tf', q: 'Breakfast is included in the price.', a: bf },
            { type: 'gap', q: 'Surname: ___', a: [sur] },
        ] };
},
function TrainTicket(R) {
    const p = R.pick(F);
    const city = R.pick(CITIES);
    const ret = R.f() < 0.5;
    const h = R.int(8, 18), m = R.pick([5, 15, 20, 35, 40, 50]);
    const wrongH = h + 1;
    const plat = R.int(2, 12), price = R.pick([18.5, 24, 31.5, 42, 27.8]);
    return { title: `A ticket to ${city}`, topic: 'Közlekedés', speakers: { Clerk: 'm', [p]: 'f' },
        lines: [[p, `Hello. A ticket to ${city}, please.`], ['Clerk', 'Single or return?'], [p, ret ? 'Return, please. I\'m coming back tomorrow.' : 'Just a single, please.'],
            ['Clerk', `The next train is at ${h}:${String(m).padStart(2, '0')}.`], [p, `Not ${wrongH}:${String(m).padStart(2, '0')}?`], ['Clerk', `No, the ${wrongH}:${String(m).padStart(2, '0')} is cancelled today. The next one is at ${h}:${String(m).padStart(2, '0')}.`],
            [p, 'Which platform?'], ['Clerk', `Platform ${plat}.`], [p, 'How much is that?'], ['Clerk', `That's ${SayMoney(price)}.`], [p, 'Can I pay by card?'], ['Clerk', 'Of course.']],
        questions: [
            { type: 'mc', q: 'What ticket does she buy?', ...Opts(R, ret ? 'a return' : 'a single', ['a return', 'a single', 'a weekly pass']) },
            { type: 'gap', q: 'Train leaves at: ___', a: [`${h}:${String(m).padStart(2, '0')}`, `${h}.${String(m).padStart(2, '0')}`] },
            { type: 'gap', q: 'Platform: ___', a: [String(plat)] },
            { type: 'gap', q: 'Price: £___', a: MoneyAns(price) },
            { type: 'tf', q: `The ${wrongH}:${String(m).padStart(2, '0')} train is late.`, a: false },
        ] };
},
function Doctor(R) {
    const p = R.pick(M);
    const sym = R.pick([['a bad back', 'hátfájás'], ['a sore throat', 'torokfájás'], ['an earache', 'fülfájás'], ['a high temperature', 'láz'], ['a pain in my knee', 'térdfájdalom']]);
    const d1 = R.int(0, 4);
    const h = R.int(9, 16), m = R.pick([0, 15, 30, 45]);
    const doc = R.pick(['Dr Patel', 'Dr Green', 'Dr Evans', 'Dr Shaw', 'Dr Khan']);
    const since = R.pick(['two days', 'three days', 'a week', 'Saturday']);
    return { title: 'Making a doctor\'s appointment', topic: 'Egészség', speakers: { Receptionist: 'f', [p]: 'm' },
        lines: [['Receptionist', 'Riverside Medical Centre, good morning.'], [p, `Good morning. I'd like to see a doctor, please. I've got ${sym[0]}.`], ['Receptionist', 'How long have you had it?'], [p, `For ${since}.`],
            ['Receptionist', `Let me see. ${doc} can see you on ${DAYS[d1]} at ${SayTime(h > 12 ? h - 12 : h, m)}.`], [p, `${DAYS[d1]} is difficult. Is there anything on ${DAYS[d1 + 1]}?`],
            ['Receptionist', `Yes, ${DAYS[d1 + 1]} at the same time, with ${doc}.`], [p, 'Perfect.'], ['Receptionist', 'Please bring your medical card and arrive ten minutes early.']],
        questions: [
            { type: 'mc', q: 'What is the problem?', ...Opts(R, sym[0], ['a bad back', 'a sore throat', 'an earache', 'a high temperature', 'a pain in my knee']) },
            { type: 'mc', q: 'Which day is the appointment?', ...Opts(R, DAYS[d1 + 1], [DAYS[d1], DAYS[d1 + 2] || 'Sunday', 'Saturday']) },
            { type: 'gap', q: 'Doctor\'s name: Dr ___', a: [doc.replace('Dr ', '')] },
            { type: 'mc', q: 'What must he bring?', ...Opts(R, 'his medical card', ['his medical card', 'his passport', 'some money', 'a photo']) },
            { type: 'tf', q: 'He should arrive ten minutes early.', a: true },
        ] };
},
function Weather(R) {
    const city = R.pick(CITIES);
    const w = ['sunny', 'cloudy', 'rainy', 'windy', 'foggy', 'snowy'];
    const d = R.picks(DAYS.slice(0, 5), 3).sort((x, y) => DAYS.indexOf(x) - DAYS.indexOf(y));
    const ws = R.picks(w, 3), ts = [R.int(2, 24), R.int(2, 24), R.int(2, 24)];
    return { title: `Weather forecast for ${city}`, topic: 'Időjárás', speakers: { Presenter: R.pick(['f', 'm']) },
        lines: [['Presenter', `And now the weather for ${city} this week.`], ...d.map((day, i) => ['Presenter', `On ${day} it will be ${ws[i]}, with a temperature of ${ts[i]} degrees.`]),
            ['Presenter', `So, if you want to go for a walk, ${d[ws.indexOf('sunny') >= 0 ? ws.indexOf('sunny') : 0]} is the best day. Have a good week!`]],
        questions: d.map((day, i) => ({ type: 'mc', q: `What will the weather be like on ${day}?`, ...Opts(R, ws[i], w) })).concat([{ type: 'gap', q: `Temperature on ${d[1]}: ___ degrees`, a: [String(ts[1])] }]) };
},
function Lost(R) {
    const p = R.pick(F);
    const item = R.pick(['umbrella', 'bag', 'jacket', 'phone', 'wallet', 'scarf']);
    const col = R.pick(['blue', 'black', 'brown', 'red', 'green']), col2 = R.pick(['white', 'grey', 'yellow', 'pink']);
    const where = R.pick(['on the number 12 bus', 'in the station café', 'on the train from ' + R.pick(CITIES), 'in the park']);
    const inside = R.pick(['my keys', 'a book', 'my glasses', 'a photo of my family', 'some money']);
    const day = R.pick(DAYS);
    return { title: `Lost: a ${col} ${item}`, topic: 'Talált tárgyak', speakers: { Officer: 'm', [p]: 'f' },
        lines: [['Officer', 'Lost property office. Can I help you?'], [p, `Yes, I lost my ${item} ${where} on ${day}.`], ['Officer', 'What colour is it?'],
            [p, `It's ${col}. Well, ${col} with a small ${col2} line.`], ['Officer', 'Is there anything in it?'], [p, `Yes, ${inside}.`], ['Officer', `Let me check… Yes! We have a ${col} ${item} here.`], [p, 'Oh, thank goodness!'], ['Officer', 'You can collect it before six o\'clock. Bring your ID, please.']],
        questions: [
            { type: 'mc', q: 'What did she lose?', ...Opts(R, `a ${item}`, ['an umbrella', 'a bag', 'a jacket', 'a phone', 'a wallet', 'a scarf'].concat(`a ${item}`)) },
            { type: 'mc', q: 'What colour is it?', ...Opts(R, `${col} with a ${col2} line`, [`${col2} with a ${col} line`, `all ${col}`, `${col2}`]) },
            { type: 'mc', q: 'When did she lose it?', ...Opts(R, day, DAYS) },
            { type: 'tf', q: 'She must collect it before six o\'clock.', a: true },
            { type: 'mc', q: 'What must she bring?', ...Opts(R, 'her ID', ['her ID', 'a photo', 'some money', 'her keys']) },
        ] };
},
function Party(R) {
    const [a, b] = [R.pick(M), R.pick(F)];
    const ev = R.pick(['birthday party', 'barbecue', 'housewarming party', 'picnic']);
    const d = R.int(4, 6), h = R.int(6, 8);
    const bring = R.pick(['some drinks', 'a salad', 'some music', 'a cake', 'some chairs']);
    const addr = `${R.int(3, 88)} ${R.pick(['Park Road', 'Hill Street', 'Green Lane', 'Station Road', 'Church Street'])}`;
    return { title: `Invitation to a ${ev}`, topic: 'Meghívás', speakers: { [a]: 'm', [b]: 'f' },
        lines: [[a, `Hi ${b}! I'm having a ${ev} on ${DAYS[d]}. Can you come?`], [b, 'I\'d love to! What time does it start?'], [a, `At ${SayTime(h)} in the evening.`], [b, 'And where is it?'],
            [a, `At my new flat, ${addr}.`], [b, 'Shall I bring anything?'], [a, `Could you bring ${bring}?`], [b, `Sure. Can I bring my brother too?`], [a, 'Of course, the more the merrier!']],
        questions: [
            { type: 'mc', q: 'What is the event?', ...Opts(R, `a ${ev}`, ['a birthday party', 'a barbecue', 'a housewarming party', 'a picnic']) },
            { type: 'mc', q: 'Which day?', ...Opts(R, DAYS[d], DAYS) },
            { type: 'gap', q: 'Starts at: ___ pm', a: TimeAns(h + 12, 0).concat(TimeAns(h, 0)) },
            { type: 'gap', q: 'Address: ___', a: [addr, addr.toLowerCase()] },
            { type: 'mc', q: `What will ${b} bring?`, ...Opts(R, bring, ['some drinks', 'a salad', 'some music', 'a cake', 'some chairs']) },
        ] };
},
];

T.B1 = [
function Course(R) {
    const p = R.pick(M), s = R.pick(F);
    const course = R.pick(['photography', 'Spanish for beginners', 'Italian cooking', 'creative writing', 'first aid', 'web design']);
    const [d1, d2] = R.picks(['Monday', 'Tuesday', 'Wednesday', 'Thursday'], 2).sort((x, y) => DAYS.indexOf(x) - DAYS.indexOf(y));
    const wk = R.int(6, 12), fee = R.pick([85, 95, 120, 140, 160]), disc = R.pick([10, 15, 20]);
    const start = R.int(3, 28), mon = R.pick(MONTHS);
    const room = `${R.pick(['B', 'C', 'D'])}${R.int(10, 29)}`;
    const bring = R.pick(['a notebook', 'your own laptop', 'an apron', 'a camera']);
    return { title: `Joining a ${course} course`, topic: 'Tanfolyam', speakers: { Receptionist: 'f', [p]: 'm' },
        lines: [[p, `Hello, I'm phoning about the evening course in ${course}. Are there still any places?`], ['Receptionist', 'Yes, we\'ve got a few places left.'], [p, 'Great. When does it start?'],
            ['Receptionist', `On the ${ORD[start]} of ${mon}. It runs for ${wk} weeks, on ${d1} evenings.`], [p, `Only ${d1}? I thought it was ${d2} as well.`], ['Receptionist', `That was last year. Now it\'s only ${d1}, from seven to nine.`],
            [p, 'And how much does it cost?'], ['Receptionist', `It's ${fee} pounds, but students get a ${disc} percent discount.`], [p, 'I\'m not a student, unfortunately. Do I need to bring anything?'],
            ['Receptionist', `Yes, please bring ${bring}. Everything else is provided.`], [p, 'Which room is it in?'], ['Receptionist', `Room ${room}, on the second floor.`]],
        questions: [
            { type: 'gap', q: `Start date: ${'___'} ${mon}`, a: [String(start), ORD[start], `${start}th`, `${start}st`, `${start}nd`, `${start}rd`] },
            { type: 'gap', q: 'Length of course: ___ weeks', a: [String(wk), NUMW[wk] || String(wk)] },
            { type: 'mc', q: 'When are the classes?', ...Opts(R, `${d1} evenings`, [`${d2} evenings`, `${d1} and ${d2} evenings`, 'Saturday mornings']) },
            { type: 'gap', q: 'Full price: £___', a: MoneyAns(fee) },
            { type: 'tf', q: `${p} will get a discount.`, a: false },
            { type: 'gap', q: 'Room: ___', a: [room, room.toLowerCase()] },
            { type: 'mc', q: 'What should he bring?', ...Opts(R, bring, ['a notebook', 'your own laptop', 'an apron', 'a camera'].map(x => x)) },
        ] };
},
function Flat(R) {
    const t = R.pick(F), l = R.pick(M);
    const area = R.pick(['near the university', 'in the city centre', 'next to the park', 'close to the station']);
    const rooms = R.int(1, 3), rent = R.pick([650, 720, 800, 875, 950]), dep = rent * R.pick([1, 2]);
    const bills = R.f() < 0.5, pets = R.f() < 0.4;
    const avail = `${ORD[R.int(1, 28)]} of ${R.pick(MONTHS)}`;
    const neg = R.pick(['the kitchen is quite small', 'there is no lift and it\'s on the fourth floor', 'the bus stop is a ten-minute walk away', 'the street can be noisy at night']);
    return { title: 'Viewing a flat', topic: 'Lakás', speakers: { [t]: 'f', Landlord: 'm' },
        lines: [['Landlord', `So this is the flat. It's ${area}, as you know.`], [t, `It's lovely and bright. How many bedrooms are there?`], ['Landlord', `${capitalize(NUMW[rooms])}, and a living room.`],
            [t, 'And the rent is…?'], ['Landlord', `${rent} pounds a month. ${bills ? 'Bills are included.' : 'Bills are not included, I\'m afraid.'}`], [t, 'Is there a deposit?'],
            ['Landlord', `Yes, ${dep === rent ? 'one month\'s rent' : 'two months\' rent'}, so ${dep} pounds.`], [t, 'Can I keep a cat?'], ['Landlord', pets ? 'Yes, small pets are fine.' : 'Sorry, no pets are allowed.'],
            [t, 'Is there anything I should know?'], ['Landlord', `Well, to be honest, ${neg}.`], [t, 'When is it available?'], ['Landlord', `From the ${avail}.`]],
        questions: [
            { type: 'gap', q: 'Number of bedrooms: ___', a: [String(rooms), NUMW[rooms]] },
            { type: 'gap', q: 'Rent per month: £___', a: MoneyAns(rent) },
            { type: 'tf', q: 'Bills are included in the rent.', a: bills },
            { type: 'gap', q: 'Deposit: £___', a: MoneyAns(dep) },
            { type: 'tf', q: 'She can have a cat in the flat.', a: pets },
            { type: 'mc', q: 'What is the disadvantage of the flat?', ...Opts(R, neg, ['the kitchen is quite small', 'there is no lift and it\'s on the fourth floor', 'the bus stop is a ten-minute walk away', 'the street can be noisy at night']) },
        ] };
},
function Announce(R) {
    const flight = `${R.pick(['BA', 'FR', 'W6', 'LH'])} ${R.int(100, 999)}`;
    const city = R.pick(['Budapest', 'Madrid', 'Vienna', 'Rome', 'Lisbon', 'Prague', 'Athens']);
    const reason = R.pick(['bad weather', 'a technical problem', 'the late arrival of the aircraft', 'a strike by air traffic controllers']);
    const oldG = R.int(2, 20), newG = oldG + R.int(3, 15);
    const h = R.int(13, 20), m = R.pick([10, 25, 40, 55]);
    const v = R.pick([8, 10, 12, 15]);
    return { title: `Airport announcement: flight to ${city}`, topic: 'Repülőtér', speakers: { Announcer: R.pick(['f', 'm']) },
        lines: [['Announcer', `This is an announcement for passengers on flight ${flight} to ${city}.`], ['Announcer', `We regret to inform you that this flight has been delayed because of ${reason}.`],
            ['Announcer', `The new departure time is ${h}:${String(m).padStart(2, '0')}.`], ['Announcer', `Please note that the flight will now leave from gate ${newG}, not gate ${oldG}.`],
            ['Announcer', `Passengers can collect ${[8, 11, 18].includes(v) ? 'an' : 'a'} ${v}-pound food voucher from the information desk next to the main shop.`], ['Announcer', 'Please keep your boarding pass with you. We apologise for any inconvenience.']],
        questions: [
            { type: 'mc', q: 'Why is the flight delayed?', ...Opts(R, reason, ['bad weather', 'a technical problem', 'the late arrival of the aircraft', 'a strike by air traffic controllers']) },
            { type: 'gap', q: 'New departure time: ___', a: [`${h}:${String(m).padStart(2, '0')}`, `${h}.${String(m).padStart(2, '0')}`] },
            { type: 'gap', q: 'Gate: ___', a: [String(newG)] },
            { type: 'gap', q: 'Value of voucher: £___', a: MoneyAns(v) },
            { type: 'mc', q: 'Where can passengers get the voucher?', ...Opts(R, 'at the information desk', ['at the information desk', 'at the gate', 'at check-in', 'in the main shop']) },
        ] };
},
function JobCall(R) {
    const p = R.pick(F), m = R.pick(M);
    const job = R.pick(['waiter', 'receptionist', 'sales assistant', 'tour guide', 'warehouse assistant', 'swimming instructor']);
    const pay = R.pick([10.5, 11, 11.5, 12, 12.75, 13.2]);
    const hours = R.pick([16, 20, 24, 30]);
    const shift = R.pick(['weekends', 'evenings', 'early mornings', 'weekdays']);
    const day = R.pick(DAYS.slice(0, 5)), h = R.int(9, 15);
    const req = R.pick(['some experience with customers', 'a driving licence', 'good computer skills', 'a second language']);
    return { title: `Phoning about a ${job} job`, topic: 'Munka', speakers: { Manager: 'm', [p]: 'f' },
        lines: [[p, `Hello, I'm calling about the advert for a ${job}.`], ['Manager', 'Ah, yes. It\'s a part-time job, mainly ' + shift + '.'], [p, 'How many hours a week is it?'],
            ['Manager', `About ${hours}. Sometimes a few more in the summer.`], [p, 'And what\'s the pay?'], ['Manager', `${SayMoney(pay)} an hour, plus free meals at work.`], [p, 'Do I need any experience?'],
            ['Manager', `Not really, but you need ${req}. We give full training.`], [p, 'That sounds good. Could I come for an interview?'], ['Manager', `How about ${day} at ${SayTime(h > 12 ? h - 12 : h)}?`],
            [p, `${day}… Yes, that\'s fine.`], ['Manager', 'Great. Please bring a copy of your CV.']],
        questions: [
            { type: 'mc', q: 'When is the work mainly?', ...Opts(R, shift, ['weekends', 'evenings', 'early mornings', 'weekdays']) },
            { type: 'gap', q: 'Hours per week: about ___', a: [String(hours)] },
            { type: 'gap', q: 'Pay per hour: £___', a: MoneyAns(pay) },
            { type: 'mc', q: 'What does she need for the job?', ...Opts(R, req, ['some experience with customers', 'a driving licence', 'good computer skills', 'a second language']) },
            { type: 'mc', q: 'When is the interview?', ...Opts(R, day, DAYS) },
            { type: 'tf', q: 'She has to bring her CV.', a: true },
        ] };
},
function Complaint(R) {
    const c = R.pick(M);
    const prod = R.pick(['washing machine', 'laptop', 'coffee machine', 'vacuum cleaner', 'printer']);
    const prob = R.pick(['makes a very loud noise', 'stops working after ten minutes', 'doesn\'t switch on at all', 'leaks water onto the floor']);
    const ago = R.pick(['three weeks', 'a month', 'ten days', 'two months']);
    const sol = R.pick(['send an engineer to repair it', 'replace it with a new one', 'give a full refund']);
    const day = R.pick(DAYS.slice(0, 5));
    const ref = `${R.pick(['K', 'R', 'T'])}${R.int(1000, 9999)}`;
    return { title: `Complaining about a ${prod}`, topic: 'Panasz', speakers: { Agent: 'f', [c]: 'm' },
        lines: [['Agent', 'Customer services, how can I help?'], [c, `Hello. I bought a ${prod} from you ${ago} ago, and it ${prob}.`], ['Agent', 'I\'m sorry to hear that. Have you got your order number?'],
            [c, `Yes, it's ${ref.split('').join(' ')}.`], ['Agent', `Thank you. The ${prod} is still under guarantee, so we can ${sol}.`], [c, 'That would be great. When?'],
            ['Agent', `The earliest is ${day}. Is someone at home in the morning?`], [c, `Not in the morning, but after two o'clock, yes.`], ['Agent', `OK, ${day} afternoon then. You'll get a text message to confirm.`]],
        questions: [
            { type: 'mc', q: `What is wrong with the ${prod}?`, ...Opts(R, `It ${prob}.`, ['It makes a very loud noise.', 'It stops working after ten minutes.', 'It doesn\'t switch on at all.', 'It leaks water onto the floor.']) },
            { type: 'gap', q: 'Order number: ___', a: [ref, ref.toLowerCase()] },
            { type: 'mc', q: 'What will the company do?', ...Opts(R, sol, ['send an engineer to repair it', 'replace it with a new one', 'give a full refund']) },
            { type: 'tf', q: `Someone will be at home on ${day} morning.`, a: false },
            { type: 'mc', q: 'How will he get confirmation?', ...Opts(R, 'by text message', ['by text message', 'by email', 'by post', 'by phone call']) },
        ] };
},
function Tour(R) {
    const city = R.pick(['Bath', 'York', 'Edinburgh', 'Oxford', 'Canterbury', 'Chester']);
    const meet = R.pick(['in front of the cathedral', 'by the main fountain', 'at the old market cross', 'outside the town hall']);
    const h = R.int(9, 10), lunch = R.pick(['a traditional pub', 'a riverside café', 'a small Italian restaurant']);
    const back = R.int(4, 5), price = R.pick([25, 30, 35, 40]);
    const not = R.pick(['the castle', 'the art gallery', 'the old prison']);
    return { title: `Guided tour of ${city}`, topic: 'Városnézés', speakers: { Guide: R.pick(['f', 'm']) },
        lines: [['Guide', `Good evening, everyone, and welcome to ${city}. Let me tell you about tomorrow's tour.`], ['Guide', `We'll meet at ${SayTime(h, 30)} ${meet}. Please don't be late, because the bus can only wait five minutes.`],
            ['Guide', `In the morning we'll walk through the old town and visit the museum. Unfortunately, ${not} is closed for repairs this month, so we can't go there.`],
            ['Guide', `At one o'clock we'll have lunch at ${lunch}. Lunch is included in the price, but drinks are not.`], ['Guide', `In the afternoon you'll have free time for shopping, and we'll be back at the hotel at about ${NUMW[back]} o'clock.`],
            ['Guide', `If you haven't paid yet, the tour costs ${price} pounds. You can pay me tonight in cash or by card.`], ['Guide', 'And remember comfortable shoes. We\'ll walk quite a lot!']],
        questions: [
            { type: 'gap', q: 'Meeting time: ___', a: TimeAns(h, 30) },
            { type: 'mc', q: 'Where do they meet?', ...Opts(R, meet, ['in front of the cathedral', 'by the main fountain', 'at the old market cross', 'outside the town hall']) },
            { type: 'mc', q: 'What can\'t they visit?', ...Opts(R, not, ['the castle', 'the art gallery', 'the old prison', 'the museum']) },
            { type: 'tf', q: 'Drinks at lunch are included in the price.', a: false },
            { type: 'gap', q: 'Price of the tour: £___', a: MoneyAns(price) },
        ] };
},
];

const TOPICS_B = [
    { t: 'a new cycle lane network', k: 'kerékpárutak', field: 'transport', pro: 'it cuts traffic and makes the air cleaner', con: 'shop owners worry that customers can\'t park', person: 'a city councillor' },
    { t: 'a four-day working week trial', k: 'négynapos munkahét', field: 'work', pro: 'staff are less stressed and take fewer sick days', con: 'some clients complain that they can\'t reach anyone on Fridays', person: 'a company director' },
    { t: 'banning phones in schools', k: 'telefontilalom', field: 'education', pro: 'pupils concentrate better and talk to each other more', con: 'parents can\'t contact their children during the day', person: 'a head teacher' },
    { t: 'a community garden project', k: 'közösségi kert', field: 'environment', pro: 'neighbours meet and grow cheap, fresh vegetables', con: 'it needs a lot of volunteers to keep it going', person: 'a local volunteer' },
    { t: 'a new night bus service', k: 'éjszakai busz', field: 'transport', pro: 'young people get home safely and cheaply', con: 'people living on the route complain about noise', person: 'a transport manager' },
    { t: 'free museum entry on Sundays', k: 'ingyenes múzeum', field: 'culture', pro: 'families who never visited before are now coming', con: 'the rooms get very crowded and some objects are at risk', person: 'a museum director' },
    { t: 'a plastic-free supermarket', k: 'műanyagmentes bolt', field: 'environment', pro: 'customers produce much less rubbish', con: 'some products are more expensive than in normal shops', person: 'a shop owner' },
    { t: 'an online library service', k: 'online könyvtár', field: 'culture', pro: 'people can borrow e-books at any time of day', con: 'older readers find the app difficult to use', person: 'a librarian' },
];

T.B2 = [
function RadioInterview(R) {
    const tp = R.pick(TOPICS_B), host = R.pick(F), guest = R.pick(M);
    const yr = R.int(2019, 2025), pct = R.pick([12, 18, 23, 27, 31, 40]), cost = R.pick([1.2, 2.5, 3.8, 4.6]);
    const next = R.pick(['extend the project to two more districts', 'run a public survey in the autumn', 'apply for national funding next year', 'publish the full results online in spring']);
    return { title: `Radio interview: ${tp.t}`, topic: tp.k, speakers: { Host: 'f', [guest]: 'm' },
        lines: [['Host', `Today I'm talking to ${guest}, ${tp.person}, about ${tp.t}. ${guest}, when did it all start?`], [guest, `The first ideas came up a few years earlier, but we actually launched it in ${yr}.`],
            ['Host', 'And what has been the biggest benefit so far?'], [guest, `Without doubt, the main benefit is that ${tp.pro}. Our latest figures show an improvement of about ${pct} percent.`],
            ['Host', 'That sounds impressive. But it hasn\'t all been positive, has it?'], [guest, `No, of course not. The main criticism is that ${tp.con}. We take that seriously, and we\'re looking for solutions.`],
            ['Host', 'People also ask about the cost.'], [guest, `The total cost was around ${cost} million pounds. That's less than many people think, and most of it came from private sponsors, not from taxes.`],
            ['Host', 'What happens next?'], [guest, `Our plan is to ${next}. If it keeps working this well, I think other towns will follow.`]],
        questions: [
            { type: 'gap', q: 'Year the project started: ___', a: [String(yr)] },
            { type: 'gap', q: 'Improvement so far: about ___ percent', a: [String(pct), pct + '%'] },
            { type: 'mc', q: 'What is the main criticism?', ...Opts(R, capitalize(tp.con) + '.', TOPICS_B.map(x => capitalize(x.con) + '.')) },
            { type: 'tf', q: 'Most of the money came from taxes.', a: false },
            { type: 'gap', q: 'Total cost: £___ million', a: [String(cost)] },
            { type: 'mc', q: 'What is the next step?', ...Opts(R, `to ${next}`, ['to extend the project to two more districts', 'to run a public survey in the autumn', 'to apply for national funding next year', 'to publish the full results online in spring']) },
            { type: 'mc', q: `What is ${guest}'s overall attitude?`, ...Opts(R, 'positive but aware of the problems', ['positive but aware of the problems', 'completely negative', 'uninterested', 'uncertain whether it should continue']) },
        ] };
},
function Voicemail(R) {
    const from = R.pick(F), to = R.pick(M);
    const d1 = R.int(0, 3), d2 = d1 + 1;
    const h1 = R.int(9, 11), h2 = R.int(13, 16);
    const room1 = `${R.int(1, 5)}0${R.int(1, 9)}`, room2 = `${R.int(1, 5)}1${R.int(0, 9)}`;
    const client = R.pick(['the Swedish clients', 'the new suppliers', 'the bank\'s representatives', 'the architects']);
    const task = R.pick(['print twenty copies of the sales report', 'book a table for lunch afterwards', 'update the figures in the presentation', 'send the agenda to everyone by tonight']);
    const forget = R.pick(['the contract draft', 'the product samples', 'the budget spreadsheet', 'your laptop charger']);
    return { title: `Voicemail: the meeting has changed`, topic: 'Munkahelyi üzenet', speakers: { [from]: 'f' },
        lines: [[from, `Hi ${to}, it's ${from}. Sorry to leave a long message, but there are a few changes about the meeting with ${client}.`],
            [from, `It's no longer on ${DAYS[d1]} morning. They've asked to move it to ${DAYS[d2]}, and it'll start at ${SayTime(h2 - 12, 0)} in the afternoon instead of ${SayTime(h1, 0)}.`],
            [from, `Also, room ${room1.split('').join(' ')} is being decorated, so we'll be in room ${room2.split('').join(' ')} on the first floor. Actually, no, sorry, it's on the second floor.`],
            [from, `Could you ${task}? I'd do it myself, but I'm stuck at the airport until late.`], [from, `Oh, and please don't forget ${forget}. Last time we left it in the office and it was a bit embarrassing.`],
            [from, 'Call me back if anything\'s unclear. Thanks a lot!']],
        questions: [
            { type: 'mc', q: 'When is the meeting now?', ...Opts(R, `${DAYS[d2]} afternoon`, [`${DAYS[d1]} morning`, `${DAYS[d1]} afternoon`, `${DAYS[d2]} morning`]) },
            { type: 'gap', q: 'New start time: ___', a: TimeAns(h2, 0) },
            { type: 'gap', q: 'Room number: ___', a: [room2] },
            { type: 'mc', q: 'Which floor?', ...Opts(R, 'the second floor', ['the first floor', 'the second floor', 'the ground floor']) },
            { type: 'mc', q: `What does ${from} ask ${to} to do?`, ...Opts(R, `to ${task}`, ['to print twenty copies of the sales report', 'to book a table for lunch afterwards', 'to update the figures in the presentation', 'to send the agenda to everyone by tonight']) },
            { type: 'tf', q: `${from} is at the airport.`, a: true },
        ] };
},
function News(R) {
    const town = R.pick(CITIES);
    const ev = R.pick([['a fire broke out in a warehouse', 'fire', 'faulty electrical wiring'], ['heavy rain caused flooding in the town centre', 'flood', 'a blocked drainage system'], ['a large tree fell onto the main road', 'fallen tree', 'strong winds overnight'], ['a water pipe burst near the station', 'burst pipe', 'the age of the pipes']]);
    const h = R.int(1, 6), n = R.pick([40, 60, 120, 200, 350]), days = R.int(2, 5);
    const closed = R.pick(['the High Street', 'the ring road', 'the bridge over the river', 'two primary schools']);
    return { title: `Local news: ${town}`, topic: 'Hírek', speakers: { Reporter: R.pick(['f', 'm']) },
        lines: [['Reporter', `Good evening. Our top story tonight: early this morning, at around ${NUMW[h]} o'clock, ${ev[0]} in ${town}.`], ['Reporter', `Nobody was seriously hurt, but about ${n} people had to leave their homes for several hours.`],
            ['Reporter', `According to a spokesperson, the cause was probably ${ev[2]}, although an investigation is still going on.`], ['Reporter', `${capitalize(closed)} will remain closed for at least ${NUMW[days]} days, and drivers are advised to use alternative routes.`],
            ['Reporter', 'The council has opened a help centre in the sports hall, where residents can get information, hot food and a place to stay.'], ['Reporter', 'We\'ll bring you more news as soon as we have it.']],
        questions: [
            { type: 'mc', q: 'What happened?', ...Opts(R, `a ${ev[1]}`, ['a fire', 'a flood', 'a fallen tree', 'a burst pipe']) },
            { type: 'gap', q: 'Time it happened: about ___ am', a: [String(h), NUMW[h], `${h}:00`, `${h} o'clock`] },
            { type: 'gap', q: 'Number of people who left their homes: ___', a: [String(n)] },
            { type: 'mc', q: 'What was the probable cause?', ...Opts(R, ev[2], ['faulty electrical wiring', 'a blocked drainage system', 'strong winds overnight', 'the age of the pipes']) },
            { type: 'tf', q: 'The investigation has finished.', a: false },
            { type: 'mc', q: 'What is in the sports hall?', ...Opts(R, 'a help centre', ['a help centre', 'a hospital', 'a police station', 'a press office']) },
        ] };
},
function Tips(R) {
    const set = R.pick([
        ['sleeping better', ['keep the same bedtime, even at weekends', 'avoid screens for an hour before bed', 'keep your bedroom cool and dark'], 'drink coffee after lunch'],
        ['saving money', ['write down everything you spend for a month', 'cook in bigger batches and freeze meals', 'cancel subscriptions you rarely use'], 'go shopping when you are hungry'],
        ['learning a language', ['practise a little every day instead of a lot once a week', 'listen to podcasts on the way to work', 'learn whole phrases, not single words'], 'translate every word in your head'],
        ['working from home', ['get dressed as if you were going out', 'have a fixed place where you only work', 'take a proper lunch break away from the screen'], 'answer emails in bed'],
        ['reducing stress', ['go for a short walk outside every day', 'write down three good things each evening', 'say no to things you really don\'t have time for'], 'check the news every hour'],
    ]);
    const host = R.pick(M);
    const order = R.shuffle([0, 1, 2]);
    const ords = ['First of all', 'My second tip is to', 'And finally,'];
    return { title: `Podcast: three tips for ${set[0]}`, topic: 'Tanácsok', speakers: { [host]: 'm' },
        lines: [[host, `Welcome back to the show! Today's topic is ${set[0]}, and I've got three simple tips for you.`],
            [host, `${ords[0]}, ${set[1][order[0]]}. It sounds obvious, but most people don't do it.`], [host, `${ords[1]} ${set[1][order[1]]}. I started doing this myself last year, and the difference was huge.`],
            [host, `${ords[2]} ${set[1][order[2]]}. This one takes some practice.`], [host, `And one thing you should definitely not do: ${set[2]}. Trust me, it never helps.`], [host, 'That\'s all for today. See you next week!']],
        questions: [
            { type: 'mc', q: 'What is the first tip?', ...Opts(R, set[1][order[0]], set[1].concat(set[2])) },
            { type: 'mc', q: 'Which tip did the speaker try himself?', ...Opts(R, set[1][order[1]], set[1]) },
            { type: 'mc', q: 'What should you NOT do?', ...Opts(R, set[2], set[1].concat(set[2])) },
            { type: 'tf', q: 'The speaker says the last tip is easy from the start.', a: false },
        ] };
},
];

const TOPICS_C = [
    { t: 'urban rooftop farming', claim: 'rooftop farms could supply around a tenth of a large city\'s vegetables', stat: 10, critic: 'the energy needed for lighting and pumping water can cancel out the environmental benefits', concl: 'it works best as a complement to traditional farming, not a replacement' },
    { t: 'the effects of remote work on productivity', claim: 'productivity rose in most studies during the first year of remote work', stat: 13, critic: 'many of those studies relied on employees rating their own performance', concl: 'hybrid arrangements seem to offer the most reliable gains' },
    { t: 'short-term holiday rentals in city centres', claim: 'in some districts, almost a quarter of all flats are now rented to tourists', stat: 24, critic: 'local residents are being priced out of the neighbourhoods they grew up in', concl: 'cities need clear limits rather than outright bans' },
    { t: 'the four-hour attention span myth', claim: 'the popular idea that our attention spans are shrinking is based on very weak evidence', stat: 8, critic: 'what has changed is not our ability to focus but the number of distractions competing for it', concl: 'we should redesign environments, rather than blame individuals' },
    { t: 'plastic recycling', claim: 'only a small fraction of plastic ever collected has actually been recycled', stat: 9, critic: 'recycling schemes may give consumers a false sense that the problem is being solved', concl: 'reducing production matters far more than improving recycling rates' },
    { t: 'language learning in early childhood', claim: 'children who start a second language before the age of seven often reach a more native-like accent', stat: 7, critic: 'older learners usually make faster progress in grammar and vocabulary at first', concl: 'motivation and quality of input matter more than age alone' },
];

T.C1 = [
function Lecture(R) {
    const tp = R.pick(TOPICS_C), lec = R.pick(['Dr Morgan', 'Professor Hale', 'Dr Okafor', 'Professor Lindqvist']);
    const yr = R.int(2015, 2024);
    const g = R.pick(['f', 'm']);
    return { title: `Lecture: ${tp.t}`, topic: 'Előadás', speakers: { [lec.replace(/ /g, '_')]: g },
        lines: [[lec.replace(/ /g, '_'), `Good morning. Today I'd like to look at ${tp.t}, a topic that tends to generate more heat than light.`],
            [lec.replace(/ /g, '_'), `Let's start with the headline claim, which you'll have seen quoted widely: ${tp.claim}. A frequently cited study from ${yr} put the figure at roughly ${tp.stat} percent.`],
            [lec.replace(/ /g, '_'), `Now, I'm not suggesting that figure is wrong as such. But it's worth asking how it was arrived at, and what was left out.`],
            [lec.replace(/ /g, '_'), `The strongest objection, and I think it's a fair one, is that ${tp.critic}.`],
            [lec.replace(/ /g, '_'), 'Supporters tend to respond that early results are always messy, and that the picture will improve as methods mature. That may well be true, but it is, for now, an assumption rather than a finding.'],
            [lec.replace(/ /g, '_'), `So where does that leave us? My own view, for what it's worth, is that ${tp.concl}.`],
            [lec.replace(/ /g, '_'), 'For next week, please read the two articles on the reading list, and come prepared to argue the opposite of what you actually believe.']],
        questions: [
            { type: 'gap', q: 'Year of the frequently cited study: ___', a: [String(yr)] },
            { type: 'gap', q: 'Figure from the study: about ___ percent', a: [String(tp.stat), tp.stat + '%'] },
            { type: 'mc', q: 'What is the lecturer\'s attitude to the headline figure?', ...Opts(R, 'It may be accurate, but the method should be questioned.', ['It may be accurate, but the method should be questioned.', 'It is clearly false.', 'It is the most reliable figure available.', 'It is irrelevant to the topic.']) },
            { type: 'mc', q: 'What is the strongest objection mentioned?', ...Opts(R, capitalize(tp.critic) + '.', TOPICS_C.map(x => capitalize(x.critic) + '.')) },
            { type: 'tf', q: 'The lecturer accepts that the situation will definitely improve as methods mature.', a: false },
            { type: 'mc', q: 'What is the lecturer\'s conclusion?', ...Opts(R, capitalize(tp.concl) + '.', TOPICS_C.map(x => capitalize(x.concl) + '.')) },
            { type: 'mc', q: 'What must students do for next week?', ...Opts(R, 'read two articles and prepare to argue the opposite view', ['read two articles and prepare to argue the opposite view', 'write an essay on the topic', 'conduct a small study', 'summarise the lecture']) },
        ] };
},
function Panel(R) {
    const tp = R.pick(TOPICS_C), a = R.pick(F), b = R.pick(M);
    return { title: `Panel discussion: ${tp.t}`, topic: 'Vita', speakers: { Chair: 'm', [a]: 'f', [b]: 'm' },
        lines: [['Chair', `Our topic tonight is ${tp.t}. ${a}, you've been fairly enthusiastic about it.`], [a, `I have, yes. The evidence suggests that ${tp.claim}, and that's not something we can afford to ignore.`],
            ['Chair', `${b}, you're less convinced.`], [b, `I'd put it more strongly than that. My concern is that ${tp.critic}. And that tends to get lost in the excitement.`],
            [a, 'With respect, nobody is claiming it\'s a magic solution. But dismissing it because it isn\'t perfect seems rather short-sighted.'],
            [b, 'I\'m not dismissing it. I\'m saying we should be honest about the trade-offs before we pour public money into it.'],
            ['Chair', 'Is there anything you two actually agree on?'], [a, `Probably that ${tp.concl}.`], [b, 'I could live with that. Though I suspect we\'d disagree on the details.']],
        questions: [
            { type: 'mc', q: `What is ${a}'s position?`, ...Opts(R, 'She supports it and thinks the evidence is important.', ['She supports it and thinks the evidence is important.', 'She thinks it is a magic solution.', 'She is completely against it.', 'She has no clear opinion.']) },
            { type: 'mc', q: `What is ${b}'s main concern?`, ...Opts(R, capitalize(tp.critic) + '.', TOPICS_C.map(x => capitalize(x.critic) + '.')) },
            { type: 'tf', q: `${b} says the idea should be rejected completely.`, a: false },
            { type: 'mc', q: `What does ${b} want before spending public money?`, ...Opts(R, 'an honest discussion of the trade-offs', ['an honest discussion of the trade-offs', 'a public vote', 'more private investment', 'a ban on the project']) },
            { type: 'mc', q: 'How does the discussion end?', ...Opts(R, 'They find limited agreement but expect to disagree on details.', ['They find limited agreement but expect to disagree on details.', 'They agree on everything.', 'One of them leaves angrily.', 'The chair decides who is right.']) },
        ] };
},
function Negotiation(R) {
    const a = R.pick(F), b = R.pick(M);
    const units = R.pick([500, 800, 1200, 2000]), price = R.pick([14, 18, 22, 27]), disc = R.pick([5, 8, 10, 12]), got = disc - R.pick([2, 3]);
    const weeks = R.int(3, 6), pen = R.pick([2, 3, 5]);
    return { title: 'Negotiating a supply deal', topic: 'Üzleti tárgyalás', speakers: { [a]: 'f', [b]: 'm' },
        lines: [[a, `Thanks for coming in, ${b}. We'd like to order ${units} units, but at ${price} pounds each, the price is a sticking point.`], [b, `I understand. For an order of that size, we could go down by ${got} percent.`],
            [a, `We were hoping for something closer to ${disc} percent, to be honest.`], [b, `${capitalize(NUMW[disc] || String(disc))} percent would be very difficult for us. Unless, of course, you could commit to a second order within the year.`],
            [a, 'That might be possible, but I can\'t promise it today. What about delivery?'], [b, `Our standard delivery time is ${weeks} weeks.`],
            [a, `${capitalize(NUMW[weeks])} weeks is fine, but we\'d need a penalty clause. If it\'s late, a ${pen} percent reduction per week.`], [b, `That\'s reasonable. So, ${got} percent off now, and we revisit the discount if you place a second order?`],
            [a, 'Agreed in principle. I\'ll need to run it past our finance director before we sign anything.']],
        questions: [
            { type: 'gap', q: 'Number of units: ___', a: [String(units)] },
            { type: 'gap', q: 'Original price per unit: £___', a: MoneyAns(price) },
            { type: 'gap', q: 'Discount agreed now: ___ percent', a: [String(got), got + '%'] },
            { type: 'mc', q: `What would make ${b} offer a bigger discount?`, ...Opts(R, 'a commitment to a second order', ['a commitment to a second order', 'faster payment', 'a longer delivery time', 'a smaller order']) },
            { type: 'gap', q: 'Penalty for late delivery: ___ percent per week', a: [String(pen), pen + '%'] },
            { type: 'tf', q: `${a} signs the contract at the end of the meeting.`, a: false },
        ] };
},
];

export const LG_PER_LEVEL = 100;

// egy feladatsor tobb reszbol all, mint a vizsgan (A1: 1, A2-B1: 2, B2-C1: 3 resz), igy a hossz a szinttel no
const PARTS = { A1: 1, A2: 2, B1: 2, B2: 3, C1: 3 };

// szint + sorszam (1..) -> feladat; n > 100 vagy salt: vegtelen (veletlen) feladat
export function makeListening(level, n, salt = '') {
    const id = `lg-${level.toLowerCase()}-${String(n).padStart(3, '0')}${salt ? '-' + salt : ''}`;
    const R = Rng(id);
    const gens = T[level];
    const k = PARTS[level];
    const parts = [];
    for (let i = 0; i < k; i++) parts.push(gens[(n - 1 + i) % gens.length](R));
    const speakers = {}, lines = [], questions = [];
    parts.forEach((p, i) => {
        Object.assign(speakers, p.speakers);
        if (k > 1) lines.push(['_part', `Part ${i + 1}. ${p.title}`]);
        lines.push(...p.lines);
        p.questions.forEach(q => questions.push({ ...(q.type === 'gap' ? { ...q, a: [...new Set(q.a.map(String))] } : q), part: k > 1 ? i + 1 : 0 }));
    });
    const title = k > 1 ? `${level} ${salt ? 'véletlen feladatsor' : 'feladatsor ' + n}: ${parts.map(p => p.topic).join(', ')}` : parts[0].title;
    return { id, level, generated: true, n, title, topic: parts.map(p => p.topic).join(' · '), speakers, lines, questions, partTitles: parts.map(p => p.title) };
}

export function listeningGenById(id) {
    const m = /^lg-(a1|a2|b1|b2|c1)-(\d+)(?:-(\w+))?$/.exec(String(id));
    return m ? makeListening(m[1].toUpperCase(), Number(m[2]), m[3] || '') : null;
}

export function randomListening(level) {
    const n = 1 + Math.floor(Math.random() * 9999);
    return makeListening(level, n, Math.random().toString(36).slice(2, 7));
}
