// Vegtelen, szabalyalapu feladatok a nem igeidos nyelvtani temakhoz (to be, nevelok, some/any, fokozas, modbeli igek...).
// Minden fuggveny egy feladatot ad: { type: 'choice'|'fill'|'order', q, a, options?, hint?, keep? }.
// Atalakitos feladatnal a kerdes "Írd át" -tal kezdodik (a tanfolyam ez alapjan sorolja be).
import { capitalize, randomItem, shuffle } from '../util.js';
export const Ch = (q, right, wrongs, hint) => ({ type: 'choice', q, options: shuffle([right, ...[...new Set(wrongs)].filter(w => w !== right).slice(0, 3)]), a: right, hint });
export const Fill = (q, a, hint) => ({ type: 'fill', q, a: Array.isArray(a) ? a : [a], hint });
// atalakitas: a valasz pont nelkul is jo
export const Tr = (q, answers, hint) => ({ type: 'fill', q: 'Írd át: ' + q, a: answers.flatMap(x => [x, x.replace(/[.?!]$/, '')]), hint, long: true });
const PROPER = new Set(['I', 'Anna', 'Tom', 'Peter', 'Kate', 'Mr', 'Brown', 'Budapest', 'London', 'Paris', 'Hungary', 'Hungarian', 'English', 'Monday', 'Mondays', 'Sunday', 'Friday', 'July', 'May', 'Christmas', 'Easter', 'Spain', 'Italy', 'Rome', 'Vienna']);
export const Ord = (q, sentence, hint) => ({ type: 'order', q: q ? 'Rakd sorba: ' + q : 'Rakd sorba a szavakat!', a: [sentence], keep: sentence.replace(/[.?!,]/g, '').split(' ').filter(w => PROPER.has(w)), hint });
const Neg = (t) => t.replace(/\b(is|are|was|were|has|have|can|must|does|do|did) not\b/g, (m, v) => ({ is: "isn't", are: "aren't", was: "wasn't", were: "weren't", has: "hasn't", have: "haven't", can: "can't", must: "mustn't", does: "doesn't", do: "don't", did: "didn't" })[v]);

// ---------- to be ----------
const BE_S = [['I', 'am', 'was', 1], ['you', 'are', 'were', 0], ['he', 'is', 'was', 1], ['she', 'is', 'was', 1], ['it', 'is', 'was', 1], ['we', 'are', 'were', 0], ['they', 'are', 'were', 0],
    ['Anna', 'is', 'was', 1], ['Tom', 'is', 'was', 1], ['my parents', 'are', 'were', 0], ['the children', 'are', 'were', 0], ['my sister', 'is', 'was', 1], ['our teacher', 'is', 'was', 1]];
const BE_C = ['tired', 'hungry', 'at home', 'happy', 'late', 'ready', 'in the garden', 'at work', 'from Hungary', 'busy', 'cold', 'in London', 'at school', 'very nice', 'right', 'ill'];
const BE_ONE = ['a teacher', 'a doctor', 'a student', 'my friend'], BE_MANY = ['teachers', 'doctors', 'students', 'my friends'];
const BE_PAST_T = ['yesterday', 'last night', 'on Monday', 'last week'];
function Be() {
    const [s, pres, past, one] = randomItem(BE_S);
    const isPast = Math.random() < 0.3;
    const v = isPast ? past : pres;
    const c = Math.random() < 0.25 ? randomItem(one ? BE_ONE : BE_MANY) : randomItem(BE_C);
    const t = isPast && !/^(a |my |teachers|doctors|students)/.test(c) ? ' ' + randomItem(BE_PAST_T) : '';
    const S = capitalize(s);
    const text = `${S} ${v} ${c}${t}.`;
    const neg = `${S} ${v} not ${c}${t}.`, negC = s === 'I' && !isPast ? `I'm not ${c}${t}.` : Neg(neg);
    const q = `${capitalize(v)} ${s === 'I' ? 'I' : s} ${c}${t}?`;
    const k = randomItem(['fill', 'fill', 'choice', 'neg', 'q', 'order']);
    const hint = isPast ? 'I/he/she/it → was, you/we/they → were' : 'I → am, he/she/it → is, you/we/they → are';
    if (k === 'fill') return Fill(`${S} ___ ${c}${t}.`, [v], hint);
    if (k === 'choice') return Ch('Melyik a helyes?', text, [`${S} ${c}${t}.`, `${S} ${v === 'am' ? 'is' : v === 'is' ? 'are' : v === 'are' ? 'is' : v === 'was' ? 'were' : 'was'} ${c}${t}.`, `${S} be ${c}${t}.`], hint);
    if (k === 'neg') return Tr(`tedd tagadóvá: „${text}”`, [neg, negC], 'am/is/are/was/were + not');
    if (k === 'q') return Tr(`tedd kérdővé: „${text}”`, [q], 'a be ige az alany elé kerül');
    return Ord('', Math.random() < 0.5 ? text : q, hint);
}

