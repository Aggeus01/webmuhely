// Az oldal funkcioi (menupontok) egy helyen. Ebbol epul a menu, es ebbol keszul az Admin > Beallitasok
// lathatosagi tablazata: minden itt felsorolt funkcio ki-be kapcsolhato szerepkorönkent es felhasznalonkent.
// UJ FUNKCIO: ide kell felvenni egy sort (id, menucim, ikon, utvonal-elotagok), es automatikusan megjelenik
// a menuben es a beallitasokban is.
//   menu: false  -> nincs a felso menuben, de a lathatosaga allithato (pl. AI segito gomb, szintfelmero)
//   roles        -> csak ezeknek a szerepkoroknek (pl. Tanari)
//   badge        -> a menupont mellett szamlalo ('due' = esedekes szavak, 'hw' = hazi)
export const FEATURES = [
    { id: 'plus', label: 'Csak nálunk', short: 'Csak nálunk: minden különleges eszköz', icon: 'fa-star', href: '#/plus', paths: ['/plus'], desc: 'AI vizsgáztató, jegybecslés, párbaj és a többi' },
    { id: 'quick', label: '5 perces kör', icon: 'fa-mug-hot', href: '#/quick', paths: ['/quick'], desc: 'a mai szavaid mondatokban, a te tempódban, és egy falat nyelvtan' },
    { id: 'homework', label: 'Házi', icon: 'fa-thumbtack', href: '#/homework', paths: ['/homework'], badge: 'hw', desc: 'amit a tanárod kiosztott' },
    { id: 'learn', label: 'Tananyag', icon: 'fa-graduation-cap', href: '#/learn', paths: ['/learn', '/m/'] },
    { id: 'reels', label: 'Reels', icon: 'fa-clapperboard', href: '#/reels', paths: ['/reels'], desc: 'rövid tanító videók: drámák, magyar hibák, a nap szava' },
    { id: 'books', label: 'Könyvtár', icon: 'fa-book-open-reader', href: '#/books', paths: ['/books', '/book/'], desc: 'hosszú könyvek lapozós olvasóval, oldalankénti kérdéssel' },
    { id: 'vocab', label: 'Szavak témánként', icon: 'fa-shapes', href: '#/vocab', paths: ['/vocab'], desc: 'több mint 800 téma kiejtéssel, játékos gyakorlóval' },
    { id: 'phrases', label: 'Kifejezések gyűjteménye', icon: 'fa-quote-left', href: '#/phrases', paths: ['/phrases'], desc: 'gyakoriság szerint: mit jelent és mikor mondjuk' },
    { id: 'phrasal', label: 'Phrasal verbs', icon: 'fa-shuffle', href: '#/phrasal', paths: ['/phrasal'], desc: 'get up, get off, get over: igénként, életszerű mondattal' },
    { id: 'base', label: 'Sokjelentésű igék', icon: 'fa-sitemap', href: '#/base', paths: ['/base'], desc: 'get, take, make, put, go… minden jelentése' },
    { id: 'travel', label: 'Utazáshoz', icon: 'fa-suitcase-rolling', href: '#/travel', paths: ['/travel'], desc: 'kész mondatok úton: tanuld meg, vagy keresd ki magyarul' },
    { id: 'letters', label: 'Szókirakó', icon: 'fa-puzzle-piece', href: '#/letters', paths: ['/letters'], desc: 'összekevert betűkből rakd ki az angol szót, A1–C1' },
    { id: 'runner', label: 'Szófutár', icon: 'fa-person-running', href: '#/runner', paths: ['/runner'], desc: 'futós játék: a jó válasz kapuján fuss át, és rakd össze a saját figurádat' },
    { id: 'blocks', label: 'Háztömb', icon: 'fa-city', href: '#/blocks', paths: ['/blocks'], desc: 'kockarakós játék: tölts ki sorokat, és tanulj szavakat, mondatokat' },
    { id: 'glossary', label: 'Szószedet', icon: 'fa-book', href: '#/glossary', paths: ['/glossary'], desc: 'a saját szavaid, magyaros kiejtéssel' },
    { id: 'review', label: 'Ismétlés', icon: 'fa-repeat', href: '#/review', paths: ['/review'], badge: 'due', desc: 'ami ma esedékes, hogy ne felejtsd el' },
    { id: 'gramsum', label: 'Nyelvtan röviden', icon: 'fa-table-cells', href: '#/summary', paths: ['/summary'], desc: 'itt tanulod meg: a tanár a táblánál végigvezet, A1-től C1-ig' },
    { id: 'structure', label: 'A mondat felépítése', icon: 'fa-train-subway', href: '#/structure', paths: ['/structure'], desc: 'áttekintő: kijelentő, kérdő, tagadó, szenvedő mondat' },
    { id: 'course', label: 'Nyelvtani gyakorlók', icon: 'fa-spell-check', href: '#/course', paths: ['/course'], desc: 'feladatok és tesztek sorban, A1-től C1-ig' },
    { id: 'gram', label: 'Nyelvtan: szabad gyakorlás', short: 'Szabad gyakorlás témánként', icon: 'fa-dumbbell', href: '#/gram', paths: ['/gram'], desc: 'bármelyik igeidő, feltételes, műveltetés: mindig új feladat' },
    { id: 'drill', label: 'Mondatgyakorló', icon: 'fa-infinity', href: '#/drill', paths: ['/drill'], desc: 'végtelen mondatgyakorló: szórend, kérdés, összetett mondat' },
    { id: 'listening', label: 'Hallás', icon: 'fa-headphones', href: '#/listening', paths: ['/listening', '/m/l-'], desc: 'párbeszédek brit és amerikai hangon, kérdésekkel' },
    { id: 'speak', label: 'Beszéd', icon: 'fa-microphone-lines', href: '#/speak', paths: ['/speak'], desc: 'vizsgatémák időre, képleírás, szerepjáték' },
    { id: 'verbs', label: 'Igék', icon: 'fa-list-ol', href: '#/verbs', paths: ['/verbs'], desc: 'go – went – gone: lista kiejtéssel, gyakorló' },
    { id: 'hm', label: 'Magyar hibák', icon: 'fa-flag', href: '#/hm', paths: ['/hm'], desc: 'to/for, which/what, make/do, hamis barátok' },
    { id: 'mistakes', label: 'Hibáim', icon: 'fa-bug', href: '#/mistakes', paths: ['/mistakes'], desc: 'minden eddigi hibád, témánként' },
    { id: 'exams', label: 'Vizsgák', icon: 'fa-award', href: '#/exams', paths: ['/exams', '/exam/'], desc: 'próbavizsgák és vizsgagyakorló feladatok' },
    { id: 'booking', label: 'Órafoglalás', icon: 'fa-calendar-days', href: '#/booking', paths: ['/booking'], desc: 'órát foglalhatsz a tanárodhoz' },
    { id: 'editor', label: 'Szerkesztő', icon: 'fa-pen-to-square', href: '#/editor', paths: ['/editor'], roles: ['teacher', 'admin'], desc: 'új anyag felvétele a diákoknak' },
    { id: 'teacher', label: 'Tanári', icon: 'fa-chalkboard-user', href: '#/teacher', paths: ['/teacher'], roles: ['teacher', 'admin'], desc: 'a diákjaid és az eredményeik' },
    { id: 'bank', label: 'Közös feladatbank (AI-val új anyag kérése)', icon: 'fa-layer-group', href: '#/bank/reading', paths: ['/bank'], menu: false },
    { id: 'placement', label: 'Szintfelmérő', icon: 'fa-gauge-high', href: '#/placement', paths: ['/placement'], menu: false, desc: '3 perc: mi a szinted, mivel kezdj, mit nézz át' },
    { id: 'journal', label: 'Napló', icon: 'fa-feather-pointed', href: '#/journal', paths: ['/journal'], desc: 'minden nap pár mondat angolul, AI-javítással' },
    { id: 'photo', label: 'Fotóból szókártya', icon: 'fa-camera', href: '#/photo', paths: ['/photo'], menu: false, desc: 'fotózz le egy táblát, és az AI kigyűjti a szavakat' },
    { id: 'stress', label: 'Vizsgastressz-tréner', icon: 'fa-heart-pulse', href: '#/stress', paths: ['/stress'], menu: false, desc: 'feladatok időre, háttérzajban' },
    { id: 'report', label: 'Heti jelentés', icon: 'fa-chart-line', href: '#/report', paths: ['/report'], menu: false },
    { id: 'solo', label: 'Felkészülés tanár nélkül', icon: 'fa-route', href: '#/solo', paths: ['/solo'], menu: false, desc: 'szóbeli és levél lépésenként: az AI kérdez, javít, pontoz' },
    { id: 'oral', label: 'AI szóbeli vizsgáztató', icon: 'fa-user-tie', href: '#/oral', paths: ['/oral'], menu: false, desc: 'szóbeli vizsga hanggal, a végén pontszám' },
    { id: 'letterkit', label: 'Levélírás vázzal', icon: 'fa-envelope-open-text', href: '#/letterkit', paths: ['/letterkit'], desc: 'Előbb megfejted a feladatot, aztán megírod a levelet' },
    { id: 'essay', label: 'Levél- és esszéjavítás pontszámmal', short: 'Levél- és esszéjavítás', icon: 'fa-file-signature', href: '#/essay', paths: ['/essay'], menu: false, desc: 'pontozás az 5 vizsga szempontjai szerint, A1–C1' },
    { id: 'sim', label: 'Vizsganap-szimulátor', icon: 'fa-stopwatch', href: '#/sim', paths: ['/sim'], menu: false, desc: 'a teljes vizsganap, szigorú idővel' },
    { id: 'examfit', label: 'Melyik nyelvvizsga való nekem?', icon: 'fa-signs-post', href: '#/which', paths: ['/which'], menu: false, desc: 'ajánlás az erősségeid alapján, AI-elemzéssel' },
    { id: 'predict', label: 'Mi lesz a jegyem?', icon: 'fa-chart-simple', href: '#/predict', paths: ['/predict'], menu: false, desc: 'hány százalékot érnél el most az igazi vizsgán' },
    { id: 'errors', label: 'Személyes hibaprofil, napi 10 perc', short: 'Személyes hibaprofil', icon: 'fa-fingerprint', href: '#/errors', paths: ['/errors'], menu: false, desc: 'napi 10 perc, csak a te hibáidból' },
    { id: 'mirror', label: 'Tükörmondatok, Hunglish-szűrő', icon: 'fa-arrows-left-right', href: '#/mirror', paths: ['/mirror'], menu: false, desc: 'hogyan mondaná egy angol, amit magyarul gondolsz' },
    { id: 'pron', label: 'Kiejtésjavító', icon: 'fa-microphone-lines', href: '#/pron', paths: ['/pron'], menu: false, desc: 'kimondod, és megmutatja, mit ejtettél magyarosan' },
    { id: 'cup', label: 'Heti bajnokság', icon: 'fa-trophy', href: '#/cup', paths: ['/cup'], menu: false, desc: 'napi 10 kérdés és játékok pontért, ranglistával' },
    { id: 'duel', label: 'Élő párbaj', icon: 'fa-bolt', href: '#/duel', paths: ['/duel'], menu: false, desc: 'verseny egy másik diákkal, élőben' },
    { id: 'selfpack', label: 'Szóbeli puska rólad', icon: 'fa-id-card', href: '#/selfpack', paths: ['/selfpack'], menu: false, desc: 'a saját szóbeli válaszaid angolul' },
    { id: 'teach', label: 'Fordított óra', icon: 'fa-person-chalkboard', href: '#/teach', paths: ['/teach'], menu: false, desc: 'te tanítod a nyelvtant az AI-diáknak' },
    { id: 'escape', label: 'Szabadulószoba', icon: 'fa-key', href: '#/escape', paths: ['/escape'], menu: false, desc: 'keress nyomokat, fejtsd meg az angol rejtvényeket, és juss ki' },
    { id: 'forum', label: 'Fórum', icon: 'fa-comments', href: '#/forum', paths: ['/forum'], desc: 'ötletek, kérdések, amiket mindenki lát, és bárki válaszolhat' },
    { id: 'ai', label: 'AI segítő (lebegő gomb)', icon: 'fa-robot', href: '', paths: [], menu: false },
];

