// Hazi feladat. Tanar: tobb diaknak egyszerre kiad barmilyen feladatot hataridovel es utasitassal,
// es egy tablazatban latja, ki mikor, hany szazalekra csinalta meg. Diak: a sajat hazijai, hataridovel.
import { makeListening, LG_PER_LEVEL } from '../data/listengen.js';
import * as store from '../store.js';
import { esc, toast, levelBadge } from '../ui.js';
import { setAiContext } from '../ai.js';
import { MODULES, TYPES, moduleById } from '../modules.js';
import { LEVELS } from '../data/content.js';
import { EXAMS } from '../data/exams.js';
import { HM_TOPICS } from '../data/hunmistakes.js';
import { TOPICS as SENT_TOPICS } from '../data/sentgen.js';
import { needsServer } from './exam.js';
import { aiTeacherFor, aiWeek, aiItemDone, aiScoreOf, aiFeedbackPrompt } from '../aiteacher.js';
import { openAi } from '../ai.js';

const Href = m => m.href || `#/m/${m.id}`;
const DayFmt = d => new Date(d).toLocaleDateString('hu-HU', { month: 'short', day: 'numeric', weekday: 'short' });

// kesz-e: van haladas a kiadas ota
export function hwStatus(a, progress) {
    const p = progress.find(x => x.module_id === a.module_id);
    const done = p && new Date(p.completed_at) >= new Date(new Date(a.created_at).getTime() - 60000);
    const late = !done && a.due_at && new Date(a.due_at) < new Date();
    return { done: !!done, score: done ? p.score : null, at: done ? p.completed_at : null, late };
}

// probavizsga hazinal: a szerver altal pontozott elso beadas a kiadas ota (ezt a diak nem tudja atirni)
function ServerResult(a, results) {
    const id = String(a.module_id);
    if (!/^x-/.test(id) || id.includes('/')) return null;
    const e = EXAMS.find(x => x.id === id);
    if (!e || !needsServer(e)) return null;
    const since = new Date(a.created_at).getTime() - 60000;
    const all = (results || []).filter(x => x.exam_id === id && !x.seen);
    const list = all.filter(x => new Date(x.created_at).getTime() >= since);
    // csak az elso beadas szamit; regi szervernel nincs counted mezo
    if (all.some(x => x.counted !== undefined)) { const c = all.find(x => x.counted); return { first: c || null, n: list.length, before: !!c && !list.includes(c), late: !c && list.length > 0 }; }
    return { first: list[0] || null, n: list.length, best: list.reduce((m, x) => Math.max(m, x.score), 0) };
}
function SvHtml(r) {
    if (!r.sv) return '';
    if (r.sv.late) return '<div class="small text-danger"><i class="fa-solid fa-triangle-exclamation me-1"></i>beadás előtt látta a megoldást, nem számít</div>';
    if (!r.sv.first) return r.st.done ? '<div class="small text-danger"><i class="fa-solid fa-triangle-exclamation me-1"></i>nincs szerveren pontozott beadás</div>' : '';
    return `<div class="small text-muted" title="A feleletválasztós és beírós részek pontszáma, amit a szerver számolt beadáskor. Az írás és a szóbeli AI-értékelése nincs benne."><i class="fa-solid fa-shield-halved text-success me-1"></i>szerver: első beadás ${r.sv.first.score}%${r.sv.before ? ' (még a kiadás előtt)' : ''}${r.sv.n > 1 ? (r.sv.best != null ? ` · ${r.sv.n} beadás, legjobb ${r.sv.best}%` : ` · ${r.sv.n} beadás, az első számít`) : ''}</div>`;
}

