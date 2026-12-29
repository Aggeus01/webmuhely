// Szabalyalapu nyelvtani feladatgenerator (AI nelkul, ingyen, vegtelen).
// Minden igeidore kulon, a feltételes mondatok minden tipusara, muveltetesre es szenvedo szerkezetre
// kitoltos, valasztos, atalakitos es sorba rakos feladatokat general. Temankent tobb tizezer kulonbozo feladat.
//   makeExercises(topic, n) -> [{ type, q, a, options?, hint, sec }]
//   GRAM_TOPICS: a valaszthato temak (csoportokban)
import { TOPICS2 as T2, TOPICS2_NAME as T2_NAME } from './gramgen2.js';
import { TOPICS3, TOPICS3_NAME } from './gramgen3.js';
import { TOPICS4, TOPICS4_NAME } from './gramgen4.js';
import { capitalize, randomItem, shuffle } from '../util.js';
import { makeFresh } from '../freshtasks.js';
const TOPICS2 = { ...T2, ...TOPICS3, ...TOPICS4 }, TOPICS2_NAME = { ...T2_NAME, ...TOPICS3_NAME, ...TOPICS4_NAME };

const Chance = (p) => Math.random() < p;

// ---------------- igealakok ----------------
const IRR = {
    be: ['was', 'been'], have: ['had', 'had'], do: ['did', 'done'], go: ['went', 'gone'], get: ['got', 'got'], make: ['made', 'made'], take: ['took', 'taken'],
    see: ['saw', 'seen'], come: ['came', 'come'], know: ['knew', 'known'], think: ['thought', 'thought'], give: ['gave', 'given'], find: ['found', 'found'],
    tell: ['told', 'told'], become: ['became', 'become'], leave: ['left', 'left'], feel: ['felt', 'felt'], bring: ['brought', 'brought'], buy: ['bought', 'bought'],
    begin: ['began', 'begun'], keep: ['kept', 'kept'], write: ['wrote', 'written'], read: ['read', 'read'], speak: ['spoke', 'spoken'], eat: ['ate', 'eaten'],
    drink: ['drank', 'drunk'], drive: ['drove', 'driven'], swim: ['swam', 'swum'], run: ['ran', 'run'], sing: ['sang', 'sung'], win: ['won', 'won'],
    lose: ['lost', 'lost'], meet: ['met', 'met'], pay: ['paid', 'paid'], send: ['sent', 'sent'], spend: ['spent', 'spent'], build: ['built', 'built'],
    sell: ['sold', 'sold'], teach: ['taught', 'taught'], catch: ['caught', 'caught'], break: ['broke', 'broken'], choose: ['chose', 'chosen'], forget: ['forgot', 'forgotten'],
    sleep: ['slept', 'slept'], wear: ['wore', 'worn'], cut: ['cut', 'cut'], put: ['put', 'put'], steal: ['stole', 'stolen'], grow: ['grew', 'grown'],
    fly: ['flew', 'flown'], draw: ['drew', 'drawn'], ride: ['rode', 'ridden'], understand: ['understood', 'understood'], hear: ['heard', 'heard'], sit: ['sat', 'sat'],
    stand: ['stood', 'stood'], lend: ['lent', 'lent'], fall: ['fell', 'fallen'], hold: ['held', 'held'], hide: ['hid', 'hidden'], throw: ['threw', 'thrown'],
    show: ['showed', 'shown'], wake: ['woke', 'woken'], let: ['let', 'let'], set: ['set', 'set'], fit: ['fitted', 'fitted'],
};
const DOUBLE = new Set(['stop', 'plan', 'shop', 'travel', 'chat', 'jog', 'drop', 'prefer', 'refer', 'admit', 'regret', 'skip', 'hug', 'rob', 'wrap']);
function V(base) {
    const [b, ...rest] = base.split(' '); // phrasal: "get up" -> az elso szot ragozzuk
    const tail = rest.length ? ' ' + rest.join(' ') : '';
    const s3 = b === 'have' ? 'has' : b === 'be' ? 'is' : b === 'do' ? 'does' : b === 'go' ? 'goes'
        : /(s|sh|ch|x|z|o)$/.test(b) ? b + 'es' : /[^aeiou]y$/.test(b) ? b.slice(0, -1) + 'ies' : b + 's';
    const dbl = DOUBLE.has(b) ? b + b.slice(-1) : null;
    const ed = /e$/.test(b) ? b + 'd' : /[^aeiou]y$/.test(b) ? b.slice(0, -1) + 'ied' : dbl ? dbl + 'ed' : b + 'ed';
    const ing = b === 'be' ? 'being' : /ie$/.test(b) ? b.slice(0, -2) + 'ying' : /[^e]e$/.test(b) && !/(ee|ye|oe)$/.test(b) ? b.slice(0, -1) + 'ing'
        : (dbl || (['run', 'swim', 'sit', 'get', 'begin', 'put', 'cut', 'win', 'set', 'fit'].includes(b) ? b + b.slice(-1) : null)) ? (dbl || b + b.slice(-1)) + 'ing' : b + 'ing';
    const irr = IRR[b];
    return { base: b + tail, s3: s3 + tail, past: (irr ? irr[0] : ed) + tail, pp: (irr ? irr[1] : ed) + tail, ing: ing + tail };
}

// ---------------- alanyok ----------------
const SUBJ = [
    { en: 'I', p: '1', poss: 'my', obj: 'me' }, { en: 'you', p: '2', poss: 'your', obj: 'you' }, { en: 'he', p: '3', poss: 'his', obj: 'him' },
    { en: 'she', p: '3', poss: 'her', obj: 'her' }, { en: 'we', p: 'pl', poss: 'our', obj: 'us' }, { en: 'they', p: 'pl', poss: 'their', obj: 'them' },
    { en: 'Anna', p: '3', poss: 'her', obj: 'her' }, { en: 'Tom', p: '3', poss: 'his', obj: 'him' }, { en: 'my brother', p: '3', poss: 'his', obj: 'him' },
    { en: 'our neighbours', p: 'pl', poss: 'their', obj: 'them' }, { en: 'the children', p: 'pl', poss: 'their', obj: 'them' }, { en: 'my parents', p: 'pl', poss: 'their', obj: 'them' },
    { en: 'Peter and Kate', p: 'pl', poss: 'their', obj: 'them' }, { en: 'our teacher', p: '3', poss: 'her', obj: 'her' },
];
const BE = { '1': ['am', 'was'], '2': ['are', 'were'], '3': ['is', 'was'], pl: ['are', 'were'] };
const SubjCap = (s, first) => first && s.en !== 'I' ? capitalize(s.en) : s.en;

