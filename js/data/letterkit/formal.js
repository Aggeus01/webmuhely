// Hivatalos levelek végigvezetése. A mezők leírása: complaint.js.
import { thing, ASK, BAD, DONE, FOR, REASON, WANT } from './gaps.js';

const LOOK = ['look', 'I look forward to [hearing from you].', 'Várom válaszukat.'];
const LOOK_ONE = ['look', 'I look forward to [hearing from you].', 'Várom válaszát.'];
const SEE = ['look', 'I look forward to [seeing you again].', 'Várom, hogy újra találkozzunk.'];
const WONDER = ['wonder', 'I was wondering if you could [help me with this problem].', 'Azon gondolkodtam, tudnának-e segíteni ebben a problémában.'];
const OUT = 'Ez egyik kérdésre sem felel, ezért kihagyod.';
const STRANGER = ['Kinek írok?', 'Kinek?', 'idegennek, nem tudom a nevét', 'Dear Sir or Madam, … Yours faithfully,', 'Ezzel kezdünk, mert ez dönti el a levél hangját. Nem ismered, aki olvassa, tehát hivatalos.'];
const BROWN = ['Kinek írok?', 'Kinek?', 'Ms Brownnak, tudom a nevét', 'Dear Ms Brown, … Yours sincerely,', 'Megadták a nevet, tehát név szerint szólítod meg. Ennek a párja a sincerely.'];
const who = ([question, ...rest], at) => [question, at, ...rest];
const skip = (at, what) => ['Melyik mondat nem kell a levélbe?', at, 'Mi nem kell?', what, 'kihagyom', OUT];

export const help = {
    id: 'help', exam: 'wl-b1-cancel-booking', base: 'Vizsga', optional: ['told', 'cond3', 'wonder'],
    task: ['[Last week] you [booked an exam on a website].', 'You were told [the exam was on Monday].', 'When you opened the email, [the date was different].', 'You like your new teacher.', 'You [called the office twice], but there was [no answer].', 'Write an email [to the office].', 'Ask for [a new date].'],
    from: { hello: 5, conn: 0, notice: 2, still: 4, told: 1, solved: 6 },
    clues: [
        who(STRANGER, 5),
        ['Mivel kapcsolatban írok?', 0, 'Mivel kapcsolatban?', 'vizsga, múlt héten foglaltam', 'in connection with the exam I booked … last week', 'Az első mondat mindig ugyanaz, csak ezt a szót cseréled benne.'],
        ['Mi a baj?', 2, 'Mi a baj?', 'más a dátum', 'I noticed that the date had been changed', 'Ebben kérsz segítséget. Mire megnyitottad a levelet, a dátum már más volt.'],
        ['Mit mondtak nekem előtte?', 1, 'Mit mondtak?', 'hétfőn lesz a vizsga', 'I was told that the exam was on Monday', 'Ebből látják, hogy nem te tévedtél.'],
        ['Mit tettem már az ügyben?', 4, 'Mit tettem?', 'kétszer hívtam őket', 'I have called you twice, but I am still …', 'Ha ezt megírod, látják, hogy régóta vársz.'],
        ['Mit kérek?', 6, 'Mit kérek?', 'új időpontot', 'I would be grateful if a new date could be found …', 'Segítséget csak akkor kapsz, ha megmondod, pontosan mit kérsz.'],
        skip(3, 'az új tanár'),
    ],
    cases: [
        { id: 'ticket', task: ['[Last Friday] you [ordered a ticket on a website].', 'You were told [the ticket was ready].', 'When you opened the email, [your name was wrong].', 'You like the band.', 'You [called the office three times], but there was [no answer].', 'Write an email [to the office].', 'Ask for [a new ticket].'],
            name: 'Jegy', words: 'ticket = jegy, incorrectly = hibásan', note: 'Itt a nevedet írták el: had been written incorrectly.', lines: [
            ['conn', 'I am writing to you in connection with [the ticket] I [ordered on your website] [last Friday].', 'A múlt pénteken a honlapjukon rendelt jeggyel kapcsolatban írok Önöknek.'],
            ['notice', 'When I opened [your email], I noticed that [my name] had been [written incorrectly].', 'Amikor megnyitottam az e-mailjüket, észrevettem, hogy a nevemet hibásan írták.'],
            ['still', 'I have [called you three times], but I am still [waiting for an answer].', 'Háromszor hívtam Önöket, de még mindig válaszra várok.'],
            ['told', 'I was told that [the ticket] was [ready].', 'Azt mondták nekem, hogy kész a jegy.'],
            ['cond3', 'If I had known about [this], I would have [gone to your office].', 'Ha tudtam volna erről, bementem volna az irodájukba.'],
            WONDER, ['solved', 'I would be grateful if [a new ticket] could be [sent to me].', 'Hálás lennék, ha küldenének nekem egy új jegyet.'], LOOK] },
        { id: 'course', task: ['[Last month] you [started a course at a language school].', 'You were told [the course was twelve weeks long].', 'When you opened the website, [your group was closed].', 'Your classroom had big windows.', 'You [wrote to the school twice], but there was [no answer].', 'Write an email [to the school].', 'Ask for [a new group].'],
            name: 'Tanfolyam', words: 'group = csoport, close = megszüntet', note: 'A csoportot megszüntették: had been closed. Új csoportot kérsz tőlük.', lines: [
            ['conn', 'I am writing to you in connection with [the course] I [started at your school] [last month].', 'A múlt hónapban az iskolájukban elkezdett tanfolyammal kapcsolatban írok Önöknek.'],
            ['notice', 'When I opened [your website], I noticed that [my group] had been [closed].', 'Amikor megnyitottam a honlapjukat, észrevettem, hogy a csoportomat megszüntették.'],
            ['still', 'I have [written to you twice], but I am still [waiting for an answer].', 'Kétszer írtam Önöknek, de még mindig válaszra várok.'],
            ['told', 'I was told that [the course] was [twelve weeks long].', 'Azt mondták nekem, hogy a tanfolyam tizenkét hetes.'],
            ['cond3', 'If I had known about [this], I would have [chosen another school].', 'Ha tudtam volna erről, másik iskolát választottam volna.'],
            WONDER, ['solved', 'I would be grateful if [a new group] could be [found for me].', 'Hálás lennék, ha találnának nekem egy új csoportot.'], LOOK] },
    ],
    gaps: [thing('.'), BAD, DONE, WANT],
    texts: [
        { id: 'flight', text: [['You booked a flight.', 'thing'], ['Your suitcase is red.', 'extra'], ['Your name was written incorrectly.', 'bad'], ['You called the office twice.', 'done'], ['You want a new ticket.', 'want']],
            answers: { thing: ['the flight', 'my flight'], bad: ['my name had been written incorrectly'], done: ['called you twice'], want: ['sent me a new ticket', 'gave me a new ticket'] } },
        { id: 'exam', text: [['It was raining on Tuesday.', 'extra'], ['You booked an exam.', 'thing'], ['The date was changed.', 'bad'], ['You wrote to the office three times.', 'done'], ['You want a new date.', 'want']],
            answers: { thing: ['the exam', 'my exam'], bad: ['the date had been changed'], done: ['written to you three times'], want: ['gave me a new date', 'sent me a new date'] } },
        { id: 'concert', text: [['You called the office three times.', 'done'], ['You bought a concert ticket.', 'thing'], ['The concert was cancelled.', 'bad'], ['You love rock music.', 'extra'], ['You want your money back.', 'want']],
            answers: { thing: ['the concert ticket', 'my concert ticket'], bad: ['the concert had been cancelled'], done: ['called you three times'], want: ['gave me my money back', 'sent me my money back', 'gave my money back', 'sent my money back'] } },
        { id: 'gym', text: [['You have a gym card.', 'thing'], ['Your card was blocked.', 'bad'], ['The gym has a café.', 'extra'], ['You wrote to the gym twice.', 'done'], ['You want a new card.', 'want']],
            answers: { thing: ['the gym card', 'my gym card'], bad: ['my card had been blocked', 'the card had been blocked'], done: ['written to you twice'], want: ['sent me a new card', 'gave me a new card'] } },
    ],
};

