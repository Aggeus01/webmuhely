// Mondatok összekötése. Egy kérdés dönt: mi köze a két mondatnak egymáshoz? A {…} részeket a tanár angolul mondja.
import { talkLines } from './lines.js';

// formal, friend: ami hivatalos, illetve baráti levélbe való (az első a leggyakoribb); sign: mit jelez, hibánál ezt mondjuk;
// near: ami helyette is elmenne, azt rossz válasznak nem kínáljuk fel
export const RELATIONS = {
    add: { ask: 'Még egyet hozzáteszek?', formal: ['In addition,', 'Moreover,'], friend: ['Also,', 'Besides,'], sign: 'azt jelzi, hogy hozzáteszel még valamit', near: ['order', 'close'] },
    contrast: { ask: 'Mást mond, mint amit várnék?', formal: ['However,'], friend: ['But'], sign: 'ellentétet jelez', near: ['add'] },
    result: { ask: 'Az egyikből jön a másik?', formal: ['Therefore,', 'As a result,'], friend: ['So'], sign: 'azt jelzi, hogy az elsőből következik a második', near: ['add', 'close'] },
    reason: { ask: 'Megmondja, miért?', formal: ['because', 'as'], friend: ['because'], sign: 'okot mond', near: ['add', 'order'] },
    order: { ask: 'Időben követik egymást?', formal: ['First of all,', 'After that,', 'Finally,'], friend: ['First,', 'Then', 'Finally,'], sign: 'a sorrendet mutatja', near: ['add', 'result', 'close'] },
    close: { ask: 'Összefoglalom?', formal: ['To sum up,', 'All in all,'], friend: ['All in all,'], sign: 'lezár és összefoglal', near: ['add', 'result'] },
};

// rossz választásnál: mit jelez az a szó, és mit kell helyette kérdezni
export const bare = (word) => word.replace(/,$/, '');
export const wrongWord = (id, tone) => `${bare(RELATIONS[id][tone][0])}: ez ${RELATIONS[id].sign}.`;
export const askHint = (id) => `Itt ezt kérdezd: ${RELATIONS[id].ask}`;

// két mondat összekötve: az ok a mondat közepére kerül, a többi új mondatot kezd
const small = (text) => (/^I\b/.test(text) ? text : text[0].toLowerCase() + text.slice(1));
export const joined = (word, a, b) => (/^(because|as)$/.test(word) ? `${a.replace(/[.!]$/, '')} ${word} ${small(b)}` : `${a} ${word} ${small(b)}`);

