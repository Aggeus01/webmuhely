// Leveliras vazzal: a tanar angol magyarazata, mondatonkent a magyar melle allitva, szovegfajtankent egy fajlban. Csak akkor toltodik le, ha a diak angolra kapcsol.
// Kulcs: a magyar mondat, ahogy a tanar mondja (talk.js), ertek: ugyanaz angolul, egyszeru szavakkal, teljes mondatokban.
// Ami csak egy angol mondat magyar forditasa, ott '' all (angolul kimarad), vagy koruliras: mirol szol a mondat.
// Ha a magyar szoveg valtozik, a parjat is at kell irni (a teszt szol: tests/angol-levelek.test.mjs), utana a hang: python tools/lecke-hang.py en-level-<fajta>
const PARTS = {
    'level-miert': () => import('./miert.js'), 'level-dontes': () => import('./dontes.js'), 'level-kotes': () => import('./kotes.js'),
    'level-complaint': () => import('./complaint.js'), 'level-help': () => import('./help.js'), 'level-info': () => import('./info.js'), 'level-booking': () => import('./booking.js'),
    'level-apply': () => import('./apply.js'), 'level-thanks': () => import('./thanks.js'), 'level-sorry': () => import('./sorry.js'), 'level-invite': () => import('./invite.js'),
    'level-cancel': () => import('./cancel.js'), 'level-advice': () => import('./advice.js'), 'level-news': () => import('./news.js'),
    'level-essay': () => import('./essay.js'), 'level-article': () => import('./article.js'), 'level-report': () => import('./report.js'), 'level-story': () => import('./story.js'),
    shared: () => import('./shared.js'),    // amit tobb fajtanal is elmond
};
export const ENGLISH_LETTERS = Object.keys(PARTS).filter(id => id !== 'shared');
const text = new Map(), loaded = new Set();
export const loadLetterEnglish = (voice) => Promise.all([voice, 'shared'].filter(id => PARTS[id] && !loaded.has(id)).map(async (id) => {
    Object.entries((await PARTS[id]()).TEXT).forEach(([hu, en]) => text.set(hu, en));
    loaded.add(id);
}));
// undefined = nincs (vagy meg nem toltodott be), '' = angolul nem kell kulon kimondani
export const letterEnglish = (hungarian) => text.get(hungarian);
