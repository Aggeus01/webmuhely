// Amit a rajzolt tanár a levél mellett elmond: miért így épül fel a levél, mit cserélünk benne, és miért.
// Egy lépés: { h: cím, row: melyik sort emeli ki a levélen (0: megszólítás), lines: a mellette látszó levél, who: más megszólítás, pairs: hivatalos és baráti párok, links: [név, cím], say: [bekezdések] }.
// A feladat szövege: task: a mondatai, from: melyik mondat van kiemelve, at: bekezdésenként melyik; hunt: a fontos szavak most kerülnek elő.
// A {…} részeket angolul mondja. A hang kulcsa a szövegből készül (talkparse.js): átírás után a tools/lecke-hang.py-t újra kell futtatni.
import { shortStep } from './short.js';
import { isLetter, letterType } from './letters.js';
import { QUESTIONS } from './slips.js';
import { WALKS } from './walks.js';
import { SOURCE, OWN, DECIDE } from './source.js';
import { GENRE_SAY, GENRE_ABOUT, GENRE_HELLO, GENRE_TOO_LONG } from './genres/talk.js';
import { ESSAY_BUILD } from './genres/essay_talk.js';
import { DECIDE_LINES } from './decide.js';
import { CONNECT_LINES } from './connect.js';
import { talkLines } from './lines.js';
import { capitalize } from '../../util.js';
export { talkLines };

