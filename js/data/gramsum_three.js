// was cooking, had cooked vagy cooked? Visszatekintes a befejezett multnal: mindharom mondatban hazaer Anna, es egyetlen kerdes dont.
// Ebbol keszul a szoveg es a hang (gramsum.js), a rajz (threeart.js) es a megallo harom valasztos feladata (gramsum_practice.js).
import { shuffle } from '../util.js';
import { pickFresh } from '../freshtasks.js';

// place: hol van a fozes Anna erkezesehez kepest
export const THREE = {
    title: 'Vagy was cooking? Nézzünk vissza!',
    ask: 'Amikor Anna hazaért, hol tartott a főzés?',
    event: 'Anna hazaért',
    rows: [
        { place: 'during', en: 'I was cooking.', hu: 'közben: éppen főztem', say: '{When Anna came home, I was cooking.} Éppen benne voltam, még folyt. Ezért {was}, és az ige végén -ing.' },
        { place: 'before', en: 'I had cooked.', hu: 'előtte: már kész volt', say: '{When Anna came home, I had cooked.} Már kész volt, mire belépett. Ezért {had}.' },
        { place: 'after', en: 'I cooked.', hu: 'utána: akkor kezdtem', say: '{When Anna came home, I cooked.} Belépett, és csak utána kezdtem neki. Ezért sima múlt.' },
    ],
};
// big: a nagy tabla rajzot kap (jelek: "=", "=0", "=1", "=2"), a kicsi rovid sorokat
export function threeLine(big) {
    const Mark = (big_, small) => `[[b:${big ? big_ : small}]] `;
    return `${big ? '' : '[[clr]]'}${Mark('=', 'Anna hazaért:')}Most nézzünk vissza egy kicsit, mert ezt a hármat könnyű összekeverni! Mindegyikben hazaér Anna. A kérdés mindig ugyanaz: hol tartott akkor a főzés? `
        + THREE.rows.map((r, n) => Mark('=' + n, `*${r.en.slice(2, -1)}*, ${r.hu.split(':')[0]}`) + r.say).join(' ');
}

// [angol eleje, [was + -ing, had + 3. alak, sima mult] es a harom magyar mondat ugyanebben a sorrendben]
const STORIES = [
    ['When Anna came home,', ['I was cleaning the kitchen.', 'I had cleaned the kitchen.', 'I cleaned the kitchen.'],
        ['Amikor Anna hazaért, éppen a konyhát takarítottam.', 'Mire Anna hazaért, már kitakarítottam a konyhát.', 'Anna hazaért, és utána kitakarítottam a konyhát.']],
    ['When the boss came in,', ['I was writing the report.', 'I had written the report.', 'I wrote the report.'],
        ['Amikor a főnök bejött, éppen a jelentést írtam.', 'Mire a főnök bejött, már megírtam a jelentést.', 'A főnök bejött, és utána megírtam a jelentést.']],
    ['When the guests arrived,', ['we were making the cake.', 'we had made the cake.', 'we made the cake.'],
        ['Amikor a vendégek megjöttek, éppen a tortát készítettük.', 'Mire a vendégek megjöttek, már elkészítettük a tortát.', 'A vendégek megjöttek, és utána elkészítettük a tortát.']],
    ['When you called,', ['I was washing the car.', 'I had washed the car.', 'I washed the car.'],
        ['Amikor hívtál, éppen az autót mostam.', 'Mire hívtál, már lemostam az autót.', 'Felhívtál, és utána lemostam az autót.']],
];
const WHY = ['Akkor éppen folyt, ezért {was}, és az ige végén -ing.', 'Akkor már kész volt, ezért {had}, és a harmadik alak.', 'Csak utána történt, ezért sima múlt.'];
export function threeTask() {
    const { start, endings, asks, n } = pickFresh(STORIES.flatMap(([start, endings, asks]) => [0, 1, 2].map(n => ({ start, endings, asks, n }))), x => x.asks[x.n]);
    const Whole = (x) => `${start} ${x}`;
    return { another: threeTask, kind: 'pick', key: 'perf-past', ask: asks[n], good: Whole(endings[n]), why: WHY[n], options: shuffle(endings.map(Whole)), mistake: () => 'three' };
}
