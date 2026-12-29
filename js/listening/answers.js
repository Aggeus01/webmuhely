// Hallasfeladat: a valasz ellenorzese (feleletvalasztos, igaz-hamis, kitoltos).
import { norm } from '../ui.js';

function Clean(s) {
    return norm(s).replace(/[£$€]/g, '').replace(/\b(pounds?|dollars?|euros?|percent|per cent)\b/g, '').replace(/%/g, '')
        .replace(/^(the|a|an) /, '').replace(/[.,;:!?"]+$/g, '').replace(/\s+/g, ' ').trim();
}
function gapOk(input, answers) {
    const v = Clean(input);
    if (!v) return false;
    return answers.some(a => {
        const c = Clean(a);
        if (c === v) return true;
        const x = Number(v.replace(',', '.')), y = Number(c.replace(',', '.'));
        return !Number.isNaN(x) && !Number.isNaN(y) && v !== '' && x === y;
    });
}
export const QType = q => q.type || 'mc';
export function IsRight(q, v) {
    if (v == null || v === '') return false;
    const t = QType(q);
    if (t === 'gap') return gapOk(v, q.a);
    if (t === 'tf') return v === q.a;
    return v === q.a;
}
