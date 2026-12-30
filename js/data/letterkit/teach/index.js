// Egy sor magyarázata: miért kell a mondat és honnan van (why_*.js), aztán darabonként a felépítése (pieces.js).
import { PIECES } from './pieces.js';
import { HELLO_PIECES } from './hello.js';
import { FORMAL_WHY } from './why_formal.js';
import { FRIENDLY_WHY } from './why_friendly.js';
import { GENRE_WHY } from './why_genres.js';
import { ESSAY_BUILD } from './essay.js';

export const WHY = { ...FORMAL_WHY, ...FRIENDLY_WHY, ...GENRE_WHY };

const MEANING = ['Magyarul ezt akarod mondani:', 'Ezt szeretnéd leírni:', 'A mondat magyarul:'];
const swaps = (en) => [...en.matchAll(/\[([^\]]*)\]/g)].map(m => m[1]);

// row: 0 a megszólítás vagy a cím, utána a sorok. say: a bekezdések; build: melyiknél mi kerül a lapra
export function explainRow(type, row) {
    const [id, en, hu] = row ? type.lines[row - 1] : ['hello'];
    const parts = type.id === 'essay' ? ESSAY_BUILD[id]
        : [...WHY[type.id][id].map(text => [text]), ...(row ? PIECES[id](swaps(en), { en, friend: type.who === 'friend' }) : HELLO_PIECES[type.who])];
    const first = parts.findIndex(p => p[1]), all = hu ? [...parts.slice(0, first), [`${MEANING[row % 3]} ${hu}`], ...parts.slice(first)] : parts;
    return { say: all.map(p => p[0]), build: all.map(p => p[1] || '') };
}
