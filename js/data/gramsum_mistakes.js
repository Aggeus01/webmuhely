// Tipikus hibak a Nyelvtan roviden gyakorlo megalloin: ha felismerheto, mit rontott el a diak, a tanar pont azt irja fel es mondja el.
// Egy hiba: [amit a tablara ir, amit mond]. A {…} resz angol, magyar toldalek ne tapadjon hozza (ebbol keszul a hang is).
import { verbForms } from './equation.js';

export const MISTAKES = {
    'will-have': ['will + *have*', 'A {will} után mindig szótári alak áll. Ezért {will have} a jó, akkor is, ha ő csinálja: {She will have.} A {has} és a {had} itt nem jó.'],
    'will-be': ['will + *be*', 'A {will} után mindig szótári alak áll. Ezért {will be} a jó, és nem {am}, {is}, {are} vagy {was}.'],
    'will-verb': ['will + *clean*', 'A {will} után mindig szótári alak áll: {will clean, will write.} Nem kerül a végére se -s, se -ed, se -ing.'],
    three: ['*was* -ing, *had*, -ed', 'Kérdezd meg: akkor hol tartott a dolog? Éppen folyt: {was cleaning.} Már kész volt: {had cleaned.} Csak utána történt: {cleaned.}'],
    modal: ['would, should + *help*', 'Segédige után mindig szótári alak áll. Ugyanígy van a {will, would, can, could, may, might, must, should} után is.'],
    'have-third': ['have + *cleaned, written*', 'A {have} után a harmadik alak kell: {cleaned, written.} A {had} után is.'],
    'have-been': ['have + *been*', 'A {have} után a harmadik alak kell, és a {be} harmadik alakja {been}.'],
    'be-ing': ['be + clean + *-ing*', 'Ha ott a {be}, az ige végére -ing kell: {cleaning, writing.}'],
    'need-be': ['*be* + cleaning', 'Az -ing magában kevés. Elé kell a {be} is, például így: {We are cleaning.}'],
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
};
export const MISTAKE_LINES = Object.values(MISTAKES).map(([board, text]) => `[[clr]][[b:${board}]] ${text}`);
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
// a tobbi ful rossz valaszai: segedige utan nem szotari alak
export const mistakeIn = (sentence) => (/(\b(will|would|can|could|may|might|must|shall|should)|[’']ll) (has|had|brought|told|\w+ed)\b/.test(sentence) ? 'modal' : '');
