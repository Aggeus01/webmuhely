// A teljes hosszusagu probavizsgak szerkezete vizsgankent es szintenkent, a vizsgakozpontok nyilvanos leirasai alapjan.
// Resz: id: [keszseg, alap feladattipus, perc, kerdesek szama, szoszam (tol, ig), irasnal: elvart terjedelem (tol, ig)]
// Forrasok: ecl.hu/proba, onyc.hu (Origó MONO osszefoglalo tablazat; ott "n" = leutes), bmenyelvvizsga.bme.hu egynyelvu mintafuzetek,
// languagecert.hu vizsgaleiras + iESOL kezikonyv, cambridgeenglish.org exam format oldalak.
const R = (kind, min, n, w) => ({ skill: 'reading', kind, min, n, w });
const L = (kind, min, n, w) => ({ skill: 'listening', kind, min, n, w });
const U = (kind, min, n, w) => ({ skill: 'use', kind, min, n, w });
const W = (min, len) => ({ skill: 'writing', kind: 'text', min, len });
const S = (min) => ({ skill: 'speaking', kind: 'speak', min });

export const FORMATS = {
    'ECL A2': { r1: R('pick', 17, 10), r2: R('choice', 18, 10), w1: W(17, [45, 60]), w2: W(18, [45, 60]), l1: L('choice', 10, 10), l2: L('gap', 10, 10), s: S(15) },
    'ECL B1': { r1: R('pick', 17, 10), r2: R('gap', 18, 10), w1: W(20, [90, 115]), w2: W(20, [90, 115]), l1: L('choice', 12, 10), l2: L('gap', 13, 10), s: S(18) },
    'ECL B2': { r1: R('pick', 22, 10), r2: R('gap', 23, 10), w1: W(30, [140, 170]), w2: W(30, [140, 170]), l1: L('choice', 14, 10), l2: L('gap', 14, 10), s: S(18) },
    'ECL C1': { r1: R('pick', 22, 10), r2: R('gap', 23, 10), w1: W(37, [190, 220]), w2: W(38, [190, 220]), l1: L('choice', 17, 10), l2: L('gap', 18, 10), s: S(18) },

    'LanguageCert A1': { l1: L('choice', 5, 7), l2: L('choice', 5, 7), l3: L('choice', 5, 6), l4: L('gap', 5, 6), r1: R('choice', 12, 6), r2: R('pick', 12, 6), r3: R('pick', 13, 7), r4: R('choice', 13, 7), w1: W(15, [30, 50]), w2: W(15, [30, 50]), s: S(6) },
    'LanguageCert A2': { l1: L('choice', 5, 7), l2: L('choice', 5, 7), l3: L('choice', 5, 6), l4: L('gap', 5, 6), r1: R('choice', 12, 6), r2: R('pick', 12, 6), r3: R('pick', 13, 7), r4: R('choice', 13, 7), w1: W(15, [30, 50]), w2: W(15, [30, 50]), s: S(9) },
    'LanguageCert B1': { l1: L('choice', 6, 7), l2: L('choice', 8, 6), l3: L('gap', 8, 7), l4: L('choice', 8, 6), r1: R('choice', 15, 5), r2: R('pick', 17, 6), r3: R('pick', 18, 7), r4: R('gap', 20, 8), w1: W(25, [70, 100]), w2: W(35, [100, 120]), s: S(12) },
    'LanguageCert B2': { l1: L('choice', 6, 7), l2: L('choice', 8, 6), l3: L('gap', 8, 7), l4: L('choice', 8, 6), r1: R('choice', 16, 6), r2: R('pick', 17, 6), r3: R('pick', 17, 7), r4: R('gap', 20, 7), w1: W(25, [100, 150]), w2: W(35, [150, 200]), s: S(13) },
    'LanguageCert C1': { l1: L('choice', 7, 6), l2: L('choice', 10, 6), l3: L('gap', 11, 7), l4: L('choice', 12, 7), r1: R('choice', 18, 5), r2: R('pick', 20, 6), r3: R('pick', 20, 7), r4: R('gap', 22, 8), w1: W(35, [150, 200]), w2: W(45, [250, 300]), s: S(15) },

    // egynyelvu (MONO) valtozat; az olvasas hossza leutesben adott, ezt szamoltuk at szavakra
    'Origó B1': { r1: R('gap', 25, 15, [230, 290]), r2: R('pick', 10, 5, [240, 380]), r3: R('pick', 10, 5, [135, 180]), w1: W(27, [90, 120]), w2: W(18, [60, 90]), l1: L('gap', 10, 10, [230, 380]), l2: L('gap', 11, 10, [230, 380]), l3: L('choice', 9, 5, [230, 380]), s: S(10) },
    'Origó B2': { r1: R('gap', 35, 15, [330, 410]), r2: R('pick', 20, 10, [250, 350]), w1: W(40, [170, 220]), w2: W(25, [100, 130]), l1: L('gap', 10, 10, [350, 520]), l2: L('gap', 11, 10, [350, 520]), l3: L('choice', 9, 5, [350, 520]), s: S(15) },
    'Origó C1': { r1: R('gap', 45, 15, [470, 560]), r2: R('pick', 25, 10, [300, 350]), w1: W(50, [220, 250]), w2: W(30, [120, 150]), l1: L('gap', 12, 10, [430, 560]), l2: L('gap', 12, 10, [430, 560]), l3: L('choice', 11, 5, [430, 560]), s: S(20) },

    // egynyelvu valtozat
    'BME B1': { r1: R('pick', 18, 5, [250, 420]), r2: R('gap', 27, 10, [320, 450]), w1: W(33, [90, 110]), w2: W(27, [80, 90]), l1: L('gap', 12, 10, [220, 320]), l2: L('choice', 13, 10, [280, 400]), s: S(15) },
    'BME B2': { r1: R('pick', 17, 5, [360, 450]), r2: R('gap', 28, 10, [600, 720]), r3: R('pick', 15, 10, [220, 280]), w1: W(50, [170, 200]), w2: W(40, [120, 140]), l1: L('gap', 12, 10, [280, 380]), l2: L('choice', 13, 10, [380, 500]), s: S(15) },
    'BME C1': { r1: R('pick', 25, 10, [800, 950]), r2: R('gap', 30, 10, [700, 850]), r3: R('gap', 15, 10, [250, 320]), w1: W(60, [250, 300]), w2: W(40, [120, 140]), l1: L('gap', 22, 10, [500, 650]), l2: L('choice', 23, 10, [600, 750]), s: S(20) },

    'Cambridge A2': { r1: R('choice', 7, 6), r2: R('pick', 8, 7), r3: R('choice', 8, 5), r4: U('choice', 6, 6), r5: U('gap', 6, 6), w1: W(10, [25, 45]), w2: W(15, [35, 60]), l1: L('choice', 6, 5), l2: L('gap', 6, 5), l3: L('choice', 6, 5), l4: L('choice', 6, 5), l5: L('pick', 6, 5), s: S(9) },
    'Cambridge B1': { r1: R('choice', 7, 5), r2: R('pick', 9, 5), r3: R('choice', 9, 5), r4: R('pick', 8, 5), r5: U('choice', 6, 6), r6: U('gap', 6, 6), w1: W(22, [90, 115]), w2: W(23, [90, 115]), l1: L('choice', 8, 7), l2: L('choice', 7, 6), l3: L('gap', 7, 6), l4: L('choice', 8, 6), s: S(12) },
    'Cambridge B2': { u1: U('choice', 8, 8, [150, 200]), u2: U('gap', 8, 8, [150, 200]), u3: U('gap', 8, 8, [150, 200]), u4: U('gap', 10, 6), r5: R('choice', 14, 6, [550, 650]), r6: R('pick', 13, 6, [500, 600]), r7: R('pick', 14, 10, [500, 600]), w1: W(40, [140, 190]), w2: W(40, [140, 190]), l1: L('choice', 10, 8), l2: L('gap', 10, 10), l3: L('pick', 8, 5), l4: L('choice', 12, 7), s: S(14) },
    'Cambridge C1': { u1: U('choice', 8, 8, [150, 200]), u2: U('gap', 8, 8, [150, 200]), u3: U('gap', 8, 8, [150, 200]), u4: U('gap', 10, 6), r5: R('choice', 14, 6, [650, 800]), r6: R('pick', 13, 4, [450, 560]), r7: R('pick', 14, 6, [650, 800]), r8: R('pick', 15, 10, [600, 750]), w1: W(45, [220, 260]), w2: W(45, [220, 260]), l1: L('choice', 9, 6), l2: L('gap', 10, 8), l3: L('choice', 9, 6), l4: L('pick', 6, 5), l5: L('pick', 6, 5), s: S(15) },
};

