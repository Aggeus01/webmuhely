// A mondat reszei (alany, ige, targy ...): a nevuk, es hogy a Nyelvtan roviden melyik cellajaban melyik szo mi.
// A szinek: css/structure.css (--r-...). Szandekosan masok, mint a harom ido szinei (js/timecolors.js).
export const ROLES = { who: 'ALANY', act: 'IGE', what: 'TÁRGY', more: 'BŐVÍTMÉNY', help: 'SEGÉDIGE', helpnot: 'SEGÉDIGE + NOT', not: 'NOT', ask: 'KÉRDŐSZÓ' };
export const roleColor = (role) => `var(--r-${role === 'helpnot' ? 'help' : role})`;

// kulcs: a cella; szavankent egy szerep, '' = nem nevezzuk meg
const CELL_ROLES = {
    alwhat: ['who', 'act', 'what', 'more'], alfront: ['more', 'who', 'act', 'more'], albook: ['who', 'act', 'what'],
    alam: ['who', 'act', ''], alis: ['who', 'act', ''], alare: ['who', 'act', ''],
    alneg: ['who', 'help', 'not', ''], alq: ['help', 'who', ''],
    aldo: ['help', 'who', 'act', 'more'], aldoes: ['help', 'who', 'act', 'more'], aldont: ['who', 'helpnot', 'act', 'more'], aldid: ['help', 'who', 'act', 'more'],
    alwh: ['ask', 'help', 'who', 'act'], alimp: ['act', 'what'],
    neg: ['who', 'helpnot', 'act'], quest: ['help', 'who', 'act'], whoq: ['ask', 'act', 'what'],
    wordo: ['who', 'act', 'what', 'more', 'more'],
};
export const rolesOf = (key) => CELL_ROLES[key] || null;
