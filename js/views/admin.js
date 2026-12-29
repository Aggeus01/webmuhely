// Admin: minden felhasznalo, szerepkor, szint, tanar hozzarendeles.
import * as store from '../store.js';
import { esc, toast } from '../ui.js';
import { LEVELS } from '../data/content.js';
import { setAiContext } from '../ai.js';
import { modifyGate } from '../modify.js';

export async function viewAdmin(main) {
    setAiContext('Admin felület');
    const users = await store.usersList();
    const teachers = users.filter(u => u.role === 'teacher' || u.role === 'admin');
    const me = store.currentUser();
    const open = (await store.supportList(true).catch(() => [])).filter(f => f.status === 'új').length;
    main.innerHTML = `<div class="lp-page">
        <a class="lp-box d-flex flex-wrap gap-2 align-items-center text-decoration-none" href="#/support"><i class="fa-solid fa-inbox text-danger"></i><b>Beérkezett kérések</b>${open ? `<span class="badge text-bg-danger">${open} válaszra vár</span>` : ''}<span class="small text-muted">Üzenetek, hibabejelentések, válaszok, és hogy ki válaszolhat.</span><span class="ms-auto btn btn-sm btn-lp">Megnyitás</span></a>
        <a class="lp-box d-flex flex-wrap gap-2 align-items-center text-decoration-none" href="#/settings"><i class="fa-solid fa-sliders text-danger"></i><b>Beállítások</b><span class="small text-muted">Ki mit lát a menüben, AI-keretek és havi költségplafon, AI-használat és költség, egyéni beállítás felhasználónként.</span><span class="ms-auto btn btn-sm btn-lp">Megnyitás</span></a>
        <a class="lp-box d-flex flex-wrap gap-2 align-items-center text-decoration-none" href="#/log"><i class="fa-solid fa-clock-rotate-left text-danger"></i><b>Tevékenységnapló</b><span class="small text-muted">Ki mit csinált és mikor: belépések, beállítás- és szerepkör-változások, jóváhagyások, AI-kérések, és ami elakadt vagy félbemaradt.</span><span class="ms-auto btn btn-sm btn-lp">Megnyitás</span></a>
        <div class="lp-box d-flex flex-wrap gap-2 align-items-center"><i class="fa-solid fa-layer-group"></i><b>Közös feladatbank</b><span class="small text-muted">Az AI-val kért új olvasmányokat, leveleket és vizsgafeladatokat itt hagyhatod jóvá:</span>
            <a class="btn btn-sm btn-outline-secondary" href="#/bank/reading">Olvasmányok</a><a class="btn btn-sm btn-outline-secondary" href="#/bank/letter">Levelek</a><a class="btn btn-sm btn-outline-secondary" href="#/bank/exam_part">Vizsgafeladatok</a><a class="btn btn-sm btn-outline-secondary" href="#/bank/book">Könyvek</a></div>
        <div class="lp-section-title"><i class="fa-solid fa-user-gear"></i>Felhasználók <span class="badge text-bg-secondary">${users.length}</span></div>
        <div class="lp-box" id="lp_g_users"><div data-free><input class="form-control form-control-sm mb-2" style="max-width:260px" id="lp_uq" placeholder="Keresés név vagy e-mail szerint…"></div>
        <div class="table-responsive"><table class="table table-sm lp-table align-middle mb-0">
            <thead><tr><th>Név</th><th>E-mail</th><th>Szerepkör</th><th>Szint</th><th>Tanár</th><th>Csak kiosztott</th></tr></thead>
            <tbody id="lp_users">${users.map(u => `<tr data-id="${esc(u.id)}" data-s="${esc(((u.full_name || '') + ' ' + (u.email || '')).toLowerCase())}">
                <td><b>${esc(u.full_name || '–')}</b></td><td class="small">${esc(u.email || '')}</td>
                <td><select class="form-select form-select-sm" data-f="role" ${u.id === me.id ? 'data-free disabled title="Saját szerepköröd nem veheted el"' : ''}>
                    ${[['student', 'diák'], ['teacher', 'tanár'], ['admin', 'admin']].map(([v, l]) => `<option value="${v}" ${u.role === v ? 'selected' : ''}>${l}</option>`).join('')}</select></td>
                <td><select class="form-select form-select-sm" data-f="level">${LEVELS.map(l => `<option ${u.level === l ? 'selected' : ''}>${l}</option>`).join('')}</select></td>
                <td>${u.role === 'student' ? `<select class="form-select form-select-sm" data-f="teacher_id"><option value="">–</option>${teachers.map(t => `<option value="${esc(t.id)}" ${u.teacher_id === t.id ? 'selected' : ''}>${esc(t.full_name || t.email)}</option>`).join('')}</select>` : ''}</td>
                <td>${u.role === 'student' ? `<input type="checkbox" class="form-check-input" data-f="only_assigned" ${u.only_assigned ? 'checked' : ''}>` : ''}</td></tr>`).join('')}</tbody>
        </table></div></div>
        <p class="small text-muted">A szerepkör változás a felhasználó következő oldalbetöltésekor érvényes. Az első regisztrált felhasználó automatikusan admin lesz.</p></div>`;
    document.getElementById('lp_uq').addEventListener('input', (e) => {
        const q = e.target.value.toLowerCase();
        main.querySelectorAll('#lp_users tr').forEach(tr => { tr.style.display = tr.dataset.s.includes(q) ? '' : 'none'; });
    });
    // a valtozasok csak a Mentes gombra mennek el (Modositas -> Mentes / Megse)
    const pending = {};
    document.getElementById('lp_users').addEventListener('change', (e) => {
        const el = e.target.closest('[data-f]');
        if (!el) return;
        const id = el.closest('tr').dataset.id;
        (pending[id] = pending[id] || {})[el.dataset.f] = el.type === 'checkbox' ? el.checked : (el.value || null);
        el.closest('td').classList.add('lp-changed');
    });
    modifyGate(document.getElementById('lp_g_users'), { resource: 'users', label: 'Admin › Felhasználók', onCancel: () => viewAdmin(main), onSave: async () => {
        const ids = Object.keys(pending);
        for (const id of ids) { await store.userUpdate(id, pending[id]); delete pending[id]; }
        toast(ids.length ? `Mentve (${ids.length} felhasználó).` : 'Nem volt változás.');
        viewAdmin(main);
    } });
}
