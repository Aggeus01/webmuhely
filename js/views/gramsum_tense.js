// A Nyelvtan roviden oldal (views/gramsum.js) kepernyoelemei: a 12 igeido ket atallithato csereje (mikor, hogyan),
// es ami minden cellanal ott van: mit cserelek, mikor kell, egy kerdes ket aggal es egy probamondat (choiceHtml).
import { esc } from '../ui.js';
import { capitalize } from '../util.js';
import { THREE } from '../data/gramsum_three.js';
import { objectOf } from '../data/gramsum_be.js';
import { SPAN, SPAN_CARE } from '../data/gramsum_span.js';
import { FUTURE, futureLine } from '../data/gramsum_future.js';
import { basicsOf } from '../data/gramsum_basics.js';
import { careOf } from '../data/gramsum_care.js';
import { MOVES } from '../data/gramsum_moves.js';
import { timeMark } from '../timecolors.js';
import { THREE_SIZE, threeFrame, threeRow } from '../threeart.js';

const TIMES = [['past', 'mögöttem'], ['pres', 'nálam'], ['will', 'előttem']];
const VIEWS = [['simple', 'cook', 'megtörténik'], ['cont', 'cooking', 'éppen folyik'], ['perf', 'cooked', 'kész'], ['pc', 'been cooking', 'egy ideje tart']];
const Dial = (title, buttons) => `<div class="gs-dial" role="group" aria-label="${title}"><b>${title}</b><div style="--n:${buttons.length}">${buttons.map(([key, word, note, on, time]) =>
    `<button type="button" data-key="${key}"${timeMark(time)} aria-pressed="${on}"><span lang="en">${esc(word)}</span><small>${note}</small></button>`).join('')}</div></div>`;
export function dialsHtml(tb, key) {
    const [row, time] = key.split('-'), cells = tb.rows.find(r => r.id === row).cells;
    const Changing = (c) => c.parts.filter(p => p.col !== 'W' && p.col !== 'R' && (row === 'simple' || p.col !== 'V')).map(p => p.x).join(' ');
    return Dial('1. csere: mikor?', TIMES.map(([t, note]) => [`${row}-${t}`, Changing(cells[t]), note, t === time, t]))
        + Dial('2. csere: hogyan?', VIEWS.map(([v, word, note]) => [`${v}-${time}`, word, note, v === row, time]));
}

// a rajz csak ott latszik, ahol nincs nagy tabla (ott a tanar rajzolja fel)
const threeHtml = () => `<div class="gs-three"><p class="gs-ask">${esc(THREE.title)}</p><p class="q">${esc(THREE.ask)}</p>
    <svg viewBox="-4 0 ${THREE_SIZE[0] + 4} ${THREE_SIZE[1]}" aria-hidden="true">${threeFrame()}${THREE.rows.map((r, n) => threeRow(n)).join('')}</svg>
    <ul>${THREE.rows.map(r => `<li><b lang="en">${esc(r.en)}</b> ${esc(r.hu)}</li>`).join('')}</ul></div>`;

