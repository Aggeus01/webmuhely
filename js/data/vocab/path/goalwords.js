// A célhoz tartozó szócsomag: a szakma szavai (jobs.js, jobwords.js), utazáshoz és társalgáshoz a szótár témái. Vizsgához nincs külön csomag, ott maga az út a cél.
import { Blank } from '../../../views/vocab.js';
import { loadTopic } from '../index.js';
import { bareWord } from '../meaning.js';
import { jobById } from './jobs.js';
import { JOB_WORDS } from './jobwords.js';

const MAX = 120;                    // ennyi szó egy csomag, a leghasznosabbak elöl
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
const TOPICS = {
    travel: 'airport transport hotel travel restaurant askingdirections booking tickets travelmoney border doctor',
    talk: 'talk feelings daily weekend friendship phonecalls invitations food',
};

function ownWord(line) {
    const [en, hu, why, sentence, exHu, ph] = line.split('|'), hit = /\[([^\]]+)\]/.exec(sentence)[1];
    return { en, hu, why, ex: sentence.replace(/[[\]]/g, ''), exHu, ph, level: 'B1', emoji: '', opp: '', topic: 'path', gap: { text: sentence.replace(/\[[^\]]+\]/, '_____'), hit } };
}
// egész példamondat jobb, mint egy két szavas szókapcsolat
const isSentence = (w) => /[.?!]$/.test(w.ex) && w.ex.split(' ').length > 3;
const simple = (w) => LEVELS.indexOf(w.level) + (isSentence(w) ? 0 : 1.5);
const usable = (w) => LEVELS.includes(w.level) && bareWord(w.en).split(' ').length <= 3 && w.gap;

// a témák felváltva adnak szót, hogy ne egyetlen téma töltse meg a csomagot; elöl a könnyebbek és az egész mondatosak
async function topicWords(ids) {
    const lists = await Promise.all(ids.map(async id => (await loadTopic(id)).map(w => ({ ...w, topic: id, gap: Blank(w) })).filter(usable).sort((a, b) => simple(a) - simple(b))));
    return Array.from({ length: Math.max(...lists.map(l => l.length)) }, (_, i) => lists.map(l => l[i]).filter(Boolean)).flat();
}

const packs = new Map();
// { id, name, words } | null; goal: a kezdő kérdések válasza (js/goal.js)
export async function goalPack(goal) {
    if (!goal || goal.skipped || !['work', 'travel', 'talk'].includes(goal.why)) return null;
    const job = goal.why === 'work' && jobById(goal.job), id = job ? 'job-' + job.id : goal.why;
    if (!packs.has(id)) packs.set(id, build(id, job, goal.why));
    return packs.get(id);
}
async function build(id, job, why) {
    const own = (JOB_WORDS[job?.own] || '').trim().split('\n').filter(Boolean).map(ownWord);
    const words = [], seen = new Set();
    for (const w of [...own, ...await topicWords(job ? job.topics : TOPICS[why].split(' '))]) {
        const key = bareWord(w.en);
        if (words.length < MAX && !seen.has(key)) { seen.add(key); words.push({ ...w, stage: 'goal' }); }
    }
    return { id, name: job ? job.name : { travel: 'Utazáshoz', talk: 'Társalgáshoz' }[why], words };
}