// ---------- alapmondatonként: mire való, miért így mondjuk, mit cserélsz ----------
const SAY = {
    conn: ['Az első mondat elárulja, miért írsz. Aki sok levelet kap, ezt akarja tudni először.', '{I am writing}: éppen most írod, ezért folyamatos jelen. {In connection with}: valamivel kapcsolatban.', 'Három helyet cserélsz: mi az a dolog, mit csináltál, és mikor. Mivel kimondod, mikor volt, ide sima múlt kell.', 'Ez a nyitás bármelyik hivatalos levélhez jó. Állásnál csak ennyit cserélsz benne: {the job advertisement I read in the newspaper last week}.'],
    notice: ['Itt mondod el, mi történt. Két dolog van egymás után: valami megtörtént, és te csak később vetted észre.', 'Ami előbb volt, az egy lépéssel hátrébb áll, ezért {had}. Az nem számít, ki csinálta, ezért szenvedő: {had been}, és utána a harmadik alak.', 'Egy mondatban megmutattad a befejezett múltat és a szenvedőt is.'],
    checked: ['Ezzel bizonyítod, hogy utánajártál. Nem te nézted meg, hanem mással nézetted meg.', 'Ezért {had}, utána a dolog, és csak a végén a harmadik alak: {I had it checked}. Ez a műveltetés.', 'Csak akkor tedd bele, ha a feladatban tényleg megnézettél vagy megcsináltattál valamit.'],
    still: ['Itt két dolog találkozik: amit már megtettél, és ami még most is tart.', 'Az első fele eredmény, ezért {I have}, és a harmadik alak. A második fele most is folyik, ezért {I am still}, és egy {ing} végű szó.', 'Két igeidő egy mondatban, és mindkettőnek oka van.'],
    told: ['Itt azt adod tovább, amit neked mondtak. Mindegy, ki mondta, az számít, hogy te ezt hallottad.', 'Ezért szenvedő: {I was told}. Ha azt írod, {I told}, akkor te mondtad valakinek.', 'A végén csak azt cseréled, miről beszéltek, és milyennek mondták.'],
    comp: ['Itt összehasonlítasz két dolgot, mert egy javító örül, ha a fokozást is látja.', 'Rövid szó végére {er} kerül, hosszú szó elé {more}. A mint mindig {than}.', 'A {so} után jön, mi lett belőle. Így nem csak állítasz valamit, hanem következménye is van.'],
    cond3: ['Ez a mondat olyasmiről szól, amin már nem tudsz változtatni. Nem tudtad, ezért másképp döntöttél.', 'Mivel ez már lezárult, kettőt lépünk hátra: {if I had known}, és a másik felében {I would have}, meg a harmadik alak.', 'Két helyet cserélsz: miről nem tudtál, és mit tettél volna.'],
    wonder: ['Most kérsz valamit. Ha egyből rákérdezel, az lehet udvarias, de ez még finomabb: csak hangosan gondolkodsz.', '{I was wondering if you could}: azon gondolkodtam, tudná-e. Az {if} itt nem feltételt jelent, hanem kérdést.', 'Utána az jön, amit kérsz, a szótári alakban.'],
    cond2: ['Itt mondod ki pontosan, mit szeretnél. Kérés nélkül nem tudják, mit tegyenek.', 'Rájuk hagyod, megteszik-e, ezért egyet hátralépsz: az {if} után múlt idő, a másik felében {would}. Ettől kérés lesz, nem parancs.', 'Egyetlen helyet cserélsz: mit tegyenek meg érted.'],
    solved: ['Itt mondod ki pontosan, mit szeretnél, és azt is, hogy mikorra. Kérés nélkül nem tudják, mit tegyenek.', 'Rájuk hagyod, megteszik-e, ezért {I would be grateful if}. Az pedig mindegy, melyikük teszi meg, ezért szenvedő: {could be}, és a harmadik alak.', 'A sürgetést is udvariasan mondod: {as soon as possible}, amint lehet.'],
    look: ['Az utolsó mondat mindig ugyanaz lehet: várod a folytatást.', 'A {to} itt ragot helyettesít: várok valamire. Ezért utána {ing} végű szó jön: {hearing}, vagy ha találkoztok, {seeing}.'],
    grat: ['Köszönőlevélben a hála a téma, ezért rögtön ezzel kezdünk.', '{I would like to express my sincere gratitude for}: szeretném kifejezni őszinte hálámat valamiért. Tanuld meg egyben, mint egy dallamot.', 'Csak azt cseréled, miért vagy hálás.'],
    thanks: ['Ha egy barátnak válaszolsz, először jelzed, hogy megkaptad, amit küldött.', 'A {thanks for} után csak a dolog jön, nem egész mondat.'],
    like: ['Itt mondod meg, mit szeretnél. Az {I want} követelőzik, mint egy kisgyerek a boltban.', 'A {would} hátralép egyet, ettől lesz udvarias: {I would like to}. Utána az jön, mit szeretnél csinálni.', 'Ide kerül minden adat, amit a feladat megad: mennyi, mettől, meddig.'],
    group: ['Megmondod, hányan lesztek. Az angol ezt úgy gondolja: lesz ott belőlünk ennyi.', 'Ezért {there will be}, és a szám után {of us}. Csak a számot cseréled.'],
    interest: ['Itt az okodat mondod el, mert az érdeklődés ok nélkül üres.', '{I am interested in}: érdekelve vagyok valamiben. Téged érdekel, ezért {interested}. Ami érdekes, az {interesting}.', 'Két helyet cserélsz: mi érdekel, és miért.'],
    tried: ['Ezzel mutatod meg, hogy te próbálkoztál. Így nem kifogásnak hangzik.', '{I tried to}: megpróbáltam, és utána a szótári alak. A {but} fordítja meg a mondatot: próbáltam, de nem ment.'],
    feel: ['Kimondod, mit érzel, és rögtön az okát is. Ok nélkül a sajnálom csak egy szó.', 'Az okot a {because} hozza, utána sima mondat jön.'],
    sup: ['Itt jön a legfelső fok. Amiből csak egy van, az elé {the} kerül.', '{The best}, utána a dolog, és a végén: {of my life}. Csak azt az egy dolgot cseréled, amiből ez volt a legjobb.'],
    tell: ['Most kérdezel, de udvariasan becsomagolod.', 'A kérdés már az elején megtörtént: {Could you please tell me}. Ezért utána sima szórend jön, {do} és {does} nélkül: {how much the rooms cost}.', 'A végét cseréled, a feladatban kapott kérdésre.'],
    possible: ['Amit nem biztos, hogy szabad, arra rákérdezel. Ezt kérdezzük meg: lehetséges?', '{Is it possible to}, utána a szótári alak. Ha megfordítod, és az {it} kerül előre, már nem kérdés.'],
    way: ['Ez az a mondat, amelyik szinte bárhová jó, ahol egy élményről vagy ötletről írsz.', 'Az elejére kerül, miről beszélsz. Ha az egy tevékenység, {ing} végződést kap, mert így lesz belőle dolog: {travelling}, {hiking}, {reading}.', 'A {rat race} a mókuskerék. A mondat vége mindig ugyanaz, mert általános: ezt tanuld meg egyben. Csak az elejét cseréled.'],
    used: ['Itt azt mutatod meg, hogy valami megváltozott: régen így volt, ma már nem.', 'Ezt mondja a {used to}. Utána jön a {but nowadays}, vagyis de mostanában, és az, amit most szeretsz.', 'Két dolgot cserélsz, és egyik elé sem kell {the}, mert általában beszélsz róluk.'],
    ifwere: ['Ez a tanács mondata. Azt mondod: ha én lennék te.', 'De nem vagy ő, csak elképzeled. Ezért hátralépünk: {If I were you}, és a másik felében {I’d}, ami a {would} rövidítése.', 'A végén csak a tanácsot cseréled.'],
    whydont: ['Javaslatot teszel. Szó szerint azt mondod: miért nem?, de ez itt nem számonkérés, hanem ötlet.', 'Ha együtt csináljátok, {why don’t we}. Ha csak ő, {why don’t you}. Utána a szótári alak.'],
    cant: ['Három dolog kell egy jó lemondáshoz, ebben a sorrendben: sajnálom, nem megy, és az ok.', '{I’m sorry, but I can’t come because}: ez marad. Csak az okot cseréled.'],
    ...GENRE_SAY,
};
// ahol barátnak másképp mondjuk
const SAY_FRIEND = {
    conn: ['Barátnak is megmondod az elején, miről írsz, csak egyszerűbben.', 'Az {in connection with} neki túl hivatalos lenne. Helyette: {I’m writing about}.', 'Itt is három helyet cserélsz: mi az a dolog, mit csináltál, és mikor.'],
    still: ['Itt két dolog találkozik: ami már megvan, és ami még most is tart.', 'Az első fele eredmény: {I’ve}, és a harmadik alak. A második most is folyik: {I’m still}, és egy {ing} végű szó.', 'Barátnak rövidítünk, de a két igeidő ugyanaz, mint a hivatalos levélben.'],
    cond2: ['Itt mondod el, minek örülnél. Nem biztos, hogy megtörténik, ezért egyet hátralépsz.', 'Az {if} után múlt idő, a másik felében {I’d}. A hivatalos levélben ugyanitt az állt: hálás lennék. Barátnak: nagyon örülnék.'],
    tell: ['Kérdezel, de becsomagolva. Barátnak a {Can you tell me} is elég udvarias.', 'A kérdés már az elején megtörtént, ezért utána sima szórend jön: {when your train arrives}.'],
};