// ---------------- igek es kiegeszitesek ----------------
// [ige, kiegeszitesek, statikus (folyamatos idoben nem hasznaljuk)]
const VERBS = [
    ['play', ['football', 'the piano', 'chess', 'tennis with friends', 'computer games'], 0], ['read', ['a book', 'the newspaper', 'an article about space', 'a long novel'], 0],
    ['cook', ['dinner', 'lunch for the family', 'pasta', 'a big meal'], 0], ['clean', ['the kitchen', 'the bathroom', 'the car', 'the windows'], 0],
    ['write', ['an email', 'a report', 'a letter to the bank', 'a short story'], 0], ['watch', ['a film', 'the news', 'a football match', 'a documentary'], 0],
    ['learn', ['English', 'Spanish', 'to drive', 'a new song'], 0], ['drink', ['coffee', 'green tea', 'a lot of water'], 0], ['eat', ['breakfast', 'fruit', 'a sandwich'], 0],
    ['wash', ['the dishes', 'the car', 'the clothes'], 0], ['paint', ['the fence', 'the living room', 'a picture'], 0], ['fix', ['the bike', 'the computer', 'the roof'], 0],
    ['study', ['for the exam', 'history', 'maths'], 0], ['visit', ['the museum', 'our grandparents', 'a small village'], 0], ['help', ['our neighbours', 'the old lady next door', 'the new student'], 0],
    ['build', ['a treehouse', 'a website', 'a new garage'], 0], ['drive', ['to work', 'to the coast', 'a new car'], 0], ['buy', ['a new phone', 'bread', 'tickets for the concert'], 0],
    ['send', ['a message', 'a parcel to Spain', 'the documents'], 0], ['walk', ['the dog', 'to school', 'in the park'], 0], ['listen', ['to music', 'to the radio', 'to a podcast'], 0],
    ['work', ['in a bank', 'from home', 'in the garden', 'on a new project'], 0], ['travel', ['to Italy', 'by train', 'around Europe'], 0], ['swim', ['in the lake', 'in the pool'], 0],
    ['bake', ['a cake', 'bread', 'cookies'], 0], ['repair', ['the washing machine', 'the old radio'], 0], ['organise', ['a party', 'the trip', 'the meeting'], 0],
    ['tidy', ['the room', 'the garage', 'the desk'], 0], ['wait', ['for the bus', 'for a phone call', 'for the doctor'], 0], ['run', ['in the park', 'a marathon', 'five kilometres'], 0],
    ['grow', ['tomatoes', 'flowers', 'vegetables'], 0], ['draw', ['a map', 'a portrait', 'cartoons'], 0], ['sing', ['in a choir', 'a song', 'at the concert'], 0],
    ['teach', ['children', 'English', 'yoga'], 0], ['sell', ['old books', 'fruit at the market', 'the car'], 0], ['speak', ['French', 'to the manager', 'at the conference'], 0],
    ['like', ['chocolate', 'horror films', 'rainy days'], 1], ['know', ['the answer', 'her phone number', 'the way'], 1], ['want', ['a new bike', 'a cup of tea', 'a holiday'], 1],
    ['need', ['help', 'more time', 'a new laptop'], 1],
];
const VERB_FORMS = {};
const VF = (b) => VERB_FORMS[b] || (VERB_FORMS[b] = V(b));

// ---------------- igeidok ----------------
export const TENSES = {
    ps: { name: 'Present Simple', hu: 'egyszerű jelen', times: ['every day', 'on Mondays', 'twice a week', 'every summer', 'in the evening', 'at weekends'] },
    pc: { name: 'Present Continuous', hu: 'folyamatos jelen', times: ['now', 'at the moment', 'right now', 'this week'], dyn: true },
    past: { name: 'Past Simple', hu: 'egyszerű múlt', times: ['yesterday', 'last week', 'two days ago', 'last summer', 'in 2019', 'last night'] },
    pastc: { name: 'Past Continuous', hu: 'folyamatos múlt', times: ['at 8 o’clock yesterday', 'when the phone rang', 'when I arrived', 'all evening yesterday'], dyn: true },
    pp: { name: 'Present Perfect', hu: 'befejezett jelen', times: ['this week', 'recently', 'twice this month', 'this year', 'before', 'three times'] },
    ppc: { name: 'Present Perfect Continuous', hu: 'befejezett folyamatos jelen', times: ['for two hours', 'since this morning', 'all day', 'for twenty minutes'], dyn: true },
    pastp: { name: 'Past Perfect', hu: 'befejezett múlt', times: ['before the guests arrived', 'by the time we got home', 'before the film started', 'before nine o’clock'] },
    will: { name: 'Future Simple (will)', hu: 'jövő idő will', times: ['tomorrow', 'next week', 'soon', 'in two days', 'next year'] },
    going: { name: 'Going to', hu: 'going to (terv)', times: ['this weekend', 'next summer', 'tonight', 'tomorrow morning'] },
    futc: { name: 'Future Continuous', hu: 'folyamatos jövő', times: ['at this time tomorrow', 'at ten o’clock tonight', 'all day tomorrow'], dyn: true },
    futp: { name: 'Future Perfect', hu: 'befejezett jövő', times: ['by next Friday', 'by the end of the year', 'by six o’clock'] },
};
// igei csoport: [segedige(k) a kerdesben eloreugro elso szoval, ige resze]
function Group(t, s, v) {
    const be = BE[s.p];
    const third = s.p === '3';
    switch (t) {
        case 'ps': return { st: [third ? v.s3 : v.base], aux: third ? 'does' : 'do', rest: [v.base] };
        case 'past': return { st: [v.past], aux: 'did', rest: [v.base] };
        case 'pc': return { aux: be[0], rest: [v.ing] };
        case 'pastc': return { aux: be[1], rest: [v.ing] };
        case 'pp': return { aux: third ? 'has' : 'have', rest: [v.pp] };
        case 'ppc': return { aux: third ? 'has' : 'have', rest: ['been', v.ing] };
        case 'pastp': return { aux: 'had', rest: [v.pp] };
        case 'will': return { aux: 'will', rest: [v.base] };
        case 'going': return { aux: be[0], rest: ['going', 'to', v.base] };
        case 'futc': return { aux: 'will', rest: ['be', v.ing] };
        case 'futp': return { aux: 'will', rest: ['have', v.pp] };
    }
}
// osszevonasok: a teljes es a rovid alakot is elfogadjuk
const CONTR = [[/\bdo not\b/g, "don't"], [/\bdoes not\b/g, "doesn't"], [/\bdid not\b/g, "didn't"], [/\bis not\b/g, "isn't"], [/\bare not\b/g, "aren't"], [/\bwas not\b/g, "wasn't"],
    [/\bwere not\b/g, "weren't"], [/\bhave not\b/g, "haven't"], [/\bhas not\b/g, "hasn't"], [/\bhad not\b/g, "hadn't"], [/\bwill not\b/g, "won't"], [/\bwould not\b/g, "wouldn't"],
    [/\bcan not\b/g, "can't"], [/\bmust not\b/g, "mustn't"], [/\bshould not\b/g, "shouldn't"]];
function Variants(s) {
    const out = new Set([s]);
    let c = s; for (const [re, r] of CONTR) c = c.replace(re, r);
    out.add(c);
    out.add(s.replace(/\bI am not\b/, "I'm not"));
    out.add(c.replace(/\bI am not\b/, "I'm not"));
    return [...out];
}

