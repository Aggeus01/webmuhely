// Nyelvtani szavak, amelyeket egy kezdo nem biztos, hogy ismer. A lapon pontozott alahuzassal latszanak, koppintasra megjelenik a jelentesuk,
// es ha van hova, egy gomb is, amely odavisz. Egy sor: [mire illik, cim, magyarazat, [cim a lapon, felirat, funkcio] vagy semmi]
export const TERMS = [
    [/rendhagyó( ig\p{L}*)?/iu, 'Rendhagyó ige', 'Olyan ige, amely nem -ed végződést kap, hanem saját alakja van: {go, went, gone.} Ezeket meg kell tanulni.', ['#/verbs', 'Megnézem a listát', 'verbs']],
    [/(harmadik|3\.) alak\p{L}*/iu, 'Harmadik alak', 'Minden igének három alakja van. A harmadik áll a {have} után: {go, went, gone.} A legtöbb igénél ez egyszerűen -ed: {cook, cooked, cooked.}', ['#/verbs', 'Megnézem a listát', 'verbs']],
    [/(szótári |alap)alak\p{L}*/iu, 'Szótári alak', 'Az ige úgy, ahogy a szótárban találod, végződés nélkül: {cook, go, be.}'],
    [/segédig\p{L}*|segítő( szó\p{L}*|\p{L}*)/iu, 'Segítő szó', 'Kis szó az ige mellett. Az időt, a kérdést vagy a tagadást mutatja: {do, am, have, will, can.}'],
    [/létig\p{L}*/iu, 'Létige', 'A {be,} magyarul: lenni. Az alakjai: {am, is, are, was, were, been.}', ['#/course/be', 'Megnézem a leckét', 'course']],
    [/elöljáró\p{L}*/iu, 'Elöljáró', 'Kis szó a dolog neve előtt. Magyarul többnyire rag van helyette: {in the car,} az autóban.', ['#/summary/prepl', 'Megnézem']],
    [/névelő\p{L}*/iu, 'Névelő', 'Magyarul: egy, a, az. Angolul: {a, an, the.}', ['#/summary/art', 'Megnézem']],
    [/főn[eé]v\p{L}*/iu, 'Főnév', 'Valakinek vagy valaminek a neve: ház, autó, Anna.'],
    [/melléknév\p{L}*|melléknev\p{L}*/iu, 'Melléknév', 'Azt mondja meg, milyen valami: jó, gyors, drága.'],
    [/középfok\p{L}*/iu, 'Középfok', 'Magyarul -abb, -ebb: gyorsabb, drágább. Angolul: {faster, more expensive.}', ['#/summary/compa', 'Megnézem']],
    [/szenvedő\p{L}*/iu, 'Szenvedő', 'Nem ő csinálja, hanem vele csinálják: {My car was stolen.} Ellopták az autómat.', ['#/summary/pass-pres', 'Megnézem']],
    [/műveltet\p{L}*/iu, 'Műveltetés', 'Nem én csinálom, hanem mással csináltatom: {I had my car repaired.} Megjavíttattam az autómat.', ['#/summary/caus-pres', 'Megnézem']],
    [/alany\p{L}*/iu, 'Alany', 'Aki vagy ami csinálja: {Anna sleeps.} Anna alszik.', ['#/summary/alwhat', 'Megnézem']],
    [/tárgy\p{L}*/iu, 'Tárgy', 'Akit vagy amit: {I drink coffee.} Kávét iszom.', ['#/summary/alwhat', 'Megnézem']],
    [/bővítmény\p{L}*/iu, 'Bővítmény', 'Ami még a mondathoz tartozik, például hol, mikor, hogyan: {at home, every day.}', ['#/summary/alwhat', 'Megnézem']],
];
// a kesz html-ben minden szakszo elso elofordulasat gombba teszi; a szakszavak magyarok, igy az angol <em> reszeket nem erinti
export const markTerms = (html) => TERMS.reduce((text, [pattern], n) => text.replace(new RegExp(`(?<![\\p{L}\\d-])(?:${pattern.source})`, 'iu'), (word) => `<button type="button" class="gs-term" data-term="${n}">${word}</button>`), html);
