// Honnan jön a mondat? Levélfajtánként: mit mond a tanár a feladat szövegéről, mielőtt az adott sort magyarázza.
// OWN: ami nincs a feladatban, azt mi tesszük hozzá; ezt mindig kimondja. DECIDE: miből látszik, hogy ez a levélfajta kell.
import { GENRE_SOURCE, GENRE_DECIDE } from './genres/talk.js';

const NO_NAME = (en, hu) => `A feladatban ez áll: {${en}}. ${hu}, név nélkül.`;
const BROWN = (en) => `A feladatban ez áll: {${en}}. Megadták a nevet, tehát használod.`;
const TOM = 'A feladatban ez áll: {Write an email to your friend Tom}. Egy barátnak írsz, és tudod a nevét.';
const WANT = (en) => `A feladat a végén megmondja, mit kérj: {${en}}. Ez nem maradhat ki.`;

export const OWN = {
    cond3: 'Ezt ne keresd a feladatban, mert nincs benne. Mi tesszük hozzá, hogy a levélben legyen egy 3-as if is.',
    wonder: 'Ez sincs benne a feladatban, ez a mi mondatunk. Bármelyik levélbe beillik, és előkészíti a kérést.',
    look: 'Ehhez nem kell semmit keresned a feladatban. Ez a záró mondat mindig a miénk.',
    way: 'Ez nincs benne a feladatban, mi tesszük hozzá. Ettől lesz a leveled színesebb.',
    told: 'Ez nincs benne a feladatban, mi tesszük hozzá. Kedves tőled, és van benne egy szenvedő.',
    still: 'Ez nincs benne a feladatban, mi tesszük hozzá. Így befejezett jelen is lesz a levélben.',
    used: 'Ezt sem a feladatból vetted, mi tesszük hozzá. Egy régi és egy mostani szokás mindig belefér.',
};

