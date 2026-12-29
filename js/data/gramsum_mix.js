// Nyelvtan roviden, Keveres ful: a mar kulon-kulon ertett szerkezetek osszekeverve. Elobb a tanar rak sorba ket mondatot,
// aztan megmutatja, mirol ismerheto fel egy szerkezet. A megalloknal a diak eloszor felismer, utana maga rakja ossze.
// A cellak formaja: gramsum_build.js; a from itt a szetkevert mondat.
import { B } from './gramsum_build.js';
import { BANK, KINDS, kindMistake } from './gramsum_ten.js';
import { orderMistake } from './gramsum_order.js';
import { shuffle } from '../util.js';
import { pickFresh } from '../freshtasks.js';

export const MIX_GROUPS = [
    { name: 'Így rakom sorba', rows: [
        { ...B('mix-order', 'ki, mit, hol, mikor', 'yesterday / dinner / Anna / at home / cooked', [['Anna', 'ki'], ['cooked', 'ige', 1], ['dinner', 'mit'], ['at home', 'hol'], ['yesterday', 'mikor']], 'Anna tegnap otthon főzte meg a vacsorát.', { name: ['a szavak helye', 'Word order'], lesson: 'order', gram: '',
            swap: 'Külön-külön már mindent megcsináltál, és érted is. Az igazi kihívás az, amikor össze vannak keverve. De segítek, és ez is menni fog! Az elsőt én rakom sorba: ki, ige, mit, hol, mikor.', ask: 'Van benne lezárult időpont?',
            yes: ['Anna cooked dinner yesterday.', 'Ott a tegnap, ezért ez sima múlt.'],
            no: ['perf-pres', 'nem, csak az látszik, hogy kész', 'Anna has cooked dinner.', 'Itt a vacsora, ezért ez befejezett jelen.'],
            why: 'Magyarul szabadon rakosgatom a szavakat, angolul nem. A hely a mondat végén áll, és utána jön az idő: {at home yesterday.}',
            test: ['Tegnap az irodában láttam Pétert.', 'I saw Peter in the office yesterday.', 'I saw yesterday Peter in the office.'] }), t: 'past' },
        { ...B('mix-chain', 'a segédigék sora', 'waiting / have / two hours / I / been / for', [['I', 'ki'], ['have been', 'segédigék', 1], ['waiting', 'ige', 1], ['for two hours', 'mióta']], 'Két órája várok.', { name: ['a segédigék sora', 'Auxiliary verbs'], lesson: 'eq6', gram: '',
            swap: 'A másodikat is én rakom össze. Először megkeresem, ki csinálja. Utána jön a lánc: a {have} harmadik alakot kér, ez a {been,} a {been} pedig itt -ing végződést kér: {waiting.}', ask: 'A {been} után -ing végződés áll?',
            yes: ['I have been waiting.', 'Én csinálom, és egy ideje tart.'],
            no: ['pass-perfpres', 'nem, harmadik alak áll utána', 'The bill has been paid.', 'Vele csinálták, ez szenvedő.'],
            why: 'A {been} kétféle mondatban is előjön, mert kétfélét kérhet. Ha folyik a dolog, -ing végződést. Ha vele csinálják, harmadik alakot. Ezért mindig nézd meg, mi áll utána!',
            test: ['A levelet már elküldték.', 'The letter has been sent.', 'The letter has been sending.'] }), t: 'pres' },
    ] },
    { name: 'Miről ismerem fel?', rows: [
        { ...B('mix-first', 'ki áll elöl?', 'by a nurse / this book / written / was', [['This book', 'amivel történik'], ['was', 'múlt', 1], ['written', '3. alak', 1], ['by a nurse', 'ki tette']], 'Ezt a könyvet egy ápoló írta.', { name: ['szenvedő vagy nem?', 'Active or passive'], lesson: 'passive', gram: 'passive',
            swap: 'Elöl egy könyv áll. A könyv nem tud írni, tehát ez szenvedő: {was written}.', ask: 'Aki elöl áll, az maga csinálja?',
            yes: ['A nurse wrote this book.', 'Az ápoló maga írta, ez sima múlt.'],
            no: ['pass-past', 'nem, vele csinálják', 'This book was written by a nurse.', 'A könyvet írták, ez szenvedő.'],
            why: 'Ezzel a kérdéssel kezdd: ki vagy mi áll elöl, és ő csinálja-e. Ha látsz egy {by} szót a végén, az is szenvedőre utal.',
            test: ['A levelet tegnap küldték el.', 'The letter was sent yesterday.', 'The letter sent yesterday.'] }), t: 'past' },
        { ...B('mix-had', 'hol áll a dolog?', 'my car / I / repaired / had', [['I', 'ki'], ['had', 'elintéztem', 1], ['my car', 'mit', 1], ['repaired', '3. alak', 1]], 'Megjavíttattam az autómat.', { name: ['műveltetés vagy befejezett múlt?', 'had it done or had done'], lesson: 'caus', gram: 'caus',
            swap: 'Nézd, hol áll az autó! A {had} és a {repaired} között van, tehát ez műveltetés.', ask: 'A dolog középen áll?',
            yes: ['I had my car repaired.', 'Más javította meg.'],
            no: ['perf-past', 'nem, a végén áll', 'I had repaired my car by six.', 'Hatra én magam javítottam meg.'],
            why: 'Ugyanazok a szavak, csak a sorrend más, és egészen mást jelent. Ezért a szavakat nem elég felismerni, a helyüket is nézd!',
            test: ['Hatra már megjavítottam az autómat.', 'I had repaired my car by six.', 'I had my car repaired by six.'] }), t: 'past' },
        { ...B('mix-if', 'will vagy would?', 'I / money / would travel / had / if I', [['If I', 'ha én'], ['had', 'múlt idejű alak', 1], ['money,', 'mit'], ['I', 'ki'], ['would travel', '-na, -ne', 1]], 'Ha lenne pénzem, utaznék.', { name: ['melyik feltételes?', 'Which conditional'], lesson: 'cond1', gram: 'c2',
            swap: 'Az {if} elárulja, hogy feltételes. A {would} pedig azt, hogy csak elképzelem.', ask: 'A másik felében {would} áll?',
            yes: ['If I had money, I would travel.', 'Csak elképzelem, most nincs pénzem.'],
            no: ['if1', 'nem, {will} áll ott', 'If I have money, I will travel.', 'Ez tényleg megtörténhet.'],
            why: 'A {had} itt nem a múltról szól, hiába múlt idejű alak. Ezért ne egyetlen szó alapján dönts, hanem nézd meg az egész mondatot!',
            test: ['Ha tudnám a választ, elmondanám.', 'If I knew the answer, I would tell you.', 'If I know the answer, I would tell you.'] }), t: 'pres' },
        { ...B('mix-before', 'melyik volt előbb?', 'the bus / when I / had left / arrived', [['When I', 'amikor én'], ['arrived,', 'később történt'], ['the bus', 'mi'], ['had left', 'előbb történt', 1]], 'Mire odaértem, a busz elment.', { name: ['melyik volt előbb?', 'Which came first'], lesson: 'pastp', gram: 'pastp',
            swap: 'Két dolog történt. Megkeresem, melyik volt előbb, és az kapja a {had} szót.', ask: 'Ez történt előbb?',
            yes: ['When I arrived, the bus had left.', 'Előbb ment el a busz, és utána értem oda.'],
            no: ['simple-past', 'nem, ez később volt', 'I arrived, then the bus left.', 'Odaértem, és csak utána ment el a busz.'],
            why: 'A {when} utáni rész mutatja, honnan nézünk vissza. Ami addigra már megtörtént, ott áll a {had}.',
            test: ['Mire felébredtem, a gyerekek elmentek.', 'When I woke up, the children had left.', 'When I had woken up, the children left.'] }), t: 'past' },
    ] },
];

