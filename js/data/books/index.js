// Konyvtar: osszes hosszu konyv. Uj konyv: kulon fajl, ide importalni.
import { parseBook, bookVocab } from './parse.js';
import { FOG_LANE } from './a1_fog_lane.js';

export const BOOKS = [FOG_LANE].map(parseBook);
export const BOOK_VOCAB = BOOKS.flatMap(bookVocab);
