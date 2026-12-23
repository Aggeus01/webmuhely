// Nyelvtan roviden (#/summary): hat ful, mindegyik sajat tablaval: a 12 igeido, a kulon esetek (going to, kivetelek, szenvedo, muveltetes, tudok, kell) a feltetelesek (if) es a mondatepitok (gramsum_build.js), vegul a B2 es a C1 szint (gramsum_c1.js).
// Egy cella: swap = mit cserelek, when = hova tesszuk az idoben, use = mire jo; ezt olvassa el es mondja el a tanar is.
// A szovegben a {…} resz angol (angol hang mondja, ezert magyar toldalek ne tapadjon hozza). ex: elethu pelda [angol, magyar].
// lesson: a reszletes lecke lepese (data/course.js), gram: a szabad gyakorlas temaja (data/gramgen.js), to: mas gyakorlo oldal [cim, felirat, funkcio]
import { tokens, hungarian, tenseName } from './equation.js';
import { BUILD_GROUPS } from './gramsum_build.js';
import { B2_GROUPS, C1_GROUPS } from './gramsum_c1.js';

const Groups = (id, label, groups) => ({ id, label, board: label, list: groups.flatMap(g => g.rows), groups });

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
const GO = (x, cap) => ['V', x, cap, 1], HOME = ['R', 'home', 'hova'], KNOW = (x, cap) => ['V', x, cap, 1], ANS = ['R', 'the answer', 'mit'];
const VERBS_PAGE = ['#/verbs', 'Rendhagyó igék', 'verbs'];
const OTHER = {
    going: {
        pres: { ...Own([W, ['F', 'am', 'most', 1], ['B', 'going to', 'készülök'], V, R], 'Vacsorát fogok főzni, már eldöntöttem.', Act('simple', 'will')), name: ['going to, terv', 'be going to'], lesson: 'future', gram: 'going', swap: 'Az ige elé odateszem: {am going to}. Utána az ige alapalakja jön.',
            when: 'Előttem van, de már most, nálam eldőlt.', use: 'Ezzel mondom el, mit tervezek, vagy ha már látszik, hogy valami meg fog történni.',
            ex: ['I’m going to cook tonight, I’ve bought everything.', 'Ma este főzni fogok, már mindent megvettem.'] },
        past: { ...Own([W, ['F', 'was', 'akkor', 1], ['B', 'going to', 'készültem'], V, R], 'Vacsorát készültem főzni.', Act('perf', 'would')), name: ['going to, múlt', 'was going to'], lesson: 'future', gram: 'going', swap: 'Csak a be cserélődik: {am} helyett {was}.',
            when: 'Mögöttem van a terv, de többnyire nem lett belőle semmi.', use: 'Ezzel mondom el, mit akartam csinálni, és miért maradt el.',
            ex: ['I was going to cook, but I fell asleep.', 'Főzni készültem, de elaludtam.'] },
        will: { ...Own([W, ['F', 'will', 'jövő', 1], V, R], 'Meg fogom főzni a vacsorát.', Act('simple', 'will')), name: ['will vagy going to?', 'will or going to'], lesson: 'future', gram: 'will', swap: 'Itt az egész helyett csak egy szó áll: {will}.',
            when: 'Ez is előttem van, de csak most, beszéd közben döntöm el.', use: 'Ha már terveztem: {going to}. Ha most jut eszembe, felajánlom vagy ígérem: {will}.',
            ex: ['Someone’s at the door. I’ll get it.', 'Csengettek. Majd én kinyitom.'] },
    },
    irr: {
        pres: { ...Own([W, GO('go', 'alapalak'), HOME], 'Hazamegyek.', Act('simple', 'pres')), name: ['rendhagyó ige, jelen', 'Irregular verb: go'], lesson: 'eqk', to: VERBS_PAGE, swap: 'Jelenben még semmi különös, csak az ige: {I go home.}',
            when: 'Szokás, mint bármelyik igénél.', use: 'A leggyakoribb igék ilyenek: jelenben szabályosak, a múltjukat viszont külön meg kell tanulni.',
            ex: ['I go home at five.', 'Ötkor megyek haza.'] },
        past: { ...Own([W, GO('went', 'múlt idejű alak'), HOME], 'Hazamentem.', Act('simple', 'past')), name: ['rendhagyó ige, múlt', 'go, went, gone'], lesson: 'eqk', to: VERBS_PAGE, swap: 'Itt nem a végére teszek valamit, hanem az egész szót cserélem: {go} helyett {went}.',
            when: 'Mögöttem van, lezárult.', use: 'A have után pedig a harmadik alak jön, ez is más: {gone}. Ezért tanuljuk hármasban: {go, went, gone.}',
            ex: ['I went home at five.', 'Ötkor hazamentem.'] },
        will: { ...Own([W, ['F', 'will', 'jövő', 1], ['V', 'go', 'alapalak'], HOME], 'Haza fogok menni.', Act('simple', 'will')), name: ['rendhagyó ige, jövő', 'will + go'], lesson: 'eqk', to: VERBS_PAGE, swap: 'Elé kerül: {will}, és visszajön az alapalak: {go}.',
            when: 'Még előttem van.', use: 'Jövőben nincs kivétel, itt minden ige egyformán viselkedik.',
            ex: ['I’ll go home soon.', 'Nemsokára hazamegyek.'] },
    },
    state: {
        pres: { ...Own([W, KNOW('know', 'nincs -ing'), ANS], 'Tudom a választ.', Be('pres')), name: ['állapot, jelen', 'know, like, want, need'], lesson: 'eqk', swap: 'Itt nem cserélek: hiába van most, sima ige marad.',
            when: 'Nálam van, most is igaz.', use: 'Amit tudok, szeretek vagy akarok, azt nem csinálom éppen, ezért nem kap se {be} szót, se {-ing} végződést.',
            ex: ['I want a coffee.', 'Kérek egy kávét.'] },
        past: { ...Own([W, KNOW('knew', 'nincs -ing'), ANS], 'Tudtam a választ.', Be('past')), name: ['állapot, múlt', 'knew, liked, wanted'], lesson: 'eqk', swap: 'Csak az igét cserélem: {know} helyett {knew}.',
            when: 'Mögöttem van, akkor így volt.', use: 'Ezzel mondom el, mit tudtam, szerettem vagy akartam régen.',
            ex: ['I knew the answer yesterday.', 'Tegnap még tudtam a választ.'] },
        will: { ...Own([W, ['F', 'will', 'jövő', 1], ['V', 'know', 'nincs -ing'], ANS], 'Tudni fogom a választ.', Be('will')), name: ['állapot, jövő', 'will know'], lesson: 'eqk', swap: 'Elé kerül: {will}, az ige marad sima.',
            when: 'Még előttem van.', use: 'Ezzel mondom el, mit fogok tudni vagy szeretni később.',
            ex: ['You’ll like this film.', 'Tetszeni fog neked ez a film.'] },
    },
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
};

