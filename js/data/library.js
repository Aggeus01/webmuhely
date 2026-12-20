// Olvasokonyvtar: szintenkent 30-40 sajat, eredeti olvasmany (tortenetek es cikkek).
// Minden szoveg sajat irasu, sajat szereplokkel; semmi nem masolt vagy atirt kiadott konyvbol.
// Egy elem: { id, level, kind: 'Történet' | 'Cikk' | ..., icon, title, text, questions, vocab }
// vocab: 'angol|magyar|MAGYAROS KIEJTES' sorok – ezekre a szokartya AI nelkul, azonnal mutat jelentest.
import { A1 } from './library/a1.js';
import { A2 } from './library/a2.js';
import { B1 } from './library/b1.js';
import { B2 } from './library/b2.js';
import { C1 } from './library/c1.js';
import { BOOKS_A } from './library/books_a.js';
import { BOOKS_B } from './library/books_b.js';

const words = t => String(t).split(/\s+/).filter(Boolean).length;
const round = n => n < 100 ? n : Math.round(n / 10) * 10;

// tobb fejezetes konyvek: a fejezetek egy szovegge fuzve, fejezetcimekkel
const BOOKS = [...BOOKS_A, ...BOOKS_B].map(b => ({
    ...b,
    kind: `Rövid történet · ${b.chapters.length} fejezet`,
    text: b.chapters.map(([t, x], i) => `Chapter ${i + 1}: ${t}\n\n${x}`).join('\n\n'),
}));

// a konyvek elol, hogy a lista tetejen legyenek
export const LIBRARY = [...BOOKS, ...A1, ...A2, ...B1, ...B2, ...C1].map(s => ({
    story: true,
    topic: s.topic || s.kind || 'Történet',
    sub: `${s.kind || 'Történet'} · kb. ${round(words(s.text))} szó`,
    ...s,
}));

// a szokartya szotarahoz: { en, hu, ph, level }
export const LIBRARY_VOCAB = LIBRARY.flatMap(s => String(s.vocab || '').trim().split('\n')
    .map(l => l.split('|').map(x => x.trim()))
    .filter(p => p[0] && p[1])
    .map(([en, hu, ph]) => ({ en, hu, ph: ph || '', level: s.level })));
