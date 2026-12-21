// Probavizsgak. Minden szoveg es feladat sajat, eredeti anyag: csak a vizsgak FELADATTIPUSAIT
// kovetik (pl. Cambridge szoképzés, Origó közvetítés), a vizsgakozpontok anyagait nem.
//
// Feladat (part) mezoi:
//   skill: reading | listening | use | writing | speaking | translation | mediation
//   kind:  choice (feleletválasztós) | gap (beírós) | pick (közös listából választós) | text (szabad szöveg, AI értékeli) | speak
//   text:  olvasott szöveg; [1], [2] ... = hely, ahova a pick/gap elem tartozik
//   script: hallott szöveg [[beszélő, mondat], ...] (a böngésző olvassa fel, a megoldás után olvasható)
//   bank:  pick feladatnal a valaszthato elemek [[betu, szoveg], ...]
//   items: choice: {q, o:[...]} | gap: {q} | pick: {q}
//   text feladat: task, min, max (szoszam) ; speak: prompts
//
// A HELYES VALASZOK NINCSENEK ITT: a probavizsgak teljes forrasa a projekt privat mappajaban van,
// a weboldalra a tools/vizsgakulcs.mjs altal generalt exams_list.js kerul (valaszok nelkul), a kulcsok
// a Supabase exam_keys tablajaba (supabase/valaszkulcs.sql), es csak beadas utan jonnek le (grade_exam).
// A vizsgagyakorlo (PRACTICE) es az AI-feladatok kulcsa tovabbra is a bongeszoben van.

export const EXAM_INFO = {
    LanguageCert: 'Brit vizsgaközpont, Magyarországon államilag elismert. Írásbeli (Listening, Reading, Writing) és szóbeli (Speaking) rész, külön is letehető.',
    ECL: 'Európai nyelvvizsga-rendszer A2–C1 szinten. Négy készség: olvasás, írás, hallás, beszéd, mindegyik külön pontozva.',
    'Origó': 'Hazai vizsga B1–C1 szinten. A kétnyelvű változatban a kérdések egy része magyarul van, és van közvetítés (angolból magyarra).',
    BME: 'Hazai vizsga, általános és szaknyelvi változatban. A kétnyelvű formában fordítás is van.',
    Cambridge: 'Nemzetközi vizsga (B1 Preliminary, B2 First, C1 Advanced). A Use of English rész sok nyelvtani-szókincs feladatot ad. Nem jár le.',
};
import { EXAMS_LIST } from './exams_list.js';
import { PRACTICE } from './practice/index.js';
export { PRACTICE };
export const EXAMS = EXAMS_LIST;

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
