// A szótanulás útja (#/quick): öt szakasz az alapszavaktól a középfokig, mindegyik szó egyszer szerepel.
// A vizsgaszavak (exam.js) magyarázattal és szöveggel jönnek, a többi szakasz a 3000 leggyakoribb szóból áll (../top/), szint és gyakoriság szerint;
// azok magyarázata külön, csak a kártyák előtt töltődik be (why/index.js).
import { Blank } from '../../../views/vocab.js';
import { bareWord } from '../meaning.js';
import { COVER, loadStep } from '../top/index.js';
import { EXAM_LESSONS } from './exam.js';

export const STAGES = [
    { id: 'a1', name: 'Alapszavak', note: 'A1: ezekkel kezd, aki nulláról indul' },
    { id: 'a2', name: 'Hétköznapi szavak', note: 'A2: boltban, úton, beszélgetésben' },
    { id: 'exam', name: 'Vizsgaszavak', note: 'levélhez, esszéhez, szóbelihez, magyarázattal' },
    { id: 'b1', name: 'Középfok, első rész', note: 'B1: hírekhez és hosszabb szövegekhez' },
    { id: 'b2', name: 'Középfok, második rész', note: 'B2: a vizsga nehezebb szavai' },
];
// gyakoriak a hírekben, de a vizsgához nem kellenek
const SKIP = new Set(('damn lord grant republican democrat democratic senate senator congress attorney presidential supreme virgin sin rifle bullet missile '
    + 'terrorist raid assault conservative liberal communist regime petition charter lease creek beast warrior vessel torture islam christian muslim jewish catholic '
    + 'indian holy bishop sexy idiot dumb bang hell screw gonna wanna gotta kinda dude bro ass shit fuck bitch gay racist slave devil bat sword knight pope naked breast van poker').split(' '));

export const cut = (sentence) => ({ text: sentence.replace(/\[[^\]]+\]/, '_____'), hit: /\[([^\]]+)\]/.exec(sentence)[1] });
export const plain = (text) => text.replace(/[[\]]/g, '');

// "en|hu|miért|társai|mondat|magyarul|kiejtés"; frequent: ugyanez a szó a 3000 leggyakoribb között, onnan jön a témája, így a haladás közös
function examWord(line, lesson, frequent) {
    const [en, hu, why, mates, sentence, exHu, ph] = line.split('|');
    const { level = 'B1', emoji = '', topic = 'path', ph: ownPh } = frequent || {};
    return { en, hu, why, mates: mates.split('; ').map(m => m.split(' = ')), ex: plain(sentence), exHu, gap: cut(sentence), ph: ph || ownPh, level, emoji, opp: '', topic, lesson, stage: 'exam' };
}

let path = null;
// [{ …STAGES egy eleme, words }]
export async function loadPath() {
    if (path) return path;
    const top = (await Promise.all(COVER.map((_, step) => loadStep(step)))).flat();
    const byWord = new Map(top.map(w => [w.en.toLowerCase(), w]));
    const exam = EXAM_LESSONS.flatMap(l => l.words.trim().split('\n').map(line => examWord(line, l.id, byWord.get(line.split('|')[0]))));
    const own = new Set(exam.map(w => bareWord(w.en)));
    const rest = top.filter(w => !own.has(bareWord(w.en)) && !SKIP.has(bareWord(w.en)));
    const words = { exam };
    for (const id of ['a1', 'a2', 'b1', 'b2']) words[id] = rest.filter(w => w.level.toLowerCase() === id).map(w => ({ ...w, gap: Blank(w), stage: id }));
    return path = STAGES.map(s => ({ ...s, words: words[s.id] }));
}
export const lessonText = (id) => EXAM_LESSONS.find(l => l.id === id);
