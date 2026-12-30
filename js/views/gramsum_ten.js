// Keveres ful: tiz felsorolt mondat, mindegyikhez ki kell valasztani a szerkezetet (data/gramsum_ten.js).
// Az eppen kovetkezo mondat nyitva van, a megoldottak alatt ott az angol mondat.
import { esc } from '../ui.js';
import { logActivity } from '../activity.js';
import { capitalize, readJson, writeJson } from '../util.js';
import { KINDS, anotherOf, kindMistake, pickTen } from '../data/gramsum_ten.js';
import { MISTAKES } from '../data/gramsum_mistakes.js';
import { askButton } from '../askteacher.js';
import { noteAnswers } from '../weakgrammar.js';

const STORE = 'lp-mixten';     // { weak: { szerkezet: hibak }, seen: [mondatok] }
const SEEN_MAX = 40;

// explain(jo szerkezet, valasztott): a tanar elmondja, mi a baj, es mi kell ide; review(cella): azt a cellat nezzuk meg ujra
// ask(cella, feladat): a diak kerdez a tanartol errol a mondatrol
export function mountTen(box, { rich, explain, ask, review, done }) {
    let list, now, memo, asked;     // asked: a korben mar mutatott mondatok
    const Start = () => {
        memo = { weak: {}, seen: [], ...readJson(STORE) };
        list = pickTen(memo.weak, memo.seen); now = 0;
        asked = list.map(s => s.hu);
        memo.seen = [...memo.seen, ...list.map(s => s.hu)].slice(-SEEN_MAX);
        writeJson(STORE, memo);
        Draw();
    };
    const Open = (s) => (s.picked
        ? `<div class="eq-fb bad" aria-live="polite"><b>Ide ez kell: ${KINDS[s.kind].name}</b><p><b lang="en">${esc(s.en)}</b></p><p>${rich(MISTAKES[kindMistake(s.kind, s.picked)][1])}</p><button type="button" class="btn btn-lp" data-t="another">Próbálom egy másik mondattal</button> ${askButton('data-t="ask"')}</div>`
        : `<div class="gs-ten-o">${s.options.map(k => `<button type="button" data-kind="${k}">${capitalize(KINDS[k].name)}</button>`).join('')}</div>`);
    const Good = (s) => s.picked === s.kind && !s.missed;     // elsore eltalalta
    const Mark = (s, k) => (s.picked ? `<i class="fa-solid fa-${Good(s) ? 'check' : 'xmark'}"></i>` : `${k + 1}.`);
    const Row = (s, k, more = '') => `<li class="${k === now ? 'now' : ''}"><span>${Mark(s, k)}</span><div><b>${esc(s.hu)}</b>${k < now ? ` <small lang="en">${esc(s.en)}</small>` : ''}${k === now ? Open(s) : ''}</div>${more}</li>`;
    // a kor vegen csak az elrontott mondatok maradnak, mindegyik mellett a szabalyhoz viszo gomb
    function Result() {
        const wrong = list.filter(s => !Good(s));
        const Again = (s) => `<button type="button" class="btn btn-outline-secondary" data-review="${KINDS[s.kind].cell}">${capitalize(KINDS[s.kind].name)}</button>`;
        return `<div class="gs-ph"><h2>Tízből ${10 - wrong.length} jó</h2></div>
            ${wrong.length ? `<p class="gs-pn">Ezekből legközelebb többet kapsz. Koppints a nevére, és elmondom újra!</p><ol class="gs-ten">${wrong.map(s => Row(s, 0, Again(s))).join('')}</ol>` : '<p class="eq-ask"><b>Mindet felismerted!</b></p>'}
            <div class="gs-go gs-even"><button type="button" class="btn gs-on" data-t="start">Új tíz mondat</button><button type="button" class="btn btn-outline-secondary" data-t="done">Kész vagyok</button></div>`;
    }
    function Draw() {
        box.innerHTML = now === list.length ? Result() : `<div class="gs-ph"><h2>Melyik kell hozzá?</h2><span><button type="button" class="btn btn-link" data-t="done">Kihagyom</button></span></div><ol class="gs-ten">${list.map((s, k) => Row(s, k)).join('')}</ol>`;
        box.querySelector('.now button, .gs-go button')?.focus({ preventScroll: true });
        box.querySelector('.now')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    const Next = () => { if (++now === list.length) logActivity('grammar', 5); Draw(); };
    box.onclick = (ev) => {
        const b = ev.target.closest('button');
        if (!b) return;
        ev.stopPropagation();
        const { t, kind, review: cell } = b.dataset;
        if (t === 'done') done();
        else if (t === 'start') Start();
        else if (t === 'ask') { const s = list[now]; ask(KINDS[s.kind].cell, { ask: `Melyik szerkezet kell hozzá? ${s.hu}`, good: `${KINDS[s.kind].name}: ${s.en}`, said: KINDS[s.picked].name, why: MISTAKES[kindMistake(s.kind, s.picked)][1] }); }
        else if (t === 'another') {     // ugyanaz a szerkezet mas mondattal, amig el nem talalja; a vegen latszik, hogy elsore nem ment
            const { kind, hu } = list[now];
            list[now] = { ...anotherOf(kind, [...asked, hu]), missed: true };
            asked.push(list[now].hu);
            Draw();
        }
        else if (cell) review(cell);
        else if (kind) {
            const s = list[now], ok = kind === s.kind;
            s.picked = kind;
            noteAnswers(KINDS[s.kind].cell, ok);
            memo.weak[s.kind] = Math.max(0, (memo.weak[s.kind] || 0) + (ok ? -1 : 1));
            writeJson(STORE, memo);
            if (ok) Next(); else { Draw(); explain(s.kind, kind); }
        }
    };
    Start();
}