export const info = {
    id: 'info', exam: 'w-letter-info', base: 'Angoltanfolyam', optional: ['notice', 'told', 'still', 'tell'],
    task: ['[Last week] you saw [an English course on a website].', 'You [need English for your job].', 'There was [no price] on the page.', 'Someone told you [the teachers were excellent].', 'You [tried two other courses], but they were not right for you.', 'The school has a blue door.', 'Write an email [to the school].', 'Ask [when the course starts] and [how long a lesson is].', 'Ask for [a price list].'],
    from: { hello: 6, conn: 0, interest: 1, notice: 2, told: 3, still: 4, wonder: 7, tell: 7, cond2: 8 },
    clues: [
        who(STRANGER, 6),
        ['Mi érdekel, és hol láttam?', 0, 'Mi érdekel?', 'angoltanfolyam, a honlapon', 'in connection with the English course I saw …', 'Az első mondat mindig ugyanaz, csak ezt a szót cseréled benne.'],
        ['Miért érdekel?', 1, 'Miért?', 'a munkámhoz kell', 'I am interested in this course because …', 'Az ok teszi hihetővé az érdeklődésed.'],
        ['Mi hiányzott az oldalról?', 2, 'Mi hiányzott?', 'az ár', 'I noticed that the price had not been mentioned', 'Ezért kell írnod nekik.'],
        ['Mit hallottam róluk?', 3, 'Mit mondtak?', 'kiválóak a tanárok', 'I was told that your teachers were excellent', 'Kedves nyitás, és rögtön van benne egy szenvedő.'],
        ['Mit próbáltam eddig?', 4, 'Mit próbáltam?', 'két másik tanfolyamot', 'I have tried two courses, but I am still …', 'A keresés most is tart. Ide jön a befejezett és a folyamatos jelen.'],
        ['Mit kérdezek meg?', 7, 'Mit kérdezek?', 'mikor kezdődik, milyen hosszú egy óra', 'I was wondering if you could tell me … Could you please tell me …', 'Két kérdés, tehát két mondat. Ha az egyik kimarad, pontot veszítesz.'],
        ['Mit küldjenek?', 8, 'Mit kérek?', 'árlistát', 'If you sent me a price list, I would be …', 'A végén megmondod, mit vársz tőlük.'],
        skip(5, 'a kék ajtó'),
    ],
    cases: [
        { id: 'gym', task: ['[Yesterday] you saw [a gym on a website].', 'You [sit at a desk all day], so you want to try [a yoga class].', 'There were [no opening hours] on the page.', 'Someone told you [the trainers were very helpful].', 'You [tried two other gyms], but they were not right for you.', 'Your trainers are red.', 'Write an email [to the gym].', 'Ask [when the gym opens] and [how long a class is].', 'Ask for [a price list].'],
            name: 'Edzőterem', words: 'gym = edzőterem, trainer = edző, class = óra, opening hours = nyitvatartás', note: 'A nyitvatartás angolul többes szám: the opening hours. A had been nem változik.', lines: [
            ['conn', 'I am writing to you in connection with [the gym] I [saw on your website] [yesterday].', 'A tegnap a honlapjukon látott edzőteremmel kapcsolatban írok Önöknek.'],
            ['interest', 'I am interested in [your yoga class] because [I sit at a desk all day].', 'Érdekel a jógaórájuk, mert egész nap íróasztalnál ülök.'],
            ['notice', 'When I opened [the page], I noticed that [the opening hours] had not been [mentioned].', 'Amikor megnyitottam az oldalt, észrevettem, hogy a nyitvatartást nem említették.'],
            ['told', 'I was told that [your trainers] were [very helpful].', 'Azt mondták nekem, hogy nagyon segítőkészek az edzőik.'],
            ['still', 'I have [tried two gyms], but I am still [looking for the right one].', 'Két edzőtermet próbáltam, de még mindig keresem az igazit.'],
            ['wonder', 'I was wondering if you could [tell me when the gym opens].', 'Azon gondolkodtam, meg tudnák-e mondani, mikor nyit az edzőterem.'],
            ['tell', 'Could you please tell me [how long a class is]?', 'Meg tudnák mondani, milyen hosszú egy óra?'],
            ['cond2', 'If you [sent me a price list], I would be very grateful.', 'Nagyon hálás lennék, ha küldenének egy árlistát.'], LOOK] },
        { id: 'trip', task: ['[Last month] you saw [a trip to Scotland in a brochure].', 'You [love walking in the mountains].', 'There was [nothing about the hotel] in the brochure.', 'Someone told you [the guides were very friendly].', 'You [looked at five trips], but they were not right for you.', 'You have been to Italy twice.', 'Write an email [to the travel agency].', 'Ask [when the trip starts] and [how much the food costs].', 'Ask for [the full programme].'],
            name: 'Kirándulás', words: 'trip = kirándulás, brochure = prospektus, guide = idegenvezető', note: 'Nem honlapon láttad, hanem prospektusban: in your brochure.', lines: [
            ['conn', 'I am writing to you in connection with [the trip to Scotland] I [saw in your brochure] [last month].', 'A múlt hónapban a prospektusukban látott skóciai kirándulással kapcsolatban írok Önöknek.'],
            ['interest', 'I am interested in [this trip] because [I love walking in the mountains].', 'Érdekel ez a kirándulás, mert imádok a hegyekben túrázni.'],
            ['notice', 'When I opened [the brochure], I noticed that [the hotel] had not been [mentioned].', 'Amikor kinyitottam a prospektust, észrevettem, hogy a szállodát nem említették.'],
            ['told', 'I was told that [your guides] were [very friendly].', 'Azt mondták nekem, hogy nagyon barátságosak az idegenvezetőik.'],
            ['still', 'I have [looked at five trips], but I am still [looking for the right one].', 'Öt kirándulást megnéztem, de még mindig keresem az igazit.'],
            ['wonder', 'I was wondering if you could [tell me when the trip starts].', 'Azon gondolkodtam, meg tudnák-e mondani, mikor indul a kirándulás.'],
            ['tell', 'Could you please tell me [how much the food costs]?', 'Meg tudnák mondani, mennyibe kerül az étkezés?'],
            ['cond2', 'If you [sent me the full programme], I would be very grateful.', 'Nagyon hálás lennék, ha elküldenék a teljes programot.'], LOOK] },
    ],
    gaps: [thing('I saw on your website.'), REASON('I am interested in this because'), ASK('I was wondering if you could tell me', '.'), WANT],
    texts: [
        { id: 'cooking', text: [['You saw a cooking course.', 'thing'], ['You want to cook for your family.', 'why'], ['Your kitchen is new.', 'extra'], ['When does the course start?', 'ask'], ['You want a price list.', 'want']],
            answers: { thing: ['the cooking course'], why: ['I want to cook for my family'], ask: ['when the course starts'], want: ['sent me a price list', 'gave me a price list'] } },
        { id: 'german', text: [['Your brother speaks Spanish.', 'extra'], ['You saw a language school.', 'thing'], ['You need German for your job.', 'why'], ['How much does a lesson cost?', 'ask'], ['You want a timetable.', 'want']],
            answers: { thing: ['the language school'], why: ['I need German for my job'], ask: ['how much a lesson costs'], want: ['sent me a timetable', 'gave me a timetable'] } },
        { id: 'swim', text: [['You saw a swimming club.', 'thing'], ['Where is the pool?', 'ask'], ['It is cold today.', 'extra'], ['You love swimming.', 'why'], ['You want a map.', 'want']],
            answers: { thing: ['the swimming club'], why: ['I love swimming'], ask: ['where the pool is'], want: ['sent me a map', 'gave me a map'] } },
        { id: 'guitar', text: [['You want to play in a band.', 'why'], ['You saw a guitar course.', 'thing'], ['Your neighbour has a piano.', 'extra'], ['What time do the lessons begin?', 'ask'], ['You want more information.', 'want']],
            answers: { thing: ['the guitar course'], why: ['I want to play in a band'], ask: ['what time the lessons begin'], want: ['sent me more information', 'gave me more information'] } },
    ],
};

