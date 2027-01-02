// Admin > Tevékenységnapló (#/log): ki mit csinált és mikor, mi akadt el, mi maradt félbe.
// Források: activity_log (belépés, beállítások, szerepkörök, tartalmak, Módosítás-zárak; supabase/naplo.sql),
// page_views (minden megnyitott oldal, js/pagelog.js; supabase/oldalnaplo.sql): ezeket a szerver keresi és lapozza,
// és ai_requests (minden AI-kérés állapota, hibája, hol állt meg; supabase/ai-kerelmek.sql).
import * as store from '../store.js';
import { esc, toast } from '../ui.js';
import { setAiContext } from '../ai.js';
import { inAdmin } from './adminshell.js';
import { KIND_HU } from '../aijobs.js';
import { userPicker } from '../userpicker.js';
import { debounce } from '../util.js';

const AREAS = {
    oldal: ['Oldal', 'fa-file-lines', 'light'],
    belepes: ['Belépés', 'fa-right-to-bracket', 'secondary'],
    beallitas: ['Beállítás', 'fa-sliders', 'primary'],
    felhasznalo: ['Felhasználó', 'fa-user-gear', 'info'],
    csoport: ['Csoportok', 'fa-sitemap', 'warning'],
    tartalom: ['Tartalom', 'fa-layer-group', 'success'],
    szerkesztes: ['Szerkesztés', 'fa-pen-to-square', 'dark'],
    ai: ['AI', 'fa-robot', 'danger'],
    egyeb: ['Egyéb', 'fa-circle', 'light'],
};
const STUCK_MIN = 10; // ennyi perc csend után egy futó AI-kérés valószínűleg elakadt
const PAGE = 200, CSV_MAX = 10000;
let state = { days: 7, user: null, area: '', bad: false, q: '' };       // user: { id, name }

