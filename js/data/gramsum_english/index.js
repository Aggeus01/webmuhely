// Nyelvtan roviden: a tanar angol magyarazata, mondatonkent a magyar melle allitva, fulenkent egy fajlban. Csak akkor toltodik le, ha a diak angolra kapcsol.
// Kulcs: a magyar mondat, ahogy a tanar mondja (talkLine), ertek: ugyanaz angolul. Igy barmelyik mondatnal at lehet valtani, a tabla rajza kozos, a felirat alatt ott a magyar jelentes.
// Hogyan: egyszeru szavakkal, de szep, teljes mondatokkal; ugyanazt mondja el, mint a magyar, nem kevesebbet. Ami csak egy angol pelda magyar forditasa, ott '' all: angolul kimarad.
// Ha a magyar szoveg valtozik, a parjat is at kell irni (a teszt szol: tests/angol-magyarazat.test.mjs), utana a hang: python tools/lecke-hang.py en-sum-<ful>
const PARTS = {
    szerk: () => import('./structure.js'), alap: () => import('./start.js'), ido: () => import('./tenses.js'), pass: () => import('./passive.js'), caus: () => import('./causative.js'), ha: () => import('./conditionals.js'),
    kulon: () => import('./special.js'),
    par: () => import('./pairs.js'), mondat: () => import('./builders.js'), b2: () => import('./b2.js'), c1: () => import('./c1.js'), keveres: () => import('./mix.js'),
    megallo: () => import('./stops.js'),    // amit a tanar a gyakorlasnal mond
};
export const ENGLISH_PARTS = Object.keys(PARTS);
const text = new Map(), words = {}, loaded = new Set();
// egy vagy tobb ful angol szovege; ami mar megvan vagy nincs, azzal nem var
export const loadEnglish = (...ids) => Promise.all(ids.filter(id => PARTS[id] && !loaded.has(id)).map(async (id) => {
    const part = await PARTS[id]();
    Object.entries(part.TEXT).forEach(([hu, en]) => text.set(hu, en));
    Object.assign(words, part.WORDS);
    loaded.add(id);
}));
// az angol parja: undefined = meg nincs megirva, '' = angolul nem kell kulon kimondani
export const englishOf = (hungarian) => text.get(hungarian);
export const englishWords = (key) => words[key] || {};