export const SOURCE = {
    complaint: {
        hello: NO_NAME('Write an email to the shop', 'Egy bolt'),
        conn: 'Az első mondatban minden ott van: {last week}, {bought} és {a laptop}. Ezt a hármat viszed át a levélbe.',
        notice: 'A feladatban ez áll: {the screen was damaged}. Ez a baj, ebből lesz a második mondat.',
        checked: 'A feladatban: {You took it to a repair shop}. Te vitted el, de ők nézték meg.',
        still: 'A feladatban: {You wrote to the shop twice, but there was no answer}. Nem jött válasz, tehát még mindig vársz.',
        told: 'A feladatban: {The shop assistant said it was the best model}. Valaki mondta neked, ebből lesz ez a mondat.',
        comp: 'A feladatban csak ennyi áll: {It was not cheap}. Nem volt olcsó, vagyis drágább volt a többinél. A jobb minőséget már te teszed hozzá.',
        cond2: WANT('Ask for a new laptop'),
    },
    help: {
        hello: NO_NAME('Write an email to the office', 'Egy iroda'),
        conn: 'Az első mondatban minden ott van: {last week}, {booked} és {an exam}. Ezt a hármat viszed át a levélbe.',
        notice: 'A feladatban ez áll: {the date was different}. Más volt a dátum, vagyis valaki megváltoztatta.',
        still: 'A feladatban: {You called the office twice, but there was no answer}. Senki nem válaszolt, tehát még mindig vársz.',
        told: 'A feladatban: {You were told the exam was on Monday}. Ezt szinte szó szerint átveszed, csak {you} helyett {I} lesz.',
        solved: WANT('Ask for a new date'),
    },
    info: {
        hello: NO_NAME('Write an email to the school', 'Egy iskola'),
        conn: 'Az első mondatban minden ott van: {last week}, {saw} és {an English course}. Ezt a hármat viszed át a levélbe.',
        interest: 'A feladatban: {You need English for your job}. Ez az okod, ezért érdekel a tanfolyam.',
        notice: 'A feladatban: {There was no price on the page}. Nem volt ott az ár, vagyis nem említették.',
        told: 'A feladatban: {Someone told you the teachers were excellent}. Valaki mondta neked, ebből lesz ez a mondat.',
        still: 'A feladatban: {You tried two other courses, but they were not right for you}. Egyik sem volt jó, tehát még mindig keresel.',
        wonder: 'A feladat két kérdést ad. Az első: {Ask when the course starts}. Itt ezt teszed fel.',
        tell: 'Ugyanabban a mondatban ott a második kérdés is: {how long a lesson is}. Erre külön mondat kell.',
        cond2: WANT('Ask for a price list'),
    },
    booking: {
        hello: NO_NAME('Write an email to the hotel', 'Egy szálloda'),
        conn: 'Az első mondatban minden ott van: {last week}, {saw} és {some hotel rooms}. Ezt a hármat viszed át a levélbe.',
        like: 'A feladatban: {You need two rooms from 10 to 17 July}. Szám és dátum, ezeket pontosan másold át!',
        group: 'A feladatban: {You are going with three friends}. Három barát, és te magad: ez összesen négy.',
        told: 'A feladatban: {Someone told you the hotel was very quiet}. Valaki mondta neked, ebből lesz ez a mondat.',
        tell: 'A feladat utolsó mondata két dolgot kér. Az első: {Ask how much the rooms cost}.',
        possible: 'A feladatban: {You want to bring your dog}. Te szeretnéd, de nem biztos, hogy szabad.',
        solved: 'Az utolsó mondat másik fele: {ask for a price list}. Ez sem maradhat ki.',
    },
    apply: {
        hello: BROWN('Write a letter to Ms Brown'),
        conn: 'Az első mondatban minden ott van: {last week}, {saw} és {a job in the newspaper}. Ezt viszed át a levélbe.',
        interest: 'A feladatban: {You like working with people}. Ez az okod, ezért érdekel az állás.',
        still: 'A feladatban: {You have worked as a receptionist for three years, and you are still learning}. Itt a két fele készen áll, csak {I} kell az elejére.',
        told: 'A feladatban: {Someone told you the team was very friendly}. Valaki mondta neked, ebből lesz ez a mondat.',
        tell: 'A feladatban: {Ask about the working hours}. Kérdezned kell, tehát kérdést írsz.',
        cond2: WANT('Ask for an interview'),
    },
    thanks: {
        hello: BROWN('Write a letter to Ms Brown, the manager'),
        grat: 'A feladat első mondata: {You spent a week at a hotel, and you want to say thank you}. Ott van, mit köszönsz meg.',
        notice: 'A feladatban: {there were flowers on the table}. A virág nem magától került oda, valaki odatette.',
        comp: 'A feladatban: {It was quieter than the other hotels, so you slept very well}. Itt készen kapod az összehasonlítást.',
        sup: 'A feladatban: {It was the best holiday of your life}. Csak {your} helyett {my} lesz.',
        still: 'A feladatban: {You have been home for a week, and you are still talking about it}. A két fele megvan, csak {I} kell az elejére.',
        look: 'A feladat vége: {Say you want to see her again}. Itt a záró mondat is a feladatból jön.',
    },
    sorry: {
        hello: BROWN('Write an email to Ms Brown'),
        conn: 'Az első mondatban minden ott van: {last week}, {missed} és {an exam}. Ezt a hármat viszed át a levélbe.',
        notice: 'A feladatban: {When you arrived at the station, your train was cancelled}. Ez az oka, hogy nem voltál ott.',
        tried: 'A feladatban: {You tried to call, but nobody answered}. Ezt szinte szó szerint átveszed.',
        cond3: 'A feladatban: {You did not know about the train, so you did not take a bus}. Nem tudtad, ezért nem busszal mentél. Pont ebből lesz 3-as if.',
        feel: 'A feladatban: {The exam is important to you}. Ez az oka, hogy ennyire sajnálod.',
        cond2: WANT('Ask for a new date'),
    },
    invite: {
        hello: TOM,
        conn: 'Az első mondatban ott van: {last week}, és hogy {your party}. Már meséltél neki róla, ezért {mentioned}.',
        group: 'A feladatban: {There will be ten people}. Tízen lesztek, ezt a számot viszed át.',
        told: 'A feladatban: {Someone told you Tom was free on Saturday}. Most Tomnak írsz, ezért {Tom} helyett {you}.',
        whydont: 'A feladatban: {He can stay with you for the weekend}. Ezt ajánlod fel neki, ezért kérdés lesz belőle.',
        tell: 'A feladatban: {Ask when his train arrives}. Neki írsz, ezért {his} helyett {your}.',
        cond2: 'A feladat vége: {Say how happy you would be if he came}. Ez már félig egy 2-es if, csak meg kell fordítanod.',
    },
    cancel: {
        hello: TOM,
        thanks: 'A feladat első mondata: {Tom invited you to his party}. Hívott, tehát ezt köszönöd meg.',
        cant: 'A feladatban: {You cannot go because you have to work}. Itt az ok, ezt viszed át.',
        cond3: 'A feladatban: {You heard about it too late to ask for a day off}. Ha előbb tudod, szabadnapot kérsz. Pont ebből lesz 3-as if.',
        feel: 'A feladatban: {You love his parties}. Neki írsz, ezért {his} helyett {your}.',
        whydont: 'A feladat vége: {Suggest meeting on Sunday}. A {suggest} azt jelenti, javasolj, és ezzel a mondattal javasolsz.',
    },
    advice: {
        hello: TOM,
        thanks: 'A feladat első mondata: {Tom wrote you an email about a problem with his boss}. Írt neked, ezt köszönöd meg először.',
        cond3: 'A feladatban: {You did not know about it, so you did not call him}. Nem tudtad, ezért nem hívtad fel. Pont ebből lesz 3-as if.',
        still: 'A feladatban: {You had the same problem, and you are still working there}. Ez a saját példád.',
        ifwere: 'A feladatban: {You think he should talk to his boss}. Ez a tanácsod, és neki írod, a helyébe képzelve magad.',
        whydont: 'A feladatban: {He can call him tonight}. Ez egy ötlet, ezért kérdésként ajánlod.',
    },
    news: {
        hello: TOM,
        thanks: 'A feladat első mondata: {Tom wrote you an email}. Írt neked, ezt köszönöd meg először.',
        conn: 'A feladatban: {Last week you told him about your holiday}. Már meséltél neki róla, ezért {mentioned}.',
        notice: 'A feladatban: {When you opened the window, you saw that the hotel was on the beach}. Ez volt a meglepetés.',
        comp: 'A feladatban: {It was more beautiful than the photos, so you stayed for two weeks}. Itt készen kapod az összehasonlítást.',
        sup: 'A feladatban: {It was the best holiday of your life}. Csak {your} helyett {my} lesz.',
        still: 'A feladatban: {You have been home for a week, and you are still thinking about the sea}. A két fele megvan, csak {I} kell az elejére.',
        whydont: 'A feladat vége: {Suggest going together next summer}. A {suggest} azt jelenti, javasolj, és ezzel a mondattal javasolsz.',
    },
    ...GENRE_SOURCE,
};

