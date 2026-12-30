// A megfejtés gyakorló szövegei. Egy szöveg: { type, who, id, sentences: [mondatok, a fontos szavak [ ] között], why: miért ez a fajta }.
// tells: melyik mondat árulja el, mi történt, és mit akarok; from: melyik levélsor melyik mondatból jön (ezek csak a vizsgaszerű szövegeknél vannak).
import { MIXED } from './decide.js';
import { DECIDE } from './source.js';
import { WALKS } from './walks.js';
import { LETTER_TYPES, isLetter, letterType } from './letters.js';
import { tasksOf } from './tasks.js';

const whoOf = (text) => (/\bTom\b/.test(text) ? 'friend' : /\b(Ms|Mr) [A-Z]/.test(text) ? 'named' : 'unknown');
// who: 'text', ha nem levél kell
const Riddle = (type, sentences, rest) => ({ type, who: isLetter(letterType(type)) ? whoOf(sentences.join(' ')) : 'text', sentences, ...rest });

// rövid szövegek: a jelölt szavak árulják el a fajtát
export const SHORT = MIXED.map((m, k) => Riddle(m.type, [m.text], { why: m.why, id: 'r' + k }));
// vizsgaszerű szövegek: a végigvezetések feladatai a hozzájuk tartozó levéllel (lines); extra: a mellékes mondat sorszáma
export const LONG = Object.values(WALKS).flatMap(w => [{ id: 'base', task: w.task, lines: letterType(w.id).lines }, ...w.cases].map(({ id, task, lines, words, title }) =>
    Riddle(w.id, task, { id: 'l-' + id, lines, words, title, why: DECIDE[w.id][2], tells: DECIDE[w.id].slice(0, 2).map(t => t[0]), extra: w.points ? undefined : w.clues.at(-1)[1], from: w.from })));
// teljes vizsgafeladatok: a megfejtés után meg is írja; id: a feladat azonosítója a fajtán belül
export const FULL = LETTER_TYPES.flatMap(t => tasksOf(t).map(task => Riddle(t.id, [task.text], { why: DECIDE[t.id][2], id: task.id })));