// ahol a leiras a keszseg osszes szovegere ad hosszt (ECL): [olvasas tol, ig, hallas tol, ig]
export const TOTALS = { 'ECL A2': [400, 600, 400, 600], 'ECL B1': [500, 700, 500, 700], 'ECL B2': [800, 1000, 800, 1000], 'ECL C1': [1200, 1300, 1200, 1500],
    'Cambridge B2': [1550, 1850, 1000, 2200], 'Cambridge C1': [2350, 2900, 1200, 2600] };

const MAX3 = ' Röviden válaszolj, angolul, legfeljebb 5 szóval, a szövegben szereplő szavakkal.';
export const TEXTS = {
    'reading choice': ['Reading – feleletválasztós szövegértés', 'Olvasd el a szöveget, és válaszd ki a helyes választ.'],
    'reading choice inline': ['Reading – hiányos rövid szövegek', 'Melyik szó vagy kifejezés illik a helyre?'],
    'reading pick inline': ['Reading – hiányzó részek', 'A szövegből részeket kivettünk. Válaszd ki, melyik illik az egyes helyekre. Van felesleges válasz is.'],
    'reading pick': ['Reading – párosítás', 'Melyik szövegre igaz az állítás? Egy betűt többször is használhatsz.'],
    'reading gap': ['Reading – rövid válaszok', 'Olvasd el a szöveget, és válaszolj a kérdésekre.' + MAX3],
    'reading gap inline': ['Reading – szövegkiegészítés', 'Minden helyre pontosan egy szót írj.'],
    'use choice inline': ['Use of English – feleletválasztós szövegkiegészítés', 'Válaszd ki a helyre illő szót.'],
    'use gap inline': ['Use of English – nyitott szövegkiegészítés', 'Minden helyre pontosan egy szót írj.'],
    'use gap': ['Use of English – átalakítás kulcsszóval', 'Fejezd be a második mondatot úgy, hogy ugyanazt jelentse. A megadott szót változatlanul kell használnod. 3–6 szót írj (B2: 2–5 szót), a kulcsszóval együtt. Az összevont alak (don\'t) két szó.'],
    'listening choice': ['Listening – feleletválasztós', 'Először olvasd el a kérdéseket. Kétszer hallgathatod meg a felvételt.'],
    'listening gap': ['Listening – jegyzet, rövid válaszok', 'Először olvasd el a kérdéseket. Írj be 1–5 szót vagy számot, amit a felvételen hallasz. Kétszer hallgathatod meg.'],
    'listening pick': ['Listening – párosítás', 'Párosítsd a beszélőket az állításokkal. Van felesleges válasz is. Kétszer hallgathatod meg.'],
    'writing text': ['Writing', ''],
    'speaking speak': ['Speaking – szóbeli gyakorlás', 'Válaszolj hangosan, egész mondatokban.'],
};
