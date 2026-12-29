// Hallasvizsgak: csak a hallas resz, ugyanugy felepitve, mint az igazi vizsgan (reszek sorrendje, tipusa, kerdesszam).
// Forras: a vizsgakozpontok nyilvanos leirasai, ugyanaz a szerkezet, mint a tools/vizsga-sablonok.mjs fajlban.
// Minden szoveg sajat anyag. Egy resz: [tipus, kerdesek szama, honnan]
//   next   befejezetlen beszelgetesek: melyik mondat folytatja a legjobban
//   short  rovid helyzetek, egy-egy kerdessel;   talks  rovid beszelgetesek, ket-ket kerdessel
//   choice feleletvalasztos egy hosszu felvetelhez;  gap  beiros egy hosszu felvetelhez  (honnan: a vizsgagyakorlo azonositoja xp-ll nelkul)
//   match  ot beszelo es egy lista;   match2  ugyanaz a felvetel, masodik lista
//   a next, short, talks es match szovege a szint fajljaban van (a1.js … c1.js); short-nal a harmadik mezo: hanyadik helyzettol
export const FAMILIES = { LanguageCert: 'lc', ECL: 'ecl', 'Origó': 'origo', BME: 'bme', Cambridge: 'cam' };

export const SETS = {
    LanguageCert: {
        A1: [[['next', 7], ['short', 7], ['talks', 6], ['gap', 6, 'a1-a-new-student']]],
        A2: [[['next', 7], ['short', 7], ['talks', 6], ['gap', 6, 'a2-lost-at-the-airport']]],
        B1: [[['next', 7], ['talks', 6], ['gap', 7, 'b1-night-bus-number-nine'], ['choice', 6, 'b1-a-flat-with-a-history']]],
        B2: [[['next', 7], ['talks', 6], ['gap', 7, 'b2-a-walk-through-the-seed-bank'], ['choice', 6, 'b2-two-sisters-and-a-farm']]],
        C1: [[['next', 6], ['talks', 6], ['gap', 7, 'c1-the-price-of-free'], ['choice', 7, 'c1-an-argument-about-a-statue']]],
    },
    ECL: {
        A2: [[['choice', 10, 'a2-looking-after-a-house'], ['gap', 10, 'a2-the-walking-tour']],
            [['choice', 10, 'a2-a-job-interview'], ['gap', 10, 'a2-lost-at-the-airport']]],
        B1: [[['choice', 10, 'b1-the-woman-who-swims-with-a-letter'], ['gap', 10, 'b1-volunteers-for-the-festival']],
            [['choice', 10, 'b1-learning-to-fall'], ['gap', 10, 'b1-night-bus-number-nine']]],
        B2: [[['choice', 10, 'b2-the-detective-of-lost-paintings'], ['gap', 10, 'b2-a-talk-about-boredom-at-work']],
            [['choice', 10, 'b2-the-judge-who-sings'], ['gap', 10, 'b2-a-walk-through-the-seed-bank']]],
        C1: [[['choice', 10, 'c1-the-interpreter-s-silence'], ['gap', 10, 'c1-a-lecture-on-forgetting']],
            [['choice', 10, 'c1-the-midwife-and-the-undertaker'], ['gap', 10, 'c1-the-price-of-free']]],
    },
    'Origó': {
        B1: [[['gap', 10, 'b1-volunteers-for-the-festival'], ['gap', 10, 'b1-night-bus-number-nine'], ['choice', 5, 'b1-the-bread-that-travels']]],
        B2: [[['gap', 10, 'b2-a-talk-about-boredom-at-work'], ['gap', 10, 'b2-a-walk-through-the-seed-bank'], ['choice', 5, 'b2-why-we-get-lost']]],
        C1: [[['gap', 10, 'c1-a-lecture-on-forgetting'], ['gap', 10, 'c1-the-price-of-free'], ['choice', 5, 'c1-an-argument-about-a-statue']]],
    },
    BME: {
        B1: [[['gap', 10, 'b1-night-bus-number-nine'], ['choice', 10, 'b1-the-woman-who-swims-with-a-letter']],
            [['gap', 10, 'b1-volunteers-for-the-festival'], ['choice', 10, 'b1-learning-to-fall']]],
        B2: [[['gap', 10, 'b2-a-walk-through-the-seed-bank'], ['choice', 10, 'b2-the-detective-of-lost-paintings']],
            [['gap', 10, 'b2-a-talk-about-boredom-at-work'], ['choice', 10, 'b2-the-judge-who-sings']]],
        C1: [[['gap', 10, 'c1-a-lecture-on-forgetting'], ['choice', 10, 'c1-building-for-a-thousand-years']],
            [['gap', 10, 'c1-the-price-of-free'], ['choice', 10, 'c1-the-interpreter-s-silence']]],
    },
    Cambridge: {
        A2: [[['short', 5], ['gap', 5, 'a2-the-walking-tour'], ['choice', 5, 'a2-a-phone-call-from-the-ship'], ['short', 5, 5], ['match', 5]]],
        B1: [[['short', 7], ['short', 6, 7], ['gap', 6, 'b1-volunteers-for-the-festival'], ['choice', 6, 'b1-the-bread-that-travels']]],
        B2: [[['short', 8], ['gap', 10, 'b2-a-talk-about-boredom-at-work'], ['match', 5], ['choice', 7, 'b2-why-we-get-lost']]],
        C1: [[['talks', 6], ['gap', 8, 'c1-a-lecture-on-forgetting'], ['choice', 6, 'c1-building-for-a-thousand-years', 4], ['match', 5], ['match2', 5]]],
    },
};

export const setId = (family, level, n) => `xl-${FAMILIES[family]}-${level.toLowerCase()}-${n}`;
// azonosito -> { id, family, level, n, parts } vagy null
export function setById(id) {
    const m = /^xl-([a-z]+)-([abc][12])-(\d+)$/.exec(String(id));
    const family = m && Object.keys(FAMILIES).find(f => FAMILIES[f] === m[1]);
    const level = m && m[2].toUpperCase(), parts = family && SETS[family][level]?.[m[3] - 1];
    return parts ? { id, family, level, n: Number(m[3]), parts } : null;
}
// egy szint hallasvizsgai vizsgankent: [{ family, sets: [azonositok], parts, questions }]
export function setsOfLevel(level) {
    return Object.keys(SETS).filter(f => SETS[f][level]).map(family => {
        const sets = SETS[family][level];
        return { family, sets: sets.map((_, i) => setId(family, level, i + 1)), parts: sets[0].length, questions: sets[0].reduce((sum, p) => sum + p[1], 0) };
    });
}