// egy mondat egy adott igeidoben es formaban
function Clause(t, form, opts = {}) {
    const T = TENSES[t];
    const pool = VERBS.filter(x => !x[2] || t === 'ps');
    const pick = opts.verb ? null : randomItem(pool);
    const [vb, objs] = opts.verb ? [opts.verb, [opts.obj || '']] : pick;
    const s = opts.subj || randomItem(SUBJ);
    const v = VF(vb);
    const obj = opts.obj ?? randomItem(objs);
    const time = opts.time ?? (pick && pick[2] ? '' : randomItem(T.times));
    const g = Group(t, s, v);
    const tail = [obj, time].filter(Boolean).join(' ');
    let words, vg;
    if (form === 'st') { vg = g.st ? g.st.join(' ') : [g.aux, ...g.rest].join(' '); words = [SubjCap(s, true), vg, tail]; }
    else if (form === 'neg') { vg = [g.aux, 'not', ...g.rest].join(' '); words = [SubjCap(s, true), vg, tail]; }
    else { vg = null; words = [capitalize(g.aux), s.en, g.rest.join(' '), tail]; }
    const text = words.filter(Boolean).join(' ').replace(/\s+/g, ' ') + (form === 'q' ? '?' : '.');
    return { text, vg, s, v, obj, time, t, form, g, tail };
}

// hibas valtozatok a valasztos feladathoz
function Wrongs(c) {
    const { s, v, t, form, g, tail } = c;
    const S = SubjCap(s, true), E = form === 'q' ? '?' : '.';
    const L = (...w) => w.filter(Boolean).join(' ').replace(/\s+/g, ' ') + E;
    const out = [];
    if (form === 'st') {
        if (t === 'ps') out.push(L(S, s.p === '3' ? v.base : v.s3, tail), L(S, BE[s.p][0], v.base, tail), L(S, v.ing, tail));
        else if (t === 'past') out.push(L(S, 'did', v.past, tail), L(S, v.pp === v.past ? v.base : v.pp, tail), L(S, BE[s.p][1], v.base, tail));
        else out.push(L(S, g.aux, v.base, tail), L(S, ...g.rest, tail), L(S, g.aux, v.past !== v.base ? v.past : v.s3, tail), L(S, g.aux === 'has' ? 'have' : g.aux === 'have' ? 'has' : g.aux === 'is' ? 'are' : g.aux === 'are' ? 'is' : g.aux === 'was' ? 'were' : g.aux === 'were' ? 'was' : 'is', ...g.rest, tail));
    } else if (form === 'neg') {
        if (t === 'ps') out.push(L(S, g.aux, 'not', v.s3, tail), L(S, 'not', v.base, tail), L(S, BE[s.p][0], 'not', v.base, tail));
        else if (t === 'past') out.push(L(S, 'did not', v.past, tail), L(S, 'not', v.past, tail), L(S, BE[s.p][1], 'not', v.base, tail));
        else out.push(L(S, 'not', g.aux, ...g.rest, tail), L(S, g.aux, ...g.rest, 'not', tail), L(S, 'do not', ...g.rest, tail));
    } else {
        if (t === 'ps') out.push(L(capitalize(g.aux), s.en, v.s3, tail), L(S, v.base, tail), L(capitalize(BE[s.p][0]), s.en, v.base, tail));
        else if (t === 'past') out.push(L(capitalize('did'), s.en, v.past, tail), L(S, v.past, tail), L(capitalize(BE[s.p][1]), s.en, v.base, tail));
        else out.push(L(S, g.aux, ...g.rest, tail), L(capitalize(g.aux), ...g.rest, s.en, tail), L('Do', s.en, ...g.rest, tail));
    }
    return [...new Set(out)].filter(x => x !== c.text);
}

const FORM_HU = { st: 'kijelentő', neg: 'tagadó', q: 'kérdő' };
function TenseExercise(t) {
    const form = randomItem(['st', 'st', 'neg', 'q']);
    const c = Clause(t, form);
    const T = TENSES[t];
    const head = `${T.name} (${T.hu}), ${FORM_HU[form]}`;
    const kind = randomItem(form === 'q' ? ['choice', 'order', 'transform', 'transform'] : ['fill', 'fill', 'choice', 'order', 'transform']);
    if (kind === 'fill' && form !== 'q') {
        const cue = form === 'neg' ? `not / ${c.v.base}` : c.v.base;
        return { type: 'fill', q: `${head}: ${SubjCap(c.s, true)} ___ (${cue}) ${c.tail}.`, a: Variants(c.vg), hint: Hint(t, form) };
    }
    if (kind === 'choice') {
        const w = shuffle(Wrongs(c)).slice(0, 2);
        if (w.length === 2) return { type: 'choice', q: `${head} – melyik a helyes?`, options: shuffle([c.text, ...w]), a: c.text, hint: Hint(t, form) };
    }
    if (kind === 'transform') {
        const target = form === 'st' ? randomItem(['neg', 'q']) : form;
        const src = form === 'st' ? c : Clause(t, 'st', { subj: c.s, verb: c.v.base, obj: c.obj, time: c.time });
        const dst = target === form ? c : Clause(t, target, { subj: c.s, verb: c.v.base, obj: c.obj, time: c.time });
        return { type: 'fill', q: `${TENSES[t].name}: tedd ${target === 'neg' ? 'tagadóvá' : 'kérdővé'}: „${src.text}”`, a: Variants(dst.text).concat(Variants(dst.text.replace(/[.?]$/, ''))), hint: Hint(t, target), long: true };
    }
    return { type: 'order', q: `${head}: rakd sorba a szavakat.`, a: [c.text], keep: KeepCap(c.text) };
}
function Hint(t, form) {
    const T = {
        ps: ['he/she/it után -s', 'don’t / doesn’t + alapalak', 'Do / Does + alany + alapalak'],
        pc: ['am/is/are + -ing', 'am/is/are + not + -ing', 'Am/Is/Are + alany + -ing'],
        past: ['múlt idejű alak (2. alak)', 'didn’t + alapalak', 'Did + alany + alapalak'],
        pastc: ['was/were + -ing', 'wasn’t/weren’t + -ing', 'Was/Were + alany + -ing'],
        pp: ['have/has + 3. alak', 'haven’t/hasn’t + 3. alak', 'Have/Has + alany + 3. alak'],
        ppc: ['have/has been + -ing', 'haven’t/hasn’t been + -ing', 'Have/Has + alany + been + -ing'],
        pastp: ['had + 3. alak', 'hadn’t + 3. alak', 'Had + alany + 3. alak'],
        will: ['will + alapalak', 'won’t + alapalak', 'Will + alany + alapalak'],
        going: ['am/is/are going to + alapalak', 'am/is/are not going to + alapalak', 'Am/Is/Are + alany + going to + alapalak'],
        futc: ['will be + -ing', 'won’t be + -ing', 'Will + alany + be + -ing'],
        futp: ['will have + 3. alak', 'won’t have + 3. alak', 'Will + alany + have + 3. alak'],
    }[t];
    return T[{ st: 0, neg: 1, q: 2 }[form]];
}
const NAMES = new Set(['Anna', 'Tom', 'Peter', 'Kate', 'I', 'English', 'Spanish', 'French', 'Italy', 'Europe', 'Spain', 'Vienna', 'London', 'Paris', 'Mondays', 'Friday']);
function KeepCap(text) { const w = text.split(' ')[0]; return NAMES.has(w) ? [w] : []; }

