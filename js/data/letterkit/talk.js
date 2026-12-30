// Amit a rajzolt tanár a levél mellett elmond: miért így épül fel a levél, mit cserélünk benne, és miért.
// Egy lépés: { h: cím, row: melyik sort emeli ki a levélen (0: megszólítás), lines: a mellette látszó levél, who: más megszólítás, pairs: hivatalos és baráti párok, links: [név, cím], say: [bekezdések], build: bekezdésenként mi kerül a lapra }.
// A feladat szövege: task: a mondatai, from: melyik mondat van kiemelve, at: bekezdésenként melyik; hunt: a fontos szavak most kerülnek elő.
// A {…} részeket angolul mondja. A hang kulcsa a szövegből készül (talkparse.js): átírás után a tools/lecke-hang.py-t újra kell futtatni.
import { shortStep } from './short.js';
import { isLetter, letterType } from './letters.js';
import { QUESTIONS } from './slips.js';
import { WALKS } from './walks.js';
import { DECIDE } from './verdicts.js';
import { explainRow } from './teach/index.js';
import { ABOUT, tooLong } from './teach/about.js';
import { DECIDE_LINES } from './decide.js';
import { CONNECT_LINES } from './connect.js';
import { talkLines } from './lines.js';
import { capitalize } from '../../util.js';
export { talkLines };

const BYE = {
    unknown: ['Az elköszönés a megszólítás párja. Nem tudtad a nevét, ezért {Yours faithfully}.', 'Ha ezt a kettőt eltéveszted, a levél hangjára kapsz kevesebb pontot.'],
    named: ['Az elköszönés a megszólítás párja. Néven szólítottad, ezért {Yours sincerely}.', 'Ha ezt a kettőt eltéveszted, a levél hangjára kapsz kevesebb pontot.'],
    friend: ['Barátnak egyszerűen köszönsz el: {Best wishes}. Alá elég a keresztneved.'],
};

// a megszólítás másik lehetősége; reklamációnál magánszemélytől vett dologgal
const SELLER = WALKS.complaint.cases.find(c => c.who);
const EITHER = {
    unknown: { who: 'mr', say: ['Mi van, ha tudod a nevét? Akkor nem kell a {Sir or Madam}, hanem a nevét írod: {Dear Mr Smith}.', 'Vagy ez, vagy az. És nézd az utolsó sort: vele együtt az is vált, {Yours sincerely} lesz.'] },
    named: { who: 'unknown', say: ['Mi van, ha nincs név a feladatban? Akkor ne találj ki egyet, hanem írd azt: {Dear Sir or Madam}.', 'Vagy ez, vagy az. És nézd az utolsó sort: vele együtt az is vált, {Yours faithfully} lesz.'] },
    seller: { who: SELLER.who, lines: SELLER.lines, task: SELLER.task, say: ['Mi van, ha nem boltban vetted, hanem valakitől, és tudod a nevét? Akkor a nevét írod: {Dear Mr Smith}. Nőnél {Ms}, mert abból nem derül ki, férjnél van-e.', 'Vagy ez, vagy az. Az utolsó sor vele vált: {Yours sincerely}.', 'A levélben is ő szerepel: nem a boltból vetted, hanem tőle, {from you}. És nem másik boltot választottál volna, hanem másik eladót.'] },
};

const Sentence = (text) => capitalize(text) + (/[.!?]$/.test(text) ? '' : '.');
export function talkOf(typeId) {
    const type = letterType(typeId), walk = WALKS[typeId], { task, from, clues } = walk, other = walk.cases[0], [order, swapped] = ABOUT[typeId], letter = isLetter(type), friend = type.who === 'friend', last = type.lines.length + 1;
    const [happened, want, verdict] = DECIDE[typeId];
    // melyik pontra felelt már végig az adott sor előtt
    const doneAt = (row) => task.map((s, k) => k).filter(k => task[k].startsWith('– ') && type.lines.every(([id], i) => from[id] !== k || i + 1 < row));
    const Row = (id, row, h) => ({ h, row, task, from: from[id] === undefined ? [] : [from[id]], own: from[id] === undefined, done: doneAt(row), ...explainRow(type, row) });
    return [
        { h: 'Milyen levél kell ide?', task, before: true, at: [null, from.hello, happened[0], want[0], null, null], say: ['Olvasd el a feladatot, és tegyél fel három kérdést!', letter ? `Kinek írok? ${Sentence(clues[0][3])}` : 'Kinek írok? Nem egy embernek, tehát nem levél kell.', `Mi történt? ${happened[1]}`, `Mit akarok elérni? ${want[1]}`, verdict, order] },
        { h: 'Mire kell felelnem?', task, before: true, hunt: true, at: [null, ...clues.map(c => c[1])], say: ['A feladat végén pontok állnak. Ezek mondják meg, miről írj. Ha egy kimarad, pontot veszítesz. A választ te találod ki, és elég egy egyszerű ötlet.', ...clues.map(c => `${c[0]} ${Sentence(c[3])}`)] },
        Row('hello', 0, letter ? 'Megszólítás' : 'Cím'),
        shortStep(type.who),
        ...type.lines.map(([id], k) => Row(id, k + 1, QUESTIONS[id])),
        ...(letter ? [{ h: 'Elköszönés', row: last, task, from: [from.hello], say: BYE[type.who] }] : []),
        { h: `Ha más a téma: ${other.name}`, lines: other.lines, title: other.title, task: other.task, from: [], say: swapped },
        ...(friend || !letter ? [] : [typeId === 'complaint' ? { h: 'Vagy ez, vagy az', ...EITHER.seller, from: [from.hello] } : { h: 'Vagy ez, vagy az', task, from: [from.hello], ...EITHER[type.who] }]),
        tooLong(letter),
        { h: 'Most te jössz', task, before: true, from: [], say: ['Ugyanezt a feladatot kapod, és most te mondod meg, mit kérnek a pontok.', 'Nem sietek, megvárlak.'] },
    ];
}