export const booking = {
    id: 'booking', exam: 'w-letter-booking', base: 'Szálloda', optional: ['told', 'cond3', 'possible', 'solved'],
    task: ['[Last week] you saw some [hotel rooms on a website].', 'You are going with [three friends].', 'You need [two rooms from 10 to 17 July].', 'Someone told you the hotel was [very quiet].', 'You want to [bring your dog].', 'You have a new camera.', 'Write an email [to the hotel].', 'Ask [how much the rooms cost], and ask for [a price list].'],
    from: { hello: 6, conn: 0, like: 2, group: 1, told: 3, tell: 7, possible: 4, solved: 7 },
    clues: [
        who(STRANGER, 6),
        ['Mivel kapcsolatban írok, és hol láttam?', 0, 'Mivel kapcsolatban?', 'szobák, a honlapon', 'in connection with the rooms I saw …', 'Az első mondat mindig ugyanaz, csak ezt a szót cseréled benne.'],
        ['Mit foglalok, és mikorra?', 2, 'Mit, mikorra?', 'két szobát, július 10-től 17-ig', 'I would like to book two rooms from 10 to 17 July', 'Ez a foglalás lényege. Dátum nélkül nem tudnak mit kezdeni a leveleddel.'],
        ['Hányan leszünk?', 1, 'Hányan?', 'három barát és én: négyen', 'There will be four of us', 'Vigyázz, magadat is számold bele!'],
        ['Mit hallottam a szállodáról?', 3, 'Mit mondtak?', 'nagyon csendes', 'I was told that your hotel was very quiet', 'Ezzel mondod meg, miért őket választod.'],
        ['Mihez kérek engedélyt?', 4, 'Mit szabad?', 'kutyát vinni', 'Is it possible to bring a dog?', 'Amit nem biztos, hogy szabad, arra rákérdezel.'],
        ['Mit kérdezek és mit kérek?', 7, 'Mit kérek?', 'árat és árlistát', 'Could you please tell me how much … I would be grateful if …', 'Két dolog van benne, mindkettőre kell egy mondat.'],
        skip(5, 'a fényképezőgép'),
    ],
    cases: [
        { id: 'restaurant', task: ['[Yesterday] you saw [a private room on a restaurant’s website].', 'You are going with [eleven friends].', 'You need [a table for Friday evening].', 'Someone told you the [food was excellent].', 'You want to [order a birthday cake].', 'You have a new shirt.', 'Write an email [to the restaurant].', 'Ask [how much the set menu costs], and ask for [a menu].'],
            name: 'Étterem', words: 'private room = különterem, set menu = napi menü, cake = torta', note: 'Itt nem két szobát foglalsz, hanem egy asztalt, egy estére.', lines: [
            ['conn', 'I am writing to you in connection with [the private room] I [saw on your website] [yesterday].', 'A tegnap a honlapjukon látott különteremmel kapcsolatban írok Önöknek.'],
            ['like', 'I would like to [book a table for Friday evening].', 'Asztalt szeretnék foglalni péntek estére.'],
            ['group', 'There will be [twelve] of us.', 'Tizenketten leszünk.'],
            ['told', 'I was told that [your food] was [excellent].', 'Azt mondták nekem, hogy kiváló az ételük.'],
            ['cond3', 'If I had known about [your restaurant earlier], I would have [had my last birthday there].', 'Ha korábban tudtam volna az éttermükről, a múltkori születésnapomat is ott tartottam volna.'],
            ['tell', 'Could you please tell me [how much the set menu costs]?', 'Meg tudnák mondani, mennyibe kerül a napi menü?'],
            ['possible', 'Is it possible to [order a birthday cake]?', 'Lehet születésnapi tortát rendelni?'],
            ['solved', 'I would be grateful if [a menu] could be [sent to me].', 'Hálás lennék, ha küldenének nekem egy étlapot.'], LOOK] },
        { id: 'flat', task: ['[Last week] you saw [a holiday flat on a website].', 'You are going with [two friends].', 'You need it [from 1 to 15 August].', 'Someone told you [the beach was five minutes away].', 'You want to [park your car there].', 'You have a new pair of sunglasses.', 'Write an email [to the agency].', 'Ask [how much the flat costs], and ask for [some photos].'],
            name: 'Nyaraló', words: 'flat = lakás, rent = kibérel, park = parkol', note: 'Lakást nem book, hanem rent: kibérlem.', lines: [
            ['conn', 'I am writing to you in connection with [the flat] I [saw on your website] [last week].', 'A múlt héten a honlapjukon látott lakással kapcsolatban írok Önöknek.'],
            ['like', 'I would like to [rent it from 1 to 15 August].', 'Augusztus 1. és 15. között szeretném kibérelni.'],
            ['group', 'There will be [three] of us.', 'Hárman leszünk.'],
            ['told', 'I was told that [the beach] was [five minutes away].', 'Azt mondták nekem, hogy öt percre van a strand.'],
            ['cond3', 'If I had known about [your flat earlier], I would have [chosen it last year].', 'Ha korábban tudtam volna a lakásukról, már tavaly is ezt választottam volna.'],
            ['tell', 'Could you please tell me [how much the flat costs]?', 'Meg tudnák mondani, mennyibe kerül a lakás?'],
            ['possible', 'Is it possible to [park a car there]?', 'Lehet ott autóval parkolni?'],
            ['solved', 'I would be grateful if [some photos] could be [sent to me].', 'Hálás lennék, ha küldenének nekem néhány fényképet.'], LOOK] },
    ],
    gaps: [thing('I saw on your website.'),
        ['what', 'Mit foglalok?', 'I would like to book', '.', 'Ezt foglalod, ez a levél lényege.', 'Csak a foglalás kell, a you need nélkül.'],
        ['may', 'Mihez kérek engedélyt?', 'Is it possible to', '?', 'Ezt nem biztos, hogy szabad, ezért rákérdezel.', 'A to után az ige sima alakja jön.'],
        ASK('Could you please tell me', '?')],
    texts: [
        { id: 'cat', text: [['You saw a small hotel.', 'thing'], ['You need a double room for two nights.', 'what'], ['You are travelling by train.', 'extra'], ['You want to bring a cat.', 'may'], ['How much does the room cost?', 'ask']],
            answers: { thing: ['the small hotel', 'the hotel'], what: ['a double room for two nights'], may: ['bring a cat'], ask: ['how much the room costs'] } },
        { id: 'camp', text: [['Your tent is green.', 'extra'], ['You saw a campsite.', 'thing'], ['You need a place for one tent.', 'what'], ['When does the campsite open?', 'ask'], ['You want to make a fire.', 'may']],
            answers: { thing: ['the campsite'], what: ['a place for one tent'], may: ['make a fire'], ask: ['when the campsite opens'] } },
        { id: 'table', text: [['You saw a restaurant.', 'thing'], ['You want to pay by card.', 'may'], ['Where is the restaurant?', 'ask'], ['Your sister is a cook.', 'extra'], ['You need a table for six people.', 'what']],
            answers: { thing: ['the restaurant'], what: ['a table for six people'], may: ['pay by card'], ask: ['where the restaurant is'] } },
        { id: 'guesthouse', text: [['What time is breakfast?', 'ask'], ['You saw a guest house.', 'thing'], ['You need a family room from Friday to Sunday.', 'what'], ['You like tea.', 'extra'], ['You want to rent a bike.', 'may']],
            answers: { thing: ['the guest house'], what: ['a family room from Friday to Sunday'], may: ['rent a bike'], ask: ['what time breakfast is'] } },
    ],
};

