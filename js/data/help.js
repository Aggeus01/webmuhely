// Az ugyfelszolgalat tudastara: gyakori kerdesek es a megoldasuk. Az AI ebbol valaszol a Kapcsolat oldalon es a forumban
// (supabase/functions/ugyfelszolgalat). Uj valaszhoz eleg ide egy sort felvenni, a fuggvenyt nem kell ujratelepiteni.
// Csak olyat irj ide, ami biztosan igaz: [kerdes, valasz].
export const HELP = [
    // belepes, fiok
    ['Nem jött meg a megerősítő vagy a jelszó-visszaállító levél', 'Nézd meg a Spam és a Promóciók mappát is, és ellenőrizd, jól írtad-e be az e-mail címed. Ha nincs ott, a belépésnél próbálkozz a belépéssel: ha a címed még nincs megerősítve, ott újra elküldheted a levelet.'],
    ['Elfelejtettem a jelszavam, új jelszót szeretnék', 'A Belépés oldalon írd be az e-mail címed, és kattints az elfelejtett jelszó linkre. Levélben kapsz egy linket, azon adhatsz meg új jelszót (legalább 8 karakter).'],
    ['Hogyan írom át a nevemet vagy a szintemet?', 'Jobb felül a nevedre kattintva, a Beállításokban (#/profile). Ha a tanárod csak kiosztott feladatokat enged, a szintedet ő állítja.'],
    ['Hogyan törlöm a fiókomat és az adataimat?', 'A Beállítások alján (#/profile), a „Fiókom törlése” résznél írd be: TÖRLÉS, és nyomd meg a gombot. Minden adatod véglegesen törlődik, és nem állítható vissza.'],
    ['Miért léptetett ki magától az oldal?', 'Biztonságból, mert egy ideig nem használtad. Lépj be újra ugyanazzal a fiókkal, és ott folytathatod, ahol abbahagytad. A kezdőképernyőre tett oldalnál és az appban ez sokkal ritkább.'],
    // hang, mikrofon
    ['Nem hallok hangot, nem olvas fel', 'Nézd meg, nincs-e lenémítva a telefon vagy a böngészőlap, és elég hangos-e a média hangereje. iPhone-on a némító kapcsoló is elhallgattatja. Próbáld meg Chrome-ban, Edge-ben vagy Safariban.'],
    ['Nem működik a mikrofon, nem ismeri fel, amit mondok', 'Engedélyezd a mikrofont: a böngészőben a címsor bal szélén lévő ikonnál, telefonon az app engedélyeinél. A beszédfelismerés Chrome-ban, Edge-ben és Androidon a legjobb. iPhone-on korlátozottabb, ott be is gépelheted a választ.'],
    // appos hasznalat
    ['Hogyan teszem fel a telefonomra?', 'Nyisd meg az oldalt a telefon böngészőjében, és a böngésző menüjében válaszd a „Hozzáadás a kezdőképernyőhöz” parancsot. Ezután appként nyílik meg.'],
    ['A gépen kezdtem, folytathatom a telefonon?', 'Igen, ugyanazzal a fiókkal belépve. Átmegy a szószedeted, a haladásod, a félbehagyott olvasmányod és leckéd. Nem megy át egy rövid gyakorlókör közepe, az élő párbaj és a hangbeállítás.'],
    ['Régi az oldal, nem látszik valami, vagy üres a képernyő', 'Nézd meg, van-e internet, zárd be teljesen az oldalt vagy az appot, és nyisd meg újra. Az új változat ilyenkor töltődik be. Ha utána is rossz, írd meg, melyik oldalon és milyen készüléken látod.'],
    ['Használhatom internet nélkül?', 'Az Utazáshoz rész mondatai (#/travel) internet nélkül is működnek, ha korábban már megnyitottad az oldalt. A többi részhez internet kell.'],
    // emlekezteto
    ['Hogyan kapcsolom be vagy ki a napi emlékeztetőt?', 'A Beállításokban (#/profile), a Napi emlékeztető résznél. Az időpontot is ott állítod. Aki aznap már tanult, annak nem szól. Készülékenként külön kell bekapcsolni.'],
    // AI segito
    ['Hogyan használom az AI segítőt?', 'Koppints a lebegő segítő gombra, és válaszd az AI segítőt. Kérdezhetsz nyelvtant, kérhetsz fordítást, feladatot, vagy azt, hogy vigyen el egy oldalra.'],
    ['Útban van a lebegő gomb', 'Húzd arrébb, bárhová leteheted. Ha a képernyő szélére húzod, elbújik, és egy vékony fülre koppintva jön vissza.'],
    ['Azt írja, elfogyott az AI-keretem', 'Az AI-kéréseknek napi kerete van. Holnap újra kérhetsz, addig az AI nélküli feladatok ugyanúgy működnek.'],
    ['Elakadt egy AI-kérésem vagy a könyvem írása', 'Az AI-kéréseim oldalon (#/ai-jobs) látod, mi hol tart, és miért állt meg. Ott a Folytatom vagy az Újrapróbálom gombbal indíthatod újra. A könyv akkor is készül, ha bezárod az oldalt.'],
    ['Miért nem használhatom az AI segítőt játék vagy bajnokság közben?', 'Mert úgy nem lenne tiszta a verseny. A játék végén újra elérhető.'],
    ['Miért lett érvénytelen a próbavizsgám?', 'Mert vizsga közben az AI segítőtől kértél választ, és az igazi vizsgán ezt nem lehet. Előtte az oldal figyelmeztet. Végigcsinálhatod gyakorlásként, vagy kezdhetsz egy másik próbavizsgát.'],
    ['Miért nem tudok szöveget bemásolni a levélíráshoz?', 'Mert a vizsgán is magadnak kell megírnod. A saját, ott írt szövegedet kimásolhatod és visszateheted.'],
    // tanulas
    ['Nem tudom a szintemet, hol kezdjem?', 'Csináld meg a 3 perces szintfelmérőt (#/placement). Megmondja, mi a szinted, mivel kezdj, és mit nézz át.'],
    ['Teljesen kezdő vagyok, hol kezdjem?', 'A Nyelvtan röviden (#/summary) elején: ott a tanár a táblánál mindent elmagyaráz. Gyakorolni a Nyelvtani gyakorlóknál (#/course) az A1-es szinttel kezdj. Ha már tanultál, de bizonytalan vagy, az „Alapok gyorsan” (#/course/basics) három alkalom alatt átveszi.'],
    ['Hogyan mentek el egy szót?', 'Koppints a szóra egy olvasmányban, vagy a lebegő segítő gombnál válaszd a „Mit jelent?” pontot, és mentsd a szószedetbe. A mentett szavaidat az Ismétlésnél (#/review) gyakorolhatod.'],
    ['Melyik vizsgákra készülhetek?', 'LanguageCert, ECL, Origó, BME és Cambridge próbavizsgák vannak, szintenként (#/exams). A vizsgára jelentkezni nem itt, hanem a vizsgaközpontnál kell.'],
    ['Kijavítja valaki a levelemet?', 'Igen, az AI: a Levél- és esszéjavításnál (#/essay) beküldöd, és pontszámot, magyarázatot kapsz a választott vizsga szempontjai szerint. A „Most kijavítom magam” gombbal kijavíthatod, újra beküldheted, és látod, mennyit fejlődött.'],
    ['Gyakorolhatom a szóbelit?', 'Igen, az AI szóbeli vizsgáztatóval (#/oral). Végigvisz egy szóbelin, és a végén pontszámot ad. Egy-egy vizsgarészt külön is gyakorolhatsz. A pontszám abból készül, amit mondtál, a kiejtés nincs benne.'],
    ['Kérdezhetek a tanártól magyarázat vagy gyakorlás közben?', 'Igen, a „Kérdezek” gombbal, például a Nyelvtan röviden oldalon (#/summary). A tanár megáll, válaszol, aztán ott folytatja, ahol abbahagyta. A válasz után jelezd, hogy segített-e. Ha nem, kérheted másképp is. A tanár fel is olvassa a választ; ha csak írásban kéred, kapcsold ki a hangot az ablak tetején.'],
    ['Fel tudok készülni tanár nélkül?', 'A Felkészülés tanár nélkül oldal (#/solo) lépésenként végigvezet a szóbelin és a levélen, és mutatja, mikor állsz készen. A pontszám tájékoztató becslés, a hivatalos eredményt a vizsgaközpont adja.'],
    ['Ellenőrzi valaki a kiejtésemet?', 'Igen, az AI: a Kiejtésnél (#/pron/hear) legfeljebb 45 másodpercet veszel fel, és megmondja, mely szavak hangzottak rosszul. A felvételt nem tároljuk.'],
    ['Megszakadt a szóbelim értékelése', 'Nem veszett el. Nyisd meg újra az AI szóbeli vizsgáztatót (#/oral), és nyomd meg az „Értékelés most” gombot.'],
    ['Kaphat a szülőm vagy a tanárom összefoglalót?', 'Igen. A Heti jelentés oldal alján (#/report) megadhatod az e-mail címét. Kap egy felkérő levelet, és ha abban elfogadja, minden vasárnap este megy neki az összefoglaló. A levél alján bármikor leiratkozhat.'],
    ['Hogyan foglalok órát tanárhoz?', 'Az Órafoglalásnál (#/booking) választasz tanárt és szabad időpontot.'],
    // forum
    ['Ki látja, amit a fórumra írok?', 'Minden belépett tanuló, de csak a beceneveddel. A teljes nevedet és az e-mail címedet a többiek nem látják. Amit a Kapcsolat oldalon írsz, azt csak mi látjuk.'],
    ['Valaki sértőt írt a fórumon', 'A bejegyzés alatt a „Jelentem” gombbal szólhatsz, az admin megnézi. Az „Elrejtem az írásait” gombbal magad elől el is tüntetheted.'],
    ['Csatolhatok képet vagy fájlt a hibabejelentéshez?', 'Igen. A Kapcsolat oldalon (#/contact) az üzenet alatt a „Kép vagy fájl csatolása” gombbal képet, PDF-et, Word- vagy szövegfájlt küldhetsz, telefonon a „Fotózok” gombbal rögtön le is fényképezheted a hibát. Egyszerre legfeljebb 5 fájl mehet, egyenként 10 MB-ig. Csak te és mi látjuk.'],
    ['Mi az a LON-kezdetű azonosító a levélben?', 'Az üzeneted száma, például LON-1001. A Kapcsolat oldalon (#/contact) az üzeneteid mellett is ott van. Ha ugyanarról írsz újra, elég erre hivatkoznod.'],
    ['Nem kérek levelet a fórumról', 'A Kapcsolat oldal alján (#/contact) kikapcsolhatod.'],
];