// ---------------- felteteles mondatok ----------------
// [feltetel ige, kiegeszites, kovetkezmeny ige, kiegeszites]
const PAIRS = [
    ['have', 'more free time', 'travel', 'more'], ['study', 'harder', 'pass', 'the exam'], ['leave', 'on time', 'catch', 'the train'], ['eat', 'less sugar', 'feel', 'better'],
    ['save', 'more money', 'buy', 'a new car'], ['get up', 'earlier', 'arrive', 'on time'], ['practise', 'every day', 'speak', 'English better'], ['take', 'a taxi', 'get', 'there faster'],
    ['find', 'a better job', 'move', 'to London'], ['know', 'the answer', 'tell', 'you'], ['have', 'a car', 'drive', 'to work'], ['win', 'the lottery', 'buy', 'a house by the sea'],
    ['live', 'in the city', 'go', 'to the theatre more often'], ['go', 'to bed earlier', 'be', 'less tired'], ['listen', 'to the teacher', 'understand', 'the lesson'],
    ['read', 'the instructions', 'fix', 'the machine'], ['wear', 'a warm coat', 'be', 'warm'], ['ask', 'for help', 'finish', 'the project'], ['bring', 'an umbrella', 'stay', 'dry'],
    ['book', 'the tickets early', 'get', 'good seats'], ['speak', 'French', 'work', 'in Paris'], ['exercise', 'regularly', 'be', 'fitter'], ['check', 'the map', 'find', 'the hotel'],
    ['call', 'earlier', 'meet', 'them at the station'], ['cook', 'dinner', 'eat', 'at home'], ['have', 'a garden', 'grow', 'vegetables'], ['learn', 'to swim', 'go', 'sailing'],
    ['leave', 'the office early', 'see', 'the match'], ['send', 'the email today', 'get', 'an answer tomorrow'], ['buy', 'a bigger flat', 'invite', 'more friends'],
    ['have', 'a dog', 'go', 'for walks every day'], ['speak', 'German', 'apply', 'for the job in Vienna'], ['know', 'her number', 'call', 'her'], ['have', 'enough money', 'buy', 'a new laptop'],
    ['live', 'by the sea', 'swim', 'every morning'], ['work', 'from home', 'spend', 'more time with the kids'], ['take', 'the train', 'read', 'on the way'], ['find', 'the keys', 'open', 'the door'],
    ['have', 'a bike', 'cycle', 'to school'], ['earn', 'more money', 'rent', 'a bigger flat'], ['sleep', 'more', 'concentrate', 'better'], ['drink', 'more water', 'have', 'fewer headaches'],
    ['tidy', 'the room', 'find', 'things more easily'], ['visit', 'Rome', 'see', 'the Colosseum'], ['learn', 'Spanish', 'talk', 'to the locals'], ['get', 'a promotion', 'celebrate', 'with friends'],
    ['fix', 'the roof', 'sell', 'the house'], ['ask', 'the manager', 'get', 'a refund'], ['use', 'a dictionary', 'make', 'fewer mistakes'], ['join', 'a gym', 'lose', 'weight'],
    ['stop', 'smoking', 'save', 'a lot of money'], ['have', 'a bigger kitchen', 'cook', 'more often'], ['pay', 'attention', 'notice', 'the mistake'], ['wake up', 'earlier', 'have', 'breakfast'],
    ['charge', 'the phone', 'answer', 'the call'], ['plan', 'the trip carefully', 'enjoy', 'it more'], ['meet', 'the director', 'present', 'the idea'], ['buy', 'a dishwasher', 'have', 'more free time'],
    ['write', 'a shopping list', 'remember', 'everything'], ['wear', 'sunscreen', 'not get', 'sunburnt'], ['leave', 'a tip', 'make', 'the waiter happy'], ['print', 'the tickets', 'show', 'them at the gate'],
    ['water', 'the plants', 'keep', 'them alive'], ['set', 'an alarm', 'not oversleep', ''], ['take', 'notes', 'remember', 'the details'], ['pack', 'the night before', 'not forget', 'anything'],
    ['invite', 'Peter', 'meet', 'his new girlfriend'], ['rent', 'a car', 'visit', 'the mountains'], ['grow', 'tomatoes', 'make', 'fresh salads'], ['own', 'a boat', 'sail', 'around the islands'],
    ['have', 'a scanner', 'send', 'the documents'], ['hear', 'the alarm', 'leave', 'the building'], ['see', 'the sign', 'turn', 'left'], ['watch', 'the news', 'know', 'about the strike'],
    ['read', 'more books', 'have', 'a bigger vocabulary'], ['practise', 'the piano', 'play', 'at the concert'], ['save', 'the file', 'not lose', 'the work'], ['back up', 'the photos', 'keep', 'them safe'],
    ['play', 'better', 'win', 'the match'], ['run', 'faster', 'win', 'the race'], ['try', 'harder', 'succeed', ''], ['tell', 'the truth', 'feel', 'better'],
    ['apologise', 'to her', 'stay', 'friends'], ['listen', 'carefully', 'hear', 'the difference'], ['come', 'to the party', 'meet', 'my cousins'], ['buy', 'the flat', 'live', 'closer to work'],
    ['have', 'a map', 'not get', 'lost'], ['speak', 'slowly', 'understand', 'you better'], ['repair', 'the heating', 'not be', 'cold'], ['change', 'the password', 'protect', 'the account'],
    ['take', 'the medicine', 'get', 'better'], ['see', 'a doctor', 'feel', 'better'], ['open', 'the window', 'get', 'some fresh air'], ['turn', 'off the lights', 'save', 'energy'],
    ['have', 'a key', 'let', 'myself in'], ['go', 'to the meeting', 'hear', 'the news'], ['bring', 'a cake', 'make', 'everyone happy'], ['sell', 'the old car', 'have', 'some extra money'],
    ['finish', 'the course', 'get', 'a certificate'], ['pass', 'the exam', 'go', 'to university'], ['work', 'harder', 'get', 'a pay rise'], ['spend', 'less', 'save', 'more'],
    ['live', 'in the country', 'keep', 'chickens'], ['have', 'a balcony', 'grow', 'flowers'], ['know', 'the way', 'drive', 'you there'], ['find', 'a babysitter', 'go', 'out for dinner'],
    ['have', 'more patience', 'teach', 'children'], ['buy', 'a printer', 'print', 'the photos at home'], ['wear', 'comfortable shoes', 'walk', 'further'], ['download', 'the app', 'order', 'food online'],
];
const FACTS = [
    ['you', 'heat', 'ice', 'it', 'melt', ''], ['you', 'heat', 'water to 100 degrees', 'it', 'boil', ''], ['you', 'mix', 'red and yellow', 'you', 'get', 'orange'],
    ['plants', 'not get', 'enough water', 'they', 'die', ''], ['you', 'press', 'this button', 'the machine', 'start', ''], ['I', 'drink', 'coffee late', 'I', 'not sleep', 'well'],
    ['people', 'not eat', 'for a long time', 'they', 'get', 'weak'], ['you', 'drop', 'a glass', 'it', 'break', ''], ['the sun', 'shine', '', 'the snow', 'melt', ''],
    ['you', 'don’t water', 'flowers', 'they', 'die', ''], ['my baby sister', 'be', 'tired', 'she', 'cry', ''], ['you', 'freeze', 'water', 'it', 'turn', 'into ice'],
    ['I', 'eat', 'too much', 'I', 'feel', 'sick'], ['it', 'rain', '', 'the streets', 'get', 'wet'], ['you', 'touch', 'a hot pan', 'you', 'burn', 'your fingers'],
];
// 0. tipus: szokasok (alany szerint ragozva) – If I am tired, I go to bed early.
const ROUTINES = [['be', 'tired', 'go', 'to bed early'], ['be', 'hungry', 'eat', 'a sandwich'], ['miss', 'the bus', 'walk', 'to work'], ['have', 'free time', 'read', 'a book'],
    ['feel', 'stressed', 'listen', 'to music'], ['get', 'home late', 'take', 'a taxi'], ['be', 'cold', 'drink', 'hot tea'], ['have', 'a headache', 'take', 'a tablet'],
    ['wake', 'up early', 'go', 'for a run'], ['finish', 'work early', 'meet', 'friends'], ['travel', 'abroad', 'send', 'postcards'], ['be', 'bored', 'call', 'a friend'],
    ['forget', 'something', 'write', 'a note'], ['need', 'help', 'ask', 'the teacher'], ['go', 'shopping', 'take', 'a bag'], ['cook', 'dinner', 'wash', 'the dishes'],
    ['see', 'a spider', 'scream', ''], ['drink', 'coffee in the evening', 'sleep', 'badly'], ['stay', 'up late', 'feel', 'tired the next day'], ['eat', 'too much', 'feel', 'sick']];