export const apply = {
    id: 'apply', exam: 'w-letter-job', base: 'Recepciós', optional: ['told', 'cond3', 'tell'],
    task: ['[Last week] you saw [a job in the newspaper].', 'You [like working with people].', 'You have [worked as a receptionist for three years], and you are [still learning].', 'Someone told you [the team was very friendly].', 'Your flat is near a park.', 'Write a letter to [Ms Brown].', 'Ask about [the working hours].', 'Ask for [an interview].'],
    from: { hello: 5, conn: 0, interest: 1, still: 2, told: 3, tell: 6, cond2: 7 },
    clues: [
        who(BROWN, 5),
        ['Mire jelentkezem, és hol láttam?', 0, 'Mire?', 'állás, az újságban', 'in connection with the job I saw in the newspaper', 'Az első mondat mindig ugyanaz, csak ezt a szót cseréled benne.'],
        ['Miért érdekel az állás?', 1, 'Miért?', 'szeretek emberekkel dolgozni', 'I am interested in this job because …', 'Ezt minden munkáltató tudni akarja.'],
        ['Mi a tapasztalatom?', 2, 'Tapasztalat?', 'három év recepciósként', 'I have worked as a receptionist for three years', 'Régen kezdted, és most is tart, ezért have worked. Ez a jelentkezés szíve.'],
        ['Mit hallottam róluk?', 3, 'Mit mondtak?', 'barátságos a csapat', 'I was told that your team was very friendly', 'Ebből látszik, hogy utánanéztél a cégnek.'],
        ['Mit kérdezek?', 6, 'Mit kérdezek?', 'munkaidő', 'Could you please tell me what the working hours are?', 'Udvarias kérdés, sima szórenddel a végén.'],
        ['Mit kérek?', 7, 'Mit kérek?', 'interjút', 'If you invited me to an interview, I would be …', 'Ezért írod az egész levelet.'],
        skip(4, 'a park'),
    ],
    cases: [
        { id: 'cook', task: ['[Two days ago] you saw [a job on a website].', 'You [love cooking].', 'You have [worked as a cook for five years], and you are [still learning new recipes].', 'Someone told you [the kitchen was very modern].', 'Your bike is green.', 'Write a letter to [Ms Brown].', 'Ask [when the job starts].', 'Ask for [an interview].'],
            name: 'Szakács', words: 'cook = szakács, recipe = recept', note: 'Szakácsként: as a cook. A have worked marad, csak a munka és az idő más.', lines: [
            ['conn', 'I am writing to you in connection with [the job] I [saw on your website] [two days ago].', 'A két napja a honlapjukon látott állással kapcsolatban írok Önnek.'],
            ['interest', 'I am interested in [this job] because [I love cooking].', 'Érdekel ez az állás, mert imádok főzni.'],
            ['still', 'I have [worked as a cook for five years], but I am still [learning new recipes].', 'Öt éve dolgozom szakácsként, de még mindig tanulok új recepteket.'],
            ['told', 'I was told that [your kitchen] was [very modern].', 'Azt mondták nekem, hogy nagyon modern a konyhájuk.'],
            ['cond3', 'If I had known about [this job earlier], I would have [written to you last week].', 'Ha korábban tudtam volna erről az állásról, már múlt héten írtam volna Önnek.'],
            ['tell', 'Could you please tell me [when the job starts]?', 'Meg tudná mondani, mikor kezdődik a munka?'],
            ['cond2', 'If you [invited me to an interview], I would be very grateful.', 'Nagyon hálás lennék, ha behívna egy interjúra.'], LOOK_ONE] },
        { id: 'summer', task: ['[Last week] you saw [a summer course on a university website].', 'You [want to study in Britain].', 'You have [studied English for six years], and you are [still learning new words].', 'Someone told you [the teachers were excellent].', 'Your room has a small desk.', 'Write a letter to [Ms Brown].', 'Ask [how much the course costs].', 'Ask for [a place on the course].'],
            name: 'Nyári egyetem', words: 'study = tanul, apply = jelentkezik, place = hely', note: 'Nem állás, hanem tanfolyam. A váz ugyanaz marad.', lines: [
            ['conn', 'I am writing to you in connection with [the summer course] I [saw on your website] [last week].', 'A múlt héten a honlapjukon látott nyári tanfolyammal kapcsolatban írok Önnek.'],
            ['interest', 'I am interested in [this course] because [I want to study in Britain].', 'Érdekel ez a tanfolyam, mert Nagy-Britanniában szeretnék tanulni.'],
            ['still', 'I have [studied English for six years], but I am still [learning new words].', 'Hat éve tanulok angolul, de még mindig tanulok új szavakat.'],
            ['told', 'I was told that [the teachers] were [excellent].', 'Azt mondták nekem, hogy kiválóak a tanárok.'],
            ['cond3', 'If I had known about [this course earlier], I would have [applied last year].', 'Ha korábban tudtam volna erről a tanfolyamról, már tavaly jelentkeztem volna.'],
            ['tell', 'Could you please tell me [how much the course costs]?', 'Meg tudná mondani, mennyibe kerül a tanfolyam?'],
            ['cond2', 'If you [gave me a place], I would be very grateful.', 'Nagyon hálás lennék, ha adna nekem egy helyet.'], LOOK_ONE] },
    ],
    gaps: [thing('I saw in the newspaper.'), REASON('I am interested in it because'),
        ['exp', 'Mi a tapasztalatom?', 'I have', ', but I am still learning new things.', 'Ez a tapasztalatod, erre kíváncsiak a legjobban.', 'Régen kezdted, és most is tart: worked, és for, mennyi ideje. Az ago eltűnik.'],
        ASK('Could you please tell me', '?')],
    texts: [
        { id: 'shop', text: [['You saw a job in a shop.', 'thing'], ['You like fashion.', 'why'], ['You have a bike.', 'extra'], ['You started to work in a shop two years ago, and you still work there.', 'exp'], ['When does the job start?', 'ask']],
            answers: { thing: ['the job in a shop', 'the job'], why: ['I like fashion'], exp: ['worked in a shop for two years'], ask: ['when the job starts'] } },
        { id: 'driver', text: [['Your car is white.', 'extra'], ['You saw a job at a taxi company.', 'thing'], ['You started to work as a driver ten years ago, and you still do it.', 'exp'], ['You love driving.', 'why'], ['What are the working hours?', 'ask']],
            answers: { thing: ['the job at a taxi company', 'the job'], why: ['I love driving'], exp: ['worked as a driver for ten years'], ask: ['what the working hours are'] } },
        { id: 'teacher', text: [['How much is the salary?', 'ask'], ['You saw a job in a school.', 'thing'], ['You love children.', 'why'], ['You have two sisters.', 'extra'], ['You started to work as a teacher four years ago, and you still do it.', 'exp']],
            answers: { thing: ['the job in a school', 'the job'], why: ['I love children'], exp: ['worked as a teacher for four years'], ask: ['how much the salary is'] } },
        { id: 'airport', text: [['You saw a job at the airport.', 'thing'], ['You do not like coffee.', 'extra'], ['You speak three languages.', 'why'], ['Where is the office?', 'ask'], ['You started to work as a guide six years ago, and you still do it.', 'exp']],
            answers: { thing: ['the job at the airport', 'the job'], why: ['I speak three languages'], exp: ['worked as a guide for six years'], ask: ['where the office is'] } },
    ],
};

