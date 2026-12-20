// Az oldal funkcioi (menupontok) egy helyen. Ebbol epul a menu, es ebbol keszul az Admin > Beallitasok
// lathatosagi tablazata: minden itt felsorolt funkcio ki-be kapcsolhato szerepkorönkent es felhasznalonkent.
// UJ FUNKCIO: ide kell felvenni egy sort (id, menucim, ikon, utvonal-elotagok), es automatikusan megjelenik
// a menuben es a beallitasokban is.
//   menu: false  -> nincs a felso menuben, de a lathatosaga allithato (pl. AI segito gomb, szintfelmero)
//   roles        -> csak ezeknek a szerepkoroknek (pl. Tanari)
//   badge        -> a menupont mellett szamlalo ('due' = esedekes szavak, 'hw' = hazi)
export const FEATURES = [
    { id: 'plus', label: 'Csak nálunk', icon: 'fa-star', href: '#/plus', paths: ['/plus'] },
    { id: 'homework', label: 'Házi', icon: 'fa-thumbtack', href: '#/homework', paths: ['/homework'], badge: 'hw' },
    { id: 'learn', label: 'Tananyag', icon: 'fa-graduation-cap', href: '#/learn', paths: ['/learn', '/m/'] },
    { id: 'reels', label: 'Reels', icon: 'fa-clapperboard', href: '#/reels', paths: ['/reels'] },
    { id: 'books', label: 'Könyvtár', icon: 'fa-book-open-reader', href: '#/books', paths: ['/books', '/book/'] },
    { id: 'vocab', label: 'Szavak témánként', icon: 'fa-shapes', href: '#/vocab', paths: ['/vocab'] },
    { id: 'glossary', label: 'Szószedet', icon: 'fa-book', href: '#/glossary', paths: ['/glossary'] },
    { id: 'review', label: 'Ismétlés', icon: 'fa-repeat', href: '#/review', paths: ['/review'], badge: 'due' },
    { id: 'course', label: 'Nyelvtan', icon: 'fa-spell-check', href: '#/course', paths: ['/course'] },
    { id: 'gram', label: 'Nyelvtan: szabad gyakorlás', icon: 'fa-dumbbell', href: '#/gram', paths: ['/gram'], menu: false },
    { id: 'drill', label: 'Gyakorló', icon: 'fa-infinity', href: '#/drill', paths: ['/drill'] },
    { id: 'listening', label: 'Hallás', icon: 'fa-headphones', href: '#/listening', paths: ['/listening', '/m/l-'] },
    { id: 'speak', label: 'Beszéd', icon: 'fa-microphone-lines', href: '#/speak', paths: ['/speak'] },
    { id: 'verbs', label: 'Igék', icon: 'fa-list-ol', href: '#/verbs', paths: ['/verbs'] },
    { id: 'hm', label: 'Magyar hibák', icon: 'fa-flag', href: '#/hm', paths: ['/hm'] },
    { id: 'mistakes', label: 'Hibáim', icon: 'fa-bug', href: '#/mistakes', paths: ['/mistakes'] },
    { id: 'exams', label: 'Vizsgák', icon: 'fa-award', href: '#/exams', paths: ['/exams', '/exam/'] },
    { id: 'booking', label: 'Órafoglalás', icon: 'fa-calendar-days', href: '#/booking', paths: ['/booking'] },
    { id: 'editor', label: 'Szerkesztő', icon: 'fa-pen-to-square', href: '#/editor', paths: ['/editor'], roles: ['teacher', 'admin'] },
    { id: 'teacher', label: 'Tanári', icon: 'fa-chalkboard-user', href: '#/teacher', paths: ['/teacher'], roles: ['teacher', 'admin'] },
    { id: 'bank', label: 'Közös feladatbank (AI-val új anyag kérése)', icon: 'fa-layer-group', href: '#/bank/reading', paths: ['/bank'], menu: false },
    { id: 'placement', label: 'Szintfelmérő', icon: 'fa-gauge-high', href: '#/placement', paths: ['/placement'], menu: false },
    { id: 'journal', label: 'Napló', icon: 'fa-feather-pointed', href: '#/journal', paths: ['/journal'] },
    { id: 'photo', label: 'Fotóból szókártya', icon: 'fa-camera', href: '#/photo', paths: ['/photo'], menu: false },
    { id: 'stress', label: 'Vizsgastressz-tréner', icon: 'fa-heart-pulse', href: '#/stress', paths: ['/stress'], menu: false },
    { id: 'report', label: 'Heti jelentés', icon: 'fa-chart-line', href: '#/report', paths: ['/report'], menu: false },
    { id: 'oral', label: 'AI szóbeli vizsgáztató', icon: 'fa-user-tie', href: '#/oral', paths: ['/oral'], menu: false },
    { id: 'sim', label: 'Vizsganap-szimulátor', icon: 'fa-stopwatch', href: '#/sim', paths: ['/sim'], menu: false },
    { id: 'predict', label: 'Mi lesz a jegyem?', icon: 'fa-chart-simple', href: '#/predict', paths: ['/predict'], menu: false },
    { id: 'errors', label: 'Személyes hibaprofil, napi 10 perc', icon: 'fa-fingerprint', href: '#/errors', paths: ['/errors'], menu: false },
    { id: 'mirror', label: 'Tükörmondatok, Hunglish-szűrő', icon: 'fa-arrows-left-right', href: '#/mirror', paths: ['/mirror'], menu: false },
    { id: 'pron', label: 'Kiejtésjavító', icon: 'fa-microphone-lines', href: '#/pron', paths: ['/pron'], menu: false },
    { id: 'duel', label: 'Élő párbaj', icon: 'fa-bolt', href: '#/duel', paths: ['/duel'], menu: false },
    { id: 'selfpack', label: 'Szóbeli puska rólad', icon: 'fa-id-card', href: '#/selfpack', paths: ['/selfpack'], menu: false },
    { id: 'teach', label: 'Fordított óra', icon: 'fa-person-chalkboard', href: '#/teach', paths: ['/teach'], menu: false },
    { id: 'ai', label: 'AI segítő (lebegő gomb)', icon: 'fa-robot', href: '', paths: [], menu: false },
];

