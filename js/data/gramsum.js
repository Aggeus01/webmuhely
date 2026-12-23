// Nyelvtan roviden (#/summary): ket tabla. Az elso a 12 igeido, a masodik a kulon esetek (szenvedo, muveltetes, tudok, kell, ha).
// Egy cella: swap = mit cserelek, when = hova tesszuk az idoben, use = mire jo; ezt olvassa el es mondja el a tanar is.
// A szovegben a {…} resz angol (angol hang mondja, ezert magyar toldalek ne tapadjon hozza). ex: elethu pelda [angol, magyar].
// lesson: a reszletes lecke lepese (data/course.js), gram: a szabad gyakorlas temaja (data/gramgen.js)
import { tokens, hungarian, tenseName } from './equation.js';

const Act = (a, t) => ({ voice: 'act', t, a, w: 0, v: 0, op: 0 });
const RED = ['F', 'H', 'B', 'P'];
// a motor mondatabol cella: a piros resz az, amit cserelunk
function FromEq(s) {
    const parts = tokens(s).map(t => ({ ...t, on: RED.includes(t.col) || (t.col === 'V' && s.voice !== 'pass' && (s.a === 'simple')) }));
    return { parts, hu: hungarian(s), tl: s };
}
// kezzel irt cella: [oszlop, szoveg, felirat, piros-e]
const Own = (list, hu, tl) => ({ parts: list.map(([col, x, cap, on]) => ({ col, x, cap, on: !!on })), hu, tl });
const Be = (t) => ({ ...Act('simple', t), voice: 'be' });

const TENSE = {
    cont: {
        pres: { lesson: 'pc', gram: 'pc', swap: 'Ebből a mondatból indulunk: {I am cooking.}',
            when: 'Most zajlik, éppen a közepén vagyok.', use: 'Ezzel mondom el, mit csinálok ebben a pillanatban, vagy mivel foglalkozom mostanában.',
            ex: ['I can’t talk, I’m cooking.', 'Nem tudok beszélni, éppen főzök.'] },
        past: { lesson: 'pastc', gram: 'pastc', swap: 'Látod, csak egy szót cserélek: {am} helyett {was}.',
            when: 'Ez már mögöttem van, de akkor éppen a közepén voltam.', use: 'Ezzel mondom el, mi volt folyamatban, amikor közbejött valami.',
            ex: ['I was cooking when you called.', 'Éppen főztem, amikor hívtál.'] },
        will: { lesson: 'future2', gram: 'futc', swap: 'Megint csak azt az egy helyet cserélem: {will be}.',
            when: 'Még előttem van. Előremutatok egy időpontra, és akkor éppen benne leszek.', use: 'Ezzel mondom el, mit fogok éppen csinálni egy adott időpontban, például mikor ne keressenek.',
            ex: ['At six I’ll be cooking.', 'Hatkor éppen főzni fogok.'] },
    },
    perf: {
        pres: { lesson: 'pp', gram: 'pp', swap: 'Most két dolgot cserélek: {am} helyett {have}, és {cooking} helyett {cooked}.',
            when: 'Mögöttem történt, de az eredménye itt van nálam.', use: 'Ezzel mondom el, mi van már kész, vagy mit próbáltam már életemben. Az nem számít, hogy mikor.',
            ex: ['I’ve cooked dinner, come and eat!', 'Megfőztem a vacsorát, gyertek enni!'] },
        past: { lesson: 'pastp', gram: 'pastp', swap: 'Egyetlen csere: {have} helyett {had}.',
            when: 'Két dolog is mögöttem van, és ez volt a korábbi.', use: 'Ezzel mondom el, mi volt már kész, mire valami más történt.',
            ex: ['I had cooked dinner before they arrived.', 'Megfőztem a vacsorát, mielőtt megérkeztek.'] },
        will: { lesson: 'future2', gram: 'futp', swap: 'A {have} elé odateszem: {will}.',
            when: 'Előttem van egy határidő, és addigra kész leszek.', use: 'Ezzel ígérek határidőt: mikorra lesz meg valami.',
            ex: ['I’ll have cooked dinner by seven.', 'Hétre megfőzöm a vacsorát.'] },
    },
    pc: {
        pres: { lesson: 'ppc', gram: 'ppc', swap: 'Itt a kettőt összeadom: {have been}, és utána {cooking}.',
            when: 'Mögöttem kezdődött, és most is tart.', use: 'Ezzel mondom el, mióta csinálok valamit. Magyarul ez sima jelen idő, ezért könnyű elrontani.',
            ex: ['I’ve been cooking since noon.', 'Dél óta főzök.'] },
        past: { lesson: 'eq6', gram: '', swap: 'Egy csere: {have} helyett {had}.',
            when: 'Egy múltbeli pillanatnál állok, és addig már egy ideje tartott a dolog.', use: 'Ezzel magyarázom meg, miért volt akkor valami úgy, ahogy volt.',
            ex: ['I was tired because I had been cooking all day.', 'Fáradt voltam, mert egész nap főztem.'] },
        will: { lesson: 'eq6', gram: '', swap: 'Elé kerül a {will}, és kész a leghosszabb.',
            when: 'Előttem van egy időpont, és akkor már egy ideje tartani fog.', use: 'Ezzel mondom el, mióta fogok akkor már csinálni valamit. Ritka, elég, ha felismered.',
            ex: ['By eight I’ll have been cooking for three hours.', 'Nyolckor már három órája főzni fogok.'] },
    },
    simple: {
        pres: { lesson: 'ps', gram: 'ps', swap: 'Itt nincs se {be}, se {have}, csak maga az ige: {I cook.}',
            when: 'Nem egy pillanatra gondolok. Volt is, lesz is, szokott lenni.', use: 'Ezzel mondom el a szokásaimat és azt, ami mindig igaz.',
            ex: ['I cook every Sunday.', 'Minden vasárnap főzök.'] },
        past: { lesson: 'past', gram: 'past', swap: 'Most magát az igét cserélem: {cook} helyett {cooked}.',
            when: 'Mögöttem van, vége, lezárult.', use: 'Ezzel mesélem el, mi történt és mikor. Ez kell minden történethez.',
            ex: ['I cooked dinner yesterday.', 'Tegnap vacsorát főztem.'] },
        will: { lesson: 'future', gram: 'will', swap: 'Az ige elé odateszem: {will}.',
            when: 'Még előttem van, most döntöttem el.', use: 'Ezzel ígérek, felajánlok valamit, vagy megmondom, szerintem mi lesz.',
            ex: ['Don’t worry, I’ll cook tonight.', 'Ne aggódj, ma este én főzök.'] },
    },
};
const TITLE = { cont: 'be + -ing', perf: 'have + 3. alak', pc: 'have been + -ing', simple: 'sima ige' };