const HELLO = {
    unknown: ['Az első döntés: kinek írok? Itt nem tudod a nevét, azt sem, hogy férfi vagy nő.', 'Ezért mindkettőt megszólítod: {Dear Sir or Madam}. Innentől végig hivatalos a hang, és semmit nem rövidítünk.'],
    named: ['Az első döntés: kinek írok? Itt megadták a nevét, tehát néven szólítod.', '{Dear Ms Brown}: a vezetéknév elé kell a megszólítás. A hang hivatalos, ezért semmit nem rövidítünk.'],
    friend: ['Az első döntés: kinek írok? Itt a barátodnak, tehát keresztnév kell: {Hi Tom}.', 'Úgy írsz, ahogy beszélsz. Lehet rövidíteni, sőt, kell is, mert ettől lesz baráti a levél.'],
    ...GENRE_HELLO,
};
const BYE = {
    unknown: ['Az elköszönés a megszólítás párja. Nem tudtad a nevét, ezért {Yours faithfully}.', 'Ha ezt a kettőt eltéveszted, a levél hangjára kapsz kevesebb pontot.'],
    named: ['Az elköszönés a megszólítás párja. Néven szólítottad, ezért {Yours sincerely}.', 'Ha ezt a kettőt eltéveszted, a levél hangjára kapsz kevesebb pontot.'],
    friend: ['Barátnak egyszerűen köszönsz el: {Best wishes}. Alá elég a keresztneved.'],
};

