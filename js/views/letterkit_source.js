// A feladat szövege és a megfejtés öt lépése: a tanárnál és a gyakorlásnál is ezeket látja.
import { esc } from '../ui.js';
import { SPINE } from '../data/letterkit/decide.js';
import { swapHtml } from './letterkit_paper.js';

const unmarked = (text) => text.replace(/[[\]]/g, '');

// sentences: a feladat mondatai; on: a kiemelt mondatok; marked: melyik mondatban látszanak a fontos szavak (true: mindben); only: csak a kiemelt mondat; done: melyik pontokra feleltünk már
export function sourceHtml(sentences, { on = [], marked = [], only = false, done = [], title = 'A feladat szövege' } = {}) {
    const shown = sentences.map((s, k) => ({ s, k })).filter(x => !only || on.includes(x.k));
    if (!shown.length) return '';
    return `<section class="lk-source"><h3>${esc(title)}</h3><p lang="en">${shown.map(({ s, k }) =>
        `<span data-from="${k}" class="${on.includes(k) ? 'on' : ''}${s.startsWith('– ') ? ' pt' : ''}${done.includes(k) ? ' ok' : ''}">${marked === true || marked.includes(k) ? swapHtml(s) : esc(unmarked(s))}</span>`).join(' ')}</p></section>`;
}

// answers: a már megfejtett lépések eredménye (szöveg vagy üres); now: a kiemelt lépés; notes: a lépés magyarázata is látszik
export function spineHtml({ answers = [], now = null, notes = false } = {}) {
    return `<ol class="lk-spine">${SPINE.map(([question, note], k) => `<li class="${k === now ? 'now' : ''}${answers[k] ? ' ok' : ''}"><b>${esc(question)}</b>${answers[k] ? `<span>${swapHtml(answers[k])}</span>` : notes ? `<span>${esc(note)}</span>` : ''}</li>`).join('')}</ol>`;
}
