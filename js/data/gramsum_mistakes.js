// Tipikus hibak a Nyelvtan roviden gyakorlo megalloin: ha felismerheto, mit rontott el a diak, a tanar pont azt irja fel es mondja el.
// A tobbi ful hibai: gramsum_wrong.js. Egy hiba: [amit a tablara ir, amit mond]. A {…} resz angol, magyar toldalek ne tapadjon hozza (ebbol keszul a hang is).
import { verbForms } from './equation.js';
import { SIGNS } from './gramsum_signs.js';
import { SWAPPED } from './gramsum_order.js';
import { FUTURE_MISTAKES } from './gramsum_future.js';
import { BASIC_MISTAKES } from './gramsum_basics.js';
import { BARE_MISTAKES } from './gramsum_bare.js';
import { SPAN_MISTAKES } from './gramsum_span.js';
import { withNotes } from './gramsum_notes.js';
import { WRONG } from './gramsum_wrong.js';
import { KINDS, kindMistake } from './gramsum_ten.js';
import { TABLES, sentence, walkOf } from './gramsum.js';
import { capitalize } from '../util.js';

const CELLS = TABLES.flatMap(walkOf), KIND_IDS = Object.keys(KINDS);
const The = (name) => (/^[aáeéiíoóöőuúüű]/i.test(name) ? 'Az ' : 'A ') + name;
// a jo mondat, amit a diak a masik jelentese miatt valasztott rosszul
const otherMeaning = ({ cell: c }) => ['', `Ez is helyes mondat, csak mást jelent: ${c.no[3]} Ide ez kell: {${c.yes[0]}}`];
const wrongOrder = ({ cell: c }) => [`*${c.parts.map(p => p.x).join(' + ')}*`, `A szavak jók, csak a sorrend más. Nézd, így épül fel: {${sentence(c)}} Ugyanebben a sorrendben kell most is.`];

