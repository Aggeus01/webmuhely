// Az osszes tananyag egy listaban, es hogy ki mit lat.
import { GRAMMAR, GRAMMAR_ORDER } from './data/grammar.js';
import { READINGS, WRITINGS, SPEAKING, LEVELS } from './data/content.js';
import { examById } from './data/exams.js';
import { LETTERS, LETTER_LESSON } from './data/letters.js';
import { STORIES } from './data/stories.js';
import { LIBRARY } from './data/library.js';
import { parseBook } from './data/books/parse.js';
import { R_A1_MARKET } from './data/books/r_a1_market.js';
import { LETTER_TASKS } from './data/library/letters.js';
import { LISTENING } from './data/listening.js';
import { listeningGenById } from './data/listengen.js';
import { toGrammarExercises } from './teachercontent.js';
import { HM_TOPICS } from './data/hunmistakes.js';
import { TOPICS as SENT_TOPICS } from './data/sentgen.js';

export const TYPES = {
    grammar: { name: 'Nyelvtan', icon: 'fa-spell-check' },
    reading: { name: 'Olvasás', icon: 'fa-book-open' },
    writing: { name: 'Írás, levél', icon: 'fa-envelope' },
    speaking: { name: 'Beszéd', icon: 'fa-microphone' },
    listening: { name: 'Hallás', icon: 'fa-headphones' },
};

const grammarSorted = [...GRAMMAR, LETTER_LESSON].sort((a, b) => GRAMMAR_ORDER.indexOf(a.id) - GRAMMAR_ORDER.indexOf(b.id));

export const MODULES = [
    ...grammarSorted.map(m => ({ ...m, type: 'grammar' })),
    ...READINGS.map(m => ({ ...m, type: 'reading' })),
    ...STORIES.map(m => ({ ...m, type: 'reading' })),
    ...[R_A1_MARKET].map(parseBook).map(b => ({ id: b.id, level: b.level, icon: b.icon, title: b.title, type: 'reading', story: true, href: '#/book/' + b.id,
        topic: 'Hosszú olvasmány', sub: `Hosszú olvasmány · ${b.pages.length} oldal · kb. ${Math.round(b.words / 100) * 100} szó` })),
    ...LIBRARY.map(m => ({ ...m, type: 'reading' })),
    ...WRITINGS.map(m => ({ ...m, type: 'writing' })),
    ...LETTERS.map(m => ({ ...m, type: 'writing' })),
    ...LETTER_TASKS.map(m => ({ ...m, type: 'writing' })),
    ...SPEAKING.map(m => ({ ...m, type: 'speaking' })),
    ...LISTENING.map(m => ({ ...m, type: 'listening', sub: m.topic, lines: undefined })),
];

// a kozos bankbol (AI-val generalt) megnyitott feladatok: ai-<uuid> azonositoval
const EXTRA = new Map();
export function moduleFromItem(it) {
    const d = it.data || {};
    const id = 'ai-' + it.id;
    const m = it.kind === 'grammar'
        ? { id, type: 'grammar', level: it.level, title: it.title, sub: d.sub || (d.auto ? 'AI-val készült feladatsor' : 'Tanári feladatsor'), tag: it.topic || 'tanári', icon: d.auto ? 'fa-robot' : 'fa-chalkboard-user', ai: true, teacher: !d.auto,
            html: String(d.explain || '').split(/\n\s*\n/).map(p => p.trim()).filter(Boolean).map(p => `<p>${p.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])).replace(/\n/g, '<br>')}</p>`).join('') || '<p class="text-muted">Oldd meg a feladatokat.</p>',
            exercises: toGrammarExercises(d.items || []) }
        : it.kind === 'letter'
        ? { id, type: 'writing', level: it.level, title: it.title, sub: 'AI-val készült levélfeladat', task: d.task_hu, taskEn: d.task_en, min: d.min, max: d.max, phrases: d.phrases || [], model: d.model, icon: 'fa-envelope', ai: true }
        : { id, type: 'reading', level: it.level, title: it.title, sub: d.sub_hu || 'AI-val készült olvasmány', text: d.text || '', icon: 'fa-book-open', story: true, ai: true,
            questions: (d.questions || []).filter(q => q.options && q.options.length > 1).map(q => ({ q: q.q, options: q.options, a: q.options[Math.max(0, Math.min(q.options.length - 1, q.answer_index | 0))] })) };
    EXTRA.set(id, m);
    return m;
}

export function moduleById(id) {
    if (EXTRA.has(id)) return EXTRA.get(id);
    const m = MODULES.find(x => x.id === id);
    if (m) return m;
    const sid = String(id);
    // tipikus magyar hibak gyakorlo (hm-to-for, hm-mix, hm-pron)
    if (sid.startsWith('hm-')) {
        const t = HM_TOPICS.find(x => 'hm-' + x.id === sid);
        const title = t ? t.name : sid === 'hm-pron' ? 'Kiejtési párok' : sid === 'hm-mix' ? 'Magyar hibák – minden keverve' : '';
        return title ? { id: sid, type: 'hunmistakes', typeName: 'Magyar hibák', icon: 'fa-flag', level: t ? t.level : 'A2', title, href: '#/hm/' + sid.slice(3) } : undefined;
    }
    if (sid.startsWith('lg-')) { const g = listeningGenById(sid); return g ? { id: sid, type: 'listening', typeName: 'Hallás', icon: 'fa-headphones', level: g.level, title: 'Hallás: ' + g.title, href: '#/listening/' + sid } : undefined; }
    if (sid.startsWith('drill-') && SENT_TOPICS[sid.slice(6)]) return { id: sid, type: 'drill', typeName: 'Mondatgyakorló', icon: 'fa-infinity', level: 'A1', title: 'Mondatgyakorló: ' + SENT_TOPICS[sid.slice(6)].name, href: '#/drill/' + sid.slice(6) };
    if (!/^x-/.test(sid)) return m;
    // probavizsga (vagy annak egy resze: x-lc-b2/w1)
    const [eid, pid] = String(id).split('/');
    const e = examById(eid);
    if (!e) return undefined;
    const p = pid ? e.parts.find(q => q.id === pid) : null;
    return { id, type: 'exam', typeName: 'Próbavizsga', icon: 'fa-award', level: e.level, title: p ? `${e.title} – ${p.title}` : e.title, href: '#/exam/' + eid };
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
