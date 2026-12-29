// Vegtelen mondatgenerator AI nelkul: alany + ige + targy + hely + ido, igeidokkel,
// tagado es kerdo formaval, gyakorisagi hatarozokkal es osszetett mondatokkal.
// Minden mondathoz megadjuk a reszek magyar jelenteset (sugonak) es az elfogadhato sorrendeket.
import { capitalize, randomItem } from '../util.js';

const SUBJ = [
    { en: 'I', hu: 'én', p: '1s' }, { en: 'you', hu: 'te / ti', p: '2' }, { en: 'he', hu: 'ő (fiú)', p: '3s' },
    { en: 'she', hu: 'ő (lány)', p: '3s' }, { en: 'we', hu: 'mi', p: 'pl' }, { en: 'they', hu: 'ők', p: 'pl' },
    { en: 'Anna', hu: 'Anna', p: '3s' }, { en: 'Tom', hu: 'Tom', p: '3s' }, { en: 'my brother', hu: 'a bátyám / öcsém', p: '3s' },
    { en: 'my parents', hu: 'a szüleim', p: 'pl' }, { en: 'the children', hu: 'a gyerekek', p: 'pl' }, { en: 'our teacher', hu: 'a tanárunk', p: '3s' },
];

// base|3. szemely|mult|3. alak|ing|magyar (fonevi igenev)
const V = s => { const [base, s3, past, pp, ing, hu] = s.split('|'); return { base, s3, past, pp, ing, hu }; };
const VERBS = [
    { v: V('read|reads|read|read|reading|olvasni'), o: [['books', 'könyveket'], ['the newspaper', 'az újságot'], ['a magazine', 'egy magazint']], pl: [['at home', 'otthon'], ['in the park', 'a parkban'], ['on the bus', 'a buszon']] },
    { v: V('play|plays|played|played|playing|játszani'), o: [['tennis', 'teniszt'], ['football', 'focit'], ['the guitar', 'gitáron'], ['computer games', 'számítógépes játékokkal']], pl: [['in the park', 'a parkban'], ['at school', 'az iskolában'], ['at home', 'otthon']] },
    { v: V('eat|eats|ate|eaten|eating|enni'), o: [['breakfast', 'reggelit'], ['pizza', 'pizzát'], ['fruit', 'gyümölcsöt'], ['soup', 'levest']], pl: [['in the kitchen', 'a konyhában'], ['at home', 'otthon'], ['at work', 'a munkahelyen']] },
    { v: V('drink|drinks|drank|drunk|drinking|inni'), o: [['coffee', 'kávét'], ['tea', 'teát'], ['water', 'vizet'], ['orange juice', 'narancslevet']], pl: [['in the kitchen', 'a konyhában'], ['at work', 'a munkahelyen'], ['in a café', 'egy kávézóban']] },
    { v: V('watch|watches|watched|watched|watching|nézni'), o: [['TV', 'tévét'], ['films', 'filmeket'], ['the news', 'a híreket']], pl: [['at home', 'otthon'], ['in the living room', 'a nappaliban']] },
    { v: V('cook|cooks|cooked|cooked|cooking|főzni'), o: [['dinner', 'vacsorát'], ['soup', 'levest'], ['pasta', 'tésztát']], pl: [['in the kitchen', 'a konyhában'], ['at home', 'otthon']] },
    { v: V('write|writes|wrote|written|writing|írni'), o: [['emails', 'e-maileket'], ['a letter', 'egy levelet'], ['a report', 'egy jelentést']], pl: [['at work', 'a munkahelyen'], ['in the office', 'az irodában'], ['at home', 'otthon']] },
    { v: V('learn|learns|learned|learned|learning|tanulni'), o: [['English', 'angolul'], ['new words', 'új szavakat'], ['German', 'németül']], pl: [['at school', 'az iskolában'], ['at home', 'otthon'], ['in the library', 'a könyvtárban']] },
    { v: V('visit|visits|visited|visited|visiting|meglátogatni'), o: [['my grandparents', 'a nagyszüleimet'], ['friends', 'barátokat'], ['the museum', 'a múzeumot']], pl: [['in the city', 'a városban']] },
    { v: V('buy|buys|bought|bought|buying|venni'), o: [['bread', 'kenyeret'], ['new shoes', 'új cipőt'], ['vegetables', 'zöldséget']], pl: [['at the market', 'a piacon'], ['in the city centre', 'a belvárosban'], ['at the supermarket', 'a szupermarketben']] },
    { v: V('clean|cleans|cleaned|cleaned|cleaning|takarítani'), o: [['the kitchen', 'a konyhát'], ['my room', 'a szobámat'], ['the windows', 'az ablakokat']], pl: [] },
    { v: V('speak|speaks|spoke|spoken|speaking|beszélni'), o: [['English', 'angolul'], ['German', 'németül'], ['Spanish', 'spanyolul']], pl: [['at work', 'a munkahelyen'], ['at school', 'az iskolában']] },
    { v: V('listen to|listens to|listened to|listened to|listening to|hallgatni'), o: [['music', 'zenét'], ['the radio', 'rádiót'], ['podcasts', 'podcastokat']], pl: [['in the car', 'az autóban'], ['at home', 'otthon'], ['on the train', 'a vonaton']] },
    { v: V('wash|washes|washed|washed|washing|mosni'), o: [['the dishes', 'mosogatni (az edényeket)'], ['the car', 'az autót'], ['the clothes', 'a ruhákat']], pl: [] },
    { v: V('meet|meets|met|met|meeting|találkozni'), o: [['friends', 'barátokkal'], ['our neighbours', 'a szomszédainkkal']], pl: [['in a café', 'egy kávézóban'], ['in the city centre', 'a belvárosban'], ['in the park', 'a parkban']] },
    { v: V('take|takes|took|taken|taking|vinni / csinálni'), o: [['photos', 'fényképeket'], ['the dog for a walk', 'sétálni a kutyát']], pl: [['in the park', 'a parkban']] },
    { v: V('make|makes|made|made|making|készíteni'), o: [['a cake', 'egy tortát'], ['sandwiches', 'szendvicseket'], ['tea', 'teát']], pl: [['in the kitchen', 'a konyhában'], ['at home', 'otthon']] },
    { v: V('use|uses|used|used|using|használni'), o: [['a laptop', 'laptopot'], ['the computer', 'a számítógépet']], pl: [['at work', 'a munkahelyen'], ['at school', 'az iskolában']] },
];
// targy nelkuli igek (mozgas, munka): ige + hely
const INTRANS = [
    { v: V('work|works|worked|worked|working|dolgozni'), pl: [['at home', 'otthon'], ['in an office', 'egy irodában'], ['in a hospital', 'egy kórházban']] },
    { v: V('go|goes|went|gone|going|menni'), pl: [['to school', 'iskolába'], ['to work', 'dolgozni'], ['to the gym', 'edzőterembe'], ['to the cinema', 'moziba']] },
    { v: V('swim|swims|swam|swum|swimming|úszni'), pl: [['in the lake', 'a tóban'], ['in the pool', 'a medencében']] },
    { v: V('run|runs|ran|run|running|futni'), pl: [['in the park', 'a parkban'], ['by the river', 'a folyóparton']] },
    { v: V('sleep|sleeps|slept|slept|sleeping|aludni'), pl: [['at home', 'otthon'], ['on the sofa', 'a kanapén']] },
    { v: V('travel|travels|travelled|travelled|travelling|utazni'), pl: [['to London', 'Londonba'], ['by train', 'vonattal'], ['abroad', 'külföldre']] },
];
// to be + kiegeszites
const BE_COMP = [['at home', 'otthon'], ['tired', 'fáradt'], ['happy', 'boldog'], ['at school', 'az iskolában'], ['in the garden', 'a kertben'], ['very busy', 'nagyon elfoglalt'], ['hungry', 'éhes'], ['late', 'késésben'], ['at work', 'a munkahelyen'], ['in London', 'Londonban']];

