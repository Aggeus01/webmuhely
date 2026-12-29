// A reklamáló levél végigvezetése. Új levélfajtához ugyanilyen fájl kell, és egy sor a walks.js-ben.
//   task: a feladat mondatai; clues: [kérdés, melyik mondat felel rá, címke, amit megtudtam, ha ez, akkor…, miért]
//   a feladat [ ] közti szavai a fontosak; from: melyik levélsor melyik feladatmondatból lett (ami nincs benne, az a mi bővítőnk)
//   optional: elhagyható mondatok
//   gaps, texts: a rövid szövegek helyei a vázban (gaps.js) és maguk a szövegek; base: az alaphelyzet neve; cases: ugyanaz a levél más szavakkal, words: segítség a leíráshoz, task: a hozzá tartozó feladat, ugyanabban a sorrendben
import { COMPLAINT_GAPS, COMPLAINT_TEXTS } from './complaint_texts.js';

const LOOK = ['look', 'I look forward to [hearing from you].', 'Várom válaszukat.'];
const WONDER = ['wonder', 'I was wondering if you could [help me with this problem].', 'Azon gondolkodtam, tudnának-e segíteni ebben a problémában.'];

export const complaint = {
    id: 'complaint',
    exam: 'w-letter-complaint',
    base: 'Laptop',
    optional: ['checked', 'told', 'comp', 'cond3', 'wonder'],   // elhagyható mondatok: a szószámhoz igazítjuk velük a levelet
    task: ['[Last week] you [bought a laptop] from a shop.', 'It was [not cheap].', 'Your friend Peter has the same laptop in white.', 'When you opened the box, [the screen was damaged].', 'You took it to a [repair shop], but they [could not repair it].', 'You wrote to the shop [twice], but there was [no answer].', 'The shop assistant said it was [the best model].', 'Write an email [to the shop].', 'Ask for [a new laptop].'],
    from: { hello: 7, conn: 0, notice: 3, checked: 4, still: 5, told: 6, comp: 1, cond2: 8 },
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
    gaps: COMPLAINT_GAPS,
    texts: COMPLAINT_TEXTS,
    cases: [
        { id: 'shoes', task: ['[Two weeks ago] you [bought a pair of shoes] from a shop.', 'They were [not cheap].', 'Your sister likes brown shoes.', 'When you opened the box, [one sole was damaged].', 'You took them to a [repair shop], but they [could not repair them].', 'You wrote to the shop [twice], but there was [no answer].', 'The shop assistant said they were [very strong].', 'Write an email [to the shop].', 'Ask for [a new pair].'],
            name: 'Cipő', words: 'shoes = cipő, sole = talp, a new pair = egy új pár',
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
        { id: 'seller', task: ['[Last Sunday] you [bought a bike from Mr Smith].', 'It was [not cheap].', 'Mr Smith has a big garden.', 'When you opened the box, [the brakes were damaged].', 'You took it to [a bike shop], but they [could not repair it].', 'You called Mr Smith [twice], but there was [no answer].', 'He said the bike was [in perfect condition].', 'Write an email to [Mr Smith].', 'Ask for [your money back].'],
            name: 'Bicikli Mr Smithtől', who: 'mr', words: 'bike = bicikli, brakes = fék, seller = eladó, bike shop = bicikliszerviz',
            note: 'Magánszemélytől vetted, és tudod a nevét: Dear Mr Smith, … Yours sincerely. A from your shop helyett from you, a másik bolt helyett másik eladó.', lines: [
                ['conn', 'I am writing to you in connection with [the bike] I [bought from you] [last Sunday].', 'A múlt vasárnap Öntől vett biciklivel kapcsolatban írok Önnek.'],
                ['notice', 'When I opened [the box], I noticed that [the brakes] had been [damaged].', 'Amikor kinyitottam a dobozt, észrevettem, hogy a fék megsérült.'],
                ['checked', 'I had [it] [checked] [at a bike shop], but [they could not repair it].', 'Megnézettem egy bicikliszervizben, de nem tudták megjavítani.'],
                ['still', 'I have [called you twice], but I am still [waiting for an answer].', 'Kétszer hívtam Önt, de még mindig válaszra várok.'],
                ['told', 'I was told that [it] was [in perfect condition].', 'Azt mondták nekem, hogy tökéletes állapotban van.'],
                ['comp', '[It] was [more expensive] than [other used bikes], so I [expected better quality].', 'Drágább volt, mint más használt biciklik, ezért jobb minőséget vártam.'],
                ['cond3', 'If I had known about [this], I would have [chosen another seller].', 'Ha tudtam volna erről, másik eladót választottam volna.'],
                ['wonder', 'I was wondering if you could [help me with this problem].', 'Azon gondolkodtam, tudna-e segíteni ebben a problémában.'],
                ['cond2', 'If you [gave me my money back], I would be very grateful.', 'Nagyon hálás lennék, ha visszaadná a pénzemet.'],
                ['look', 'I look forward to [hearing from you].', 'Várom válaszát.']] },
        { id: 'coffee', task: ['[Last Monday] you [ordered a coffee machine from a website].', 'It was [not cheap].', 'You drink your coffee with milk.', 'When you opened the box, [the handle was broken].', 'You took it to a [repair shop], but they [could not repair it].', 'You called the company [three times], but there was [no answer].', 'The website said it was their [newest model].', 'Write an email [to the company].', 'Ask for [your money back].'],
            name: 'Kávéfőző', words: 'coffee machine = kávéfőző, handle = fogantyú, broken = eltört, model = modell',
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
        { id: 'hotel', task: ['[Last weekend] you [booked a room at a hotel].', 'It was [not cheap].', 'There was a park opposite the hotel.', 'When you opened the door, [the room was not clean].', 'You asked for a cleaner [in the evening], but it was [too late].', 'You wrote to the hotel [twice], but there was [no answer].', 'The receptionist said it was their [best room].', 'Write an email [to the hotel].', 'Ask for [your money back].'],
            name: 'Szállodai szoba', words: 'clean = takarít, cleaned = kitakarítva, service = kiszolgálás',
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
