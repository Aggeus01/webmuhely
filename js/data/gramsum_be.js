// A szenvedo es a muveltetes levezetese abbol, amit a diak mar tud: a dolog helye valtozik, es mindig kiderul, melyik szo miert kerul oda.
// be: a be eppen hasznalt alakja; steps: [amit a tablara ir, amit mond]; pair: a mar ismert cselekvo mondat, a szenvedo parja, es a ketto osszevetese
import { withNotes } from './gramsum_notes.js';

export const BE_FORMS = ['is', 'was', 'be', 'being', 'been'];
export const DERIVE = {
    'pass-pres': { be: 'is', steps: [['Dinner is cold.', 'Miért kell az {is?} Ezt már tudod: {Dinner is cold.} A vacsora hideg. Ha azt mondom, valami milyen, az angolban kell a létige.'],
        ['Dinner is cooked.', 'A {cooked} itt ugyanilyen, azt mondja, milyen lett: megfőzött. Ezért kell elé az {is.} Kapaszkodó: {be} nélkül hiányzik a van. Mostantól csak a {be} változik, a {cooked} marad.']],
        pair: ['I cook dinner.', 'Dinner is cooked.', 'Nézd, hova került a {dinner!} A tárgyból alany lett, hátulról előre jött. Ennyi a varázslat! Az elsőben én főzök, a másodikban a vacsorával csinálják.'] },
    'pass-past': { be: 'was', steps: [['is → was', 'Az időt mindig az első segítő szó mutatja. Elmúlt, ezért {is} helyett {was.} A {cooked} marad, mert akkor is megfőzött volt.']],
        pair: ['I cooked dinner.', 'Dinner was cooked.', 'Megint csak előre jött a {dinner.} Az elsőben kimondom, hogy én főztem, a másodikban nem mondom ki, ki volt.'] },
    'pass-will': { be: 'be', steps: [['will + be', 'Miért {be,} és miért nem {is?} Mert a {will} már megmutatta, hogy ez a jövő. Utána elég a szótári alak, és az {is} szótári alakja {be.}']],
        pair: ['I will cook dinner.', 'Dinner will be cooked.', 'Az elsőben én fogok főzni. A másodikban csak az látszik, hogy lesz vacsora.'] },
    'pass-contpres': { be: 'being', steps: [
        ['szenvedő: be + cooked', 'Honnan jön a {being?} Rakjuk össze abból, amit már tudsz! A szenvedőhöz {be} és {cooked} kell.'],
        ['éppen folyik: be + -ing', 'Ami éppen folyik, annak a közepén vagyunk, ahhoz is {be} kell, és -ing.'],
        ['be + -ing = being', 'Most mindkettő kell egyszerre. Ezért a szenvedő {be} kapja meg az -ing végződést, és így lesz belőle {being.} Ritkán látod, mert a {be} többnyire nem kap -ing végződést. Egy kérdés dönt: ez csak így van, vagy most történik? {I am tired.} Fáradt vagyok, ez csak így van. {Dinner is being cooked.} Éppen főzik, ez most történik.'],
        ['is + being + cooked', 'Elé pedig odakerül az {is,} mert valamelyik szónak az időt is mutatnia kell. A végén pedig ott a {cooked,} mert vele csinálják.']],
        pair: ['I am cooking dinner.', 'Dinner is being cooked.', 'Mindkettő most folyik. Az elsőben én főzök, a másodikban nem mondom ki, ki főz.'] },
    'pass-contpast': { be: 'being', steps: [['was + being + cooked', 'A {being} marad, mert akkor is éppen folyt a dolog. Csak az {is} helyére kerül {was.}']],
        pair: ['I was cooking when Anna came home.', 'Dinner was being cooked when Anna came home.', 'Nagyon hasonlít a kettő, és ez nem véletlen: ugyanaz a helyzet, éppen folyt a főzés, amikor Anna hazaért. Az elsőben kimondom, hogy én főztem. A másodikban a vacsora áll elöl, és nem mondom ki, ki főzte.'] },
    'pass-perfpres': { be: 'been', steps: [['has + been + cooked', 'Miért {been?} A {has} azt mondja, hogy ez már megvan, és utána harmadik alak jön. A {be} harmadik alakja {been.} Elhagyni nem lehet: {Dinner has cooked,} ez azt jelentené, hogy a vacsora főzött valamit.']],
        pair: ['I have cooked dinner.', 'Dinner has been cooked.', 'Mindkettő azt mondja, hogy kész a vacsora. A másodikban csak nem mondom ki, ki főzte meg.'] },
    'pass-perfpast': { be: 'been', steps: [['had + been + cooked', 'Az időt az első segítő szó mutatja, ezért csak az változik. A {been} és a {cooked} marad, mert a vacsora akkorra megfőzött lett.']],
        pair: ['I had cooked dinner when Anna came home.', 'Dinner had been cooked when Anna came home.', 'Mire Anna hazaért, mindkét mondatban kész volt a vacsora. A másodikban nem mondom ki, ki főzte.'] },
    'pass-perfwill': { be: 'been', steps: [['will + have + been + cooked', 'Nézd a láncot! A {will} a jövő, utána szótári alak jön: {have.} Jó, de a {have} azt mondja, hogy addigra megvan, és utána harmadik alak kell. Ezért jön még egy szó: {been.} Ez pedig azért kell, mert a vacsorával csinálják: {cooked.} Mindig csak hozzáteszel egyet, és mindegyiknek megvan a dolga.']],
        pair: ['I will have cooked dinner by six.', 'Dinner will have been cooked by six.', 'Hatra mindkét mondatban kész lesz a vacsora. A másodikban nem mondom ki, ki főzi meg. Most nézz végig a sorokon! A {dinner} és a {cooked} mindenhol ugyanaz, csak a {be} változott. Ugyanazok az idők, mint a 12 igeidőnél, és ennyi volt az egész. Néhány alakot kihagytunk, például {will be being cooked,} mert alig használja őket valaki.'] },
    'pass-must': { be: 'be', steps: [['must + be + cooked', 'A {must} már megmondta, hogy kell, ezért utána elég a szótári alak: {be.} A {be} pedig azért kell, mert a vacsora megfőzött lesz, nem ő főz. Ugyanígy: {Tickets can be bought.} A jegy megvett lesz, nem ő vesz.']],
        pair: ['I must cook dinner.', 'Dinner must be cooked.', 'Az elsőben nekem kell főznöm. A másodikban csak az fontos, hogy meg legyen főzve.'] },
    'caus-pres': { steps: [], pair: ['I have cooked dinner.', 'I have dinner cooked.', 'Megfőztem, megfőzetem. Ugyanaz a négy szó, csak a {dinner} úszott át középre. Miért? Ha a {have} után rögtön a {cooked} jön, én végeztem el. Ha a {dinner} kerül közéjük, azt intézem el, hogy a vacsora megfőzött legyen. Tehát más csinálja. Egyszerűen csak helyet cserélt a két szó, és ettől más lett a jelentés.'] },
    'caus-past': { steps: [], pair: ['I had cooked dinner by six.', 'I had dinner cooked by six.', 'Hatra megfőztem, hatra megfőzettem. Megint csak a {dinner} helye más. Középen áll, tehát más főzött.'] },
    'caus-will': { steps: [['will + have', 'A {will} már megmutatta a jövőt, ezért utána a szótári alak jön: {have.}']], pair: ['I will have cooked dinner by six.', 'I will have dinner cooked by six.', 'Az elsőben hatra én leszek kész a főzéssel. A másodikban elintézem, hogy hatra más megfőzze.'] },
    'caus-contpres': { steps: [
        ['I cook → I am cooking', 'Miért {having?} Ezt már tudod: ha valami éppen folyik, {be} és -ing kell, és az -ing arra kerül, amit éppen csinálok. {I am cooking.} Éppen főzök.'],
        ['I have → I am having', 'Itt nem főzök, hanem elintézem, és ezt a {have} mondja. Ezért most az kapja az -ing végződést: {having.} A {cooked} marad, mert azt mondja, milyen lesz a vacsora: megfőzött. Vigyázz, a {have} többnyire nem kap -ing végződést! Egy kérdés dönt: ez csak így van, vagy most történik? {I have a car.} Van egy autóm, ez csak így van. {I am having dinner cooked.} Éppen főzetem a vacsorát, ez most történik.']],
        pair: ['I have dinner cooked.', 'I am having dinner cooked.', 'Az elsőben szoktam intézni, a másodikban éppen most intézem.'] },
    'caus-perfpres': { steps: [['have + have → have had', 'Miért {had?} Az első {have} azt mondja, hogy ez már megvan. Utána harmadik alak jön, és a {have} harmadik alakja {had.} Ez a második azt jelenti, hogy elintéztem.']], pair: ['I have cut my hair.', 'I have had my hair cut.', 'Az elsőben a saját hajamat vágtam le, otthon, ollóval. A másodikban fodrásznál voltam. A {my hair} középre került, és bejött a {had,} vagyis hogy elintéztem.'] },
    'caus-should': { steps: [['should + have', 'Miért {have,} és nem {had?} A {should} már megmondta, hogy kellene, ezért utána elég a szótári alak.']], pair: ['You should test your eyes.', 'You should have your eyes tested.', 'Az elsőben neked kellene megvizsgálnod. A másodikban csak elintézed, az orvos vizsgál. Ezért kerül a {your eyes} középre.'] },
    'caus-person': { steps: [], pair: ['The mechanic checked the car.', 'I had the mechanic check the car.', 'A szerelő mindkettőben dolgozik. A másodikban én intéztem el, ezért én állok elöl. Az időt már a {had} mutatja, ezért a {check} szótári alakban marad.'] },
    'pass-given': { be: 'was', steps: [['I + was + given', 'Miért kell a {was?} {I gave,} ez azt jelentené, hogy én adtam. Itt velem történt valami, én kaptam. Ezért kell a létige, és mert elmúlt, {was.}']],
        pair: ['They gave me a present.', 'I was given a present.', 'Az elsőben ők állnak elöl, akik adták. A másodikban én, aki kaptam.'] },
};
// a mondat azon szava, amivel tortenik valami: [elotte, a szo, utana]; a cselekvo mondat vegerol a szenvedo elejere kerul
// ha nem ez a szo mozog, akkor * jeloli: You *have* cooked.
export function objectOf(sentence) {
    if (sentence.includes('*')) return sentence.split('*');
    const [, before, object, after] = sentence.match(/^(.*?)(\bdinner|\bmy hair|\byour eyes|\bthe mechanic|\bme\b|^I(?= was given)|$)(.*)$/i);
    return object ? [before, object, after] : ['', before, after];
}
// a 12 igeido utan, a szenvedo elott: a hely adja az uj jelentest (a felhasznalo gondolatmenete)
const SWAPS = [
    ['You *have* cooked.', 'Megfőzted.', '*Have* you cooked?', 'A {have} előre került, és máris kérdés lett.'],
    ['I have cooked dinner.', 'Megfőztem a vacsorát.', 'I have dinner cooked.', 'A {dinner} középre került, és már mással csináltatom.'],
    ['I cooked dinner.', 'Vacsorát főztem.', 'Dinner was cooked.', 'A {dinner} az elejére került, és már vele történik valami.'],
];
export function placeLine(big) {
    const Say = (en) => `{${en.replace(/\*/g, '')}}`, Board = (mark, en, clear) => (big ? `[[b:^${mark}${en}]]` : `${clear ? '[[clr]]' : ''}[[b:${en}]]`);
    return `${big ? '[[b:^place]]' : ''}Most, hogy tudod a 12 igeidőt, mutatok valamit! A magyar ragot tesz a szó végére: a kutya, a kutyát. Ezért nálunk szabadabb a szórend. Az angol főnéven nincs ilyen rag, ezért ott a hely mondja meg, ki csinálja, és mivel történik. ${SWAPS.map(([a, hu, b, what]) => `${Board('<', a, true)} ${Say(a)} ${hu} ${Board('>', b)} ${Say(b)} ${what}`).join(' ')} A szenvedőnél a csere mellé kell még a {be} és a harmadik alak, mindjárt megmutatom, miért. De a lényeg ugyanaz: ugyanazok a szavak, csak más helyen! [[clr]]`;
}
const CHAINED = /^pass-(?!given)/;   // ezeknel a lanc nyilai is felkerulnek a sor fole
// big: a nagy tablan kulon hasabba irja, felul a be alakjaival ("^" kezdetu sorok, "<" es ">": a mondat es a parja, js/tenseboard.js)
// row: a sor mondata; ami ezen kivul angolul elhangzik, az is a tablara kerul
export function deriveLine(key, big, row = '') {
    const d = DERIVE[key];
    if (!d) return '';
    const Board = (text, first) => (big ? `[[b:^${text}]]` : `${first ? '[[clr]]' : ''}[[b:${text.replace(/^[<>]/, '')}]]`);
    const [active, passive, compare] = d.pair;
    return ` ${big ? `[[b:^be:${d.be || ''}]]${CHAINED.test(key) ? '[[b:>>]]' : ''}` : ''}${d.steps.map(([board, text], n) => `${Board(board, !n)} ${big ? withNotes(text, `${row} ${board}`, true) : text}`).join(' ')} ${Board('<' + active, true)} Ezt már ismered: {${active}} ${Board('>' + passive)} Alatta a párja: {${passive}} ${big ? withNotes(compare, `${row} ${active} ${passive}`, true) : compare}`;
}