const TIMES = {
    simple: [['every day', 'minden nap'], ['on Sundays', 'vasárnaponként'], ['in the evening', 'esténként'], ['every morning', 'minden reggel'], ['at the weekend', 'hétvégén'], ['twice a week', 'hetente kétszer']],
    cont: [['now', 'most'], ['at the moment', 'éppen most'], ['right now', 'ebben a pillanatban']],
    past: [['yesterday', 'tegnap'], ['last week', 'múlt héten'], ['two days ago', 'két napja'], ['last summer', 'tavaly nyáron'], ['on Monday', 'hétfőn'], ['last night', 'tegnap este']],
    ppc: [['for two hours', 'két órája'], ['since morning', 'reggel óta'], ['all day', 'egész nap'], ['for a long time', 'régóta']],
    future: [['tomorrow', 'holnap'], ['next week', 'jövő héten'], ['next summer', 'jövő nyáron'], ['on Saturday', 'szombaton'], ['tonight', 'ma este']],
};
const FREQ = [['always', 'mindig'], ['usually', 'általában'], ['often', 'gyakran'], ['sometimes', 'néha'], ['never', 'soha']];

export const TOPICS = {
    mixed: { name: 'Vegyes (szint szerint)', icon: 'fa-shuffle' },
    'to-be': { name: 'To be (am, is, are)', icon: 'fa-equals' },
    'present-simple': { name: 'Present Simple', icon: 'fa-repeat' },
    frequency: { name: 'Gyakoriság (always, often…)', icon: 'fa-chart-simple' },
    'present-continuous': { name: 'Present Continuous', icon: 'fa-person-running' },
    'past-simple': { name: 'Past Simple', icon: 'fa-clock-rotate-left' },
    'present-perfect': { name: 'Present Perfect', icon: 'fa-check-double' },
    future: { name: 'Jövő idő (will, going to)', icon: 'fa-forward' },
    can: { name: 'Can / can’t', icon: 'fa-person-swimming' },
    questions: { name: 'Kérdések (kérdőszavakkal)', icon: 'fa-circle-question' },
    'past-continuous': { name: 'Past Continuous', icon: 'fa-film' },
    'past-perfect': { name: 'Past Perfect (had done)', icon: 'fa-backward' },
    'pres-perf-cont': { name: 'Present Perfect Continuous', icon: 'fa-hourglass-half' },
    cond0: { name: '0. feltételes (If you heat ice, it melts)', icon: 'fa-flask' },
    cond1: { name: '1. feltételes (If it rains, I will…)', icon: 'fa-code-branch' },
    cond2: { name: '2. feltételes (If I had…, I would…)', icon: 'fa-cloud' },
    cond3: { name: '3. feltételes (If I had known…)', icon: 'fa-clock-rotate-left' },
    compound: { name: 'Összetett mondatok', icon: 'fa-link' },
};
// a gyakorlo szintjei (1–5 = A1–C1); B2-tol egy feladat tobb mondatbol is allhat
export const LEVEL_CODES = ['', 'A1', 'A2', 'B1', 'B2', 'C1'];
export const LEVEL_INFO = ['', 'A1: egyszerű kijelentő mondatok, to be, jelen idő', 'A2: + hely, idő, tagadás, kérdés, folyamatos jelen', 'B1: + múlt idők, befejezett jelen, 1. feltételes, összetett mondat', 'B2: + minden igeidő, 2. és 3. feltételes; néha 2 mondat egyszerre', 'C1: 2–3 mondat egy feladatban, összekeverve, minden szerkezettel'];

