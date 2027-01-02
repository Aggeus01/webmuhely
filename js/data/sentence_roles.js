// A mondat reszei (alany, ige, targy ...): a nevuk, es hogy a Nyelvtan roviden melyik cellajaban melyik szo mi.
// A szinek: css/structure.css (--r-...). Szandekosan masok, mint a harom ido szinei (js/timecolors.js).
export const ROLES = { who: 'ALANY', act: 'IGE', main: 'FŐIGE', what: 'TÁRGY', more: 'BŐVÍTMÉNY', help: 'SEGÉDIGE', helpnot: 'SEGÉDIGE + NOT', not: 'NOT', ask: 'KÉRDŐSZÓ' };
export const roleColor = (role) => `var(--r-${{ helpnot: 'help', main: 'act' }[role] || role})`;

// kulcs: a cella; szavankent egy szerep, '' = nem nevezzuk meg
const CELL_ROLES = {
    styn: ['help', 'who', 'main', 'what', 'more'], stwh: ['ask', 'help', 'who', 'main', 'what', 'more'], stwho: ['ask', 'act', 'what', 'more'],
    stneg: ['who', 'help', 'not', 'main', 'what', 'more'], stbe: ['who', 'help', 'not', ''], stnegq: ['helpnot', 'who', 'main', 'what', 'more'], stpass: ['who', 'help', 'main', 'more'],
    alwhat: ['who', 'act', 'what', 'more'], alfront: ['more', 'who', 'act', 'more'], albook: ['who', 'act', 'what'],
    alam: ['who', 'act', ''], alis: ['who', 'act', ''], alare: ['who', 'act', ''],
    alneg: ['who', 'help', 'not', ''], alq: ['help', 'who', ''],
    aldo: ['help', 'who', 'main', 'more'], aldoes: ['help', 'who', 'main', 'more'], aldont: ['who', 'helpnot', 'main', 'more'], aldid: ['help', 'who', 'main', 'more'],
    alwh: ['ask', 'help', 'who', 'main'], alimp: ['act', 'what'],
    neg: ['who', 'helpnot', 'main'], quest: ['help', 'who', 'main'], whoq: ['ask', 'act', 'what'],
    wordo: ['who', 'act', 'what', 'more', 'more'],
};
export const rolesOf = (key) => CELL_ROLES[key] || null;
