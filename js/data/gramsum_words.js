// Nyelvtan roviden: a tanar idonkent szol, hogy a szavakat a nyelvtan mellett kulon is tanulni kell.
// WORDS_FIRST: az elejen, az elso igeido elott mondja el. WORD_TIPS: nehany resz vegen, az eredmeny alatt; kulcs: a resz elso cellaja.
// WORD_GAMES: a szavas jatekok, amelyeket ajanl (id a features.js-bol), elol a Szokirako. A hang mappaja: sum-megallo
import { withNotes } from './gramsum_notes.js';

const WORDS_FIRST = '[[clr]][[b:Nyelvtan + *szavak*]] Mielőtt belevágunk, egy dolgot őszintén elmondok. Itt megérted, hogyan épül fel egy angol mondat. A szavakat viszont a nyelvtan nem tudja helyetted megtanulni. '
    + 'Azokat közben is tanulni kell, és utána is. [[b:Taktika + *szavak*]] Az olvasott szöveget a vizsgán taktikával is meg lehet fogni, de ahhoz is értened kell belőle valamennyit. '
    + 'Lehet, hogy neked csak egy B2 vizsga a célod. Az is jó ok a tanulásra, csak akkor célzottan azokat a szavakat tanuld, amelyek ahhoz kellenek. [[b:Szavak *játékkal*]] Magolnod nem kell, a szavakat játékkal is gyakorolhatod. Próbáld ki a Szókirakót a Szórakozás menüben! Összekevert betűkből rakod ki az angol szót, így a helyesírása is megmarad. Ott van a Háztömb is, ha építeni szeretsz, és a Szófutár, ha futni. '
    + '[[b:Több szó, *több téma*]] A szavaknak a vizsga után is hasznát veszed. A nyelvtan mellett minél több szót tudsz, annál több témáról tudsz beszélgetni, és annál több mindent tudsz elmagyarázni. És most jöjjön az első mondat!';

export const WORD_GAMES = ['letters', 'blocks', 'runner'];
export const WORD_TIPS = {
    'perf-pres': 'A harmadik alakot az igével együtt tanuld meg! Ma nézz meg pár új igét is, és mondd el velük ugyanezeket a mondatokat!',
    'pass-pres': 'A szerkezet már megvan. Most az a kérdés, hány igét tudsz beletenni. Tanulj meg ma néhány újat, akár a Szókirakóval!',
    'irr-pres': 'Ezeknél nincs kiskapu, az alakokat meg kell tanulni. Naponta öt ige elég, de legyen meg minden nap!',
    domk: 'Ezeket egyben tanuld meg, ne külön szavanként: {make a mistake, do homework.} Így rögtön a jó ige jut eszedbe.',
    embq: 'Ha beszélgetés közben elakadsz, sokszor csak egy szó hiányzik. Játssz naponta tíz percet a Szókirakóval vagy a Háztömbbel, és egyre ritkábban akadsz el!',
    shave: 'B2 szinten már hosszabb szövegeket olvasol. A nyelvtan segít eligazodni bennük, de a szavakat is ismerned kell.',
    saidto: 'A hivatalos szavakat párban érdemes tanulni: {buy} és {purchase}, {help} és {assist.} Az egyik beszédbe való, a másik hivatalos levélbe.',
    'mix-first': 'A nyelvtanon végigértél, szép munka! A szavakat viszont a vizsga után se hagyd abba! Minél többet tudsz, annál több témáról tudsz beszélgetni.',
};
export const WORD_LINES = [WORDS_FIRST, ...Object.values(WORD_TIPS).map(text => `[[clr]][[b:És a *szavak*?]] ${withNotes(text)}`)];
export const wordTipNo = (firstKey) => 1 + Object.keys(WORD_TIPS).indexOf(firstKey);
