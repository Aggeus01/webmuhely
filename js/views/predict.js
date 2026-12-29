// "Mi lesz a jegyem?" (#/predict): egy teljes probavizsga (vagy vizsganap-szimulacio) utan megbecsuli,
// hany szazalekot erne el a tanulo az igazi vizsgan, mekkora esellyel menne at, es mit gyakoroljon meg.
import * as store from '../store.js';
import { esc, levelBadge } from '../ui.js';
import { setAiContext } from '../ai.js';
import { SKILL_HU, PRACTICE, examsOf, passRule, passText } from '../data/exams.js';
import { Score } from './exam.js';
import { oralResults } from './oral.js';
import { MODULES } from '../modules.js';
import { loadPlanCtx, renderReadiness } from './today.js';

const FAMILIES = ['LanguageCert', 'ECL', 'Origó', 'BME', 'Cambridge'];
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
const STRESS = 4;   // az igazi vizsgan atlagosan ennyivel gyengebben megy (izgalom, uj szovegek)

function Load(key) { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; } }

// az osszes beadott teljes vizsga ebbol a csaladbol es szintrol (gyakorlo modban es szimulatorban)
export function mockRuns(family, level) {
    const runs = [];
    for (const e of examsOf(family, level)) {
        for (const [key, src] of [['lp_exam_' + e.id, 'Próbavizsga'], ['lp_first_' + e.id, 'Próbavizsga'], ['lp_sim_' + e.id, 'Vizsganap-szimulátor']]) {
            const st = Load(key);
            if (!st || !st.submitted || st.help || st.repeat) continue;   // a segitseggel irt es az ismetelt vizsga nem szamit
            const sc = Score(e, st);
            runs.push({ exam: e, st, sc, src, at: st.finished || st.started || 0 });
        }
    }
    return runs.sort((a, b) => b.at - a.at);
}

// becsles: a legutobbi ket futas sulyozott atlaga keszsegenkent, a szobeli az AI vizsgaztatobol is jöhet
export function predict(family, level, ctx = {}) {
    const runs = mockRuns(family, level);
    if (!runs.length) return null;
    const skill = {};
    runs.slice(0, 3).forEach((r, i) => {
        const w = [0.6, 0.3, 0.1][i];
        for (const [k, v] of r.sc.skills) { (skill[k] = skill[k] || { s: 0, w: 0, n: 0 }); skill[k].s += v * w; skill[k].w += w; skill[k].n++; }
    });
    const oral = oralResults()[family + '|' + level];
    if (oral) { const k = skill.speaking || (skill.speaking = { s: 0, w: 0, n: 0 }); k.s += oral.pct * 0.5; k.w += 0.5; k.n++; }
    // a vizsgaresz, ami meg nincs ertekelve (pl. iras AI nelkul): a teljes vizsga feladatai alapjan "hianyzik"
    const { total: PASS, min: SKILL_MIN } = passRule({ exam: family, level });
    const all = [...new Set(runs[0].exam.parts.map(p => p.skill))];
    const missing = all.filter(k => !skill[k]);
    const rows = Object.entries(skill).map(([k, v]) => {
        const raw = v.s / v.w;
        return { k, raw: Math.round(raw), pred: Math.max(0, Math.round(raw - STRESS)), n: v.n };
    });
    // a gyakorlas lendulete: a legutobbi futas vs. az elozo
    const trend = runs.length > 1 ? runs[0].sc.overall - runs[1].sc.overall : 0;
    const overall = rows.length ? Math.round(rows.reduce((a, r) => a + r.pred, 0) / rows.length) : 0;
    const sigma = 11 - Math.min(5, runs.length * 1.5) + missing.length * 3;
    const chanceOne = (x, lim) => 1 / (1 + Math.exp(-(x - lim) / (sigma / 1.7)));
    let chance = chanceOne(overall, PASS);
    if (SKILL_MIN) for (const r of rows) chance *= chanceOne(r.pred, SKILL_MIN);
    if (missing.length) chance *= 0.7;
    const gaps = rows.filter(r => r.pred < PASS).sort((a, b) => a.pred - b.pred).map(r => ({ ...r, need: Math.max(0, PASS - r.pred) }));
    return { family, level, runs, rows, missing, overall, low: Math.max(0, overall - Math.round(sigma)), high: Math.min(100, overall + Math.round(sigma)), chance: Math.round(chance * 100), trend, gaps };
}

