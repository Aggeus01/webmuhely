// Vegtelen feladatok: there is, tobbes szam, melleknev vagy hatarozo, utokerdes, En is / En sem. Ugyanaz a forma, mint a gramgen2.js-ben.
import { Ch, Fill, Tr, Ord } from './gramgen2.js';
import { capitalize, randomItem } from '../util.js';

// sorba rakasnal mas helyes sorrend is johet
const Also = (ex, ...more) => ({ ...ex, a: [...ex.a, ...more.filter(Boolean)] });

// ---------- there is / there are ----------
const TH = [['in this street', ['a bank', 'banks'], ['a school', 'schools'], ['a restaurant', 'restaurants'], ['a hotel', 'hotels'], ['a bus stop', 'bus stops']],
    ['in the kitchen', ['a table', 'tables'], ['a chair', 'chairs'], ['a window', 'windows'], ['a clock', 'clocks']],
    ['on the table', ['a book', 'books'], ['a cup', 'cups'], ['a key', 'keys'], ['a phone', 'phones'], ['a letter', 'letters']],
    ['in the garden', ['a tree', 'trees'], ['a cat', 'cats'], ['a dog', 'dogs'], ['a bench', 'benches']],
    ['in the office', ['a computer', 'computers'], ['a printer', 'printers'], ['a desk', 'desks'], ['a meeting room', 'meeting rooms']]];
const TH_U = [['milk', 'in the fridge'], ['cheese', 'in the fridge'], ['water', 'in the bottle'], ['bread', 'on the table'], ['coffee', 'in the cup'], ['snow', 'in the garden']];
const NUM = ['two', 'three', 'four', 'five', 'some', 'a lot of'];
function ThereIs() {
    const [place, ...things] = randomItem(TH), [one, many] = randomItem(things), past = Math.random() < 0.25, pl = Math.random() < 0.5, t = past ? ' yesterday' : '';
    const is = past ? 'was' : 'is', are = past ? 'were' : 'are', v = pl ? are : is;
    const hint = 'egy dolog: there is (múltban was), több dolog: there are (múltban were)';
    const k = randomItem(['fill', 'fill', 'neg', 'q', 'choice', 'order', 'unc']);
    if (k === 'unc') {
        const [u, p] = randomItem(TH_U);
        return Math.random() < 0.5 ? Fill(`There ___ some ${u} ${p}. (jelen)`, ['is'], 'amit nem számolunk (milk, water, bread), az egyes szám')
            : Ch('Melyik a helyes?', `There is some ${u} ${p}.`, [`There are some ${u} ${p}.`, `It is some ${u} ${p}.`, `Some ${u} have ${p}.`], 'amit nem számolunk (milk, water, bread), az egyes szám');
    }
    const thing = pl ? `${randomItem(NUM)} ${many}` : one, text = `There ${v} ${thing} ${place}${t}.`;
    if (k === 'fill') return Fill(`There ___ ${thing} ${place}${t}. ${past ? '(múlt)' : '(jelen)'}`, [v], hint);
    if (k === 'neg') {
        const base = `There ${v} ${pl ? 'some ' + many : one} ${place}${t}.`, rest = `${pl ? 'any ' + many : one} ${place}${t}.`;
        return Tr(`tedd tagadóvá: „${base}”`, [`There ${v}n't ${rest}`, `There ${v} not ${rest}`], pl ? 'some helyett any' : 'is + not, was + not');
    }
    if (k === 'q') return Tr(`tedd kérdővé: „There ${v} ${pl ? 'some ' + many : one} ${place}${t}.”`, [`${capitalize(v)} there ${pl ? 'any ' + many : one} ${place}${t}?`], pl ? 'a be ige előre ugrik, some helyett any' : 'a be ige előre ugrik');
    if (k === 'choice') return Ch('Melyik a helyes?', text, [`There ${pl ? is : are} ${thing} ${place}${t}.`, `It ${is} ${thing} ${place}${t}.`, `${capitalize(place)} ${v} ${thing}${t}.`], hint);
    return Math.random() < 0.6 ? Also(Ord('', text, hint), `${capitalize(place)} there ${v} ${thing}${t}.`) : Ord('', `${capitalize(v)} there ${pl ? 'any ' + many : one} ${place}${t}?`, hint);
}