// ---------- this/that, birtokos ----------
const DEM = [['ez', 'this', 1], ['az', 'that', 1], ['ezek', 'these', 0], ['azok', 'those', 0]];
const DEM_N = [['book', 'books'], ['car', 'cars'], ['house', 'houses'], ['dog', 'dogs'], ['shoe', 'shoes'], ['apple', 'apples'], ['bag', 'bags'], ['flower', 'flowers'], ['key', 'keys'], ['phone', 'phones']];
const DEM_A = ['new', 'old', 'expensive', 'red', 'nice', 'mine', 'cheap', 'big'];
const OWN = [['Tom', 'his'], ['Anna', 'her'], ['my parents', 'their'], ['we', 'our'], ['I', 'my'], ['you', 'your'], ['the cat', 'its'], ['my brother', 'his'], ['the children', 'their'], ['Kate', 'her']];
const OWN_N = ['car', 'bike', 'house', 'dog', 'teacher', 'phone', 'garden', 'room', 'name', 'bag'];
function This() {
    const k = randomItem(['dem', 'dem', 'own', 'own', 'gen', 'choice', 'order']);
    if (k === 'dem' || (k === 'choice' && Math.random() < 0.5)) {
        const [hu, en, sg] = randomItem(DEM), [n1, n2] = randomItem(DEM_N), a = randomItem(DEM_A);
        const text = `${capitalize(en)} ${sg ? n1 : n2} ${sg ? 'is' : 'are'} ${a}.`;
        if (k === 'choice') return Ch(`Melyik a helyes? (${hu})`, text, DEM.filter(d => d[1] !== en).map(d => `${capitalize(d[1])} ${sg ? n1 : n2} ${sg ? 'is' : 'are'} ${a}.`), 'this/that + egyes szám, these/those + többes szám');
        return Fill(`___ ${sg ? n1 : n2} ${sg ? 'is' : 'are'} ${a}. (${hu})`, [capitalize(en), en], 'this = ez, that = az, these = ezek, those = azok');
    }
    if (k === 'gen') {
        const who = randomItem(['Peter', 'Anna', 'my sister', 'Tom', 'the teacher']), n = randomItem(OWN_N);
        return Fill(`This is ___ (${who}) ${n}.`, [`${who}'s`], 'birtokos -s: Peter\'s car = Péter autója');
    }
    const [who, pos] = randomItem(OWN), n = randomItem(OWN_N);
    const verb = ['I', 'you', 'we', 'my parents', 'the children'].includes(who) ? 'have' : 'has';
    const text = `${capitalize(who)} ${verb} a ${n}. ${capitalize(pos)} ${n} is ${randomItem(['new', 'old', 'nice', 'big', 'small'])}.`;
    if (k === 'order') return Ord('', `${capitalize(pos)} ${n} is ${randomItem(['new', 'old', 'nice', 'big'])}.`, 'birtokos névmás + főnév');
    if (k === 'choice') return Ch('Melyik a helyes?', text, OWN.map(o => o[1]).filter(p => p !== pos).map(p => `${capitalize(who)} ${verb} a ${n}. ${capitalize(p)} ${n} is ${text.split(' is ')[1]}`), 'he → his, she → her, it → its, they → their');
    return Fill(`${capitalize(who)} ${verb} a ${n}. ___ ${n} is new.`, [capitalize(pos), pos], 'my, your, his, her, its, our, their');
}

// ---------- have got ----------
const HG_S = [['I', 'have'], ['you', 'have'], ['he', 'has'], ['she', 'has'], ['we', 'have'], ['they', 'have'], ['Anna', 'has'], ['Tom', 'has'], ['my parents', 'have'], ['my sister', 'has']];
const HG_O = ['a dog', 'two brothers', 'a new car', 'blue eyes', 'a big garden', 'a headache', 'a lot of friends', 'a cold', 'long hair', 'three children', 'a flat in the city', 'an old bike'];
function HaveGot() {
    const [s, h] = randomItem(HG_S), o = randomItem(HG_O), S = capitalize(s);
    const text = `${S} ${h} got ${o}.`;
    const k = randomItem(['fill', 'choice', 'neg', 'q', 'short', 'order']);
    if (k === 'fill') return Fill(`${S} ___ got ${o}.`, [h, h === 'have' && s !== 'you' && s !== 'they' && s !== 'we' && s !== 'my parents' ? "'ve" : h], 'I/you/we/they have got, he/she/it has got');
    if (k === 'choice') return Ch('Melyik a helyes?', text, [`${S} ${h === 'has' ? 'have' : 'has'} got ${o}.`, `${S} got ${o}.`, `${S} ${h} get ${o}.`]);
    if (k === 'neg') return Tr(`tedd tagadóvá: „${text}”`, [`${S} ${h} not got ${o}.`, Neg(`${S} ${h} not got ${o}.`)], "haven't got / hasn't got");
    if (k === 'q') return Tr(`tedd kérdővé: „${text}”`, [`${capitalize(h)} ${s} got ${o}?`], 'Have/Has + alany + got?');
    if (k === 'short') { const p = { I: 'you', you: 'I' }[s] || ['he', 'Tom', 'my sister'].includes(s) ? ({ I: 'you', you: 'I' }[s] || (['Tom'].includes(s) ? 'he' : s === 'Anna' ? 'she' : s === 'my sister' ? 'she' : s)) : s === 'my parents' ? 'they' : s; const H = { I: 'have', you: 'have' }[p] || h; return Fill(`${capitalize(h)} ${s === 'I' ? 'you' : s} got ${o}? – Yes, ${p === 'you' ? 'I' : p} ___.`, [p === 'you' ? 'have' : H], 'rövid válasz: Yes, I have. / No, he hasn\'t.'); }
    return Ord('', Math.random() < 0.5 ? text : `${capitalize(h)} ${s} got ${o}?`);
}

// ---------- nevelok ----------
const ART_N = [['apple', 'an'], ['umbrella', 'an'], ['hour', 'an'], ['egg', 'an'], ['orange', 'an'], ['idea', 'an'], ['old car', 'an'], ['email', 'an'], ['honest man', 'an'], ['interesting book', 'an'],
    ['university', 'a'], ['car', 'a'], ['house', 'a'], ['European country', 'a'], ['uniform', 'a'], ['dog', 'a'], ['big flat', 'a'], ['one-way ticket', 'a'], ['useful tip', 'a'], ['banana', 'a']];
