// "Csak nalunk" (#/plus): az egyedi vizsgafunkciok gyujtooldala.
import * as store from '../store.js';
import { esc } from '../ui.js';
import { setAiContext } from '../ai.js';
import { anyPrediction } from './predict.js';
import { oralResults } from './oral.js';

export const PLUS = [
    ['#/solo', 'fa-route', 'Felkészülés tanár nélkül', 'A szóbeli és a levélírás útja lépésenként: mit csinálj most, hol tartasz, és mikor állsz készen a vizsgára.', 'ai'],
    ['#/oral', 'fa-user-tie', 'AI szóbeli vizsgáztató', 'Élethű szóbeli hanggal, a választott vizsga (ECL, Origó, BME, LanguageCert, Cambridge) pontos menetével. Kedves, szigorú vagy siető vizsgáztató. A végén pontszám, és megtudod, átmennél-e.', 'ai'],
    ['#/sim', 'fa-stopwatch', 'Vizsganap-szimulátor', 'A teljes vizsganap: blokkonként szigorú idő, szünetek, visszalépés nélkül. Az írást az AI a hivatalos szempontok szerint javítja, a szóbelit az AI vizsgáztató veszi fel.', 'ai'],
    ['#/essay', 'fa-file-signature', 'Levél- és esszéjavítás pontszámmal', 'Beküldöd a leveled vagy esszéd, és az AI a választott vizsga (LanguageCert, ECL, Origó, BME, Cambridge) szempontjai szerint pontozza A1-től C1-ig: pont szempontonként, magyar magyarázat, a hibák kiemelve. Utána te javítod ki, és látod, mennyit fejlődtél.', 'ai'],
    ['#/predict', 'fa-chart-simple', 'Mi lesz a jegyem?', 'Egy teljes próbavizsga után megbecsüli, hány százalékot érnél el az igazi vizsgán, mekkora eséllyel mennél át, és mit gyakorolj még.', ''],
    ['#/errors', 'fa-fingerprint', 'Személyes hibaprofil', 'Az oldal minden hibádat megjegyzi, és naponta 10 perces „csak a te hibáidból” gyakorlót rak össze. Egy hiba akkor legyőzött, ha két napon is jól megy.', ''],
    ['#/mirror', 'fa-arrows-left-right', 'Magyar-angol tükörmondatok', 'Begépelsz egy magyar mondatot, és megmutatja, hogyan mondaná egy angol, darabról darabra elmagyarázva, miért úgy. Plusz Hunglish-szűrő a saját angol szövegeidre.', 'ai'],
    ['#/pron', 'fa-microphone-lines', 'Kiejtésjavító mikrofonnal', 'Kimondod, és megmutatja, melyik hangot ejtetted magyarosan (th, w, r, æ, i/í, -ed), nagybetűs magyaros és helyes átírással, a saját hangoddal összevetve.', ''],
    ['#/duel', 'fa-bolt', 'Élő párbaj', 'Két diák élőben, ugyanazon a feladatsoron, gyorsasági pontokkal. Gyors meccs véletlen ellenféllel vagy baráttal kóddal, heti ranglista.', ''],
    ['#/selfpack', 'fa-id-card', 'Szóbeli puska rólad', 'Leírod magyarul, ami igaz rád, és az AI megírja a saját angol szóbeli válaszaidat, majd addig gyakoroltatja, amíg fejből nem megy.', 'ai'],
    ['#/teach', 'fa-person-chalkboard', 'Fordított óra: taníts te!', 'Az AI egy zavarodott diák, neked kell elmagyaráznod neki a nyelvtant. Visszakérdez, hibás példát mond. Aki el tudja magyarázni, az érti igazán.', 'ai'],
];

export async function viewPlus(main) {
    setAiContext('Csak nálunk: egyedi vizsgafunkciók');
    const p = anyPrediction();
    const oral = Object.entries(oralResults()).sort((a, b) => String(b[1].at).localeCompare(String(a[1].at)))[0];
    main.innerHTML = `<div class="lp-page">
        <div class="lp-section-title"><i class="fa-solid fa-star"></i>Csak nálunk</div>
        <p class="text-muted">Olyan eszközök, amiket magyar vizsgafelkészítő oldalon máshol nem találsz. Mind a magyar tanulók tipikus gondjaira épül.</p>
        ${p || oral ? `<div class="lp-box d-flex flex-wrap gap-4 align-items-center">
            ${p ? `<a href="#/predict" class="text-reset text-decoration-none"><div class="small text-muted">Várható eredményed (${esc(p.family)} ${esc(p.level)})</div><div class="fs-3 fw-bold">${p.overall}% <span class="fs-6 text-muted">· ${p.chance}% esély</span></div></a>` : ''}
            ${oral ? `<a href="#/oral" class="text-reset text-decoration-none"><div class="small text-muted">Legutóbbi szóbelid (${esc(oral[0].replace('|', ' '))})</div><div class="fs-3 fw-bold">${oral[1].pct}%</div></a>` : ''}</div>` : ''}
        <div class="lp-tiles">${PLUS.map(([href, icon, title, text, ai]) => `<a class="lp-tile" href="${href}"><div class="d-flex justify-content-between align-items-start"><div class="lp-tile-icon"><i class="fa-solid ${icon}"></i></div>${ai ? '<span class="badge text-bg-light"><i class="fa-solid fa-robot me-1"></i>AI</span>' : ''}</div>
            <div class="lp-tile-title">${esc(title)}</div><p class="lp-tile-text">${esc(text)}</p></a>`).join('')}</div>
        ${store.isDemo() ? '<div class="small text-muted mt-2">Bemutató módban az AI-s funkciók nem működnek.</div>' : ''}
    </div>`;
}