const CSUBJ = SUBJ.filter(s => ['I', 'you', 'he', 'she', 'we', 'they', 'Anna', 'Tom'].includes(s.en));
export const COND = {
    c0: { name: '0. típus (általános igazság)', form: 'If + jelen, jelen', ex: 'If you heat ice, it melts.' },
    c1: { name: '1. típus (valós, jövő)', form: 'If + jelen, will + alapalak', ex: 'If it rains, I will stay at home.' },
    c2: { name: '2. típus (képzelt, most)', form: 'If + múlt, would + alapalak', ex: 'If I had more time, I would travel more.' },
    c3: { name: '3. típus (képzelt, múlt)', form: 'If + had + 3. alak, would have + 3. alak', ex: 'If I had studied harder, I would have passed.' },
    cmix: { name: 'Vegyes (múlt feltétel, jelen következmény)', form: 'If + had + 3. alak, would + alapalak', ex: 'If I had taken the job, I would live in London now.' },
    wish: { name: 'I wish / If only', form: 'wish + múlt (most) / wish + had + 3. alak (múlt)', ex: 'I wish I had more time. I wish I had studied harder.' },
};
const S3 = (s, v) => (s.p === '3' ? v.s3 : v.base);
function NegPres(s, vb) { const v = VF(vb); if (vb === 'be') return `${BE[s.p][0]} not`; return `${s.p === '3' ? 'does' : 'do'} not ${v.base}`; }
function Pres(s, vb) { if (vb.startsWith('not ')) return NegPres(s, vb.slice(4)); if (vb.startsWith('don’t ')) return NegPres(s, vb.slice(6)); return vb === 'be' ? BE[s.p][0] : S3(s, VF(vb)); }
const Past2 = (s, vb) => (vb === 'be' ? 'were' : VF(vb).past);
function CondParts(type, s1, s2, p) {
    const [cv, co, rv, ro] = p, vC = VF(cv), vR = VF(rv);
    switch (type) {
        case 'c1': return [Pres(s1, cv), co, 'will ' + vR.base, ro, cv, rv];
        case 'c2': return [Past2(s1, cv), co, 'would ' + vR.base, ro, cv, rv];
        case 'c3': return ['had ' + vC.pp, co, 'would have ' + vR.pp, ro, cv, rv];
        case 'cmix': return ['had ' + vC.pp, co, 'would ' + vR.base, (ro + ' now').trim(), cv, rv];
    }
}
function CondExercise(type) {
    if (type === 'c0' && Chance(0.65)) {
        const [cv, co, rv, ro] = randomItem(ROUTINES), sj = randomItem(CSUBJ);
        const S2 = { ...sj, en: { Anna: 'she', Tom: 'he' }[sj.en] || sj.en };
        const a = Pres(sj, cv), b = Pres(S2, rv);
        const iff = `If ${sj.en} ${a} ${co}`.trim(), res = `${S2.en} ${b} ${ro}`.trim();
        const text = `${iff}, ${res}.`;
        const pick = randomItem(['fillA', 'fillB', 'choice', 'order']);
        if (pick === 'fillA') return { type: 'fill', q: `${COND.c0.name} – szokás: If ${sj.en} ___ (${cv}) ${co}, ${res}.`.replace(/\s+/g, ' '), a: Variants(a), hint: COND.c0.form };
        if (pick === 'fillB') return { type: 'fill', q: `${COND.c0.name} – szokás: ${iff}, ${S2.en} ___ (${rv}) ${ro}.`.replace(/\s+/g, ' ').replace(' .', '.'), a: Variants(b), hint: COND.c0.form };
        if (pick === 'choice') return { type: 'choice', q: `${COND.c0.name} – mindig így szokott lenni. Melyik a legjobb?`, options: shuffle([text, `If ${sj.en} will ${VF(cv).base} ${co}, ${res}.`.replace(/\s+/g, ' '), `If ${sj.en} ${VF(cv).past} ${co}, ${S2.en} would ${VF(rv).base} ${ro}.`.replace(/\s+/g, ' ').replace(' .', '.')]), a: text, hint: COND.c0.form };
        return { type: 'order', q: `${COND.c0.name}: rakd sorba.`, a: [text.replace(',', ''), `${capitalize(res)} ${iff.replace(/^If/, 'if')}.`], keep: KeepCap(text) };
    }
    if (type === 'c0') {
        const f = randomItem(FACTS);
        const s1 = { en: f[0], p: ['I'].includes(f[0]) ? '1' : ['you', 'plants', 'people', 'the streets'].includes(f[0]) ? 'pl' : '3' };
        const s2 = { en: f[3], p: ['I'].includes(f[3]) ? '1' : ['you', 'they', 'the streets'].includes(f[3]) ? 'pl' : '3' };
        const a = Pres(s1, f[1]), b = Pres(s2, f[4]);
        const text = `If ${f[0]} ${a}${f[2] ? ' ' + f[2] : ''}, ${f[3]} ${b}${f[5] ? ' ' + f[5] : ''}.`;
        const pick = randomItem(['fillB', 'choice', 'order']);
        if (pick === 'fillB') return { type: 'fill', q: `${COND.c0.name}: If ${f[0]} ${a}${f[2] ? ' ' + f[2] : ''}, ${f[3]} ___ (${f[4].replace('not ', 'not / ')})${f[5] ? ' ' + f[5] : ''}.`, a: Variants(b), hint: COND.c0.form };
        if (pick === 'choice') {
            const w = [`If ${f[0]} ${a}${f[2] ? ' ' + f[2] : ''}, ${f[3]} will ${f[4].replace(/^not /, 'not ')}${f[5] ? ' ' + f[5] : ''}.`, `If ${f[0]} will ${f[1].replace(/^not /, 'not ')}${f[2] ? ' ' + f[2] : ''}, ${f[3]} ${b}${f[5] ? ' ' + f[5] : ''}.`];
            return { type: 'choice', q: `${COND.c0.name} – általános igazság. Melyik a legjobb?`, options: shuffle([text, ...w.filter(x => x !== text)]), a: text, hint: COND.c0.form };
        }
        return { type: 'order', q: `${COND.c0.name}: rakd sorba.`, a: [text.replace(',', '')], keep: [] };
    }
    if (type === 'wish') {
        const p = randomItem(PAIRS), s = randomItem(CSUBJ), past = Chance(0.5);
        const v = VF(p[0]);
        const ans = past ? 'had ' + v.pp : (p[0] === 'be' ? 'were' : v.past);
        const who = randomItem([{ en: 'I', p: '1' }, { en: 'she', p: '3' }, { en: 'we', p: 'pl' }]);
        const w = who.en === 'I' ? 'I wish' : who.en === 'she' ? 'She wishes' : 'We wish';
        const sub = s.en === who.en ? (who.en === 'I' ? 'I' : who.en) : s.en;
        const extra = past ? (Chance(0.5) ? ' last year' : '') : '';
        return { type: 'fill', q: `I wish – ${past ? 'múltbeli sajnálkozás' : 'jelenbeli kívánság'}: ${w} ${sub === 'I' ? 'I' : sub} ___ (${p[0]}) ${p[1]}${extra}.`, a: Variants(ans), hint: past ? 'wish + had + 3. alak' : 'wish + múlt idő (be → were)' };
    }
    let p = randomItem(PAIRS);
    // vegyes tipusban a fomondat "now"-t kap: idohatarozos fomondat oda nem illik
    const STATE = ['be', 'have', 'live', 'feel', 'know', 'work', 'speak', 'drive', 'cycle', 'spend', 'keep', 'grow', 'cook', 'move', 'rent', 'own', 'talk', 'stay', 'teach'];
    while ((type === 'cmix' && (!STATE.includes(p[2]) || /tomorrow|today|on time|faster|early|earlier|every|more often|at the gate/.test(p[3] + ' ' + p[1])))
        || (type === 'c3' && /today|tomorrow/.test(p[1] + ' ' + p[3]))) p = randomItem(PAIRS);
    const s1 = randomItem(CSUBJ), s2 = s1;
    const S2 = s2 === s1 ? ({ ...s1, en: { I: 'I', you: 'you', we: 'we', they: 'they', he: 'he', she: 'she', Anna: 'she', Tom: 'he' }[s1.en] }) : s2;
    const [cvg, co, rvg, ro] = CondParts(type, s1, S2, p);
    const iff = `If ${s1.en} ${cvg} ${co}`.replace(/\s+/g, ' ');
    const res = `${S2.en} ${rvg} ${ro}`.replace(/\s+/g, ' ');
    const text = `${iff}, ${res}.`;
    const C = COND[type];
    const pick = randomItem(['fillA', 'fillB', 'choice', 'order', 'which']);
    if (pick === 'fillA') return { type: 'fill', q: `${C.name}: If ${s1.en} ___ (${p[0]}) ${co}, ${res}.`.replace(/\s+/g, ' '), a: Variants(cvg), hint: C.form };
    if (pick === 'fillB') return { type: 'fill', q: `${C.name}: ${iff}, ${S2.en} ___ (${p[2]}) ${ro}.`.replace(/\s+/g, ' '), a: Variants(rvg), hint: C.form };
    if (pick === 'which') return { type: 'choice', q: `Melyik típusú feltételes mondat? „${text}”`, options: ['0. típus', '1. típus', '2. típus', '3. típus', 'vegyes'], a: { c1: '1. típus', c2: '2. típus', c3: '3. típus', cmix: 'vegyes' }[type], hint: 'Nézd meg az igeidőket mindkét tagmondatban.' };
    if (pick === 'choice') {
        const others = ['c1', 'c2', 'c3'].filter(x => x !== type).map(o => { const [a, , b] = CondParts(o, s1, S2, p); return `If ${s1.en} ${a} ${co}, ${S2.en} ${b} ${ro}.`.replace(/\s+/g, ' '); });
        const bad = `If ${s1.en} would ${VF(p[0]).base} ${co}, ${S2.en} ${rvg} ${ro}.`.replace(/\s+/g, ' ');
        const optsAll = shuffle([text, ...shuffle([...others, bad]).slice(0, 2)]);
        return { type: 'choice', q: `${C.name} (${C.form}) – melyik a helyes?`, options: optsAll, a: text, hint: 'Az if után soha nem áll will vagy would.' };
    }
    return { type: 'order', q: `${C.name}: rakd sorba a szavakat.`, a: [text.replace(',', ''), `${capitalize(res)} ${iff.replace(/^If/, 'if')}.`], keep: KeepCap(text) };
}

