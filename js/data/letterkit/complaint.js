// A reklamáló levél végigvezetése. Új levélfajtához ugyanilyen fájl kell, és egy sor a walks.js-ben.
//   task: a feladat mondatai; clues: [kérdés, melyik mondat felel rá, címke, amit megtudtam, ha ez, akkor…, miért]
//   optional: elhagyható mondatok; texts: rövid szövegek a kiszedéshez (complaint_texts.js)
//   build: soronként [kérdés, [[rossz válasz, miért nem jó]…]]; cases: ugyanaz a levél más szavakkal, words: segítség a leíráshoz
import { COMPLAINT_TEXTS } from './complaint_texts.js';

const LOOK = ['look', 'I look forward to [hearing from you].', 'Várom válaszukat.'];
const WONDER = ['wonder', 'I was wondering if you could [help me with this problem].', 'Azon gondolkodtam, tudnának-e segíteni ebben a problémában.'];

export const complaint = {
    id: 'complaint',
    exam: 'w-letter-complaint',
    optional: ['checked', 'told', 'comp', 'cond3', 'wonder'],   // elhagyható mondatok: a szószámhoz igazítjuk velük a levelet
    task: ['Last week you bought a laptop from a shop.', 'It was not cheap.', 'Your friend Peter has the same laptop in white.', 'When you opened the box, the screen was damaged.', 'You took it to a repair shop, but they could not repair it.', 'You wrote to the shop twice, but there was no answer.', 'The shop assistant said it was the best model.', 'Write an email to the shop.', 'Ask for a new laptop.'],
    clues: [
        ['Kinek írok?', 7, 'Kinek?', 'egy boltnak, nem tudom a nevet', 'Dear Sir or Madam, … Yours faithfully,', 'Ezzel kezdünk, mert ez dönti el az egész levél hangját. Boltnak írsz, idegennek, tehát hivatalos.'],
        ['Mivel kapcsolatban írok, és mikor vettem?', 0, 'Mivel kapcsolatban?', 'laptop, múlt héten', 'in connection with the laptop I bought … last week', 'Az első mondat mindig ugyanaz, csak ezt a szót cseréled benne. A bolt ebből tudja, melyik vásárlásról van szó.'],
        ['Mi a baj?', 3, 'Mi a baj?', 'sérült a képernyő', 'I noticed that the screen had been damaged', 'Ebből derül ki, milyen levél kell. Valami hibás, tehát ez reklamáció.'],
        ['Kivel nézettem meg?', 4, 'Ki nézte meg?', 'egy szerviz, nem tudták megjavítani', 'I had it checked at a repair shop, but …', 'Mással csináltattad, ide jön a műveltetés. A bolt ebből látja, hogy tényleg rossz.'],
        ['Hogyan próbáltam elérni őket?', 5, 'Mit tettem?', 'kétszer írtam nekik', 'I have written to you twice, but I am still …', 'Ha ezt megírod, látják, hogy régóta vársz, és nem először szólsz.'],
        ['Mit ígértek nekem?', 6, 'Mit ígértek?', 'ez a legjobb modell', 'I was told that it was the best model', 'Nem azt kapod, amit mondtak. Ez a legerősebb érved.'],
        ['Miért vártam volna jobbat?', 1, 'Milyen volt?', 'nem volt olcsó', 'more expensive than the others', 'Nem volt olcsó, vagyis drágább volt, mint a többi. Itt jön a fokozás.'],
        ['Mit kérek tőlük?', 8, 'Mit kérek?', 'egy új laptopot', 'If you sent me a new laptop, I would be …', 'Reklamáció kérés nélkül csak panaszkodás. Itt mondják meg, mit kérj.'],
        ['Melyik mondat nem kell a levélbe?', 2, 'Mi nem kell?', 'Peter fehér laptopja', 'kihagyom', 'A boltnak mindegy, mije van Peternek. Ez egyik kérdésre sem felel, ezért kihagyod.'],
    ],
    build: [
        ['Hogyan szólítom meg?', [['Hi guys,', 'Ez barátoknak szól. Boltnak írsz, ott ez túl laza.'], ['Dear Shop,', 'Ember olvassa, nem a bolt. Nem tudod, férfi vagy nő: Sir or Madam.']]],
        ['Mivel kezdem?', [['I am angry because your laptop is bad.', 'Ezzel rögtön veszekszel. Előbb azt mondd meg, mivel kapcsolatban írsz.'], ['I am writing to you in connection the laptop I bought from your shop last week.', 'Kimaradt a with. Magyarul a -val, -vel ragot is kitesszük: kapcsolatban valamivel.']]],
        ['Mit vettem észre?', [['When I opened the box, I noticed that the screen had damaged.', 'Így a képernyő rongált volna meg valamit. Vele történt, ezért kell a been: had been damaged.'], ['When I opened the box, I noticed that the screen is damaged.', 'Az egész a múltban van. Mire kinyitottad, már sérült volt: had been.']]],
        ['Ki nézte meg a laptopot?', [['I checked it at a repair shop, but they could not repair it.', 'Ez azt jelenti, hogy te magad nézted meg. Mással nézetted meg, ezért had it checked.'], ['I had checked it at a repair shop, but they could not repair it.', 'Itt a sorrend dönt. Ha a checked rögtön a had után áll, te nézted meg. Előbb a dolog: had it checked.']]],
        ['Mit tettem már?', [['I wrote to you twice, but I am still waiting for an answer.', 'Érthető, de itt az eredmény számít, nem az, mikor írtál. Ezért have written.'], ['I have written to you twice, but I still wait for an answer.', 'A várakozás most is tart. Ezért am waiting.']]],
        ['Mit mondtak nekem a boltban?', [['I told that it was the best model.', 'Ez azt jelenti: én mondtam. Neked mondták, ezért kell a was: I was told.'], ['I was said that it was the best model.', 'Ha ott van, kinek mondták, akkor tell kell, nem say. Annak a harmadik alakja told.']]],
        ['Miért vártam jobbat?', [['It was expensiver than the others, so I expected better quality.', 'Az expensive hosszú szó, a végére már nem fér -er. Ezért elé kerül a more.'], ['It was more expensive as the others, so I expected better quality.', 'Ha a kettő különbözik, a mint angolul than. Az as akkor kell, ha egyformák.']]],
        ['Mit tettem volna, ha tudom?', [['If I would have known about this, I would have chosen another shop.', 'Az if mellé nem kerül would. Ott csak hátralépünk: had known.'], ['If I knew about this, I would choose another shop.', 'Ez a mostról szól: ha tudnám, választanám. Te már megvetted, ezért kettőt lépsz hátra.']]],
        ['Hogyan kérek segítséget?', [['I was wondering can you help me with this problem.', 'Nem kérdezel, csak gondolkodsz, ezért nincs fordított szórend. Az -e szócska: if you could.'], ['Help me with this problem!', 'Ez parancs. Az I was wondering if you could ugyanezt kéri, udvariasan.']]],
        ['Pontosan mit kérek?', [['If you would send me a new laptop, I would be very grateful.', 'A would csak a másik felébe kerül. Az if mellett elég egy lépés hátra: sent.'], ['If you sent me a new laptop, I will be very grateful.', 'Ha az if mellett hátraléptél, a másik fele is hátralép: would be.']]],
        ['Mi az utolsó mondat?', [['I look forward to hear from you.', 'A to itt a -ra, -re ragot adja: várok valamire. Utána -ing kell: hearing.'], ['Write back soon!', 'Ezt barátnak írjuk. Boltnak: I look forward to hearing from you.']]],
        ['Hogyan köszönök el?', [['Your faithfully,', 'Kimaradt az s. A yours azt jelenti: az Öné.'], ['Yours sincerely,', 'Ez akkor jó, ha név szerint szólítottad meg. A Sir or Madam párja a faithfully.']]],
    ],
    texts: COMPLAINT_TEXTS,
    cases: [
        { id: 'shoes', name: 'Cipő', words: 'shoes = cipő, sole = talp, a new pair = egy új pár',
            note: 'A cipő angolul többes szám. Ezért it helyett they, was helyett were.', lines: [
                ['conn', 'I am writing to you in connection with [the shoes] I [bought from your shop] [two weeks ago].', 'A két hete vett cipővel kapcsolatban írok Önöknek.'],
                ['notice', 'When I opened [the box], I noticed that [one sole] had been [damaged].', 'Amikor kinyitottam a dobozt, észrevettem, hogy az egyik talp megsérült.'],
                ['checked', 'I had [them] [checked] [at a repair shop], but [they could not repair them].', 'Megnézettem egy szervizben, de nem tudták megjavítani.'],
                ['still', 'I have [written to you twice], but I am still [waiting for an answer].', 'Kétszer írtam Önöknek, de még mindig válaszra várok.'],
                ['told', 'I was told that [they] were [very strong].', 'Azt mondták nekem, hogy nagyon strapabíró.'],
                ['comp', '[They] were [more expensive] than [the others], so I [expected better quality].', 'Drágább volt, mint a többi, ezért jobb minőséget vártam.'],
                ['cond3', 'If I had known about [this], I would have [chosen another shop].', 'Ha tudtam volna erről, másik üzletet választottam volna.'],
                WONDER,
                ['cond2', 'If you [sent me a new pair], I would be very grateful.', 'Nagyon hálás lennék, ha küldenének egy új párat.'],
                LOOK] },
        { id: 'coffee', name: 'Kávéfőző', words: 'coffee machine = kávéfőző, handle = fogantyú, broken = eltört, model = modell',
            note: 'Egy darab, ezért marad az it és a was.', lines: [
                ['conn', 'I am writing to you in connection with [the coffee machine] I [ordered from your website] [last Monday].', 'A múlt hétfőn a honlapjukról rendelt kávéfőzővel kapcsolatban írok Önöknek.'],
                ['notice', 'When I opened [the box], I noticed that [the handle] had been [broken].', 'Amikor kinyitottam a dobozt, észrevettem, hogy a fogantyú eltört.'],
                ['checked', 'I had [it] [checked] [at a repair shop], but [they could not repair it].', 'Megnézettem egy szervizben, de nem tudták megjavítani.'],
                ['still', 'I have [called you three times], but I am still [waiting for an answer].', 'Háromszor hívtam Önöket, de még mindig válaszra várok.'],
                ['told', 'I was told that [it] was [your newest model].', 'Azt mondták nekem, hogy ez a legújabb modelljük.'],
                ['comp', '[It] was [more expensive] than [the others], so I [expected better quality].', 'Drágább volt, mint a többi, ezért jobb minőséget vártam.'],
                ['cond3', 'If I had known about [this], I would have [chosen another website].', 'Ha tudtam volna erről, másik honlapot választottam volna.'],
                WONDER,
                ['cond2', 'If you [gave me my money back], I would be very grateful.', 'Nagyon hálás lennék, ha visszaadnák a pénzemet.'],
                LOOK] },
        { id: 'hotel', name: 'Szállodai szoba', words: 'clean = takarít, cleaned = kitakarítva, service = kiszolgálás',
            note: 'Nem vettem, hanem foglaltam: booked. Nem megsérült, hanem nem takarították ki: had not been cleaned.', lines: [
                ['conn', 'I am writing to you in connection with [the room] I [booked at your hotel] [last weekend].', 'A múlt hétvégén a szállodájukban foglalt szobával kapcsolatban írok Önöknek.'],
                ['notice', 'When I opened [the door], I noticed that [the room] had not been [cleaned].', 'Amikor kinyitottam az ajtót, észrevettem, hogy a szobát nem takarították ki.'],
                ['checked', 'I had [the room] [cleaned] [in the evening], but [it was too late].', 'Este kitakaríttattam a szobát, de már túl késő volt.'],
                ['still', 'I have [written to you twice], but I am still [waiting for an answer].', 'Kétszer írtam Önöknek, de még mindig válaszra várok.'],
                ['told', 'I was told that [it] was [your best room].', 'Azt mondták nekem, hogy ez a legjobb szobájuk.'],
                ['comp', '[It] was [more expensive] than [the others], so I [expected better service].', 'Drágább volt, mint a többi, ezért jobb kiszolgálást vártam.'],
                ['cond3', 'If I had known about [this], I would have [chosen another hotel].', 'Ha tudtam volna erről, másik szállodát választottam volna.'],
                WONDER,
                ['cond2', 'If you [gave me my money back], I would be very grateful.', 'Nagyon hálás lennék, ha visszaadnák a pénzemet.'],
                LOOK] },
    ],
};