export async function viewPredict(main) {
    setAiContext('Mi lesz a jegyem? – vizsgaeredmény-becslés');
    const user = store.currentUser();
    let fam = localStorage.getItem('lp_pred_fam'), lv = localStorage.getItem('lp_pred_lv');
    // alapbol azt mutatjuk, amibol a legutobb volt teljes vizsga
    if (!fam || !lv) {
        let best = null;
        for (const f of FAMILIES) for (const l of LEVELS) { const r = mockRuns(f, l)[0]; if (r && (!best || r.at > best.at)) best = { f, l, at: r.at }; }
        fam = best ? best.f : 'ECL'; lv = best ? best.l : (LEVELS.includes(user.level) ? user.level : 'B1');
    }
    const ctx = await loadPlanCtx().catch(() => null);
    const { progress, mistakes } = ctx || { progress: [], mistakes: [] };
    const done = new Set(progress.map(p => p.module_id));
    const Draw = () => {
        const p = predict(fam, lv);
        const exams = examsOf(fam, lv);
        main.innerHTML = `<div class="lp-page"><div style="max-width:900px;margin:0 auto">
            <a href="#/plus" class="small"><i class="fa-solid fa-arrow-left me-1"></i>Csak nálunk</a>
            <div class="lp-section-title mt-2"><i class="fa-solid fa-chart-simple"></i>Mi lesz a jegyem?</div>
            <p class="text-muted">Egy teljes próbavizsga után megbecsülöm, hány százalékot érnél el az igazi vizsgán, mekkora eséllyel mennél át, és pontosan mit gyakorolj még. Minél több próbavizsgát írsz, annál pontosabb a becslés.</p>
            <div class="lp-box"><div class="d-flex flex-wrap gap-1 mb-2">${FAMILIES.map(x => `<button class="btn btn-sm ${x === fam ? 'btn-lp' : 'btn-outline-secondary'}" data-fam="${esc(x)}">${esc(x)}</button>`).join('')}</div>
                <div class="d-flex flex-wrap gap-1">${LEVELS.map(x => `<button class="btn btn-sm ${x === lv ? 'btn-ink' : 'btn-outline-secondary'}" data-lv="${x}">${x}${mockRuns(fam, x).length ? ' ✓' : ''}</button>`).join('')}</div></div>
            ${p ? Result(p, done, mistakes) : `<div class="lp-box text-center py-4"><div style="font-size:42px">🔮</div><h3>Ehhez még kell egy teljes próbavizsga</h3>
                <p class="text-muted">${/^[EO]/.test(fam) ? 'Az' : 'A'} ${esc(fam)} ${lv} becsléshez írj meg egy teljes próbavizsgát (minden résszel), vagy menj végig a vizsganap-szimulátoron.</p>
                <div class="d-flex flex-wrap gap-2 justify-content-center">${exams.map(e => `<a class="btn btn-lp" href="#/exam/${e.id}"><i class="fa-solid fa-file-pen me-1"></i>${esc(e.full ? `${e.set}. próbavizsga` : 'Rövid próba')}</a>`).join('')}
                <a class="btn btn-ink" href="#/sim"><i class="fa-solid fa-stopwatch me-1"></i>Vizsganap-szimulátor</a></div></div>`}
            <div id="lp_ready_all"></div>
        </div></div>`;
        if (ctx) renderReadiness(document.getElementById('lp_ready_all'), ctx);
        main.querySelectorAll('[data-fam]').forEach(b => b.addEventListener('click', () => { fam = b.dataset.fam; localStorage.setItem('lp_pred_fam', fam); localStorage.setItem('lp_pred_lv', lv); Draw(); }));
        main.querySelectorAll('[data-lv]').forEach(b => b.addEventListener('click', () => { lv = b.dataset.lv; localStorage.setItem('lp_pred_lv', lv); localStorage.setItem('lp_pred_fam', fam); Draw(); }));
    };
    Draw();
}