const Time = (t) => new Date(t).toLocaleString('hu-HU', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' });

// egy AI-kérés naplósorrá alakítva
function AiRow(j, nameOf) {
    const kind = KIND_HU[j.kind] || j.kind;
    const quiet = (Date.now() - Date.parse(j.updated_at || j.created_at)) / 60e3;
    const where = j.total ? ` · ${j.progress}/${j.total}${j.kind === 'book' ? ' fejezet' : ''}` : '';
    let ok = true, status = 'kész', error = null, cls = 'success';
    if (j.status === 'failed') {
        ok = false; cls = 'danger'; status = 'elakadt';
        error = (j.error || 'ismeretlen hiba') + (j.error_code ? ` [${j.error_code}]` : '') + (j.total ? ` – itt állt meg: ${j.progress}/${j.total}` : '');
    } else if (j.status === 'running') {
        if (quiet > STUCK_MIN) { ok = false; cls = 'warning'; status = 'elakadt?'; error = `${Math.round(quiet)} perce nem jelentkezett${j.total ? ` (${j.progress}/${j.total}-nál)` : ''}`; }
        else { cls = 'info'; status = 'fut'; }
    }
    return {
        at: j.created_at, user_id: j.user_id, user_name: nameOf(j.user_id), area: 'ai',
        action: `AI-kérés: ${kind}`, target: (j.title || '') + where, page: j.page || '', ok, error, status, cls,
        details: j.attempts ? { 'újrapróbálkozás': j.attempts } : {}, link: '#/ai-jobs',
        finished: j.finished_at,
    };
}

// mennyi ideig használta az oldalt
function Spent(sec) {
    if (!sec) return '';
    const m = Math.floor(sec / 60);
    return m >= 60 ? `${Math.floor(m / 60)} óra ${m % 60} perc` : m ? `${m} perc${sec % 60 ? ` ${sec % 60} mp` : ''}` : `${sec} mp`;
}
const LogRow = (r) => ({ ...r, ...(r.area === 'oldal' ? { status: Spent(r.seconds), cls: 'light' } : { status: r.ok ? 'rendben' : 'hiba', cls: r.ok ? 'success' : 'danger' }) });

// az időszak AI-kérései, a szűrőkkel
async function AiRows() {
    if (state.area && state.area !== 'ai') return [];
    const since = Date.now() - state.days * 864e5;
    const jobs = (await store.jobList({ all: true, limit: 1000 }).catch(() => [])).filter(j => Date.parse(j.created_at) >= since && (!state.user || j.user_id === state.user.id));
    const names = await store.userNames(jobs.map(j => j.user_id)).catch(() => ({}));
    const q = state.q.trim().toLowerCase();
    return jobs.map(j => AiRow(j, id => names[id] || (id ? 'törölt felhasználó' : 'rendszer')))
        .filter(r => (!state.bad || !r.ok) && [r.user_name, r.action, r.target, r.error, r.page].join(' ').toLowerCase().includes(q));
}
const Filter = () => ({ days: state.days, user: state.user?.id || '', area: state.area, bad: state.bad, q: state.q });

function RowHtml(r) {
    const [an, ai, ac] = AREAS[r.area] || AREAS.egyeb;
    const det = r.details && Object.keys(r.details).length ? `<details><summary class="text-muted">részletek</summary><pre class="small mb-0" style="white-space:pre-wrap;max-height:240px;overflow:auto">${esc(JSON.stringify(r.details, null, 1))}</pre></details>` : '';
    return `<tr class="${r.ok ? '' : 'table-' + (r.cls === 'warning' ? 'warning' : 'danger')}">
        <td class="text-nowrap">${esc(Time(r.at))}</td>
        <td>${esc(r.user_name || (r.user_id ? 'törölt felhasználó' : 'rendszer'))}</td>
        <td><span class="badge text-bg-${ac}"><i class="fa-solid ${ai} me-1"></i>${an}</span></td>
        <td>${esc(r.action)}${r.error ? `<div class="text-danger">${esc(r.error)}</div>` : ''}${det}</td>
        <td>${esc(r.target || '')}${r.page ? `<div class="text-muted">${r.area === 'oldal' ? `<a href="${esc(r.page)}">${esc(r.page)}</a>` : esc(r.page)}</div>` : ''}${r.link ? ` <a href="${r.link}">megnyitás</a>` : ''}</td>
        <td>${r.status ? `<span class="badge text-bg-${r.cls}">${esc(r.status)}</span>` : ''}</td></tr>`;
}

export const viewLog = inAdmin('log', drawLog);
async function drawLog(main) {
    setAiContext('Admin: tevékenységnapló');
    main.innerHTML = `<div class="lp-page" style="max-width:1200px">
        <div class="lp-section-title"><i class="fa-solid fa-clock-rotate-left"></i>Tevékenységnapló</div>
        <div class="lp-box small text-danger" id="lp_lg_off" hidden>A napló még nincs bekapcsolva: szólj az oldal fejlesztőjének (hibakód: DB-oldalnaplo). Addig csak az AI-kérések látszanak.</div>
        <div class="lp-box">
            <div class="row g-2 align-items-end">
                <div class="col-6 col-md-2"><label class="small text-muted" for="lp_lg_days">Időszak</label><select class="form-select form-select-sm" id="lp_lg_days">${[[1, 'Ma (24 óra)'], [7, 'Utolsó 7 nap'], [30, 'Utolsó 30 nap'], [90, 'Utolsó 90 nap']].map(([d, n]) => `<option value="${d}" ${state.days === d ? 'selected' : ''}>${n}</option>`).join('')}</select></div>
                <div class="col-6 col-md-2"><label class="small text-muted" for="lp_lg_area">Terület</label><select class="form-select form-select-sm" id="lp_lg_area"><option value="">Mind</option>${Object.entries(AREAS).map(([k, [n]]) => `<option value="${k}" ${state.area === k ? 'selected' : ''}>${k === 'oldal' ? 'Megnyitott oldalak' : n}</option>`).join('')}</select></div>
                <div class="col-12 col-md-3 adm-log-who"><span class="small text-muted">Ki</span><div id="lp_lg_user" tabindex="-1"></div></div>
                <div class="col-12 col-md-3"><label class="small text-muted" for="lp_lg_q">Keresés</label><input class="form-control form-control-sm" id="lp_lg_q" value="${esc(state.q)}" placeholder="pl. könyv, vizsga, név…"></div>
                <div class="col-12 col-md-2"><div class="form-check"><input class="form-check-input" type="checkbox" id="lp_lg_bad" ${state.bad ? 'checked' : ''}><label class="form-check-label small" for="lp_lg_bad">Csak hibák, elakadások</label></div></div>
            </div>
            <div class="d-flex flex-wrap gap-2 align-items-center mt-2">
                <span class="small" id="lp_lg_sum" role="status"></span>
                <button class="btn btn-sm btn-outline-secondary ms-auto" id="lp_lg_csv"><i class="fa-solid fa-file-csv me-1"></i>Letöltés (CSV)</button>
                <button class="btn btn-sm btn-outline-secondary" id="lp_lg_ref"><i class="fa-solid fa-rotate me-1"></i>Frissítés</button>
            </div>
        </div>
        <div class="lp-box p-0"><div class="table-responsive"><table class="table table-sm align-middle small mb-0 lp-table adm-log">
            <thead><tr><th style="width:130px">Mikor</th><th>Ki</th><th>Terület</th><th>Mi történt</th><th>Mire / hol</th><th>Állapot</th></tr></thead>
            <tbody id="lp_lg_rows"></tbody></table></div></div>
        <button class="btn btn-sm btn-outline-secondary adm-more" id="lp_lg_more" hidden>Régebbiek betöltése</button>
        <p class="small text-muted">Minden oldal bekerül, amit egy belépett felhasználó megnyit; mellette az látszik, mennyi ideig használta. A megnyitások 90 napig maradnak meg. Az AI-kérések részletei és az újrapróbálás az <a href="#/ai-jobs">AI-kérések</a> oldalon vannak.</p>
    </div>`;
    const el = id => main.querySelector('#lp_lg_' + id);
    let log = [], jobs = [], count = 0, more = false, turn = 0;

    // amíg van régebbi, be nem töltött naplósor, az annál régebbi AI-kérések is várnak
    const Shown = () => {
        const oldest = more && log.length ? Date.parse(log.at(-1).at) : -Infinity;
        return [...log.map(LogRow), ...jobs.filter(r => Date.parse(r.at) >= oldest)].sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
    };
    const Draw = () => {
        const list = Shown(), stuck = jobs.filter(r => !r.ok).length, running = jobs.filter(r => r.status === 'fut').length;
        el('sum').innerHTML = `<b>${count > 1000 ? 'több mint 1000' : count + jobs.length}</b> esemény${stuck ? ` · <span class="text-danger fw-bold">${stuck} elakadt AI-kérés</span>` : ''}${running ? ` · <span class="text-info">${running} AI-kérés fut most</span>` : ''}`;
        el('rows').innerHTML = list.map(RowHtml).join('') || '<tr><td colspan="6" class="text-muted text-center py-3">Nincs ilyen esemény.</td></tr>';
        el('more').hidden = !more;
    };
    const Load = async () => {
        const mine = ++turn;
        el('sum').textContent = 'Napló betöltése…';
        let off = false;
        const [res, ai] = await Promise.all([
            store.adminLog(Filter(), null, PAGE).catch(e => { if (e.code === 'not_deployed') off = true; else toast(e.message, 5000); return { rows: [], count: 0, more: false }; }),
            AiRows(),
        ]);
        if (mine !== turn || !main.isConnected) return;     // közben más szűrőt választott vagy továbblépett
        log = res.rows; count = res.count; more = res.more; jobs = ai;
        el('off').hidden = !off;
        Draw();
    };
    const DrawUser = () => {
        const box = el('user');
        const Pick = (u) => { state.user = u && { id: u.id, name: u.full_name || u.email }; DrawUser(); Load(); };
        if (!state.user) { userPicker(box, { label: 'Mindenki (név vagy e-mail)', onPick: Pick }); return; }
        box.innerHTML = `<button type="button" class="btn btn-sm btn-outline-secondary w-100 text-start" title="Mindenki mutatása"><i class="fa-solid fa-xmark me-2"></i>${esc(state.user.name)}</button>`;
        box.querySelector('button').addEventListener('click', () => Pick(null));
    };
    DrawUser();
    el('days').addEventListener('change', e => { state.days = Number(e.target.value); Load(); });
    el('area').addEventListener('change', e => { state.area = e.target.value; Load(); });
    el('bad').addEventListener('change', e => { state.bad = e.target.checked; Load(); });
    el('q').addEventListener('input', debounce(e => { state.q = e.target.value; Load(); }, 300));
    el('ref').addEventListener('click', Load);
    el('more').addEventListener('click', async (e) => {
        const mine = turn, b = e.currentTarget;
        b.disabled = true;
        try {
            const res = await store.adminLog(Filter(), log.at(-1).at, PAGE);
            if (mine === turn) { log.push(...res.rows); more = res.more; Draw(); }
        } catch (ex) { toast(ex.message, 5000); }
        b.disabled = false;
    });
    el('csv').addEventListener('click', async (e) => {
        const b = e.currentTarget;
        b.disabled = true;
        try {
            // a letöltésbe a még be nem töltött sorok is bekerülnek
            while (more && log.length < CSV_MAX) {
                const res = await store.adminLog(Filter(), log.at(-1).at, 1000);
                log.push(...res.rows); more = res.more;
            }
            Draw();
            if (more) toast(`A letöltésben a legutóbbi ${log.length} esemény van. A régebbiekhez szűkítsd a keresést.`, 6000);
            SaveCsv(Shown());
        } catch (ex) { toast(ex.message, 5000); }
        b.disabled = false;
    });
    await Load();
}

function SaveCsv(rows) {
    // a képletnek látszó szöveget (=, +, -, @) az Excel ne futtassa le
    const Q = v => `"${String(v ?? '').replace(/^[=+\-@]/, "'$&").replace(/"/g, '""')}"`;
    const lines = [['Mikor', 'Ki', 'Terület', 'Mi történt', 'Mire', 'Oldal', 'Állapot', 'Hiba'].map(Q).join(';'),
        ...rows.map(r => [Time(r.at), r.user_name, (AREAS[r.area] || AREAS.egyeb)[0], r.action, r.target, r.page, r.status, r.error].map(Q).join(';'))];
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' }));
    a.download = `londinium-naplo-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
