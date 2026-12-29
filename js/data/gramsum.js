// Nyelvtan roviden (#/summary): het ful, mindegyik sajat tablaval. A 12 igeido ket reszbol all: "ido" = hogyan epul fel,
// "mikor" = melyik mikor kell (gramsum_when.js). Utana: kulon esetek (going to, kivetelek, szenvedo, muveltetes, tudok, kell),
// feltetelesek (if), osszekeverheto parok (gramsum_pairs.js), mondatepitok (gramsum_build.js), B2 es C1 szint (gramsum_c1.js).
// Egy cella: swap = mit cserelek; ask = a magyar kerdes, ami dont; yes = [angol, magyar], ha a valasz igen;
// no = [a masik cella kulcsa vagy '', "nem, …", angol, magyar]; why = miert van igy; test = [magyar mondat, jo angol, rossz angol].
// Ezt olvassa el es mondja el a tanar is (a test kivetelevel). Az "ido" tablaban csak swap es when (hol van az idoben) all.
// irregular = { board, text }: ahol eloszor kerul elo a mult vagy a harmadik alak, ott szolunk a rendhagyo igekrol (gomb is visz hozzajuk).
// care = { board, text }: amire a vegen kulon figyelmeztetunk, mert konnyu osszekeverni; elotte a kis tabla letorlodik, hogy a ket sor egymas ala ferjen.
// A szovegben a {…} resz angol (angol hang mondja, ezert magyar toldalek ne tapadjon hozza).
// lesson: a reszletes lecke lepese (data/course.js), gram: a szabad gyakorlas temaja (data/gramgen.js), to: mas gyakorlo oldal [cim, felirat, funkcio]
import { tokens, hungarian, tenseName } from './equation.js';
import { BUILD_GROUPS } from './gramsum_build.js';
import { pairGroups } from './gramsum_pairs.js';
import { WHEN, NEXT } from './gramsum_when.js';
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
    simple: {
        pres: { lesson: 'ps', gram: 'ps', swap: 'Innen indulunk. Csak én vagyok, és az ige: {I cook.}',
            when: 'Főzni szoktam, például minden vasárnap.' },
        past: { lesson: 'past', gram: 'past', swap: 'Egyetlen dolgot teszek hozzá, a végére: {cook, cooked.} Az -ed teszi múlttá.',
            irregular: { board: 'go → *went*', text: 'Vigyázz, a rendhagyó igék nem kapnak -ed végződést! Saját alakjuk van: {go} helyett {went}. Ezeket külön kell megtanulni.' },
            when: 'Tegnap este volt, és már vége.' },
        will: { lesson: 'future', gram: 'will', swap: 'Az ige elé odateszem: {will}. Az ige nem változik.',
            when: 'Még nem kezdtem el. Éhes vagy? Jó, akkor majd főzök!' },
    },
    cont: {
        pres: { lesson: 'pc', gram: 'pc', swap: 'Most két dolgot adok hozzá: az ige elé {am}, a végére -ing.',
            when: 'Hat óra van, itt állok a tűzhelynél. Most ne zavarj, éppen főzök!' },
        past: { lesson: 'pastc', gram: 'pastc', swap: 'Látod, csak egy szót cserélek: {am} helyett {was}.',
            when: 'Tegnap hatkor hívtál. Nem vettem fel, mert éppen főztem.' },
        will: { lesson: 'future2', gram: 'futc', swap: 'Megint csak ugyanazt cserélem: {will be}.',
            when: 'Holnap hatkor ne hívj, mert akkor éppen főzni fogok.' },
    },
    perf: {
        pres: { lesson: 'pp', gram: 'pp', swap: 'Az ige elé {have} kerül, a végére -ed. Együtt azt mondják: kész van.',
            irregular: { board: 'go → *gone*', text: 'A rendhagyó igéknél nem -ed kell, hanem a harmadik alak: {go, went, gone.} {She has gone home.} Már hazament.' },
            when: 'Itt van a vacsora az asztalon, gyere enni!' },
        past: { lesson: 'pastp', gram: 'pastp', swap: 'Egyetlen csere: {have} helyett {had}.',
            when: 'Ötkor megfőztem. Hatkor hazaért Anna. {When Anna came home, I had cooked.} Mire Anna hazaért, én már megfőztem. Ami előbb volt, az kapja a {had} szót.' },
        will: { lesson: 'future2', gram: 'futp', swap: 'A {have} elé odateszem: {will}.',
            when: 'Anna holnap hatkor ér haza. Én ötre elkészülök. {When Anna comes home, I will have cooked.} Mire Anna hazaér, kész lesz a vacsora.',
            care: { board: 'I will have dinner → vacsorázni fogok', text: 'Figyelj, a {will have} után az számít, mi jön! {I will have cooked by six.} Hatra kész leszek a főzéssel. {I will have dinner.} Ez viszont csak annyi, hogy vacsorázni fogok. Ha nincs határidő, elég ez: {I will cook.} A {will} után pedig mindig {have} áll, akkor is, ha ő csinálja: {She will have cooked.}' } },
    },
    pc: {
        pres: { lesson: 'ppc', gram: 'ppc', swap: 'Most összeadom a két előzőt: {have been}, és utána {cooking}.',
            when: 'Délben kezdtem, most hat óra van, és még mindig főzök.' },
        past: { lesson: 'eq6', gram: '', swap: 'Egy csere: {have} helyett {had}.',
            when: 'Négykor kezdtem főzni. Hatkor hazaért Anna, és én még mindig főztem. Akkor már két órája főztem.' },
        will: { lesson: 'eq6', gram: '', swap: 'Elé kerül a {will}, és kész a leghosszabb.',
            when: 'Holnap négykor kezdek főzni. Hatkor, amikor Anna hazaér, már két órája főzni fogok.' },
    },
};
// ugyanaz a tortenet az idovonalon: [mikor, mi tortent]. at: a megjelolt idopont, from: ami elotte volt
const STORY = {
    'cont-past': { at: ['6 óra', 'hívtál'] }, 'cont-will': { at: ['6 óra', 'éppen főzök'] },
    'perf-past': { from: ['5 óra', 'megfőztem'], at: ['6 óra', 'Anna hazaért'] }, 'perf-will': { from: ['5 óra', 'kész leszek'], at: ['6 óra', 'Anna hazaér'] },
    'pc-pres': { from: ['12 óra', 'elkezdtem'] },
    'pc-past': { from: ['4 óra', 'elkezdtem'], at: ['6 óra', 'Anna hazaért'] }, 'pc-will': { from: ['4 óra', 'elkezdem'], at: ['6 óra', 'Anna hazaér'] },
};
const TITLE = { cont: 'be + -ing', perf: 'have + 3. alak', pc: 'have been + -ing', simple: 'sima ige' };