export const thanks = {
    id: 'thanks', exam: 'w-letter-thanks', base: 'Szálloda', optional: ['comp', 'sup', 'cond3'],
    task: ['You spent [a week at a hotel], and you want to say [thank you].', 'When you [opened the door], there were [flowers on the table].', 'It was [quieter than the other hotels], so you [slept very well].', 'It was [the best holiday of your life].', 'You have been [home for a week], and you are [still talking about it].', 'Your suitcase was very heavy.', 'Write a letter to [Ms Brown], the manager.', 'Say you want to [see her again].'],
    from: { hello: 6, grat: 0, notice: 1, comp: 2, sup: 3, still: 4, look: 7 },
    clues: [
        who(BROWN, 6),
        ['Mit köszönök meg?', 0, 'Mit köszönök?', 'a szállodában töltött hetet', 'I would like to express my sincere gratitude for …', 'Köszönőlevélnél a hála a téma, ezért itt ez az első mondat.'],
        ['Milyen kedvességet vettem észre?', 1, 'Mi volt kedves?', 'virág az asztalon', 'I noticed that flowers had been put on the table', 'Egy konkrét apróság többet ér, mint tíz dicséret.'],
        ['Mihez hasonlítom?', 2, 'Milyen volt?', 'csendesebb a többinél', 'quieter than the other hotels', 'Itt jön a fokozás.'],
        ['Mi volt ez nekem?', 3, 'Legjobb?', 'életem nyaralása', 'the best holiday of my life', 'A felsőfok egy köszönőlevélben mindig jól jön.'],
        ['Mi tart még most is?', 4, 'Most is?', 'erről beszélek', 'I have been home for a week, but I am still talking …', 'A hazaérkezés eredménye és a beszéd is a mostani időhöz tartozik.'],
        ['Mivel zárok?', 7, 'Zárás?', 'viszontlátás', 'I look forward to seeing you again', 'Nem választ vársz, hanem találkozást. Ezért seeing, nem hearing.'],
        skip(5, 'a nehéz bőrönd'),
    ],
    cases: [
        { id: 'family', task: ['You spent [two weeks with a family], and you want to say [thank you].', 'When you [opened your suitcase], there was [a present in it].', 'It was [more interesting than a hotel], and you [learned a lot].', 'It was [the best trip of your life].', 'You have been [home for two days], and you are [still thinking about them].', 'Your plane was white.', 'Write a letter to [Ms Brown], the mother.', 'Say you want to [see her again].'],
            name: 'Vendéglátó család', words: 'present = ajándék, suitcase = bőrönd, trip = út', note: 'Itt nem szállodában laktál, hanem egy családnál: with your family.', lines: [
            ['grat', 'I would like to express my sincere gratitude for [the two weeks I spent with your family].', 'Szeretném kifejezni őszinte hálámat a családjuknál töltött két hétért.'],
            ['notice', 'When I opened [my suitcase], I noticed that [a present] had been [put in it].', 'Amikor kinyitottam a bőröndömet, észrevettem, hogy egy ajándékot tettek bele.'],
            ['comp', '[It] was [more interesting] than [a hotel], so I [learned a lot].', 'Érdekesebb volt, mint egy szálloda, ezért sokat tanultam.'],
            ['sup', 'It was [the best trip] of my life.', 'Ez volt életem legjobb útja.'],
            ['still', 'I have [been home for two days], but I am still [thinking about you].', 'Két napja itthon vagyok, de még mindig Önökre gondolok.'],
            ['cond3', 'If I had known about [your town earlier], I would have [visited it before].', 'Ha korábban tudtam volna a városukról, már előbb meglátogattam volna.'], SEE] },
        { id: 'party', task: ['Ms Brown [organised a birthday party for you], and you want to say [thank you].', 'When you [opened the door], [the room was decorated].', 'It was [better than your last party], so you [stayed until midnight].', 'It was [the best birthday of your life].', 'You have [looked at the photos twice], and you are [still talking about it].', 'You went there by tram.', 'Write a letter to [Ms Brown].', 'Say you want to [see her again].'],
            name: 'Ünnepség', words: 'organise = szervez, decorate = feldíszít, midnight = éjfél', note: 'A better rövid szó, ezért nem kell elé more.', lines: [
            ['grat', 'I would like to express my sincere gratitude for [the party you organised].', 'Szeretném kifejezni őszinte hálámat az Ön által szervezett ünnepségért.'],
            ['notice', 'When I opened [the door], I noticed that [the room] had been [decorated].', 'Amikor kinyitottam az ajtót, észrevettem, hogy a szobát feldíszítették.'],
            ['comp', '[It] was [better] than [my last party], so I [stayed until midnight].', 'Jobb volt, mint a legutóbbi ünnepségem, ezért éjfélig maradtam.'],
            ['sup', 'It was [the best birthday] of my life.', 'Ez volt életem legjobb születésnapja.'],
            ['still', 'I have [looked at the photos twice], but I am still [talking about it].', 'Kétszer megnéztem a képeket, de még mindig erről beszélek.'],
            ['cond3', 'If I had known about [the party earlier], I would have [invited my sister].', 'Ha korábban tudtam volna az ünnepségről, meghívtam volna a nővéremet.'], SEE] },
    ],
    gaps: [FOR('I would like to express my sincere gratitude for'), BAD,
        ['best', 'Mi volt ez nekem?', 'It was the best', 'of my life.', 'Ez volt a legjobb az életedben.', 'Csak az az egy szó kell, amiből ez volt a legjobb.'],
        ['shared', 'Kinek meséltem el?', 'I have', ', but I am still talking about it.', 'Ez az, amit azóta már megtettél.', 'A have után a harmadik alak jön, your helyett my.']],
    texts: [
        { id: 'help', text: [['Ms Brown helped you.', 'for'], ['Your room was cleaned.', 'bad'], ['It was your best holiday.', 'best'], ['You had a red bag.', 'extra'], ['You told all your friends.', 'shared']],
            answers: { for: ['your help'], bad: ['my room had been cleaned', 'the room had been cleaned'], best: ['holiday'], shared: ['told all my friends'] } },
        { id: 'present', text: [['It was Monday.', 'extra'], ['Ms Brown sent you a present.', 'for'], ['The card was written by her children.', 'bad'], ['You showed it to your family.', 'shared'], ['It was your best birthday.', 'best']],
            answers: { for: ['your present', 'the present'], bad: ['the card had been written by your children'], best: ['birthday'], shared: ['shown it to my family'] } },
        { id: 'advice', text: [['Ms Brown gave you some advice.', 'for'], ['You told your parents.', 'shared'], ['Your letter was corrected.', 'bad'], ['The library was cold.', 'extra'], ['It was your best exam.', 'best']],
            answers: { for: ['your advice', 'the advice'], bad: ['my letter had been corrected', 'the letter had been corrected'], best: ['exam'], shared: ['told my parents'] } },
        { id: 'invitation', text: [['It was your best evening.', 'best'], ['Ms Brown sent you an invitation.', 'for'], ['You came by bus.', 'extra'], ['The table was decorated with flowers.', 'bad'], ['You wrote to your parents.', 'shared']],
            answers: { for: ['your invitation', 'the invitation'], bad: ['the table had been decorated with flowers'], best: ['evening'], shared: ['written to my parents'] } },
    ],
};