// A felso menu temai (legordulo almenuk). Minden funkcio pontosan egy tema alatt szerepel. Egy elem:
// funkcio-azonosito (a FEATURES-bol, a lathatosag azzal egyutt allithato) vagy { href, icon, label, feat, desc }
// egy alutvonalhoz (feat: melyik funkcio lathatosaga vonatkozik ra). Ami FEATURES-elem menu: true, de egyik
// temaban sincs, az "Egyéb" ala kerul, igy nem vesz el.
//   hub: true -> a tema a "Minden lecke egy oldalon" (#/learn) attekintojeben is megjelenik
//   foot      -> osszefoglalo oldal linkje a lista aljan
const MENU_GROUPS = [
    { id: 'grammar', label: 'Nyelvtan', icon: 'fa-spell-check', hub: true, sections: [
        { items: ['structure', 'gramsum'] },
        { name: 'Gyakorlás', items: ['course', 'gram', 'drill', 'verbs'] },
        { name: 'Hibák javítása', items: ['hm', 'mistakes', 'errors', 'mirror'] },
    ] },
    { id: 'writing', label: 'Írás', icon: 'fa-pen', hub: true, sections: [
        { items: [
            'letterkit',
            { href: '#/learn/writing', icon: 'fa-envelope-open-text', label: 'Levélírás', feat: 'learn', desc: 'panasz, foglalás, állás: mintalevelek, AI-javítás' },
            'journal'] },
    ] },
    { id: 'speech', label: 'Hallás, beszéd', icon: 'fa-comments', hub: true, sections: [
        { items: ['listening', 'speak', 'pron'] },
    ], foot: { href: '#/learn', icon: 'fa-table-cells-large', label: 'Minden lecke egy oldalon', feat: 'learn' } },
    { id: 'words', label: 'Szavak', icon: 'fa-shapes', hub: true, sections: [
        { items: ['quick',
            { href: '#/vocab/top', icon: 'fa-star', label: 'A legfontosabb szavak', feat: 'vocab', desc: 'ezt a 3000-et tanuld meg először, sorrendben' },
            'vocab', 'review', 'glossary', 'photo'] },
    ] },
    { id: 'phr', label: 'Kifejezések', icon: 'fa-quote-left', hub: true, sections: [
        { items: ['phrases', 'phrasal', 'base'] },
        { name: 'Saját és gyakorlás', items: [
            { href: '#/phrases/mine', icon: 'fa-bookmark', label: 'Saját gyűjteményem', feat: 'phrases', desc: 'amit elmentettél vagy te vettél fel' },
            { href: '#/phrases/quiz', icon: 'fa-circle-question', label: 'Gyakorlás', feat: 'phrases', desc: 'tíz kérdés, minden válasz után magyarázat' }] },
        { name: 'Úton', items: ['travel'] },
    ] },
    { id: 'read', label: 'Könyvek', icon: 'fa-book-open-reader', hub: true, sections: [
        { items: [
            'books',
            { href: '#/learn/reading', icon: 'fa-book-open', label: 'Rövid olvasmányok', feat: 'learn', desc: 'történetek és cikkek A1–C1, kérdésekkel' }] },
    ] },
    { id: 'fun', label: 'Szórakozás', icon: 'fa-gamepad', hub: true, sections: [
        { items: ['cup', 'runner', 'blocks', 'escape', 'letters', 'reels', 'duel', 'teach'] },
    ] },
    { id: 'exam', label: 'Vizsga', icon: 'fa-award', sections: [
        { items: ['solo', 'examfit', 'exams', 'sim', 'oral', 'selfpack', 'essay', 'predict', 'stress'] },
    ], foot: 'plus' },
    { id: 'lessons', label: 'Órák', icon: 'fa-chalkboard', sections: [
        { items: ['homework', 'booking', 'teacher', 'editor'] },
    ] },
    { id: 'contact', label: 'Kapcsolat', icon: 'fa-envelope', sections: [
        { items: [{ href: '#/contact', icon: 'fa-bug', label: 'Hibabejelentés', desc: 'hiba, kérdés, ötlet nekünk: csak te és mi látjuk' }, 'forum'] },
    ] },
];

