// Alapszabalyok, amelyeket a magyar anyanyelvu diak rendszeresen elront. Annal a cellanal hangzanak el, ahol eloszor kellenek; ami mindenhez kell, az a legelsonel.
// Kulcs: a cella; ertek: [{ title: a lenyilo sor a lapon, open: mar nyitva van, board: a tabla cimsora, text: amit a tanar mond }]. A {…} resz angol, magyar toldalek ne tapadjon hozza.
import { shuffle } from '../util.js';
import { pickFresh } from '../freshtasks.js';

const BASICS = {
    'simple-pres': [
        { title: 'Miért nem maradhat el az I és az it?', board: '*I* like *it*.', text: 'Egy alapszabály az elejére! Magyarul elég egyetlen szó: szeretem. A végéből kiderül, hogy én szeretem, és az is, hogy azt. Az angol ige vége ezt nem árulja el, ezért mindkettőt külön ki kell mondani: {I like it.} Szeretem. Az elejére akkor is kell valami, ha senki sem csinálja: {It is late.} Késő van.' },
        { title: 'Hova nem kell am?', board: 'I *agree*, itt nincs am', text: 'Még egy alapszabály: {am} csak oda kerül, ahol dolga van. {I agree.} Egyetértek. Itt már van ige, ezért nem kell elé {am.} Mikor kell? Ha nincs más ige: {I am tired.} Fáradt vagyok. És akkor, ha éppen benne vagyok valamiben: {I am cooking.} Éppen főzök. A szenvedőnél majd újra találkozunk vele.' },
    ],
    'simple-past': [
        { title: 'Hogyan ejtem az -ed végződést?', board: 'cook*ed*: kukt, want*ed*: vontid', text: 'Hogyan mondom ki az -ed végződést? Leírva hosszú, kimondva rövid: {cooked.} Úgy hangzik, hogy kukt. Az e betűt nem ejtjük. Külön szótag csak a t és a d után lesz belőle, mert másképp nem lehetne kimondani: {wanted.} Úgy hangzik, hogy vontid. Jegyezd meg, mert így hallás után is felismered a múlt időt!' },
    ],
    'cont-will': [
        { title: 'Mi lesz a be szóból?', open: true, board: 'be: am, is, are → was, were → *been*', text: 'Nézzük meg egyben, mi minden lesz a {be} szóból! Most: {am, is, are.} Régen: {was, were.} A {will} után marad {be.} És van még egy alakja: {been.} Ez a {have} után áll. Hamarosan így találkozol vele: {I have been cooking.} A {have} miatt lesz belőle {been,} a {been} pedig ugyanúgy -ing alakot hoz, mint az {am.}' },
    ],
    'perf-pres': [
        { title: 'He’s: is vagy has?', board: 'he’s + -ing: *is*, he’s + 3. alak: *has*', text: 'A {he’s} két dolgot is rejthet. Mindig a következő szó árulja el, melyiket. Ha -ing jön utána, akkor {is:} {He’s going home.} Éppen hazamegy. Ha harmadik alak jön, akkor itt {has:} {He’s gone home.} Már hazament. Ugyanilyen a {she’s} és az {it’s.}' },
    ],
};
export const basicsOf = (key) => BASICS[key] || [];
export const BASIC_KEYS = Object.keys(BASICS);