// ---------- a megallok mondatai ----------
// [magyar, a mondat darabjai a helyes sorrendben, a darabok szerepe, szerkezet, mirol ismerheto fel, amivel ossze szoktak keverni]
const SENTENCES = [
    ['Tavaly Londonban dolgoztam.', ['I', 'worked', 'in London', 'last year'], ['ki', 'ige', 'hol', 'mikor'], 'past', 'Ott az időpont: {last year}. Lezárult, ezért sima múlt.', ['perf', 'cont']],
    ['Éppen főztem, amikor hívtál.', ['I', 'was', 'cooking', 'when you called'], ['ki', 'segédige', 'ige', 'mikor'], 'cont', 'A {was} után -ing végződés áll: a közepén jártam.', ['past', 'pass']],
    ['Már elküldtem a levelet.', ['I', 'have', 'sent', 'the letter'], ['ki', 'segédige', 'ige', 'mit'], 'perf', 'A {have} harmadik alakot kér, és nincs időpont: most van kész.', ['past', 'caus']],
    ['Három éve élek itt.', ['I', 'have been', 'living', 'here', 'for three years'], ['ki', 'segédigék', 'ige', 'hol', 'mióta'], 'pc', 'A {have been} után -ing áll: régebben kezdődött, és még most is tart.', ['pass', 'perf']],
    ['Mire hazaértem, a gyerekek elaludtak.', ['when I got home,', 'the children', 'had', 'fallen asleep'], ['mikor', 'ki', 'segédige', 'ige'], 'before', 'A {had} harmadik alakot kér: ez történt előbb.', ['past', 'caus']],
    ['Hatra befejezem a munkát.', ['I', 'will have', 'finished', 'the work', 'by six'], ['ki', 'segédigék', 'ige', 'mit', 'mikorra'], 'by', 'A {will have} harmadik alakot kér, és ott a határidő: {by six}.', ['caus', 'if3']],
    ['Ezt a hidat 1849-ben építették.', ['this bridge', 'was', 'built', 'in 1849'], ['amivel történik', 'segédige', 'ige', 'mikor'], 'pass', 'A híd nem épít semmit, vele csinálták: {was built}.', ['caus', 'cont']],
    ['Éppen takarítják a szobát.', ['the room', 'is being', 'cleaned'], ['amivel történik', 'segédigék', 'ige'], 'pass', 'A szoba nem takarít, vele csinálják: {is being cleaned}.', ['cont', 'pc']],
    ['A számlát már kifizették.', ['the bill', 'has been', 'paid'], ['amivel történik', 'segédigék', 'ige'], 'pass', 'A {been} után harmadik alak van, nem -ing.', ['pc', 'perf']],
    ['Tegnap levágattam a hajam.', ['I', 'had', 'my hair', 'cut', 'yesterday'], ['ki', 'segédige', 'mit', 'ige', 'mikor'], 'caus', 'A dolog a {had} és a harmadik alak között áll: más csinálta.', ['before', 'pass']],
    ['Ki fogjuk festetni a konyhát.', ['we', 'will have', 'the kitchen', 'painted'], ['ki', 'segédigék', 'mit', 'ige'], 'caus', 'A dolog középen áll: {have the kitchen painted}. Mással csináltatjuk.', ['by', 'pass']],
    ['Ha ráérek, felhívlak.', ['if I have time,', 'I', 'will', 'call', 'you'], ['ha', 'ki', 'segédige', 'ige', 'kit'], 'if1', 'A második felében {will} áll: tényleg megtörténhet.', ['if2', 'if3']],
    ['Ha gazdag lennék, sokat utaznék.', ['if I were rich,', 'I', 'would', 'travel', 'a lot'], ['ha', 'ki', 'segédige', 'ige', 'mennyit'], 'if2', 'A második felében {would} áll, és sima ige: csak elképzelem.', ['if1', 'if3']],
    ['Ha tudtam volna, szóltam volna neked.', ['if I had known,', 'I', 'would have', 'told', 'you'], ['ha', 'ki', 'segédigék', 'ige', 'kinek'], 'if3', 'Ott a {would have}: elmúlt, és már nem lehet rajta változtatni.', ['if2', 'before']],
];
// a tiz mondat keszlete is ide jon: ott a szerkezet szabalya a magyarazat, es segitsegkent nincs szerep
const FROM_BANK = Object.entries(BANK).flatMap(([kind, list]) => list.map(([hu, en]) => ({ hu, en, kind, clue: KINDS[kind].rule, others: KINDS[kind].rivals.slice(0, 2) })));
const FROM_LIST = SENTENCES.map(([hu, words, roles, kind, clue, others]) => ({ hu, en: Whole(words), words, roles, kind, clue, others }));
function Whole(words) { const s = words.join(' '); return s[0].toUpperCase() + s.slice(1) + '.'; }
function Recognise({ en, kind, clue, others }, help) {
    const good = KINDS[kind].name, choices = shuffle([kind, ...others]);
    return { kind: 'pick', key: KINDS[kind].cell, label: 'Melyik szerkezet ez?', ask: en, askLang: 'en', options: choices.map(k => KINDS[k].name), optionLang: 'hu', good, why: clue, help: help ? 'Nézd meg, ki áll elöl, mi a segédige, és mi jön utána!' : '', mistake: (k) => kindMistake(kind, choices[k]) };
}
function Arrange({ hu, en, words = en.replace(/[.!?]+$/, '').split(' '), roles, kind, clue }, help) {
    let tiles = shuffle(words);
    if (tiles.join() === words.join()) tiles = [...words].reverse();
    return { kind: 'order', key: KINDS[kind].cell, ask: hu, good: en, words, tiles, why: clue, help: help && roles ? `A sorrend: ${roles.join(', ')}.` : '', mistake: (said) => orderMistake(KINDS[kind].cell, said, words) };
}
// az elso megallonal segitseggel, az utolsonal mar segitseg nelkul; amit mar lattal, nem jon vissza, amig van uj
export function mixTasks(help) {
    const all = [...FROM_LIST, ...FROM_BANK], short = all.filter(x => x.words || (!/[.!?] /.test(x.en) && x.en.split(' ').length <= 9));
    const Next = (make, list, first = list) => {
        const Task = (s) => ({ ...make(s, help), another: () => Task(pickFresh(list.filter(x => x.kind === s.kind && x.en !== s.en), x => x.en)) });
        return Task(pickFresh(first, x => x.en));
    };
    const Which = () => Next(Recognise, all), Order = () => Next(Arrange, short, help ? FROM_LIST : short);
    return help ? [Which(), Order(), Which(), Order()] : [Which(), Which(), Order(), Which(), Order(), Order()];
}