// az utvonalhoz tartozo funkcio (a leghosszabb illeszkedo elotag nyer, pl. /m/l- a Hallas, /m/ a Tananyag)
export function featureOfPath(path) {
    let best = null, len = 0;
    for (const f of FEATURES) for (const p of f.paths) if (path.startsWith(p) && p.length > len) { best = f; len = p.length; }
    return best;
}

// az oldal neve, amig maga az oldal nem ad pontosabbat (setAiContext)
const OTHER_PAGES = { '/': 'Kezdőlap', '/ma': 'Mai terv', '/method': 'A módszer bemutatója', '/start': 'Első lépések', '/profile': 'Saját beállítások', '/contact': 'Kapcsolat',
    '/ai-jobs': 'AI-kérések', '/new-password': 'Új jelszó', '/admin': 'Admin: felhasználók', '/settings': 'Admin: beállítások', '/log': 'Admin: tevékenységnapló', '/support': 'Beérkezett kérések', '/questions': 'Admin: kérdések a tanárnak' };
export const pageLabel = (path) => OTHER_PAGES[path] || featureOfPath(path)?.label || path;

// lathato-e a funkcio ennek a felhasznalonak. Az admin mindent lat (igy nem zarhatja ki magat).
// settings: app_settings.data, mine: a sajat user_settings sor
// Elofizetesi csomagok (Admin > Beallitasok): settings.plans = [{ id, name, modules: { funkcio: false }, ai: { mod: napi keret } }],
// settings.default_plan = akinek nincs sajat csomagja, ez ervenyes. Fizetes meg nincs: a csomagot az admin rendeli hozza.
function planOf(settings, mine) {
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

// A menu felepitese a lathatosag szerint: [{ id, label, icon, hub, sections: [{ name, items: [{ href, icon, label, desc, badge }] }], foot }]
// Ures csoport nem jelenik meg.
export function menuModel(user, settings, mine) {
    const byId = Object.fromEntries(FEATURES.map(f => [f.id, f]));
    const used = new Set();
    const res = (it) => {
        if (typeof it === 'string') {
            const f = byId[it];
            used.add(it);
            if (!f || !featureOn(f.id, user, settings, mine)) return null;
            return { href: f.href, icon: f.icon, label: f.short || f.label, desc: f.desc || '', badge: f.badge };
        }
        if (it.feat && !featureOn(it.feat, user, settings, mine)) return null;
        return { ...it };
    };
    const groups = MENU_GROUPS.map(g => ({
        ...g,
        sections: g.sections.map(s => ({ ...s, items: s.items.map(res).filter(Boolean) })).filter(s => s.items.length),
        foot: g.foot ? res(g.foot) : null,
    }));
    // amit nem soroltunk be sehova, de menupont: "Egyéb" csoport (pl. egy kesobb felvett uj funkcio)
    const rest = FEATURES.filter(f => f.menu !== false && f.href && !used.has(f.id) && f.id !== 'learn').map(f => res(f.id)).filter(Boolean);
    if (rest.length) groups.push({ id: 'other', label: 'Egyéb', icon: 'fa-ellipsis', sections: [{ items: rest }] });
    return { groups: groups.filter(g => g.sections.length) };
}
