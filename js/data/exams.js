// Probavizsgak. Minden szoveg es feladat sajat, eredeti anyag: csak a vizsgak FELADATTIPUSAIT
// kovetik (pl. Cambridge szoképzés, Origó közvetítés), a vizsgakozpontok anyagait nem.
//
// Feladat (part) mezoi:
//   skill: reading | listening | use | writing | speaking | translation | mediation
//   kind:  choice (feleletválasztós) | gap (beírós) | pick (közös listából választós) | text (szabad szöveg, AI értékeli) | speak
//   text:  olvasott szöveg; [1], [2] ... = hely, ahova a pick/gap elem tartozik
//   script: hallott szöveg [[beszélő, mondat], ...] (a böngésző olvassa fel, a megoldás után olvasható)
//   bank:  pick feladatnal a valaszthato elemek [[betu, szoveg], ...]
//   items (csak a js/data/exams/<id>.js-ben; a listaban n = a kerdesek szama): choice: {q, o:[...]} | gap: {q} | pick: {q}
//   text feladat: task, min, max (szoszam) ; speak: prompts
//
// A HELYES VALASZOK NINCSENEK ITT: a probavizsgak teljes forrasa a projekt privat mappajaban van,
// a weboldalra a tools/vizsgakulcs.mjs altal generalt exams_list.js kerul (valaszok nelkul), a kulcsok
// a Supabase exam_keys tablajaba (supabase/valaszkulcs.sql), es csak beadas utan jonnek le (grade_exam).
// A vizsgagyakorlo (PRACTICE) es az AI-feladatok kulcsa tovabbra is a bongeszoben van.

export const EXAM_INFO = {
    LanguageCert: 'Brit vizsgaközpont, Magyarországon államilag elismert (B1, B2, C1). Írásbeli (Listening, Reading, Writing) és szóbeli (Speaking) rész, külön is letehető. Részenként 50% kell.',
    ECL: 'Európai nyelvvizsga A2–C1 szinten. Négy készség: olvasás, írás, hallás, beszéd. Összesen 60% kell, és készségenként legalább 40%.',
    'Origó': 'Az ELTE vizsgája B1–C1 szinten. A teljes próbavizsgák az egynyelvű (MONO) vizsgát követik, a rövid próbák a kétnyelvűt, amelyben közvetítés is van. Összesen 60% kell, és készségenként legalább 40%.',
    BME: 'A Műegyetem vizsgája B1–C1 szinten. A teljes próbavizsgák az egynyelvű vizsgát követik, a rövid próbák a kétnyelvűt, amelyben fordítás is van. Összesen 60% kell, és készségenként legalább 40%.',
    Cambridge: 'Nemzetközi vizsga (A2 Key, B1 Preliminary, B2 First, C1 Advanced). A Use of English rész sok nyelvtani-szókincs feladatot ad. Az összpontszám számít, készségenként nincs külön minimum.',
};

// sikerhatar (%): total = osszesen, min = keszsegenkent legalabb (0: nincs ilyen szabaly)
export function passRule(exam) {
    if (exam && exam.exam === 'LanguageCert') return { total: 50, min: /^A/.test(exam.level) ? 0 : 50 };
    if (exam && exam.exam === 'Cambridge') return { total: 60, min: 0 };
    return { total: 60, min: 40 };
}
export function passText(exam) {
    const r = passRule(exam);
    return r.min === r.total ? `minden készségből legalább ${r.min}%` : `összesen ${r.total}%${r.min ? `, és minden készségből legalább ${r.min}%` : ''}`;
}

import { EXAMS_LIST } from './exams_list.js';
import { PRACTICE } from './practice/index.js';
export { PRACTICE };
// EXAMS: csak a rovid lista (cimek, reszek). A feladatok szovege vizsgankent kulon fajl, loadExam() tolti be.
export const EXAMS = EXAMS_LIST;

// az ejszakankent keszulo probavizsgak (js/aiexams.js) is ide kerulnek, x-g-<uuid> azonositoval; a szoveguk az adatbazisbol jon
export function addExams(list) {
    for (const e of list) if (!EXAMS.some(x => x.id === e.id)) {
        // a sajat csaladja es szintje teljes hosszu vizsgai utan, a rovid proba ele
        const i = EXAMS.findLastIndex(x => x.exam === e.exam && x.level === e.level && x.full);
        EXAMS.splice(i < 0 ? EXAMS.length : i + 1, 0, e);
    }
}
let source = null;
export function setExamSource(fn) { source = fn; }

const loaded = new Map();
export async function loadExam(id) {
    const e = examById(id);
    if (!e || (e.parts || []).every(p => !p.n || p.items)) return e;
    if (e.ai && !loaded.has(id)) {
        const full = source && await source(id);
        if (!full) throw new Error('A próbavizsga most nem töltődött be. Frissítsd az oldalt.');
        loaded.set(id, full);
    }
    if (!loaded.has(id)) loaded.set(id, (await import(e.practice ? `./practice/long/${id}.js` : `./exams/${id}.js`)).default);
    return loaded.get(id);
}
// egy vizsga adott szintu feladatsorai: elol a teljes hosszusaguak
export function examsOf(family, level) { return EXAMS.filter(e => e.exam === family && e.level === level); }

// a vizsgakozpontok hivatalos, ingyenes mintafeladatai
export const EXAM_LINKS = {
    LanguageCert: 'https://www.languagecert.org/en/language-exams/english/languagecert-international-esol/b2-communicator-2281',
    ECL: 'https://ecl.hu/mintafeladatok/',
    'Origó': 'https://www.onyc.hu/mintafeladatok',
    BME: 'http://www.bmenyelvvizsga.bme.hu/hu/letoltheto_feladatok/vizsga_elott',
    Cambridge: 'https://www.cambridgeenglish.org/exams-and-tests/qualifications/first/preparation/',
};

export const SKILL_HU = {
    reading: 'Olvasás', listening: 'Hallás', use: 'Nyelvhelyesség', writing: 'Írás',
    speaking: 'Beszéd', translation: 'Fordítás', mediation: 'Közvetítés',
};

export function examById(id) { return EXAMS.find(e => e.id === id) || PRACTICE.find(e => e.id === id); }