const ART_THE = [['___ sun is very hot today.', 'The'], ['Can you close ___ door, please?', 'the'], ['I saw a film yesterday. ___ film was great.', 'The'], ['Where is ___ station?', 'the'], ['We went to ___ cinema on Friday.', 'the'], ['___ moon is beautiful tonight.', 'The'], ['She plays ___ piano.', 'the'], ['He lives in ___ United States.', 'the'], ['What is ___ capital of Italy?', 'the'], ['It is ___ best restaurant in town.', 'the']];
const ART_ZERO = [['I love ___ music.', '–'], ['___ dogs are friendly animals.', '–'], ['She goes to work by ___ bus.', '–'], ['We have ___ breakfast at seven.', '–'], ['He speaks ___ English very well.', '–'], ['I go to ___ bed at eleven.', '–'], ['___ life is beautiful.', '–'], ['They live in ___ Budapest.', '–'], ['I drink ___ coffee every morning.', '–'], ['___ Monday is my busy day.', '–']];
const ART_JOB = ['doctor', 'teacher', 'engineer', 'nurse', 'architect', 'actor', 'artist', 'driver'];
function Articles() {
    const k = randomItem(['an', 'an', 'the', 'zero', 'job']);
    const opts = ['a', 'an', 'the', '–'];
    const hint = 'a + mássalhangzó hang, an + magánhangzó hang; the = az az egy bizonyos; – = általánosságban nincs névelő';
    if (k === 'an') { const [n, a] = randomItem(ART_N); return Math.random() < 0.6 ? Ch(`I have got ___ ${n}.`, a, ['a', 'an', 'the'].filter(x => x !== a), hint) : Fill(`It's ___ ${n}.`, [a], hint); }
    if (k === 'job') { const j = randomItem(ART_JOB); const a = /^[aeiou]/.test(j) ? 'an' : 'a'; return Fill(`My sister is ___ ${j}.`, [a], 'foglalkozás előtt kell a/an: She is a doctor.'); }
    const [q, a] = randomItem(k === 'the' ? ART_THE : ART_ZERO);
    return { type: 'choice', q, options: opts, a: opts.includes(a) ? a : a.toLowerCase(), hint };
}

// ---------- some/any/much/many ----------
const UNC = ['milk', 'bread', 'money', 'time', 'water', 'cheese', 'information', 'sugar', 'coffee', 'rice'];
const CNT = ['apples', 'eggs', 'friends', 'books', 'chairs', 'tomatoes', 'questions', 'students', 'cars', 'bottles'];
const PLACE_OF = { milk: 'in the fridge', bread: 'in the kitchen', money: 'in my wallet', time: 'before the train leaves', water: 'in the bottle', cheese: 'in the fridge', information: 'on the website', sugar: 'in my coffee', coffee: 'in the cup', rice: 'in the cupboard',
    apples: 'in the bag', eggs: 'in the fridge', friends: 'at the party', books: 'on the shelf', chairs: 'in the room', tomatoes: 'in the fridge', questions: 'in the test', students: 'in the classroom', cars: 'in the street', bottles: 'on the table' };
function SomeAny() {
    const k = randomItem(['pos', 'neg', 'q', 'offer', 'how', 'lot']);
    const u = Math.random() < 0.5, n = u ? randomItem(UNC) : randomItem(CNT), be = u ? 'is' : 'are';
    const O = ['some', 'any', 'much', 'many'];
    const hint = 'some: állító + kínálás; any: tagadó + kérdő; much: megszámlálhatatlan; many: megszámlálható';
    if (k === 'pos') return { type: 'choice', q: `There ${be} ___ ${n} ${PLACE_OF[n] || 'on the table'}.`, options: ['some', 'any', 'much'], a: 'some', hint };
    if (k === 'neg') return { type: 'choice', q: `There ${be}n't ___ ${n} ${PLACE_OF[n] || 'in the fridge'}.`, options: ['some', 'any', u ? 'many' : 'much'], a: 'any', hint };
    if (k === 'q') return Fill(`${capitalize(be)} there ___ ${n} left?`, ['any'], hint);
    if (k === 'offer') return Fill(`Would you like ___ ${u ? n : randomItem(['biscuits', 'grapes', 'sandwiches'])}?`, ['some'], 'kínálásnál és kérésnél some: Would you like some tea?');
    if (k === 'how') return { type: 'choice', q: `How ___ ${n} do you need?`, options: O.slice(2), a: u ? 'much' : 'many', hint };
    return Fill(`We haven't got ___ ${n}. (sok, tagadó)`, [u ? 'much' : 'many', 'a lot of'], hint);
}

// ---------- can, felszolitas ----------
const CAN_S = [['I'], ['you'], ['he'], ['she'], ['we'], ['they'], ['my brother'], ['Anna']];
const CAN_V = ['swim', 'drive a car', 'play the piano', 'speak German', 'cook', 'ride a bike', 'ski', 'sing', 'read music', 'type fast'];
const IMP = [['Nyisd ki az ablakot!', 'Open the window.'], ['Ülj le!', 'Sit down.'], ['Gyere ide!', 'Come here.'], ['Ne nyúlj hozzá!', "Don't touch it."], ['Ne késs el!', "Don't be late."], ['Csukd be az ajtót!', 'Close the door.'], ['Figyelj!', 'Listen.'], ['Ne beszélj!', "Don't talk."], ['Hívj fel holnap!', 'Call me tomorrow.'], ['Ne felejtsd el!', "Don't forget."]];
function Can() {
    const k = randomItem(['fill', 'neg', 'q', 'choice', 'imp', 'order']);
    const [s] = randomItem(CAN_S), v = randomItem(CAN_V), S = capitalize(s);
    if (k === 'imp') { const [hu, en] = randomItem(IMP); return Math.random() < 0.5 ? Fill(`Angolul: „${hu}”`, [en, en.replace('.', '!'), en.replace('.', '')], "felszólítás: az ige alapalakja; tiltás: Don't + ige") : Ord(`„${hu}”`, en); }
    if (k === 'fill') return Fill(`${S} ___ ${v}. (tud)`, ['can'], 'can + alapalak, minden személyben ugyanaz');
    if (k === 'neg') return Tr(`tedd tagadóvá: „${S} can ${v}.”`, [`${S} can't ${v}.`, `${S} cannot ${v}.`, `${S} can not ${v}.`], "can't = cannot");
    if (k === 'q') return Tr(`tedd kérdővé: „${S} can ${v}.”`, [`Can ${s === 'I' ? 'I' : s} ${v}?`], 'Can + alany + alapalak?');
    if (k === 'choice') return Ch('Melyik a helyes?', `${S} can ${v}.`, [`${S} can to ${v}.`, `${S} cans ${v}.`, `${S} can ${v.replace(/^(\w+)/, '$1s')}.`], 'can után nincs to, és nincs -s');
    return Ord('', `Can ${s === 'I' ? 'I' : s} ${v}?`);
}