// ---------- tobbes szam: [egyes, tobbes, elo-e, rossz alakok] ----------
const PL = [['child', 'children', 1, 'childs', 'childrens'], ['man', 'men', 1, 'mans', 'mens'], ['woman', 'women', 1, 'womans', 'womens'], ['person', 'people', 1, 'peoples', 'persones'],
    ['mouse', 'mice', 1, 'mouses', 'mices'], ['baby', 'babies', 1, 'babys', 'babyes'], ['boy', 'boys', 1, 'boies', 'boyes'], ['wife', 'wives', 1, 'wifes', 'wifies'], ['sheep', 'sheep', 1, 'sheeps', 'sheepes'],
    ['tooth', 'teeth', 0, 'tooths', 'teeths'], ['foot', 'feet', 0, 'foots', 'feets'], ['knife', 'knives', 0, 'knifes', 'knifies'], ['leaf', 'leaves', 0, 'leafs', 'leafes'], ['shelf', 'shelves', 0, 'shelfs', 'shelfes'],
    ['box', 'boxes', 0, 'boxs', 'boxies'], ['glass', 'glasses', 0, 'glass', 'glassies'], ['watch', 'watches', 0, 'watchs', 'watchies'], ['bus', 'buses', 0, 'bus', 'busies'], ['city', 'cities', 0, 'citys', 'cityes'], ['key', 'keys', 0, 'keies', 'keyes'],
    ['potato', 'potatoes', 0, 'potatos', 'potaties'], ['tomato', 'tomatoes', 0, 'tomatos', 'tomaties'], ['photo', 'photos', 0, 'photoes', 'photies'], ['car', 'cars', 0, 'car', 'cares'], ['book', 'books', 0, 'book', 'bookes'], ['dress', 'dresses', 0, 'dress', 'dressies']];
function Plural() {
    const [one, many, , w1, w2] = randomItem(PL), n = randomItem(['two', 'three', 'four', 'five', 'six', 'ten']), hint = 'többnyire -s vagy -es; néhány szó egészen megváltozik: child, children';
    const a = /^[aeiou]/.test(one) ? 'an' : 'a';
    const frame = randomItem([(x) => `I can see ${n} ${x} in the picture.`, (x) => `There are ${n} ${x} in the picture.`, (x) => `Look at those ${x}!`, (x) => `How many ${x} can you see?`]);
    const k = randomItem(['fill', 'fill', 'choice', 'choice', 'tr', 'tr', 'order']);
    if (k === 'fill') return Fill(`${frame('___')} (${one})`, [many], hint);
    if (k === 'choice') return Ch('Melyik a helyes?', frame(many), [frame(w1), frame(w2)], hint);
    if (k === 'tr') {
        const [s, p] = randomItem([[`This ${one} is very old.`, `These ${many} are very old.`], [`That ${one} is in the picture.`, `Those ${many} are in the picture.`], [`Where is the ${one}?`, `Where are the ${many}?`], [`There is ${a} ${one} in the picture.`, `There are ${n} ${many} in the picture.`]]);
        return Tr(`tedd többes számba${/^There is/.test(s) ? ` (${n})` : ''}: „${s}”`, [p], 'a többi szó is változik: this, these; that, those; is, are');
    }
    return Also(Ord('', frame(many), hint), `In the picture there are ${n} ${many}.`, `In the picture I can see ${n} ${many}.`);
}

// ---------- melleknev vagy hatarozo ----------
const AD = { good: 'well', bad: 'badly', careful: 'carefully', slow: 'slowly', quick: 'quickly', beautiful: 'beautifully', fast: 'fast', hard: 'hard', loud: 'loudly', clear: 'clearly', quiet: 'quietly' };
// ige: alap, -s, mult, a szemely neve, illo melleknevek
const DO = [['drive', 'drives', 'drove', 'driver', ['good', 'bad', 'careful', 'slow', 'fast']], ['sing', 'sings', 'sang', 'singer', ['good', 'bad', 'beautiful', 'loud']], ['work', 'works', 'worked', 'worker', ['good', 'hard', 'quick', 'slow', 'careful']],
    ['dance', 'dances', 'danced', 'dancer', ['good', 'bad', 'beautiful']], ['play', 'plays', 'played', 'player', ['good', 'bad', 'fast']], ['speak', 'speaks', 'spoke', 'speaker', ['good', 'clear', 'quiet', 'loud', 'slow']], ['write', 'writes', 'wrote', 'writer', ['good', 'bad', 'quick', 'careful']]];