const Pass = (t) => FromEq({ ...Act('simple', t), voice: 'pass' }), Caus = (t) => FromEq({ ...Act('simple', t), voice: 'caus' });
const W = ['W', 'I', 'ki'], V = ['V', 'cook', 'alapalak'], R = ['R', 'dinner', 'mit'];
const GO = (x, cap) => ['V', x, cap, 1], HOME = ['R', 'home', 'hova'], KNOW = (x, cap) => ['V', x, cap, 1], ANS = ['R', 'the answer', 'mit'];
export const VERBS_PAGE = ['#/verbs', 'Rendhagyó igék', 'verbs'];
const OTHER = {
    going: {
        pres: { ...Own([W, ['F', 'am', 'most', 1], ['B', 'going to', 'készülök'], V, R], 'Vacsorát fogok főzni, már eldöntöttem.', Act('simple', 'will')), name: ['going to, terv', 'be going to'], lesson: 'future', gram: 'going', swap: 'Az ige elé odateszem: {am going to}. Utána az ige alapalakja jön.',
            ask: 'Már előre elterveztem?',
            yes: ['I’m going to cook tonight, I’ve bought everything.', 'Ma este főzni fogok, már mindent megvettem.'],
            no: ['m-simple-will', 'nem, most jut eszembe', 'I’ll cook tonight.', 'Jó, akkor ma este én főzök.'],
            why: 'A {going to} szó szerint: megyek felé. Már elindultam a terv felé, csak még nem értem oda. Akkor is ez kell, ha már látszik, mi lesz: {It’s going to rain.} Mindjárt esni fog.',
            test: ['Nézd azt a felhőt, esni fog!', 'Look at that cloud, it’s going to rain!', 'Look at that cloud, it rains!'] },
        past: { ...Own([W, ['F', 'was', 'akkor', 1], ['B', 'going to', 'készültem'], V, R], 'Vacsorát készültem főzni.', Act('perf', 'would')), name: ['going to, múlt', 'was going to'], lesson: 'future', gram: 'going', swap: 'Csak a be cserélődik: {am} helyett {was}.',
            ask: 'Készültem rá, de nem lett belőle semmi?',
            yes: ['I was going to cook, but I fell asleep.', 'Főzni készültem, de elaludtam.'],
            no: ['m-simple-past', 'nem, meg is csináltam', 'I cooked last night.', 'Tegnap este főztem.'],
            why: 'Ugyanaz a terv, csak régebben volt. Ezért elég az {am} helyére {was}. A mondat többnyire azzal folytatódik, hogy {but}, vagyis de.',
            test: ['Fel akartalak hívni, de lemerült a telefonom.', 'I was going to call you, but my phone died.', 'I called you, but my phone died.'] },
        will: { ...Own([W, ['F', 'will', 'jövő', 1], V, R], 'Meg fogom főzni a vacsorát.', Act('simple', 'will')), name: ['will vagy going to?', 'will or going to'], lesson: 'future', gram: 'will', swap: 'Itt az egész helyett csak egy szó áll: {will}.',
            ask: 'Most, beszéd közben döntöm el?',
            yes: ['Someone’s at the door. I’ll get it.', 'Csengettek. Majd én kinyitom.'],
            no: ['going-pres', 'nem, ez már régi terv', 'I’m going to visit my mum on Sunday.', 'Vasárnap meglátogatom anyukámat.'],
            why: 'Magyarul a kettő egyforma: kinyitom, meglátogatom. Az angolból az is kiderül, hogy terveztem, vagy most jutott eszembe. Ígérni és felajánlani is így szoktam.',
            test: ['Nehéz az a táska? Várj, segítek!', 'Is that bag heavy? I’ll help you!', 'Is that bag heavy? I’m going to help you!'] },
    },
    irr: {
        pres: { ...Own([W, GO('go', 'alapalak'), HOME], 'Hazamegyek.', Act('simple', 'pres')), name: ['rendhagyó ige, jelen', 'Irregular verb: go'], lesson: 'eqk', to: VERBS_PAGE, swap: 'Jelenben még semmi különös, csak az ige: {I go home.}',
            ask: 'Szokás, vagy mindig így van?',
            yes: ['I go home at five.', 'Ötkor megyek haza.'],
            no: ['irr-past', 'nem, már megtörtént', 'I went home at five.', 'Ötkor hazamentem.'],
            why: 'Jelenben a rendhagyó ige is szabályos. Csak akkor vigyázz, ha ő csinálja: {she goes.} A különbség a múltnál kezdődik.',
            test: ['A nővérem busszal jár dolgozni.', 'My sister goes to work by bus.', 'My sister go to work by bus.'] },
        past: { ...Own([W, GO('went', 'múlt idejű alak'), HOME], 'Hazamentem.', Act('simple', 'past')), name: ['rendhagyó ige, múlt', 'go, went, gone'], lesson: 'eqk', to: VERBS_PAGE, swap: 'Itt nem a végére teszek valamit, hanem az egész szót cserélem: {go} helyett {went}.',
            ask: 'Már megtörtént, és ez az ige nem kap -ed végződést?',
            yes: ['I went home at five.', 'Ötkor hazamentem.'],
            no: ['m-simple-past', 'nem, ez szabályos ige', 'I walked home at five.', 'Ötkor hazagyalogoltam.'],
            why: 'A leggyakoribb igék a legrégebbiek, ezért megtartották a saját alakjukat. Nincs rájuk szabály, hármasban tanuljuk meg őket: {go, went, gone.} A harmadik a {have} mellé kell.',
            test: ['Tegnap láttam Annát.', 'I saw Anna yesterday.', 'I seed Anna yesterday.'] },
        will: { ...Own([W, ['F', 'will', 'jövő', 1], ['V', 'go', 'alapalak'], HOME], 'Haza fogok menni.', Act('simple', 'will')), name: ['rendhagyó ige, jövő', 'will + go'], lesson: 'eqk', to: VERBS_PAGE, swap: 'Elé kerül: {will}, és visszajön az alapalak: {go}.',
            ask: 'Ezután fog megtörténni?',
            yes: ['I’ll go home soon.', 'Nemsokára hazamegyek.'],
            no: ['irr-past', 'nem, már megtörtént', 'I went home early.', 'Korán hazamentem.'],
            why: 'A {will} már megmondta, hogy ez a jövő, ezért az igének nem kell változnia. Jövőben nincs kivétel, minden ige egyforma.',
            test: ['Holnap elhozom a könyvedet.', 'I’ll bring your book tomorrow.', 'I’ll brought your book tomorrow.'] },
    },
    state: {
        pres: { ...Own([W, KNOW('know', 'nincs -ing'), ANS], 'Tudom a választ.', Be('pres')), name: ['állapot, jelen', 'know, like, want, need'], lesson: 'eqk', swap: 'Itt nem cserélek: hiába van most, sima ige marad.',
            ask: 'Ez állapot, amit nem lehet éppen csinálni?',
            yes: ['I want a coffee.', 'Kérek egy kávét.'],
            no: ['m-cont-pres', 'nem, ezt éppen csinálom', 'I’m drinking a coffee.', 'Éppen kávét iszom.'],
            why: 'Amit tudok, szeretek vagy akarok, az bennem van. Nem cselekvés, aminek a közepén tartok, ezért nem kap se {be} szót, se -ing végződést. Ilyen még: {like, need, understand.}',
            test: ['Most már értem!', 'Now I understand!', 'Now I am understanding!'] },
        past: { ...Own([W, KNOW('knew', 'nincs -ing'), ANS], 'Tudtam a választ.', Be('past')), name: ['állapot, múlt', 'knew, liked, wanted'], lesson: 'eqk', swap: 'Csak az igét cserélem: {know} helyett {knew}.',
            ask: 'Régen ilyen volt az állapot?',
            yes: ['I knew the answer yesterday.', 'Tegnap még tudtam a választ.'],
            no: ['m-cont-past', 'nem, akkor éppen csináltam valamit', 'I was looking for the answer.', 'Éppen a választ kerestem.'],
            why: 'Múltban sem lesz belőle folyamat, mert akkor is csak bennem volt. Ezért elég magát az igét cserélni.',
            test: ['Gyerekkoromban szerettem a spenótot.', 'I liked spinach as a child.', 'I was liking spinach as a child.'] },
        will: { ...Own([W, ['F', 'will', 'jövő', 1], ['V', 'know', 'nincs -ing'], ANS], 'Tudni fogom a választ.', Be('will')), name: ['állapot, jövő', 'will know'], lesson: 'eqk', swap: 'Elé kerül: {will}, az ige marad sima.',
            ask: 'Később lesz így?',
            yes: ['You’ll like this film.', 'Tetszeni fog neked ez a film.'],
            no: ['m-cont-will', 'nem, akkor éppen csinálok majd valamit', 'I’ll be watching a film at eight.', 'Nyolckor éppen filmet fogok nézni.'],
            why: 'A {will} után sima ige jön. A {be} és az -ing itt is kimarad, mert ez állapot.',
            test: ['Holnapra tudni fogom a választ.', 'I’ll know the answer by tomorrow.', 'I’ll be knowing the answer by tomorrow.'] },
    },
    pass: {
        pres: { ...Pass('pres'), name: ['szenvedő, jelen', 'Passive, present'], lesson: 'passive', gram: 'passive', swap: 'A vacsora kerül az elejére, utána {is} és a harmadik alak: {cooked}.',
            ask: 'Az a fontos, mi történik vele, és nem az, ki csinálja?',
            yes: ['Dinner is cooked by six every day.', 'Hatra minden nap megfőzik a vacsorát.'],
            no: ['m-simple-pres', 'nem, azt is mondom, ki csinálja', 'My mum cooks dinner every day.', 'Minden nap anyukám főzi a vacsorát.'],
            why: 'Magyarul azt mondom: megfőzik, és nem mondom meg, kik. Az angol mondat első helye viszont nem maradhat üresen, ezért oda a vacsora ül.',
            test: ['Itt angolul beszélnek.', 'English is spoken here.', 'English speaks here.'] },
        past: { ...Pass('past'), name: ['szenvedő, múlt', 'Passive, past'], lesson: 'passive', gram: 'passive', swap: 'Ugyanaz a csere, mint eddig: {is} helyett {was}.',
            ask: 'Az a fontos, mi történt vele?',
            yes: ['My car was stolen.', 'Ellopták az autómat.'],
            no: ['m-simple-past', 'nem, azt is mondom, ki tette', 'My neighbour stole my car.', 'A szomszédom lopta el az autómat.'],
            why: 'Nem tudom, ki volt, ezért az autó kerül az első helyre. Ha mégis megmondom, a végére teszem: {by my neighbour.}',
            test: ['Ezt a házat 1900-ban építették.', 'This house was built in 1900.', 'This house built in 1900.'] },
        will: { ...Pass('will'), name: ['szenvedő, jövő', 'Passive, future'], lesson: 'passive', gram: 'passive', swap: 'Ugyanoda kerül: {will be}.',
            ask: 'Az lesz a fontos, mi történik vele?',
            yes: ['You will be informed by email.', 'E-mailben értesítjük.'],
            no: ['m-simple-will', 'nem, azt is mondom, ki csinálja', 'I’ll send you an email.', 'Majd küldök egy e-mailt.'],
            why: 'Hivatalos levélben nem az az érdekes, melyik ügyintéző ír, hanem az, hogy értesítenek. Ezért van tele ilyen mondatokkal minden értesítés.',
            test: ['A csomagot holnap kézbesítik.', 'The parcel will be delivered tomorrow.', 'The parcel will deliver tomorrow.'] },
    },
    caus: {
        pres: { ...Caus('pres'), name: ['műveltetés, jelen', 'Causative, present'], lesson: 'caus', gram: 'caus', swap: 'A {have} után jön a dolog, és csak utána a harmadik alak.',
            ask: 'Mással csináltatom?',
            yes: ['I have my hair cut every month.', 'Minden hónapban levágatom a hajam.'],
            no: ['m-simple-pres', 'nem, én magam csinálom', 'I cut my hair every month.', 'Minden hónapban levágom a hajam.'],
            why: 'Magyarul egyetlen szótag a különbség: levágom, levágatom. Az angol a {have} szóval mondja: úgy intézem, hogy meg legyen csinálva.',
            test: ['Minden évben átnézetem az autómat.', 'I have my car checked every year.', 'I check my car every year.'] },
        past: { ...Caus('past'), name: ['műveltetés, múlt', 'Causative, past'], lesson: 'caus', gram: 'caus', swap: 'Csak egy csere: {have} helyett {had}.',
            ask: 'Mással csináltattam meg?',
            yes: ['I had my car repaired.', 'Megjavíttattam az autómat.'],
            no: ['m-simple-past', 'nem, én javítottam meg', 'I repaired my car.', 'Megjavítottam az autómat.'],
            why: 'A sorrenden múlik minden. {I had my car repaired.} A szerelő dolgozott. {I had repaired my car.} Addigra én magam javítottam meg.',
            test: ['Tegnap kihúzattam egy fogamat.', 'I had a tooth pulled out yesterday.', 'I pulled out a tooth yesterday.'] },
        will: { ...Caus('will'), name: ['műveltetés, jövő', 'Causative, future'], lesson: 'caus', gram: 'caus', swap: 'Elé kerül: {will}.',
            ask: 'Mással fogom megcsináltatni?',
            yes: ['I’ll have the kitchen painted.', 'Ki fogom festetni a konyhát.'],
            no: ['m-simple-will', 'nem, majd én megcsinálom', 'I’ll paint the kitchen.', 'Majd én kifestem a konyhát.'],
            why: 'Ugyanaz a sorrend: előbb a dolog, utána a harmadik alak. A {have} helyén {get} is állhat, beszédben ez a gyakoribb: {I’ll get it painted.}',
            test: ['Meg fogom javíttatni a telefonomat.', 'I’ll have my phone repaired.', 'I’ll repair my phone.'] },
    },
    can: {
        pres: { ...Own([W, ['F', 'can', 'tudok', 1], V, R], 'Meg tudom főzni a vacsorát.', Be('pres')), name: ['tudok, jelen', 'can'], lesson: 'can', gram: 'can', swap: 'Az ige elé odateszem: {can}.',
            ask: 'Képes vagyok rá, vagy szabad?',
            yes: ['I can cook, but I can’t bake.', 'Főzni tudok, de sütni nem.'],
            no: ['state-pres', 'nem, ez olyasmi, amit fejből tudok', 'I know the answer.', 'Tudom a választ.'],
            why: 'Magyarul mindkettő tud: tudok főzni, tudom a választ. Az angolban a képesség {can}, az ismeret {know}. A {can} után sima ige jön, {to} nélkül.',
            test: ['Tudsz úszni?', 'Can you swim?', 'Do you know swim?'] },
        past: { ...Own([W, ['F', 'could', 'tudtam', 1], V, R], 'Meg tudtam főzni a vacsorát.', Be('past')), name: ['tudtam, múlt', 'could'], lesson: 'can', gram: 'can', swap: 'Egy csere: {can} helyett {could}.',
            ask: 'Régen képes voltam rá?',
            yes: ['I could swim when I was five.', 'Ötévesen már tudtam úszni.'],
            no: ['', 'nem, egyetlen alkalommal sikerült', 'I was able to open the door.', 'Sikerült kinyitnom az ajtót.'],
            why: 'A {could} az, ami akkor bármikor ment. Ha egyszer sikerült valami, {was able to} kell. Tagadni mindkettőt így lehet: {I couldn’t.}',
            test: ['Gyerekként jól tudtam énekelni.', 'I could sing well as a child.', 'I can sing well as a child.'] },
        will: { ...Own([W, ['F', 'will be able to', 'tudni fogok', 1], V, R], 'Meg fogom tudni főzni a vacsorát.', Be('will')), name: ['tudni fogok, jövő', 'will be able to'], lesson: 'can', gram: 'can', swap: 'A {can} nem állhat a {will} mellett, ezért így mondom: {will be able to}.',
            ask: 'Később leszek rá képes?',
            yes: ['Soon you’ll be able to speak English.', 'Hamarosan tudsz majd angolul beszélni.'],
            no: ['can-pres', 'nem, már most is megy', 'You can speak English.', 'Tudsz angolul beszélni.'],
            why: 'A {will} és a {can} is segédige, kettő nem állhat egymás mellett. Ezért a {can} helyére a hosszabb párja lép: {be able to}.',
            test: ['Jövőre már tudni fogok vezetni.', 'I’ll be able to drive next year.', 'I’ll can drive next year.'] },
    },
    must: {
        pres: { ...Own([W, ['F', 'have to', 'kell', 1], V, R], 'Meg kell főznöm a vacsorát.', Be('pres')), name: ['kell, jelen', 'have to'], lesson: 'must', gram: 'must', swap: 'Az ige elé odateszem: {have to}.',
            ask: 'A helyzet vagy egy szabály kívánja?',
            yes: ['I have to work tomorrow.', 'Holnap dolgoznom kell.'],
            no: ['', 'nem, csak tanácsolom', 'You should rest.', 'Pihenned kellene.'],
            why: 'A {must} majdnem ugyanez, azt többnyire én magam érzem így. Tagadva viszont nagy a különbség. {You mustn’t come.} Tilos eljönnöd. {You don’t have to come.} Nem muszáj eljönnöd.',
            test: ['Nem muszáj megvárnod.', 'You don’t have to wait for me.', 'You mustn’t wait for me.'] },
        past: { ...Own([W, ['F', 'had to', 'kellett', 1], V, R], 'Meg kellett főznöm a vacsorát.', Be('past')), name: ['kellett, múlt', 'had to'], lesson: 'must', gram: 'must', swap: 'Egy csere: {have} helyett {had}.',
            ask: 'Meg kellett tennem, és meg is tettem?',
            yes: ['I had to wait an hour.', 'Egy órát kellett várnom.'],
            no: ['shave', 'nem, kellett volna, de nem tettem meg', 'I should have waited.', 'Várnom kellett volna.'],
            why: 'A {must} szónak nincs múltja, ezért múltban mindig {had to} kell. Magyarul egyetlen szó a különbség: kellett, kellett volna.',
            test: ['Tegnap korán kellett kelnem.', 'I had to get up early yesterday.', 'I must get up early yesterday.'] },
        will: { ...Own([W, ['F', 'will have to', 'kell majd', 1], V, R], 'Meg kell majd főznöm a vacsorát.', Be('will')), name: ['kell majd, jövő', 'will have to'], lesson: 'must', gram: 'must', swap: 'Elé kerül: {will}.',
            ask: 'Később lesz kötelező?',
            yes: ['You’ll have to pay a deposit.', 'Foglalót kell majd fizetned.'],
            no: ['must-pres', 'nem, már most kell', 'You have to pay now.', 'Most kell fizetned.'],
            why: 'A {must} nem állhat a {will} mellett, mert két segédige nem fér meg egymás mellett. Itt is a {have to} segít ki.',
            test: ['Holnap várnod kell majd.', 'You’ll have to wait tomorrow.', 'You’ll must wait tomorrow.'] },
    },
};