// ---------- in, on, at ----------
const PREP = [['The meeting starts ___ 9 o\'clock.', 'at'], ['I never work ___ night.', 'at'], ['We visit our grandparents ___ Christmas.', 'at'], ['What do you do ___ the weekend?', 'at'], ['My birthday is ___ 5 May.', 'on'], ['The shop is closed ___ Sundays.', 'on'],
    ['We met ___ my birthday.', 'on'], ['I see her ___ Monday morning.', 'on'], ['She was born ___ 1998.', 'in'], ['It often rains ___ November.', 'in'], ['We go skiing ___ winter.', 'in'], ['I get up early ___ the morning.', 'in'],
    ['The keys are ___ the table.', 'on'], ['There is a picture ___ the wall.', 'on'], ['My sister lives ___ Budapest.', 'in'], ['The milk is ___ the fridge.', 'in'], ['I\'ll wait for you ___ the station.', 'at'], ['She is ___ work now.', 'at'],
    ['The children are ___ school.', 'at'], ['We stayed ___ home last night.', 'at'], ['There is a cat ___ the box.', 'in'], ['I read it ___ a newspaper.', 'in'], ['He is sitting ___ the bus.', 'on'], ['Turn left ___ the corner.', 'at'],
    ['They live ___ the third floor.', 'on'], ['I\'ll be back ___ ten minutes.', 'in'], ['We arrived ___ the airport late.', 'at'], ['She works ___ a big hospital.', 'in'], ['The film is ___ TV tonight.', 'on'], ['There were many people ___ the party.', 'at']];
function Prep() {
    const [q, a] = randomItem(PREP);
    const hint = 'at: pont, időpont, intézmény; on: nap, dátum, felület; in: hónap, év, évszak, belül, város';
    return Math.random() < 0.5 ? { type: 'choice', q, options: ['in', 'on', 'at'], a, hint } : Fill(q, [a], hint);
}

// ---------- fokozas ----------
const ADJ = [['tall', 'taller', 'the tallest'], ['cheap', 'cheaper', 'the cheapest'], ['old', 'older', 'the oldest'], ['fast', 'faster', 'the fastest'], ['big', 'bigger', 'the biggest'], ['hot', 'hotter', 'the hottest'], ['thin', 'thinner', 'the thinnest'],
    ['happy', 'happier', 'the happiest'], ['easy', 'easier', 'the easiest'], ['busy', 'busier', 'the busiest'], ['nice', 'nicer', 'the nicest'], ['large', 'larger', 'the largest'], ['expensive', 'more expensive', 'the most expensive'],
    ['beautiful', 'more beautiful', 'the most beautiful'], ['interesting', 'more interesting', 'the most interesting'], ['difficult', 'more difficult', 'the most difficult'], ['comfortable', 'more comfortable', 'the most comfortable'],
    ['good', 'better', 'the best'], ['bad', 'worse', 'the worst'], ['far', 'further', 'the furthest'], ['modern', 'more modern', 'the most modern'], ['quiet', 'quieter', 'the quietest'], ['young', 'younger', 'the youngest']];
// [alany, amihez hasonlitjuk, hozza illo melleknevek]
const CMP_PAIR = [['My car', 'yours', ['old', 'fast', 'big', 'cheap', 'expensive', 'good', 'bad', 'modern', 'comfortable', 'nice']],
    ['This hotel', 'the other one', ['cheap', 'expensive', 'big', 'quiet', 'busy', 'modern', 'comfortable', 'nice', 'good', 'bad', 'old']],
    ['Budapest', 'my town', ['big', 'old', 'busy', 'beautiful', 'expensive', 'interesting', 'modern']],
    ['Today', 'yesterday', ['hot', 'busy', 'nice', 'bad', 'good', 'quiet']],
    ['The new flat', 'the old one', ['big', 'large', 'cheap', 'expensive', 'modern', 'quiet', 'comfortable', 'nice']],
    ['My brother', 'me', ['tall', 'old', 'young', 'thin', 'happy', 'busy', 'fast']],
    ['This exam', 'the last one', ['easy', 'difficult', 'bad', 'good', 'interesting']]];
// felsofok: [fonev, hol, illo melleknevek]
const SUP = [['building', 'in the city', ['tall', 'old', 'modern', 'beautiful']], ['student', 'in our class', ['tall', 'young', 'good', 'busy', 'happy']],
    ['restaurant', 'in the city', ['cheap', 'expensive', 'good', 'busy', 'nice']], ['day', 'of the year', ['hot', 'busy', 'happy', 'bad', 'good']],
    ['person', 'in my family', ['old', 'young', 'tall', 'happy', 'busy']], ['phone', 'in the shop', ['cheap', 'expensive', 'good', 'modern', 'fast']],
    ['film', 'of the year', ['good', 'bad', 'interesting', 'beautiful']]];