// feltetelesek: ugyanaz a mondat haromszor, soronkent egy tipus
const If = (verb, cap, end, hu, tl) => Own([['Q', 'If I', 'ha én'], ['A', verb, cap, 1], ['D', 'early,', 'korán'], ['W', 'I', 'ki'], ...end], hu, tl);
const COND = [
    { id: 'if1', label: '1-es típus', sub: 'előttem', cell: { ...If('finish', 'sima jelen', [['F', 'will', 'jövő', 1], ['V', 'cook', 'alapalak']], 'Ha korán végzek, főzök.', Act('simple', 'will')),
        board: 'If I *finish*, I *will* cook', name: ['1-es típus: tényleg megtörténhet', 'First Conditional'], lesson: 'cond1', gram: 'c1', swap: 'Az {if} után sima jelen idő áll: {finish}. A {will} csak a mondat másik felébe kerül.',
        when: 'Előttem van, és tényleg megtörténhet.', use: 'Ezzel tervezek, ígérek vagy figyelmeztetek: ha ez meglesz, akkor az jön.',
        ex: ['If it rains, I’ll stay at home.', 'Ha esik, otthon maradok.'] } },
    { id: 'if2', label: '2-es típus', sub: 'nálam', cell: { ...If('finished', 'múlt idejű alak', [['F', 'would', '-na, -ne', 1], ['V', 'cook', 'alapalak']], 'Ha korán végeznék, főznék.', Act('simple', 'would')),
        board: 'If I *finished*, I *would* cook', name: ['2-es típus: csak elképzelem', 'Second Conditional'], lesson: 'cond1', gram: 'c2', swap: 'Két dolgot cserélek: {finish} helyett {finished}, és {will} helyett {would}.',
        when: 'Nálam van, de csak a fejemben. Az alak múlt idejű, mégis a mostani helyzetről beszélek.', use: 'Ezzel mondom el, mit tennék, ha most másképp lenne. Álmodozáshoz és tanácshoz is ez kell.',
        ex: ['If I had more money, I would travel.', 'Ha több pénzem lenne, utaznék.'] } },
    { id: 'if3', label: '3-as típus', sub: 'mögöttem', cell: { ...If('had finished', 'had + 3. alak', [['F', 'would', 'volna', 1], ['H', 'have', 'megvan', 1], ['V', 'cooked', '3. alak', 1]], 'Ha korán végeztem volna, főztem volna.', Act('perf', 'would')),
        board: 'If I *had finished*, I *would have cooked*', name: ['3-as típus: ezen már nem változtatok', 'Third Conditional'], lesson: 'cond2', gram: 'c3', swap: 'Mindkét fél egy lépéssel hátrébb kerül: {had finished}, és {would have cooked}.',
        when: 'Mögöttem van, és már nem lehet rajta változtatni.', use: 'Ezzel mondom el, mit tettem volna másképp, vagy mit bánok.',
        ex: ['If I had left earlier, I would have caught the train.', 'Ha korábban indultam volna, elértem volna a vonatot.'] } },
];