export const BASIC_MISTAKES = {
    'base-subject': ['*I* like *it*.', 'Az angol ige vége nem árulja el, ki csinálja, és azt sem, hogy mit. Ezért ki kell mondani mindkettőt: {I like it.} Ha senki sem csinálja, akkor is kell az elejére {it.}'],
    'base-am': ['I *agree*', 'Ebben a mondatban már van ige, ezért nem kell elé {am} vagy {is.} Csak akkor kell, ha nincs más ige: {I am tired.} Vagy ha éppen folyik: {I am cooking.}'],
    'base-ed': ['-ted, -ded: *id*', 'Az -ed csak a t és a d után külön szótag: {wanted, needed.} Minden más ige után egyetlen hang: {cooked, cleaned.}'],
    'base-has': ['he’s + *-ing* vagy *3. alak*', 'Nézd meg a következő szót! Ha -ing jön utána, akkor {is.} Ha harmadik alak, akkor itt {has.}'],
};
const HAS = { label: 'Mit rövidít az ’s?', askLang: 'en', why: 'A következő szó árulja el: -ing előtt {is,} harmadik alak előtt itt {has.}' };
const ED = { label: 'Hogyan ejted?', askLang: 'en', optionLang: 'hu', why: 'Külön szótag csak a t és a d után lesz belőle, mindenhol máshol egyetlen hang.' };
const BEEN = { why: 'A {have} után harmadik alak jön. A {be} harmadik alakja {been,} és ez hozza az -ing alakot.' };
const SUBJECT = { why: 'Az angolban ki kell mondani azt is, ki csinálja, és azt is, hogy mit.' };
const NO_AM = { why: 'Itt már van ige, ezért nem kell elé {am} vagy {is.}' };
// [cella, hiba, a kerdes szovegei, amit kerdezek, jo valasz, rossz valasz]
const LIST = [
    ['simple-pres', 'base-subject', SUBJECT, 'Ismerem ezt a filmet, és szeretem.', 'I know this film and I like it.', 'I know this film and I like.'],
    ['simple-pres', 'base-subject', SUBJECT, 'Hol a kulcsom? Nem találom.', 'Where is my key? I can’t find it.', 'Where is my key? I can’t find.'],
    ['simple-pres', 'base-subject', SUBJECT, 'Késő van, menjünk!', 'It is late, let’s go!', 'Is late, let’s go!'],
    ['simple-pres', 'base-subject', SUBJECT, 'Hideg van itt.', 'It is cold here.', 'Is cold here.'],
    ['simple-pres', 'base-am', NO_AM, 'Egyetértek veled.', 'I agree with you.', 'I am agree with you.'],
    ['simple-pres', 'base-am', NO_AM, 'Londonban élek.', 'I live in London.', 'I am live in London.'],
    ['simple-pres', 'base-am', NO_AM, 'Minden nap dolgozunk.', 'We work every day.', 'We are work every day.'],
    ['simple-pres', 'base-am', NO_AM, 'Értem a kérdést.', 'I understand the question.', 'I am understand the question.'],
    ['simple-past', 'base-ed', ED, 'worked', 'vörkt', 'vörkid'],
    ['simple-past', 'base-ed', ED, 'needed', 'nídid', 'nídd'],
    ['simple-past', 'base-ed', ED, 'watched', 'vocst', 'vocsid'],
    ['simple-past', 'base-ed', ED, 'started', 'sztártid', 'sztártt'],
    ['pc-pres', 'have-been', BEEN, 'Már két órája főzök.', 'I have been cooking for two hours.', 'I have be cooking for two hours.'],
    ['pc-pres', 'have-been', BEEN, 'Már két órája tanulunk.', 'We have been studying for two hours.', 'We have were studying for two hours.'],
    ['pc-pres', 'have-been', BEEN, 'Már két órája várnak.', 'They have been waiting for two hours.', 'They have be waiting for two hours.'],
    ['pc-pres', 'have-been', BEEN, 'Már két órája dolgozom.', 'I have been working for two hours.', 'I have was working for two hours.'],
    ['perf-pres', 'base-has', HAS, 'She’s left the office.', 'She has left the office.', 'She is left the office.'],
    ['perf-pres', 'base-has', HAS, 'He’s cooking dinner.', 'He is cooking dinner.', 'He has cooking dinner.'],
    ['perf-pres', 'base-has', HAS, 'It’s stopped raining.', 'It has stopped raining.', 'It is stopped raining.'],
    ['perf-pres', 'base-has', HAS, 'Anna’s waiting for you.', 'Anna is waiting for you.', 'Anna has waiting for you.'],
];
function Task(list) {
    const [key, mistake, texts, ask, good, bad] = pickFresh(list, x => x[3]);
    return { kind: 'pick', key, ask, good, ...texts, options: shuffle([good, bad]), mistake: () => mistake, another: () => Task(LIST.filter(x => x[1] === mistake)) };
}
// egy feladat a resz alapszabalyaibol; mindig az jon, amelyik meg nem volt
export function basicTasks(entries) {
    const list = LIST.filter(([key]) => entries.some(e => e.key === key));
    return list.length ? [Task(list)] : [];
}
