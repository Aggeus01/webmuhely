// Nyelvtan roviden: egy cella mondata darabokban, a mondatmotorbol (equation.js) vagy kezzel irva.
import { tokens, hungarian } from './equation.js';

export const Act = (a, t) => ({ voice: 'act', t, a, w: 0, v: 0, op: 0 });
const RED = ['F', 'H', 'B', 'P'];
// a motor mondatabol cella: a piros resz az, amit cserelunk
export function FromEq(s) {
    const parts = tokens(s).map(t => ({ ...t, on: RED.includes(t.col) || (t.col === 'V' && s.voice !== 'pass' && (s.a === 'simple')) }));
    return { parts, hu: hungarian(s), tl: s };
}
// kezzel irt cella: [oszlop, szoveg, felirat, piros-e]
export const Own = (list, hu, tl) => ({ parts: list.map(([col, x, cap, on]) => ({ col, x, cap, on: !!on })), hu, tl });
export const Be = (t) => ({ ...Act('simple', t), voice: 'be' });