// ---------- levélfajtánként: mi benne a sorrend, és mi változik, ha más a téma (a walk első esete) ----------
const ABOUT = {
    complaint: ['A sorrend mindig ugyanaz: miről írok, mi a baj, mit tettem eddig, és mit kérek. Előbb elhiszik neked, hogy baj van, és csak utána kérsz.',
        ['Laptop helyett most cipőt vettél. Nézd meg a levelet: a mondatok a helyükön maradtak, csak a színes szavak mások.', 'Egy dologra figyelj. A cipő angolul többes szám, ezért {it was} helyett {they were}.']],
    help: ['Elmondod, miről van szó, hol akadtál el, mit próbáltál, és mit kérsz. Így, aki olvassa, rögtön tud lépni.',
        ['Vizsga helyett most egy jegyről van szó, és a nevedet írták el. A mondat ugyanaz: {I noticed that my name had been written incorrectly}.', 'Csak azt kérdezd meg magadtól: mi az a dolog, mi történt vele, és mit kérek?']],
    info: ['Elmondod, mi érdekel és miért, aztán jönnek a kérdéseid. A feladat általában megmondja, miket kérdezz, és mindegyikre kell egy mondat.',
        ['Tanfolyam helyett most edzőterem érdekel. A váz ugyanaz, csak a kérdések mások: mikor nyit, milyen hosszú egy óra.', 'Figyeld a kérdések végét! Az ige hátul marad: {when the gym opens}.']],
    booking: ['Itt az adatok a legfontosabbak: mit, mikorra, hány embernek. Ha egy kimarad, nem tudnak foglalni, és a feladat egyik pontja is elveszik.',
        ['Szoba helyett most egy éttermi asztalt foglalsz. Változik, hogy mit, mikorra és hányan.', 'A mondatok közben meg sem mozdulnak.']],
    apply: ['Elmondod, hol láttad, miért érdekel, mit csináltál eddig, és a végén interjút kérsz. Mindegyik mondat egy kérdésre felel, ami a másik fejében van.',
        ['Recepciós helyett most szakács szeretnél lenni. Más a munka, más az ok, és más, mióta csinálod.', 'De az, hogy {I have worked as}, ugyanott marad, mert ezt is régen kezdted, és most is tart.']],
    thanks: ['Itt a hála a téma, ezért az jön először. Utána elmondod, mi volt benne olyan jó, mert ettől lesz őszinte.',
        ['Szálloda helyett most egy családnál laktál. Más, amit megköszönsz, és más a kedves meglepetés.', 'A legfelső fok ugyanúgy marad: {the best trip of my life}.']],
    sorry: ['Megmondod, miről van szó, mi volt az ok, mit próbáltál, és hogyan tovább. A sajnálom kevés, az ok és a javaslat teszi teljessé.',
        ['Vizsga helyett most egy állásinterjúról maradtál le, és nem a vonat, hanem az út volt a baj.', 'A mondat ugyanaz: {the road had been closed}. Szenvedő, mert nem te tehetsz róla.']],
    invite: ['Elmondod, mire hívod, hányan lesztek, és ajánlasz valamit, hogy könnyebben igent mondjon. A végén megkérdezed, amit tudnod kell.',
        ['Buli helyett most kirándulni hívod. Más a program, a létszám és az időpont.', 'Ez a váz minden meghíváshoz jó, csak ezt a hármat kell kitöltened.']],
    cancel: ['Előbb megköszönöd, csak utána mondasz nemet, és a végén ajánlasz valamit helyette. Így nem bántod meg.',
        ['Most vacsorára hívtak, és a lányod beteg. Csak az ok változott, és az, mit ajánlasz helyette.', 'Bármi miatt mondasz le valamit, ez a pár mondat elég hozzá.']],
    advice: ['Előbb megmutatod, hogy megértetted, aztán jön a saját példád, és csak utána a tanács. Ettől nem kioktatás lesz.',
        ['A főnök helyett most egy rossz vizsga a gond. Más a baj, más a példád, és más a tanács.', 'A tanács mondata közben ugyanaz marad: {If I were you, I’d make a plan}.']],
    news: ['Megmondod, miről mesélsz, mi volt a meglepetés, milyen volt a többihez képest, és mi maradt meg benned. A végén ötletet adsz, hogy legyen mire válaszolnia.',
        ['Nyaralás helyett most az új lakásodról mesélsz. A meglepetés a sárgára festett konyha.', 'A {big} rövid szó, ezért {bigger}. A {beautiful} hosszú, ezért {more beautiful}.']],
    ...GENRE_ABOUT,
};

const TOO_LONG = { h: 'Ha túl hosszú vagy túl rövid', say: ['A levél akkor jó, ha megvan benne a feladat minden pontja, és belefér a szószámba.', 'Ha sok, azt a mondatot vedd ki, amelyik egyik pontra sem felel. Ha kevés, a feladat egyik pontjáról írj még egy mondatot a sajátoddal.'] };

