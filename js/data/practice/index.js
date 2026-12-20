// Vizsgagyakorlo: osszes kulon feladat (egyreszes "mini vizsgak"). Lasd build.js.
import { PRACTICE_WS } from './ws.js';
import { PRACTICE_USE } from './use.js';
import { PRACTICE_READING } from './reading.js';
import { PRACTICE_LISTENING } from './listening.js';
import { LETTERS_CLOZE_1 } from './letters_cloze_1.js';
import { LETTERS_CLOZE_2 } from './letters_cloze_2.js';

export const PRACTICE = [...PRACTICE_READING, ...LETTERS_CLOZE_1, ...LETTERS_CLOZE_2, ...PRACTICE_USE, ...PRACTICE_LISTENING, ...PRACTICE_WS];