function TaskOptions() {
    const groups = Object.entries(TYPES).map(([k, t]) => [t.name, MODULES.filter(m => m.type === k).map(m => [m.id, `${m.level} · ${m.title}`])]);
    groups.push(['Magyar hibák', [...HM_TOPICS.map(t => ['hm-' + t.id, `${t.level} · ${t.name}`]), ['hm-mix', 'Minden keverve'], ['hm-pron', 'Kiejtési párok']]]);
    groups.push(['Mondatgyakorló (10 mondat)', Object.entries(SENT_TOPICS).map(([k, t]) => ['drill-' + k, t.name])]);
    LEVELS.forEach(lv => groups.push([`Hallás feladatsorok ${lv}`, Array.from({ length: LG_PER_LEVEL }, (_, i) => { const g = makeListening(lv, i + 1); return [g.id, `${lv} · ${i + 1}. ${g.title.replace(/^\w\d feladatsor \d+: /, '')}`]; })]));
    groups.push(['Próbavizsga', LEVELS.flatMap(lv => EXAMS.filter(e => e.level === lv).map(e => [e.id, `${lv} · ${e.title}`]))]);
    return groups.map(([g, items]) => `<optgroup label="${esc(g)}">${items.map(([v, l]) => `<option value="${esc(v)}">${esc(l)}</option>`).join('')}</optgroup>`).join('');
}

export async function viewHomework(main) {
    const user = store.currentUser();
    if (user.role === 'teacher' || user.role === 'admin') return Teacher(main);
    return Student(main);
}

async function Student(main) {
    setAiContext('Házi feladataim');
    const [list, progress] = await Promise.all([store.assignmentsFor(), store.progressList()]);
    const rows = list.map(a => ({ a, m: moduleById(a.module_id), st: hwStatus(a, progress) })).filter(r => r.m)
        .sort((x, y) => (x.st.done - y.st.done) || String(x.a.due_at || '9').localeCompare(String(y.a.due_at || '9')));
    const open = rows.filter(r => !r.st.done);
    const user = store.currentUser();
    const ai = aiTeacherFor(user) ? await AiBlock(user, progress) : '';
    main.innerHTML = `<div class="lp-page" style="max-width:860px">
        ${ai}
        ${ai && !rows.length ? '' : `<div class="lp-section-title"><i class="fa-solid fa-thumbtack"></i>${ai ? 'Kiosztott házi feladatok' : 'Házi feladataim'} ${open.length ? `<span class="badge text-bg-danger">${open.length}</span>` : ''}</div>`}
        ${!rows.length && !ai ? '<div class="lp-box">Most nincs házi feladatod. 🙂 Ha tanárod kioszt valamit, itt látod, és a napi tervedbe is bekerül.</div>' : ''}
        ${rows.map(({ a, m, st }) => `<a class="lp-hw ${st.done ? 'done' : st.late ? 'late' : ''}" href="${Href(m)}">
            <span class="lp-plan-check"><i class="fa-solid ${st.done ? 'fa-check' : m.icon || 'fa-thumbtack'}"></i></span>
            <span class="flex-grow-1"><b>${esc(m.title)}</b> <small class="text-muted">${levelBadge(m.level)} ${esc((TYPES[m.type] || { name: m.typeName || 'Feladat' }).name)}</small>
                ${a.note ? `<span class="lp-hw-note"><i class="fa-solid fa-comment me-1"></i>${esc(a.note)}</span>` : ''}</span>
            <span class="text-end small text-nowrap">${st.done ? `<b class="text-success">${st.score}%</b><br>${DayFmt(st.at)}` : a.due_at ? `<span class="${st.late ? 'text-danger fw-bold' : ''}">${st.late ? 'Lejárt' : 'Határidő'}</span><br>${DayFmt(a.due_at)}` : 'nincs határidő'}</span>
        </a>`).join('')}
    </div>`;
    main.querySelector('#lp_ait_fb')?.addEventListener('click', async () => {
        const [course, mistakes] = await Promise.all([store.courseList(), store.mistakeList().catch(() => [])]);
        openAi(aiFeedbackPrompt(user, aiWeek(user, progress, course), progress, course, mistakes));
    });
}

