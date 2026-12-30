// A will utan mindig szotari alak all: a szabaly szovege (a sima jovo cellajanal mondja el a tanar) es a megallo feladata hozza.
import { shuffle } from '../util.js';
import { pickFresh } from '../freshtasks.js';

export const BARE = { title: 'Mi az a szótári alak?', board: 'will → *szótári alak*',
    text: 'Mi az a szótári alak? Az ige úgy, ahogy a szótárban találod, végződés nélkül: {cook, go.} A {will} mindig ezt kéri maga után. Rendhagyó igénél sem lehet ott más: a {go, went, gone} közül csak az első jó: {I will go home.} Haza fogok menni. És -ed végződést sem kaphat. '
        + 'Ez egy szabály, ezt meg kell jegyezned. Azért fontos, mert a tanulók rendszeresen elfelejtik. De ne félj, segítek! A későbbi nyelvtanok is erre a szabályra épülnek: {I will be cooking.} {I will have cooked.} A {will} után ott is szótári alak áll: {be, have.} Figyelj csak, meglátod, hogy ez is egyszerű, csak most látszik bonyolultnak!' };

export const BARE_MISTAKES = {
    'future-bare': ['will + *go*, nem went, nem gone', 'A {will} már megmutatta, hogy ez a jövő, ezért utána mindig szótári alak áll. Se múlt idejű, se harmadik alak, se -ed nem lehet ott: {I will go home.}'],
};
// [magyar, a mondat az ige helyen ___, szotari alak, a ket rossz alak]
const LIST = [
    ['Haza fogok menni.', 'I will ___ home.', 'go', ['went', 'gone']], ['Írok neked egy levelet.', 'I will ___ you a letter.', 'write', ['wrote', 'written']],
    ['Otthon fogunk enni.', 'We will ___ at home.', 'eat', ['ate', 'eaten']], ['Holnap látni fogod Annát.', 'You will ___ Anna tomorrow.', 'see', ['saw', 'seen']],
    ['Este felhívlak.', 'I will ___ you tonight.', 'call', ['called', 'calling']], ['Busszal fogunk jönni.', 'We will ___ by bus.', 'come', ['came', 'coming']],
    ['Adok neked egy kulcsot.', 'I will ___ you a key.', 'give', ['gave', 'given']], ['Anna segíteni fog nekünk.', 'Anna will ___ us.', 'help', ['helped', 'helps']],
    ['Vonattal megy majd.', 'She will ___ the train.', 'take', ['took', 'takes']], ['Holnap beszélek vele.', 'I will ___ to him tomorrow.', 'speak', ['spoke', 'spoken']],
];
export function barePick(entry) {
    const [ask, frame, verb, wrong] = pickFresh(LIST, x => x[0]), Fill = (word) => frame.replace('___', word);
    return { kind: 'pick', key: entry.key, label: 'Melyik alak állhat a will után?', ask, good: Fill(verb), why: `A {will} után mindig szótári alak áll: {${verb}.} Ahogy a szótárban találod.`, options: shuffle([verb, ...wrong].map(Fill)), mistake: () => 'future-bare', another: () => barePick(entry) };
}