// feltetelesek: ugyanaz a mondat haromszor, soronkent egy tipus
const If = (verb, cap, end, hu, tl) => Own([['Q', 'If I', 'ha én'], ['A', verb, cap, 1], ['D', 'early,', 'korán'], ['W', 'I', 'ki'], ...end], hu, tl);
const COND = [
    { id: 'if1', label: '1-es típus', sub: 'előttem', cell: { ...If('finish', 'sima jelen', [['F', 'will', 'jövő', 1], ['V', 'cook', 'alapalak']], 'Ha korán végzek, főzök.', Act('simple', 'will')),
        board: 'If I *finish*, I *will* cook', name: ['1-es típus: tényleg megtörténhet', 'First Conditional'], lesson: 'cond1', gram: 'c1', swap: 'Az {if} után sima jelen idő áll: {finish}. A {will} csak a mondat másik felébe kerül.',
        ask: 'Tényleg megtörténhet?',
        yes: ['If it rains, I’ll stay at home.', 'Ha esik, otthon maradok.'],
        no: ['if2', 'nem, csak elképzelem', 'If it rained, I’d stay at home.', 'Ha esne, otthon maradnék.'],
        why: 'Magyarul is jelen időt mondok: ha esik. Az {if} már megmondja, hogy ez még csak lehetőség, ezért mögé nem kell {will}.',
        test: ['Ha ráérek, felhívlak.', 'If I have time, I’ll call you.', 'If I will have time, I’ll call you.'] } },
    { id: 'if2', label: '2-es típus', sub: 'nálam', cell: { ...If('finished', 'múlt idejű alak', [['F', 'would', '-na, -ne', 1], ['V', 'cook', 'alapalak']], 'Ha korán végeznék, főznék.', Act('simple', 'would')),
        board: 'If I *finished*, I *would* cook', name: ['2-es típus: csak elképzelem', 'Second Conditional'], lesson: 'cond1', gram: 'c2', swap: 'Két dolgot cserélek: {finish} helyett {finished}, és {will} helyett {would}.',
        ask: 'Csak elképzelem, most nincs így?',
        yes: ['If I had more money, I would travel.', 'Ha több pénzem lenne, utaznék.'],
        no: ['if1', 'nem, ez tényleg meglehet', 'If I get the job, I’ll travel.', 'Ha megkapom az állást, utazni fogok.'],
        why: 'Az alak múlt idejű, de a mostani helyzetről beszélek. Nem az időben lépek hátra, hanem a valóságtól. Magyarul ez a -na, -ne: utaznék.',
        test: ['Ha gazdag lennék, vennék egy hajót.', 'If I were rich, I would buy a boat.', 'If I am rich, I will buy a boat.'] } },
    { id: 'if3', label: '3-as típus', sub: 'mögöttem', cell: { ...If('had finished', 'had + 3. alak', [['F', 'would', 'volna', 1], ['H', 'have', 'megvan', 1], ['V', 'cooked', '3. alak', 1]], 'Ha korán végeztem volna, főztem volna.', Act('perf', 'would')),
        board: 'If I *had finished*, I *would have cooked*', name: ['3-as típus: ezen már nem változtatok', 'Third Conditional'], lesson: 'cond2', gram: 'c3', swap: 'Mindkét fél egy lépéssel hátrébb kerül: {had finished}, és {would have cooked}.',
        ask: 'Elmúlt, és már nem lehet rajta változtatni?',
        yes: ['If I had left earlier, I would have caught the train.', 'Ha korábban indultam volna, elértem volna a vonatot.'],
        no: ['if2', 'nem, a mostani helyzetet képzelem másképp', 'If I left now, I would catch the train.', 'Ha most indulnék, elérném a vonatot.'],
        why: 'Magyarul a volna szó mutatja, hogy nem így történt. Az angol két elemmel mondja: az egyik felében {had}, a másikban {would have}.',
        test: ['Ha tudtam volna, szóltam volna.', 'If I had known, I would have told you.', 'If I knew, I would tell you.'] } },
];

