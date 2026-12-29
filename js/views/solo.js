// Felkészülés tanár nélkül (#/solo): a szóbeli és a levélírás útja lépésenként, a diák saját eredményeivel.
// Nem új feladat: a meglévő eszközöket rakja sorrendbe, és megmondja, hol tart és mi a következő lépés.
import * as store from '../store.js';
import { esc } from '../ui.js';
import { setAiContext } from '../ai.js';
import { featureOn, featureOfPath } from '../features.js';
import { activeGoal, daysLeft, DayNumber } from '../goal.js';
import { registerPlanSource } from '../activity.js';
import { rubricOf } from '../data/rubrics.js';
import { oralHistory } from './oral.js';
import { essayResults } from './essay.js';

const READY = 70;       // ennyi százalék kell kétszer egymás után (a sikerhatár 60, a vizsgaizgalom miatt van ráhagyás)
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];

// [cím, mit csinál, útvonal, gomb]
const PATHS = {
    oral: {
        label: 'Szóbeli', icon: 'fa-user-tie', hist: '#/oral/history',
        steps: [
            ['Írasd meg a saját válaszaidat', 'Magyarul leírod, ami igaz rád, és megkapod angolul a bemutatkozásodat.', '#/selfpack', 'Szóbeli puska rólad'],
            ['Gyakorolj témánként', 'Egy kérdés, pár mondat válasz, és azonnal látod a hibáidat.', '#/speak', 'Beszédgyakorló'],
            ['Ellenőriztesd a kiejtésed', 'Felveszed a hangod, és az AI megmondja, melyik szót nem értené egy angol.', '#/pron/hear', 'Meghallgattatom'],
            ['Vizsgázz az AI vizsgáztatónál', 'Hangosan kérdez, te válaszolsz. Kezdheted egyetlen vizsgarésszel is.', '#/oral', 'Szóbeli vizsga'],
            ['Dolgozd át a hibáidat', 'Napi 10 perc, csak abból, amit te rontottál el.', '#/errors', 'Hibáim'],
        ],
    },
    letter: {
        label: 'Levél, esszé', icon: 'fa-file-signature', hist: '#/essay/history',
        steps: [
            ['Tanuld meg a vázat', 'Ugyanaz a pár mondat minden levélben, csak a szavakat cseréled.', '#/letterkit', 'Levélírás vázzal'],
            ['Nézd meg, hogyan épül fel', 'Mintalevelek és kész fordulatok panaszhoz, foglaláshoz, baráti levélhez.', '#/learn/writing', 'Levélíró műhely'],
            ['Írd meg, és pontoztasd', 'Szempontonként kapsz pontot, magyar magyarázattal.', '#/essay', 'Levél beküldése'],
            ['Javítsd ki magad', 'A javítás után a „Most kijavítom magam” gomb végigvezet a hibáidon. Küldd be újra, és látod, mennyit javultál.', '#/essay', 'Folytatom'],
            ['Dolgozd át a hibáidat', 'Napi 10 perc, csak abból, amit te rontottál el.', '#/errors', 'Hibáim'],
            ['Írd meg vizsgaidő alatt', 'Próbavizsgán, segítség nélkül, órára.', '#/exams', 'Próbavizsgák'],
        ],
    },
};

const canUse = href => { const u = store.currentUser(), { app, mine } = store.settingsNow(), f = featureOfPath(href.slice(1)); return !f || featureOn(f.id, u, app, mine); };