const Row = (id, label, src, make) => ({ id, label, cells: Object.fromEntries(['past', 'pres', 'will'].map(t => [t, make(src[t], t)])) });
// a tablaban a sorok sorrendje rogzitett; a tanar a be + -ing sorral kezd (walk), onnan egy-egy cserevel jut tovabb
export const TABLES = [
    { id: 'ido', label: '12 igeidő', board: 'Csak kicserélek', walk: ['cont', 'perf', 'pc', 'simple'],
        rows: ['simple', 'cont', 'perf', 'pc'].map(a => Row(a, TITLE[a], TENSE[a], (c, t) => { const s = Act(a, t); return { ...FromEq(s), name: tenseName(s), ...c }; })) },
    { id: 'kulon', label: 'Külön esetek', board: 'Ezekre figyelek', walk: ['going', 'irr', 'state', 'pass', 'caus', 'can', 'must'],
        rows: [['going', 'going to'], ['irr', 'rendhagyó ige'], ['state', 'nincs -ing'], ['pass', 'szenvedő'], ['caus', 'műveltetés'], ['can', 'tudok'], ['must', 'kell']].map(([id, label]) => Row(id, label, OTHER[id], c => c)) },
    { id: 'ha', label: 'Ha… (if)', board: 'Ha…', list: COND },
    Groups('mondat', 'Mondatépítők', BUILD_GROUPS),
    Groups('b2', 'B2 szint', B2_GROUPS),
    Groups('c1', 'C1 szint', C1_GROUPS),
];
// a tanar utja egy tablan: { key, t, first, cell }
export const walkOf = (tb) => (tb.list ? tb.list.map((r, i) => ({ key: r.id, first: !i || !!tb.groups, cell: r.cell })) : tb.walk.flatMap(r => ['pres', 'past', 'will'].map((t, i) => ({ key: `${r}-${t}`, t, first: i === 0, cell: tb.rows.find(x => x.id === r).cells[t] }))));

// a tanar sora: a tablara irt mondat, aztan pontosan az a szoveg, ami a lapon is olvashato
export function talkLine({ cell: c, first }) {
    const board = c.board || c.parts.filter(p => p.col !== 'R' || c.tl?.voice === 'caus' || c.to) // a targy csak ott kell, ahol az ige ele kerul
        .map(p => (p.on ? `*${p.x}*` : p.x)).join(' ').replace(/\* \*/g, ' ').replace(/ \*’/g, '*’');
    return `${first ? '[[clr]]' : ''}${c.from ? `[[b:${c.from}]]` : ''}[[b:${board}]]${c.swap} ${c.when} ${c.use} {${c.ex[0]}} ${c.ex[1]}${c.ex2 ? ` {${c.ex2[0]}} ${c.ex2[1]}` : ''}`;
}