function Result(p, done, mistakes) {
    const rule = { exam: p.family, level: p.level };
    const { total: PASS, min } = passRule(rule);
    const SKILL_MIN = min || PASS * 0.67;     // ha nincs keszsegenkenti minimum, csak a csik szinehez kell
    const verdict = p.chance >= 75 ? ['Nagy eséllyel átmennél! 🎉', 'pass'] : p.chance >= 45 ? ['Fej-fej mellett: még egy kis gyakorlás, és meglesz.', 'mid'] : ['Most még kockázatos lenne jelentkezni.', 'fail'];
    const last = p.runs[0];
    const topCats = Object.entries(mistakes.reduce((a, m) => { a[m.category] = (a[m.category] || 0) + 1; return a; }, {})).sort((a, b) => b[1] - a[1]).slice(0, 4);
    const Practice = (k) => PRACTICE.filter(x => x.level === p.level && x.skill === k && !done.has(x.id)).slice(0, 3);
    return `<div class="lp-box lp-result ${verdict[1] === 'pass' ? 'pass' : verdict[1] === 'fail' ? 'fail' : ''}">
        <div class="row g-3 align-items-center">
            <div class="col-md-4 text-center"><div class="small text-muted">Várható eredményed az igazi vizsgán</div>
                <div class="lp-result-big">${p.overall}%</div><div class="small text-muted">valószínű sáv: ${p.low}–${p.high}%</div></div>
            <div class="col-md-4 text-center"><div class="lp-gauge" style="--v:${p.chance}"><span>${p.chance}%</span></div><div class="small text-muted mt-1">esély a sikeres vizsgára</div></div>
            <div class="col-md-4"><b>${verdict[0]}</b><div class="small text-muted mt-1">${esc(p.family)} ${levelBadge(p.level)} · ${p.runs.length} teljes vizsga alapján · legutóbb: ${esc(last.src)}, ${new Date(last.at).toLocaleDateString('hu-HU')}
                ${p.trend ? `<br>Az előzőhöz képest: <b class="${p.trend > 0 ? 'text-success' : 'text-danger'}">${p.trend > 0 ? '+' : ''}${p.trend} pont</b>` : ''}</div></div>
        </div>
        <h4 class="h6 mt-4">Készségenként (az igazi vizsgára becsülve)</h4>
        <div class="lp-skillbars">${p.rows.map(r => `<div><div class="d-flex justify-content-between small"><span>${SKILL_HU[r.k] || r.k}</span><b>${r.pred}%</b></div>
            <div class="progress lp-pred-bar" style="height:10px"><div class="progress-bar ${r.pred >= PASS ? 'bg-success' : r.pred >= SKILL_MIN ? 'bg-warning' : 'bg-danger'}" style="width:${r.pred}%"></div><i style="left:${PASS}%"></i></div>
            <div class="small text-muted">próbavizsgán: ${r.raw}%</div></div>`).join('')}</div>
        ${p.missing.length ? `<div class="lp-tip mt-3"><i class="fa-solid fa-circle-exclamation me-1"></i>Ezekből még nincs értékelt eredményed: <b>${p.missing.map(k => SKILL_HU[k] || k).join(', ')}</b>. ${p.missing.includes('speaking') ? 'A szóbelit az <a href="#/oral">AI szóbeli vizsgáztatóval</a> mérheted. ' : ''}${p.missing.some(k => k !== 'speaking') ? 'Az írást a próbavizsga végén az „Értékelés AI-val” gomb pontozza. ' : ''}Amíg ezek hiányoznak, a becslés bizonytalanabb.</div>` : ''}
        <div class="small text-muted mt-2">Számítás: a legutóbbi 3 teljes vizsga súlyozott átlaga (a legfrissebb számít legtöbbet), mínusz ${STRESS} pont vizsgadrukk. Sikerhatár: ${passText(rule)} (tájékoztató, a pontos szabályt a vizsgaközpont adja).</div>
    </div>
    <div class="lp-box"><h3><i class="fa-solid fa-list-check text-danger me-2"></i>Ezt gyakorold, hogy átmenj</h3>
        ${!p.gaps.length && !p.missing.length ? '<div class="text-success fw-bold mb-2"><i class="fa-solid fa-check me-1"></i>Minden készséged a sikerhatár fölött van. Tartsd szinten: hetente egy próbavizsga és napi szóismétlés.</div>' : ''}
        ${p.gaps.map(g => `<div class="lp-gap"><div class="d-flex flex-wrap align-items-center gap-2"><b class="me-auto">${SKILL_HU[g.k] || g.k}: ${g.pred}% → ${PASS}%</b><span class="badge text-bg-danger">még +${g.need} pont</span></div>
            <div class="small text-muted mb-1">${GapTip(g.k)}</div>
            <div class="d-flex flex-wrap gap-1">${Practice(g.k).map(x => `<a class="btn btn-sm btn-outline-secondary" href="#/exam/${x.id}">${esc(x.title)}</a>`).join('')}${GapLinks(g.k)}</div></div>`).join('')}
        ${topCats.length ? `<div class="lp-gap"><b>A leggyakoribb hibáid</b><div class="small text-muted mb-1">Ezek visznek el a legtöbb pontot a nyelvhelyességen, az íráson és a szóbelin is.</div>
            <div class="d-flex flex-wrap gap-1">${topCats.map(([c, n]) => { const l = MODULES.find(m => m.type === 'grammar' && m.tag === c); return `<a class="btn btn-sm btn-outline-danger" href="${l ? '#/m/' + l.id : '#/errors'}">${esc(c)} (${n})</a>`; }).join('')}
            <a class="btn btn-sm btn-lp" href="#/errors"><i class="fa-solid fa-bolt me-1"></i>Napi 10 perc a hibáimból</a></div></div>` : ''}
        <div class="d-flex flex-wrap gap-2 mt-3"><a class="btn btn-ink" href="#/sim"><i class="fa-solid fa-stopwatch me-1"></i>Újabb teljes vizsga a szimulátorban</a><a class="btn btn-light" href="#/oral"><i class="fa-solid fa-user-tie me-1"></i>Szóbeli</a></div>
    </div>`;
}