// a megszólítás másik lehetősége; reklamációnál magánszemélytől vett dologgal
const SELLER = WALKS.complaint.cases.find(c => c.who);
const EITHER = {
    unknown: { who: 'mr', say: ['Mi van, ha tudod a nevét? Akkor nem kell a {Sir or Madam}, hanem a nevét írod: {Dear Mr Smith}.', 'Vagy ez, vagy az. És nézd az utolsó sort: vele együtt az is vált, {Yours sincerely} lesz.'] },
    named: { who: 'unknown', say: ['Mi van, ha nincs név a feladatban? Akkor ne találj ki egyet, hanem írd azt: {Dear Sir or Madam}.', 'Vagy ez, vagy az. És nézd az utolsó sort: vele együtt az is vált, {Yours faithfully} lesz.'] },
    seller: { who: SELLER.who, lines: SELLER.lines, task: SELLER.task, say: ['Mi van, ha nem boltban vetted, hanem valakitől, és tudod a nevét? Akkor a nevét írod: {Dear Mr Smith}. Nőnél {Ms}, mert abból nem derül ki, férjnél van-e.', 'Vagy ez, vagy az. Az utolsó sor vele vált: {Yours sincerely}.', 'A levélben is ő szerepel: nem a boltból vetted, hanem tőle, {from you}. És nem másik boltot választottál volna, hanem másik eladót.'] },
};

const Sentence = (text) => capitalize(text) + (/[.!?]$/.test(text) ? '' : '.');
// ahol a tanár részenként építi fel a mondatot: [amit mond, ami közben a lapra kerül]
export const BUILD = { essay: ESSAY_BUILD };
const MEANING = ['Magyarul ezt akarod mondani:', 'Ezt szeretnéd leírni:', 'A mondat magyarul:'];
function spoken(all, hu, row) {
    const first = all.findIndex(p => p[1]), parts = hu ? [...all.slice(0, first), [`${MEANING[row % 3]} ${hu}`], ...all.slice(first)] : all;
    return { say: parts.map(p => p[0]), build: parts.map(p => p[1] || '') };
}
export function talkOf(typeId) {
    const type = letterType(typeId), walk = WALKS[typeId], { task, from, clues } = walk, other = walk.cases[0], [order, swapped] = ABOUT[typeId], letter = isLetter(type), friend = type.who === 'friend', last = type.lines.length + 1;
    const [happened, want, verdict] = DECIDE[typeId];
    // szempontos feladatnál: melyik pontra felelt már végig az adott sor előtt
    const doneAt = (row) => !walk.points ? [] : task.map((s, k) => k).filter(k => task[k].startsWith('– ') && type.lines.every(([id], i) => from[id] !== k || i + 1 < row));
    // egy sor: előbb megmutatja a feladatban, miből lett, aztán elmagyarázza
    const Row = (id, row, h, say) => { const has = from[id] !== undefined; return { h, row, task, from: has ? [from[id]] : [], own: !has, done: doneAt(row), ...(BUILD[typeId]?.[id] ? spoken(BUILD[typeId][id], row && type.lines[row - 1][2], row) : { say: [SOURCE[typeId][id] || OWN[id], ...say] }) }; };
    return [
        { h: 'Milyen levél kell ide?', task, before: true, at: [null, from.hello, happened[0], want[0], null, null], say: ['Olvasd el a feladatot, és tegyél fel három kérdést!', letter ? `Kinek írok? ${Sentence(clues[0][3])}` : 'Kinek írok? Nem egy embernek, tehát nem levél kell.', `Mi történt? ${happened[1]}`, `Mit akarok elérni? ${want[1]}`, verdict, order] },
        { h: walk.points ? 'Mire kell felelnem?' : 'Most keressük meg a fontos szavakat', task, before: true, hunt: true, at: [null, ...clues.map(c => c[1])], say: [walk.points ? 'A feladat végén pontok állnak. Ezek mondják meg, miről írj. Ha egy kimarad, pontot veszítesz. A választ te találod ki, és elég egy egyszerű ötlet.' : 'Nem kell mindent átvinned. Kérdezz, és csak a választ jegyezd meg!', ...clues.map(c => `${c[0]} ${Sentence(c[3])}`)] },
        Row('hello', 0, letter ? 'Megszólítás' : 'Cím', HELLO[type.who]),
        shortStep(type.who),
        ...type.lines.map(([id], k) => Row(id, k + 1, QUESTIONS[id], (friend && SAY_FRIEND[id]) || SAY[id])),
        ...(letter ? [{ h: 'Elköszönés', row: last, task, from: [from.hello], say: BYE[type.who] }] : []),
        { h: `Ha más a téma: ${other.name}`, lines: other.lines, title: other.title, task: other.task, from: [], say: swapped },
        ...(friend || !letter ? [] : [typeId === 'complaint' ? { h: 'Vagy ez, vagy az', ...EITHER.seller, from: [from.hello] } : { h: 'Vagy ez, vagy az', task, from: [from.hello], ...EITHER[type.who] }]),
        letter ? TOO_LONG : GENRE_TOO_LONG,
        { h: 'Most te jössz', task, before: true, from: [], say: [walk.points ? 'Ugyanezt a feladatot kapod, és most te mondod meg, mit kérnek a pontok.' : 'Ugyanezt a feladatot kapod, és most te keresed meg benne a fontos szavakat.', 'Nem sietek, megvárlak.'] },
    ];
}

