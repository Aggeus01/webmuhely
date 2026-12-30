// Mit mond a tanar egy megallonal: minden resznel mast, arrol, amit eppen elmondott. Kulcs: a resz elso cellaja.
// Uj resznel ide is kell egy sor (a teszt szol, ha hianyzik). A hang mappaja: sum-megallo
const STOPS = {
    alwhat: 'Szokjuk meg az {am, is, are} hármast! Minden mondatnál kérdezd meg magadtól: ki az? Egyedül van, vagy többen vannak?',
    alneg: 'Most tagadj és kérdezz! Nem baj, ha elsőre döcög, pár mondat után már magától jön.',
    aldo: 'Jöjjön a {do, does, did!} Két kérdés segít végig: ki az, és van-e más ige a mondatban?',
    polite: 'Három hasznos minta egymás után. Kérsz valamit, elmondod, milyen gyakran csinálod, vagy odaadod valakinek. A szavak helyét figyeld!',
    alwh: 'Most te kérdezel! Döntsd el, mire vagy kíváncsi, és az a szó kerül az elejére. Utána jön pár felszólítás is.',
    'simple-pres': 'Most te jössz, egy kis gyakorlás a sima igéből! Amit más mond el, az mindig könnyűnek tűnik. Itt derül ki, mennyire értetted meg.',
    'cont-pres': 'Most egy kis gyakorlás, ahogy szoktuk, abból, ami éppen folyik. Figyeld, ott van-e a {be} és az -ing!',
    'perf-pres': 'Jöhet a kész van. Három dolgot figyelj: {have}, {had}, {will have}. A többi mindháromban ugyanaz.',
    'pc-pres': 'Itt a leghosszabb sor, de már minden darabját ismered. Lássuk, össze tudod-e rakni!',
    'pass-pres': 'Próbáld ki a szenvedőt! Mindig azt kérdezd: aki elöl áll, az csinálja, vagy vele csinálják?',
    'pass-contpres': 'Ugyanaz a szenvedő, csak most az idő is számít. Nézd meg, még folyik-e, vagy már kész!',
    'pass-must': 'Lássuk a szenvedőt segédigével! A {must} itt is szótári alakot kér, vagyis {be}.',
    'caus-pres': 'Most kiderül, látod-e a különbséget: én csinálom, vagy mással csináltatom.',
    'caus-contpres': 'Nézzük a műveltetést más időkben is! Csak a {have} változik, a vége marad.',
    'caus-person': 'Itt már az is számít, kit kérsz meg rá. Figyelj, hol kell a {to}, és hol nem!',
    if1: 'Nézzük a feltételeseket! Döntsd el, hogy megtörténhet, csak elképzelem, vagy már elmúlt.',
    'going-pres': 'Terv, vagy most jutott eszedbe? Ebből kapsz pár mondatot.',
    'irr-pres': 'Rendhagyó igék következnek. Itt az alakokat tudni kell, úgyhogy lássuk, melyik jut eszedbe!',
    'state-pres': 'Vigyázz, ezek azok az igék, amelyek nem szeretik az -ing végződést!',
    'can-pres': 'Tudok, tudtam, tudni fogok. Nézzük, mindhárom megy-e angolul is!',
    'must-pres': 'Kell, kellett, kelleni fog. Gyakoroljuk egy kicsit ezeket is!',
    tof: 'Kis szavak, nagy bosszúság. Tedd fel a magyar kérdést, és könnyebb lesz választani!',
    domk: 'Két ige, és magyarul sokszor ugyanaz. Lássuk, melyiket választod!',
    art: 'Névelő és mennyiség. Azt nézd meg, tudjuk-e már, melyikről beszélek, és meg lehet-e számolni!',
    willg: 'Két gyors döntés jön: most találtam ki, vagy terv? Én érzem így, vagy szabály?',
    neg: 'Tagadj és kérdezz! Figyeld, mikor kell segítő szó, és mikor nem.',
    embq: 'Udvarias kérdés, rövid válasz, ugye. Ezekből élsz majd egy beszélgetésben, gyakoroljuk!',
    wordo: 'Most mondatokat fűzünk össze. A sorrendre figyelj, a szavakat már ismered.',
    used: 'Régen szoktam, vagy hozzászoktam? Könnyű összekeverni őket, ezért gyakoroljuk külön!',
    there: 'Egyszerűnek látszó szavak jönnek, amelyeken a haladók is elcsúsznak. Próbáld ki magad!',
    posss: 'Kié, melyik, mennyivel jobb? Ebből jön pár mondat.',
    sosuch: 'Melléknév vagy határozó? Nézd meg, mire vonatkozik a szó, és abból kiderül.',
    shave: 'Kellett volna, biztosan az, biztosan az volt. Apró különbségek, most ezeket fogjuk meg.',
    ratherr: 'Három fordulat, amit az angolok naponta használnak. Nézzük, felismered-e őket!',
    mixif: 'Feltételes mondatok más ruhában. Most nem az {if} segít, hanem az értelme.',
    desp: 'Kötőszavak jönnek. Azt figyeld, egész mondat áll-e utána, vagy csak egy főnév!',
    nondef: 'Finom különbségek ezek, a vizsgán mégis pontot érnek. Lássuk, mennyi maradt meg belőlük!',
    never: 'Nyomatékosítunk. Itt a szórend a lényeg, úgyhogy a szavak helyét figyeld!',
    parti: 'Rövidítünk. Gondold végig, ki csinálja, és melyik történt előbb!',
    saidto: 'Hivatalos stílus, a C1 vizsga kedvence. Nézzük meg, mennyire áll már kézre!',
    'mix-order': 'Megmutattam, hogyan rakom sorba. Most te rakod sorba a szavakat, én még segítek.',
    'mix-first': 'Eddig segítettem, most már egyedül próbáld! Először ismerd fel, aztán rakd össze.',
};
export const STOP_LINES = Object.values(STOPS).map(text => `[[b:Most te jössz!]] ${text}`);
export const stopNo = (firstKey) => Object.keys(STOPS).indexOf(firstKey);

// ha nem ment: elobb ujra elmondja az elrontott reszt, aztan mas feladatok jonnek
export const RETRY_LINES = [
    '[[b:Elmondom újra!]] Semmi baj, elmondom újra, és utána más feladatokat kapsz.',
    '[[b:Most te jössz!]] Na, nézzük meg újra! Ezek most más feladatok, de ugyanarról szólnak.',
];
