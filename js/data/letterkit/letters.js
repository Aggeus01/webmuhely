// Levélfajták: ugyanaz a váz, más szavakkal. Minden sor egy alapmondat (sentences.js) a helyzethez igazítva, […] a kicserélt szavak.
// who: kinek írok (WHO kulcsa); lines: [alapmondat, angolul, magyarul].
import { GENRE_TYPES } from './genres/types.js';

const LOOK = ['look', 'I look forward to [hearing from you].', 'Várom válaszukat.'];
const SOON = ['look', 'I look forward to [hearing from you]!', 'Várom, hogy írj!'];

export const WHO = {
    unknown: { hello: 'Dear Sir or Madam,', bye: 'Yours faithfully,', sign: 'Anna Kovács', label: 'hivatalos, nem tudom a nevét',
        why: 'Nem tudod, férfi vagy nő olvassa, ezért mindkettőt megszólítod. A faithfully ennek a párja.' },
    mr: { hello: 'Dear Mr Smith,', bye: 'Yours sincerely,', sign: 'Anna Kovács', label: 'hivatalos, tudom a nevét, férfi',
        why: 'Tudod a nevét, ezért vezetéknévvel szólítod meg. Férfinál Mr. Ilyenkor a zárás: sincerely.' },
    named: { hello: 'Dear Ms Brown,', bye: 'Yours sincerely,', sign: 'Anna Kovács', label: 'hivatalos, tudom a nevét, nő',
        why: 'Tudod a nevét, ezért vezetéknévvel szólítod meg. Nőnél a Ms mindig jó. Ilyenkor a zárás: sincerely.' },
    friend: { hello: 'Hi Tom,', bye: 'Best wishes,', sign: 'Anna', label: 'baráti',
        why: 'Barátnak úgy írsz, ahogy beszélsz: keresztnév, és lehet rövidíteni: I’m, can’t.' },
    // nem levél: nincs megszólítás és elköszönés, helyette cím áll (a típus title mezője)
    essay: { label: 'semleges, érvelő', why: 'Nem egy embernek írsz, ezért nincs megszólítás. Két oldalt mutatsz meg, és a végén döntesz.' },
    article: { label: 'élénk, az olvasónak szól', why: 'Az olvasó bárki lehet, ezért nincs megszólítás. A cím dolga, hogy elkezdje olvasni.' },
    report: { label: 'tárgyszerű', why: 'Döntéshez kell, ezért alcímekkel tagolod, hogy egy pillantással átlássák.' },
    story: { label: 'mesélő', why: 'Mesélsz, ezért szinte végig múlt idő kell, és a végén kiderül, mi lett belőle.' },
};

