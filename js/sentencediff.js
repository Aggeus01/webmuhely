// Ket mondat osszevetese szavankent: a diak mondata es a jo mondat egymas alatt, kiemelve, ami rossz helyen vagy rossz alakban allt.
// A leghosszabb kozos szosor marad sima, minden mas elteres.
import { esc } from './ui.js';

export function diffWords(said, good) {
    const a = said.split(' '), b = good.split(' '), Same = (x, y) => x.toLowerCase().replace(/[.,!?]/g, '') === y.toLowerCase().replace(/[.,!?]/g, '');
    const common = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
    for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) common[i][j] = Same(a[i], b[j]) ? common[i + 1][j + 1] + 1 : Math.max(common[i + 1][j], common[i][j + 1]);
    const A = a.map(word => ({ word, off: true })), B = b.map(word => ({ word, off: true }));
    for (let i = 0, j = 0; i < a.length && j < b.length;) {
        if (Same(a[i], b[j])) { A[i++].off = false; B[j++].off = false; } else if (common[i + 1][j] >= common[i][j + 1]) i++; else j++;
    }
    return [A, B];
}
// marked: legyen-e kiemeles (magyar nevek kozul valasztva nincs ertelme)
export function compareHtml(said, good, lang, marked) {
    const [a, b] = marked ? diffWords(said, good) : [[{ word: said }], [{ word: good }]];
    const Line = (label, words, tag) => `<p class="${tag}"><span>${label}</span><b lang="${lang}">${words.map(w => (w.off ? `<mark>${esc(w.word)}</mark>` : esc(w.word))).join(' ')}</b></p>`;
    return `<div class="gs-cmp">${Line('Te ezt mondtad:', a, 'said')}${Line('Így jó:', b, 'good')}</div>`;
}
