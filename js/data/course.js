// Nyelvtan tanfolyam: lepesrol lepesre, a magyar nyelvtani jegyzetek bevett sorrendjeben (sajat szoveggel).
// Minden lepes: magyarazat (a lecke), aztan szakaszos gyakorlas a gramgen.js vegtelen feladataibol.
// A kovetkezo lepes akkor nyilik meg, ha az elozo kesz (vagy a "Mar tudom" tesztet 90%-ra megirta).
// A sajat szintednel alacsonyabb szintek lepesei mind nyitva vannak (de a teszttel itt is kipipalhatod oket).
// level: a KER (CEFR) szint, amelyikhez az adott nyelvtan kell (az English Profile szokasos besorolasa szerint, kerekitve).
// topics: a gramgen.js temai (vegtelen, szakaszos gyakorlas); topics nelkul a lecke sajat feladatai + AI-feladatok.
// late: utolag felvett lepes; nem zarja el az utana kovetkezot attol, aki mar tul volt rajta
export const STEPS = [
    // A1
    { id: 'be', title: 'A „to be” ige: am, is, are', en: 'to be', lesson: 'g-to-be', topics: ['be'], level: 'A1' },
    { id: 'ps', title: 'Egyszerű jelen', en: 'Present Simple', lesson: 'g-present-simple', topics: ['ps'], level: 'A1' },
    { id: 'this', title: 'this/that, birtokos szavak', en: 'this, my, your', lesson: 'g-this-possessive', topics: ['this'], level: 'A1' },
    { id: 'havegot', title: 'have got', en: 'have got', lesson: 'g-have-got', topics: ['havegot'], level: 'A1' },
    { id: 'articles', title: 'Névelők: a, an, the', en: 'Articles', lesson: 'g-articles', topics: ['articles'], level: 'A1' },
    { id: 'pc', title: 'Folyamatos jelen', en: 'Present Continuous', lesson: 'g-present-continuous', topics: ['pc'], level: 'A1' },
    { id: 'someany', title: 'some, any, much, many', en: 'Quantifiers', lesson: 'g-some-any', topics: ['someany'], level: 'A1' },
    { id: 'can', title: 'can, felszólítás', en: 'can, imperative', lesson: 'g-can-imperative', topics: ['can'], level: 'A1' },
    { id: 'prep', title: 'in, on, at', en: 'Prepositions', lesson: 'g-prepositions-time-place', topics: ['prep'], level: 'A1' },
    { id: 'plural', title: 'Többes szám: child, children', en: 'Plurals', lesson: 'g-plural', topics: ['plural'], level: 'A1', late: true },
    { id: 'thereis', title: 'there is / there are', en: 'There is / there are', lesson: 'g-there-is', topics: ['thereis'], level: 'A1', late: true },
    // A2
    { id: 'past', title: 'Egyszerű múlt', en: 'Past Simple', lesson: 'g-past-simple', topics: ['past'], level: 'A2' },
    { id: 'pastc', title: 'Folyamatos múlt', en: 'Past Continuous', lesson: 'g-past-continuous', topics: ['pastc'], level: 'A2' },
    { id: 'future', title: 'Jövő idő: will és going to', en: 'Future', lesson: 'g-future', topics: ['will', 'going'], level: 'A2' },
    { id: 'comp', title: 'Fokozás', en: 'Comparison', lesson: 'g-comparison', topics: ['comp'], level: 'A2' },
    { id: 'must', title: 'must, have to', en: 'Obligation', lesson: 'g-must-have-to', topics: ['must'], level: 'A2' },
    { id: 'linking', title: 'Kötőszavak, összetett mondatok', en: 'Linking words', lesson: 'g-linking', topics: ['linking'], level: 'A2' },
    { id: 'tofor', title: 'to vagy for?', en: 'to / for', lesson: 'g-to-for', topics: ['tofor'], level: 'A2' },
    { id: 'domake', title: 'do vagy make?', en: 'do / make', lesson: 'g-do-make', topics: ['domake'], level: 'A2' },
    { id: 'gerund', title: '-ing vagy to + ige?', en: 'Gerund & infinitive', lesson: 'g-gerund-infinitive', topics: ['gerund'], level: 'A2' },
    { id: 'adverb', title: 'Melléknév vagy határozó: good, well', en: 'Adjective or adverb', lesson: 'g-adverb', topics: ['adverb'], level: 'A2', late: true },
    { id: 'saytell', title: 'say vagy tell?', en: 'say / tell', lesson: 'g-say-tell', topics: ['saytell'], level: 'A2', late: true },
    // B1
    { id: 'pp', title: 'Befejezett jelen', en: 'Present Perfect', lesson: 'g-present-perfect', topics: ['pp'], level: 'B1' },
    { id: 'ppc', title: 'Befejezett folyamatos jelen', en: 'Present Perfect Continuous', lesson: 'g-present-perfect', topics: ['ppc'], level: 'B1' },
    { id: 'pastp', title: 'Befejezett múlt', en: 'Past Perfect', lesson: 'g-past-perfect', topics: ['pastp'], level: 'B1' },
    { id: 'usedto', title: 'used to', en: 'used to', lesson: 'g-used-to', topics: ['usedto'], level: 'B1' },
    { id: 'cond1', title: 'Feltételes mondatok: 0., 1. és 2. típus', en: 'Conditionals 0-1-2', lesson: 'g-conditionals', topics: ['c0', 'c1', 'c2'], level: 'B1' },
    { id: 'relative', title: 'Vonatkozó mondatok', en: 'Relative clauses', lesson: 'g-relative', topics: ['relative'], level: 'B1' },
    { id: 'passive', title: 'Szenvedő szerkezet', en: 'Passive Voice', lesson: 'g-passive', topics: ['passive'], level: 'B1' },
    { id: 'reported', title: 'Függő beszéd', en: 'Reported speech', lesson: 'g-reported-speech', topics: ['reported'], level: 'B1' },
    { id: 'tags', title: 'Utókérdés: …, don’t you?', en: 'Question tags', lesson: 'g-tags', topics: ['tags'], level: 'B1', late: true },
    { id: 'sodoi', title: 'Én is, én sem: So do I', en: 'So do I / Neither do I', lesson: 'g-so-do-i', topics: ['sodoi'], level: 'B1', late: true },
    { id: 'sincefor', title: 'since vagy for? Hétfő óta, három napja', en: 'since / for', lesson: 'g-since-for', topics: ['sincefor'], level: 'B1', late: true },
    { id: 'todoing', title: 'stop to do vagy stop doing?', en: 'to do / doing', lesson: 'g-to-doing', topics: ['todoing'], level: 'B1', late: true },
    // B2
    { id: 'cond2', title: 'Feltételes mondatok: 3. és vegyes típus', en: 'Third & Mixed Conditionals', lesson: 'g-conditionals', topics: ['c3', 'cmix'], level: 'B2' },
    { id: 'wish', title: 'Bárcsak: I wish', en: 'Wishes', lesson: 'g-wish', topics: ['wish'], level: 'B2' },
    { id: 'modals', title: 'Valószínűség: must be, can\'t be, might have', en: 'Modals of deduction', lesson: 'g-modals-probability', topics: ['modals'], level: 'B2' },
    { id: 'future2', title: 'Folyamatos és befejezett jövő', en: 'Future Continuous & Perfect', lesson: 'g-future-more', topics: ['futc', 'futp'], level: 'B2' },
    { id: 'caus', title: 'Műveltetés', en: 'Causative', lesson: 'g-causative', topics: ['caus', 'make'], level: 'B2' },
    { id: 'order', title: 'Szórend minden igeidőben (összefoglaló)', en: 'Word Order Review', lesson: 'g-word-order', topics: ['mix-tenses'], level: 'B2' },
    // C1
    { id: 'inversion', title: 'Inverzió és kiemelés', en: 'Inversion', lesson: 'g-inversion', topics: ['inversion'], level: 'C1' },
    { id: 'pastmod', title: 'Kellett volna, nyerhettünk volna', en: 'Past Modals', lesson: 'g-past-modals', topics: ['pastmod'], level: 'C1', late: true },
    { id: 'participle', title: 'Rövidítés igenévvel: Having finished…', en: 'Participle Clauses', lesson: 'g-participle', topics: ['participle'], level: 'C1', late: true },
    { id: 'saidto', title: 'Azt mondják róla: He is said to…', en: 'Reporting Passive', lesson: 'g-said-to', topics: ['saidto'], level: 'C1', late: true },
    { id: 'subj', title: 'Kötőmód: I suggest that he go', en: 'Subjunctive', lesson: 'g-subjunctive', topics: ['subj'], level: 'C1', late: true },
    { id: 'invif', title: 'Ha, de if nélkül: Had I known', en: 'Inverted Conditionals', lesson: 'g-inverted-if', topics: ['invif'], level: 'C1', late: true },
    { id: 'contrast', title: 'Ellentét: despite, whereas, unless', en: 'Contrast and Condition', lesson: 'g-contrast', topics: ['contrast'], level: 'C1', late: true },
    { id: 'nominal', title: 'Hivatalos stílus: igéből főnév', en: 'Nominalisation', lesson: 'g-nominal', topics: ['nominal'], level: 'C1', late: true },
    { id: 'all', title: 'Nagy összefoglaló: minden szerkezet vegyesen', en: 'Grand Review', lesson: 'g-word-order', topics: ['mix-all'], level: 'C1' },
];
export const COURSE_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];

// szakaszok: ennyi HELYES valasz kell, es az utolso 10 valasz legalabb 80%-a legyen jo
export const STAGES = [
    { k: 'choice', name: 'Felismerés', hu: 'Válaszd ki a helyes mondatot.', goal: 15 },
    { k: 'fill', name: 'Kitöltés', hu: 'Írd be az igét a helyes alakban.', goal: 25 },
    { k: 'transform', name: 'Átalakítás', hu: 'Tedd tagadóvá, kérdővé, vagy írd át.', goal: 20 },
    { k: 'order', name: 'Szórend', hu: 'Rakd sorba a szavakat.', goal: 15 },
    { k: 'mixed', name: 'Vegyes ismétlés', hu: 'Minden feladattípus, a korábbi lépések anyagával keverve.', goal: 30 },
];
export const MIN_ACC = 0.8;          // az utolso 10 valasz pontossaga
export const TEST_N = 12, TEST_PASS = 0.9;  // "Mar tudom" teszt
export const REVIEW_DAYS = [7, 21, 60, 150]; // kesz lepes ismetlese ennyi nap mulva (egyre ritkabban)
export const REVIEW_N = 10;

export const stepById = (id) => STEPS.find(s => s.id === id);
