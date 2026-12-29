// Admin > Beallitasok (#/settings): menupontok lathatosaga, AI-korlatok es -koltseg, egyeni felulbiralasok.
import * as store from '../store.js';
import { esc, toast } from '../ui.js';
import { setAiContext } from '../ai.js';
import { FEATURES } from '../features.js';
import { modifyGate } from '../modify.js';
import { IDLE_DEFAULTS } from '../idle.js';

// alapertelmezett AI-korlatok (ugyanaz, mint a supabase/ai-koltseg.sql kezdo beallitasa); -1 = korlatlan
export const AI_DEFAULTS = {
    budget_usd: 30,
    roles: {
        student: { total: 60, chat: 40, word: 40, check_text: 10, exercises: 10, check_sentence: 20, gen_reading: 3, gen_letter: 3, mock_part: 3, gen_book_plan: 1, gen_book_chapter: 30, photo_words: 5, oral_turn: 40, oral_score: 4, hear_speech: 6, mark_writing: 6, grade_writing: 5, mirror: 20, hunglish: 6, self_pack: 2, teach_back: 30 },
        teacher: { total: 200, chat: 100, word: 100, check_text: 40, exercises: 30, check_sentence: 40, gen_reading: 15, gen_letter: 15, mock_part: 15, gen_book_plan: 3, gen_book_chapter: 80, photo_words: 20, oral_turn: 120, oral_score: 15, hear_speech: 30, mark_writing: 30, grade_writing: 30, mirror: 60, hunglish: 20, self_pack: 6, teach_back: 80 },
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
];
const ROLES = [['student', 'Diák'], ['teacher', 'Tanár'], ['admin', 'Admin']];
const ModeName = (k) => k.startsWith('auto_') ? 'Automatikus: ' + (AUTO_NAMES[k.slice(5)] || (AI_MODES.find(m => m[0] === k.slice(5)) || [k, k.slice(5)])[1]) : (AI_MODES.find(m => m[0] === k) || [k, k === 'support' ? 'Ügyfélszolgálat: válasz a kérésekre' : k])[1];
const AUTO_NAMES = { mock_exam: 'Próbavizsga (egy rész)', gen_grammar: 'Nyelvtani feladatsor', gen_words: 'Új szavak', error: 'Sikertelen próbálkozás' };
// Ejszakai gyartas: mit keszitsen. [azonosito, nev, leiras, javasolt szam, egyseg, egy darab becsult tokenszama [be, ki], az ellenorzessel egyutt]
const AUTO_TYPES = [
    ['reading', 'Olvasmány', 'szöveg kérdésekkel', 3, 'nap', [2600, 4500]],
    ['listening', 'Hallás utáni értés', 'párbeszéd kérdésekkel', 2, 'nap', [2600, 4500]],
    ['grammar', 'Nyelvtan', 'feladatsor egy témából', 2, 'nap', [2200, 4500]],
    ['words', 'Új szavak', 'a szótárba és a szójátékokba', 1, 'nap', [3500, 3500]],
    ['letter', 'Levélírás', 'feladat mintalevéllel', 1, 'nap', [600, 2200]],
    ['exam_part', 'Vizsgafeladat', 'egy vizsgarész gyakorlásra', 2, 'nap', [2600, 4500]],
    ['exam', 'Teljes próbavizsga', 'minden vizsgarésszel', 3, 'every', [40000, 55000]],
    ['book', 'Könyv', 'fejezetenként, több éjjel alatt', 2, 'every', [47500, 48800]],
];
const AUTO_DEFAULT = { on: false, per_day: { reading: 3, letter: 1, exam_part: 2, listening: 2, grammar: 0, words: 0 }, exam_every: 0, book_every: 2, levels: ['A1', 'A2', 'B1', 'B2', 'C1'] };
// Gemini 3.8 Flash ara (USD / 1M token): 2026 vegeig 0,75 / 3,75, 2027-tol 1,50 / 7,50
export function prices(d = new Date()) { return d < new Date('2027-01-01') ? [0.75, 3.75] : [1.5, 7.5]; }
const Usd = (x) => '$' + (x < 0.1 ? x.toFixed(3) : x.toFixed(2));
const Est = (tok, d) => { const [pi, po] = prices(d); return tok ? (tok[0] * pi + tok[1] * po) / 1e6 : 0; };

// automatikus kileptetes: ki, es hany perc utan (js/idle.js)
const IDLE_ROWS = [['admin', 'Admin'], ['teacher', 'Tanár'], ['student', 'Diák, böngészőben'], ['app', 'Diák, telefonos appban']];
const IDLE_TIMES = [[15, '15 perc'], [30, '30 perc'], [60, '1 óra'], [120, '2 óra'], [240, '4 óra'], [480, '8 óra'], [1440, '1 nap'], [10080, '7 nap'], [43200, '30 nap'], [0, 'soha']];

export async function viewSettings(main) {
    setAiContext('Admin beállítások: menüpontok láthatósága, AI-keretek, AI-költség');
    const users = await store.usersList();
    let app = null, missing = false;
    try { app = await store.appSettingsGet(); } catch (e) { missing = true; }
    if (!app) app = {};
    const ai = { budget_usd: app.ai?.budget_usd ?? AI_DEFAULTS.budget_usd, roles: {} };
    for (const [r] of ROLES) ai.roles[r] = { ...AI_DEFAULTS.roles[r], ...(app.ai?.roles?.[r] || {}) };
    const modules = { student: { ...(app.modules?.student || {}) }, teacher: { ...(app.modules?.teacher || {}) } };
    const auto = { ...AUTO_DEFAULT, ...(app.autogen || {}), per_day: { ...AUTO_DEFAULT.per_day, ...(app.autogen?.per_day || {}) } };
    let plans = JSON.parse(JSON.stringify(app.plans || []));
    let defPlan = app.default_plan || plans[0]?.id || '';
    let overrides = [];
    try { overrides = await store.userSettingsList(); } catch (e) { /* */ }
    let usage = [];
    try { usage = await store.aiUsageList(62); } catch (e) { /* */ }
    const nameOf = id => { const u = users.find(x => x.id === id); return u ? (u.full_name || u.email) : 'ismeretlen'; };

    // ---- AI-hasznalat ----
    const today = new Date().toISOString().slice(0, 10);
    const month = today.slice(0, 8) + '01';
    const week = new Date(Date.now() - 6 * 864e5).toISOString().slice(0, 10);
    const Sum = (rows) => rows.reduce((a, r) => ({ calls: a.calls + (r.calls || 0), tin: a.tin + Number(r.in_tok || 0), tout: a.tout + Number(r.out_tok || 0), cost: a.cost + Number(r.cost_usd || 0) }), { calls: 0, tin: 0, tout: 0, cost: 0 });
    const tD = Sum(usage.filter(r => r.day === today)), tW = Sum(usage.filter(r => r.day >= week)), tM = Sum(usage.filter(r => r.day >= month));
    const byMode = {};
    usage.filter(r => r.day >= month).forEach(r => Object.entries(r.modes || {}).forEach(([k, v]) => { byMode[k] = (byMode[k] || 0) + v; }));
    const byUser = {};
    usage.filter(r => r.day >= month).forEach(r => { const x = byUser[r.user_id] || (byUser[r.user_id] = { calls: 0, cost: 0 }); x.calls += r.calls || 0; x.cost += Number(r.cost_usd || 0); });
    const top = Object.entries(byUser).sort((a, b) => b[1].cost - a[1].cost || b[1].calls - a[1].calls).slice(0, 10);
    const pct = ai.budget_usd > 0 ? Math.min(100, Math.round(100 * tM.cost / ai.budget_usd)) : 0;
    // az ejszakai gyartas utolso napja (barmelyik automatikus hivas), hogy latszodjon, ha be van kapcsolva, de nem fut
    const autoLast = usage.filter(r => Object.keys(r.modes || {}).some(k => k.startsWith('auto_') && k !== 'auto_error')).map(r => r.day).sort().pop() || '';
    const autoIdle = auto.on && autoLast < new Date(Date.now() - 864e5).toISOString().slice(0, 10);

    main.innerHTML = `<div class="lp-page" style="max-width:1100px">
        <div class="d-flex align-items-center gap-2 mb-2"><a href="#/admin" class="small"><i class="fa-solid fa-arrow-left me-1"></i>Admin</a></div>
        <div class="lp-section-title"><i class="fa-solid fa-sliders"></i>Beállítások</div>
        ${missing ? '<div class="lp-box small text-danger">A beállítások most nem menthetők. Szólj az oldal fejlesztőjének (hibakód: DB-ai-koltseg). Addig az alapértelmezések érvényesek.</div>' : ''}

        <div class="lp-box"><h3 class="h6 fw-bold"><i class="fa-solid fa-chart-pie text-danger me-1"></i>AI-használat és költség</h3>
            <div class="row g-2 text-center mb-2">
                ${[['Ma', tD], ['Utolsó 7 nap', tW], ['Ebben a hónapban', tM]].map(([t, x]) => `<div class="col-md-4"><div class="border rounded p-2"><div class="small text-muted">${t}</div><div class="fs-4 fw-bold">${Usd(x.cost)}</div><div class="small text-muted">${x.calls} kérés</div></div></div>`).join('')}
            </div>
            ${ai.budget_usd > 0 ? `<div class="small mb-1">Havi plafon: <b>${Usd(tM.cost)}</b> / ${Usd(Number(ai.budget_usd))} (${pct}%). Ha elfogy, a hónap végéig csak az admin használhatja az AI-t.</div>
                <div class="progress mb-2" style="height:8px"><div class="progress-bar ${pct >= 80 ? 'bg-danger' : 'bg-success'}" style="width:${pct}%"></div></div>` : '<div class="small text-muted mb-2">Nincs havi plafon beállítva.</div>'}
            <div class="row g-3">
                <div class="col-md-6"><div class="small fw-bold mb-1">Funkciónként (e hónap)</div>
                    ${Object.keys(byMode).length ? `<table class="table table-sm small mb-0"><tbody>${Object.entries(byMode).sort((a, b) => b[1] - a[1]).map(([k, v]) => `<tr><td>${esc(ModeName(k))}</td><td class="text-end">${v} db</td></tr>`).join('')}</tbody></table>` : '<div class="small text-muted">Még nincs adat.</div>'}</div>
                <div class="col-md-6"><div class="small fw-bold mb-1">Legtöbbet használók (e hónap)</div>
                    ${top.length ? `<table class="table table-sm small mb-0"><tbody>${top.map(([id, x]) => `<tr><td>${esc(nameOf(id))}</td><td class="text-end">${x.calls} kérés</td><td class="text-end">${Usd(x.cost)}</td></tr>`).join('')}</tbody></table>` : '<div class="small text-muted">Még nincs adat.</div>'}</div>
            </div>
            <div class="small text-muted mt-2">A költség becslés, a pontos összeg a szolgáltató számláján látszik.</div>
        </div>

        <div class="lp-box" id="lp_g_idle"><h3 class="h6 fw-bold"><i class="fa-solid fa-user-lock text-danger me-1"></i>Automatikus kiléptetés</h3>
            <p class="small text-muted mb-2">Ennyi idő után lép ki az, aki nem használja az oldalt. Előtte egy perccel figyelmeztetjük, és visszalépés után ott folytatja, ahol abbahagyta. Vizsga, hallgatás és játék közben nem léptetünk ki senkit.</p>
            <div class="row g-2">${IDLE_ROWS.map(([k, n]) => { const v = Number(app.idle?.[k] ?? IDLE_DEFAULTS[k]); return `<div class="col-6 col-md-3"><label class="small fw-bold" for="lp_idle_${k}">${n}</label><select class="form-select form-select-sm" id="lp_idle_${k}" data-idle="${k}">${IDLE_TIMES.map(([m, t]) => `<option value="${m}" ${m === v ? 'selected' : ''}>${t}</option>`).join('')}</select></div>`; }).join('')}</div>
        </div>

        <div class="lp-box" id="lp_g_ai"><h3 class="h6 fw-bold"><i class="fa-solid fa-gauge text-danger me-1"></i>AI-keretek (naponta, fejenként)</h3>
            <p class="small text-muted mb-2">Üres mező vagy -1 = korlátlan, 0 = tiltva. Ha valaki eléri a keretét, kedves üzenetet kap, és másnap folytathatja. A „kb. ár” egy átlagos kérés becsült költsége.</p>
            <div class="d-flex align-items-center gap-2 mb-2"><label class="small fw-bold" for="lp_budget">Havi költségplafon (USD):</label><input type="number" min="0" step="1" class="form-control form-control-sm" style="width:110px" id="lp_budget" value="${esc(ai.budget_usd)}"><span class="small text-muted">0 = nincs plafon</span></div>
            <div class="table-responsive"><table class="table table-sm align-middle small mb-2"><thead><tr><th>Funkció</th><th>kb. ár / db</th>${ROLES.map(([, n]) => `<th style="width:110px">${n}</th>`).join('')}</tr></thead><tbody>
                ${AI_MODES.map(([k, n, tok]) => `<tr><td>${esc(n)}</td><td class="text-muted">${tok ? Usd(Est(tok)) : ''}</td>${ROLES.map(([r]) => `<td><input type="number" min="-1" class="form-control form-control-sm" data-ai="${r}.${k}" value="${ai.roles[r][k] ?? ''}" placeholder="korlátlan"></td>`).join('')}</tr>`).join('')}
            </tbody></table></div>
            <div class="small text-muted mb-2">Egy AI-könyv A1-en (12 fejezet, 10 000 szó) kb. ${Usd(Est([700, 1800]) + 12 * Est([2200, 1700]))}, C1-en (26 fejezet, 60 000 szó) kb. ${Usd(Est([700, 2200]) + 26 * Est([3000, 3600]))}, egy olvasmány kb. ${Usd(Est([600, 2500]))}, egy szövegjavítás kb. ${Usd(Est([1500, 1500]))}. Egy szó jelentése csak egyszer kerül pénzbe: utána a közös szótárból jön.</div>
        </div>

        <div class="lp-box" id="lp_g_plans"><h3 class="h6 fw-bold"><i class="fa-solid fa-layer-group text-danger me-1"></i>Előfizetési csomagok</h3>
            <p class="small text-muted mb-2">A csomagok mondják meg, ki mit lát és mennyi AI-t használhat. Fizetés még nincs: a csomagot te rendeled hozzá a felhasználóhoz, akinek nincs, az az <b>alapértelmezett</b> csomagban van. Ha egy csomagban kikapcsolsz egy menüpontot, a csomag tagjai nem látják. Az AI-keret üresen hagyva a szerepkör szerinti keret. A tanár és diák szerepkör a jogosultságokat adja (pl. Tanári oldal), az admin mindig mindent lát.</p>
            <div id="lp_plans"></div>
        </div>

        <div class="lp-box" id="lp_g_tc"><h3 class="h6 fw-bold"><i class="fa-solid fa-chalkboard-user text-danger me-1"></i>Tanári anyagok jóváhagyása</h3>
            <p class="small text-muted mb-2">A tanárok a Szerkesztőben bármikor új anyagot vehetnek fel (szólista, nyelvtan, olvasmány, hallás, levél, vizsgafeladat, reel, könyv). Alapból ezek jóváhagyásra várnak, és a Közös feladatbankban hagyhatod jóvá őket. Ha megbízol a tanáraidban, itt beállíthatod, hogy az anyaguk rögtön megjelenjen.</p>
            <div class="form-check form-switch mb-2"><input class="form-check-input" type="checkbox" id="lp_tc_auto" ${app.content?.teacher_autoapprove ? 'checked' : ''}><label class="form-check-label" for="lp_tc_auto">A tanárok anyaga jóváhagyás nélkül, rögtön megjelenik</label></div>
        </div>

        <div class="lp-box" id="lp_g_auto"><h3 class="h6 fw-bold"><i class="fa-solid fa-moon text-danger me-1"></i>Automatikus tartalomgyártás (éjszakánként)</h3>
            <p class="small text-muted mb-2">Ha be van kapcsolva, az AI minden éjjel új anyagot ír, oda, ahol a tanulóknak a legkevesebb megoldatlan feladat maradt. A megoldásokat egy második AI-hívás ellenőrzi, és ami nem egyezik, azt kihagyja. Ami átmegy, rögtön megjelenik. A költsége a te AI-használatodhoz számít, és a havi plafon 85%-a felett leáll.</p>
            <div class="form-check form-switch mb-2"><input class="form-check-input" type="checkbox" id="lp_auto_on" ${auto.on ? 'checked' : ''}><label class="form-check-label fw-bold" for="lp_auto_on">Bekapcsolva</label></div>
            ${autoIdle ? '<div class="alert alert-warning small py-2 mb-2">Az elmúlt éjszaka nem készült új anyag. Ha most kapcsoltad be, holnap reggelre lesz. Ha már régebben, nézd meg, nem fogyott-e el a havi plafon, különben szólj az oldal fejlesztőjének.</div>' : auto.on ? `<div class="small text-success mb-2"><i class="fa-solid fa-circle-check me-1"></i>Működik, utoljára ekkor készült új anyag: ${autoLast.replaceAll('-', '. ')}.</div>` : ''}
            <div class="row g-2 mb-2">
                <div class="col-12"><div class="small fw-bold">Mit gyártson?</div><div class="lp-auto-rows">${AUTO_TYPES.map(([k, n, sub, def, unit]) => {
                    const v = unit === 'nap' ? auto.per_day[k] : auto[k + '_every'], on = Number(v) > 0;
                    return `<div data-autorow="${k}"><label class="small"><input type="checkbox" class="form-check-input me-2" data-autoon="${k}" ${on ? 'checked' : ''}><b>${n}</b> <span class="text-muted">${sub}</span></label>
                        <input type="number" min="1" max="${unit === 'nap' ? 50 : 60}" class="form-control form-control-sm" data-auto="${k}" aria-label="${n}: ${unit === 'nap' ? 'db naponta' : 'hány naponta'}" value="${esc(on ? v : auto.keep?.[k] || def)}">
                        <span class="small text-muted">${unit === 'nap' ? 'db / nap' : 'naponta 1'}</span><span class="small text-end cost" data-autocost="${k}"></span></div>`;
                }).join('')}</div></div>
                <div class="col-12"><label class="small text-muted d-block">Szintek</label>${['A1', 'A2', 'B1', 'B2', 'C1'].map(l => `<label class="me-3 small"><input type="checkbox" class="form-check-input me-1" data-autolv="${l}" ${auto.levels.includes(l) ? 'checked' : ''}>${l}</label>`).join('')}</div>
            </div>
            <div class="small text-muted mb-2" id="lp_auto_est"></div>
        </div>

        <div class="lp-box" id="lp_g_mod"><h3 class="h6 fw-bold"><i class="fa-solid fa-eye text-danger me-1"></i>Menüpontok láthatósága szerepkör szerint</h3>
            <p class="small text-muted mb-2">Mit lásson a diák és a tanár. Az admin mindent lát. Ami ki van kapcsolva, eltűnik a menüből, és a címe sem nyitható meg. Egy-egy felhasználónak lent külön is beállíthatod.</p>
            <div class="table-responsive"><table class="table table-sm align-middle small mb-2"><thead><tr><th>Funkció</th><th class="text-center">Diák</th><th class="text-center">Tanár</th></tr></thead><tbody>
                ${FEATURES.map(f => `<tr><td><i class="fa-solid ${f.icon} me-1 text-muted"></i>${esc(f.label)}</td>${['student', 'teacher'].map(r => {
                    const na = f.roles && !f.roles.includes(r);
                    return `<td class="text-center">${na ? '<span class="text-muted">–</span>' : `<input type="checkbox" class="form-check-input" data-mod="${r}.${f.id}" ${modules[r][f.id] === false ? '' : 'checked'}>`}</td>`;
                }).join('')}</tr>`).join('')}
            </tbody></table></div>
        </div>

        <div class="lp-box"><h3 class="h6 fw-bold"><i class="fa-solid fa-user-pen text-danger me-1"></i>Egyéni beállítás egy felhasználónak</h3>
            <p class="small text-muted mb-2">Felülírja a szerepköre szerinti beállítást (pl. egy diák több könyvet írathat, vagy nem látja a Reels-t). Válaszd ki a felhasználót, aztán Módosítás.</p>
            <select class="form-select form-select-sm mb-2" style="max-width:340px" id="lp_ou"><option value="">Válassz felhasználót…</option>${users.filter(u => u.role !== 'admin').map(u => `<option value="${esc(u.id)}">${esc(u.full_name || u.email)} (${u.role === 'teacher' ? 'tanár' : 'diák'})${overrides.some(o => o.user_id === u.id) ? ' ★' : ''}</option>`).join('')}</select>
            <div id="lp_g_ou" class="d-none border rounded p-2"><div id="lp_oed"></div></div>
            ${overrides.length ? `<div class="small mt-2"><b>Egyéni beállításuk van:</b> ${overrides.map(o => esc(nameOf(o.user_id))).join(', ')}</div>` : ''}
        </div></div>`;

    const Num = (v) => { const t = String(v).trim(); return t === '' ? -1 : Math.max(-1, Math.round(Number(t))); };
    const Done = (msg) => { toast(msg); viewSettings(main); };
    const Again = () => viewSettings(main);
    modifyGate(main.querySelector('#lp_g_ai'), { resource: 'settings.ai', label: 'Beállítások › AI-keretek', onCancel: Again, onSave: async () => {
        const roles = { student: {}, teacher: {}, admin: {} };
        main.querySelectorAll('[data-ai]').forEach(i => { const [r, k] = i.dataset.ai.split('.'); roles[r][k] = Num(i.value); });
        await store.appSettingsPatch({ ai: { budget_usd: Math.max(0, Number(main.querySelector('#lp_budget').value) || 0), roles } });
        Done('AI-keretek elmentve.');
    } });
    modifyGate(main.querySelector('#lp_g_idle'), { resource: 'settings.idle', label: 'Beállítások › Automatikus kiléptetés', onCancel: Again, onSave: async () => {
        const idle = Object.fromEntries([...main.querySelectorAll('[data-idle]')].map(s => [s.dataset.idle, Number(s.value)]));
        await store.appSettingsPatch({ idle }, { ai: AI_DEFAULTS });
        await store.loadSettings(true).catch(() => {});
        Done('Kiléptetési idők elmentve.');
    } });
    modifyGate(main.querySelector('#lp_g_mod'), { resource: 'settings.modules', label: 'Beállítások › Menüpontok láthatósága', onCancel: Again, onSave: async () => {
        const mods = { student: {}, teacher: {} };
        main.querySelectorAll('[data-mod]').forEach(i => { const [r, k] = i.dataset.mod.split('.'); if (!i.checked) mods[r][k] = false; });
        await store.appSettingsPatch({ modules: mods }, { ai: AI_DEFAULTS });
        Done('Láthatóság elmentve.');
    } });

    // ---- automatikus gyartas ----
    const AutoOn = k => main.querySelector(`[data-autoon="${k}"]`).checked;
    const AutoNum = k => { const i = main.querySelector(`[data-auto="${k}"]`); return Math.max(1, Math.min(Number(i.max), Math.round(Number(i.value) || 1))); };
    const AutoRead = () => ({
        on: main.querySelector('#lp_auto_on').checked,
        // ami nincs bepipalva, az 0; a szamat megjegyezzuk (keep), hogy visszakapcsolaskor megmaradjon
        per_day: Object.fromEntries(AUTO_TYPES.filter(t => t[4] === 'nap').map(([k]) => [k, AutoOn(k) ? AutoNum(k) : 0])),
        exam_every: AutoOn('exam') ? AutoNum('exam') : 0,
        book_every: AutoOn('book') ? AutoNum('book') : 0,
        keep: Object.fromEntries(AUTO_TYPES.map(([k]) => [k, AutoNum(k)])),
        levels: [...main.querySelectorAll('[data-autolv]:checked')].map(i => i.dataset.autolv),
    });
    const AutoEst = () => {
        // 2027 januarjaban duplazodik a Gemini ara: mar elotte is azzal szamolunk
        const soon = new Date() < new Date('2027-01-01'), when = soon ? new Date('2027-01-02') : new Date();
        let sum = 0;
        for (const [k, , , , unit, tok] of AUTO_TYPES) {
            const on = AutoOn(k), m = Est(tok, when) * (unit === 'nap' ? 30 * AutoNum(k) : 30 / AutoNum(k));
            if (on) sum += m;
            main.querySelector(`[data-autorow="${k}"]`).classList.toggle('off', !on);
            main.querySelector(`[data-autocost="${k}"]`).textContent = on ? `${Usd(m)} / hó` : 'nem készül';
        }
        const cap = Number(ai.budget_usd) * 0.85;
        main.querySelector('#lp_auto_est').innerHTML = `Becsült költség: kb. <b>${Usd(sum)}</b> havonta, <b>${Usd(sum / 30)}</b> naponta${soon ? ' (a 2027. január 1-jétől érvényes árral; addig a fele)' : ''}. Magasabb szinteken és C1-es könyvnél több lehet.${cap > 0 && sum > cap ? ` <b class="text-danger">Ez több, mint amennyit a havi plafon enged (${Usd(cap)}), ezért hónap közben leállna.</b>` : ''}`;
    };
    main.querySelectorAll('[data-auto], [data-autoon]').forEach(i => i.addEventListener('input', AutoEst));
    AutoEst();
    modifyGate(main.querySelector('#lp_g_auto'), { resource: 'settings.autogen', label: 'Beállítások › Automatikus tartalomgyártás', onCancel: Again, onSave: async () => {
        const a = AutoRead();
        if (!a.levels.length) throw new Error('Jelölj be legalább egy szintet.');
        if (a.on && !a.exam_every && !a.book_every && !Object.values(a.per_day).some(Boolean)) throw new Error('Pipálj be legalább egy feladattípust, vagy kapcsold ki a gyártást.');
        await store.appSettingsPatch({ autogen: a }, { ai: AI_DEFAULTS });
        Done(a.on ? 'Elmentve. Az éjszakai gyártás be van kapcsolva.' : 'Elmentve.');
    } });
    modifyGate(main.querySelector('#lp_g_tc'), { resource: 'settings.content', label: 'Beállítások › Tanári anyagok jóváhagyása', onCancel: Again, onSave: async () => {
        const on = main.querySelector('#lp_tc_auto').checked;
        const fresh = await store.appSettingsGet().catch(() => null);
        await store.appSettingsPatch({ content: { ...((fresh || app).content || {}), teacher_autoapprove: on } }, { ai: AI_DEFAULTS });
        Done(on ? 'Elmentve: a tanárok anyaga rögtön megjelenik.' : 'Elmentve: a tanárok anyaga jóváhagyásra vár.');
    } });

    // ---- elofizetesi csomagok ----
    const PB = main.querySelector('#lp_plans');
    const Slug = (t) => (String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'csomag').slice(0, 30);
    const uplan = {}; // csomag-hozzarendelesek, amik a Menteskor mennek el
    const Collect = () => {
        PB.querySelectorAll('[data-pname]').forEach(i => { const p = plans[+i.dataset.pname]; if (p) p.name = i.value.trim() || p.name; });
        const d = PB.querySelector('input[name=lp_pdef]:checked'); if (d) defPlan = d.value;
        plans.forEach(p => { p.modules = {}; p.ai = {}; });
        PB.querySelectorAll('[data-pmod]').forEach(i => { const [k, f] = i.dataset.pmod.split('|'); if (!i.checked) plans[+k].modules[f] = false; });
        PB.querySelectorAll('[data-pai]').forEach(i => { const [k, m] = i.dataset.pai.split('|'); if (String(i.value).trim() !== '') plans[+k].ai[m] = Num(i.value); });
    };
    const RenderPlans = () => {
        if (!plans.length) {
            PB.innerHTML = `<div class="small mb-2">Még nincs csomag: most mindenki mindent lát, a szerepkör szerinti beállításokkal.</div>
                <button class="btn btn-lp btn-sm" id="lp_plans_make"><i class="fa-solid fa-wand-magic-sparkles me-1"></i>Csomagok létrehozása (Ingyenes, Alap, Prémium)</button>`;
            PB.querySelector('#lp_plans_make').addEventListener('click', () => {
                plans = [{ id: 'ingyenes', name: 'Ingyenes', modules: {}, ai: {} }, { id: 'alap', name: 'Alap', modules: {}, ai: {} }, { id: 'premium', name: 'Prémium', modules: {}, ai: {} }];
                defPlan = 'premium';
                RenderPlans();
                toast('Csomagok előkészítve (mindenki a Prémiumban, minden bekapcsolva). A Mentés gombbal véglegesítsd.', 5000);
            });
            return;
        }
        const head = `<th>Funkció</th>${plans.map((p, k) => `<th style="min-width:140px"><input class="form-control form-control-sm fw-bold" data-pname="${k}" value="${esc(p.name)}" maxlength="40">
            <label class="small fw-normal d-block mt-1"><input type="radio" class="form-check-input me-1" name="lp_pdef" value="${esc(p.id)}" ${p.id === defPlan ? 'checked' : ''}>alapértelmezett</label>
            ${plans.length > 1 ? `<button class="btn btn-link btn-sm text-danger p-0" data-pdel="${k}">törlés</button>` : ''}</th>`).join('')}`;
        PB.innerHTML = `<div class="table-responsive"><table class="table table-sm align-middle small mb-2"><thead><tr>${head}</tr></thead><tbody>
                <tr><td colspan="${plans.length + 1}" class="fw-bold bg-light">Menüpontok</td></tr>
                ${FEATURES.map(f => `<tr><td><i class="fa-solid ${f.icon} me-1 text-muted"></i>${esc(f.label)}</td>${plans.map((p, k) => `<td class="text-center"><input type="checkbox" class="form-check-input" data-pmod="${k}|${f.id}" ${p.modules?.[f.id] === false ? '' : 'checked'}></td>`).join('')}</tr>`).join('')}
                <tr><td colspan="${plans.length + 1}" class="fw-bold bg-light">AI-keret naponta (üres = szerepkör szerint, 0 = tiltva, -1 = korlátlan)</td></tr>
                ${AI_MODES.map(([m, n]) => `<tr><td>${esc(n)}</td>${plans.map((p, k) => `<td><input type="number" min="-1" class="form-control form-control-sm" data-pai="${k}|${m}" value="${p.ai?.[m] ?? ''}" placeholder="szerepkör"></td>`).join('')}</tr>`).join('')}
            </tbody></table></div>
            <div class="d-flex flex-wrap gap-2 mb-3"><button class="btn btn-outline-secondary btn-sm" id="lp_plans_add"><i class="fa-solid fa-plus me-1"></i>Új csomag</button></div>
            <details><summary class="small fw-bold">Ki melyik csomagban van?</summary>
                <table class="table table-sm small mt-2 mb-0"><tbody>${users.filter(u => u.role !== 'admin').map(u => {
                    const o = overrides.find(x => x.user_id === u.id) || {};
                    return `<tr><td>${esc(u.full_name || u.email)} <span class="text-muted">(${u.role === 'teacher' ? 'tanár' : 'diák'})</span></td><td style="width:220px"><select class="form-select form-select-sm" data-uplan="${esc(u.id)}">
                        <option value="">alapértelmezett (${esc((plans.find(p => p.id === defPlan) || {}).name || '')})</option>
                        ${plans.map(p => `<option value="${esc(p.id)}" ${((u.id in uplan) ? uplan[u.id] : o.plan) === p.id ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}</select></td></tr>`;
                }).join('')}</tbody></table></details>`;
        PB.querySelector('#lp_plans_add').addEventListener('click', () => {
            Collect();
            let id = Slug('csomag-' + (plans.length + 1)); while (plans.some(p => p.id === id)) id += 'x';
            plans.push({ id, name: 'Új csomag', modules: {}, ai: {} });
            RenderPlans();
        });
        PB.querySelectorAll('[data-pdel]').forEach(b => b.addEventListener('click', () => {
            Collect();
            const [gone] = plans.splice(+b.dataset.pdel, 1);
            if (defPlan === gone.id) defPlan = plans[0].id;
            RenderPlans();
            toast(`A(z) „${gone.name}” csomag törölve. Mentsd el; a tagjai az alapértelmezett csomagba kerülnek.`, 4000);
        }));
        PB.querySelectorAll('[data-uplan]').forEach(sel => sel.addEventListener('change', () => { uplan[sel.dataset.uplan] = sel.value || null; }));
    };
    RenderPlans();
    modifyGate(main.querySelector('#lp_g_plans'), { resource: 'settings.plans', label: 'Beállítások › Előfizetési csomagok', onCancel: Again, onSave: async () => {
        if (plans.length) Collect();
        await store.appSettingsPatch({ plans, default_plan: defPlan }, { ai: AI_DEFAULTS });
        for (const [uid, plan] of Object.entries(uplan)) {
            const o = overrides.find(x => x.user_id === uid) || { ai: {}, modules: {} };
            await store.userSettingsSave(uid, o.ai || {}, o.modules || {}, plan);
        }
        Done('Csomagok elmentve.');
    } });

    // egyeni szerkeszto (felhasznalonkent kulon zar)
    const ed = main.querySelector('#lp_oed'), ouSel = main.querySelector('#lp_ou'), ouBox = main.querySelector('#lp_g_ou');
    let ouSave = null;
    modifyGate(ouBox, {
        resource: () => ouSel.value ? 'user_settings:' + ouSel.value : '',
        label: () => 'Egyéni beállítás: ' + ((users.find(x => x.id === ouSel.value) || {}).full_name || ''),
        onStart: () => { ouSel.disabled = true; },
        onEnd: () => { ouSel.disabled = false; },
        onCancel: Again,
        onSave: async () => { await ouSave(); },
    });
    ouSel.addEventListener('change', (e) => {
        const uid = e.target.value;
        ouBox.classList.toggle('d-none', !uid);
        if (!uid) { ed.innerHTML = ''; return; }
        const u = users.find(x => x.id === uid);
        const o = overrides.find(x => x.user_id === uid) || { ai: {}, modules: {} };
        const role = u.role === 'teacher' ? 'teacher' : 'student';
        const roleOn = (id) => (app.modules?.[role]?.[id] !== false);
        ed.innerHTML = `<div class="small fw-bold mb-2">${esc(u.full_name || u.email)}</div><div class="row g-3"><div class="col-md-6"><div class="small fw-bold mb-1">Menüpontok</div>
                <table class="table table-sm small mb-0"><tbody>${FEATURES.filter(f => !f.roles || f.roles.includes(role)).map(f => `<tr><td>${esc(f.label)}</td><td style="width:170px"><select class="form-select form-select-sm" data-om="${f.id}">
                    <option value="" ${typeof o.modules?.[f.id] !== 'boolean' ? 'selected' : ''}>szerepkör szerint (${roleOn(f.id) ? 'be' : 'ki'})</option>
                    <option value="1" ${o.modules?.[f.id] === true ? 'selected' : ''}>be</option><option value="0" ${o.modules?.[f.id] === false ? 'selected' : ''}>ki</option></select></td></tr>`).join('')}</tbody></table></div>
            <div class="col-md-6"><div class="small fw-bold mb-1">AI-keret naponta (üres = szerepkör szerint)</div>
                <table class="table table-sm small mb-0"><tbody>${AI_MODES.map(([k, n]) => `<tr><td>${esc(n)}</td><td style="width:120px"><input type="number" min="-1" class="form-control form-control-sm" data-oa="${k}" value="${o.ai?.[k] ?? ''}" placeholder="${ai.roles[role][k] ?? 'korlátlan'}"></td></tr>`).join('')}</tbody></table></div></div>
            <div class="mt-2"><button class="btn btn-outline-secondary btn-sm" id="lp_o_reset">Minden mező vissza a szerepkör szerintire</button></div>`;
        ouSave = async () => {
            const aiO = {}, modO = {};
            ed.querySelectorAll('[data-oa]').forEach(i => { if (String(i.value).trim() !== '') aiO[i.dataset.oa] = Num(i.value); });
            ed.querySelectorAll('[data-om]').forEach(s => { if (s.value !== '') modO[s.dataset.om] = s.value === '1'; });
            await store.userSettingsSave(uid, aiO, modO, o.plan);
            Done('Elmentve: ' + (u.full_name || u.email));
        };
        ed.querySelector('#lp_o_reset').addEventListener('click', () => {
            ed.querySelectorAll('[data-oa]').forEach(i => { i.value = ''; });
            ed.querySelectorAll('[data-om]').forEach(s => { s.value = ''; });
            ed.dispatchEvent(new Event('change', { bubbles: true }));
            toast('Visszaállítva. A Mentés gombbal véglegesítsd.');
        });
    });
}