const WHO3 = ['She', 'He', 'Anna', 'Tom', 'My brother', 'My sister', 'Our neighbour', 'My friend'];
function Adverb() {
    const [, s3, past, noun, adjs] = randomItem(DO), adj = randomItem(adjs), adv = AD[adj], s = randomItem(WHO3), isP = Math.random() < 0.3, v = isP ? past : s3, t = isP ? randomItem([' yesterday', ' last night']) : '';
    const right = `${s} ${v} ${adv}${t}.`, is = isP ? 'was' : 'is';
    const hint = 'milyen? melléknév (a good singer); hogyan csinálja? határozó (sings well)';
    const wrong = adj === 'good' ? 'goodly' : adj === 'hard' ? 'hardly' : adj === 'fast' ? 'fastly' : adj;
    const k = randomItem(['fill', 'fill', 'fill2', 'choice', 'tr', 'tr', 'order']);
    if (k === 'fill') return Fill(`${s} ${v} very ___${t}. (${adj})`, [adv], hint);
    if (k === 'fill2') return Fill(`${s} ${is} a very ___ ${noun}. (${adj === adv ? adj : `${adj} vagy ${adv}`})`, [adj], hint);
    if (k === 'choice') return Ch('Melyik a helyes?', right, [`${s} ${v} ${wrong}${t}.`, `${s} ${is} ${v} ${adv}${t}.`, `${s} ${is} ${adv} ${noun}${t}.`], hint);
    if (k === 'tr') return Tr(`mondd el igével (${s3}): „${s} is a ${adj} ${noun}.”`, [`${s} ${s3} ${adv}.`], hint);
    return Also(Ord('', `${s} ${v} very ${adv}${t}.`, hint), t && `${capitalize(t.trim())} ${s} ${v} very ${adv}.`);
}

// ---------- kijelentesek a valaszokhoz es az utokerdeshez ----------
// egy mondat: [allito, tagado, segito, tagado segito]; he: 3. szemely-e
const HE = [['likes coffee', "doesn't like coffee", 'does'], ['works here', "doesn't work here", 'does'], ['lives in Budapest', "doesn't live in Budapest", 'does'], ['is tired', "isn't tired", 'is'], ['is a teacher', "isn't a teacher", 'is'], ['was at home', "wasn't at home", 'was'],
    ['can swim', "can't swim", 'can'], ['has finished', "hasn't finished", 'has'], ['has seen this film', "hasn't seen this film", 'has'], ['went home', "didn't go home", 'did'], ['bought a car', "didn't buy a car", 'did'], ['will help us', "won't help us", 'will'], ['is working', "isn't working", 'is']];
const TH3 = [['like coffee', "don't like coffee", 'do'], ['work here', "don't work here", 'do'], ['live in Budapest', "don't live in Budapest", 'do'], ['are tired', "aren't tired", 'are'], ['are ready', "aren't ready", 'are'], ['were at home', "weren't at home", 'were'],
    ['can swim', "can't swim", 'can'], ['have finished', "haven't finished", 'have'], ['have seen this film', "haven't seen this film", 'have'], ['went home', "didn't go home", 'did'], ['bought a car', "didn't buy a car", 'did'], ['will help us', "won't help us", 'will'], ['are working', "aren't working", 'are']];