// ---------- nyitó magyarázat: miért tanulunk kész levelet, és miben más a hivatalos meg a baráti ----------
const PAIRS = [
    ['Dear Sir or Madam,', 'Hi Tom,'],
    ['I am writing to you in connection with the party.', 'I’m writing about the party.'],
    ['Could you please tell me when your train arrives?', 'Can you tell me when your train arrives?'],
    ['If you came, I would be very grateful.', 'If you came, I’d be very happy.'],
    ['Yours faithfully,', 'Best wishes,'],
];
const BASE = WALKS.complaint;
export const INTRO = [
    { h: 'Miért tanulunk kész leveleket?', task: BASE.task, from: [], say: ['A vizsgán nem az a kérdés, mennyi jó ötleted van egy váratlan témáról. Az a kérdés, ismered-e a nyelvtant, és meg tudod-e mutatni írásban.', 'Ha ott találod ki a mondatokat, az idő és az izgalom ellened dolgozik. Ha előre megtanulod őket, csak a szavakat kell cserélned.'] },
    { h: 'Miért pont ezek a mondatok?', row: 2, task: BASE.task, from: [BASE.from.notice], say: ['Minden mondatban van valami, amit a javító látni szeretne. Ebben például két dolog is: befejezett múlt és szenvedő.', 'Nem kell gondolkodnod, hová tegyél nyelvtant, mert már benne van. Neked csak azt kell értened, miért van ott.'] },
    { h: 'Miért kell a feladat szövege is?', row: 1, task: BASE.task, from: [BASE.from.conn], say: ['A váz egyedül kevés. A feladatban pontok vannak, és mindegyikre felelned kell, mert a tartalomra is jár pont.', 'Ezért kiszedjük a szövegből a döntő infókat: ki, mit, mikor, és mi a kérés. Ezek kerülnek a színes helyekre.'] },
    { h: 'Mi változik, ha más a téma?', lines: BASE.cases[0].lines, task: BASE.cases[0].task, from: [], say: ['Nézd, most laptop helyett cipőről szól a levél. A mondatok maradtak, csak a színes szavak cserélődtek.', 'Olyan ez, mint egy matekpélda. A képlet ugyanaz, csak más számokat írsz bele.'] },
    { h: 'Hivatalos vagy baráti?', pairs: PAIRS, say: ['Ugyanazt mondjuk mindkettőben, csak másképp öltöztetjük. Balra a hivatalos, jobbra a baráti.', 'Hivatalosan mindent kiírunk: {I am writing}. Barátnak rövidítünk: {I’m writing}.', 'Idegentől így kérdezel: {Could you please tell me}. Baráttól elég ennyi: {Can you tell me}. A nyelvtan ugyanaz marad.', 'Egy a fontos: a kettőt ne keverd egy levélen belül, mert a hangnemre külön figyelnek.'] },
    { h: 'És honnan lesz elég szavam?', links: [['Szókirakó', '#/letters'], ['Háztömb', '#/blocks'], ['Szófutár', '#/runner']], say: ['A vázat megtanulod, de a színes helyekre szavak kellenek, és azokat a nyelvtan nem adja a kezedbe.', 'Gyakorold őket játékkal, akár napi öt percet: a Szókirakóval kezdd! A vizsga után is ezek maradnak veled, mert minél több szót tudsz, annál több mindenről tudsz beszélni.'] },
];

export const LETTER_TALKS = () => ({ 'level-miert': talkLines(INTRO), 'level-dontes': DECIDE_LINES, 'level-kotes': CONNECT_LINES, ...Object.fromEntries(Object.keys(ABOUT).map(id => ['level-' + id, talkLines(talkOf(id))])) });