// ---------------- muveltetes (have something done, make/let/get someone do) ----------------
const SERVICES = [['POSS hair', 'cut'], ['POSS car', 'repair'], ['the house', 'paint'], ['POSS eyes', 'test'], ['the windows', 'clean'], ['a new kitchen', 'fit'],
    ['the documents', 'translate'], ['the photos', 'print'], ['the roof', 'fix'], ['POSS teeth', 'check'], ['the flat', 'clean'], ['the washing machine', 'repair'],
    ['POSS suit', 'clean'], ['the lock', 'change'], ['the grass', 'cut'], ['a dress', 'make'], ['POSS computer', 'fix'], ['the tyres', 'change'], ['the carpets', 'clean'], ['POSS bike', 'service']];
const CAUS_T = { ps: ['every month', 'once a year', 'every spring'], past: ['yesterday', 'last week', 'two days ago'], pc: ['at the moment', 'this week'], going: ['next week', 'on Saturday'], pp: ['recently', 'this month'], will: ['tomorrow', 'next month'] };
// make / let: a "causer" az alany (My boss made me work late). have / get: az alany intezi, a masik szemely a targy (I had the waiter bring the bill).
// [ige, alany (null = valaszthato alany), targy (null = szemelyes nevmas), cselekves]
const MAKE = [
    ['make', 'POSS boss', null, 'work late'], ['make', 'the teacher', null, 'write the test again'], ['make', 'POSS mother', null, 'tidy the room'], ['make', 'the sad film', null, 'cry'],
    ['make', 'the coach', null, 'run ten laps'], ['make', 'the doctor', null, 'stay in bed'], ['make', 'POSS father', null, 'wash the car'], ['make', 'the police officer', null, 'show the documents'],
    ['let', 'POSS parents', null, 'go to the party'], ['let', 'the teacher', null, 'leave early'], ['let', 'POSS friend', null, 'use the car'], ['let', 'the guard', null, 'enter the building'],
    ['let', 'POSS boss', null, 'work from home'], ['let', 'POSS grandmother', null, 'stay up late'], ['let', 'the manager', null, 'take a day off'],
    ['get', null, 'POSS brother', 'help with the project'], ['get', null, 'the mechanic', 'check the brakes'], ['get', null, 'POSS neighbour', 'water the plants'], ['get', null, 'POSS sister', 'lend some money'],
    ['get', null, 'the shop assistant', 'wrap the present'], ['get', null, 'a friend', 'fix the computer'],
    ['have', null, 'the receptionist', 'call a taxi'], ['have', null, 'the waiter', 'bring the bill'], ['have', null, 'the assistant', 'send the letters'], ['have', null, 'the plumber', 'look at the shower'],
    ['have', null, 'the students', 'read the text aloud'], ['have', null, 'the hotel', 'clean the room again'],
];
function CausExercise(sub) {
    const H = 'make / let / have + valaki + alapalak; get + valaki + to + alapalak';
    if (sub === 'make') {
        const [vb, subjP, objP, act] = randomItem(MAKE);
        const who = randomItem(CSUBJ), other = randomItem(CSUBJ.filter(x => x.en !== who.en));
        const S = subjP ? capitalize(subjP.replace('POSS', other.poss)) : SubjCap(who, true);
        const third = subjP ? true : who.p === '3';
        const O = objP ? objP.replace('POSS', who.poss) : (subjP ? who.obj : other.obj);
        const v = VF(vb), past = Chance(0.6);
        const verb = past ? v.past : (third ? v.s3 : v.base);
        const [a0, ...arest] = act.split(' ');
        const after = arest.length ? ' ' + arest.join(' ') : '';
        const right = `${S} ${verb} ${O} ${vb === 'get' ? 'to ' : ''}${act}.`;
        const w1 = `${S} ${verb} ${O} ${vb === 'get' ? '' : 'to '}${act}.`;
        const w2 = `${S} ${verb} ${O} ${VF(a0).ing}${after}.`;
        if (Chance(0.5)) return { type: 'choice', q: `Műveltetés: ${vb} + valaki + ${vb === 'get' ? 'to + ige' : 'ige'} – melyik a helyes?`, options: shuffle([right, w1, w2]), a: right, hint: H };
        return { type: 'fill', q: `Műveltetés (${vb}): ${S} ${verb} ${O} ___ (${a0})${after}.`, a: Variants(vb === 'get' ? 'to ' + a0 : a0), hint: H };
    }
    const t = randomItem(Object.keys(CAUS_T)), s = randomItem(CSUBJ), [o, vb] = randomItem(SERVICES);
    const obj = o.replace('POSS', s.poss), pp = VF(vb).pp, time = randomItem(CAUS_T[t]);
    const g = Group(t, s, VF('have'));
    const vg = g.st ? g.st[0] : [g.aux, ...g.rest].join(' ');
    const S = SubjCap(s, true);
    const text = `${S} ${vg} ${obj} ${pp} ${time}.`;
    const pick = randomItem(['fill', 'fill2', 'choice', 'order', 'transform']);
    const hint = 'have (megfelelő igeidőben) + tárgy + 3. alak';
    if (pick === 'fill') return { type: 'fill', q: `Műveltetés (${TENSES[t].name}): ${S} ___ (have) ${obj} ${pp} ${time}.`, a: Variants(vg), hint };
    if (pick === 'fill2') return { type: 'fill', q: `Műveltetés (${TENSES[t].name}): ${S} ${vg} ${obj} ___ (${vb}) ${time}.`, a: [pp], hint: 'a tárgy után a 3. alak jön' };
    if (pick === 'choice') {
        const g2 = Group(t, s, VF(vb));
        const self = `${S} ${g2.st ? g2.st[0] : [g2.aux, ...g2.rest].join(' ')} ${obj} ${time}.`;
        return { type: 'choice', q: 'Műveltetés: melyik mondat jelenti, hogy valaki MÁS (egy szakember) csinálja meg neki?', options: shuffle([text, self, `${S} ${vg} ${pp} ${obj} ${time}.`]), a: text, hint };
    }
    if (pick === 'transform') {
        const past = Chance(0.5), when = past ? 'yesterday' : 'next week';
        const ans = `${S} ${past ? 'had' : BE[s.p][0] + ' going to have'} ${obj} ${pp} ${when}.`;
        return { type: 'fill', q: `Mondd műveltetéssel (have + tárgy + 3. alak), ugyanabban az igeidőben: „A professional ${past ? VF(vb).past : 'is going to ' + vb} ${obj} ${when}.” → ${S} …`, a: Variants(ans).flatMap(x => [x, x.replace(/\.$/, '')]), hint, long: true };
    }
    return { type: 'order', q: 'Műveltetés: rakd sorba a szavakat.', a: [text], keep: KeepCap(text) };
}