const AdjOf = (b) => ADJ.find(x => x[0] === b);
function Comp() {
    const [x, y, adjs] = randomItem(CMP_PAIR);
    const [b, c] = AdjOf(randomItem(adjs));
    const k = randomItem(['cmp', 'cmp', 'sup', 'choice', 'as', 'order']);
    const hint = 'rövid: -er / the -est; hosszú: more / the most; rendhagyó: good-better-best, bad-worse-worst';
    if (k === 'cmp') return Fill(`${x} is ___ (${b}) than ${y}.`, [c], hint);
    if (k === 'sup') { const [noun, where, sa] = randomItem(SUP); const A = AdjOf(randomItem(sa)); return Fill(`This is ___ (${A[0]}) ${noun} ${where}.`, [A[2]], hint); }
    if (k === 'as') return Fill(`${x} is as ___ (${b}) as ${y}.`, [b], 'as + alapfok + as = ugyanolyan');
    const wrong = c.startsWith('more') ? [`${x} is ${b}er than ${y}.`, `${x} is more ${b} that ${y}.`] : [`${x} is more ${c} than ${y}.`, `${x} is ${c} that ${y}.`, `${x} is more ${b} than ${y}.`];
    if (k === 'order') return Ord('', `${x} is ${c} than ${y}.`, hint);
    return Ch('Melyik a helyes?', `${x} is ${c} than ${y}.`, wrong, hint);
}

// ---------- must / have to ----------
const MUST = [['You ___ smoke in the hospital. (tilos)', "mustn't"], ['You ___ bring food, there will be plenty. (nem kell)', "don't have to"], ['Nurses ___ wear a uniform at work. (kötelező nekik)', 'have to'], ['She ___ get up at five every day for her job.', 'has to'],
    ['I ___ remember to call my mum tonight! (magamnak)', 'must'], ['Yesterday I ___ work until ten.', 'had to'], ['Students ___ use their phones during the exam. (tilos)', "mustn't"], ['He ___ wear a tie, his office is relaxed. (nem kell)', "doesn't have to"],
    ['You ___ see this film, it\'s brilliant! (erős tanács)', 'must'], ['We ___ pay for the tickets, they were free. (nem kellett)', "didn't have to"], ['Do you ___ work on Saturdays?', 'have to'], ['You ___ touch the paintings in the museum. (tilos)', "mustn't"],
    ['My son ___ wear glasses for reading.', 'has to'], ['You ___ be eighteen to vote in Hungary.', 'have to', 'must'], ['I ___ finish this report by Friday.', 'have to', 'must'], ['Last year we ___ move to a new flat.', 'had to'],
    ['You ___ cross the road when the light is red. (tilos)', "mustn't"], ['Tomorrow is Sunday, so I ___ get up early. (nem kell)', "don't have to"]];
function Must() {
    const [q, ...a] = randomItem(MUST);
    const opts = ['must', "mustn't", 'have to', 'has to', "don't have to", "doesn't have to", 'had to', "didn't have to"];
    const hint = "mustn't = tilos; don't have to = nem kell (nem kötelező); múltban: had to";
    if (Math.random() < 0.55) return { type: 'choice', q, options: shuffle([a[0], ...shuffle(opts.filter(o => !a.includes(o))).slice(0, 3)]), a: a[0], hint };
    return Fill(q, a.flatMap(x => [x, x.replace("n't", ' not').replace('do not', 'do not')]), hint);
}

// ---------- kotoszavak ----------
const LINK = [['It was raining', 'we went for a walk', 'contrast'], ['I was tired', 'I went to bed early', 'result'], ['She didn\'t come', 'she was ill', 'reason'], ['He is rich', 'he isn\'t happy', 'contrast'], ['The bus was late', 'I missed the meeting', 'result'],
    ['We stayed at home', 'the weather was terrible', 'reason'], ['I studied a lot', 'I failed the exam', 'contrast'], ['It was cold', 'I put on a coat', 'result'], ['He was hungry', 'he made a sandwich', 'result'], ['I like him', 'he is always honest', 'reason'],
    ['The flat is small', 'it is very cosy', 'contrast'], ['She practised every day', 'she won the competition', 'result'], ['I called you', 'I needed help', 'reason'], ['The film was long', 'it was very exciting', 'contrast'], ['The shop was closed', 'we went home', 'result']];
function Linking() {
    const [a, b, rel] = randomItem(LINK);
    const k = randomItem(['choice', 'choice', 'fill', 'although', 'order']);
    const W = { contrast: 'but', result: 'so', reason: 'because' }[rel];
    const hint = 'but = de; so = ezért; because = mert; although = bár, habár (a mondat elején is állhat)';
    if (k === 'although' && rel === 'contrast') return Fill(`___ ${a.toLowerCase()}, ${b}.`, ['Although', 'Even though', 'Though'], hint);
    if (k === 'fill') return Fill(`${a}, ___ ${b}.`, [W], hint);
    if (k === 'order') return Ord('', `${a} ${W} ${b}.`, hint);
    return { type: 'choice', q: `${a} ___ ${b}.`, options: ['but', 'so', 'because', 'or'], a: W, hint };
}

// ---------- to vagy for ----------
const PURP = [['went to the shop', 'buy some milk', 'some milk'], ['called the hotel', 'book a room', 'a room'], ['went to the bakery', 'get some bread', 'bread'], ['came to Budapest', 'study medicine', 'a medical course'], ['saved money', 'buy a car', 'a new car'],
    ['went out', 'get some fresh air', 'a walk'], ['went to the doctor', 'get a prescription', 'a check-up'], ['stopped at the café', 'have a coffee', 'a coffee'], ['went to the library', 'borrow a book', 'some books'], ['came home early', 'watch the match', 'dinner']];
