// Konyvtar: osszes hosszu konyv. Uj konyv: kulon fajl, ide importalni.
import { parseBook, bookVocab } from './parse.js';
import { FOG_LANE } from './a1_fog_lane.js';
import { DRAGON_EGG } from './a1_dragon_egg.js';
import { DRAGON_EGG_2 } from './a1_dragon_egg_2.js';
import { DRAGON_EGG_3 } from './a1_dragon_egg_3.js';

export const BOOKS = [FOG_LANE, { ...DRAGON_EGG, src: DRAGON_EGG.src + DRAGON_EGG_2 + DRAGON_EGG_3 }].map(parseBook);
export const BOOK_VOCAB = BOOKS.flatMap(bookVocab);