// ---------------- szenvedo szerkezet ----------------
// [targy, tobbes, ige, kiegeszites, rutin (rendszeresen tortenik: jelen idoben is hasznalhato)]
const PASS = [['the room', 0, 'clean', '', 1], ['the letters', 1, 'send', '', 1], ['this bridge', 0, 'build', 'in 1905', 0], ['these cars', 1, 'make', 'in Germany', 1], ['the tickets', 1, 'sell', 'online', 1],
    ['the windows', 1, 'wash', '', 1], ['the report', 0, 'write', 'by the manager', 0], ['the house', 0, 'paint', '', 0], ['the parcels', 1, 'deliver', 'in the morning', 1], ['the results', 1, 'check', 'carefully', 1],
    ['the book', 0, 'translate', 'into Hungarian', 0], ['my bike', 0, 'steal', '', 0], ['the guests', 1, 'invite', 'to the wedding', 0], ['rice', 0, 'grow', 'in Asia', 1], ['English', 0, 'speak', 'in many countries', 1],
    ['the meeting', 0, 'cancel', '', 0], ['the computer', 0, 'repair', '', 0], ['the emails', 1, 'answer', 'within a day', 1], ['the exam papers', 1, 'mark', 'by two teachers', 1], ['the old factory', 0, 'close', '', 0],
    ['dinner', 0, 'serve', 'at seven', 1], ['the streets', 1, 'clean', 'at night', 1], ['the museum', 0, 'visit', 'by thousands of tourists', 1], ['the new hospital', 0, 'open', 'by the mayor', 0],
    ['the film', 0, 'show', 'on TV', 0], ['the rubbish', 0, 'collect', 'on Mondays', 1], ['the documents', 1, 'sign', 'by the director', 0], ['the prize', 0, 'give', 'to the best student', 0],
    ['the cake', 0, 'cut', 'into eight pieces', 0], ['the patients', 1, 'examine', 'by a doctor', 1], ['the castle', 0, 'build', 'in the 13th century', 0], ['coffee', 0, 'grow', 'in Brazil', 1],
    ['the lessons', 1, 'record', '', 1], ['the plants', 1, 'water', 'every evening', 1], ['the car', 0, 'wash', '', 0], ['the thief', 0, 'catch', 'by the police', 0], ['the songs', 1, 'write', 'by a famous singer', 0],
    ['the money', 0, 'steal', 'from the bank', 0], ['the roads', 1, 'repair', 'in summer', 1], ['the instructions', 1, 'print', 'in five languages', 1]];
