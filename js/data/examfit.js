// Miben ter el egymastol a het vizsga (#/which). Csak olyan adat van itt, amit a vizsgakozpont leirasaban
// vagy (ahol jeloltuk) friss osszehasonlitasban ellenoriztunk. Ha valtozik egy vizsga, itt kell atirni, az AI is innen dolgozik.
//   grammar: kulon nyelvtan-szokincs resz a vizsgan | rule: sikerhatar (total: osszesen, min: reszenkent)
//   dict: hol hasznalhato szotar; dictOne: csak egynyelvu | hear: hanyszor hallhato a felvetel | pair: parban folyik a szobeli
//   prep: felkeszulesi ido a szobeli elott, perc (hear es prep szintenkent is lehet: { B2: 10 }, ami hianyzik, azt nem tudjuk; olvasas: atLevel) | letters: a ket iras hossza szoban | weights: a reszek sulya az osszpontszamban
//   mocks: van hozza sajat probavizsgank | abroad: csak annak ajanljuk, akinek kulfoldre (is) kell
export const CHECKED = '2026. december';

const EQUAL = { reading: 1, writing: 1, listening: 1, speaking: 1 };

export const EXAM_FACTS = [
    { id: 'LanguageCert', rule: { total: 50, min: 50 }, grammar: false, dict: ['reading', 'writing', 'listening'], dictOne: true, hear: 2, pair: false, prep: 0, mocks: true, weights: EQUAL,
        letters: { B1: '70–100 és 100–120', B2: '100–150 és 150–200', C1: '150–200 és 250–300' },
        about: 'Nincs külön nyelvtani teszt. Minden részből 50% kell, és ennyi elég is.',
        source: 'https://www.languagecert.hu/files/LanguageCert/LanguageCert_nyelvvizsga_leirasa.pdf' },
    { id: 'telc', rule: { total: 60, min: 40 }, grammar: true, dict: [], hear: { B2: 1, C1: 1 }, pair: true, prep: { B1: 20, B2: 20 }, mocks: false,
        weights: { reading: 75, use: 30, writing: 75, listening: 75, speaking: 75 },
        letters: { B2: 'legalább 150 és legalább 80' },
        about: 'Külön nyelvtan és szókincs rész van benne. B2-n rövidebb levelet is elfogad, szótár viszont nincs.',
        source: 'https://telc.hu/wp-content/uploads/2022/09/Vizsgaszabalyzat-2022-09-13.pdf' },
    { id: 'ECL', rule: { total: 60, min: 40 }, grammar: false, dict: ['writing'], hear: 2, pair: true, prep: 0, mocks: true, weights: EQUAL,
        letters: { B1: 'kb. 100 és 100', B2: 'kb. 150 és 150', C1: 'kb. 200 és 200' },
        about: 'Nincs nyelvtani teszt és fordítás. Két egyforma hosszú írás, páros szóbeli.',
        source: 'https://ecl.hu/proba/' },
    { id: 'Origó', rule: { total: 60, min: 40 }, grammar: false, dict: ['reading', 'writing'], hear: 2, pair: false, prep: 0, mocks: true, weights: EQUAL,
        letters: { B1: '90–120 és 60–90', B2: '170–220 és 100–130', C1: '220–250 és 120–150' },
        about: 'Az egynyelvű vizsgán négy készség van, a kétnyelvűn közvetítés is. A szóbelin egyedül vagy.',
        source: 'https://www.onyc.hu/wp-content/uploads/2025/06/Vizsgaszabalyzat-vegleges.pdf' },
    { id: 'BME', rule: { total: 60, min: 40 }, grammar: false, dict: ['writing'], hear: 2, pair: false, prep: 0, mocks: true, weights: EQUAL,
        letters: { B1: '90–110 és 80–90', B2: '170–200 és 120–140', C1: '250–300 és 120–140' },
        about: 'Az egynyelvű vizsgán nincs nyelvtani teszt, de van szavas szövegkiegészítés. A szóbelin egyedül vagy.',
        source: 'http://bmenyelvvizsga.bme.hu/letoltes/mf/angol_1ny_b2_mintafuzet.pdf' },
    { id: 'Euroexam', rule: { total: 60, min: 40 }, grammar: false, dict: ['reading', 'writing', 'listening'], hear: 2, pair: null, prep: { B2: 10 }, mocks: false, weights: EQUAL,
        letters: { B2: 'kb. 150 és 150' },
        about: 'Nincs nyelvtani teszt. Szinte végig használhatsz nyomtatott szótárat, csak a hanganyag alatt nem.',
        source: 'https://www.euroexam.org/hu/vizsgainfok/hungary/vizsgareszek-es-feladatok-vizsgan/angol/B2' },
    { id: 'Cambridge', rule: { total: 60, min: 0 }, grammar: true, dict: [], hear: 2, pair: true, prep: 0, mocks: true, abroad: true,
        weights: { reading: 1, use: 1, writing: 1, listening: 1, speaking: 1 },
        letters: { B1: 'kb. 100 és 100', B2: '140–190 és 140–190', C1: '220–260 és 220–260' },
        about: 'Világszerte ismert vizsga, sok nyelvtani és szókincses feladattal. A díját itthon nem lehet visszaigényelni.',
        source: 'https://britishcouncil.hu/en/english/adults/cambridge-preparation/important-update' },
];
export const factsOf = (id) => EXAM_FACTS.find(e => e.id === id);

export const atLevel = (value, level) => (value && typeof value === 'object' ? value[level] : value);

export const FIT_SKILLS = ['use', 'reading', 'writing', 'listening', 'speaking'];
export const FIT_NAMES = { use: 'Nyelvtan', reading: 'Olvasás', writing: 'Írás', listening: 'Hallás', speaking: 'Beszéd' };

// az onismereti kerdesek: [mezo, kerdes, [[ertek, felirat], ...]]
const EASE = [['jo', 'Jól megy'], ['kozepes', 'Közepes'], ['nehez', 'Nehéz']];
export const FIT_QUESTIONS = [
    ['use', 'Kitöltős nyelvtani feladat', EASE],
    ['reading', 'Hosszabb angol szöveg megértése', EASE],
    ['writing', 'Egy 150 szavas levél megírása', EASE],
    ['listening', 'Beszélgetés megértése felvételről', EASE],
    ['speaking', 'Pár perc beszéd angolul', EASE],
    ['dict', 'Segít, ha szótárazhatsz írás közben?', [['igen', 'Sokat'], ['nem', 'Nem igazán']]],
    ['partner', 'Kivel beszélgetnél a szóbelin?', [['par', 'Vizsgatárssal'], ['egyedul', 'Csak a vizsgáztatóval'], ['mindegy', 'Mindegy']]],
    ['abroad', 'Hova kell a vizsga?', [['itthon', 'Itthonra'], ['kulfold', 'Külföldre is']]],
];

// hol lehet az egyes keszsegeket merni es gyakorolni az oldalon
export const FIT_PRACTICE = {
    use: ['#/gram', 'Nyelvtani gyakorlás'], reading: ['#/exams', 'Vizsgaolvasás'], writing: ['#/essay', 'Levél javítása ponttal'],
    listening: ['#/listening', 'Hallás gyakorlása'], speaking: ['#/oral', 'AI szóbeli vizsgáztató'],
};