// a szenvedo levezetese: a mar ismert mondat es alatta a parja (gramsum_be.js)
const markObject = (en) => { const [before, object, after] = objectOf(en); return `${esc(before)}<b>${esc(object)}</b>${esc(after)}`; };
const deriveHtml = ({ pair: [active, passive, compare] }, Rich) => `<div class="gs-pair" lang="en">${markObject(active)}<br>${markObject(passive)}</div><p>${Rich(compare)}</p>`;
// egy szo helyet cserel: mibol mi lesz (gramsum_moves.js)
const movesHtml = (key) => (MOVES[key] ? `<ul class="gs-moves" lang="en">${MOVES[key].map(([from, to]) => `<li>${esc(from.replace(/\*/g, ''))} <i>→</i> ${esc(to).replace(/\*([^*]+)\*/, '<b>$1</b>')}</li>`).join('')}</ul>` : '');
// will vagy going to: a jovo ket alakja egymas alatt
const Marked = (en) => esc(en).replace(/\*([^*]+)\*/, '<b>$1</b>');
const futureHtml = (key) => (key === 'simple-will' ? `<ul class="gs-moves">${FUTURE.slice(0, 2).map(({ when, en }) => `<li><span lang="en">${Marked(en)}</span> <small>${when.split(': ')[1]}</small></li>`).join('')}</ul>` : '');
// dials: a ket csere, ha van; sign: az igeido idohatarozoi (gramsum_signs.js)
export function choiceHtml({ key, cell: c }, Rich, dials = '', sign = null, derive = null) {
    const reasons = [...(derive?.steps.map(([, text]) => text) || []), ...[c.form].filter(Boolean).map(note => note.text), ...(key === 'pc-pres' ? [SPAN, SPAN_CARE] : key === 'simple-will' ? [futureLine().replace(/\[\[[^\]]*\]\]/g, '')] : [])];   // koppintasra nyilik, a tanar ugyis elmondja
    // a masik ag maga is gomb, abban a szakszo nem lehet kulon gomb
    const warn = careOf(key), other = c.no[0], no = `<i>${Rich(c.no[1]).replace(/<\/?button[^>]*>/g, '')}</i><b lang="en">${esc(c.no[2])}</b>${esc(c.no[3])}`;
    const why = c.wrong ? Rich(c.why).replace(Rich(`{${c.wrong}}`), `<s lang="en">${esc(c.wrong)}</s>`) : Rich(c.why);
    return `<p>${Rich(c.swap)}</p>${movesHtml(key)}${dials}${futureHtml(key)}${reasons.length ? `<details class="gs-why"${c.form?.open ? ' open' : ''}><summary>Miért pont így épül fel?</summary>${reasons.map(text => `<p>${Rich(text)}</p>`).join('')}</details>` : ''}${[c.irregular, ...basicsOf(key)].filter(Boolean).map(({ title, text, open }) => `<details class="gs-why"${open ? ' open' : ''}><summary>${title}</summary><p>${Rich(text)}</p></details>`).join('')}${derive ? deriveHtml(derive, Rich) : ''}${c.use ? `<p>${Rich(c.use)}</p>` : ''}<p class="gs-ask">${Rich(c.ask)}</p>
        <div class="gs-two"><div><i>igen</i><b lang="en">${esc(c.yes[0])}</b>${esc(c.yes[1])}</div>
            ${other ? `<button type="button" data-key="${other}">${no}</button>` : `<div class="no">${no}</div>`}</div>
        <p>${why}</p>${warn ? `<details class="gs-why"${dials ? '' : ' open'}><summary>Mire vigyázz?</summary><p>${Rich(warn.text)}</p></details>` : ''}${sign ? `<p class="gs-sign"><b>${sign.title ? capitalize(sign.title) : 'Erről ismered fel'}:</b> <em lang="en">${sign.words.join(', ')}</em><span>. ${Rich(sign.why)}</span></p>` : ''}${c.three ? threeHtml() : ''}`;
}
// n: a cella sorszama, ettol fugg, hogy a jo valasz elol vagy hatul all
export function firstQuiz({ key, cell }, n) {
    const [ask, good, bad] = cell.test;
    return { ask, good, options: n % 3 ? [bad, good] : [good, bad], mistake: () => `wrong-${key}` };
}
export const testHtml = ({ ask, options }) => `<div class="gs-test"><p>Te melyiket mondanád? <b>${esc(ask)}</b></p><div>${options.map((x, k) => `<button type="button" data-test="${k}" lang="en">${esc(x)}</button>`).join('')}</div><p role="status"></p></div>`;
// why: mi a baj a rossz mondattal; ha jo volt, ures. Hiba utan a jo mondat is megjelolve latszik, es kerhet egy masikat.
export function judge(button, { options, good }, why) {
    const box = button.closest('.gs-test');
    box.querySelectorAll('[data-test]').forEach((b, k) => { b.classList.remove('bad'); b.classList.toggle('good', options[k] === good); });
    if (why) button.classList.add('bad');
    box.querySelector('[role=status]').innerHTML = why ? `${why} <button type="button" class="gs-next" data-act="another">Próbálom egy másikkal</button>` : 'Így van!';
}
