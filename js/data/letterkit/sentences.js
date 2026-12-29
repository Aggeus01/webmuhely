// A levélírás alapmondatai (legfeljebb 25; a színesítő mondatok: extras.js). Az első csoport a váz: ez szinte minden levélben ugyanaz, csak a […] szavakat cseréljük.
// Mezők: id, en, hu, tag (a benne lévő nyelvtan), why (miért így mondjuk), gram (a Nyelvtan röviden cellája, ahol a szabály bővebben megvan).
import { EXTRAS } from './extras.js';

export const SENTENCE_GROUPS = [
    { name: 'A váz: minden levélben ez van', items: [
        { id: 'conn', en: 'I am writing to you in connection with [the laptop] I [bought from your shop] [last week].', hu: 'A múlt héten vett laptoppal kapcsolatban írok Önöknek.', tag: 'folyamatos jelen, sima múlt', gram: 'cont-pres',
            why: 'Most írod a levelet, ezért am writing. A vásárlásnál kimondod, mikor volt, ezért sima múlt: bought.' },
        { id: 'notice', en: 'When I opened [the box], I noticed that [the screen] had been [damaged].', hu: 'Amikor kinyitottam a dobozt, észrevettem, hogy a képernyő megsérült.', tag: 'befejezett múlt, szenvedő', gram: 'pass-perfpast',
            why: 'Mire kinyitottad, már sérült volt. Ami előbb történt, az egy lépéssel hátrébb áll: had. Nem tudod, ki tette, ezért been damaged.' },
        { id: 'still', en: 'I have [written to you twice], but I am still [waiting for an answer].', hu: 'Kétszer írtam Önöknek, de még mindig válaszra várok.', tag: 'befejezett jelen, folyamatos jelen', gram: 'perf-pres',
            why: 'Nem mondod, mikor írtál, csak az eredmény számít: have written. A várakozás most is tart: am waiting.' },
        { id: 'told', en: 'I was told that [it] was [the best model].', hu: 'Azt mondták nekem, hogy ez a legjobb modell.', tag: 'szenvedő', gram: 'pass-given',
            why: 'Mindegy, ki mondta. Az számít, hogy neked mondták, ezért szenvedő: I was told.' },
        { id: 'comp', en: 'It was [more expensive] than [the others], so I [expected better quality].', hu: 'Drágább volt, mint a többi, ezért jobb minőséget vártam.', tag: 'fokozás', gram: 'compa',
            why: 'Két dolgot mérsz össze. Az expensive hosszú szó, a végére már nem fér több, ezért elé kerül a more. A mint itt than.' },
        { id: 'cond3', en: 'If I had known about [this], I would have [chosen another shop].', hu: 'Ha tudtam volna erről, másik üzletet választottam volna.', tag: '3-as if', gram: 'if3',
            why: 'Ezen már nem változtatsz, megtörtént. Ezért lépsz kettőt hátra: had known, would have chosen.' },
        { id: 'wonder', en: 'I was wondering if you could [help me with this problem].', hu: 'Azon gondolkodtam, tudnának-e segíteni ebben a problémában.', tag: 'udvarias kérés', gram: 'embq',
            why: 'Nem kérdezel rá egyenesen, csak hangosan gondolkodsz. Ez nagyon udvarias. Az if itt azt jelenti: -e.' },
        { id: 'cond2', en: 'If you [sent me a new laptop], I would be very grateful.', hu: 'Nagyon hálás lennék, ha küldenének egy új laptopot.', tag: '2-es if', gram: 'if2',
            why: 'Kérsz, de rájuk hagyod, megteszik-e. Ezért lépsz egyet hátra: sent és would. Ettől kérés, nem parancs.' },
        { id: 'look', en: 'I look forward to [hearing from you].', hu: 'Várom válaszukat.', tag: 'to után -ing', gram: 'preping',
            why: 'Szó szerint: előre nézek valamire. A to itt ezt a -ra, -re ragot adja, ezért a hear -ing végződést kap: hearing.' },
    ] },
    { name: 'Nyitás, ha köszönök vagy válaszolok', items: [
        { id: 'grat', en: 'I would like to express my sincere gratitude for [your help].', hu: 'Szeretném kifejezni őszinte hálámat a segítségükért.', tag: 'would like to',
            why: 'Köszönőlevélnél a hála maga a téma, ezért ezzel kezdünk. A for után az áll, amiért hálás vagy.' },
        { id: 'thanks', en: 'Thanks for [your email].', hu: 'Köszi a leveledet.', tag: 'barátnak',
            why: 'Ha válaszolsz valakinek, előbb jelzed, hogy megkaptad, amit írt.' },
    ] },
    { name: 'Részletek', items: [
        { id: 'like', en: 'I would like to [book two rooms].', hu: 'Két szobát szeretnék foglalni.', tag: 'would like to',
            why: 'Az I want követelőzik. A would egy lépést hátralép, ettől lesz udvarias: szeretnék.' },
        { id: 'group', en: 'There will be [four] of us.', hu: 'Négyen leszünk.', tag: 'there will be', gram: 'there',
            why: 'Az angol azt mondja: lesz ott belőlünk négy. Ezért kezdjük a there will be szavakkal, nem a we szóval.' },
        { id: 'interest', en: 'I am interested in [this job] because [I like working with people].', hu: 'Érdekel ez az állás, mert szeretek emberekkel dolgozni.', tag: '-ed vagy -ing', gram: 'eding',
            why: 'Az angol úgy mondja: érdekelve vagyok valamiben. Ezért van benne am és in. A because után jön az okod.' },
        { id: 'tried', en: 'I tried to [call you], but [nobody answered].', hu: 'Próbáltam felhívni Önöket, de senki nem vette fel.', tag: 'sima múlt', gram: 'link',
            why: 'Így látszik, hogy te már megtettél mindent. A but fordítja meg a mondatot: próbáltam, de nem sikerült.' },
        { id: 'checked', en: 'I had [it] [checked] [at a repair shop], but [they could not repair it].', hu: 'Megnézettem egy szervizben, de nem tudták megjavítani.', tag: 'műveltetés', gram: 'caus-past',
            why: 'Nem te nézted meg, hanem mással nézetted meg. Ezért had, aztán a dolog, és csak utána a harmadik alak: had it checked.' },
        { id: 'feel', en: 'I am very [sorry] because [the exam is important to me].', hu: 'Nagyon sajnálom, mert fontos nekem a vizsga.', tag: 'because', gram: 'link',
            why: 'Az érzésed mellé mindig kell egy ok, különben csak egy szó. Az okot a because hozza.' },
        { id: 'sup', en: 'It was [the best holiday] of my life.', hu: 'Ez volt életem legjobb nyaralása.', tag: 'fokozás', gram: 'compa',
            why: 'A legjobbból csak egy van, ezért kell elé a the. A best a good harmadik foka: good, better, best.' },
    ] },
    { name: 'Kérdések', items: [
        { id: 'tell', en: 'Could you please tell me [how much the rooms cost]?', hu: 'Meg tudná mondani, mennyibe kerülnek a szobák?', tag: 'kérdés a mondatban', gram: 'embq',
            why: 'A kérdés már az elején megtörtént: Could you. Ezért utána sima szórend jön, do nélkül: how much the rooms cost.' },
        { id: 'possible', en: 'Is it possible to [bring a dog]?', hu: 'Lehet kutyát vinni?', tag: 'kérdés', gram: 'quest',
            why: 'Az it is possible megfordítva: Is it possible? A to után az jön, amit szeretnél.' },
    ] },
    { name: 'Csak barátnak', items: [
        { id: 'way', en: '[Travelling] is the best way to [get away from the rat race and everyday life].', hu: 'Az utazás a legjobb módja annak, hogy kiszakadj a mókuskerékből és a hétköznapokból.', tag: 'fokozás, -ing alanyként', gram: 'compa',
            why: 'Az utazás itt nem cselekszik, hanem egy dolog neve, erről beszélsz. Ezért travelling, -ing végződéssel. A rat race a mókuskerék.' },
        { id: 'used', en: 'I used to be crazy about [pizza], but nowadays I prefer [hamburgers].', hu: 'Régen odavoltam a pizzáért, de mostanában jobban szeretem a hamburgert.', tag: 'used to', gram: 'used',
            why: 'Régen így volt, ma már nem: ezt mondja a used to. Általában beszélsz a pizzáról, nem egy bizonyosról, ezért nincs the.' },
        { id: 'ifwere', en: 'If I were you, I’d [talk to him].', hu: 'A helyedben én beszélnék vele.', tag: '2-es if', gram: 'if2',
            why: 'Nem vagyok te, csak elképzelem. Ezért lépünk egyet hátra az időben: were és would.' },
        { id: 'whydont', en: 'Why don’t we [meet on Sunday]?', hu: 'Mi lenne, ha vasárnap találkoznánk?', tag: 'javaslat', gram: 'quest',
            why: 'Szó szerint: miért nem csináljuk? Az angol így javasol valamit, nem számonkér.' },
        { id: 'cant', en: 'I’m sorry, but I can’t come because [I have to work].', hu: 'Sajnálom, de nem tudok menni, mert dolgoznom kell.', tag: 'can’t, have to', gram: 'can-pres',
            why: 'Három lépés: sajnálom, nem megy, és az ok. Ok nélkül a lemondás udvariatlan.' },
    ] },
];

export const SENTENCES = SENTENCE_GROUPS.flatMap(g => g.items);
export const sentenceById = (id) => SENTENCES.find(s => s.id === id) || EXTRAS.find(s => s.id === id);

// a cserélhető szavak jelölése a mondatokban: [ … ]
export const plain = (text) => text.replace(/[[\]]/g, '');
