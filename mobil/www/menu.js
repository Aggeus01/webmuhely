// Az app tartalomjegyzéke: témák (csempék) és bennük a funkciók. A láthatóságot itt is az admin beállításai döntik el (js/features.js).
import * as store from '../../js/store.js';
import { featureOn, featureOfPath, menuModel } from '../../js/features.js';
import { PLACES } from '../../js/data/travel.js';

const f = (href, icon, nev, le) => ({ href, icon, nev, le });
export const TEMAK = [
    { id: 'nyelvtan', name: 'Nyelvtan', sub: 'Az angol mondat egyenlet', items: [
        f('/summary', 'fa-table-cells', 'Nyelvtan röviden', 'a tanár a táblánál végigvezet, A1-től C1-ig'),
        f('/decks', 'fa-person-chalkboard', 'Londinium oktatási anyagok', 'a tanár bemutatói sorban'),
        f('/egyenlet', 'fa-equals', 'Az igeidők egyenlete', 'cserélj ki egy elemet, és kész az új mondat'), f('/course', 'fa-spell-check', 'Nyelvtani gyakorlók', 'feladatok és tesztek, A1-től C1-ig'),
        f('/gram', 'fa-dumbbell', 'Szabad gyakorlás', 'mindig új feladat témánként'), f('/drill', 'fa-infinity', 'Mondatgyakorló', 'szórend, kérdés, összetett mondat'),
        f('/verbs', 'fa-list-ol', 'Rendhagyó igék', 'go, went, gone'), f('/hm', 'fa-flag', 'Tipikus magyar hibák', 'to vagy for, make vagy do'),
        f('/errors', 'fa-fingerprint', 'Hibaprofilom', 'napi 10 perc a saját hibáidból'), f('/mistakes', 'fa-bug', 'Hibáim', 'minden eddigi hibád, témánként')] },
    { id: 'szavak', name: 'Szavak', sub: 'Témánként, kiejtéssel', items: [
        f('/quick', 'fa-mug-hot', '5 perces kör', 'a mai szavaid és egy falat nyelvtan'), f('/vocab/top', 'fa-star', 'A legfontosabb szavak', 'ezt a 3000-et tanuld meg először'), f('/vocab', 'fa-shapes', 'Szavak témánként', 'lapozható kártyák képpel'), f('/ismetles', 'fa-repeat', 'Ismétlés', 'ami ma esedékes'),
        f('/glossary', 'fa-book', 'Szótárfüzetem', 'kiejtéssel, múlt idővel, fokozással'), f('/photo', 'fa-camera', 'Fotóból szókártya', 'fotózz le egy táblát vagy étlapot')] },
    { id: 'kifejezesek', name: 'Kifejezések', sub: 'Ahogy egy angol mondja', items: [
        f('/phrases', 'fa-quote-left', 'Kifejezések', 'gyakoriság szerint'), f('/phrasal', 'fa-shuffle', 'Phrasal verbs', 'get up, get off, get over'),
        f('/base', 'fa-sitemap', 'Sokjelentésű igék', 'get, take, make, put'), f('/phrases/quiz', 'fa-circle-question', 'Gyakorlás', 'tíz kérdés magyarázattal'),
        f('/phrases/mine', 'fa-bookmark', 'Saját gyűjteményem', 'amit elmentettél'), f('/mirror', 'fa-arrows-left-right', 'Tükörmondatok', 'hogyan mondaná egy angol')] },
    { id: 'utazas', name: 'Utazáshoz', sub: 'Kész mondatok, net nélkül is', items: [
        f('/travel', 'fa-magnifying-glass', 'Kereső magyarul', 'írd be, mit akarsz mondani'),
        ...PLACES.map(p => f('/travel/' + p.id, p.icon, p.name, ''))] },
    { id: 'konyvek', name: 'Könyvek', sub: 'Regények a szinteden', href: '/books', items: [
        f('/books', 'fa-book-open-reader', 'Könyvek', 'regények a szinteden'), f('/learn/reading', 'fa-book-open', 'Rövid olvasmányok', 'történetek és cikkek kérdésekkel')] },
    { id: 'iras', name: 'Írás', sub: 'Levél, esszé, napló', items: [
        f('/letterkit', 'fa-envelope-open-text', 'Levélírás vázzal', 'megfejted a feladatot, és megírod a levelet'), f('/learn/writing', 'fa-envelope', 'Levélírás', 'mintalevelek és javítás'),
        f('/journal', 'fa-feather-pointed', 'Napló', 'naponta pár mondat angolul')] },
    { id: 'beszed', name: 'Hallás, beszéd', sub: 'Értés és kiejtés', items: [
        f('/listening', 'fa-headphones', 'Hallás utáni értés', 'brit és amerikai hangon'), f('/speak', 'fa-microphone-lines', 'Beszédgyakorló', 'vizsgatémák időre'),
        f('/pron', 'fa-wave-square', 'Kiejtésjavító', 'mit ejtettél magyarosan')] },
    { id: 'orak', name: 'Órák', sub: 'Tanár, házi, időpont', items: [
        f('/homework', 'fa-thumbtack', 'Házi feladat', 'amit a tanárod kiosztott'), f('/booking', 'fa-calendar-days', 'Órafoglalás', 'válassz időpontot'),
        f('/report', 'fa-chart-line', 'Heti jelentés', 'mennyit haladtál, tanárnak is'),
        f('/teacher', 'fa-chalkboard-user', 'Tanári oldal', 'a diákjaid és az eredményeik'), f('/editor', 'fa-pen-to-square', 'Szerkesztő', 'új anyag a diákoknak')] },
];
const SZINEK = { runner: ['#d4213d', 'Fuss át a jó válasz kapuján'], blocks: ['#0f6b69', 'Kockák, sorok, szavak'], letters: ['#2b2160', 'Rakd ki a szót a betűiből'], escape: ['#4b1a45', 'Fejtsd meg, és juss ki'], duel: ['#9a5700', 'Egy másik diák ellen'], reels: ['#173465', 'Rövid tanító jelenetek'], teach: ['#7a3b12', 'Te tanítasz, a gép a diák'] };
const TARTALEK = ['#96102a', '#0b4f4d', '#5b2a86'];
export const VIZSGAK = [['languagecert', 'LanguageCert'], ['cambridge', 'Cambridge'], ['ecl', 'ECL'], ['origo', 'Origó'], ['bme', 'BME']];
const ESZKOZ = [
    f('/solo', 'fa-route', 'Felkészülés tanár nélkül', 'szóbeli és levél, lépésenként'),
    f('/which', 'fa-signs-post', 'Melyik vizsga való nekem?', 'ajánlás az erősségeid alapján'),
    f('/oral', 'fa-user-tie', 'Szóbeli vizsgáztató', 'beszélgetés hanggal, pontszámmal'), f('/sim', 'fa-stopwatch', 'Vizsganap-szimulátor', 'a teljes nap, szigorú idővel'),
    f('/predict', 'fa-chart-simple', 'Mi lesz a jegyem?', 'becslés az eddigi munkádból'), f('/essay', 'fa-file-signature', 'Levél pontozása', 'a vizsgák szempontjai szerint'),
    f('/exams', 'fa-list-check', 'Gyakorló feladatok', 'készségenként, minden szinten'), f('/selfpack', 'fa-id-card', 'Szóbeli puska rólad', 'a saját válaszaid angolul'),
    f('/stress', 'fa-heart-pulse', 'Vizsgastressz-tréner', 'gyors döntés időnyomás alatt'), f('/placement', 'fa-gauge-high', 'Szintfelmérő', '3 perc: mi a szinted, mivel kezdj')];

