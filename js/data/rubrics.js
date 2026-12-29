// Az 5 vizsga íráskészség-értékelési szempontjai (levél- és esszéjavítás, #/essay).
// FONTOS: ugyanez a lista megvan a szerveren is (supabase/functions/ai/index.ts, WRUBRIC) – ha itt változik, ott is kell.
// Forrás: a vizsgaközpontok nyilvános leírásai. ECL: ecl.hu/criteria-for-assessing-writing (5 szempont, 0-5),
// LanguageCert: "Assessing Writing Performance" (4 szempont, 0-3), Cambridge: B1-C1 Writing assessment scale (4 szempont, 0-5).
// Az Origó és a BME részletes javítókulcsa nem nyilvános: a vizsgaleírásaik és a hazai gyakorlat alapján közelítjük (approx: true).

export const WRITING_EXAMS = ['LanguageCert', 'ECL', 'Origó', 'BME', 'Cambridge'];
export const WRITING_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];

export const WRUBRIC = {
    LanguageCert: {
        note: 'LanguageCert: minden feladatot 4 szempont szerint, szempontonként 0–3 ponttal értékelnek (feladatonként max. 12 pont).',
        crit: [
            { id: 'task', hu: 'Feladatteljesítés', en: 'Task fulfilment', max: 3, desc: 'minden tartalmi pont, megfelelő hangnem és szövegtípus, olvasóra gyakorolt hatás' },
            { id: 'grammar', hu: 'Nyelvtan (pontosság és változatosság)', en: 'Accuracy and range of grammar', max: 3, desc: 'nyelvtani pontosság, összetett szerkezetek a szintnek megfelelően' },
            { id: 'vocab', hu: 'Szókincs (pontosság és változatosság)', en: 'Accuracy and range of vocabulary', max: 3, desc: 'szóhasználat, kollokációk, helyesírás, változatosság' },
            { id: 'org', hu: 'Felépítés', en: 'Organisation', max: 3, desc: 'bekezdések, logikus sorrend, kötőszavak, levélformátum' },
        ],
    },
    ECL: {
        note: 'ECL: 5 szempont, mindegyik 0–5 pont (feladatonként max. 25). Ha a kommunikatív hatékonyság 0, az egész feladat 0 pont.',
        crit: [
            { id: 'comm', hu: 'Kommunikatív hatékonyság', en: 'Communicative effectiveness', max: 5, desc: 'a feladat megfelelő teljesítése, minden irányító szempont kifejtése' },
            { id: 'formal', hu: 'Formai pontosság (nyelvtan)', en: 'Formal accuracy', max: 5, desc: 'alaktan és mondattan' },
            { id: 'written', hu: 'Írásbeli pontosság', en: 'Written accuracy', max: 5, desc: 'bekezdések, központozás, helyesírás' },
            { id: 'vocab', hu: 'Szókincs', en: 'Vocabulary', max: 5, desc: 'a szókincs gazdagsága és helyes használata' },
            { id: 'style', hu: 'Stílus', en: 'Style', max: 5, desc: 'pragmatikai és szociolingvisztikai megfelelés: hangnem, regiszter, címzetthez illő nyelv' },
        ],
    },
    'Origó': {
        approx: true,
        note: 'Origó: a tartalom, a szövegalkotás, a szókincs és a nyelvhelyesség számít (itt szempontonként 0–5 ponttal közelítjük). Baráti levélnél a formai elemek (dátum, megszólítás, elköszönés) is számítanak.',
        crit: [
            { id: 'content', hu: 'Tartalom, feladatteljesítés', en: 'Content and task achievement', max: 5, desc: 'minden irányító pont kifejtve, a témánál marad' },
            { id: 'org', hu: 'Szövegalkotás, formai elemek', en: 'Organisation and format', max: 5, desc: 'felépítés, bekezdések, kohézió, levélforma (dátum, megszólítás, elköszönés)' },
            { id: 'vocab', hu: 'Szókincs és stílus', en: 'Vocabulary and register', max: 5, desc: 'változatos, pontos szóhasználat, megfelelő hangnem' },
            { id: 'grammar', hu: 'Nyelvhelyesség, helyesírás', en: 'Grammar and spelling', max: 5, desc: 'nyelvtani pontosság és változatosság, helyesírás' },
        ],
    },
    BME: {
        approx: true,
        note: 'BME: a levelet elsősorban a tartalom (minden irányító szempont) alapján pontozzák, mellette a hangnem, a felépítés, a szókincs és a nyelvhelyesség (itt szempontonként 0–5 ponttal közelítjük).',
        crit: [
            { id: 'content', hu: 'Tartalom (irányító szempontok)', en: 'Content', max: 5, desc: 'mind a négy irányító szempont kifejtve, megfelelő részletességgel' },
            { id: 'register', hu: 'Hangnem, szövegtípus', en: 'Register and text type', max: 5, desc: 'a címzetthez és a szövegtípushoz (levél, fórum) illő hangnem és forma' },
            { id: 'org', hu: 'Szövegszervezés', en: 'Organisation', max: 5, desc: 'logikus felépítés, bekezdések, kötőszavak' },
            { id: 'vocab', hu: 'Szókincs', en: 'Vocabulary', max: 5, desc: 'gazdag, pontos szóhasználat' },
            { id: 'grammar', hu: 'Nyelvhelyesség', en: 'Grammar', max: 5, desc: 'nyelvtani pontosság és helyesírás' },
        ],
    },
    Cambridge: {
        note: 'Cambridge (B1 Preliminary, B2 First, C1 Advanced): 4 szempont, mindegyik 0–5 (feladatonként max. 20).',
        crit: [
            { id: 'content', hu: 'Tartalom', en: 'Content', max: 5, desc: 'minden tartalom releváns, az olvasó mindent megtud, amit kell' },
            { id: 'ca', hu: 'Kommunikatív teljesítmény', en: 'Communicative Achievement', max: 5, desc: 'a szövegtípus konvenciói, hangnem, az olvasó figyelmének megtartása' },
            { id: 'org', hu: 'Felépítés', en: 'Organisation', max: 5, desc: 'kohézió, kötőszavak, bekezdések, logikus szerkezet' },
            { id: 'lang', hu: 'Nyelvhasználat', en: 'Language', max: 5, desc: 'nyelvtani és lexikai változatosság és pontosság' },
        ],
    },
};

