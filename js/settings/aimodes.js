// Admin > Beallitasok: az AI-funkciok listaja, alapertelmezett keretei es becsult ara.

// alapertelmezett AI-korlatok (ugyanaz, mint a supabase/ai-koltseg.sql kezdo beallitasa); -1 = korlatlan
export const AI_DEFAULTS = {
    budget_usd: 30,
    roles: {
        student: { total: 60, chat: 40, word: 40, check_text: 10, exercises: 10, check_sentence: 20, gen_reading: 3, gen_letter: 3, mock_part: 3, gen_book_plan: 1, gen_book_chapter: 30, photo_words: 5, oral_turn: 40, oral_score: 4, hear_speech: 6, mark_writing: 6, grade_writing: 5, mirror: 20, hunglish: 6, self_pack: 2, teach_back: 30, ask_teacher: 20, teacher_voice: 20 },
        teacher: { total: 200, chat: 100, word: 100, check_text: 40, exercises: 30, check_sentence: 40, gen_reading: 15, gen_letter: 15, mock_part: 15, gen_book_plan: 3, gen_book_chapter: 80, photo_words: 20, oral_turn: 120, oral_score: 15, hear_speech: 30, mark_writing: 30, grade_writing: 30, mirror: 60, hunglish: 20, self_pack: 6, teach_back: 80, ask_teacher: 60, teacher_voice: 60 },
        admin: { total: -1 },
    },
};
// AI-funkciok: nev, es egy tipikus hivas becsult tokenszama [be, ki] (a koltsegbecsleshez)
export const AI_MODES = [
    ['total', 'Összes AI-kérés naponta', null],
    ['chat', 'AI segítő, beszélgetés, szerepjáték', [4000, 600]],
    ['word', 'Szómagyarázat (szókártya)', [300, 250]],
    ['check_text', 'Szöveg- és levéljavítás, beszédértékelés', [1500, 1500]],
    ['exercises', 'AI-gyakorlófeladat', [600, 1200]],
    ['check_sentence', 'Mondatjavítás', [400, 400]],
    ['gen_reading', 'Új olvasmány', [600, 2500]],
    ['gen_letter', 'Új levélfeladat', [500, 2000]],
    ['mock_part', 'Új vizsgafeladat', [700, 3000]],
    ['gen_book_plan', 'Új könyv (terv)', [600, 1500]],
    ['gen_book_chapter', 'Könyvfejezet (A1: 12, C1: 26 kell egy könyvhöz)', [2500, 4500]],
    ['photo_words', 'Fotóból szókártya (képfelismerés)', [1500, 1200]],
    ['oral_turn', 'AI szóbeli vizsgáztató: egy kérdés (egy vizsga kb. 12-16)', [900, 120]],
    ['oral_score', 'AI szóbeli vizsga pontozása', [3500, 1500]],
    ['hear_speech', 'Kiejtés meghallgatása (45 mp-es felvétel)', [2300, 900]],
    ['mark_writing', 'Írásbeli javítás hivatalos szempontokkal (szimulátor)', [1500, 1800]],
    ['grade_writing', 'Levél- és esszéjavítás pontszámmal (vizsgánként)', [2500, 4000]],
    ['mirror', 'Magyar-angol tükörmondat', [400, 900]],
    ['hunglish', 'Hunglish-szűrő', [900, 1200]],
    ['self_pack', 'Szóbeli puska rólad (8 válasz)', [700, 3500]],
    ['teach_back', 'Fordított óra: egy válasz', [1200, 300]],
    ['ask_teacher', 'Kérdés a tanártól magyarázat közben (csak az új kérdés)', [1500, 450]],
    ['teacher_voice', 'A tanár hangja: egy új válasz felolvasása (kb. 25 mp)', [200, 750]],      // a hang dragabb tokenje szoveges tokenre atszamolva
];
export const ROLES = [['student', 'Diák'], ['teacher', 'Tanár'], ['admin', 'Admin']];
const AUTO_NAMES = { mock_exam: 'Próbavizsga (egy rész)', gen_grammar: 'Nyelvtani feladatsor', gen_words: 'Új szavak', error: 'Sikertelen próbálkozás' };
export const ModeName = (k) => k.startsWith('auto_') ? 'Automatikus: ' + (AUTO_NAMES[k.slice(5)] || (AI_MODES.find(m => m[0] === k.slice(5)) || [k, k.slice(5)])[1]) : (AI_MODES.find(m => m[0] === k) || [k, k === 'support' ? 'Ügyfélszolgálat: válasz a kérésekre' : k])[1];

// Gemini 3.8 Flash ara (USD / 1M token): 2026 vegeig 0,75 / 3,75, 2027-tol 1,50 / 7,50
function prices(d = new Date()) { return d < new Date('2027-01-01') ? [0.75, 3.75] : [1.5, 7.5]; }
export const Usd = (x) => '$' + (x < 0.1 ? x.toFixed(3) : x.toFixed(2));
export const Est = (tok, d) => { const [pi, po] = prices(d); return tok ? (tok[0] * pi + tok[1] * po) / 1e6 : 0; };

// a keret mezoje: ures = korlatlan (-1)
export const limitOf = (v) => { const t = String(v).trim(); return t === '' ? -1 : Math.max(-1, Math.round(Number(t))); };