// az utvonalhoz tartozo funkcio (a leghosszabb illeszkedo elotag nyer, pl. /m/l- a Hallas, /m/ a Tananyag)
export function featureOfPath(path) {
    let best = null, len = 0;
    for (const f of FEATURES) for (const p of f.paths) if (path.startsWith(p) && p.length > len) { best = f; len = p.length; }
    return best;
}

// lathato-e a funkcio ennek a felhasznalonak. Az admin mindent lat (igy nem zarhatja ki magat).
// settings: app_settings.data, mine: a sajat user_settings sor
// Elofizetesi csomagok (Admin > Beallitasok): settings.plans = [{ id, name, modules: { funkcio: false }, ai: { mod: napi keret } }],
// settings.default_plan = akinek nincs sajat csomagja, ez ervenyes. Fizetes meg nincs: a csomagot az admin rendeli hozza.
export function planOf(settings, mine) {
    const plans = settings?.plans || [];
    if (!plans.length) return null;
    return plans.find(p => p.id === mine?.plan) || plans.find(p => p.id === settings.default_plan) || null;
}

// Sorrend: egyeni beallitas > csomag (ha abban ki van kapcsolva) > szerepkor szerinti beallitas.
export function featureOn(id, user, settings, mine) {
    if (!user) return true;
    const f = FEATURES.find(x => x.id === id);
    if (f && f.roles && !f.roles.includes(user.role)) return false;
    if (user.role === 'admin') return true;
    const own = mine?.modules?.[id];
    if (typeof own === 'boolean') return own;
    if (planOf(settings, mine)?.modules?.[id] === false) return false;
    const byRole = settings?.modules?.[user.role]?.[id];
    return byRole !== false;
}
