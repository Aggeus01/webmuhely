// Angol szo -> magyaros kiejtes (pl. you -> JÚ).
// Elobb a szotarban nez (pontos), ha nincs benne, szabalyokkal kozelit (ilyenkor "kb.").
// Az AI pontosabbat ad, azt a szoszedetbe mentve felulirja ezt.

import { lookupWord } from './data/words.js';

// a sorrend szamit: hosszabb minta elobb
const RULES = [
    [/^kn/, 'N'], [/^wr/, 'R'], [/^wh/, 'V'], [/^ps/, 'SZ'],
    [/tion/g, 'SÖN'], [/sion/g, 'ZSÖN'], [/ture/g, 'CSÖR'], [/ough/g, 'Ó'],
    [/igh/g, 'ÁJ'], [/tch/g, 'CS'], [/dge/g, 'DZS'],
    [/th/g, 'SZ'], [/sh/g, 'S'], [/ch/g, 'CS'], [/ph/g, 'F'], [/ck/g, 'K'], [/qu/g, 'KV'],
    [/ee/g, 'Í'], [/ea/g, 'Í'], [/oo/g, 'Ú'], [/ou/g, 'AU'], [/ow$/g, 'Ó'], [/ow/g, 'AU'],
    [/ai/g, 'ÉJ'], [/ay/g, 'ÉJ'], [/ey$/g, 'I'], [/ei/g, 'ÉJ'], [/oa/g, 'Ó'], [/oi/g, 'OJ'], [/oy/g, 'OJ'],
    [/au/g, 'Ó'], [/aw/g, 'Ó'], [/ew/g, 'JÚ'], [/ie$/g, 'ÁJ'], [/ie/g, 'Í'],
    [/er$/g, 'ÖR'], [/or$/g, 'ÖR'], [/ar/g, 'ÁR'], [/ir/g, 'ÖR'], [/ur/g, 'ÖR'], [/er/g, 'ÖR'],
    [/all/g, 'ÓL'], [/al$/g, 'ÖL'], [/le$/g, 'L'],
];

function MagicE(w) {
    // a_e, i_e, o_e, u_e (make, like, home, use): hosszu hang, a vegso e nema. ge/ce vegen lagy: page, nice
    if (w.length > 5) w = w.replace(/age$/, 'IDZS'); // village, message
    const soft = { g: 'DZS', c: 'SZ' };
    const long = { a: 'ÉJ', i: 'ÁJ', o: 'ÓU', u: 'JÚ' };
    return w
        .replace(/([aiou])([bcdfgklmnprstvz])e$/, (m, v, c) => long[v] + (soft[c] || c))
        .replace(/([gc])e$/, (m, c) => soft[c])
        .replace(/e$/, '');
}

// a szabalyok mar NAGYBETUS magyar hangot irnak, igy a kesobbi lepesek nem irjak at
const SINGLE = { a: 'E', b: 'B', c: 'K', d: 'D', e: 'E', f: 'F', g: 'G', h: 'H', i: 'I', j: 'DZS', k: 'K', l: 'L', m: 'M',
                 n: 'N', o: 'O', p: 'P', q: 'K', r: 'R', s: 'SZ', t: 'T', u: 'A', v: 'V', w: 'V', x: 'KSZ', y: 'I', z: 'Z' };

function RuleBased(word) {
    let w = word.toLowerCase().replace(/[^a-z]/g, '');
    if (!w) return '';
    if (w.length > 2) w = MagicE(w);
    for (const [re, rep] of RULES) w = w.replace(re, rep);
    w = w.replace(/c(?=[eiy])/g, 'SZ').replace(/^y/, 'J');
    // dupla massalhangzo egyszer
    w = w.replace(/([bcdfgklmnprstvz])\1/g, '$1');
    w = w.replace(/[a-z]/g, ch => SINGLE[ch] || '');
    return w;
}

// visszaad: { phon, exact } - exact=false ha csak szabalybol jott
export function phoneticHu(text) {
    const words = String(text).trim().split(/\s+/);
    let exact = true;
    const out = words.map(w => {
        const hit = lookupWord(w);
        if (hit && hit.ph) return hit.ph;
        exact = false;
        return RuleBased(w);
    });
    return { phon: out.join(' '), exact };
}