const Pass = (t) => FromEq({ ...Act('simple', t), voice: 'pass' }), Caus = (t) => FromEq({ ...Act('simple', t), voice: 'caus' });
const W = ['W', 'I', 'ki'], V = ['V', 'cook', 'alapalak'], R = ['R', 'dinner', 'mit'];
const OTHER = {
    pass: {
        pres: { ...Pass('pres'), name: ['szenvedő, jelen', 'Passive, present'], lesson: 'passive', gram: 'passive', swap: 'A vacsora kerül az elejére, utána {is} és a harmadik alak: {cooked}.',
            when: 'Általában így szokott lenni.', use: 'Akkor kell, ha nem az a fontos, ki csinálja, hanem az, hogy mi történik a dologgal.',
            ex: ['Dinner is cooked by six every day.', 'Hatra minden nap megfőzik a vacsorát.'] },
        past: { ...Pass('past'), name: ['szenvedő, múlt', 'Passive, past'], lesson: 'passive', gram: 'passive', swap: 'Ugyanaz a csere, mint eddig: {is} helyett {was}.',
            when: 'Mögöttem van, megtörtént.', use: 'Ezzel mondom el, mi történt valamivel, ha nem tudom vagy nem akarom megmondani, ki tette.',
            ex: ['My car was stolen.', 'Ellopták az autómat.'] },
        will: { ...Pass('will'), name: ['szenvedő, jövő', 'Passive, future'], lesson: 'passive', gram: 'passive', swap: 'Ugyanoda kerül: {will be}.',
            when: 'Még előttem van.', use: 'Hivatalos levelekben, értesítésekben folyton ezzel találkozol.',
            ex: ['You will be informed by email.', 'E-mailben értesítjük.'] },
    },
    caus: {
        pres: { ...Caus('pres'), name: ['műveltetés, jelen', 'Causative, present'], lesson: 'caus', gram: 'caus', swap: 'A {have} után jön a dolog, és csak utána a harmadik alak.',
            when: 'Rendszeresen így szokott lenni.', use: 'Ezzel mondom el, hogy nem én csinálom, hanem mással csináltatom.',
            ex: ['I have my hair cut every month.', 'Minden hónapban levágatom a hajam.'] },
        past: { ...Caus('past'), name: ['műveltetés, múlt', 'Causative, past'], lesson: 'caus', gram: 'caus', swap: 'Csak egy csere: {have} helyett {had}.',
            when: 'Mögöttem van, megcsinálták nekem.', use: 'Szerelő, fodrász, orvos: ezzel mondom el, mit csináltattam meg.',
            ex: ['I had my car repaired.', 'Megjavíttattam az autómat.'] },
        will: { ...Caus('will'), name: ['műveltetés, jövő', 'Causative, future'], lesson: 'caus', gram: 'caus', swap: 'Elé kerül: {will}.',
            when: 'Még előttem van.', use: 'Ezzel mondom el, mit fogok mással megcsináltatni.',
            ex: ['I’ll have the kitchen painted.', 'Ki fogom festetni a konyhát.'] },
    },
    can: {
        pres: { ...Own([W, ['F', 'can', 'tudok', 1], V, R], 'Meg tudom főzni a vacsorát.', Be('pres')), name: ['tudok, jelen', 'can'], lesson: 'can', gram: 'can', swap: 'Az ige elé odateszem: {can}.',
            when: 'Most, nálam: képes vagyok rá.', use: 'Ezzel mondom el, mit tudok, és ezzel kérek is.',
            ex: ['I can cook, but I can’t bake.', 'Főzni tudok, de sütni nem.'] },
        past: { ...Own([W, ['F', 'could', 'tudtam', 1], V, R], 'Meg tudtam főzni a vacsorát.', Be('past')), name: ['tudtam, múlt', 'could'], lesson: 'can', gram: 'can', swap: 'Egy csere: {can} helyett {could}.',
            when: 'Mögöttem van: akkor képes voltam rá.', use: 'Ezzel mondom el, mit tudtam régen.',
            ex: ['I could swim when I was five.', 'Ötévesen már tudtam úszni.'] },
        will: { ...Own([W, ['F', 'will be able to', 'tudni fogok', 1], V, R], 'Meg fogom tudni főzni a vacsorát.', Be('will')), name: ['tudni fogok, jövő', 'will be able to'], lesson: 'can', gram: 'can', swap: 'A {can} nem állhat a {will} mellett, ezért így mondom: {will be able to}.',
            when: 'Még előttem van.', use: 'Ezzel mondom el, mire leszek képes később.',
            ex: ['Soon you’ll be able to speak English.', 'Hamarosan tudsz majd angolul beszélni.'] },
    },
    must: {
        pres: { ...Own([W, ['F', 'have to', 'kell', 1], V, R], 'Meg kell főznöm a vacsorát.', Be('pres')), name: ['kell, jelen', 'have to'], lesson: 'must', gram: 'must', swap: 'Az ige elé odateszem: {have to}.',
            when: 'Most nálam van a kötelesség.', use: 'Ezzel mondom el, mit muszáj megtennem, mert a helyzet vagy a szabály így kívánja.',
            ex: ['I have to work tomorrow.', 'Holnap dolgoznom kell.'] },
        past: { ...Own([W, ['F', 'had to', 'kellett', 1], V, R], 'Meg kellett főznöm a vacsorát.', Be('past')), name: ['kellett, múlt', 'had to'], lesson: 'must', gram: 'must', swap: 'Egy csere: {have} helyett {had}.',
            when: 'Mögöttem van.', use: 'Ezzel mondom el, mit kellett megtennem. A {must} szónak nincs múltja, ilyenkor is ez kell.',
            ex: ['I had to wait an hour.', 'Egy órát kellett várnom.'] },
        will: { ...Own([W, ['F', 'will have to', 'kell majd', 1], V, R], 'Meg kell majd főznöm a vacsorát.', Be('will')), name: ['kell majd, jövő', 'will have to'], lesson: 'must', gram: 'must', swap: 'Elé kerül: {will}.',
            when: 'Még előttem van.', use: 'Ezzel mondom el előre, mit kell majd megtenni.',
            ex: ['You’ll have to pay a deposit.', 'Foglalót kell majd fizetned.'] },
    },
    cond: {
        pres: { ...Own([['Q', 'If I had time,', 'ha…'], W, ['F', 'would', '-na, -ne', 1], V], 'Ha lenne időm, főznék.', Act('simple', 'would')), cell: ['would', 'cook'], name: ['ha lenne, most', 'Second Conditional'], lesson: 'cond1', gram: 'c2', swap: 'A {will} helyére {would} kerül, a {have} helyére pedig {had}.',
            when: 'Nem valóság, csak elképzelem, hogy most másképp van.', use: 'Ezzel álmodozom, tanácsot adok, vagy udvariasan mondok nemet.',
            ex: ['If I had time, I would cook.', 'Ha lenne időm, főznék.'] },
        past: { ...Own([['Q', 'If I had known,', 'ha…'], W, ['F', 'would', 'volna', 1], ['H', 'have', 'megvan', 1], ['V', 'cooked', '3. alak']], 'Ha tudtam volna, főztem volna.', Act('perf', 'would')), cell: ['would have', 'cooked'], name: ['ha lett volna, régen', 'Third Conditional'], lesson: 'cond2', gram: 'c3', swap: 'Ismerős csere: {would have}, és utána a harmadik alak.',
            when: 'Mögöttem van, és már nem lehet rajta változtatni.', use: 'Ezzel mondom el, mit tettem volna másképp.',
            ex: ['If I had known, I would have cooked.', 'Ha tudtam volna, főztem volna.'] },
        will: { ...Own([['Q', 'If I have time,', 'ha…'], W, ['F', 'will', 'jövő', 1], V], 'Ha lesz időm, főzök.', Act('simple', 'will')), cell: ['if…, will', 'cook'], name: ['ha lesz, valós jövő', 'First Conditional'], lesson: 'cond1', gram: 'c1', swap: 'A ha után sima jelen idő áll. A {will} csak a mondat másik felébe kerül.',
            when: 'Előttem van, és tényleg megtörténhet.', use: 'Ezzel tervezek és ígérek: ha ez meglesz, akkor az jön.',
            ex: ['If I have time, I’ll cook.', 'Ha lesz időm, főzök.'] },
    },
};

