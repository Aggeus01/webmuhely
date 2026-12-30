// Melyik levél kell? A diák a feladat szövegéből dönti el a fajtát: kinek írok, mi történt, mit akarok elérni.
import { SHORT_INTRO } from './short.js';
import { talkLines } from './lines.js';

// az öt lépés: ez minden levél gerince
export const SPINE = [
    ['Kinek írok?', 'Ebből jön a hangnem és a megszólítás.'],
    ['Mi történt?', 'Rossz, amit kaptam? Elakadtam? Én hibáztam? Hívtak valahová?'],
    ['Mit akarok elérni?', 'A kettőből együtt kiderül, melyik levél kell.'],
    ['Mik a fontos adatok?', 'Mi, mikor, hány darab, mennyi. A mellékes részletet kihagyom.'],
    ['Most írok.', 'A váz megvan, az adatok a színes helyekre kerülnek.'],
];

// fajtánként: happened: mi történt; want: mit akarok elérni; kind: a levél neve mondatban; when: ha rosszul választotta, mikor lenne az jó
export const GOALS = {
    complaint: { happened: 'Rossz, amit kaptam.', want: 'Pénzt, cserét vagy javítást kérek.', kind: 'reklamáció', when: 'akkor lenne jó, ha rossz dolgot kaptál volna, és kérnél érte valamit' },
    help: { happened: 'Elakadtam valamiben.', want: 'Segítséget kérek.', kind: 'segítségkérés', when: 'akkor lenne jó, ha elakadtál volna, és más tudná megoldani' },
    info: { happened: 'Valami érdekel, de keveset tudok róla.', want: 'Kérdezek, mielőtt döntök.', kind: 'érdeklődő levél', when: 'akkor lenne jó, ha még csak kérdeznél, mielőtt döntesz' },
    booking: { happened: 'Készülök valamire, és kell hozzá hely vagy eszköz.', want: 'Lefoglalok valamit egy adott napra.', kind: 'foglalás', when: 'akkor lenne jó, ha már tudnád, mit kérsz és melyik napra' },
    apply: { happened: 'Embert keresnek, vagy pályázni lehet.', want: 'Azt, hogy engem válasszanak.', kind: 'jelentkezés', when: 'akkor lenne jó, ha téged kellene kiválasztaniuk' },
    thanks: { happened: 'Valaki jót tett velem.', want: 'Megköszönöm.', kind: 'köszönőlevél', when: 'akkor lenne jó, ha valaki jót tett volna veled' },
    sorry: { happened: 'Én hibáztam.', want: 'Bocsánatot kérek, és helyrehozom.', kind: 'bocsánatkérés', when: 'akkor lenne jó, ha te hibáztál volna' },
    invite: { happened: 'Programom lesz.', want: 'Azt, hogy ő is eljöjjön.', kind: 'meghívás', when: 'akkor lenne jó, ha te hívnád őt valahová' },
    cancel: { happened: 'Hívott vagy várt valahová.', want: 'Megmondom, hogy nem tudok menni.', kind: 'lemondás', when: 'akkor lenne jó, ha hívott volna, és nem tudnál menni' },
    advice: { happened: 'A barátomnak van gondja.', want: 'Megmondom, mit tennék a helyében.', kind: 'tanácsadó levél', when: 'akkor lenne jó, ha neki lenne gondja, és tőled várna ötletet' },
    news: { happened: 'Történt velem valami.', want: 'Elmesélem neki.', kind: 'élménybeszámoló', when: 'akkor lenne jó, ha veled történt volna valami, és csak mesélnél' },
    essay: { happened: 'Van egy kérdés, és két oldala van.', want: 'Érvelek, és a végén döntök.', kind: 'esszé', when: 'akkor lenne jó, ha egy kérdés mindkét oldalát kellene megmutatnod' },
    article: { happened: 'Egy újság vagy honlap írást keres.', want: 'Kedvet csinálok az olvasónak, és tanácsot adok.', kind: 'cikk', when: 'akkor lenne jó, ha egy újság vagy honlap olvasóinak írnál' },
    report: { happened: 'Kíváncsiak rá, milyennek láttam valamit.', want: 'Leírom, mit láttam, és javaslok valamit.', kind: 'beszámoló', when: 'akkor lenne jó, ha mások a te leírásod alapján döntenének' },
    story: { happened: 'Valami elindul, és nem tudni, mi lesz a vége.', want: 'Elmesélem az elejétől a végéig.', kind: 'történet', when: 'akkor lenne jó, ha csak mesélned kellene' },
};

