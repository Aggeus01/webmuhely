// for vagy since: ket szo ugyanarra, hogy miota tart valami. A for egy szakasz, a since egy pont az idovonalon.
// Itt van a magyarazat (a "have been + -ing" soranal), a rajz jelei ("%for", "%since", js/tenseboard.js) es a megallo feladatai.
import { shuffle } from '../util.js';
import { pickFresh } from '../freshtasks.js';

export const SPAN = 'Mióta? Erre két szó van. A {for} után az jön, mennyi ideje tart: {for three days.} Ez egy szakasz az idővonalon. A {since} után az jön, mikor kezdődött: {since Monday.} Ez egy pont. Kapaszkodó: ha oda tudok bökni a naptárban, {since}. Ha számolom, {for}. A {have} mindkettőnél azért kell, mert akkor kezdődött, és most is tart.';
export const SPAN_CARE = 'Vigyázz, a {for} lezárt múlttal is jó! {I lived there for three years.} Három évig laktam ott, de már nem lakom ott.';
export const drawSpan = (text) => text.replace('{for three days.}', '[[b:%for]]{for three days.}').replace('{since Monday.}', '[[b:%since]]{since Monday.}');

const WHY = { for: 'Meg tudod számolni, mennyi: ez egy szakasz, ezért {for}. A {have} pedig azért kell, mert még most is tart.', since: 'Oda tudsz bökni a naptárban: ez egy pont, a kezdete. Ezért {since}. A {have} pedig azért kell, mert azóta is tart.' };
// a hiba neve: span-<a jo szo>
export const SPAN_MISTAKES = {
    'span-for': ['*for* + mennyi ideje', 'Itt azt mondom, mennyi ideje tart. Meg tudod számolni, tehát ez egy szakasz: {for three years.} A {since} után a kezdete jönne: {since 2023.}'],
    'span-since': ['*since* + mikortól', 'Itt azt mondom, mikor kezdődött. Oda tudsz bökni a naptárban, tehát ez egy pont: {since Monday.} A {for} után az jönne, mennyi ideje tart: {for three days.}'],
    'span-order': ['ki + have been + -ing + *mióta*', 'A végére kerül, hogy mióta tart: {I have been waiting for two hours.} Előtte ugyanaz a sor áll, mint eddig: ki, {have been,} és az ige -ing végződéssel.'],
};
// [magyar, angol eleje, for vagy since, mi jon utana]
const LIST = [
    ['Három éve élek itt.', 'I have been living here', 'for', 'three years'], ['Hétfő óta tanulok.', 'I have been studying', 'since', 'Monday'],
    ['Két órája várok.', 'I have been waiting', 'for', 'two hours'], ['Dél óta esik.', 'It has been raining', 'since', 'noon'],
    ['Tíz perce telefonál.', 'She has been talking on the phone', 'for', 'ten minutes'], ['Reggel óta takarítunk.', 'We have been cleaning', 'since', 'this morning'],
    ['Öt éve dolgozom itt.', 'I have been working here', 'for', 'five years'], ['Január óta itt dolgozik.', 'She has been working here', 'since', 'January'],
    ['Egy hónapja tanulunk angolul.', 'We have been learning English', 'for', 'a month'], ['2020 óta itt élnek.', 'They have been living here', 'since', '2020'],
    ['Hosszú ideje várnak.', 'They have been waiting', 'for', 'a long time'], ['Gyerekkorom óta zongorázom.', 'I have been playing the piano', 'since', 'my childhood'],
];
const Other = (word) => (word === 'for' ? 'since' : 'for');
const Task = (kind, build) => function Make(entry) { const [ask, start, word, time] = pickFresh(LIST, x => kind + x[0]); return { kind, key: entry.key, why: WHY[word], another: () => Make(entry), ...build(ask, start, word, time) }; };
export const spanPick = Task('pick', (hu, start, word, time) => ({ label: 'Szakasz vagy pont? Melyik illik ide?', ask: `${start} … ${time}.`, askLang: 'en', good: word, options: shuffle(['for', 'since']), mistake: () => `span-${word}` }));
export const spanOrder = Task('order', (hu, start, word, time) => {
    const words = [...start.split(' '), word, time];
    return { ask: hu, good: `${words.join(' ')}.`, words, tiles: shuffle([...words, Other(word)]), mistake: (said) => (said.includes(Other(word)) ? `span-${word}` : 'span-order') };
});