// [melyik feladatmondat mutatja, mi történt, ezt mondja róla], [melyik mutatja, mit akarok, ezt mondja róla], végül a döntés
export const DECIDE = {
    complaint: [[3, 'Vettél egy laptopot, és sérült a képernyője.'], [8, 'Újat kérsz helyette.'], 'Rossz, amit vettél, és kérsz érte valamit. Ez reklamáció.'],
    help: [[2, 'Foglaltál egy vizsgát, de más lett a dátuma.'], [6, 'Egy új időpontot szeretnél, és ezt csak ők tudják megoldani.'], 'Elakadtál, és más tud segíteni. Ez segítségkérés.'],
    info: [[2, 'Láttál egy tanfolyamot, de hiányzott az ára.'], [7, 'Kérdezni akarsz, mielőtt döntesz.'], 'Még csak kérdezel, nem döntöttél. Ez érdeklődő levél.'],
    booking: [[2, 'Szobák kellenek, és tudod, mikorra.'], [7, 'Az árakat kéred, hogy lefoglalhasd.'], 'Tudod, mit kérsz és melyik napra. Ez foglalás.'],
    apply: [[0, 'Láttál egy állást, és tetszik.'], [7, 'Interjút kérsz.'], 'Azt szeretnéd, hogy téged válasszanak. Ez jelentkezés.'],
    thanks: [[3, 'Nagyon jól érezted magad egy szállodában.'], [0, 'A feladat ki is mondja: {say thank you}.'], 'Jót tettek veled, és megköszönöd. Ez köszönőlevél.'],
    sorry: [[0, 'Nem voltál ott a vizsgán.'], [7, 'Új időpontot kérsz, hogy pótolhasd.'], 'Vártak rád, és te nem voltál ott. Ilyenkor nem panaszkodsz, hanem bocsánatot kérsz.'],
    invite: [[0, 'Bulit tartasz, és már meséltél róla.'], [7, 'Azt szeretnéd, hogy eljöjjön.'], 'Te hívod őt valahová. Ez meghívás.'],
    cancel: [[0, 'Tom hívott meg téged.'], [1, 'Meg kell mondanod neki, hogy nem mész, mert dolgozol.'], 'Hívtak, de nem tudsz menni. Ez lemondás.'],
    advice: [[0, 'Tomnak gondja van a főnökével.'], [3, 'Van egy ötleted, mit tegyen.'], 'Neki van baja, és te mondod meg, mit tennél. Ez tanácsadó levél.'],
    news: [[2, 'Nyaraltál, és volt benne egy meglepetés.'], [1, 'El akarod mesélni neki.'], 'Veled történt valami, és elmeséled. Ez élménybeszámoló.'],
    ...GENRE_DECIDE,
};