const Row = (id, label, src, make) => ({ id, label, cells: Object.fromEntries(['past', 'pres', 'will'].map(t => [t, make(src[t], t)])) });
// a tablaban a sorok sorrendje rogzitett; a tanar a sima igevel kezd (walk), onnan egy-egy hozzaadassal vagy cserevel jut tovabb
const Tenses = (extra) => ['simple', 'cont', 'perf', 'pc'].map(a => Row(a, TITLE[a], TENSE[a], (c, t) => { const s = Act(a, t); return { ...FromEq(s), tl: { ...s, story: STORY[`${a}-${t}`] }, name: tenseName(s), ...c, ...extra(`${a}-${t}`) }; }));
export const TABLES = [
    { id: 'ido', label: '12 igeidő', board: 'Csak kicserélek', walk: ['simple', 'cont', 'perf', 'pc'], partNames: ['Sima ige', 'Éppen folyik', 'Kész van', 'Egy ideje tart'], rows: Tenses(() => ({})), end: NEXT },
    // a cella kulcsa elott "m-" all; az utja a WHEN sorrendje: ami a leggyakrabban kell, az van elol
    { id: 'mikor', part: 'ido', label: '12 igeidő', board: 'Melyik kell?', pre: 'm-', order: Object.keys(WHEN), partNames: ['Jelen', 'Múlt', 'Egy ideje és jövő', 'A ritkábbak'], rows: Tenses(k => WHEN[k]) },
    { id: 'kulon', label: 'Külön esetek', board: 'Ezekre figyelek', walk: ['going', 'irr', 'state', 'pass', 'caus', 'can', 'must'],
        partNames: ['going to', 'Rendhagyó igék', 'Nincs -ing', 'Szenvedő', 'Műveltetés', 'Tudok', 'Kell'],
        rows: [['going', 'going to'], ['irr', 'rendhagyó ige'], ['state', 'nincs -ing'], ['pass', 'szenvedő'], ['caus', 'műveltetés'], ['can', 'tudok'], ['must', 'kell']].map(([id, label]) => Row(id, label, OTHER[id], c => c)) },
    { id: 'ha', label: 'Ha… (if)', board: 'Ha…', list: COND },
    Groups('par', 'Melyiket mondjam?', pairGroups(OTHER.going.will)),
    Groups('mondat', 'Mondatépítők', BUILD_GROUPS),
    Groups('b2', 'B2 szint', B2_GROUPS),
    Groups('c1', 'C1 szint', C1_GROUPS),
];
const Entry = (tb, key, first) => { const [row, t] = key.split('-'); return { key: (tb.pre || '') + key, t, first, cell: tb.rows.find(r => r.id === row).cells[t] }; };
// a tanar utja egy tablan: { key, t, first, cell, end }
export function walkOf(tb) {
    if (tb.list) return tb.list.map((r, i) => ({ key: r.id, first: !i || !!tb.groups, cell: r.cell }));
    const walk = tb.order ? tb.order.map(k => Entry(tb, k, true)) : tb.walk.flatMap(r => ['pres', 'past', 'will'].map((t, i) => Entry(tb, `${r}-${t}`, i === 0)));
    if (tb.end) walk[walk.length - 1].end = tb.end;
    return walk;
}
export const sentence = (c) => c.parts.map(p => p.x).join(' ').replace(/ ’/g, '’').replace(/([^.?!])$/, '$1.');

