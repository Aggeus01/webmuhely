// A Nyelvtan roviden oldal (views/gramsum.js) kepernyoelemei: a 12 igeido ket atallithato csereje (mikor, hogyan),
// es ami minden cellanal ott van: mit cserelek, mikor kell, egy kerdes ket aggal es egy probamondat (choiceHtml).
import { esc } from '../ui.js';
import { THREE } from '../data/gramsum_three.js';
import { THREE_SIZE, threeFrame, threeRow } from '../threeart.js';

const TIMES = [['past', 'mögöttem'], ['pres', 'nálam'], ['will', 'előttem']];
const VIEWS = [['simple', 'cook', 'megtörténik'], ['cont', 'cooking', 'éppen folyik'], ['perf', 'cooked', 'kész'], ['pc', 'been cooking', 'egy ideje tart']];
const Dial = (title, buttons) => `<div class="gs-dial" role="group" aria-label="${title}"><b>${title}</b><div style="--n:${buttons.length}">${buttons.map(([key, word, note, on]) =>
    `<button type="button" data-key="${key}" aria-pressed="${on}"><span lang="en">${esc(word)}</span><small>${note}</small></button>`).join('')}</div></div>`;
export function dialsHtml(tb, key) {
    const [row, time] = key.split('-'), cells = tb.rows.find(r => r.id === row).cells;
    const Changing = (c) => c.parts.filter(p => p.col !== 'W' && p.col !== 'R' && (row === 'simple' || p.col !== 'V')).map(p => p.x).join(' ');
    return Dial('1. csere: mikor?', TIMES.map(([t, note]) => [`${row}-${t}`, Changing(cells[t]), note, t === time]))
        + Dial('2. csere: hogyan?', VIEWS.map(([v, word, note]) => [`${v}-${time}`, word, note, v === row]));
}

// a rajz csak ott latszik, ahol nincs nagy tabla (ott a tanar rajzolja fel)
const threeHtml = () => `<div class="gs-three"><p class="gs-ask">${esc(THREE.title)}</p><p class="q">${esc(THREE.ask)}</p>
    <svg viewBox="-4 0 ${THREE_SIZE[0] + 4} ${THREE_SIZE[1]}" aria-hidden="true">${threeFrame()}${THREE.rows.map((r, n) => threeRow(n)).join('')}</svg>
    <ul>${THREE.rows.map(r => `<li><b lang="en">${esc(r.en)}</b> ${esc(r.hu)}</li>`).join('')}</ul></div>`;

// dials: a ket csere, ha van
export function choiceHtml(c, Rich, dials = '') {
    const other = c.no[0], no = `<i>${Rich(c.no[1])}</i><b lang="en">${esc(c.no[2])}</b>${esc(c.no[3])}`;
    const why = c.wrong ? Rich(c.why).replace(Rich(`{${c.wrong}}`), `<s lang="en">${esc(c.wrong)}</s>`) : Rich(c.why);
    const Warn = (w) => (w ? `<p class="gs-irr">${Rich(w.text)}</p>` : '');
    return `<p>${Rich(c.swap)}</p>${Warn(c.irregular || c.form)}${dials}${c.use ? `<p>${Rich(c.use)}</p>` : ''}<p class="gs-ask">${Rich(c.ask)}</p>
        <div class="gs-two"><div><i>igen</i><b lang="en">${esc(c.yes[0])}</b>${esc(c.yes[1])}</div>
            ${other ? `<button type="button" data-key="${other}">${no}</button>` : `<div class="no">${no}</div>`}</div>
        <p>${why}</p>${Warn(c.care)}${c.three ? threeHtml() : ''}`;
}
// n: a cella sorszama, ettol fugg, hogy a jo valasz elol vagy hatul all
export function testHtml(c, n) {
    const [hu, good, bad] = c.test, options = [[good, 1], [bad, 0]];
    if (n % 3) options.reverse();
    return `<div class="gs-test"><p>Te melyiket mondanád? <b>${esc(hu)}</b></p><div>${options.map(([x, ok]) => `<button type="button" data-test="${ok}" lang="en">${esc(x)}</button>`).join('')}</div><p role="status"></p></div>`;
}
export function judge(button) {
    const box = button.closest('.gs-test'), good = button.dataset.test === '1';
    box.querySelectorAll('button').forEach(b => b.classList.remove('good', 'bad'));
    button.classList.add(good ? 'good' : 'bad');
    box.querySelector('[role=status]').textContent = good ? 'Így van!' : 'Tedd fel újra a kérdést, és próbáld a másikat!';
}
