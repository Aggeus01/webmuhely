// Tanari felulet: sajat diakok, modulok kiosztasa, haladas, hibak, irasok.
import * as store from '../store.js';
import { esc, toast, levelBadge } from '../ui.js';
import { MODULES, TYPES, moduleById } from '../modules.js';
import { LEVELS } from '../data/content.js';
import { dueCount } from '../srs.js';
import { setAiContext } from '../ai.js';
import { modifyGate } from '../modify.js';

export async function viewTeacher(main) {
    setAiContext('Tanári felület');
    const students = await store.myStudents();
    const stats = await Promise.all(students.map(async s => {
        const [g, p, m] = await Promise.all([store.glossaryList(s.id), store.progressList(s.id), store.mistakeList(s.id)]);
        return { s, words: g.length, due: dueCount(g), done: p.length, avg: p.length ? Math.round(p.reduce((a, x) => a + x.score, 0) / p.length) : null, mistakes: m.length };
    }));
    main.innerHTML = `<div class="lp-page">
        <div class="lp-section-title"><i class="fa-solid fa-chalkboard-user"></i>Diákjaim <span class="badge text-bg-secondary">${students.length}</span></div>
        <div class="lp-box"><form class="row g-2" id="lp_claim">
            <div class="col-md-6"><input class="form-control" name="email" type="email" placeholder="Diák e-mail címe (regisztrált)" required></div>
            <div class="col-md-3"><button class="btn btn-lp w-100"><i class="fa-solid fa-user-plus me-1"></i>Hozzáadás</button></div>
            <div class="col-12 small text-muted">A diák regisztrál az oldalon, te pedig az e-mail címével a csoportodba veszed. Utána kioszthatsz neki modulokat.</div>
        </form></div>
        ${store.currentUser().role === 'admin' && students.length >= store.STUDENTS_MAX ? `<p class="small text-muted">Itt az első ${store.STUDENTS_MAX} diák látszik. A többit az <a href="#/admin">Admin › Felhasználók</a> oldalon keresheted meg.</p>` : ''}
        <div class="lp-box"><div class="table-responsive"><table class="table table-sm lp-table align-middle mb-0">
            <thead><tr><th>Név</th><th>Szint</th><th>Mód</th><th>Lecke</th><th>Átlag</th><th>Szavak</th><th>Ismétlésre vár</th><th>Hibák</th><th></th></tr></thead>
            <tbody>${stats.map(x => `<tr><td><b>${esc(x.s.full_name || x.s.email)}</b><br><small class="text-muted">${esc(x.s.email || '')}</small></td>
                <td>${levelBadge(x.s.level)}</td><td class="small">${x.s.only_assigned ? 'csak kiosztott' : 'szint szerint'}</td>
                <td>${x.done}</td><td>${x.avg === null ? '–' : x.avg + '%'}</td><td>${x.words}</td><td>${x.due}</td><td>${x.mistakes}</td>
                <td class="text-nowrap"><a class="btn btn-sm btn-ink" href="#/teacher/${esc(x.s.id)}">Megnyit</a> <a class="btn btn-sm btn-outline-secondary" href="#/report/${esc(x.s.id)}" title="Heti jelentés"><i class="fa-solid fa-chart-line"></i></a></td></tr>`).join('') || '<tr><td colspan="9" class="text-muted p-3">Még nincs diákod.</td></tr>'}</tbody>
        </table></div></div></div>`;
    document.getElementById('lp_claim').addEventListener('submit', async (e) => {
        e.preventDefault();
        try { await store.claimStudent(e.target.email.value); toast('Hozzáadva.'); viewTeacher(main); }
        catch (ex) { toast(ex.message, 4000); }
    });
}