const BoardText = (c) => c.board || c.parts.filter(p => p.col !== 'R' || c.tl?.voice === 'caus' || c.to) // a targy csak ott kell, ahol az ige ele kerul
    .map(p => (p.on ? `*${p.x}*` : p.x)).join(' ').replace(/\* \*/g, ' ').replace(/ \*’/g, '*’');
// a tanar sora: a tablara irt mondat, aztan az a szoveg, ami a lapon is olvashato
export function talkLine({ cell: c, first }) {
    const board = `${first || c.care ? '[[clr]]' : ''}${c.from ? `[[b:${c.from}]]` : ''}[[b:${BoardText(c)}]]`;
    if (c.ask) { // a kerdes es a ket ag; a 12 igeidonel a masik alak is a tablara kerul
        const [row, t] = c.no[0].replace('m-', '').split('-'), other = c.use && (row === 'going' ? OTHER.going.pres : FromEq(Act(row, t)));
        return `${board}${other ? `[[b:${BoardText(other)}]]` : ''}${c.use || c.swap} ${c.ask} Ha igen: {${c.yes[0]}} ${c.yes[1]} Ha ${c.no[1]}: {${c.no[2]}} ${c.no[3]} ${c.why}`;
    }
    const irregular = c.irregular ? ` [[b:${c.irregular.board}]] ${c.irregular.text}` : '';
    return `${board}${c.swap}${irregular} {${sentence(c)}} ${c.hu} ${c.when}${c.care ? ` [[b:${c.care.board}]] ${c.care.text}` : ''}`; // 1. resz: csak a csere
}