// AI tanar: heti hazi feladat annak, akinek nincs tanara
async function AiBlock(user, progress) {
    const course = await store.courseList().catch(() => ({}));
    const week = aiWeek(user, progress, course);
    const rows = week.items.map(it => ({ it, done: aiItemDone(it, progress, course, week.ws) }));
    const n = rows.filter(r => r.done).length;
    const left = Math.max(0, Math.ceil((new Date(week.due) - new Date()) / 86400000));
    return `<div class="lp-box lp-aiteacher">
        <div class="d-flex flex-wrap align-items-center gap-2 mb-2"><span class="lp-ait-av"><i class="fa-solid fa-robot"></i></span>
            <div class="me-auto"><div class="fw-bold" style="font-size:18px">Az AI tanárod</div>
            <div class="small text-muted">Amíg nincs saját tanárod, én adok neked heti házi feladatot a szinted (${esc(week.level)}) és a haladásod alapján, és figyelem, mi készült el.</div></div>
            <span class="badge ${n === rows.length ? 'text-bg-success' : 'text-bg-light'} fs-6">${n}/${rows.length} kész</span></div>
        <div class="progress mb-3" style="height:8px"><div class="progress-bar ${n === rows.length ? 'bg-success' : 'bg-danger'}" style="width:${Math.round(n / Math.max(1, rows.length) * 100)}%"></div></div>
        ${rows.map(({ it, done }) => { const sc = it.kind === 'mod' && done ? aiScoreOf(it, progress) : null; return `<a class="lp-hw ${done ? 'done' : ''}" href="${esc(it.href)}">
            <span class="lp-plan-check"><i class="fa-solid ${done ? 'fa-check' : it.icon}"></i></span>
            <span class="flex-grow-1"><b>${esc(it.title)}</b><span class="lp-hw-note"><i class="fa-solid fa-comment me-1"></i>${esc(it.why)}</span></span>
            <span class="text-end small text-nowrap">${done ? `<b class="text-success">${sc != null ? sc + '%' : 'kész'}</b>` : `Határidő<br>${DayFmt(week.due)}`}</span></a>`; }).join('')}
        <div class="d-flex flex-wrap align-items-center gap-2 mt-3">
            <button class="btn btn-ink" id="lp_ait_fb"><i class="fa-solid fa-comments me-1"></i>Heti visszajelzést kérek</button>
            <span class="small text-muted">${n === rows.length ? 'Minden kész, ügyes vagy! Hétfőn jön az új csomag.' : `Még ${left} nap van a hétből. Hétfőn új feladatcsomagot kapsz.`}</span></div>
        <div class="small text-muted mt-2"><i class="fa-solid fa-user-tie me-1"></i>Élő tanárral szeretnél dolgozni? Az <a href="#/booking">Órafoglalás</a> oldalon órát foglalhatsz.</div>
    </div>`;
}