function GapTip(k) {
    return ({
        reading: 'Olvass naponta egy vizsgahosszú szöveget, és a kérdéseknél keresd meg a választ alátámasztó mondatot.',
        listening: 'Hallgass naponta 10 percet, először szöveg nélkül, aztán a leirattal. Kapcsolj brit és amerikai hang között.',
        use: 'A nyelvhelyesség a tipikus hibáidon múlik: a napi 10 perces hibagyakorló pont ezt célozza.',
        writing: 'Írj hetente 2 levelet a vizsga szószámával, és nézd meg az AI javítását szempontonként.',
        speaking: 'Csinálj végig hetente egy teljes szóbelit az AI vizsgáztatóval, és használd a saját szóbeli puskádat.',
        translation: 'Fordíts rövid magyar hírszövegeket, és figyelj a szórendre és az igeidőkre (tükörmondatok).',
        mediation: 'Gyakorold, hogy egy angol szöveg lényegét 4-5 magyar mondatban összefoglald.',
    })[k] || '';
}
function GapLinks(k) {
    return ({
        reading: '<a class="btn btn-sm btn-light" href="#/learn/reading">Olvasmányok</a>',
        listening: '<a class="btn btn-sm btn-light" href="#/listening">Hallás</a>',
        use: '<a class="btn btn-sm btn-light" href="#/errors">Hibagyakorló</a><a class="btn btn-sm btn-light" href="#/hm">Magyar hibák</a>',
        writing: '<a class="btn btn-sm btn-light" href="#/learn/writing">Levélírás</a>',
        speaking: '<a class="btn btn-sm btn-light" href="#/oral">AI szóbeli</a><a class="btn btn-sm btn-light" href="#/selfpack">Szóbeli puska</a>',
        translation: '<a class="btn btn-sm btn-light" href="#/mirror">Tükörmondatok</a>',
    })[k] || '';
}

// a kezdolap / hub szamara: van-e mar becsles valamelyik vizsgara
export function anyPrediction() {
    for (const f of FAMILIES) for (const l of LEVELS) { const p = mockRuns(f, l).length ? predict(f, l) : null; if (p) return p; }
    return null;
}