// vegyes feladatok: [fajta, szöveg, miért ez]; a [ ] közti szavak árulják el a fajtát
export const MIXED = [
    ['complaint', 'You stayed at a hotel last weekend. The room was dirty and the shower [did not work]. Write to the hotel and [ask for your money back].', 'Rossz volt, amiért fizettél, és a pénzedet kéred vissza.'],
    ['complaint', 'You ordered a jacket from an online shop, but they sent you [the wrong size]. Write to the shop and [complain].', 'Nem azt kaptad, amit kértél, és a complain ki is mondja: panaszkodj.'],
    ['complaint', 'You bought tickets for a boat trip. The trip was an hour shorter than promised, and you were [not satisfied]. Write to the company and say [what you expect them to do].', 'Kevesebbet kaptál, mint amit ígértek, és elvársz érte valamit.'],
    ['help', 'You have bought an e-book, but you [cannot open] the file. Write to the bookshop and [ask what you should do].', 'Nem a könyv rossz, hanem elakadtál, és azt kérdezed, mit tegyél.'],
    ['help', 'You [left your bag] on a bus yesterday. Write to the bus company, describe the bag and [ask them to help you find it].', 'Te hagytad ott, nem ők rontottak el valamit. Segítséget kérsz.'],
    ['help', 'You have [forgotten your password] and cannot log in to your bank account. Write to the bank and [explain your problem].', 'Elakadtál, és csak ők tudják megoldani.'],
    ['info', 'You are thinking about joining a dance school, but you [do not know the prices]. Write to the school and [ask for information].', 'Még nem döntöttél, előbb meg akarod tudni a részleteket.'],
    ['info', 'You have seen an advertisement for a cooking course. [Find out] when it starts and [what you need to bring].', 'A find out azt jelenti: tudd meg. Csak kérdezel.'],
    ['info', 'Your son would like to learn to swim. Write to the local pool and [enquire about lessons] for beginners.', 'Az enquire hivatalosan annyi: érdeklődni.'],
    ['booking', 'You are travelling to London on 3 May. Write to a hotel and [reserve a double room for two nights].', 'Már tudod, mit kérsz és mikorra. A reserve foglalást jelent.'],
    ['booking', 'It is your grandmother’s birthday next Saturday. Write to a restaurant and [book a table for ten].', 'Van nap, van létszám, és ott a book szó.'],
    ['booking', 'Your football team needs a bus on 12 June. Write to a company and [hire a bus for the day].', 'Adott napra kérsz valamit. A hire azt jelenti: bérelni.'],
    ['apply', 'A summer camp [is looking for] people who can teach sports. Write to the camp and say [why you are the right person].', 'Embert keresnek, és te akarsz lenni az.'],
    ['apply', 'You have seen a [job advertisement] for a shop assistant. Write to the manager and [describe your experience].', 'Állásról van szó, és a tapasztalatodra kíváncsiak.'],
    ['apply', 'A university offers three [scholarships] to foreign students. Write to them and explain [why they should choose you].', 'Nem kérdezel, hanem téged kell kiválasztaniuk.'],
    ['thanks', 'You were ill on a flight, and Ms Brown, a member of the crew, [looked after you]. Write to her and say [how grateful you are].', 'Jót tett veled, és hálás vagy érte.'],
    ['thanks', 'Ms Brown [found your keys] and brought them to your house while you were at work. Write her a letter.', 'Nincs kimondva, mit írj. De valaki jót tett veled, tehát megköszönöd.'],
    ['thanks', 'Ms Brown wrote you a reference, and [you got the job]. Write to her and tell her [what her help meant to you].', 'Segített, és sikerült. Azt írod meg, mit jelentett ez neked.'],
    ['sorry', '[You broke] a glass door at Ms Brown’s office. Write to her and explain [how you will pay for it].', 'Te törted be, és te teszed jóvá.'],
    ['sorry', '[You forgot] to feed Ms Brown’s cat while she was away. Write to her and [apologise].', 'Te felejtetted el, és az apologise azt jelenti: bocsánatot kérni.'],
    ['sorry', 'You had a meeting with Ms Brown this morning, but [you overslept]. Write to her and [suggest another time].', 'Te aludtál el, tehát te hibáztál. Az új időpont már a jóvátétel.'],
    ['invite', 'You have rented a house by a lake for a week. Write to your friend Tom and [ask him to join you].', 'Te hívod őt, hogy tartson veled.'],
    ['invite', 'You are going to be thirty next month. Write to your friend Tom, say [when and where the party is], and ask what he likes to eat.', 'A buli helyét és idejét azért írod meg, hogy eljöjjön.'],
    ['invite', 'Your town has a big food festival in September. Write to your friend Tom and [invite him for the weekend].', 'Az invite ki is mondja: hívd meg.'],
    ['cancel', 'Your friend Tom [has invited you] to go skiing, but [you have no money] for it now. Write to him.', 'Hívott, de nem tudsz menni.'],
    ['cancel', '[You promised] to visit your friend Tom on Friday, but [your car has broken down]. Write to him and suggest another day.', 'Várt rád, de nem tudsz menni, és új napot ajánlasz.'],
    ['cancel', 'Your friend Tom is getting married on the day of [your final exam]. Write to him and explain [why you cannot be there].', 'Az esküvőre hívott, de aznap vizsgázol.'],
    ['advice', 'Your friend Tom has written to you. [He cannot decide] if he should move abroad. Write to him and say [what you would do].', 'Neki van gondja, és te mondod meg, mit tennél a helyében.'],
    ['advice', 'Your friend Tom [wants to stop smoking], but it is very hard for him. Write to him and [give him some advice].', 'Ott van a szövegben: give advice, vagyis adj tanácsot.'],
    ['advice', 'Your friend Tom [has argued with his brother], and they do not speak to each other. He asks you [how he could make it up].', 'Neki van baja, és tőled kérdezi, mit tegyen.'],
    ['news', 'You have just come back from a trip to Scotland. Write to your friend Tom and [tell him about] the best day.', 'Veled történt valami, és elmeséled.'],
    ['news', 'You saw a famous actor in a café yesterday. Write to your friend Tom and [describe what happened].', 'Nem kérsz és nem hívsz, csak mesélsz.'],
    ['news', '[You have started a new job]. Your friend Tom would like to know [what it is like]. Write to him.', 'A te új munkádról van szó, és azt meséled el, milyen.'],
    ['complaint', 'You bought running shoes from a sports shop to get fit. After two weeks they [fell apart]. Write to the shop and [ask for a new pair].', 'Rossz volt, amiért fizettél, és cserét vársz.'],
    ['complaint', 'You pay a company to collect your recycling every Friday, but they [have not come] for a month. Write to the company and [say how you feel about this].', 'Fizetsz érte, és nem kapod meg. A véleményedet kérik, ez panasz.'],
    ['help', 'You have a doctor’s appointment on Monday, but you [cannot find the letter] with the time on it. Write to the clinic and [ask what you should do].', 'Senki sem rontott el semmit, te akadtál el.'],
    ['help', 'You found an injured bird near your house and you [do not know what to do]. Write to an animal centre, explain the situation and [ask for help].', 'Nem tudod, mit tegyél, és segítséget kérsz.'],
    ['info', 'A group in your town cleans the river every spring. You [would like to know more]. Write to them and [ask when they meet and who can join].', 'Még nem jelentkezel, csak kérdezel.'],
    ['info', 'You want to do more exercise and a new gym has opened near you. Write to the gym and [ask about the classes and the prices].', 'Még nem döntöttél, előbb a részletek kellenek.'],
    ['apply', 'A national park is [looking for people] to work with visitors in the summer. You love nature. Write to the park, [describe your experience] and say why you want the job.', 'Embert keresnek, és te magadat ajánlod.'],
    ['thanks', 'You were in hospital for a week, and Ms Clark, a nurse, [was very kind] to you. Write to Ms Clark and [say how much this meant to you].', 'Jót tettek veled, és ezt köszönöd meg.'],
    ['sorry', 'You [did not go] to your appointment with Mr Hill, your dentist, because you had forgotten about it. Write to Mr Hill and [explain what happened].', 'Te hibáztál, ezért bocsánatot kérsz és megmagyarázod.'],
    ['invite', 'Your town is planting trees on Saturday, and you [do not want to go alone]. Write to your friend Tom, tell him about it and [ask him to come with you].', 'Azt szeretnéd, hogy ő is ott legyen.'],
    ['cancel', 'You planned to go cycling with your friend Tom on Sunday, but you [have hurt your knee]. Write to Tom and [suggest another day].', 'Megbeszéltétek, de nem tudsz menni, ezért más napot ajánlasz.'],
    ['advice', 'Your friend Tom [is always tired] and he sleeps only five hours a night. Write to Tom and [tell him what you would do].', 'Neki van gondja, és te mondod meg, mit tennél a helyében.'],
    ['news', 'You spent a week on a farm where everything is recycled. Your friend Tom [wants to hear about it]. Write to Tom and [tell him what you did there].', 'Tom az élményeidre kíváncsi, ezért mesélsz.'],
    ['essay', 'Some people think [children should not use tablets], [others do not agree]. Write for your teacher and [give your opinion].', 'Két vélemény áll szemben, és neked kell döntened.'],
    ['essay', 'Is it better to [travel alone or with friends]? Write about [the advantages and disadvantages].', 'Az előnyök és a hátrányok: ez mindig két oldalt jelent.'],
    ['essay', 'Your class has talked about [living in the country]. Your teacher has asked you to write [arguments for and against].', 'A for and against azt jelenti: mellette és ellene.'],
    ['essay', '[Should museums be free] for everyone? [Give reasons] for your answer.', 'Egy kérdésre kell érvekkel felelned.'],
    ['article', '[A travel magazine] is looking for texts about unusual holidays. Write about yours and [make the readers want to go there].', 'Olvasóknak írsz, és kedvet csinálsz nekik.'],
    ['article', '[A school website] wants texts about healthy food. [Give the readers some advice].', 'Egy honlap olvasóinak írsz, és tanácsot adsz.'],
    ['article', '[A local newspaper] would like to publish something about your favourite sport. Write a text with [a title that people will notice].', 'Újságba kerül, és a címnek fel kell keltenie a figyelmet.'],
    ['article', '[An online magazine] is asking its readers: who has changed your life? The best texts [will be published].', 'A publish azt jelenti: megjelentetni. Tehát sokan olvassák majd.'],
    ['report', 'You tested a new café for your college. Write for the director: say [what you saw] and [what they should change].', 'Leírod, mit láttál, és javasolsz valamit.'],
    ['report', 'Your boss wants to know [if the new computers work well]. Write down [the facts] and [make a suggestion].', 'Tényeket kérnek és javaslatot, mert dönteni akarnak.'],
    ['report', 'The city wants to build a cycle path. You have asked people about it. [Describe the results] and [recommend what to do].', 'Eredmények, majd ajánlás: ebből döntenek.'],
    ['report', 'You visited two sports centres. Your club wants to choose one. [Compare them] and [say which one is better for the club].', 'Mások a te leírásod alapján választanak.'],
    ['story', 'Your teacher has given you [the first sentence]: “The door was open when I got home.” [Continue it].', 'Egy kezdést kaptál, és te meséled tovább.'],
    ['story', 'Write about [a day when everything went wrong]. Your text must [end with these words]: “I laughed all the way home.”', 'Meg kell mesélned egy napot, az elejétől a megadott végéig.'],
    ['story', 'A competition is looking for short texts with the title [“The Lost Ring”]. [Invent the characters and the ending].', 'Szereplőket és befejezést találsz ki, tehát mesélsz.'],
    ['story', '[One night you heard a strange noise] from the garden. Write down [what happened next].', 'Elindul valami, és te mondod el, mi lett belőle.'],
].map(([type, text, why]) => ({ type, text, why }));

