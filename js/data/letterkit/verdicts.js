// Miből látszik, hogy ez a fajta kell? [melyik feladatmondat mutatja, mi történt, ezt mondja róla a tanár], [melyik mutatja, mit akarok, ezt mondja róla], végül a döntés.
export const DECIDE = {
    complaint: [[1, 'Vettél egy laptopot, és sérült a képernyője.'], [6, 'Ki kell mondanod, mit kérsz a bolttól.'], 'Rossz, amit vettél, és kérsz érte valamit. Ez reklamáció.'],
    help: [[1, 'Foglaltál egy vizsgát, de más lett a dátuma.'], [6, 'Segítségre van szükséged, és ezt csak ők tudják megoldani.'], 'Elakadtál, és más tud segíteni. Ez segítségkérés.'],
    info: [[1, 'Láttál egy tanfolyamot, de hiányzott az ára.'], [5, 'Kérdezni akarsz, mielőtt döntesz.'], 'Még csak kérdezel, nem döntöttél. Ez érdeklődő levél.'],
    booking: [[0, 'Nyaralni mész, és kell hozzá szállás.'], [3, 'Tudod, mit szeretnél lefoglalni, és mikorra.'], 'Tudod, mit kérsz és melyik napra. Ez foglalás.'],
    apply: [[0, 'Láttál egy állást az újságban.'], [4, 'Meg kell mondanod, miért szeretnéd megkapni.'], 'Azt szeretnéd, hogy téged válasszanak. Ez jelentkezés.'],
    thanks: [[1, 'Nagyon kedvesek voltak veled egy szállodában.'], [4, 'Elmondod nekik, mi volt olyan különleges.'], 'Jót tettek veled, és megköszönöd. Ez köszönőlevél.'],
    sorry: [[0, 'Nem voltál ott a vizsgán.'], [5, 'Elmondod, mennyire sajnálod, és mi legyen most.'], 'Vártak rád, és te nem voltál ott. Ilyenkor nem panaszkodsz, hanem bocsánatot kérsz.'],
    invite: [[0, 'Bulit tartasz, és már meséltél róla.'], [4, 'Rá akarod venni, hogy eljöjjön.'], 'Te hívod őt valahová. Ez meghívás.'],
    cancel: [[0, 'Tom hívott meg téged.'], [4, 'Meg kell mondanod neki, miért nem mész.'], 'Hívtak, de nem tudsz menni. Ez lemondás.'],
    advice: [[0, 'Tomnak gondja van a főnökével.'], [5, 'Elmondod, mit tennél a helyében.'], 'Neki van baja, és te mondod meg, mit tennél. Ez tanácsadó levél.'],
    news: [[0, 'Most jöttél haza a nyaralásból.'], [1, 'Tom hallani szeretne róla.'], 'Veled történt valami, és elmeséled. Ez élménybeszámoló.'],
    essay: [[1, 'Van egy kérdés, és két oldala van.'], [6, 'Érvelned kell, és a végén dönteni.'], 'Egy kérdés, két oldal, és a végén a te véleményed. Ez esszé.'],
    article: [[0, 'Egy újság írást keres az olvasóinak.'], [5, 'Kedvet csinálsz hozzá, és tanácsot adsz.'], 'Sok embernek írsz, akik nem ismernek, és fel kell keltened a figyelmüket. Ez cikk.'],
    report: [[1, 'Megnéztél egy helyet, mert kíváncsiak rá, milyen.'], [6, 'Leírod, és megmondod, min változtassanak.'], 'Mások a te leírásod alapján döntenek. Ez beszámoló.'],
    story: [[0, 'Lekésted az utolsó buszt, és ezzel elindult valami.'], [6, 'Elmeséled, mi lett belőle.'], 'Van eleje, van benne baj, és van vége. Ez történet.'],
};