export async function viewStudent(main, id) {
    const s = await store.studentGet(id);
    if (!s) { main.innerHTML = '<div class="lp-page"><div class="lp-box">Ez a diák nem a te csoportodban van.</div></div>'; return; }
    setAiContext(`Tanári felület: ${s.full_name}`);
    const [assign, prog, mist, writings, gloss] = await Promise.all([
        store.assignmentsFor(s.id), store.progressList(s.id), store.mistakeList(s.id), store.writingList(s.id), store.glossaryList(s.id)]);
    const assignedIds = new Set(assign.map(a => a.module_id));
    const cats = Object.entries(mist.reduce((a, m) => { a[m.category] = (a[m.category] || 0) + 1; return a; }, {})).sort((a, b) => b[1] - a[1]);
    main.innerHTML = `<div class="lp-page">
        <a href="#/teacher" class="small text-muted"><i class="fa-solid fa-arrow-left me-1"></i>Diákjaim</a>
        <h2 class="mt-2" style="font-weight:700">${esc(s.full_name || s.email)} <a class="btn btn-sm btn-outline-secondary align-middle" href="#/report/${esc(s.id)}"><i class="fa-solid fa-chart-line me-1"></i>Heti jelentés</a></h2>
        <div class="row g-3"><div class="col-lg-6">
            <div class="lp-box" id="lp_g_stud"><h3>Beállítások</h3>
                <div class="row g-2 align-items-end">
                    <div class="col-6"><label class="form-label small">Szint</label><select class="form-select" id="lp_s_level">${LEVELS.map(l => `<option ${l === s.level ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
                    <div class="col-6"><div class="form-check form-switch"><input class="form-check-input" type="checkbox" id="lp_s_only" ${s.only_assigned ? 'checked' : ''}><label class="form-check-label small" for="lp_s_only">Csak a kiosztott modulokat látja</label></div></div>
                </div></div>
            <div class="lp-box" id="lp_g_asg"><h3>Kiosztott modulok</h3><div id="lp_s_new"></div>
                <div class="input-group mb-2"><select class="form-select" id="lp_s_mod">${Object.entries(TYPES).map(([k, t]) => `<optgroup label="${t.name}">${MODULES.filter(m => m.type === k && !assignedIds.has(m.id)).map(m => `<option value="${m.id}">${m.level} · ${esc(m.title)}</option>`).join('')}</optgroup>`).join('')}</select>
                    <button class="btn btn-lp" id="lp_s_add">Kioszt</button></div>
                ${assign.map(a => { const m = moduleById(a.module_id); const p = prog.find(x => x.module_id === a.module_id); return m ? `<div class="d-flex align-items-center gap-2 border-bottom py-1">${levelBadge(m.level)}<span class="flex-grow-1">${esc(m.title)} <small class="text-muted">${(TYPES[m.type] || { name: 'Próbavizsga' }).name}</small></span>
                    ${p ? `<span class="badge text-bg-success">${p.score}%</span>` : '<span class="badge text-bg-light">még nincs kész</span>'}
                    <button class="btn btn-sm btn-light" data-del="${esc(a.id)}"><i class="fa-solid fa-xmark text-danger"></i></button></div>` : ''; }).join('') || '<div class="text-muted small">Nincs kiosztott modul.</div>'}
            </div>
            <div class="lp-box"><h3>Haladás</h3>${prog.map(p => { const m = moduleById(p.module_id); return m ? `<div class="d-flex justify-content-between border-bottom py-1 small"><span>${levelBadge(m.level)} ${esc(m.title)}</span><span>${p.score}% · ${new Date(p.completed_at).toLocaleDateString('hu-HU')}</span></div>` : ''; }).join('') || '<div class="text-muted small">Még nincs elvégzett modul.</div>'}</div>
        </div><div class="col-lg-6">
            <div class="lp-box"><h3>Gyakori hibák</h3>${cats.map(([c, n]) => `<span class="badge text-bg-danger me-1 mb-1">${esc(c)}: ${n}</span>`).join('') || '<div class="text-muted small">Nincs rögzített hiba.</div>'}
                ${mist.slice(-5).reverse().map(m => `<div class="lp-fix small"><span class="wrong">${esc(m.wrong)}</span> → <span class="right">${esc(m.correct)}</span></div>`).join('')}</div>
            <div class="lp-box"><h3>Szótárfüzet</h3><div class="small">${gloss.length} szó, ebből ${dueCount(gloss)} vár ismétlésre.</div>
                <div class="small text-muted mt-1">${gloss.slice(0, 30).map(g => esc(g.word)).join(', ')}${gloss.length > 30 ? '…' : ''}</div></div>
            <div class="lp-box"><h3>Írásai</h3>${writings.slice().reverse().map(w => { const m = moduleById(w.module_id); return `<details class="border-bottom py-2"><summary>${esc(m ? m.title : w.module_id)} · ${new Date(w.created_at).toLocaleDateString('hu-HU')}${w.feedback && w.feedback.score != null ? ` · <b>${esc(w.feedback.score)}/100</b>` : ''}</summary>
                <div class="small mt-2" style="white-space:pre-wrap">${esc(w.text)}</div>${w.feedback && w.feedback.summary_hu ? `<div class="lp-tip small">${esc(w.feedback.summary_hu)}</div>` : ''}</details>`; }).join('') || '<div class="text-muted small">Még nem írt semmit.</div>'}</div>
        </div></div></div>`;
    // Modositas -> Mentes / Megse: a valtozasok csak a Mentes gombra mennek el
    const Again = () => viewStudent(main, id);
    const who = s.full_name || s.email;
    modifyGate(document.getElementById('lp_g_stud'), { resource: 'student:' + s.id, label: 'Diák beállításai: ' + who, onCancel: Again, onSave: async () => {
        await store.userUpdate(s.id, { level: document.getElementById('lp_s_level').value, only_assigned: document.getElementById('lp_s_only').checked });
        toast('Mentve.'); Again();
    } });
    const adds = [], dels = new Set();
    const DrawNew = () => {
        document.getElementById('lp_s_new').innerHTML = adds.map(mid => { const m = moduleById(mid); return `<div class="d-flex align-items-center gap-2 border-bottom py-1 lp-changed"><span class="badge text-bg-warning">új</span><span class="flex-grow-1">${esc(m ? m.title : mid)}</span></div>`; }).join('');
    };
    document.getElementById('lp_s_add').addEventListener('click', () => {
        const mid = document.getElementById('lp_s_mod').value;
        if (!mid || adds.includes(mid)) return;
        adds.push(mid); DrawNew();
    });
    main.querySelectorAll('[data-del]').forEach(b => b.addEventListener('click', () => {
        const row = b.closest('.d-flex');
        if (dels.has(b.dataset.del)) { dels.delete(b.dataset.del); row.classList.remove('lp-removed'); }
        else { dels.add(b.dataset.del); row.classList.add('lp-removed'); }
        b.closest('.lp-box').dispatchEvent(new Event('change', { bubbles: true }));
    }));
    modifyGate(document.getElementById('lp_g_asg'), { resource: 'assign:' + s.id, label: 'Kiosztott modulok: ' + who, onCancel: Again, onSave: async () => {
        for (const mid of adds) await store.assignmentAdd(s.id, mid);
        for (const did of dels) await store.assignmentRemove(did);
        toast(adds.length || dels.size ? 'Kiosztás mentve.' : 'Nem volt változás.'); Again();
    } });

}
