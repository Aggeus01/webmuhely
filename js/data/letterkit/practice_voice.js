// Amit a tanár gyakorlás közben mond: miért jó, miért hibás. Csak a hanggyártónak (tools/lecke-hang.py) és a tesztnek kell, az oldal nem tölti be.
// A lejátszó (views/letterkit_voice.js) a képernyőre kiírt mondatot keresi meg köztük, ezért itt ugyanaz a szöveg áll, csak az angol részek { } közé kerülnek.
import { SENTENCES } from './sentences.js';
import { EXTRAS } from './extras.js';
import { WALKS } from './walks.js';
import { LETTER_TYPES, WHO } from './letters.js';
import { GOALS, MIXED } from './decide.js';
import { DECIDE } from './verdicts.js';
import { buildOf } from './slips.js';
import { ADDRESS_CASES, helloOptions, byeOptions, byeWhy } from './address.js';
import { PAIRS, SPELLING, LETTER_LINKS, RELATIONS, wrongWord, askHint } from './connect.js';
import { TYPICAL } from '../../lettercheck.js';

const whys = (options) => options.map(o => o[1]).filter(Boolean);
const texts = () => [
    ...[...SENTENCES, ...EXTRAS].map(s => s.why),
    ...TYPICAL.map(t => t[2]),
    ...Object.values(WHO).map(w => w.why),
    ...LETTER_TYPES.flatMap(t => buildOf(t).flatMap(([, wrong]) => whys(wrong))),
    ...Object.values(WALKS).flatMap(w => [...w.clues.flatMap(c => [c[5], ...whys(c[6] || [])]), ...w.gaps.flatMap(g => [g[4], g[5]])]),
    ...ADDRESS_CASES.flatMap(c => [...whys(helloOptions(c)), ...whys(byeOptions(c)), byeWhy(c)]),
    ...Object.values(GOALS).flatMap(g => [`Ez ${g.kind}.`, `Ez ${g.when}. Nézd meg a kiemelt részt!`]),
    ...MIXED.map(m => m.why), ...Object.values(DECIDE).map(d => d[2]),
    ...PAIRS.map(p => p[4]), ...SPELLING.flatMap(([, ...wrong]) => whys(wrong)), ...Object.values(LETTER_LINKS).flatMap(l => Object.values(l).map(x => x[2])),
    ...Object.entries(RELATIONS).flatMap(([id, r]) => [askHint(id), ...['formal', 'friend'].map(tone => wrongWord(id, tone))]),
];

// az angol szavak a magyar magyarázatban; ami magyarul is szó (a, is, be), az csak a lentebb felsorolt helyeken angol
const ENGLISH = new Set(`advantages disadvantage experience experiment own about addition ago agree all although also am and anyone apologise as because been best better book bought Brown but can can’t Carter checked choose chose chosen Clark complain connection could damaged depends do does don’t enquire expensive faithfully find first First for Friend give good grateful gratitude Green had has have hear hearing Hill hire his how However I I’d I’m if in In invite it its knew know known learning like loves Madam me more More Mr Mrs Ms much my need not of on opinion or out possible race rat refund regard regarding reserve said say seeing sent should sincerely Sir smoking so So stayed such sum tell than Thanks that the there Therefore they to told travelling up used very visiting waiting want was were what when which White who why will wishes with Wood worked worth would writing written you your yours advance advertised advice All Also Best Because But Could Is To cost much rooms saw additional reason never despite publish since must against one hand Findings make sure done far booked where questions them many special feel plan future happened kind come bring from him thank cannot instead place help part relax started try aim problem problems change helped went wrong ended job this`.split(/\s+/));
const ONLY_HERE = [['A why azt', 'A {why} azt'], ['A dis- meg', 'A {dis} meg'], ['A your own azt', 'A {your own} azt'], ['elé az a.', 'elé az {a}.'], ['Az it is possible', 'Az {it is possible}'], ['kéri: be, was, been', 'kéri: {be, was, been}'], ['Ezért kell a be.', 'Ezért kell a {be}.'], ['there will be', '{there will be}'], ['could be', '{could be}'], ['will be,', '{will be},'], ['to be', '{to be}'], ['you helyett I, your', '{you} helyett {I}, {your}'], ['nem a we szóval', 'nem a {we} szóval'], ['Could helyett Can', '{Could} helyett {Can}'], ['Hi Tom', '{Hi Tom}'], ['Kimaradt az is.', 'Kimaradt az {is}.'], ['után az a.', 'után az {a}.'], ['A legjobban: most.', 'A legjobban: {most}.'], ['A most csak a hosszú', 'A {most} csak a hosszú'], ['helyett we.', 'helyett {we}.']];
const Words = (text) => text.replace(/(?<![\p{L}-])[A-Za-z’]+(?![\p{L}-])(?:,? [A-Za-z’]+(?![\p{L}-]))*/gu, run => {
    const out = [];
    for (const [, gap, word] of run.matchAll(/(,? ?)([A-Za-z’]+)/g)) {
        const last = out.at(-1), en = ENGLISH.has(word);
        if (en && last?.en) last.text += gap + word; else out.push({ gap, text: word, en });
    }
    return out.map(p => p.gap + (p.en ? `{${p.text}}` : p.text)).join('');
});
// az angol részek { } közé: a hang ezeket angolul mondja
export function markEnglish(text) {
    const marked = ONLY_HERE.reduce((t, [from, to]) => t.replace(from, to), text);
    return marked.split(/(\{[^}]*\})/).map(p => (p.startsWith('{') ? p : Words(p))).join('');
}
export const PRACTICE_LINES = () => [...new Set(texts().map(markEnglish))];