export const MISTAKES = {
    'will-have': ['will + *have*', 'A {will} már megmutatta, hogy ez a jövő, ezért utána elég a szótári alak: {will have.} Akkor is, ha ő csinálja: {She will have.} A {has} és a {had} itt nem jó.'],
    'will-be': ['will + *be*', 'A {will} már megmutatta, hogy ez a jövő, ezért utána elég a szótári alak. Az {am, is, are, was} szótári alakja {be:} {will be.}'],
    'will-verb': ['will + *clean*', 'A {will} már megmutatta, hogy ez a jövő, az igének ezt nem kell újra mutatnia. Szótári alakban marad: {will clean, will write.}'],
    three: ['*was* -ing, *had*, -ed', 'Kérdezd meg: akkor hol tartott a dolog? Éppen folyt: {was cleaning.} Már kész volt: {had cleaned.} Csak utána történt: {cleaned.}'],
    'have-third': ['have + *cleaned, written*', 'A {have} azt mondja, hogy megvan, a harmadik alak pedig azt, hogy elkészítve. Ezért kell ide {cleaned, written.} A {had} után is így van.'],
    'have-been': ['have + *been*', 'A {have} után harmadik alak jön, mert azt mondom, hogy ebből már megvan valamennyi. A {be} harmadik alakja {been.}'],
    'be-ing': ['be + clean + *-ing*', 'A {be} azt mondja, hogy benne vagyok valamiben. Hogy miben, azt az -ing mutatja: {cleaning, writing.}'],
    'need-be': ['*be* + cleaning', 'Az -ing csak azt mondja, miben vagyok benne. Hogy benne vagyok, ahhoz kell a létige is: {We are cleaning.}'],
    order: ['ki + segédigék + ige', 'A szavak jók, csak a sorrend más. Előbb az, hogy ki, aztán a segédigék, aztán az ige, és a végén a többi.'],
    subject: ['*We* clean', 'Az angol mondat azzal kezdődik, hogy ki csinálja.'],
    'simple-pres': ['We *clean*', 'Ez szokás, minden szombaton így van. Ilyenkor sima ige kell, segédige nélkül.'],
    'simple-past': ['clean + *-ed*', 'Tegnap volt, és már vége. Ilyenkor az ige múlt idejű: {cleaned, wrote.}'],
    'simple-will': ['*will* + clean', 'Holnap lesz, ezért az ige elé kell a {will}.'],
    'cont-pres': ['*are* + cleaning', 'Most éppen folyik. Ehhez {am} vagy {are} kell, és az ige végére -ing.'],
    'cont-past': ['*were* + cleaning', 'Akkor éppen folyt. Ehhez {was} vagy {were} kell, és az ige végére -ing.'],
    'cont-will': ['*will be* + cleaning', 'Akkor éppen folyni fog. Ehhez {will be} kell, és az ige végére -ing.'],
    'perf-pres': ['*have* + cleaned', 'Most van kész, ezért {have} kell, és a harmadik alak.'],
    'perf-past': ['*had* + cleaned', 'Akkor már kész volt, ezért {had} kell, és a harmadik alak.'],
    'perf-will': ['*will have* + cleaned', 'Holnap hatra lesz kész, ezért {will have} kell, és a harmadik alak.'],
    'pc-pres': ['*have been* + cleaning', 'Két órája kezdődött, és még most is tart. Ehhez {have been} kell, és az ige végére -ing.'],
    'pc-past': ['*had been* + cleaning', 'Akkor már két órája tartott. Ehhez {had been} kell, és az ige végére -ing.'],
    'pc-will': ['*will have been* + cleaning', 'Akkor már két órája tartani fog. Ehhez {will have been} kell, és az ige végére -ing.'],
    // az idohatarozos feladatok: when-<igeido>
    ...Object.fromEntries(Object.entries(SIGNS).map(([key, { words, why }]) => [`when-${key}`, [`*${words.join(', ')}*`, why]])),
    // a cellak feladatai: a tipikus hiba, a masik jelentes es a rossz sorrend
    ...Object.fromEntries(Object.entries(WRONG).map(([key, line]) => [`wrong-${key}`, line])),
    ...Object.fromEntries(CELLS.flatMap(w => [[`meaning-${w.key}`, otherMeaning(w)], [`order-${w.key}`, wrongOrder(w)]])),
    ...SWAPPED,
    ...SPAN_MISTAKES,
    ...FUTURE_MISTAKES,
    ...BARE_MISTAKES,
    ...BASIC_MISTAKES,
    // Keveres: mas szerkezetet valasztott; elobb az, hogy a valasztott mikor kellene, aztan, hogy ide mi kell es miert
    ...Object.fromEntries(KIND_IDS.flatMap(good => KIND_IDS.filter(k => k !== good).map(chosen => [kindMistake(good, chosen),
        [KINDS[good].board, `${The(KINDS[chosen].name)} akkor kellene, ${KINDS[chosen].when}. Ide más kell: ${KINDS[good].name}. ${KINDS[good].rule}`]]))),
};
export const MISTAKE_LINES = Object.values(MISTAKES).map(([board, text]) => `[[clr]]${board ? `[[b:${board}]] ` : ''}${withNotes(text, board)}`);
export const mistakeNo = (id) => Object.keys(MISTAKES).indexOf(id);

const HAVE = ['have', 'has', 'had'], BE = ['be', 'am', 'is', 'are', 'was', 'were', 'been'];
// a 12 igeido egy mondata: words = amit a diak osszerakott, right = a jo sorrend, s = a keresett mondat a motor formajaban
export function mistakeOf(words, right, s) {
    const said = words.map(w => w.toLowerCase()), good = right.map(w => w.toLowerCase()), verb = verbForms(s.v), forms = Object.values(verb);
    const After = (list) => { const at = said.findIndex(w => list.includes(w)); return at < 0 ? '' : said[at + 1] || ''; };
    if ([...said].sort().join() === [...good].sort().join()) return 'order';
    const will = After(['will']), have = After(HAVE), be = After(BE), ing = said.indexOf(verb.ing);
    if (['has', 'had'].includes(will)) return 'will-have';
    if (BE.includes(will) && will !== 'be') return 'will-be';
    if (forms.includes(will) && will !== verb.base) return 'will-verb';
    if (forms.includes(have) && have !== verb.pp) return 'have-third';
    if (BE.includes(have) && have !== 'been') return 'have-been';
    if (forms.includes(be) && be !== verb.ing) return 'be-ing';
    if (ing > 0 && !BE.includes(said[ing - 1])) return 'need-be';
    if (said[0] !== good[0]) return 'subject';
    return `${s.a}-${s.t}`;     // a szavak osszeillenek, csak masik igeido lett belole
}