const Chance = p => Math.random() < p;
const BE = { '1s': 'am', '2': 'are', '3s': 'is', pl: 'are' };
const BE_PAST = { '1s': 'was', '2': 'were', '3s': 'was', pl: 'were' };
const BE_NEG = { am: 'am not', is: "isn't", are: "aren't", was: "wasn't", were: "weren't" };

// egy tagmondat: { words: [...], q: kerdes-e, hu: [[szerep, magyar]], tense }
function Clause(o) {
    let s = o.subj || randomItem(SUBJ);
    // "What do I…?" furcsa: kerdesben ritkabban legyen az alany "I"
    if (!o.subj && (o.form === 'q' || o.form === 'wh') && s.en === 'I' && Chance(0.8)) s = randomItem(SUBJ.filter(x => x.en !== 'I'));
    const p = s.p;
    const tense = o.tense;
    const form = o.form; // st | neg | q | wh
    const hu = [['Ki?', s.hu]];
    if (tense === 'be') {
        const comp = randomItem(BE_COMP);
        const past = Chance(0.3);
        const be = past ? BE_PAST[p] : BE[p];
        const time = !o.noTime && Chance(0.4) ? randomItem(past ? TIMES.past : TIMES.simple.slice(1, 3)) : null;
        hu.push(['Milyen / hol?', comp[1]]);
        if (time) hu.push(['Mikor?', time[1]]);
        let w;
        if (form === 'neg') w = [s.en, BE_NEG[be], comp[0]];
        else if (form === 'q' || form === 'wh') w = [be, s.en, comp[0]];
        else w = [s.en, be, comp[0]];
        if (time) w.push(time[0]);
        return { words: w, q: form === 'q' || form === 'wh', hu, label: past ? 'to be (múlt)' : 'to be (jelen)', timeIdx: time ? w.length - 1 : -1 };
    }
    const intr = Chance(0.3);
    const entry = intr ? randomItem(INTRANS) : randomItem(VERBS);
    const v = entry.v;
    const obj = !intr ? randomItem(entry.o) : null;
    const place = entry.pl.length && (intr || (o.level >= 2 && Chance(0.5))) ? randomItem(entry.pl) : null;
    const tKey = { simple: 'simple', freq: 'simple', cont: 'cont', past: 'past', will: 'future', going: 'future', can: null, perfect: null, pastcont: 'past', pastperf: null, ppc: 'ppc', would: null, wouldhave: null }[tense];
    let time = !o.noTime && tKey && (o.level >= 2 || tense !== 'simple') && Chance(tense === 'simple' ? 0.7 : 0.8) ? randomItem(TIMES[tKey]) : null;
    let freq = tense === 'freq' ? randomItem(FREQ) : null;
    if (freq && form !== 'st' && freq[0] === 'never') freq = randomItem(FREQ.slice(0, 4));
    if (freq) time = Chance(0.5) ? null : time;
    hu.push(['Mit csinál?', v.hu]);
    if (obj) hu.push(['Mit?', obj[1]]);
    if (place) hu.push(['Hol / hová?', place[1]]);
    if (freq) hu.push(['Milyen gyakran?', freq[1]]);
    if (time) hu.push(['Mikor?', time[1]]);

    const s3 = p === '3s';
    let aux = null, main, label;
    let perfAdv = null;
    switch (tense) {
        case 'simple': case 'freq': aux = form === 'st' ? null : (s3 ? 'does' : 'do'); main = form === 'st' ? (s3 ? v.s3 : v.base) : v.base; label = 'Present Simple'; break;
        case 'cont': aux = BE[p]; main = v.ing; label = 'Present Continuous'; break;
        case 'past': aux = form === 'st' ? null : 'did'; main = form === 'st' ? v.past : v.base; label = 'Past Simple'; break;
        case 'perfect': aux = s3 ? 'has' : 'have'; main = v.pp; label = 'Present Perfect';
            perfAdv = form === 'st' ? randomItem([['just', 'éppen most'], ['already', 'már'], null]) : form === 'neg' ? randomItem([['yet', 'még (nem)'], null]) : randomItem([['ever', 'valaha'], ['yet', 'már'], null]);
            if (perfAdv) hu.push(['Határozó', perfAdv[1]]);
            break;
        case 'will': aux = 'will'; main = v.base; label = 'Future (will)'; break;
        case 'going': aux = BE[p]; main = 'going to ' + v.base; label = 'Future (going to)'; break;
        case 'can': aux = 'can'; main = v.base; label = 'can'; break;
        case 'pastcont': aux = BE_PAST[p]; main = v.ing; label = 'Past Continuous'; break;
        case 'pastperf': aux = 'had'; main = v.pp; label = 'Past Perfect'; break;
        case 'ppc': aux = s3 ? 'has' : 'have'; main = 'been ' + v.ing; label = 'Present Perfect Continuous'; break;
        case 'would': aux = 'would'; main = v.base; label = 'would'; break;
        case 'wouldhave': aux = 'would'; main = 'have ' + v.pp; label = 'would have'; break;
    }
    const NEG = { do: "don't", does: "doesn't", did: "didn't", am: "'m not", is: "isn't", are: "aren't", have: "haven't", has: "hasn't", will: "won't", can: "can't", was: "wasn't", were: "weren't", had: "hadn't", would: "wouldn't" };
    const rest = [...(obj ? [obj[0]] : []), ...(place ? [place[0]] : [])];
    let w;
    let whWord = null;
    if (form === 'st') {
        w = [s.en];
        if (aux) w.push(aux);
        if (perfAdv && perfAdv[0] !== 'yet' && perfAdv[0] !== 'ever') w.push(perfAdv[0]);
        if (freq) w.push(freq[0]);
        w.push(main, ...rest);
    } else if (form === 'neg') {
        const n = aux === 'am' ? "'m not" : NEG[aux];
        w = aux === 'am' ? [s.en === 'I' ? "I'm not" : s.en + " 'm not"] : [s.en, n];
        if (freq) w.push(freq[0]);
        w.push(main, ...rest);
        if (perfAdv && perfAdv[0] === 'yet') w.push('yet');
    } else {
        // kerdes; wh: a targyat / helyet / idot kerdezzuk
        let r = [...rest];
        if (form === 'wh') {
            const opts = [];
            if (obj) opts.push(['what', 'Mit?', () => { r = r.filter(x => x !== obj[0]); }]);
            if (place && /^(in|at|on|by) /.test(place[0])) opts.push(['where', 'Hol?', () => { r = r.filter(x => x !== place[0]); }]);
            if (place && /^to /.test(place[0])) opts.push(['where', 'Hová?', () => { r = r.filter(x => x !== place[0]); }]);
            if (time) opts.push(['when', 'Mikor?', () => { time = null; }]);
            if (tense === 'simple' || tense === 'freq') opts.push(['how often', 'Milyen gyakran?', () => { time = null; freq = null; }]);
            if (tense === 'past' || tense === 'simple') opts.push(['why', 'Miért?', () => { }]);
            const pick = opts.length ? randomItem(opts) : ['why', 'Miért?', () => { }];
            pick[2]();
            whWord = pick[0];
            hu.push(['Kérdőszó', pick[1]]);
        }
        w = [...(whWord ? [whWord] : []), aux, s.en];
        if (freq) w.push(freq[0]);
        if (perfAdv && perfAdv[0] === 'ever') w.push('ever');
        w.push(main, ...r);
        if (perfAdv && perfAdv[0] === 'yet') w.push('yet');
    }
    const timeIdx = time ? w.length : -1;
    if (time) w.push(time[0]);
    return { words: w, q: form === 'q' || form === 'wh', hu, label, timeIdx };
}