const NEGA = { do: "don't", does: "doesn't", did: "didn't", is: "isn't", are: "aren't", was: "wasn't", were: "weren't", can: "can't", has: "hasn't", have: "haven't", will: "won't" };
const HE_S = [['He', 'he'], ['She', 'she'], ['Anna', 'she'], ['Tom', 'he'], ['Your brother', 'he'], ['Your sister', 'she']], TH_S = [['You', 'you'], ['They', 'they'], ['Your parents', 'they'], ['Your friends', 'they']];
function Tags() {
    const h = Math.random() < 0.5, [S, p] = randomItem(h ? HE_S : TH_S), [pos, neg, aux] = randomItem(h ? HE : TH3), isNeg = Math.random() < 0.35;
    const body = `${S} ${isNeg ? neg : pos}`, tag = `${isNeg ? aux : NEGA[aux]} ${p}`, other = `${isNeg ? NEGA[aux] : aux} ${p}`;
    const hint = 'állítás után tagadó, tagadás után állító utókérdés; a segítő ugyanaz, a végén mindig névmás áll';
    const off = ['do', 'does'].includes(aux) ? (isNeg ? `is ${p}` : `isn't ${p}`) : (isNeg ? `do ${p}` : `don't ${p}`), k = randomItem(['fill', 'fill', 'fill2', 'choice', 'tr', 'order']);
    if (k === 'fill') return Fill(`${body}, ___? (ugye?)`, [tag], hint);
    if (k === 'fill2') return Fill(`${body}, ___ ${p}? (ugye?)`, [tag.split(' ')[0]], hint);
    if (k === 'choice') return Ch('Melyik a helyes?', `${body}, ${tag}?`, [`${body}, ${other}?`, `${body}, ${off}?`], hint);
    if (k === 'tr') return Tr(`tedd a végére, hogy „ugye?”: „${body}.”`, [`${body}, ${tag}?`, `${body} ${tag}?`], hint);
    return Ord('', `${body}, ${tag}?`, hint);
}

// ---------- So do I / Neither do I ----------
// [en-allitas, en-tagadas, segito I utan, he utan, they utan]
const ME = [['I like tea.', "I don't like tea.", 'do', 'does', 'do'], ['I work a lot.', "I don't work at weekends.", 'do', 'does', 'do'], ["I'm tired.", "I'm not tired.", 'am', 'is', 'are'], ["I'm hungry.", "I'm not hungry.", 'am', 'is', 'are'], ['I was at home.', "I wasn't at home.", 'was', 'was', 'were'],
    ['I can swim.', "I can't swim.", 'can', 'can', 'can'], ["I've finished.", "I haven't finished.", 'have', 'has', 'have'], ["I've been to London.", "I haven't been to London.", 'have', 'has', 'have'], ['I went home early.', "I didn't sleep well.", 'did', 'did', 'did'], ['I saw the film.', "I didn't see the film.", 'did', 'did', 'did'], ["I'll be there.", "I won't be there.", 'will', 'will', 'will']];
const WHO_SO = [['I', 2, 'én'], ['I', 2, 'én'], ['I', 2, 'én'], ['my brother', 3, 'a bátyám'], ['my sister', 3, 'a nővérem'], ['Anna', 3, 'Anna'], ['we', 4, 'mi'], ['my parents', 4, 'a szüleim']];
function SoDoI() {
    const row = randomItem(ME), [who, c, hu] = randomItem(WHO_SO), isNeg = Math.random() < 0.45, said = isNeg ? row[1] : row[0], aux = row[c], w = isNeg ? 'Neither' : 'So';
    const right = `${w} ${aux} ${who}.`, m = isNeg ? `${hu} sem` : `${hu} is`;
    const hint = 'is: So + segítő + személy; sem: Neither + segítő + személy; a segítő az elhangzott mondatból jön';
    const off = aux === 'do' || aux === 'does' ? (c === 3 ? 'is' : c === 2 ? 'am' : 'are') : c === 3 ? 'does' : 'do';
    const k = randomItem(['fill', 'fill', 'fill2', 'choice', 'tr', 'order']);
    if (k === 'fill') return Fill(`„${said}” „${w} ___ ${who}.” (${m})`, [aux], hint);
    if (k === 'fill2') return Fill(`„${said}” „___ ${aux} ${who}.” (${m})`, [w, ...(isNeg ? ['Nor'] : [])], hint);
    if (k === 'choice') return Ch(`„${said}” Mondd: ${m}.`, right, [`${isNeg ? 'So' : 'Neither'} ${aux} ${who}.`, `${w} ${who} ${aux}.`, `${w} ${off} ${who}.`], hint);
    if (k === 'tr') return Tr(`válaszolj így: „${m}”. „${said}”`, [right, ...(isNeg ? [`Nor ${aux} ${who}.`] : [])], hint);
    return Ord(`${m}. („${said}”)`, right, hint);
}

export const TOPICS3 = { thereis: ThereIs, plural: Plural, adverb: Adverb, tags: Tags, sodoi: SoDoI };
export const TOPICS3_NAME = { thereis: 'there is / there are', plural: 'Többes szám: child, children', adverb: 'Melléknév vagy határozó: good, well', tags: 'Utókérdés: …, don\'t you?', sodoi: 'Én is, én sem: So do I, Neither do I' };
