// Admin > Tevékenységnapló (#/log): ki mit csinált és mikor, mi akadt el, mi maradt félbe.
// Források: activity_log (belépés, beállítások, szerepkörök, tartalmak, Módosítás-zárak; supabase/naplo.sql)
// és ai_requests (minden AI-kérés állapota, hibája, hol állt meg; supabase/ai-kerelmek.sql).
import * as store from '../store.js';
import { esc, toast } from '../ui.js';
import { setAiContext } from '../ai.js';
import { KIND_HU } from '../aijobs.js';

const AREAS = {
    belepes: ['Belépés', 'fa-right-to-bracket', 'secondary'],
    beallitas: ['Beállítás', 'fa-sliders', 'primary'],
    felhasznalo: ['Felhasználó', 'fa-user-gear', 'info'],
    tartalom: ['Tartalom', 'fa-layer-group', 'success'],
    szerkesztes: ['Szerkesztés', 'fa-pen-to-square', 'dark'],
    ai: ['AI', 'fa-robot', 'danger'],
    egyeb: ['Egyéb', 'fa-circle', 'light'],
};
const STUCK_MIN = 10; // ennyi perc csend után egy futó AI-kérés valószínűleg elakadt
let state = { days: 7, user: '', area: '', bad: false, q: '' };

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

