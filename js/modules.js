// Az osszes tananyag egy listaban, es hogy ki mit lat.
import { GRAMMAR, GRAMMAR_ORDER } from './data/grammar.js';
import { READINGS, WRITINGS, SPEAKING, LEVELS } from './data/content.js';
import { examById } from './data/exams.js';
import { LETTERS, LETTER_LESSON } from './data/letters.js';
import { STORIES } from './data/stories.js';
import { LIBRARY } from './data/library.js';
import { LETTER_TASKS } from './data/library/letters.js';

export const TYPES = {
    grammar: { name: 'Nyelvtan', icon: 'fa-spell-check' },
    reading: { name: 'Olvasás', icon: 'fa-book-open' },
    writing: { name: 'Írás, levél', icon: 'fa-envelope' },
    speaking: { name: 'Beszéd', icon: 'fa-microphone' },
};

const grammarSorted = [...GRAMMAR, LETTER_LESSON].sort((a, b) => GRAMMAR_ORDER.indexOf(a.id) - GRAMMAR_ORDER.indexOf(b.id));

export const MODULES = [
    ...grammarSorted.map(m => ({ ...m, type: 'grammar' })),
    ...READINGS.map(m => ({ ...m, type: 'reading' })),
    ...STORIES.map(m => ({ ...m, type: 'reading' })),
    ...LIBRARY.map(m => ({ ...m, type: 'reading' })),
    ...WRITINGS.map(m => ({ ...m, type: 'writing' })),
    ...LETTERS.map(m => ({ ...m, type: 'writing' })),
    ...LETTER_TASKS.map(m => ({ ...m, type: 'writing' })),
    ...SPEAKING.map(m => ({ ...m, type: 'speaking' })),
];

export function moduleById(id) {
    const m = MODULES.find(x => x.id === id);
    if (m || !/^x-/.test(String(id))) return m;
    // probavizsga (vagy annak egy resze: x-lc-b2/w1)
    const [eid, pid] = String(id).split('/');
    const e = examById(eid);
    if (!e) return undefined;
    const p = pid ? e.parts.find(q => q.id === pid) : null;
    return { id, type: 'exam', level: e.level, title: p ? `${e.title} – ${p.title}` : e.title };
}

export function levelIndex(lv) { return LEVELS.indexOf(lv); }

// Diak: a sajat szintjeig mindent lat + amit a tanar kiosztott.
// Ha a tanar/admin "csak kiosztott" modra allitotta, csak a kiosztottakat.
export function visibleModules(user, assignments = []) {
    if (!user) return [];
    if (user.role !== 'student') return MODULES;
    const assigned = new Set(assignments.map(a => a.module_id));
    return MODULES.filter(m => assigned.has(m.id) || (!user.only_assigned && levelIndex(m.level) <= levelIndex(user.level)));
}
