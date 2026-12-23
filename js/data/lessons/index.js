// Kepernyonkenti leckek: lepes id -> { screens, crib }. A puska sorai: [cimke, 'angol|sorok'], *szo* = kiemeles, ~szo~ = athuzott hiba.
import { A1 } from './a1.js';
import { A2 } from './a2.js';
import { B1 } from './b1.js';
import { B2 } from './b2.js';
import { BUILD } from './builders.js';
import { C1B } from './c1.js';

export const LESSONS = { ...A1, ...A2, ...B1, ...B2, ...BUILD, ...C1B };
export const lessonOf = (id) => LESSONS[id] || null;