const SUBJ3 = ['I', 'She', 'We', 'Tom', 'They', 'My father'];
function ToFor() {
    const [act, verb, noun] = randomItem(PURP), s = randomItem(SUBJ3);
    const useTo = Math.random() < 0.5;
    const q = `${s} ${act} ___ ${useTo ? verb : noun}.`;
    const hint = 'cél igével: to + ige (to buy); cél főnévvel: for + főnév (for a coffee). Nem: for to buy!';
    return Math.random() < 0.6 ? { type: 'choice', q, options: ['to', 'for', 'for to'], a: useTo ? 'to' : 'for', hint } : Fill(q, [useTo ? 'to' : 'for'], hint);
}

// ---------- do vagy make ----------
const DO = ['homework', 'the shopping', 'the washing-up', 'sport', 'exercise', 'a favour', 'business', 'the cleaning', 'an exam', 'your best', 'the ironing', 'some research'];
const MAKE = ['a mistake', 'a cake', 'breakfast', 'a decision', 'a phone call', 'noise', 'money', 'friends', 'a plan', 'a mess', 'an effort', 'a promise', 'coffee', 'an appointment'];
function DoMake() {
    const isDo = Math.random() < 0.5, n = randomItem(isDo ? DO : MAKE);
    const tense = randomItem(['base', 'base', 'past', 'ing']);
    const hint = 'do: munka, feladat, tevékenység; make: létrehozni, elkészíteni valamit (és sok állandó kifejezés)';
    if (tense === 'past' && !/your/.test(n)) { const s = randomItem(SUBJ3); return Fill(`Yesterday ${/^(I|Anna|Tom|Peter|Kate)$/.test(s) ? s : s.toLowerCase()} ___ ${n}. (do / make, múlt idő)`, [isDo ? 'did' : 'made'], hint); }
    if (tense === 'ing') return { type: 'choice', q: `She is ___ ${n} at the moment.`, options: ['doing', 'making'], a: isDo ? 'doing' : 'making', hint };
    return { type: 'choice', q: `I need to ___ ${n}.`, options: ['do', 'make'], a: isDo ? 'do' : 'make', hint };
}

// ---------- -ing vagy to ----------
const GER = ['enjoy', 'finish', 'mind', 'avoid', 'suggest', 'keep', 'practise', "can't stand", 'give up', 'miss'];
const INF = ['want', 'decide', 'hope', 'plan', 'agree', 'promise', 'need', 'would like', 'refuse', 'manage', 'learn', 'forget'];
const PREPG = ['interested in', 'good at', 'tired of', 'afraid of', 'looking forward to', 'thinking about', 'used to', 'bad at'];
const GV = [['swim', 'swimming'], ['read', 'reading'], ['travel', 'travelling'], ['cook', 'cooking'], ['learn English', 'learning English'], ['drive', 'driving'], ['wait', 'waiting'], ['work late', 'working late'], ['get up early', 'getting up early'], ['dance', 'dancing'], ['write emails', 'writing emails'], ['ski', 'skiing']];
function Gerund() {
    const [b, ing] = randomItem(GV), s = randomItem(['I', 'She', 'We', 'They', 'My brother']), third = ['She', 'My brother'].includes(s);
    const k = randomItem(['g', 'i', 'p', 'choice']);
    const hint = 'enjoy, finish, mind, avoid, keep… + -ing; want, decide, hope, plan, agree… + to; elöljárószó után mindig -ing';
    if (k === 'g' || (k === 'choice' && Math.random() < 0.5)) {
        const v = randomItem(GER); const V = v === "can't stand" || v === 'give up' ? v : third ? (v.endsWith('sh') || v.endsWith('ss') ? v + 'es' : v === 'practise' ? 'practises' : v + 's') : v;
        const VV = v === 'give up' ? (third ? 'gives up' : 'give up') : V;
        const q = `${s} ${VV} ___ (${b}).`;
        return k === 'choice' ? Ch('Melyik a helyes?', `${s} ${VV} ${ing}.`, [`${s} ${VV} to ${b}.`, `${s} ${VV} ${b}.`], hint) : Fill(q, [ing], hint);
    }
    if (k === 'p') { const p = randomItem(PREPG); const be = p.startsWith('looking') || p.startsWith('thinking') ? (s === 'I' ? 'am' : third ? 'is' : 'are') : p === 'used to' ? (s === 'I' ? 'am' : third ? 'is' : 'are') : (s === 'I' ? 'am' : third ? 'is' : 'are'); return Fill(`${s} ${be} ${p} ___ (${b}).`, [ing], hint); }
    const v = randomItem(INF); const V = v === 'would like' ? v : third ? (v === 'refuse' ? 'refuses' : v === 'promise' ? 'promises' : v + 's') : v;
    if (k === 'choice') return Ch('Melyik a helyes?', `${s} ${V} to ${b}.`, [`${s} ${V} ${ing}.`, `${s} ${V} ${b}.`], hint);
    return Fill(`${s} ${V} ___ (${b}).`, [`to ${b}`], hint);
}

// ---------- used to ----------
const UT = [['play football every day', 'after school'], ['live in a small village', 'in the past'], ['have long hair', 'at school'], ['smoke', 'ten years ago'], ['go to the beach every summer', 'years ago'], ['work in a bank', 'before 2015'],
    ['eat a lot of sweets', 'in the past'], ['walk to school', 'in primary school'], ['watch cartoons every morning', 'in the old days'], ['be very shy', 'at school']];
