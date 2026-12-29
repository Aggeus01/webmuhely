// Egy leírt levélmondat ellenőrzése: jó-e, és ha nem, mi a konkrét baj (rövidítés, szórend, elírás, kimaradt szó…).
const Clean = (text) => String(text || '').replace(/[’‘`´]/g, "'").replace(/\s+/g, ' ').trim();
const Words = (text) => Clean(text).toLowerCase().replace(/[.,!?;:]/g, '').split(' ').filter(Boolean);

// a magyarok tipikus levélhibái: [mit írt, mi van a jó mondatban, miért]
export const TYPICAL = [
    [/\b(what|who) i (bought|saw|booked|ordered)\b/, /\bi (bought|saw|booked|ordered)\b/, 'A what itt nem jó: az azt jelenti, hogy „amit”, ha nincs előtte tárgy. Itt ott van, ezért which, vagy elhagyod.'],
    [/\bconnection (?!with)/, /connection with/, 'Kapcsolatban valamivel: a -val, -vel itt with. Ezért in connection with.'],
    [/\bregarding (with|to)\b/, /\bregarding\b/, 'A regarding már azt jelenti: valamivel kapcsolatban. Ezért utána nem kell sem with, sem to.'],
    [/\bif (i|you) would\b/, /\bif (i|you)\b/, 'Az if mellé nem kerül would. Ott csak hátralépünk az időben.'],
    [/\bif i knew\b/, /if i had known/, 'Ez már megtörtént, nem változtatsz rajta. Ezért kettőt lépsz hátra: had known.'],
    [/\bif i (have|had) (know|knew)\b/, /if i had known/, 'A had a harmadik alakot kéri: know, knew, known.'],
    [/\bwould have (choose|chose)\b/, /would have chosen/, 'A have a harmadik alakot kéri: choose, chose, chosen.'],
    [/\bwill be\b/, /would be/, 'Ha az if mellett hátraléptél, a másik fele is hátralép: would.'],
    [/\bhad (not )?(?!been|not)\w+(ed|en)\b/, /\bhad (not )?been\b/, 'Vele történt, nem ő csinálta. Ezért kell a been a had után.'],
    [/\b(was|were) (not )?(broken|damaged|changed|cancelled|cleaned)\b/, /\bhad (not )?been\b/, 'Mire észrevetted, már megtörtént. Egy lépéssel hátrébb van, ezért had been.'],
    [/\bhad (checked|cleaned)\b/, /\bhad (it|them|the \w+) (checked|cleaned)\b/, 'Így te magad csináltad volna. Mással csináltatod, ezért előbb a dolog: had it checked.'],
    [/\bhas been\b/, /\bhad (not )?been\b/, 'Mire odaértél, már megtörtént. Egy lépéssel hátrébb van, ezért had.'],
    [/\bi told that\b/, /i was told/, 'Ez azt jelenti: én mondtam. Neked mondták, ezért kell a was: I was told.'],
    [/\bi was said\b/, /i was told/, 'Ha ott van, kinek mondták, akkor tell kell. Annak a harmadik alakja told.'],
    [/\bi (wrote|called|have wrote)\b/, /\bi have (written|called)\b/, 'Nem mondod, mikor, csak az eredmény számít. Ezért have, és utána a harmadik alak.'],
    [/\bi (am )?still (wait|look)\b/, /still (waiting|looking)/, 'Most is tart, ezért am és -ing kell.'],
    [/\blook(ing)? forward to (hear|see)\b/, /forward to (hearing|seeing)/, 'A to itt a -ra, -re ragot adja: várok valamire. Utána -ing kell.'],
    [/\bwondering (can|could|if can)\b/, /wondering if you could/, 'Itt csak gondolkodsz, nem kérdezel. Ezért if, és utána sima szórend: if you could.'],
    [/\b(expensiver|more expensive (as|then))\b/, /more expensive than/, 'Hosszú szó elé more kerül, a mint pedig than.'],
    [/\bthey was\b/, /they were/, 'A they többen van, ahhoz were tartozik.'],
];
const FULL = { "'m": 'am', "n't": 'not', "'d": 'would', "'ll": 'will', "'re": 'are', "'ve": 'have' };
const SHORT = /\b\w+(n't|'m|'d|'ll|'re|'ve)\b/i;

function Distance(a, b) {
    let row = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
        const next = [i];
        for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        row = next;
    }
    return row[b.length];
}
const Without = (list, other) => { const left = [...other]; return list.filter(w => { const k = left.indexOf(w); if (k >= 0) left.splice(k, 1); return k < 0; }); };
const LongForm = (word) => word === "can't" ? ['cannot'] : [word.replace(/(n't|'m|'d|'ll|'re|'ve)$/, ''), FULL[word.match(/(n't|'m|'d|'ll|'re|'ve)$/)?.[0]]].filter(Boolean);

// visszaad: null, ha jó, különben a hiba oka magyarul
export function sentenceMistake(written, good) {
    const said = Words(written), right = Words(good);
    if (said.join(' ') === right.join(' ')) return null;
    if (!said.length) return 'Még nem írtál semmit. Nézd meg a mintát, és próbáld meg!';
    // hivatalos levélben a rövidítés a hiba, barátinál mindkét alak jó
    const long = said.flatMap(LongForm);
    if (long.join(' ') === right.flatMap(LongForm).join(' ')) return SHORT.test(Clean(good)) ? null : 'A mondat jó, de hivatalos levélben nem rövidítünk. Írd ki teljesen!';
    const text = said.join(' '), target = right.join(' ');
    const typical = TYPICAL.find(([bad, need]) => bad.test(text) && need.test(target) && !bad.test(target));
    if (typical) return typical[2];
    const missing = Without(right, said), extra = Without(said, right);
    if (!missing.length && !extra.length) return 'Minden szavad megvan, csak más sorrendben állnak.';
    if (!extra.length) return `Kimaradt: ${missing.join(', ')}.`;
    if (!missing.length) return `Ez nem kell bele: ${extra.join(', ')}.`;
    if (missing.length === 1 && extra.length === 1) {
        const near = Distance(extra[0], missing[0]) <= (missing[0].length > 5 ? 2 : 1) && missing[0].length > 3;
        return near ? `Csak elírás: ${extra[0]} helyett ${missing[0]}.` : `Itt más szó kell: ${extra[0]} helyett ${missing[0]}.`;
    }
    return 'Lehet, hogy a te mondatod is érthető, de most ezt a mintát tanuljuk meg biztosra.';
}

// a szavak kezdőbetűi, a többi helyén vonal: „I am writing” → „I a_ w______”
export const firstLetters = (text) => text.replace(/[A-Za-z’']+/g, word => word[0] + '_'.repeat(word.length - 1));