export async function viewLog(main) {
    setAiContext('Admin: tevékenységnapló');
    main.innerHTML = '<div class="lp-page"><div class="lp-box small text-muted">Napló betöltése…</div></div>';
    const users = await store.usersList().catch(() => []);
    const nameOf = id => { const u = users.find(x => x.id === id); return u ? (u.full_name || u.email) : (id ? 'törölt felhasználó' : 'rendszer'); };
    let log = null, jobs = [];
    try { log = await store.activityList({ days: state.days, limit: 3000 }); } catch (e) { toast(e.message, 5000); log = []; }
    try {
        const since = Date.now() - state.days * 864e5;
        jobs = (await store.jobList({ all: true, limit: 1000 })).filter(j => Date.parse(j.created_at) >= since);
    } catch (e) { jobs = []; }
    const rows = [
        ...(log || []).map(r => ({ ...r, status: r.ok ? 'rendben' : 'hiba', cls: r.ok ? 'success' : 'danger' })),
        ...jobs.map(j => AiRow(j, nameOf)),
    ].sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
    const people = [...new Map(rows.map(r => [r.user_id || '', r.user_name || nameOf(r.user_id)])).entries()].sort((a, b) => a[1].localeCompare(b[1], 'hu'));

    main.innerHTML = `<div class="lp-page" style="max-width:1200px">
        <div class="d-flex align-items-center gap-2 mb-2"><a href="#/admin" class="small"><i class="fa-solid fa-arrow-left me-1"></i>Admin</a></div>
        <div class="lp-section-title"><i class="fa-solid fa-clock-rotate-left"></i>Tevékenységnapló</div>
        ${log === null ? `<div class="lp-box small text-danger">A napló még nincs bekapcsolva: futtasd le a <b>supabase/naplo.sql</b> fájlt a Supabase SQL Editorban. Addig csak az AI-kérések látszanak.</div>` : ''}
        <div class="lp-box">
            <div class="row g-2 align-items-end">
                <div class="col-6 col-md-2"><label class="small text-muted">Időszak</label><select class="form-select form-select-sm" id="lp_lg_days">${[[1, 'Ma (24 óra)'], [7, 'Utolsó 7 nap'], [30, 'Utolsó 30 nap'], [90, 'Utolsó 90 nap']].map(([d, n]) => `<option value="${d}" ${state.days === d ? 'selected' : ''}>${n}</option>`).join('')}</select></div>
                <div class="col-6 col-md-3"><label class="small text-muted">Ki</label><select class="form-select form-select-sm" id="lp_lg_user"><option value="">Mindenki</option>${people.map(([id, n]) => `<option value="${esc(id)}" ${state.user === id ? 'selected' : ''}>${esc(n || 'rendszer')}</option>`).join('')}</select></div>
                <div class="col-6 col-md-2"><label class="small text-muted">Terület</label><select class="form-select form-select-sm" id="lp_lg_area"><option value="">Mind</option>${Object.entries(AREAS).map(([k, [n]]) => `<option value="${k}" ${state.area === k ? 'selected' : ''}>${n}</option>`).join('')}</select></div>
                <div class="col-6 col-md-3"><label class="small text-muted">Keresés</label><input class="form-control form-control-sm" id="lp_lg_q" value="${esc(state.q)}" placeholder="pl. AI-keretek, könyv, név…"></div>
                <div class="col-12 col-md-2"><div class="form-check"><input class="form-check-input" type="checkbox" id="lp_lg_bad" ${state.bad ? 'checked' : ''}><label class="form-check-label small" for="lp_lg_bad">Csak hibák, elakadások</label></div></div>
            </div>
            <div class="d-flex flex-wrap gap-2 align-items-center mt-2">
                <span class="small" id="lp_lg_sum"></span>
                <button class="btn btn-sm btn-outline-secondary ms-auto" id="lp_lg_csv"><i class="fa-solid fa-file-csv me-1"></i>Letöltés (CSV)</button>
                <button class="btn btn-sm btn-outline-secondary" id="lp_lg_ref"><i class="fa-solid fa-rotate me-1"></i>Frissítés</button>
            </div>
        </div>
        <div class="lp-box p-0"><div class="table-responsive"><table class="table table-sm align-middle small mb-0 lp-table">
            <thead><tr><th style="width:130px">Mikor</th><th>Ki</th><th>Terület</th><th>Mi történt</th><th>Mire / hol</th><th>Állapot</th></tr></thead>
            <tbody id="lp_lg_rows"></tbody></table></div></div>
        <p class="small text-muted">A beállítások, szerepkörök és tartalmak változását az adatbázis maga jegyzi fel, így az is látszik, ami nem a weboldalról jött. Az AI-kérések részletei és az újrapróbálás az <a href="#/ai-jobs">AI-kérések</a> oldalon vannak.</p>
    </div>`;

    const Shown = () => {
        const q = state.q.trim().toLowerCase();
        return rows.filter(r => (!state.user || (r.user_id || '') === state.user) && (!state.area || r.area === state.area) && (!state.bad || !r.ok)
            && (!q || [r.user_name, r.action, r.target, r.error, r.page].join(' ').toLowerCase().includes(q)));
    };
    const Draw = () => {
        const list = Shown();
        const bad = list.filter(r => !r.ok).length, running = list.filter(r => r.status === 'fut').length;
        main.querySelector('#lp_lg_sum').innerHTML = `<b>${list.length}</b> esemény${bad ? ` · <span class="text-danger fw-bold">${bad} hiba / elakadás</span>` : ''}${running ? ` · <span class="text-info">${running} AI-kérés fut most</span>` : ''}`;
        main.querySelector('#lp_lg_rows').innerHTML = list.slice(0, 1500).map(r => {
            const [an, ai, ac] = AREAS[r.area] || AREAS.egyeb;
            const det = r.details && Object.keys(r.details).length ? `<details><summary class="text-muted">részletek</summary><pre class="small mb-0" style="white-space:pre-wrap;max-height:240px;overflow:auto">${esc(JSON.stringify(r.details, null, 1))}</pre></details>` : '';
            return `<tr class="${r.ok ? '' : 'table-' + (r.cls === 'warning' ? 'warning' : 'danger')}">
                <td class="text-nowrap">${esc(Time(r.at))}</td>
                <td>${esc(r.user_name || nameOf(r.user_id))}</td>
                <td><span class="badge text-bg-${ac}"><i class="fa-solid ${ai} me-1"></i>${an}</span></td>
                <td>${esc(r.action)}${r.error ? `<div class="text-danger">${esc(r.error)}</div>` : ''}${det}</td>
                <td>${esc(r.target || '')}${r.page ? `<div class="text-muted">${esc(r.page)}</div>` : ''}${r.link ? ` <a href="${r.link}">megnyitás</a>` : ''}</td>
                <td><span class="badge text-bg-${r.cls}">${esc(r.status)}</span></td></tr>`;
        }).join('') || '<tr><td colspan="6" class="text-muted text-center py-3">Nincs ilyen esemény.</td></tr>';
    };
    Draw();
    main.querySelector('#lp_lg_days').addEventListener('change', e => { state.days = Number(e.target.value); viewLog(main); });
    main.querySelector('#lp_lg_user').addEventListener('change', e => { state.user = e.target.value; Draw(); });
    main.querySelector('#lp_lg_area').addEventListener('change', e => { state.area = e.target.value; Draw(); });
    main.querySelector('#lp_lg_bad').addEventListener('change', e => { state.bad = e.target.checked; Draw(); });
    main.querySelector('#lp_lg_q').addEventListener('input', e => { state.q = e.target.value; Draw(); });
    main.querySelector('#lp_lg_ref').addEventListener('click', () => viewLog(main));
    main.querySelector('#lp_lg_csv').addEventListener('click', () => {
        const Q = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
        const lines = [['Mikor', 'Ki', 'Terület', 'Mi történt', 'Mire', 'Oldal', 'Állapot', 'Hiba'].map(Q).join(';'),
            ...Shown().map(r => [Time(r.at), r.user_name || nameOf(r.user_id), (AREAS[r.area] || AREAS.egyeb)[0], r.action, r.target, r.page, r.status, r.error].map(Q).join(';'))];
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' }));
        a.download = `linguaport-naplo-${new Date().toISOString().slice(0, 10)}.csv`;
        a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    });
}
