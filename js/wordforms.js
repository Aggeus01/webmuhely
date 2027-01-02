// Egy szo alakjai a Szotarfuzethez: rendhagyo ige (3 alak), szabalyos ige (-ed), melleknev fokozasa; mind magyaros kiejtessel.
// A szavak listaja generalt (js/data/vocab/wordforms.js, tools/szoalakok.py), a rendhagyo igek: js/data/verbs.js, verbs_rare.js.
import { phoneticHu } from './phonetic.js';
import { VERBS } from './data/verbs.js';
import { RARE_VERBS } from './data/verbs_rare.js';
import { ADJECTIVES, REGULAR_VERBS } from './data/vocab/wordforms.js';

const CONSONANT_Y = /[^aeiou]y$/;
// "stop*|stopped" -> { stop: { also: true, form: 'stopped' } }; also: mas szofajkent is el (book: konyv es foglal)
const readList = (raw) => new Map(raw.split(' ').map(item => {
    const [word, form] = item.split('|');
    return [word.replace('*', ''), { also: word.endsWith('*'), form }];
}));
const regular = readList(REGULAR_VERBS), adjectives = readList(ADJECTIVES);
const irregular = new Map([...RARE_VERBS, ...VERBS].map(v => [v.v1, v]));
const irregularPast = new Map();        // went, gone -> go
for (const v of irregular.values()) for (const form of `${v.v2}/${v.v3}`.split('/')) {
    const f = form.replace(/[()]/g, '').trim();
    if (f && !irregular.has(f) && !irregularPast.has(f)) irregularPast.set(f, v);
}

const withEnding = (word, ending) => word.endsWith('e') ? word + ending.slice(1) : CONSONANT_Y.test(word) ? word.slice(0, -1) + 'i' + ending : word + ending;
const pastOf = (verb) => regular.get(verb).form || withEnding(verb, 'ed');
const regularPast = new Map([...regular.keys()].map(v => [pastOf(v), v]));     // injured -> injure

const IRREGULAR_DEGREES = {
    good: ['good', 'better', 'best', 'GUD', 'BETÖR', 'BESZT'],
    bad: ['bad', 'worse', 'worst', 'BED', 'VÖRSZ', 'VÖRSZT'],
    far: ['far', 'further', 'furthest', 'FÁR', 'FÖRDZÖR', 'FÖRDZÖSZT'],
    little: ['little', 'less', 'least', 'LITÖL', 'LESZ', 'LÍSZT'],
    much: ['much', 'more', 'most', 'MACS', 'MÓR', 'MÓUSZT'],
    many: ['many', 'more', 'most', 'MENI', 'MÓR', 'MÓUSZT'],
};
const DEGREE_OF = { better: 'good', best: 'good', worse: 'bad', worst: 'bad', further: 'far', furthest: 'far', less: 'little', least: 'little', more: 'much', most: 'much' };

// ---------- kiejtes ----------
// az -ed harom hangja: t, d utan ID (wanted), zongetlen hang utan T (worked), kulonben D (played)
export function edSound(verb, ph) {
    if (/[td]e?$/.test(verb)) return 'ID';
    if (/the?$/.test(verb)) return /SZ$/.test(ph) ? 'T' : 'D';
    return /(P|K|F|CS|SZ|[^ZD]S|^S)$/.test(ph) ? 'T' : 'D';
}
// simple: SZIMPÖL -> SZIMPLÖR; poor: PÚÖ -> PÚÖRÖR
function degreeSound(word, ph, ending) {
    const stem = /[^aeiou]le$/.test(word) ? ph.replace(/ÖL$/, 'L') : /Ö$/.test(ph) ? ph + 'R' : ph;
    return stem + ending;
}