const Row = (id, label, src, make) => ({ id, label, cells: Object.fromEntries(['past', 'pres', 'will'].map(t => [t, make(src[t], t)])) });
// a tablaban a sorok sorrendje rogzitett; a tanar a be + -ing sorral kezd (walk), onnan egy-egy cserevel jut tovabb
export const TABLES = [
    { id: 'ido', label: '12 igeidő', walk: ['cont', 'perf', 'pc', 'simple'],
        rows: ['simple', 'cont', 'perf', 'pc'].map(a => Row(a, TITLE[a], TENSE[a], (c, t) => { const s = Act(a, t); return { ...FromEq(s), name: tenseName(s), ...c }; })) },
    { id: 'kulon', label: 'Külön esetek', walk: ['pass', 'caus', 'can', 'must', 'cond'],
        rows: [['pass', 'szenvedő'], ['caus', 'műveltetés'], ['can', 'tudok'], ['must', 'kell'], ['cond', 'ha…']].map(([id, label]) => Row(id, label, OTHER[id], c => c)) },
];
// az egesz ut egy listaban: { key, table, row, t, cell }
export const WALK = TABLES.flatMap(tb => tb.walk.flatMap(r => (r === 'cond' ? ['will', 'pres', 'past'] : ['pres', 'past', 'will']).map((t, i) => ({ key: `${r}-${t}`, table: tb.id, row: r, t, first: i === 0, cell: tb.rows.find(x => x.id === r).cells[t] }))));

// a tanar sora: a tablara irt mondat, aztan pontosan az a szoveg, ami a lapon is olvashato
export function talkLine({ cell: c, first }) {
    const board = c.parts.filter(p => p.col !== 'R' || c.tl.voice === 'caus') // a targy csak ott kell, ahol az ige ele kerul
        .map(p => (p.on ? `*${p.x}*` : p.x)).join(' ').replace(/\* \*/g, ' ');
    return `${first ? '[[clr]]' : ''}[[b:${board}]]${c.swap} ${c.when} ${c.use} {${c.ex[0]}} ${c.ex[1]}`;
}
