// Kepernyonkenti leckek: lepes id -> { screens, crib }. A puska sorai: [cimke, 'angol|sorok'], *szo* = kiemeles, ~szo~ = athuzott hiba.
import { A1 } from './a1.js';
import { A2 } from './a2.js';
import { B1 } from './b1.js';
import { B2 } from './b2.js';
import { BUILD } from './builders.js';
import { C1B } from './c1.js';
import { PAIR_LESSONS } from '../pairs/index.js';

const LESSONS = { ...A1, ...A2, ...B1, ...B2, ...BUILD, ...C1B, ...PAIR_LESSONS };
export const lessonOf = (id) => LESSONS[id] || null;