export const LETTER_TYPES = [
    { id: 'complaint', who: 'unknown', name: 'Reklamáció', sub: 'rossz, amit vettem', lines: [
        ['conn', 'I am writing to you in connection with [the laptop] I [bought from your shop] [last week].', 'A múlt héten vett laptoppal kapcsolatban írok Önöknek.'],
        ['notice', 'When I opened [the box], I noticed that [the screen] had been [damaged].', 'Amikor kinyitottam a dobozt, észrevettem, hogy a képernyő megsérült.'],
        ['checked', 'I had [it] [checked] [at a repair shop], but [they could not repair it].', 'Megnézettem egy szervizben, de nem tudták megjavítani.'],
        ['still', 'I have [written to you twice], but I am still [waiting for an answer].', 'Kétszer írtam Önöknek, de még mindig válaszra várok.'],
        ['told', 'I was told that [it] was [the best model].', 'Azt mondták nekem, hogy ez a legjobb modell.'],
        ['comp', '[It] was [more expensive] than [the others], so I [expected better quality].', 'Drágább volt, mint a többi, ezért jobb minőséget vártam.'],
        ['cond3', 'If I had known about [this], I would have [chosen another shop].', 'Ha tudtam volna erről, másik üzletet választottam volna.'],
        ['wonder', 'I was wondering if you could [help me with this problem].', 'Azon gondolkodtam, tudnának-e segíteni ebben a problémában.'],
        ['cond2', 'If you [sent me a new laptop], I would be very grateful.', 'Nagyon hálás lennék, ha küldenének egy új laptopot.'],
        LOOK] },
    { id: 'help', who: 'unknown', name: 'Segítségkérés', sub: 'elakadtam valamiben', lines: [
        ['conn', 'I am writing to you in connection with [the exam] I [booked on your website] [last week].', 'A múlt héten a honlapjukon foglalt vizsgával kapcsolatban írok Önöknek.'],
        ['notice', 'When I opened [your email], I noticed that [the date] had been [changed].', 'Amikor megnyitottam az e-mailjüket, észrevettem, hogy a dátumot megváltoztatták.'],
        ['still', 'I have [called you twice], but I am still [waiting for an answer].', 'Kétszer hívtam Önöket, de még mindig válaszra várok.'],
        ['told', 'I was told that [the exam] was [on Monday].', 'Azt mondták nekem, hogy a vizsga hétfőn van.'],
        ['cond3', 'If I had known about [this], I would have [chosen another date].', 'Ha tudtam volna erről, másik időpontot választottam volna.'],
        ['wonder', 'I was wondering if you could [help me with this problem].', 'Azon gondolkodtam, tudnának-e segíteni ebben a problémában.'],
        ['solved', 'I would be grateful if [a new date] could be [found as soon as possible].', 'Hálás lennék, ha minél előbb találnának egy új időpontot.'],
        LOOK] },
    { id: 'info', who: 'unknown', name: 'Érdeklődés', sub: 'tanfolyam, program', lines: [
        ['conn', 'I am writing to you in connection with [the English course] I [saw on your website] [last week].', 'A múlt héten a honlapjukon látott angoltanfolyammal kapcsolatban írok Önöknek.'],
        ['interest', 'I am interested in [this course] because [I need English for my job].', 'Érdekel ez a tanfolyam, mert a munkámhoz kell az angol.'],
        ['notice', 'When I opened [the page], I noticed that [the price] had not been [mentioned].', 'Amikor megnyitottam az oldalt, észrevettem, hogy az árat nem említették.'],
        ['told', 'I was told that [your teachers] were [excellent].', 'Azt mondták nekem, hogy kiválóak a tanáraik.'],
        ['still', 'I have [tried two courses], but I am still [looking for the right one].', 'Két tanfolyamot próbáltam, de még mindig keresem az igazit.'],
        ['wonder', 'I was wondering if you could [tell me when the course starts].', 'Azon gondolkodtam, meg tudnák-e mondani, mikor kezdődik a tanfolyam.'],
        ['tell', 'Could you please tell me [how long a lesson is]?', 'Meg tudnák mondani, milyen hosszú egy óra?'],
        ['cond2', 'If you [sent me a price list], I would be very grateful.', 'Nagyon hálás lennék, ha küldenének egy árlistát.'],
        LOOK] },
    { id: 'booking', who: 'unknown', name: 'Foglalás', sub: 'szoba, asztal', lines: [
        ['conn', 'I am writing to you in connection with [the rooms] I [saw on your website] [last week].', 'A múlt héten a honlapjukon látott szobákkal kapcsolatban írok Önöknek.'],
        ['like', 'I would like to [book two rooms from 10 to 17 July].', 'Két szobát szeretnék foglalni július 10. és 17. között.'],
        ['group', 'There will be [four] of us.', 'Négyen leszünk.'],
        ['told', 'I was told that [your hotel] was [very quiet].', 'Azt mondták nekem, hogy nagyon csendes a szállodájuk.'],
        ['cond3', 'If I had known about [your hotel earlier], I would have [chosen it last year].', 'Ha korábban tudtam volna a szállodájukról, már tavaly is ezt választottam volna.'],
        ['tell', 'Could you please tell me [how much the rooms cost]?', 'Meg tudnák mondani, mennyibe kerülnek a szobák?'],
        ['possible', 'Is it possible to [bring a dog]?', 'Lehet kutyát vinni?'],
        ['solved', 'I would be grateful if [a price list] could be [sent to me].', 'Hálás lennék, ha küldenének nekem egy árlistát.'],
        LOOK] },
    { id: 'apply', who: 'named', name: 'Jelentkezés', sub: 'állás, ösztöndíj', lines: [
        ['conn', 'I am writing to you in connection with [the job] I [saw in the newspaper] [last week].', 'A múlt héten az újságban látott állással kapcsolatban írok Önnek.'],
        ['interest', 'I am interested in [this job] because [I like working with people].', 'Érdekel ez az állás, mert szeretek emberekkel dolgozni.'],
        ['still', 'I have [worked as a receptionist for three years], but I am still [learning new things].', 'Három éve dolgozom recepciósként, de még mindig tanulok új dolgokat.'],
        ['told', 'I was told that [your team] was [very friendly].', 'Azt mondták nekem, hogy nagyon barátságos a csapatuk.'],
        ['cond3', 'If I had known about [this job earlier], I would have [written to you last month].', 'Ha korábban tudtam volna erről az állásról, már múlt hónapban írtam volna Önnek.'],
        ['tell', 'Could you please tell me [what the working hours are]?', 'Meg tudná mondani, mi a munkaidő?'],
        ['cond2', 'If you [invited me to an interview], I would be very grateful.', 'Nagyon hálás lennék, ha behívna egy interjúra.'],
        LOOK] },
    { id: 'thanks', who: 'named', name: 'Köszönet', sub: 'segítettek nekem', lines: [
        ['grat', 'I would like to express my sincere gratitude for [the week I spent at your hotel].', 'Szeretném kifejezni őszinte hálámat a szállodájukban töltött hétért.'],
        ['notice', 'When I opened [the door], I noticed that [flowers] had been [put on the table].', 'Amikor kinyitottam az ajtót, észrevettem, hogy virágot tettek az asztalra.'],
        ['comp', '[It] was [quieter] than [the other hotels], so I [slept very well].', 'Csendesebb volt, mint a többi szálloda, ezért nagyon jól aludtam.'],
        ['sup', 'It was [the best holiday] of my life.', 'Ez volt életem legjobb nyaralása.'],
        ['still', 'I have [been home for a week], but I am still [talking about it].', 'Egy hete itthon vagyok, de még mindig erről beszélek.'],
        ['cond3', 'If I had known about [your hotel earlier], I would have [chosen it last year].', 'Ha korábban tudtam volna a szállodájukról, már tavaly is ezt választottam volna.'],
        ['look', 'I look forward to [seeing you again].', 'Várom, hogy újra találkozzunk.']] },
    { id: 'sorry', who: 'named', name: 'Bocsánatkérés', sub: 'hibáztam, elkéstem', lines: [
        ['conn', 'I am writing to you in connection with [the exam] I [missed] [last week].', 'A múlt heti vizsgával kapcsolatban írok Önnek, amelyen nem voltam ott.'],
        ['notice', 'When I arrived at [the station], I noticed that [my train] had been [cancelled].', 'Amikor az állomásra értem, észrevettem, hogy a vonatomat törölték.'],
        ['tried', 'I tried to [call you], but [nobody answered].', 'Próbáltam felhívni Önöket, de senki nem vette fel.'],
        ['cond3', 'If I had known about [this], I would have [taken a bus].', 'Ha tudtam volna erről, busszal mentem volna.'],
        ['feel', 'I am very [sorry] because [the exam is important to me].', 'Nagyon sajnálom, mert fontos nekem a vizsga.'],
        ['cond2', 'If you [gave me a new date], I would be very grateful.', 'Nagyon hálás lennék, ha adna egy új időpontot.'],
        LOOK] },
    { id: 'invite', who: 'friend', name: 'Meghívás', sub: 'buli, hétvége', lines: [
        ['conn', 'I’m writing about [the party] I [mentioned] [last week].', 'A buli miatt írok, amelyről múlt héten meséltem.'],
        ['group', 'There will be [ten] of us.', 'Tízen leszünk.'],
        ['way', '[A good party] is the best way to [get away from the rat race and everyday life].', 'Egy jó buli a legjobb módja annak, hogy kiszakadj a mókuskerékből és a hétköznapokból.'],
        ['told', 'I was told that [you] were [free on Saturday].', 'Azt mondták, hogy szombaton ráérsz.'],
        ['whydont', 'Why don’t you [stay with us for the weekend]?', 'Mi lenne, ha nálunk maradnál a hétvégére?'],
        ['still', 'I’ve [already bought the food], but I’m still [waiting for your answer].', 'Az ételt már megvettem, de a válaszodra még várok.'],
        ['tell', 'Can you tell me [when your train arrives]?', 'Meg tudod mondani, mikor érkezik a vonatod?'],
        ['cond2', 'If you [came], I’d be very happy.', 'Nagyon örülnék, ha eljönnél.'],
        ['look', 'I look forward to [seeing you]!', 'Alig várom, hogy lássalak!']] },
    { id: 'cancel', who: 'friend', name: 'Lemondás', sub: 'nem tudok menni', lines: [
        ['thanks', 'Thanks for [your invitation].', 'Köszi a meghívást.'],
        ['told', 'I was told that [your parties] were [always great].', 'Azt mondták, hogy mindig nagyon jók a bulijaid.'],
        ['cant', 'I’m sorry, but I can’t come because [I have to work].', 'Sajnálom, de nem tudok menni, mert dolgoznom kell.'],
        ['cond3', 'If I had known about [the party earlier], I would have [asked for a day off].', 'Ha korábban tudtam volna a buliról, szabadnapot kértem volna.'],
        ['feel', 'I’m very [sad] because [I love your parties].', 'Nagyon szomorú vagyok, mert imádom a bulijaidat.'],
        ['whydont', 'Why don’t we [meet on Sunday]?', 'Mi lenne, ha vasárnap találkoznánk?'],
        SOON] },
    { id: 'advice', who: 'friend', name: 'Tanács', sub: 'bajban van a barátom', lines: [
        ['thanks', 'Thanks for [your email].', 'Köszi a leveledet.'],
        ['cond3', 'If I had known about [this], I would have [called you].', 'Ha tudtam volna erről, felhívtalak volna.'],
        ['told', 'I was told that [your boss] was [very strict].', 'Azt mondták, hogy nagyon szigorú a főnököd.'],
        ['still', 'I’ve [had the same problem], but I’m still [working there].', 'Nekem is volt ilyen bajom, de még mindig ott dolgozom.'],
        ['ifwere', 'If I were you, I’d [talk to him].', 'A helyedben én beszélnék vele.'],
        ['whydont', 'Why don’t you [call him tonight]?', 'Mi lenne, ha ma este felhívnád?'],
        SOON] },
    { id: 'news', who: 'friend', name: 'Élménybeszámoló', sub: 'nyaralás, hírek', lines: [
        ['thanks', 'Thanks for [your email].', 'Köszi a leveledet.'],
        ['conn', 'I’m writing about [the holiday] I [mentioned] [last week].', 'A nyaralás miatt írok, amelyről múlt héten meséltem.'],
        ['notice', 'When I opened [the window], I noticed that [the hotel] had been [built on the beach].', 'Amikor kinyitottam az ablakot, észrevettem, hogy a szálloda a tengerparton épült.'],
        ['comp', '[It] was [more beautiful] than [the photos], so I [stayed for two weeks].', 'Szebb volt, mint a képeken, ezért két hétig maradtam.'],
        ['sup', 'It was [the best holiday] of my life.', 'Ez volt életem legjobb nyaralása.'],
        ['used', 'I used to be crazy about [big cities], but nowadays I prefer [quiet beaches].', 'Régen odavoltam a nagyvárosokért, de mostanában jobban szeretem a csendes strandokat.'],
        ['way', '[Travelling] is the best way to [get away from the rat race and everyday life].', 'Az utazás a legjobb módja annak, hogy kiszakadj a mókuskerékből és a hétköznapokból.'],
        ['still', 'I’ve [been home for a week], but I’m still [thinking about the sea].', 'Egy hete itthon vagyok, de még mindig a tengerre gondolok.'],
        ['whydont', 'Why don’t we [go together next summer]?', 'Mi lenne, ha jövő nyáron együtt mennénk?'],
        SOON] },
    ...GENRE_TYPES,
];
// hivatalos levélnél a megszólítás választható, és az elköszönés vele vált
export const FORMAL_WHO = ['unknown', 'mr', 'named'];
export const typeAs = (type, who, title) => ({ ...type, who: who || type.who, title: title || type.title });
export const isLetter = (type) => !!WHO[type.who].hello;
export const essayType = (type) => (type.who === 'friend' ? 'letter_informal' : isLetter(type) ? 'letter_formal' : type.id);     // a pontozó szövegtípusa (data/rubrics.js)
export const isLoose = (type) => ['friend', 'story'].includes(type.who);     // a vizsgán ezek a hosszabb, kötetlen szövegek
// a szöveg sorai a megszólítással és az elköszönéssel, vagy a címmel együtt: [alapmondat vagy null, angolul, magyarul, új bekezdés]
export const rowsOf = (type, lines = type.lines) => (isLetter(type) ? [[null, WHO[type.who].hello], ...lines, [null, WHO[type.who].bye]] : [[null, type.title], ...lines]);
export const letterType = (id) => LETTER_TYPES.find(t => t.id === id);

// ugyanaz az alapmondat más szavakkal: hiba után ezekből jön a következő mondat
export function otherExamples(id, skip, more, friend) {
    const seen = new Set(skip), out = [];
    for (const line of [...more, ...LETTER_TYPES.filter(t => (t.who === 'friend') === friend)].flatMap(t => t.lines)) if (line[0] === id && !seen.has(line[1])) { seen.add(line[1]); out.push(line); }
    return out;
}
