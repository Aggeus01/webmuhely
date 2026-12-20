// Az osszes tananyag egy listaban, es hogy ki mit lat.
import { GRAMMAR, GRAMMAR_ORDER } from './data/grammar.js';
import { READINGS, WRITINGS, SPEAKING, LEVELS } from './data/content.js';

export const TYPES = {
    grammar: { name: 'Nyelvtan', icon: 'fa-spell-check' },
    reading: { name: 'Olvasás', icon: 'fa-book-open' },
    writing: { name: 'Írás, levél', icon: 'fa-envelope' },
    speaking: { name: 'Beszéd', icon: 'fa-microphone' },
};

const grammarSorted = [...GRAMMAR].sort((a, b) => GRAMMAR_ORDER.indexOf(a.id) - GRAMMAR_ORDER.indexOf(b.id));

export const MODULES = [
    ...grammarSorted.map(m => ({ ...m, type: 'grammar' })),
    ...READINGS.map(m => ({ ...m, type: 'reading' })),
    ...WRITINGS.map(m => ({ ...m, type: 'writing' })),
    ...SPEAKING.map(m => ({ ...m, type: 'speaking' })),
];

export function moduleById(id) { return MODULES.find(m => m.id === id); }

export function levelIndex(lv) { return LEVELS.indexOf(lv); }

// Diak: a sajat szintjeig mindent lat + amit a tanar kiosztott.
// Ha a tanar/admin "csak kiosztott" modra allitotta, csak a kiosztottakat.
export function visibleModules(user, assignments = []) {
    if (!user) return [];
    if (user.role !== 'student') return MODULES;
    const assigned = new Set(assignments.map(a => a.module_id));
    return MODULES.filter(m => assigned.has(m.id) || (!user.only_assigned && levelIndex(m.level) <= levelIndex(user.level)));
}