function UsedTo() {
    const [v, t] = randomItem(UT), s = randomItem(['I', 'She', 'We', 'My father', 'They']);
    const k = randomItem(['fill', 'neg', 'q', 'choice', 'order']);
    const hint = 'used to + alapalak = régen szokott/így volt, de már nem; tagadó: didn\'t use to; kérdő: Did … use to …?';
    const b = v.split(' ')[0], rest = v.slice(b.length);
    if (k === 'fill') return Fill(`${s} ___ (${b})${rest} ${t}.`, [`used to ${b}`], hint);
    if (k === 'neg') return Tr(`tedd tagadóvá: „${s} used to ${v} ${t}.”`, [`${s} didn't use to ${v} ${t}.`, `${s} did not use to ${v} ${t}.`], hint);
    if (k === 'q') return Tr(`tedd kérdővé: „${s} used to ${v} ${t}.”`, [`Did ${s === 'I' ? 'I' : s.toLowerCase() === 'my father' ? 'my father' : s.toLowerCase()} use to ${v} ${t}?`, `Did ${s === 'I' ? 'you' : s.toLowerCase()} use to ${v} ${t}?`], hint);
    if (k === 'choice') return Ch('Melyik a helyes?', `${s} used to ${v} ${t}.`, [`${s} use to ${v} ${t}.`, `${s} used to ${b}ing${rest} ${t}.`, `${s} was used to ${v} ${t}.`], hint);
    return Ord('', `${s} used to ${v} ${t}.`, hint);
}

// ---------- vonatkozo mondatok ----------
const REL = [['The man', 'who', 'lives next door', 'is a doctor'], ['The woman', 'who', 'called you', 'was very polite'], ['The book', 'which', 'I bought yesterday', 'is very good'], ['The car', 'which', 'he drives', 'is German'],
    ['The hotel', 'where', 'we stayed', 'was near the sea'], ['The town', 'where', 'I grew up', 'is very small'], ['The girl', 'whose', 'bike was stolen', 'went to the police'], ['The students', 'who', 'passed the exam', 'got a certificate'],
    ['The film', 'which', 'we saw last night', 'was boring'], ['The restaurant', 'where', 'they met', 'has closed'], ['The boy', 'whose', 'father is a pilot', 'wants to fly too'], ['The phone', 'which', 'I lost', 'was new'],
    ['The teacher', 'who', 'taught me English', 'was from London'], ['The café', 'where', 'I work', 'opens at seven'], ['The neighbour', 'whose', 'dog barks all night', 'is never at home'], ['The cake', 'which', 'she made', 'was delicious']];
function Relative() {
    const [n, w, rc, main] = randomItem(REL);
    const hint = 'who = ember; which = dolog, állat; where = hely; whose = akinek a…; that = ember vagy dolog is lehet';
    const ok = w === 'who' || w === 'which' ? [w, 'that'] : [w];
    if (Math.random() < 0.6) return { type: 'choice', q: `${n} ___ ${rc} ${main}.`, options: ['who', 'which', 'where', 'whose'], a: w, hint };
    if (Math.random() < 0.5) return Fill(`${n} ___ ${rc} ${main}.`, ok, hint);
    return Ord('', `${n} ${w} ${rc} ${main}.`, hint);
}

// ---------- fuggo beszed ----------
const RS_SPK = [['Anna', 'she', 'her'], ['Tom', 'he', 'his'], ['My mother', 'she', 'her'], ['Peter', 'he', 'his']];
const RS = [
    (p) => [`"I am tired."`, `${p[0]} said that ${p[1]} was tired.`], (p) => [`"I live in London."`, `${p[0]} said that ${p[1]} lived in London.`], (p) => [`"I will call you."`, `${p[0]} said that ${p[1]} would call me.`],
    (p) => [`"I can't swim."`, `${p[0]} said that ${p[1]} couldn't swim.`], (p) => [`"I have lost my keys."`, `${p[0]} said that ${p[1]} had lost ${p[2]} keys.`], (p) => [`"I saw the film."`, `${p[0]} said that ${p[1]} had seen the film.`],
    (p) => [`"I am working."`, `${p[0]} said that ${p[1]} was working.`], (p) => [`"I don't like coffee."`, `${p[0]} said that ${p[1]} didn't like coffee.`], (p) => [`"I am going to move."`, `${p[0]} said that ${p[1]} was going to move.`],
    (p) => [`"Do you like jazz?"`, `${p[0]} asked me if I liked jazz.`], (p) => [`"Where do you work?"`, `${p[0]} asked me where I worked.`], (p) => [`"Are you hungry?"`, `${p[0]} asked me if I was hungry.`], (p) => [`"What time is it?"`, `${p[0]} asked me what time it was.`],
    (p) => [`"Can you help me?"`, `${p[0]} asked me if I could help ${p[1] === 'he' ? 'him' : 'her'}.`], (p) => [`"Have you finished?"`, `${p[0]} asked me if I had finished.`],
];
function Reported() {
    const p = randomItem(RS_SPK), [d, r] = randomItem(RS)(p);
    const hint = 'függő beszédben az igeidő egyet hátralép: am → was, like → liked, will → would, can → could, have done / did → had done; kérdés: asked me if / where…, kijelentő szórenddel';
    const alts = [r, r.replace(' that ', ' '), r.replace(' if ', ' whether ')];
    const k = randomItem(['tr', 'tr', 'choice', 'order']);
    if (k === 'choice') { const wrong = [r.replace(/ was | lived | would | couldn't | had | didn't /, (m) => ({ ' was ': ' is ', ' lived ': ' lives ', ' would ': ' will ', " couldn't ": " can't ", ' had ': ' has ', " didn't ": " doesn't " })[m] || m)]; if (r.includes('asked me')) wrong.push(r.replace(/asked me (if|where|what time) (I|it) (\w+)/, (m, a, b, c) => `asked me ${a} ${c} ${b}`)); return Ch(`${p[0]}: ${d} – függő beszédben:`, r, [...wrong, r.replace(' said that ', ' said me that ')], hint); }
    if (k === 'order') return Ord(`${p[0]}: ${d}`, r.replace(' that ', ' '), hint);
    return Tr(`függő beszédbe: ${p[0]}: ${d} →`, alts, hint);
}

