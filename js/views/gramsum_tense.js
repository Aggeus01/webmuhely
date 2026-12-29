// A 12 igeido ket reszenek kepernyoelemei a Nyelvtan roviden oldalon (views/gramsum.js):
// 1. felepites: ket atallithato csere (mikor, hogyan); 2. melyik mikor kell: egy kerdes, ket ag es egy probamondat.
import { esc } from '../ui.js';
import { otherKey } from '../data/gramsum.js';

const PARTS = [['ido', '1. Így épül fel'], ['mikor', '2. Melyik mikor kell?']];
export const stepsHtml = (now) => PARTS.map(([id, label]) => `<button type="button" data-part="${id}" aria-pressed="${id === now}">${label}</button>`).join('');

const TIMES = [['past', 'mögöttem'], ['pres', 'nálam'], ['will', 'előttem']];
const VIEWS = [['cont', 'cooking', 'éppen folyik'], ['perf', 'cooked', 'kész'], ['pc', 'been cooking', 'egy ideje tart'], ['simple', 'cook', 'megtörténik']];
const Dial = (title, buttons) => `<div class="gs-dial" role="group" aria-label="${title}"><b>${title}</b><div style="--n:${buttons.length}">${buttons.map(([key, word, note, on]) =>
    `<button type="button" data-key="${key}" aria-pressed="${on}"><span lang="en">${esc(word)}</span><small>${note}</small></button>`).join('')}</div></div>`;
export function dialsHtml(tb, key) {
    const [row, time] = key.split('-'), cells = tb.rows.find(r => r.id === row).cells;
    const Changing = (c) => c.parts.filter(p => p.col !== 'W' && p.col !== 'R' && (row === 'simple' || p.col !== 'V')).map(p => p.x).join(' ');
    return Dial('1. csere: mikor?', TIMES.map(([t, note]) => [`${row}-${t}`, Changing(cells[t]), note, t === time]))
        + Dial('2. csere: hogyan?', VIEWS.map(([v, word, note]) => [`${v}-${time}`, word, note, v === row]));
}

// n: a cella sorszama, ettol fugg, hogy a jo valasz elol vagy hatul all
export function choiceHtml(c, n, Rich) {
    const [hu, good, bad] = c.test, options = [[good, 1], [bad, 0]];
    if (n % 3) options.reverse();
    const why = c.wrong ? Rich(c.why).replace(Rich(`{${c.wrong}}`), `<s lang="en">${esc(c.wrong)}</s>`) : Rich(c.why);
    return `<p>${Rich(c.use)}</p><p class="gs-ask">${esc(c.ask)}</p>
        <div class="gs-two"><div><i>igen</i><b lang="en">${esc(c.yes[0])}</b>${esc(c.yes[1])}</div>
            <button type="button" data-key="${otherKey(c)}"><i>${esc(c.no[1])}</i><b lang="en">${esc(c.no[2])}</b>${esc(c.no[3])}</button></div>
        <p>${why}</p>
        <div class="gs-test"><p>Te melyiket mondanád? <b>${esc(hu)}</b></p><div>${options.map(([x, ok]) => `<button type="button" data-test="${ok}" lang="en">${esc(x)}</button>`).join('')}</div><p role="status"></p></div>`;
}
export function judge(button) {
    const box = button.closest('.gs-test'), good = button.dataset.test === '1';
    box.querySelectorAll('button').forEach(b => b.classList.remove('good', 'bad'));
    button.classList.add(good ? 'good' : 'bad');
    box.querySelector('[role=status]').textContent = good ? 'Így van!' : 'Tedd fel újra a kérdést, és próbáld a másikat!';
}