const lathato = (href) => { const u = store.currentUser(), { app, mine } = store.settingsNow(), x = featureOfPath(href); return !x || featureOn(x.id, u, app, mine); };
export const be = id => { const { app, mine } = store.settingsNow(); return featureOn(id, store.currentUser(), app, mine); };
export const temak = () => TEMAK.map(t => ({ ...t, items: t.items.filter(x => lathato(x.href)) })).filter(t => t.items.length);
export const eszkozok = () => ESZKOZ.filter(x => lathato(x.href));
// a játékok a weboldal Szórakozás témájából jönnek, így egy új játék itt is megjelenik
export function jatekok() {
    const { app, mine } = store.settingsNow(), g = menuModel(store.currentUser(), app, mine).groups.find(x => x.id === 'fun');
    let n = 0;
    return (g ? g.sections.flatMap(s => s.items) : []).filter(x => x.href !== '#/cup').map(x => {
        const id = x.href.slice(2), sz = SZINEK[id] || [TARTALEK[n++ % TARTALEK.length], x.desc];
        return { href: x.href.slice(1), icon: x.icon, nev: x.label, le: sz[1], bg: sz[0] };
    });
}
export const minden = () => [...temak().flatMap(t => t.items.map(x => ({ ...x, hol: t.name }))), ...jatekok().map(x => ({ ...x, hol: 'Játék' })), ...eszkozok().map(x => ({ ...x, hol: 'Vizsga' })), ...(lathato('/forum') ? [{ ...f('/forum', 'fa-comments', 'Fórum', 'ötletek, hibák, kérdések'), hol: 'Én' }] : [])];
// melyik képernyő van egy lap „fölött” (ha közvetlenül nyílt meg, a vissza gomb ide visz) és mi a neve
export function szulo(path) {
    if (/^\/(kartya|vocab\/)/.test(path)) return path === '/kartya/ismetles' ? '/ismetles' : '/vocab';
    if (/^\/(book\/|konyvtar)/.test(path)) return '/books';
    if (/^\/(exam\/|vizsga\/)/.test(path)) return '/vizsga';
    if (/^\/(profile|start|ai-jobs|admin|groups|settings|log|contact|support|questions|forum)/.test(path)) return store.currentUser() ? '/en' : '/';
    const jo = x => path === x.href || path.startsWith(x.href + '/');
    if (jatekok().some(jo) || path.startsWith('/cup')) return '/jatek';
    if (ESZKOZ.some(jo)) return '/vizsga';
    const t = TEMAK.find(x => x.items.some(jo) && x.items.some(y => y.href !== path || y.href !== x.href));
    return t && !t.href ? '/t/' + t.id : '/';
}
const EGYEB = { '/start': 'Célom', '/profile': 'Név és fiók', '/ai-jobs': 'AI-kéréseim', '/admin': 'Felhasználók', '/groups': 'Csoportok', '/contact': 'Kapcsolat', '/support': 'Beérkezett kérések', '/questions': 'Kérdések a tanárnak', '/forum': 'Fórum', '/new-password': 'Új jelszó', '/konyvtar': 'Könyvtár', '/cup': 'Heti bajnokság', '/learn': 'Minden lecke' };
export function neve(path) {
    if (EGYEB[path]) return EGYEB[path];
    const l = [...TEMAK.flatMap(t => t.items), ...ESZKOZ, ...jatekok()].filter(x => path === x.href || path.startsWith(x.href + '/')).sort((a, b) => b.href.length - a.href.length)[0];
    return l ? l.nev : featureOfPath(path)?.label || '';
}
