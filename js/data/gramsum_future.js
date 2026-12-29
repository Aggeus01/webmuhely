// will vagy going to: a jovo ket, egyforma szintu alakja egymas alatt, a sima jovo cellajanal. Egy kerdes dont: most dontottem, vagy mar terveztem?
// Itt van a magyarazat, a tabla sorai ("&0"–"&3", js/tenseboard.js) es a megallo feladatai.
import { shuffle } from '../util.js';
import { pickFresh } from '../freshtasks.js';

export const FUTURE_TITLE = 'will vagy going to?';
// mikor kell, a mondat (*piros*), amit a tanar hozzatesz
export const FUTURE = [
    { when: 'látom, hogy nem bírod: most döntöttem', en: 'I*’ll* help you!', say: 'Látom, hogy nem bírod egyedül, és ebben a pillanatban döntök: segítek.' },
    { when: 'tegnap megbeszéltük: már terv', en: 'I*’m going to* help Anna on Saturday.', say: 'Ezt már tegnap megbeszéltük Annával, tehát terv. Miért így mondom? A {going to} szó szerint azt jelenti, hogy megyek felé. Ott van benne a {be} és az -ing, vagyis már úton vagyok a terv felé. A {will} mögött nincs ilyen előzmény.' },
    { when: 'szerintem így lesz', en: 'It *will* be fine.', say: 'Ha megjósolok valamit, ugyanez a különbség. Ez csak a véleményem.' },
    { when: 'már látszik a jele', en: 'It*’s going to* rain.', say: 'Itt már ott a fekete felhő az égen.' },
];
const Plain = (en) => en.replace(/\*/g, '');
export function futureLine(big) {
    return ` Figyelj, a jövőre két alak van! Egyforma szinten állnak, mégsem mindegy, melyiket mondod. Az dönt, mi volt előtte. ${FUTURE.map((row, n) => `${big ? `[[b:&${n}]]` : `${n % 2 ? '' : '[[clr]]'}[[b:${Plain(row.en)}]]`} {${Plain(row.en)}} ${row.say}`).join(' ')} Beszédben a {will} szóval is megértenek, ne félj tőle! De mást hallanak ki belőle, és a vizsgán ez számíthat.`;
}

export const FUTURE_MISTAKES = {
    'future-will': ['most döntöttem: *will*', 'Ez most, ebben a pillanatban dőlt el. Ilyenkor {will} kell: {I’ll help you.} A {going to} azt jelentené, hogy már előre tervezted.'],
    'future-going': ['már terveztem: *going to*', 'Ez már el van tervezve, vagy már látszik a jele. Ilyenkor {going to} kell: {I’m going to cook tonight.} A {will} azt jelentené, hogy most jutott eszedbe.'],
    'future-order': ['*I’ll* cook, *I’m going to* cook', 'A szavak sorrendje: ki, aztán {will} vagy {be going to,} aztán az ige szótári alakban, és a végén a többi. {I’m going to cook tonight.}'],
};
// [magyar helyzet, melyik kell, a mondat will-lel, a mondat going to-val]
const LIST = [
    ['Nincs tej? Akkor leszaladok a boltba!', 'will', 'I’ll run to the shop!', 'I’m going to run to the shop!'],
    ['Látom, hogy nem bírod egyedül. Segítek!', 'will', 'I’ll help you!', 'I’m going to help you!'],
    ['Tegnap megbeszéltük Annával. Szombaton segítek neki költözni.', 'going', 'I’ll help Anna move on Saturday.', 'I’m going to help Anna move on Saturday.'],
    ['Nehéz a táskád? Majd én viszem!', 'will', 'I’ll carry your bag!', 'I’m going to carry your bag!'],
    ['Fázol? Becsukom az ablakot!', 'will', 'I’ll close the window!', 'I’m going to close the window!'],
    ['Jaj, elfelejtettem Annát! Rögtön felhívom.', 'will', 'I’ll call her right now.', 'I’m going to call her right now.'],
    ['Pincér! Döntöttem: a halat kérem.', 'will', 'I’ll have the fish, please.', 'I’m going to have the fish, please.'],
    ['Már megvettem a jegyet. Nyáron Rómába utazom.', 'going', 'I’ll travel to Rome this summer.', 'I’m going to travel to Rome this summer.'],
    ['Már kiválasztottuk a színt. Szombaton kifestjük a konyhát.', 'going', 'We’ll paint the kitchen on Saturday.', 'We’re going to paint the kitchen on Saturday.'],
    ['Már be is vásároltam. Ma este halat főzök.', 'going', 'I’ll cook fish tonight.', 'I’m going to cook fish tonight.'],
    ['Nézd azt a fekete felhőt! Mindjárt esni fog.', 'going', 'It will rain.', 'It’s going to rain.'],
    ['Már jelentkeztem a tanfolyamra. Ősszel angolt fogok tanulni.', 'going', 'I’ll study English this autumn.', 'I’m going to study English this autumn.'],
];
const WHY = { will: 'Most döntötted el, ezért {will}. Az ige szótári alakban marad.', going: 'Már előre megvolt a terv, vagy már látszik a jele, ezért {going to}. Utána az ige szótári alakban áll.' };
const Task = (kind, build) => function Make(entry) {
    const [ask, which, will, going] = pickFresh(LIST, x => x[0]), good = which === 'will' ? will : going, bad = which === 'will' ? going : will;
    return { kind, key: entry.key, ask, good, why: WHY[which], another: () => Make(entry), ...build(which, good, bad) };
};
export const futurePick = Task('pick', (which, good, bad) => ({ label: 'Most döntöttem, vagy már terveztem?', options: shuffle([good, bad]), mistake: () => `future-${which}` }));
export const futureOrder = Task('order', (which, good, bad) => {
    const Split = (en) => en.replace(/[.!]$/, '').split(' '), words = Split(good), extra = Split(bad).filter(w => !words.includes(w));
    return { words, tiles: shuffle([...words, ...extra]), mistake: (said) => (said.some(w => extra.includes(w)) ? `future-${which}` : 'future-order') };
});