export const TEXT_TYPES = {
    letter_formal: 'Hivatalos levél / e-mail',
    letter_informal: 'Baráti levél / e-mail',
    essay: 'Esszé (érvelő fogalmazás)',
    article: 'Cikk',
    review: 'Kritika, ajánló',
    report: 'Beszámoló, jelentés',
    proposal: 'Javaslat',
    forum: 'Fórum-hozzászólás',
    blog: 'Blogbejegyzés',
    story: 'Történet',
};

// melyik vizsgán milyen szövegtípus fordul elő (tájékoztató)
export const EXAM_TYPES = {
    LanguageCert: ['letter_formal', 'letter_informal', 'essay', 'article', 'report', 'review', 'story'],
    ECL: ['letter_formal', 'letter_informal', 'essay', 'article', 'report', 'blog', 'forum'],
    'Origó': ['letter_informal', 'letter_formal', 'forum', 'blog', 'essay'],
    BME: ['letter_informal', 'letter_formal', 'forum'],
    Cambridge: ['essay', 'letter_formal', 'letter_informal', 'article', 'review', 'report', 'proposal', 'story'],
};

// javasolt terjedelem (szó) vizsgánként és szintenként – a feladat saját előírása felülírja
export const WORD_RANGE = {
    LanguageCert: { A1: [30, 50], A2: [50, 80], B1: [100, 150], B2: [150, 200], C1: [200, 250] },
    ECL: { A1: [30, 50], A2: [50, 80], B1: [120, 160], B2: [180, 220], C1: [220, 260] },
    'Origó': { A1: [30, 50], A2: [50, 80], B1: [100, 150], B2: [150, 200], C1: [200, 250] },
    BME: { A1: [30, 50], A2: [50, 80], B1: [120, 150], B2: [170, 200], C1: [200, 250] },
    Cambridge: { A1: [20, 40], A2: [25, 45], B1: [80, 100], B2: [140, 190], C1: [220, 260] },
};

// levélnél a LanguageCert külön terjedelmet kér a hivatalos és a baráti szövegre (a vizsgaközpont kézikönyve szerint)
const LC_LETTER = { B1: [[70, 100], [100, 120]], B2: [[100, 150], [150, 200]], C1: [[150, 200], [250, 300]] };
export const letterRange = (exam, level, friend) => (exam === 'LanguageCert' && LC_LETTER[level]?.[friend ? 1 : 0]) || WORD_RANGE[exam][level];

export function rubricOf(exam) { return WRUBRIC[exam] || WRUBRIC.ECL; }
export function rubricMax(exam) { return rubricOf(exam).crit.reduce((a, c) => a + c.max, 0); }