// ---------- valoszinuseg ----------
const MOD = [['The lights are off. They ___ at home.', "can't be"], ['She has been working for 12 hours. She ___ tired.', 'must be'], ['I\'m not sure where Tom is. He ___ in the garden.', 'might be', 'may be', 'could be'],
    ['That ___ Anna\'s car, she sold hers last year.', "can't be"], ['He speaks perfect French. He ___ lived in France.', 'must have'], ['The ground is wet. It ___ rained last night.', 'must have'], ['She didn\'t answer. She ___ heard the phone.', "can't have", "couldn't have"],
    ['I can\'t find my wallet. I ___ left it at the restaurant.', 'might have', 'may have', 'could have'], ['They won the lottery! They ___ very happy.', 'must be'], ['He failed the exam. He ___ studied enough.', "can't have", "couldn't have"],
    ['Somebody is knocking. It ___ the postman.', 'might be', 'may be', 'could be', 'must be'], ['You ___ serious! That\'s impossible.', "can't be"], ['The window is broken. Somebody ___ thrown a stone.', 'must have'], ['She looks very happy. She ___ good news.', 'must have had', "must've had"]];
function Modals() {
    const [q, ...a] = randomItem(MOD);
    const hint = 'must be = biztosan; can\'t be = biztosan nem; might/may/could be = lehet, hogy; múltra: must have / can\'t have / might have + 3. alak';
    const rest = a[0].replace(/^(must|can't|couldn't|might|may|could)/, '');
    if (Math.random() < 0.6) return { type: 'choice', q, options: shuffle([a[0], ...['must', "can't", 'might'].map(m => m + rest).filter(o => !a.includes(o))].slice(0, 3)), a: a[0], hint };
    return Fill(q, a, hint);
}

// ---------- inverzio ----------
const INV = [
    () => { const s = randomItem(['I', 'we', 'they']), o = randomItem(['such a mess', 'such a beautiful sunset', 'so many people', 'such a strange film']); return [`${capitalize(s)} have never seen ${o}.`, `Never have ${s} seen ${o}.`, 'Never']; },
    () => { const [s, v, b] = randomItem([['she', 'goes out', 'go out'], ['he', 'eats meat', 'eat meat'], ['my boss', 'smiles', 'smile'], ['Anna', 'complains', 'complain']]); return [`${capitalize(s)} rarely ${v}.`, `Rarely does ${s} ${b}.`, 'Rarely']; },
    () => { const s = randomItem(['I', 'she', 'we']); return [`${capitalize(s)} had hardly arrived when the phone rang.`, `Hardly had ${s} arrived when the phone rang.`, 'Hardly']; },
    () => { const s = randomItem(['I', 'he', 'they']); return [`${capitalize(s)} had no sooner left than it started to rain.`, `No sooner had ${s} left than it started to rain.`, 'No sooner']; },
    () => { const s = randomItem(['I', 'we']); return [`If ${s} had known, ${s} would have helped.`, `Had ${s} known, ${s} would have helped.`, 'Had']; },
    () => [`If you need any help, call me.`, `Should you need any help, call me.`, 'Should'],
    () => { const s = randomItem(['I', 'she', 'we']); return [`${capitalize(s)} only understood the problem then.`, `Only then did ${s} understand the problem.`, 'Only then']; },
    () => { const [s, v, b, x, y] = randomItem([['he', 'speaks', 'speak', 'English', 'teaches it'], ['she', 'plays', 'play', 'the piano', 'teaches it'], ['Tom', 'writes', 'write', 'songs', 'sings them']]); return [`${capitalize(s)} not only ${v} ${x}, but also ${y}.`, `Not only does ${s} ${b} ${x}, but ${s === 'Tom' ? 'he' : s} also ${y}.`, 'Not only']; },
    () => [`You shouldn't open this door under any circumstances.`, `Under no circumstances should you open this door.`, 'Under no circumstances'],
    () => { const s = randomItem(['I', 'we']); return [`${capitalize(s)} had seldom felt so happy.`, `Seldom had ${s} felt so happy.`, 'Seldom']; },
];
function Inversion() {
    const [plain, inv, start] = randomItem(INV)();
    const hint = 'tagadó/korlátozó szóval kezdve (Never, Rarely, Hardly, No sooner, Only then, Not only) a segédige az alany elé kerül, mint a kérdésben';
    const k = randomItem(['tr', 'tr', 'choice', 'order']);
    if (k === 'choice') { const w = inv.replace(/^(Never|Rarely|Hardly|No sooner|Seldom|Only then|Not only|Under no circumstances|Had|Should) (have|does|had|did|should) (\w+)/, '$1 $3 $2'); return Ch('Melyik a helyes, választékos mondat?', inv, [w, `${start} ${plain[0].toLowerCase()}${plain.slice(1)}`], hint); }
    if (k === 'order') return Ord('', inv.replace(/,/g, ''), hint);
    return Tr(`kezdd így: „${start}…” – „${plain}”`, [inv], hint);
}

export const TOPICS2 = { be: Be, this: This, havegot: HaveGot, articles: Articles, someany: SomeAny, can: Can, prep: Prep, comp: Comp, must: Must,
    linking: Linking, tofor: ToFor, domake: DoMake, gerund: Gerund, usedto: UsedTo, relative: Relative, reported: Reported, modals: Modals, inversion: Inversion };
export const TOPICS2_NAME = { be: 'to be: am, is, are, was, were', this: 'this/that, my/your, birtokos -s', havegot: 'have got', articles: 'Névelők: a, an, the', someany: 'some, any, much, many', can: 'can, felszólítás',
    prep: 'in, on, at', comp: 'Fokozás', must: 'must, have to', linking: 'Kötőszavak', tofor: 'to vagy for', domake: 'do vagy make', gerund: '-ing vagy to + ige', usedto: 'used to', relative: 'Vonatkozó mondatok',
    reported: 'Függő beszéd', modals: 'Valószínűség (must be, can\'t be, might have)', inversion: 'Inverzió' };