const PASS_T = { ps: ['every day', 'every week', 'usually', ''], past: ['yesterday', 'last year', 'two days ago', ''], pp: ['already', 'recently', 'this week'], will: ['tomorrow', 'next week', 'soon'], pc: ['at the moment', 'right now'], pastc: ['when we arrived'], going: ['next month'] };
function PassExercise() {
    const [o, pl, vb, extra, routine] = randomItem(PASS);
    // altalanos tenyek / szokasok (rice is grown in Asia, the rubbish is collected on Mondays): csak egyszeru jelen, ido nelkul
    const general = /^(every|on [A-Z]|at night|in summer|in the morning|at seven|in Asia|in Brazil|in many|in Germany|online|in five|by thousands|within a day)/.test(extra);
    const t = general ? 'ps' : randomItem(Object.keys(PASS_T).filter(k => routine || !['ps', 'pc'].includes(k)));
    let time = general ? '' : randomItem(PASS_T[t]);
    if (/^in (1|the )/.test(extra)) { if (t !== 'past') return PassExercise(); time = ''; }
    const v = VF(vb), p = pl ? 'pl' : '3';
    const be = { ps: BE[p][0], past: BE[p][1], pp: (pl ? 'have' : 'has') + (time === 'already' ? ' already' : '') + ' been', will: 'will be', pc: BE[p][0] + ' being', pastc: BE[p][1] + ' being', going: BE[p][0] + ' going to be' }[t];
    if (time === 'already') time = '';
    if (time === 'usually') { time = ''; }
    const vg = `${be} ${v.pp}`;
    const tail = [extra, time].filter(Boolean).join(' ');
    const L = (x) => `${capitalize(o)} ${x} ${tail}`.replace(/\s+/g, ' ').trim() + '.';
    const text = L(vg);
    const hint = 'be (megfelelő igeidőben) + 3. alak';
    const pick = randomItem(['fill', 'fill', 'choice', 'order', 'active']);
    if (pick === 'fill') return { type: 'fill', q: `Szenvedő (${TENSES[t].name}): ${capitalize(o)} ___ (${vb}) ${tail}.`.replace(/\s+/g, ' ').replace(' .', '.'), a: [...Variants(vg), ...Variants(vg.replace(' already', ''))], hint };
    if (pick === 'choice') {
        const first = be.split(' ')[0];
        const swap = { is: 'are', are: 'is', was: 'were', were: 'was', has: 'have', have: 'has' }[first];
        const w = [L(v.pp), L(`${be} ${v.ing}`), swap ? L(`${[swap, ...be.split(' ').slice(1)].join(' ')} ${v.pp}`) : L(`${be} ${v.base}`)];
        return { type: 'choice', q: `Szenvedő szerkezet (${TENSES[t].name}) – melyik a helyes?`, options: shuffle([text, ...[...new Set(w)].filter(x => x !== text).slice(0, 2)]), a: text, hint };
    }
    if (pick === 'active' && ['ps', 'past', 'will'].includes(t) && !/^by /.test(extra)) {
        const act = t === 'ps' ? (pl ? v.base : v.s3) : t === 'past' ? v.past : 'will ' + v.base;
        const subj = 'Someone';
        const actS = t === 'ps' ? v.s3 : act;
        return { type: 'fill', q: `Írd át szenvedőbe: „${subj} ${actS} ${o} ${tail}.”`.replace(/\s+/g, ' ').replace(' .', '.'), a: Variants(text).flatMap(x => [x, x.replace(/\.$/, '')]), hint: 'a tárgy lesz az alany; be + 3. alak; a someone elmarad', long: true };
    }
    return { type: 'order', q: `Szenvedő (${TENSES[t].name}): rakd sorba.`, a: [text], keep: KeepCap(text) };
}

// ---------------- temak ----------------
export const GRAM_TOPICS = [
    { group: 'Igeidők', items: Object.entries(TENSES).map(([k, t]) => ({ id: k, name: t.name, hu: t.hu })) },
    { group: 'Feltételes mód', items: Object.entries(COND).map(([k, c]) => ({ id: k, name: c.name, hu: c.form })) },
    { group: 'Műveltetés és szenvedő', items: [
        { id: 'caus', name: 'Műveltetés: have something done', hu: 'have + tárgy + 3. alak' },
        { id: 'make', name: 'Műveltetés: make / let / get / have someone', hu: 'make me do, let me go, get him to help' },
        { id: 'passive', name: 'Szenvedő szerkezet', hu: 'be + 3. alak' },
    ] },
    { group: 'Alapok és egyéb nyelvtan', items: Object.entries(TOPICS2_NAME).map(([id, name]) => ({ id, name, hu: '' })) },
    { group: 'Vegyes', items: [
        { id: 'mix-tenses', name: 'Minden igeidő vegyesen', hu: '' }, { id: 'mix-cond', name: 'Minden feltételes mondat vegyesen', hu: '' }, { id: 'mix-all', name: 'Minden vegyesen', hu: '' },
    ] },
];
export const TOPIC_NAME = Object.fromEntries(GRAM_TOPICS.flatMap(g => g.items.map(i => [i.id, i.name])));

function One(topic) {
    if (TOPICS2[topic]) return TOPICS2[topic]();
    if (TENSES[topic]) return TenseExercise(topic);
    if (COND[topic]) return CondExercise(topic);
    if (topic === 'caus') return CausExercise('have');
    if (topic === 'make') return CausExercise('make');
    if (topic === 'passive') return PassExercise();
    if (topic === 'mix-tenses') return TenseExercise(randomItem(Object.keys(TENSES)));
    if (topic === 'mix-cond') return CondExercise(randomItem(Object.keys(COND)));
    return One(randomItem([...Object.keys(TENSES), ...Object.keys(COND), 'caus', 'make', 'passive', ...Object.keys(TOPICS2)]));
}
// n kulonbozo feladat egy temabol (vagy temak listajabol)
export function makeExercises(topic, n = 10) {
    const topics = Array.isArray(topic) ? topic : [topic];
    const out = [], seen = new Set();
    for (let k = 0; out.length < n && k < n * 20; k++) {
        const t = topics[out.length % topics.length];
        let ex;
        try { ex = makeFresh(() => One(t), e => `${e.q}|${e.a}`, 12); } catch (e) { continue; }
        if (!ex || seen.has(ex.q + '|' + ex.a)) continue;
        seen.add(ex.q + '|' + ex.a);
        out.push(ex);
    }
    return out;
}

// ---------------- tanfolyamhoz: feladatok fajtankent ----------------
// choice = felismeres, fill = kitoltes, transform = atalakitas (tagado/kerdo/szenvedo/muveltetes), order = szorend
export function exKind(ex) {
    if (ex.type === 'choice') return 'choice';
    if (ex.type === 'order') return 'order';
    return /Írd át|tedd tagadóvá|tedd kérdővé|Mondd műveltetéssel/.test(ex.q) ? 'transform' : 'fill';
}
// egy feladat a megadott temakbol, lehetoleg a kert fajtabol (kind = null: barmelyik)
export function makeOne(topics, kind = null) {
    const list = Array.isArray(topics) ? topics : [topics];
    let ex = null;
    for (let k = 0; k < 60; k++) {
        try { ex = One(randomItem(list)); } catch (e) { continue; }
        if (ex && (!kind || exKind(ex) === kind)) return ex;
    }
    return ex;
}
// mely fajtak fordulnak elo eleg gyakran ezeknel a temaknal
export function kindsOf(topics) {
    const c = { choice: 0, fill: 0, transform: 0, order: 0 };
    const list = Array.isArray(topics) ? topics : [topics];
    for (let k = 0; k < 300; k++) { try { c[exKind(One(randomItem(list)))]++; } catch (e) { /* */ } }
    return Object.keys(c).filter(k => c[k] >= 12);
}
