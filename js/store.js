// Adatreteg. Ket mod:
//  - Supabase: valodi belepes, kozos adatbazis, jogok az adatbazis RLS szabalyaiban (supabase/schema.sql)
//  - bemutato: minden a bongeszo localStorage-ben, belepes helyett szerepkor valasztas
// A felulet csak ezt a modult hivja, igy nem kell tudnia, melyik mod fut.
// Itt csak a tartalomjegyzek van, a kod temankent a js/store/ mappaban.

// belepes, a belepett felhasznalo, a tablak alapmuveletei
export { init, takeAuthNotice, setNewPassword, resendConfirm, currentUser, isDemo, offlineSession, signIn, signUp, resetPassword,
    demoUsers, demoLogin, demoReset, signOut, idleSignOut, forgetUser, resumeSession, dropSession, deleteMyAccount } from './store/core.js';
export * from './store/profile.js';     // cel, szintfelmeres, folytatas masik keszuleken
export * from './store/learning.js';    // szoszedet, hibak, haladas, napi pontok, hazi feladat, irasok
export * from './store/reminder.js';    // napi emlekezteto
export * from './store/recordings.js';  // sajat hangfelvetelek
export * from './store/users.js';       // felhasznalok, a tanar diakjai
export * from './store/admin.js';       // Admin > Felhasznalok: kereses, kitiltas, torles
export { banText, banCheck } from './store/ban.js';     // kitiltas
export * from './store/ai.js';          // AI-keresek es a naplojuk
export * from './store/askteacher.js';  // kerdes a tanartol magyarazat kozben
export * from './store/booking.js';     // orafoglalas
export * from './store/support.js';     // kapcsolat, hibabejelentes, ugyfelszolgalat
export * from './store/content.js';     // kozos feladatbank, probavizsgak valaszai
export * from './store/decks.js';       // a tanar bemutatoi
export * from './store/games.js';       // elo parbaj, heti bajnoksag
export * from './store/forum.js';       // forum
export * from './store/settings.js';    // oldal-beallitasok
export * from './store/groups.js';      // csomagok, szerepkorok, telefonszam
export * from './store/report.js';      // heti jelentes e-mailben
export * from './store/log.js';         // tevekenysegnaplo
export * from './store/editlock.js';    // szerkesztesi zar (Modositas gomb)