export async function viewSolo(main, tab) {
    const user = store.currentUser(), goal = activeGoal(user);
    const key = tab === 'letter' ? 'letter' : 'oral', P = PATHS[key];
    setAiContext(`Felkészülés tanár nélkül: ${P.label}`);
    let runs = [], failed = false;
    try {
        runs = key === 'oral' ? (await oralHistory()).map(x => ({ pct: x.r.total_pct, exam: x.r.exam, level: x.r.level, full: !x.r.part, criteria: x.r.criteria }))
            : (await essayResults()).map(w => ({ pct: Math.round(w.feedback.total_pct), exam: w.feedback.exam, level: w.feedback.level, full: !(w.feedback.version > 1), criteria: w.feedback.criteria }));
    } catch (e) { failed = true; }
    if (!main.isConnected || !location.hash.startsWith('#/solo')) return;

    const last = runs[runs.length - 1];
    // a cél vizsgája; ha nincs cél, a legutóbb gyakorolté
    const exam = goal?.family || last?.exam || 'ECL';
    const level = (goal?.plans && goal.level) || last?.level || (LEVELS.includes(user.level) ? user.level : 'B1');
    // csak a teljes szóbeli és a levél első változata mér: az átjavított levélnél már ismert a megoldás
    const own = runs.filter(r => r.full && r.exam === exam && r.level === level);
    const two = own.slice(-2), good = two.filter(r => r.pct >= READY).length, ready = two.length === 2 && good === 2;
    const weak = own.length ? [...(own[own.length - 1].criteria || [])].filter(c => c.max).sort((a, b) => a.score / a.max - b.score / b.max)[0] : null;
    const crit = rubricOf(exam).crit.map(c => c.hu.toLowerCase()).join(', ');
    const steps = P.steps.filter(s => canUse(s[2]));

    main.innerHTML = `<div class="lp-page lp-solo">
        <div class="lp-section-title"><i class="fa-solid fa-route"></i>Felkészülés tanár nélkül</div>
        <p class="text-muted mb-3">Az AI kérdez, kijavít, pontoz, és magyarul elmagyarázza a hibáidat, bármikor. Menj végig a lépéseken, és ismételd, amíg biztosan megy.</p>
        <ul class="nav nav-tabs mb-3">${Object.entries(PATHS).map(([k, p]) => `<li class="nav-item"><a class="nav-link ${k === key ? 'active' : ''}" href="#/solo/${k}"><i class="fa-solid ${p.icon} me-1"></i>${p.label}</a></li>`).join('')}</ul>
        <div class="lp-box lp-solo-now">
            <div><div class="small text-muted">${esc(exam)} ${esc(level)} · ${P.label.toLowerCase()} · <a href="#/start">módosítás</a></div>
                <b class="fs-5">${failed ? 'Az eredményeidet most nem értem el' : ready ? 'Erre már készen állsz!' : !own.length ? 'Itt még nincs eredményed' : `Legutóbb: ${own[own.length - 1].pct}%`}</b>
                <div class="small">${failed ? 'Nézd meg az internetet, és nyisd meg újra ezt az oldalt.' : ready ? 'Kétszer egymás után elérted a 70%-ot. Vizsgáig heti egy gyakorlás elég, hogy formában maradj.' : `Akkor állsz készen, ha kétszer egymás után eléred a ${READY}%-ot.${weak ? ` Most ezen javíthatsz a legtöbbet: <b>${esc(weak.name_hu)}</b>.` : ''}`}</div></div>
            <div class="lp-solo-dots" role="img" aria-label="${good} a 2 szükséges jó eredményből">${[0, 1].map(i => `<i class="fa-solid fa-check ${two[i]?.pct >= READY ? 'ok' : ''}"></i>`).join('')}</div>
        </div>
        <ol class="lp-solo-steps">${steps.map(([t, d, href, b]) => `<li><div><b>${esc(t)}</b><span>${esc(d)}</span></div><a class="btn btn-sm ${href === (key === 'oral' ? '#/oral' : '#/essay') ? 'btn-lp' : 'btn-outline-secondary'}" href="${href}">${esc(b)}</a></li>`).join('')}</ol>
        ${runs.length ? `<p><a href="${P.hist}"><i class="fa-solid fa-chart-line me-1"></i>Minden eredményem és a fejlődésem</a></p>` : ''}
        <details class="small text-muted"><summary>Mennyire bízhatok az AI pontszámában?</summary>
            <p class="mt-2 mb-0">${key === 'oral' ? 'A szóbelit az AI abból pontozza, amit mondtál (a beszédedből készült szövegből). A kiejtésedet ezért külön, felvett hangból hallgatja meg. A böngésző néha félreért egy szót, ezt a küldés előtt kijavíthatod.' : `Az AI ezeket nézi: ${esc(crit)}. ${rubricOf(exam).approx ? 'Ennek a vizsgának a részletes javítókulcsa nem nyilvános, ezért a szempontokat a vizsgaleírás alapján közelítjük.' : 'A szempontok a vizsgaközpont nyilvános leírásából valók.'}`}
            A pontszám becslés, két javítás között néhány százalék eltérés lehet. A hivatalos eredményt mindig a vizsgaközpont adja.${canUse('#/booking') ? ' Ha egyszer mégis emberrel néznéd át, <a href="#/booking">órát is foglalhatsz</a>.' : ''}</p></details>
    </div>`;
}

// kezdőlapi kártya: két gomb, egyenesen a két úthoz
export function soloHomeHtml() {
    if (!canUse('#/solo')) return '';
    return `<section class="lp-box lp-solo-home"><div><h3>Szóbeli és levél, tanár nélkül</h3><p>Az AI vizsgáztat, kijavít, pontoz, és magyarul elmagyarázza a hibáidat.</p></div>
        <div class="d-flex flex-wrap gap-2"><a class="btn btn-lp" href="#/solo/oral"><i class="fa-solid fa-microphone me-1"></i>Szóbeli</a><a class="btn btn-ink" href="#/solo/letter"><i class="fa-solid fa-pen me-1"></i>Levél, esszé</a></div></section>`;
}

// a napi tervbe: aki vizsgázik, felváltva szóbelit és levelet gyakorol; a vizsga előtti hónapban sűrűbben
registerPlanSource(({ user }, kinds) => {
    const goal = activeGoal(user);
    if (!goal || !goal.plans) return null;
    const d = daysLeft(goal);
    if (d != null && d < 0) return null;
    const every = d != null && d <= 30 ? 2 : 4, n = DayNumber();
    if (n % every !== 1) return null;
    return Math.floor(n / every) % 2
        ? { id: 'solo', icon: 'fa-user-tie', title: 'Szóbeli gyakorlás', sub: 'Egy vizsgarész az AI vizsgáztatóval', href: '#/oral', min: 10, done: (kinds.speaking || 0) > 0 }
        : { id: 'solo', icon: 'fa-file-signature', title: 'Levél vagy esszé', sub: 'Írd meg, az AI kijavítja és pontozza', href: '#/essay', min: 25, done: (kinds.writing || 0) > 0 };
});