async function Teacher(main) {
    setAiContext('Házi feladat kiadása');
    const students = await store.myStudents();
    const data = await Promise.all(students.map(async s => ({ s, as: await store.assignmentsFor(s.id), pr: await store.progressList(s.id), ex: await store.examResults(s.id) })));
    // feladatonkent csoportositva
    const byTask = new Map();
    for (const d of data) for (const a of d.as) {
        const k = a.module_id;
        if (!byTask.has(k)) byTask.set(k, []);
        byTask.get(k).push({ s: d.s, a, st: hwStatus(a, d.pr), sv: ServerResult(a, d.ex) });
    }
    const tasks = [...byTask.entries()].map(([k, rows]) => ({ m: moduleById(k), rows, latest: rows.reduce((x, r) => r.a.created_at > x ? r.a.created_at : x, '') }))
        .filter(t => t.m).sort((x, y) => y.latest.localeCompare(x.latest));
    const nextWeek = new Date(); nextWeek.setDate(nextWeek.getDate() + 7);
    main.innerHTML = `<div class="lp-page">
        <div class="lp-section-title"><i class="fa-solid fa-thumbtack"></i>Házi feladat</div>
        ${!students.length ? '<div class="lp-box">Még nincs diákod. A <a href="#/teacher">Tanári</a> oldalon e-mail címmel veheted fel őket.</div>' : `
        <div class="lp-box"><h3>Új házi feladat</h3>
            <form id="lp_hw_form" class="row g-2">
                <div class="col-12"><label class="form-label small mb-1">Feladat</label><select class="form-select" name="mod" required>${TaskOptions()}</select></div>
                <div class="col-sm-4"><label class="form-label small mb-1">Határidő</label><input class="form-control" type="date" name="due" value="${store.localDay(nextWeek)}"></div>
                <div class="col-sm-8"><label class="form-label small mb-1">Üzenet a diáknak (nem kötelező)</label><input class="form-control" name="note" maxlength="300" placeholder="pl. Figyelj a múlt idejű igékre!"></div>
                <div class="col-12"><label class="form-label small mb-1">Kinek? <button type="button" class="btn btn-link btn-sm p-0 ms-2" id="lp_hw_all">mindenkinek</button></label>
                    <div class="lp-hw-students">${students.map(s => `<label class="form-check"><input class="form-check-input" type="checkbox" name="st" value="${esc(s.id)}"> ${esc(s.full_name || s.email)} ${levelBadge(s.level)}</label>`).join('')}</div></div>
                <div class="col-12"><button class="btn btn-lp"><i class="fa-solid fa-paper-plane me-1"></i>Kiadom</button></div>
            </form></div>`}
        <div class="lp-section-title mt-3"><i class="fa-solid fa-list-check"></i>Kiadott feladatok és eredmények</div>
        ${tasks.map(t => { const doneN = t.rows.filter(r => r.st.done).length; const avg = doneN ? Math.round(t.rows.filter(r => r.st.done).reduce((a, r) => a + r.st.score, 0) / doneN) : null; return `<div class="lp-box">
            <div class="d-flex flex-wrap align-items-center gap-2 mb-2"><h3 class="mb-0 me-auto"><a href="${Href(t.m)}" class="text-reset">${esc(t.m.title)}</a> <small class="text-muted fw-normal">${levelBadge(t.m.level)} ${esc((TYPES[t.m.type] || { name: t.m.typeName || 'Feladat' }).name)}</small></h3>
                <span class="badge text-bg-${doneN === t.rows.length ? 'success' : 'secondary'}">${doneN}/${t.rows.length} kész</span>${avg != null ? `<span class="badge text-bg-light">átlag ${avg}%</span>` : ''}</div>
            <div class="table-responsive"><table class="table table-sm lp-table align-middle mb-0"><thead><tr><th>Diák</th><th>Határidő</th><th>Eredmény</th><th></th></tr></thead><tbody>
            ${t.rows.map(r => `<tr><td><a href="#/teacher/${esc(r.s.id)}">${esc(r.s.full_name || r.s.email)}</a>${r.a.note ? `<div class="small text-muted">${esc(r.a.note)}</div>` : ''}</td>
                <td class="small">${r.a.due_at ? DayFmt(r.a.due_at) : '–'}</td>
                <td>${r.st.done ? `<b class="text-success">${r.st.score}%</b> <small class="text-muted">${DayFmt(r.st.at)}</small>` : r.st.late ? '<span class="badge text-bg-danger">lejárt, nincs kész</span>' : '<span class="badge text-bg-light">folyamatban</span>'}${SvHtml(r)}</td>
                <td class="text-end"><button class="btn btn-sm btn-light" data-del="${esc(r.a.id)}" title="Visszavonás"><i class="fa-solid fa-xmark text-danger"></i></button></td></tr>`).join('')}
            </tbody></table></div></div>`; }).join('') || '<div class="lp-box text-muted">Még nem adtál ki házi feladatot.</div>'}
    </div>`;
    const f = document.getElementById('lp_hw_form');
    if (f) {
        document.getElementById('lp_hw_all').addEventListener('click', () => f.querySelectorAll('[name=st]').forEach(c => { c.checked = true; }));
        f.addEventListener('submit', async e => {
            e.preventDefault();
            const ids = [...f.querySelectorAll('[name=st]:checked')].map(c => c.value);
            if (!ids.length) { toast('Válaszd ki, kinek szól.'); return; }
            const due = f.due.value ? new Date(f.due.value + 'T23:59:00').toISOString() : null;
            try {
                for (const id of ids) await store.assignmentAdd(id, f.mod.value, { due_at: due, note: f.note.value.trim() });
                toast(`Kiadva ${ids.length} diáknak.`); Teacher(main);
            } catch (ex) { toast('Nem sikerült: ' + ex.message, 4000); }
        });
    }
    main.querySelectorAll('[data-del]').forEach(b => b.addEventListener('click', async () => {
        if (!confirm('Visszavonod ezt a házi feladatot ettől a diáktól?')) return;
        try { await store.assignmentRemove(b.dataset.del); Teacher(main); } catch (e) { toast(e.message); }
    }));
}