const FORM_HU = { st: 'kijelentő', neg: 'tagadó', q: 'eldöntendő kérdés', wh: 'kérdőszavas kérdés' };
const TENSE_BY_TOPIC = {
    'to-be': ['be'], 'present-simple': ['simple'], frequency: ['freq'], 'present-continuous': ['cont'], 'past-simple': ['past'],
    'present-perfect': ['perfect'], future: ['will', 'going'], can: ['can'],
    'past-continuous': ['pastcont'], 'pres-perf-cont': ['ppc'],
};

function Forms(level, topic) {
    if (topic === 'questions') return ['wh', 'wh', 'q'];
    if (topic === 'frequency') return ['st', 'st', 'neg', 'q'];
    if (level <= 1) return ['st', 'st', 'st', 'neg'];
    if (level === 2) return ['st', 'st', 'neg', 'q'];
    return ['st', 'neg', 'q', 'wh'];
}
function Tenses(level, topic) {
    if (TENSE_BY_TOPIC[topic]) return TENSE_BY_TOPIC[topic];
    if (level <= 1) return ['be', 'simple', 'simple'];
    if (level === 2) return ['be', 'simple', 'freq', 'cont'];
    if (level === 3) return ['simple', 'freq', 'cont', 'past', 'past', 'perfect', 'going', 'will'];
    return ['simple', 'cont', 'past', 'perfect', 'will', 'going', 'can', 'pastcont', 'ppc'];
}