// ---------- nyitó magyarázat: miért tanulunk kész levelet, és miben más a hivatalos meg a baráti ----------
const PAIRS = [
    ['Dear Sir or Madam,', 'Hi Tom,'],
    ['I am writing to you in connection with the party.', 'I’m writing about the party.'],
    ['Could you please tell me when your train arrives?', 'Can you tell me when your train arrives?'],
    ['If you came, I would be very grateful.', 'If you came, I’d be very happy.'],
    ['Yours faithfully,', 'Best wishes,'],
];
const BASE = WALKS.complaint;
export const INTRO = [
    { h: 'Miért tanulunk kész leveleket?', task: BASE.task, from: [], say: ['A vizsgán nem az a kérdés, mennyi jó ötleted van egy váratlan témáról. Az a kérdés, ismered-e a nyelvtant, és meg tudod-e mutatni írásban.', 'Ha ott találod ki a mondatokat, az idő és az izgalom ellened dolgozik. Ha előre megtanulod őket, csak a szavakat kell cserélned.'] },
    { h: 'Miért pont ezek a mondatok?', row: 2, task: BASE.task, from: [BASE.from.notice],
        say: ['Minden mondatban van valami, amit a javító látni szeretne. Nézd meg ezt az egyet!', 'Azt akarod mondani: amikor kinyitottam a dobozt, észrevettem, hogy a képernyő megsérült.', 'Angolul: {When I opened the box, I noticed that the screen had been damaged}.', 'Előbb sérült meg, és csak utána nyitottad ki. Ezért {had}: ez a befejezett múlt. És vele történt, nem ő csinálta, ezért {been}: ez a szenvedő.', 'Két nyelvtan egy mondatban. Nem kell gondolkodnod, hová tedd, mert már benne van. Neked azt kell értened, miért van ott.'],
        build: ['', '', 'When I opened [the box], I noticed that [the screen] had been [damaged].', '', ''] },
    { h: 'Miért kell a feladat szövege is?', row: 1, task: BASE.task, from: [BASE.from.conn],
        say: ['A váz egyedül kevés. A feladatban pontok vannak, és mindegyikre felelned kell, mert a tartalomra is jár pont.', 'Itt az első pont azt kérdezi, mit vettél, és mikor. A választ megkeresed a szövegben: laptopot, a múlt héten.', 'Ebből lesz az első mondat: {I am writing to you in connection with the laptop I bought from your shop last week}.', 'A színes szavak a feladatból jöttek. A többi minden levélben ugyanaz.'],
        build: ['', '', 'I am writing to you in connection with [the laptop] I [bought from your shop] [last week].', ''] },
    { h: 'Mi változik, ha más a téma?', lines: BASE.cases[0].lines, task: BASE.cases[0].task, from: [], say: ['Nézd, most laptop helyett cipőről szól a levél. A mondatok maradtak, csak a színes szavak cserélődtek.', 'Olyan ez, mint egy matekpélda. A képlet ugyanaz, csak más számokat írsz bele.'] },
    { h: 'Hivatalos vagy baráti?', pairs: PAIRS, say: ['Ugyanazt mondjuk mindkettőben, csak másképp öltöztetjük. Balra a hivatalos, jobbra a baráti.', 'Hivatalosan mindent kiírunk: {I am writing}. Barátnak rövidítünk: {I’m writing}.', 'Idegentől így kérdezel: {Could you please tell me}. Baráttól elég ennyi: {Can you tell me}. A nyelvtan ugyanaz marad.', 'Egy a fontos: a kettőt ne keverd egy levélen belül, mert a hangnemre külön figyelnek.'] },
    { h: 'És honnan lesz elég szavam?', links: [['Szókirakó', '#/letters'], ['Háztömb', '#/blocks'], ['Szófutár', '#/runner']], say: ['A vázat megtanulod, de a színes helyekre szavak kellenek, és azokat a nyelvtan nem adja a kezedbe.', 'Gyakorold őket játékkal, akár napi öt percet: a Szókirakóval kezdd! A vizsga után is ezek maradnak veled, mert minél több szót tudsz, annál több mindenről tudsz beszélni.'] },
];

export const LETTER_TALKS = () => ({ 'level-miert': talkLines(INTRO), 'level-dontes': DECIDE_LINES, 'level-kotes': CONNECT_LINES, ...Object.fromEntries(Object.keys(ABOUT).map(id => ['level-' + id, talkLines(talkOf(id))])) });