// a levelekben melyik sor elé melyik kötőszó illik: { sor: [kapcsolat, kötőszó, miért] }
export const LETTER_LINKS = {
    complaint: {
        still: ['add', 'In addition,', 'A hibás képernyő az egyik baj, az elmaradt válasz a másik. Hozzáteszed.'],
        told: ['contrast', 'However,', 'Rossz a gép, pedig azt mondták, hogy ez a legjobb. Ez ellentét.'],
        wonder: ['result', 'Therefore,', 'Mindebből következik, hogy segítséget kérsz.'] },
    help: {
        still: ['add', 'In addition,', 'Megváltozott a dátum, és ráadásul nem is válaszolnak. Hozzáteszed.'],
        told: ['contrast', 'However,', 'Más lett a dátum, pedig hétfőt mondtak. Ez ellentét.'],
        wonder: ['result', 'Therefore,', 'Elakadtál, ebből következik, hogy segítséget kérsz.'] },
    info: {
        notice: ['contrast', 'However,', 'Érdekel a tanfolyam, de hiányzik az ára. Ez ellentét.'],
        wonder: ['result', 'Therefore,', 'Még keresel, ezért kérdezel. Az egyikből jön a másik.'],
        tell: ['add', 'In addition,', 'Ez már a második kérdésed. Hozzáteszed az elsőhöz.'] },
    booking: {
        tell: ['order', 'First of all,', 'Több kérdésed is lesz, és ez az első.'],
        possible: ['add', 'In addition,', 'Az ár után még egyet kérdezel. Hozzáteszed.'],
        solved: ['order', 'Finally,', 'Ez az utolsó kérésed.'] },
    apply: {
        still: ['add', 'In addition,', 'Szeretsz emberekkel dolgozni, és tapasztalatod is van. Hozzáteszed.'],
        cond2: ['order', 'Finally,', 'Ez a levél utolsó kérése.'] },
    thanks: {
        notice: ['order', 'First of all,', 'Több kedves dolog is történt, és ez az első.'],
        comp: ['add', 'In addition,', 'A virág után jön még egy jó dolog. Hozzáteszed.'],
        sup: ['close', 'All in all,', 'Egy mondatban összefoglalod, milyen volt.'] },
    sorry: {
        tried: ['order', 'After that,', 'Előbb kiderült, hogy nincs vonat, utána telefonáltál. Ez időrend.'],
        cond2: ['result', 'Therefore,', 'Fontos neked a vizsga, ezért kérsz új időpontot.'] },
    invite: {
        told: ['add', 'Also,', 'A buli jó ötlet, és ő is ráér. Hozzáteszed.'],
        whydont: ['result', 'So', 'Ráér szombaton, ezért ajánlod, hogy maradjon nálatok.'] },
    cancel: {
        told: ['add', 'Also,', 'Megköszönöd, és hozzáteszel még egy kedves dolgot.'],
        whydont: ['result', 'So', 'Most nem tudsz menni, ezért ajánlasz mást.'] },
    advice: {
        told: ['add', 'Also,', 'Az előző mondathoz még hozzáteszed, mit hallottál.'],
        ifwere: ['result', 'So', 'A saját példádból következik a tanácsod.'] },
    news: {
        notice: ['order', 'First,', 'Több dolgot mesélsz, és ez az első.'],
        comp: ['add', 'Also,', 'A tengerpart után jön még egy jó dolog. Hozzáteszed.'],
        sup: ['close', 'All in all,', 'Egy mondatban összefoglalod, milyen volt.'],
        whydont: ['result', 'So', 'Ennyire jó volt, ezért ajánlod, hogy menjetek együtt.'] },
    essay: {
        told: ['contrast', 'However,', 'Te faluban laktál, neked mégis a városról meséltek jókat. Ez ellentét.'],
        opinion: ['close', 'To sum up,', 'Az érvek végén összefoglalod, mit gondolsz.'] },
    article: {
        forget: ['contrast', 'However,', 'Utáltál gyalogolni, aztán jött egy nap, amely mindent megváltoztatott. Ez ellentét.'],
        worth: ['order', 'First of all,', 'Több tanácsod is lesz, és ez az első.'],
        recommend: ['close', 'All in all,', 'Egy mondatban összefoglalod, kinek való.'] },
    report: {
        notice: ['contrast', 'However,', 'Azt mondták, nem népszerű, te mégis frissen festett falakat láttál. Ez ellentét.'],
        imagine: ['result', 'Therefore,', 'Sor volt, és piszkosak voltak az asztalok. Ebből következik, hogy több ember kellene.'],
        opinion: ['close', 'To sum up,', 'A végén összefoglalod, mit javasolsz.'] },
    story: {
        notice: ['order', 'After that,', 'Előbb elaludtál, utána nyitottad ki a táskát. Ez időrend.'],
        tried: ['result', 'Therefore,', 'A telefon a megállóban maradt, ezért mentél volna vissza. Az egyikből jön a másik.'],
        sup: ['close', 'All in all,', 'Egy mondatban összefoglalod, milyen éjszaka volt.'] },
};
// a levél sorai kötőszóval; upTo: eddig a kötőszóig
export function linkedLines(typeId, lines, upTo = Infinity) {
    let n = 0;
    return lines.map(([id, en, hu, ...head]) => {
        const link = LETTER_LINKS[typeId][id];
        if (!link || n++ >= upTo) return [id, en, hu, ...head];
        const text = /^I\b/.test(en) ? en : en.replace(/^(\[?)(\w)/, (_, b, c) => b + c.toLowerCase());
        return [id, `[${link[1]}] ${text}`, hu, ...head];
    });
}

// gyakorlás: [kapcsolat, hivatalos vagy baráti, első mondat, második mondat, miért]
export const PAIRS = [
    ['add', 'formal', 'The room was dirty.', 'The shower did not work.', 'Két baj van egymás mellett. A másodikat hozzáteszed.'],
    ['add', 'formal', 'I speak English and German.', 'I have worked in a hotel for two years.', 'Két jó tulajdonság. A másodikat hozzáteszed.'],
    ['add', 'formal', 'Your teachers are excellent.', 'The school is close to my home.', 'Két érv ugyanarra. A másodikat hozzáteszed.'],
    ['add', 'friend', 'The flat has a big kitchen.', 'It is near the park.', 'Két jó dolog a lakásról. A másodikat hozzáteszed.'],
    ['add', 'friend', 'You can sleep at my place.', 'You can use my bike.', 'Két ajánlat. A másodikat hozzáteszed.'],
    ['contrast', 'formal', 'The website said the hotel was quiet.', 'There was loud music all night.', 'Csendet vársz, és zajt kapsz. Ez ellentét.'],
    ['contrast', 'formal', 'I paid for the course in May.', 'I have not received an email yet.', 'Fizettél, mégsem jött semmi. Mást kaptál, mint amit várnál.'],
    ['contrast', 'formal', 'I would like to come to the interview.', 'I am abroad on that day.', 'Szeretnél menni, de nem tudsz. Ez ellentét.'],
    ['contrast', 'friend', 'I’d love to come to your party.', 'I have to work on Saturday.', 'Szeretnél menni, de nem tudsz. Ez ellentét.'],
    ['contrast', 'friend', 'It rained all week.', 'We had a great time.', 'Esőben rossz kedvet várnál, mégis jó volt.'],
    ['result', 'formal', 'The train was two hours late.', 'I missed my flight.', 'Késett a vonat, és emiatt késted le a gépet. Az egyikből jön a másik.'],
    ['result', 'formal', 'The camera does not work.', 'I would like to have my money back.', 'Nem működik, és ebből következik a kérésed.'],
    ['result', 'formal', 'There were only two lessons a week.', 'I did not learn enough for the exam.', 'Kevés óra volt, és ennek ez lett az eredménye.'],
    ['result', 'friend', 'I missed the last bus.', 'I walked home.', 'Lekésted a buszt, ezért mentél gyalog.'],
    ['result', 'friend', 'You’re free on Friday.', 'Why don’t we have dinner together?', 'Ráér, ebből jön az ötlet.'],
    ['reason', 'formal', 'I am interested in this job.', 'I like working with children.', 'A második mondat megmondja, miért érdekel.'],
    ['reason', 'formal', 'I could not attend the meeting.', 'I was ill.', 'A második mondat megmondja, miért nem voltál ott.'],
    ['reason', 'friend', 'I can’t come on Sunday.', 'My sister is visiting me.', 'A második mondat megmondja, miért nem mész.'],
    ['reason', 'friend', 'I’m very happy.', 'I passed my exam.', 'A második mondat megmondja, miért vagy boldog.'],
    ['order', 'formal', 'I called your office on Monday.', 'I sent you an email.', 'Előbb telefonáltál, utána írtál. Ez időrend.', 'After that,'],
    ['order', 'friend', 'We had lunch by the river.', 'We walked up to the castle.', 'Előbb ettetek, utána sétáltatok. Ez időrend.', 'Then'],
    ['close', 'formal', 'The food was good, the staff were friendly and the room was clean.', 'It was an excellent week.', 'Három dolog után egy mondatban összefoglalod.'],
    ['close', 'friend', 'The sea was warm, the food was great and we met lots of people.', 'It was the best trip of my life.', 'Három dolog után egy mondatban összefoglalod.'],
];

// írásjelek: [a jó, [rossz, miért]…]
export const SPELLING = [
    ['I called you twice. However, nobody answered.', ['I called you twice, however nobody answered.', 'A However nem köt össze két mondatot vesszővel. Pont kell elé, és új mondatot kezd.'], ['I called you twice. However nobody answered.', 'A However után vessző kell, mert ott egy kicsit megállsz.']],
    ['The room was cold. In addition, the bed was broken.', ['The room was cold, in addition the bed was broken.', 'Az In addition új mondatot kezd. Pont kell elé, és utána vessző.'], ['The room was cold. In addition the bed was broken.', 'Kimaradt a vessző az In addition után.']],
    ['The lamp is broken. Therefore, I would like a new one.', ['The lamp is broken, therefore I would like a new one.', 'A Therefore új mondatot kezd. Pont kell elé, és utána vessző.'], ['The lamp is broken. Therefore I, would like a new one.', 'A vessző rögtön a Therefore után jön, nem az I után.']],
    ['Although it was late, we stayed.', ['Although it was late, but we stayed.', 'Az although és a but ugyanazt mondja. Egyik elég belőlük.'], ['Although, it was late we stayed.', 'Az although után nincs vessző. A két fél közé kerül.']],
    ['I am writing because I need some information.', ['I am writing, because, I need some information.', 'A because a mondat közepén áll, és nem kell köré vessző.'], ['I am writing. Because I need some information.', 'A because itt nem kezd új mondatot. Az ok ugyanabba a mondatba tartozik.']],
];

// ---------- a tanár magyarázata; pairs: két vagy három oszlop, heads: a fejlécük, at: melyik bekezdésnél melyik sor van kiemelve ----------
const words = (r, tone) => r[tone].map(bare).join(' / ');
export const CONNECT_TALK = [
    { h: 'Miért kell összekötni a mondatokat?', heads: ['Kötőszó nélkül', 'Kötőszóval'], at: [null, null, 1, 2],
        pairs: [['The screen had been damaged.', 'The screen had been damaged.'], ['I was told that it was the best model.', 'However, I was told that it was the best model.'], ['I would like to have my money back.', 'Therefore, I would like to have my money back.']],
        say: ['A mondatokat már tudod. De ha csak egymás alá írod őket, lista lesz belőlük, nem levél.', 'A kötőszó megmutatja, mi köze az egyiknek a másikhoz. A javító ezt külön is nézi.', 'Itt a {However} mondja meg, hogy ellentét jön: rossz a gép, pedig azt mondták, hogy ez a legjobb.', 'Itt meg a {Therefore} mutatja, hogy a bajból következik a kérésed.'] },
    { h: 'Egyetlen kérdés dönt', heads: ['Mi köze hozzá?', 'Hivatalos', 'Baráti'], at: [null, 0, 1, 2, 3, 4, 5],
        pairs: Object.values(RELATIONS).map(r => [r.ask, words(r, 'formal'), words(r, 'friend')]),
        say: ['Mindig ezt kérdezd meg: mi köze a két mondatnak egymáshoz? A válaszból jön a szó.', 'Hozzáteszek még valamit? {In addition}. Barátnak {Also}.', 'Mást mondok, mint amit várnál? {However}. Barátnak elég a {But}.', 'Az egyikből következik a másik? {Therefore}. Barátnak {So}.', 'Megmondom, miért? {Because}. Ez a mondat közepére kerül.', 'Időben követik egymást? {First of all}, {After that}, {Finally}.', 'Összefoglalom? {All in all}, vagyis mindent összevetve.'] },
    { h: 'Hová kerül a pont és a vessző?', heads: ['Így hibás', 'Így jó'], at: [0, 0, 1],
        pairs: [['I called you, however nobody answered.', 'I called you. However, nobody answered.'], ['The room was cold, in addition the bed was broken.', 'The room was cold. In addition, the bed was broken.']],
        say: ['A {However} nem ragaszt össze két mondatot vesszővel. Előtte pont van, és ő kezdi az új mondatot.', 'Utána vessző jön, mert beszédben is megállsz ott egy kicsit.', 'Ugyanígy viselkedik az {In addition} és a {Therefore} is.'] },
    { h: 'Mennyi kell belőle?', say: ['Nem kell minden mondat elé. Ha mindenhová teszel, erőltetett lesz, és a javító ezt is észreveszi.', 'Egy levélbe három vagy négy elég. Oda tedd, ahol tényleg fordul valami: ellentét jön, következmény, vagy a végén a kérés.', 'És ne ugyanazt ismételd! Ha már volt {In addition}, a következő legyen {Moreover}.'] },
    { h: 'Most te jössz', say: ['Két mondatot kapsz, és te döntöd el, mi köti össze őket.', 'Nem sietek, megvárlak.'] },
];
export const CONNECT_LINES = talkLines(CONNECT_TALK);