// osszekoto szavak: [angol, magyar, mehet-e a mondat elejere]
const CONJ = [['and', 'és', false], ['but', 'de', false], ['so', 'ezért', false], ['because', 'mert', false], ['when', 'amikor', true], ['although', 'bár', true], ['before', 'mielőtt', true], ['after', 'miután', true]];

function Finish(words, q) {
    const flat = words.join(' ').replace(/ 'm not/g, "'m not").split(' ').filter(Boolean);
    flat[0] = capitalize(flat[0]);
    return { text: flat.join(' ') + (q ? '?' : '.'), tiles: flat };
}

// ugyanaz az alany masodszor: nevmassal (Anna -> she, my parents -> they)
function Pron(s) {
    if (['I', 'you', 'he', 'she', 'we', 'they'].includes(s.en)) return s;
    return { ...s, en: s.p === 'pl' ? 'they' : ['Anna', 'our teacher'].includes(s.en) ? 'she' : 'he' };
}
// feltételes mondatok: [if-tagmondat ideje, fomondat ideje, nev, magyar sugo]
const COND = {
    cond0: ['simple', 'simple', '0. típusú feltételes', 'Általános igazság: If + jelen, jelen.'],
    cond1: ['simple', 'will', '1. típusú feltételes', 'Valós lehetőség: If + jelen idő, will + ige. Az if után nincs will!'],
    cond2: ['past', 'would', '2. típusú feltételes', 'Elképzelt jelen: If + múlt idő, would + ige.'],
    cond3: ['pastperf', 'wouldhave', '3. típusú feltételes', 'Elképzelt múlt: If + had + 3. alak, would have + 3. alak.'],
};
function Conditional(kind) {
    const [t1, t2, name, tip] = COND[kind];
    const s1 = randomItem(SUBJ), s2 = Chance(0.5) ? Pron(s1) : randomItem(SUBJ);
    const a = Clause({ level: 3, tense: t1, form: Chance(0.25) ? 'neg' : 'st', subj: s1, noTime: true });
    const b = Clause({ level: 3, tense: t2, form: Chance(0.2) ? 'neg' : 'st', subj: s2, noTime: true });
    // az if-es resz elol all, vesszovel (a vesszo az utolso szo kartyajan van)
    const first = ['if', ...a.words];
    const fin = Finish([...first.slice(0, -1), first[first.length - 1] + ',', ...b.words], false);
    return {
        text: fin.text, tiles: fin.tiles, alts: [fin.tiles],
        label: name, form: 'feltételes',
        hu: [...a.hu.map(h => ['Ha… ' + h[0], h[1]]), ...b.hu.map(h => ['akkor… ' + h[0], h[1]])],
        tip: tip + ' Az if-es rész után vessző jön.',
    };
}
// Past Perfect: ami KORABBAN tortent egy masik multbeli esemenynel
function PastPerfect() {
    const s1 = randomItem(SUBJ), s2 = randomItem(SUBJ);
    const a = Clause({ level: 3, tense: 'pastperf', form: Chance(0.2) ? 'neg' : 'st', subj: s1, noTime: true });
    const b = Clause({ level: 3, tense: 'past', form: 'st', subj: s2, noTime: true });
    let words, hu;
    if (Chance(0.5)) { words = [...a.words, 'before', ...b.words]; hu = [...a.hu.map(h => ['Előbb: ' + h[0], h[1]]), ['Kötőszó', 'before = mielőtt'], ...b.hu.map(h => ['Utána: ' + h[0], h[1]])]; }
    else {
        const last = b.words.length - 1;
        const aw = [...a.words]; const hi = aw.indexOf('had'); if (hi >= 0) aw.splice(hi + 1, 0, 'already');
        words = ['when', ...b.words.slice(0, last), b.words[last] + ',', ...aw]; hu = [['Kötőszó', 'when = amikor'], ...b.hu.map(h => ['Amikor… ' + h[0], h[1]]), ...a.hu.map(h => ['addigra már… ' + h[0], h[1]])];
    }
    const fin = Finish(words, false);
    return { text: fin.text, tiles: fin.tiles, alts: [fin.tiles], label: 'Past Perfect', form: 'összetett', hu, tip: 'had + 3. alak: ami a másik múltbeli esemény ELŐTT már megtörtént.' };
}

// fo fuggveny: egy uj gyakorlo feladat. B2-tol vegyes temaban tobb mondat is lehet (C1-en 2–3), a szavaik osszekeverve.
export function makeSentence({ level = 1, topic = 'mixed' } = {}) {
    let n = 1;
    if (topic === 'mixed' && level === 4 && Chance(0.4)) n = 2;
    if (topic === 'mixed' && level >= 5) n = Chance(0.2) ? 1 : Chance(0.55) ? 2 : 3;
    if (topic !== 'mixed' && level >= 5 && Chance(0.5)) n = 2;
    if (n === 1) return OneSentence(level, topic);
    const parts = Array.from({ length: n }, () => OneSentence(level, topic));
    // minden mondat sajat irasjellel zarul (a kartyan), igy latszik, hol a mondathatar
    const withEnd = (tiles, end) => [...tiles.slice(0, -1), tiles[tiles.length - 1] + end];
    const ends = parts.map(p => p.text.slice(-1));
    const tiles = parts.flatMap((p, i) => withEnd(p.tiles, ends[i]));
    // elfogadott sorrendek: a mondatok sorrendje kotott, mondaton belul barmelyik jo valtozat
    let alts = [[]];
    parts.forEach((p, i) => { alts = alts.flatMap(pre => p.alts.slice(0, 2).map(a => [...pre, ...withEnd(a, ends[i])])); });
    const starts = []; let k = 0; parts.forEach(p => { starts.push(k); k += p.tiles.length; });
    return {
        text: parts.map(p => p.text).join(' '), tiles, alts: alts.slice(0, 8), starts, end: '',
        label: `${n} mondat: ${[...new Set(parts.map(p => p.label))].join(', ')}`, form: 'több mondat',
        hu: parts.flatMap((p, i) => p.hu.map(h => [`${i + 1}. mondat · ${h[0]}`, h[1]])),
        tip: 'Több mondat van összekeverve: minden mondat nagybetűvel kezdődik, és ponttal vagy kérdőjellel zárul. ' + parts[0].tip,
    };
}

function OneSentence(level, topic) {
    if (COND[topic]) return Conditional(topic);
    if (topic === 'past-perfect') return PastPerfect();
    if (topic === 'mixed' && level >= 3) {
        const pool = level === 3 ? ['cond0', 'cond1'] : ['cond1', 'cond2', 'cond3', 'pp'];
        if (Chance(level === 3 ? 0.12 : 0.22)) { const k = randomItem(pool); return k === 'pp' ? PastPerfect() : Conditional(k); }
    }
    const compound = topic === 'compound' || (topic === 'mixed' && level >= 5 && Chance(0.6));
    if (compound) {
        const c = randomItem(CONJ);
        const t1 = randomItem(['simple', 'past', 'past', 'cont', 'will']);
        const t2 = ['when', 'before', 'after'].includes(c[0]) && t1 === 'will' ? 'simple' : t1 === 'cont' ? 'simple' : t1;
        // a ket tagmondat kulon alannyal (vagy ugyanaz nevmassal), idohatarozo nelkul, hogy ertelmes maradjon
        const s1 = randomItem(SUBJ), s2 = Chance(0.35) ? Pron(s1) : randomItem(SUBJ.filter(x => x.en !== s1.en));
        const a = Clause({ level: 3, tense: t1, form: Chance(0.25) ? 'neg' : 'st', subj: s1, noTime: true });
        const b = Clause({ level: 2, tense: t2, form: Chance(0.2) ? 'neg' : 'st', subj: s2, noTime: true });
        const main = [...a.words, c[0], ...b.words];
        const alts = [main];
        if (c[2]) alts.push([c[0], ...b.words, ...a.words]);
        const fin = Finish(main, false);
        return {
            text: fin.text, tiles: fin.tiles, alts: alts.map(x => Finish(x, false).tiles),
            label: `összetett mondat: ${c[0]} (${c[1]})`, form: 'összetett',
            hu: [...a.hu.map(h => ['1. ' + h[0], h[1]]), ['Kötőszó', `${c[0]} = ${c[1]}`], ...b.hu.map(h => ['2. ' + h[0], h[1]])],
            tip: c[2] ? `A ${c[0]} kezdetű mellékmondat a mondat elejére is kerülhet (akkor vessző kell utána).` : `Két teljes mondat: mindkettőben alany + ige. A ${c[0]} a kettő közé kerül.`,
        };
    }
    const tense = randomItem(Tenses(level, topic));
    const form = randomItem(Forms(level, topic));
    const cl = Clause({ level, tense, form });
    const alts = [cl.words];
    // kijelento mondatban az idohatarozo a mondat elejere is mehet
    if (form === 'st' && cl.timeIdx > 0) alts.push([cl.words[cl.timeIdx], ...cl.words.slice(0, cl.timeIdx)]);
    const fin = Finish(cl.words, cl.q);
    return { text: fin.text, tiles: fin.tiles, alts: alts.map(x => Finish(x, cl.q).tiles), label: cl.label, form: FORM_HU[form], hu: cl.hu, tip: Tip(tense, form) };
}

function Tip(tense, form) {
    if (tense === 'be') return form === 'st' ? 'Alany + am/is/are + kiegészítés.' : form === 'neg' ? 'Alany + am not / isn’t / aren’t + …' : 'Kérdésben a be ige az alany elé kerül: Is she …?';
    if (form === 'st') return tense === 'freq' ? 'A gyakorisági határozó (always, often…) a fő ige ELÉ kerül.' : 'Alany + ige + tárgy + hely + idő.';
    if (form === 'neg') return 'Alany + segédige + not + ige + …';
    if (form === 'q') return 'Segédige + alany + ige + …?';
    return 'Kérdőszó + segédige + alany + ige + …?';
}