// ---------- alakok ----------
// kind: irregular | regular | er | more | odd; also: a szo mas szofajkent is el; forms: [[alak, kiejtes, felirat], ...]
// tail: a kifejezes tobbi resze (give up -> ' up'), ez minden alak utan ott all
function irregularVerb(v, also, tail = '', tailSound = '') {
    const sound = (ph) => !tail ? ph : tailSound && addTail(ph, tailSound);
    return { kind: 'irregular', also, forms: [[addTail(v.v1, tail), sound(v.p1), 'alapalak'], [addTail(v.v2, tail), sound(v.p2), 'múlt idő'], [addTail(v.v3, tail), sound(v.p3), '3. alak']] };
}
// "got / gotten" -> "got up / gotten up"
const addTail = (forms, tail) => forms.split(' / ').map(x => x + tail).join(' / ');
function regularVerb(verb, ph, also, tail = '', tailSound = '') {
    const past = pastOf(verb), known = phoneticHu(verb);
    const base = ph || (known.exact ? known.phon : ''), sound = (x) => base && (!tail || tailSound) ? x + tailSound : '';
    return { kind: 'regular', also, ending: past.endsWith('ied') ? '-ied' : '-ed', forms: [[verb + tail, sound(base), 'alapalak'], [past + tail, sound(base + edSound(verb, base)), 'múlt idő és 3. alak']] };
}
function degrees(word, ph) {
    const { also, form } = adjectives.get(word);
    if (form === 'more') return { kind: 'more', also, forms: [[word, ph, 'alapfok'], ['more ' + word, ph && 'MÓR ' + ph, 'középfok'], ['the most ' + word, ph && 'DZSÖ MÓUSZT ' + ph, 'felsőfok']] };
    const more = form || withEnding(word, 'er');
    return { kind: 'er', also, forms: [[word, ph, 'alapfok'], [more, ph && degreeSound(word, ph, 'ÖR'), 'középfok'], ['the ' + more.replace(/r$/, 'st'), ph && 'DZSÖ ' + degreeSound(word, ph, 'ÖSZT'), 'felsőfok']] };
}
function oddDegrees(base) {
    const [a, b, c, pa, pb, pc] = IRREGULAR_DEGREES[base];
    return { kind: 'odd', forms: [[a, pa, 'alapfok'], [b, pb, 'középfok'], ['the ' + c, 'DZSÖ ' + pc, 'felsőfok']] };
}

// kifejezesnel (give up, take a photo) az elso szo az ige; tobbjelentesu szonal csak akkor, ha ige is all utana (look after, de nem: book club)
const AFTER_VERB = /^(up|off|out|on|in|down|away|back|over|after|for|through|into|around|round|along|about|across|apart|forward|to|with|at|by|a|an|the|your|my|sb|sth|somebody|something|someone)$/;
function phraseForms(words, ph) {
    const [first, second] = words, tail = ' ' + words.slice(1).join(' ');
    const sounds = ph.split(/\s+/), each = sounds.length === words.length;      // szavankent megvan a kiejtes
    const tailSound = each ? ' ' + sounds.slice(1).join(' ') : '';
    const also = (regular.get(first) || {}).also;
    if (also && !AFTER_VERB.test(second)) return [];
    if (irregular.has(first) && AFTER_VERB.test(second)) return [irregularVerb(irregular.get(first), false, tail, tailSound)];
    return regular.has(first) && AFTER_VERB.test(second) ? [regularVerb(first, each ? sounds[0] : '', false, tail, tailSound)] : [];
}

// a szo osszes alakja; ures lista: nem ige es nem fokozhato, vagy nem ismerjuk
export function wordForms(text, phonetic = '') {
    const word = String(text || '').trim().toLowerCase().replace(/’/g, "'").replace(/^to (?=[a-z])/, ''), ph = String(phonetic || '').trim();
    if (/[.!?,/]/.test(word)) return [];
    const words = word.split(/\s+/);
    if (words.length > 1) return words.length <= 5 ? phraseForms(words, ph) : [];
    const found = [];
    const degree = IRREGULAR_DEGREES[word] ? word : DEGREE_OF[word];
    if (degree) found.push(oddDegrees(degree));
    else if (adjectives.has(word)) found.push(degrees(word, ph));
    if (irregular.has(word)) found.push(irregularVerb(irregular.get(word), !!regular.get(word)?.also));
    else if (regular.has(word)) found.push(regularVerb(word, ph, regular.get(word).also));
    else if (!found.length && irregularPast.has(word)) found.push(irregularVerb(irregularPast.get(word), true));
    else if (!found.length && regularPast.has(word)) found.push(regularVerb(regularPast.get(word), '', true));
    return found;
}
