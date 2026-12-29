// Az ejszakankent keszulo probavizsgak (content_items, kind 'exam'): a listajuk ide toltodik be, es a beepitett
// probavizsgak koze kerul, igy a Vizsgak oldal, a szimulator, a jegybecsles es a hazi feladat ugyanugy hasznalja.
// A helyes valaszok ezeknel is csak a szerveren vannak (exam_keys), beadaskor a grade_exam adja vissza.
import * as store from './store.js';
import { addExams, setExamSource } from './data/exams.js';

const FRESH = 10 * 60e3;
let at = 0, who = '', job = null;

// a jovahagyott probavizsgak listaja; 10 percenkent legfeljebb egyszer kerdezi le
export function syncAiExams() {
    const user = store.currentUser();
    if (!user) return Promise.resolve();
    if (job && who === user.id && Date.now() - at < FRESH) return job;
    at = Date.now(); who = user.id;
    job = store.contentList('exam')
        .then(rows => addExams(rows.filter(r => r.status === 'approved' && r.meta?.list).map(r => r.meta.list).sort((a, b) => a.set - b.set)))
        .catch(() => { at = 0; });      // nincs net, vagy az ejszakai-gyartas.sql meg nem futott le: a beepitettek akkor is megvannak
    return job;
}

setExamSource(async (id) => (await store.contentGet(id.slice(4)))?.data?.exam || null);
