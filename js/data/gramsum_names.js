// Hogy hivjak angolul? A tanar a magyarazat vegen mondja ki, hogy a diak elobb ertse, es csak utana kapjon nevet.
// Itt az all, ahol a cella sajat angol felirata (name[1]) nem maga a nyelvtani nev.
const NAMES = {
    'pass-pres': 'Present Simple Passive', 'pass-past': 'Past Simple Passive', 'pass-will': 'Future Simple Passive', 'pass-contpres': 'Present Continuous Passive', 'pass-contpast': 'Past Continuous Passive',
    'pass-perfpres': 'Present Perfect Passive', 'pass-perfpast': 'Past Perfect Passive', 'pass-perfwill': 'Future Perfect Passive', 'pass-given': 'Passive with two objects',
    'caus-pres': 'Causative', 'caus-past': 'Past Causative', 'caus-will': 'Future Causative', 'caus-contpres': 'Continuous Causative', 'caus-perfpres': 'Perfect Causative',
    'caus-person': 'Active Causative', 'caus-get': 'Active Causative', 'caus-make': 'Make and let',
    'going-pres': 'Going to Future', 'going-past': 'Future in the past', 'going-will': 'Future forms',
    'irr-pres': 'Irregular verbs', 'irr-past': 'Irregular verbs', 'irr-will': 'Irregular verbs', 'state-pres': 'Stative verbs', 'state-past': 'Stative verbs', 'state-will': 'Stative verbs',
    'can-pres': 'Modal verbs of ability', 'can-past': 'Modal verbs of ability', 'can-will': 'Modal verbs of ability', 'must-pres': 'Modal verbs of obligation', 'must-past': 'Modal verbs of obligation', 'must-will': 'Modal verbs of obligation',
    tof: 'Prepositions', tofv: 'Clauses of purpose', prepo: 'Prepositions of time', prepl: 'Prepositions of place', sincef: 'Time expressions', domk: 'Collocations', sayt: 'Reporting verbs',
    ing: 'Gerund or infinitive', stopd: 'Gerund or infinitive', nothe: 'Zero article', some: 'Quantifiers', muchm: 'Quantifiers', fewl: 'Quantifiers', anyb: 'Indefinite pronouns', allike: 'Like and would like', geothe: 'Articles with place names', willg: 'Future forms', musth: 'Modal verbs of obligation',
    whenf: 'Time clauses', used: 'Past habits', beused: 'Be used to', preping: 'Preposition and gerund', wishr: 'Wishes', there: 'There is and there are', dem: 'Demonstratives', objp: 'Pronouns', posss: 'Possessives', bothe: 'Both, either and neither',
    tooen: 'Too and enough', sosuch: 'So and such', adv: 'Adjectives and adverbs', eding: 'Participle adjectives',
    shave: 'Past modals', mbe: 'Modals of deduction', mhave: 'Past modals of deduction', ratherr: 'Would rather', better: 'Had better', ittime: 'It’s time', unl: 'Conditional clauses', aslong: 'Conditional clauses',
    desp: 'Clauses of contrast', wheras: 'Clauses of contrast', sothat: 'Clauses of purpose', sothatt: 'Clauses of result', nondef: 'Non-defining relative clauses', seehim: 'Verbs of perception',
    cleft: 'Cleft sentences', whatc: 'Cleft sentences', dodo: 'Emphatic do', themore: 'Double comparatives', saidto: 'Passive reporting structures',
};
// a Keveres fulon a mar ismert szerkezetek jonnek vissza, ott nincs uj nev
export const englishName = ({ key, cell }) => (key.startsWith('mix-') ? '' : NAMES[key] || cell.name[1]);
// a lapon a nev mellett a kulcsszavak is ott vannak: Stative verbs: know, like, want
export const englishLabel = (entry) => {
    const name = englishName(entry), words = entry.cell.name[1];
    return !name || name === words || /^(Passive|Causative|Irregular)/.test(words) ? name || words : `${name}: ${words}`;
};