// ---------- a tanár négy szövegen mutatja meg mind az öt lépést ----------
// text: a szöveg; facts: az öt lépés eredménye; say: egy bekezdés egy lépés
const mixed = (start) => MIXED.find(m => m.text.startsWith(start));
const SHOW = [
    { h: 'Rossz szoba', text: mixed('You stayed at a hotel'), facts: ['Egy szállodának, név nélkül: Dear Sir or Madam,', 'Koszos volt a szoba, és rossz volt a zuhany.', 'A pénzemet kérem vissza.', 'last weekend, the room, dirty, did not work', 'I am writing to you in connection with [the room] I [booked at your hotel] [last weekend].'],
        say: ['Kinek írok? {To the hotel}: egy szállodának. Idegen, tehát hivatalos leszek.', 'Mi történt? {The shower did not work}. Rossz volt, amiért fizettem.', 'Mit akarok elérni? {Ask for your money back}: a pénzemet kérem vissza. Rossz, amit kaptam, és kérek érte valamit, tehát ez reklamáció.', 'Mik a fontos adatok? {Last weekend}, {the room}, {dirty}. Ezeket nem hagyhatom ki.', 'És csak most jön a levél: {I am writing to you in connection with the room I booked at your hotel last weekend}. A szobát és az időt a feladatból vettük, a mondat többi része mindig ugyanaz.'] },
    { h: 'Hasonló baj, mégis más levél', text: mixed('You [left your bag]'), facts: ['Egy busztársaságnak, név nélkül: Dear Sir or Madam,', 'A buszon hagytam a táskámat.', 'Segítsenek megtalálni.', 'my bag, on a bus, yesterday', 'I am writing to you in connection with [the bag] I [left on a bus] [yesterday].'],
        say: ['Kinek írok? {To the bus company}: megint egy cégnek, tehát hivatalosan.', 'Mi történt? {You left your bag}: te hagytad ott. Ők semmit nem rontottak el, ezért nem reklamálsz.', 'Mit akarok elérni? {Ask them to help you}: segítséget kérek. Elakadtam, és más tud segíteni, tehát ez segítségkérés.', 'Mik a fontos adatok? Mit hagytál el, hol és mikor. Ezen kívül a táskát is le kell írnod, mert a feladat kéri.', 'Jön a levél: {I am writing to you in connection with the bag I left on a bus yesterday}. Ugyanaz a mondat, mint az előbb, csak a szoba helyett táska van benne, és hogy a buszon maradt.'] },
    { h: 'Ki hibázott?', text: mixed('[You broke] a glass door'), facts: ['Ms Brownnak, tudom a nevét: Dear Ms Brown,', 'Betörtem egy üvegajtót.', 'Jóvá akarom tenni, kifizetem.', 'the glass door, at your office', 'I am writing to you in connection with [the glass door] I [broke] [at your office].'],
        say: ['Kinek írok? {Ms Brown}: megvan a neve, tehát használom.', 'Mi történt? {You broke}: te törted be. Mindig nézd meg, ki hibázott, ők vagy én!', 'Mit akarok elérni? Ki akarom fizetni, vagyis jóvá akarom tenni. Én hibáztam, tehát ez bocsánatkérés.', 'Mik a fontos adatok? Mit törtél be, hol, és hogyan fizeted ki.', 'Jön a levél: {I am writing to you in connection with the glass door I broke at your office}. Azt, hogy mikor történt, a feladat nem mondja meg, ezért itt a hely áll a végén.'] },
    { h: 'Ha a szöveg nem mondja ki', text: mixed('Your friend Tom [has invited you] to go skiing'), facts: ['Tomnak, a barátomnak: Hi Tom,', 'Síelni hívott, de nincs rá pénzem.', 'Megmondom, hogy nem megyek.', 'skiing, no money', 'Thanks for [inviting me to go skiing].'],
        say: ['Kinek írok? {Your friend Tom}: egy barátnak, tehát lazán.', 'Mi történt? {Tom has invited you}: hívott. {You have no money}: de most nincs rá pénzed.', 'Mit akarok elérni? A szöveg csak annyit ír: {Write to him}. Neked kell rájönnöd. Hívtak, és nem tudsz menni, tehát ez lemondás.', 'Mik a fontos adatok? Hová hívott, és miért nem mész.', 'Jön a levél: {Thanks for inviting me to go skiing}. Köszi, hogy síelni hívtál. Előbb megköszönöd, és csak utána mondasz nemet, így nem bántod meg.'] },
];
// spine: melyik lépést emeli ki bekezdésenként; facts: az öt lépés eredménye, bekezdésenként eggyel több látszik
export const DECIDE_TALK = [
    { h: 'Így írunk levelet: öt lépés', spine: [null, 0, 1, 2, 3, 4], say: ['A vizsgán kapsz egy szöveget. Azt, hogy milyen levél kell, sokszor nem mondja meg, neked kell kitalálnod.', 'Először azt nézed meg, kinek írsz. Ebből jön a hangnem és a megszólítás.', 'Másodszor: mi történt?', 'Harmadszor: mit akarsz elérni? Ebből a kettőből derül ki, hogy reklamálsz, segítséget kérsz, vagy valami mást írsz.', 'Negyedszer kiszeded a fontos adatokat: mit, mikor, mennyit.', 'És csak ötödszörre írod meg a levelet. A mondatokat hozzá már tudni fogod.'] },
    SHORT_INTRO,
    ...SHOW.map(({ h, text, facts, say }) => ({ h, say, facts, task: [text.text], from: [] })),
    { h: 'Ha nem levelet kérnek', heads: ['A feladat ezt kéri', 'Ezt írod'], at: [null, 0, 1, 2, 3], pairs: [['Give arguments for and against', 'essay (esszé)'], ['A magazine is looking for texts', 'article (cikk)'], ['Say what they should change', 'report (beszámoló)'], ['What happened next?', 'story (történet)']],
        say: ['Nem minden feladat levél. Ha nem egy embernek írsz, akkor nincs megszólítás, hanem cím van.', 'Két oldalt kell megmutatnod, és a végén döntened? Az esszé.', 'Egy újság vagy honlap keres írást az olvasóinak? Az cikk.', 'Le kell írnod, mit láttál, és javasolnod kell valamit? Az beszámoló.', 'Ha pedig mesélned kell, mi történt, az történet.'] },
    { h: 'Szavak, amelyek elárulják', spine: [2, 2], say: ['Sokszor egyetlen szó elárulja a fajtát. A {complain} panaszkodást jelent, az {apologise} bocsánatkérést, az {apply} jelentkezést, az {enquire} érdeklődést.', 'Ha ilyet látsz, húzd alá! Ha nincs ilyen, a második és a harmadik kérdés akkor is megmondja.'] },
    { h: 'Most te jössz', spine: [null, null], say: ['Vegyes szövegeket kapsz, és te fejted meg őket. Levelet még nem kell írnod.', 'Nem sietek, megvárlak. Ha elvéted, megmutatom, mi árulta volna el.'] },
];
export const DECIDE_LINES = talkLines(DECIDE_TALK);
