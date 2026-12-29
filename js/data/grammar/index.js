// Reszletes nyelvtani leckek: DEEP felulirja a meglevo lecke magyarazatat (a "more" feladatok a regiek melle kerulnek),
// NEW_LESSONS uj leckeket ad a listahoz.
import { WORD_ORDER } from './word_order.js';
import { NEW_LESSONS as TENSES_MORE, COND_DEEP } from './tenses_more.js';
import { BUILDERS } from './builders.js';
import { C1_LESSONS } from './c1.js';
import { PRESENT_SIMPLE } from './present_simple.js';
import { PAIR_GRAMMAR } from '../pairs/index.js';
export const DEEP = { 'g-word-order': WORD_ORDER, 'g-conditionals': COND_DEEP, 'g-present-simple': PRESENT_SIMPLE };
export const NEW_LESSONS = [...TENSES_MORE, ...BUILDERS, ...C1_LESSONS, ...PAIR_GRAMMAR];
