// Vizsgagyakorlo: osszes kulon feladat (egyreszes "mini vizsgak"). Lasd build.js.
import { PRACTICE_WS } from './ws.js';
import { PRACTICE_USE } from './use.js';
import { PRACTICE_READING } from './reading.js';
import { PRACTICE_LISTENING } from './listening.js';

export const PRACTICE = [...PRACTICE_READING, ...PRACTICE_USE, ...PRACTICE_LISTENING, ...PRACTICE_WS];