export const sorry = {
    id: 'sorry', exam: 'wl-b1-apology-formal', base: 'Vizsga', optional: ['tried', 'cond3', 'feel'],
    task: ['[Last week] you [missed an exam].', 'When you arrived [at the station], [your train was cancelled].', 'You [tried to call], but [nobody answered].', 'You [did not know about the train], so you [did not take a bus].', 'The exam is [important to you].', 'You had a sandwich at the station.', 'Write an email to [Ms Brown].', 'Ask for [a new date].'],
    from: { hello: 6, conn: 0, notice: 1, tried: 2, cond3: 3, feel: 4, cond2: 7 },
    clues: [
        who(BROWN, 6),
        ['Mi miatt kérek bocsánatot?', 0, 'Mi miatt?', 'nem voltam ott a vizsgán', 'in connection with the exam I missed last week', 'Az első mondat mindig ugyanaz, csak ezt a szót cseréled benne.'],
        ['Miért nem voltam ott?', 1, 'Miért?', 'törölték a vonatot', 'I noticed that my train had been cancelled', 'Ez az okod. Szenvedő, mert nem te tehetsz róla.'],
        ['Mit próbáltam?', 2, 'Mit próbáltam?', 'telefonálni', 'I tried to call you, but nobody answered', 'Ebből látszik, hogy szóltál volna.'],
        ['Mit tettem volna, ha tudom?', 3, 'Ha tudom…', 'busszal megyek', 'If I had known about this, I would have taken a bus', 'Ezen már nem változtatsz. Tipikus helye a 3-as if mondatnak.'],
        ['Miért fontos nekem?', 4, 'Miért fontos?', 'fontos a vizsga', 'I am very sorry because …', 'Az érzésed mellé mindig kell egy ok.'],
        ['Mit kérek?', 7, 'Mit kérek?', 'új időpontot', 'If you gave me a new date, I would be …', 'A bocsánatkérés végén megmondod, hogyan tovább.'],
        skip(5, 'a szendvics'),
    ],
    cases: [
        { id: 'interview', task: ['[Yesterday] you [missed an interview].', 'When you arrived [at the bus stop], [the road was closed].', 'You [tried to write], but [your phone did not work].', 'You [did not know about the road], so you [did not leave earlier].', 'You [really want this job].', 'You had a coffee at the bus stop.', 'Write an email to [Ms Brown].', 'Ask for [another chance].'],
            name: 'Állásinterjú', words: 'bus stop = buszmegálló, chance = lehetőség', note: 'Az utat zárták le: had been closed.', lines: [
            ['conn', 'I am writing to you in connection with [the interview] I [missed] [yesterday].', 'A tegnapi interjúval kapcsolatban írok Önnek, amelyen nem voltam ott.'],
            ['notice', 'When I arrived at [the bus stop], I noticed that [the road] had been [closed].', 'Amikor a buszmegállóba értem, észrevettem, hogy az utat lezárták.'],
            ['tried', 'I tried to [write to you], but [my phone did not work].', 'Próbáltam írni Önnek, de nem működött a telefonom.'],
            ['cond3', 'If I had known about [this], I would have [left earlier].', 'Ha tudtam volna erről, korábban indultam volna.'],
            ['feel', 'I am very [sorry] because [I really want this job].', 'Nagyon sajnálom, mert tényleg szeretném ezt az állást.'],
            ['cond2', 'If you [gave me another chance], I would be very grateful.', 'Nagyon hálás lennék, ha adna még egy lehetőséget.'], LOOK_ONE] },
        { id: 'book', task: ['[Last month] you [borrowed a book].', 'When you arrived at the office, [the book was damaged by the rain].', 'You [tried to repair it], but it was [too late].', 'You [did not know about the rain], so you [did not leave the book at home].', 'It was [her favourite book].', 'You had an umbrella in your car.', 'Write an email to [Ms Brown], who gave you the book.', 'Ask [how much the book costs].'],
            name: 'Kölcsönkapott könyv', words: 'borrow = kölcsönkér, repair = megjavít, favourite = kedvenc', note: 'Nem elmulasztottál valamit, hanem kölcsönkértél: borrowed.', lines: [
            ['conn', 'I am writing to you in connection with [the book] I [borrowed from you] [last month].', 'A múlt hónapban Öntől kölcsönkért könyvvel kapcsolatban írok Önnek.'],
            ['notice', 'When I arrived at [the office], I noticed that [the book] had been [damaged].', 'Amikor az irodába értem, észrevettem, hogy a könyv megsérült.'],
            ['tried', 'I tried to [repair it], but [it was too late].', 'Próbáltam megjavítani, de már késő volt.'],
            ['cond3', 'If I had known about [the rain], I would have [left it at home].', 'Ha tudtam volna az esőről, otthon hagytam volna.'],
            ['feel', 'I am very [sorry] because [it was your favourite book].', 'Nagyon sajnálom, mert ez volt a kedvenc könyve.'],
            ['cond2', 'If you [told me the price], I would be very grateful.', 'Nagyon hálás lennék, ha megmondaná az árát.'], LOOK_ONE] },
    ],
    gaps: [thing('I missed.'), BAD, ['tried', 'Mit próbáltam?', 'I tried to', ', but nobody answered.', 'Ebből látszik, hogy szóltál volna.', 'A to után az ige sima alakja jön.'], WANT],
    texts: [
        { id: 'meeting', text: [['You missed a meeting.', 'thing'], ['Your car was stolen.', 'bad'], ['You had tea in the morning.', 'extra'], ['You tried to phone the office.', 'tried'], ['You want a new date.', 'want']],
            answers: { thing: ['the meeting'], bad: ['my car had been stolen'], tried: ['phone the office', 'phone you', 'phone your office'], want: ['gave me a new date', 'sent me a new date'] } },
        { id: 'lesson', text: [['The road was closed.', 'bad'], ['You missed a lesson.', 'thing'], ['You tried to call the school.', 'tried'], ['Your coat is warm.', 'extra'], ['You want another chance.', 'want']],
            answers: { thing: ['the lesson'], bad: ['the road had been closed'], tried: ['call the school', 'call you', 'call your school'], want: ['gave me another chance'] } },
        { id: 'appointment', text: [['Your neighbour is a doctor.', 'extra'], ['You missed an appointment.', 'thing'], ['Your bus was cancelled.', 'bad'], ['You want another appointment.', 'want'], ['You tried to send a message.', 'tried']],
            answers: { thing: ['the appointment', 'my appointment'], bad: ['my bus had been cancelled', 'the bus had been cancelled'], tried: ['send a message', 'send you a message'], want: ['gave me another appointment'] } },
        { id: 'training', text: [['You missed a training day.', 'thing'], ['You tried to contact the office.', 'tried'], ['Your keys were stolen.', 'bad'], ['You want a new date.', 'want'], ['The office has a garden.', 'extra']],
            answers: { thing: ['the training day'], bad: ['my keys had been stolen'], tried: ['contact the office', 'contact you', 'contact your office'], want: ['gave me a new date', 'sent me a new date'] } },
    ],
};
