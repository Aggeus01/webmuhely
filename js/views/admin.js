// Admin > Felhasznalok (#/admin): kereso, tablazat szurovel a fejlecben, kijeloles es kozos muvelet.
// Barmennyi felhasznalonal gyors: a szerver keres, szur es rendez, es egyszerre PAGE sort kuld (supabase/felhasznalok.sql).
// Egy sorra kattintva oldalt nyilik az adatlap (js/views/adminuser.js). Telefonon a tablazat sorai keskeny listava valnak (css/admin.css).
import * as store from '../store.js';
import { esc, toast } from '../ui.js';
import { debounce } from '../util.js';
import { LEVELS } from '../data/content.js';
import { setAiContext } from '../ai.js';
import { ROLE_HU, userPicker } from '../userpicker.js';
import { inAdmin, refreshAdminHead } from './adminshell.js';
import { askTerm } from '../groups/term.js';
import { BAN_DAYS, confirmAction, openUser, seenText } from './adminuser.js';

const PAGE = 25;
const SORTS = { seen: 'Legutóbb aktív', new: 'Legújabb regisztráló', name: 'Név, A–Z', name_desc: 'Név, Z–A' };
// a szurok es a rendezes megmarad, amig az oldal nyitva van; teacher, group: { id, name }
let filter = {}, sort = 'seen';

const chosen = (key) => filter[key] || [];
const CheckList = (key, options) => options.map(([value, name]) => `<label><input type="checkbox" class="form-check-input" data-many="${key}" value="${value}" ${chosen(key).includes(value) ? 'checked' : ''}>${name}</label>`).join('');
const OnOff = (key, name) => `<label><input type="checkbox" class="form-check-input" data-flag="${key}" ${filter[key] ? 'checked' : ''}>${name}</label>`;
const SortBtn = (id) => `<button type="button" data-sort="${id}" aria-pressed="${sort === id}">${SORTS[id]}</button>`;

let groups = [];        // csomagok es felvett szerepkorok a szurohoz es a kozos muvelethez
const GroupList = (kind) => groups.filter(g => g.kind === kind).map(g => `<button type="button" data-group="${esc(g.id)}" aria-pressed="${filter.group?.id === g.id}">${esc(g.name)}</button>`).join('');
const groupIs = (kind) => filter.group?.kind === kind;
// a fejlec oszlopai: [osztaly, nev, be van-e kapcsolva a szuro, a lenyilo szuro tartalma]
const COLUMNS = () => [
    ['name', 'Név', false, SortBtn('name') + SortBtn('name_desc')],
    ['role', 'Szerepkör', chosen('roles').length || groupIs('right'), CheckList('roles', Object.entries(ROLE_HU)) + GroupList('right')],
    ['level', 'Szint', chosen('levels').length, CheckList('levels', LEVELS.map(l => [l, l]))],
    ['teacher', 'Tanár', filter.teacher, '<div data-teacher></div>'],
    ['group', 'Csomag', groupIs('package'), GroupList('package')],
    ['new', 'Regisztrált', filter.fresh, OnOff('fresh', 'Az elmúlt 7 napban') + SortBtn('new')],
    ['seen', 'Utoljára itt', filter.today, OnOff('today', 'Ma itt járt') + SortBtn('seen')],
    ['state', 'Állapot', filter.banned, OnOff('banned', 'Csak a kitiltottak')],
];

const Row = (u, picked) => `<tr data-id="${esc(u.id)}" class="${picked ? 'on' : ''}">
    <td class="c-pick">${u.role === 'admin' ? '' : `<input type="checkbox" class="form-check-input" data-pick aria-label="${esc(u.full_name || u.email)} kijelölése" ${picked ? 'checked' : ''}>`}</td>
    <td class="c-name"><button type="button" data-open><b>${esc(u.full_name || '–')}</b><small>${esc(u.email || '')}</small></button></td>
    <td class="c-role"><span class="adm-role ${u.role}">${esc(u.role_group?.name || ROLE_HU[u.role])}</span></td><td class="c-level">${esc(u.level)}</td>
    <td class="c-teacher">${esc(u.teacher_name || '')}</td><td class="c-group">${esc((u.groups || []).join(', '))}</td><td class="c-new">${new Date(u.created_at || Date.now()).toLocaleDateString('hu-HU')}</td><td class="c-seen">${seenText(u.last_seen)}</td>
    <td class="c-state">${u.banned_until ? `<span class="adm-ban" title="Kitiltva ${esc(store.banText(u.banned_until))}"><i class="fa-solid fa-ban"></i><span> kitiltva</span></span>` : '<span class="ok">rendben</span>'}</td></tr>`;

async function drawUsers(main) {
    setAiContext('Admin: felhasználók');
    let rows = [], turn = 0;
    const picked = new Map();       // id -> felhasznalo; lapozaskor es szureskor is megmarad
    main.innerHTML = `<section class="adm-users"><div class="adm-find"><label><i class="fa-solid fa-magnifying-glass"></i><input type="search" data-q placeholder="Keresés név vagy e-mail szerint" aria-label="Keresés név vagy e-mail szerint" value="${esc(filter.q || '')}" autocomplete="off"></label>
            <span data-count role="status"></span><button type="button" class="btn btn-sm btn-link" data-clear hidden>Szűrők törlése</button></div>
        <div class="adm-bulk" data-bulk hidden></div>
        <table class="adm-table"><thead></thead><tbody></tbody></table>
        <button type="button" class="btn btn-outline-secondary adm-more" data-more hidden>További ${PAGE} felhasználó</button></section>`;
    const $ = (s) => main.querySelector(s), head = $('thead'), body = $('tbody'), bulk = $('[data-bulk]');

    const DrawHead = () => {
        head.innerHTML = `<tr><th class="c-pick"><input type="checkbox" class="form-check-input" data-all aria-label="Mind kijelölése"></th>${COLUMNS().map(([id, name, on, menu]) => `<th class="c-${id}"><div class="dropdown">
            <button type="button" class="adm-fbtn ${on ? 'on' : ''}" data-bs-toggle="dropdown" data-bs-auto-close="outside" aria-expanded="false" title="${name}: szűrés, rendezés">${name}<i class="fa-solid fa-filter"></i></button><div class="dropdown-menu adm-fmenu">${menu}</div></div></th>`).join('')}</tr>`;
        userPicker(head.querySelector('[data-teacher]'), { roles: ['teacher', 'admin'], label: 'Tanár keresése', none: 'Nincs tanára', onPick: (t) => { filter.teacher = t ? { id: t.id, name: t.full_name || t.email } : { id: 'none', name: 'nincs tanára' }; Changed(true); } });
        if (filter.teacher) head.querySelector('[data-teacher]').insertAdjacentHTML('afterbegin', `<button type="button" data-noteacher>${esc(filter.teacher.name)} <i class="fa-solid fa-xmark"></i></button>`);
    };
    const DrawRows = () => {
        body.innerHTML = rows.map(u => Row(u, picked.has(u.id))).join('') || '<tr class="empty"><td colspan="9">Nincs ilyen felhasználó. Próbáld kevesebb szűrővel.</td></tr>';
        DrawBulk();
    };
    const Load = async (more = false) => {
        const mine = ++turn, args = { ...filter, teacher: filter.teacher?.id, group: filter.group?.id };
        body.classList.toggle('wait', !more);
        try {
            const r = await store.adminUsers(args, sort, more ? rows.at(-1)?.cursor : null, PAGE);
            if (mine !== turn || !main.isConnected) return;
            rows = more ? [...rows, ...r.rows] : r.rows;
            if (!more) $('[data-count]').textContent = r.count > 1000 ? 'több mint 1000 találat' : `${r.count} találat`;
            $('[data-more]').hidden = r.rows.length < PAGE;
            DrawRows();
        } catch (e) { if (mine === turn) body.innerHTML = `<tr class="empty"><td colspan="9" class="text-danger">${esc(e.message)}</td></tr>`; }
        body.classList.remove('wait');
    };
    // a szuro vagy a rendezes valtozott
    const Changed = (redrawHead) => {
        if (redrawHead) DrawHead();
        else head.querySelectorAll('.adm-fbtn').forEach((b, i) => b.classList.toggle('on', !!COLUMNS()[i][2]));
        $('[data-clear]').hidden = !Object.values(filter).some(v => Array.isArray(v) ? v.length : v);
        Load();
    };
    const Reload = () => { picked.clear(); refreshAdminHead(); return Load(); };

    // ---------- szurok ----------
    $('[data-q]').addEventListener('input', debounce((e) => { filter.q = e.target.value.trim(); Changed(); }, 250));
    $('[data-clear]').addEventListener('click', () => { filter = {}; $('[data-q]').value = ''; Changed(true); });
    $('[data-more]').addEventListener('click', () => Load(true));
    head.addEventListener('change', (e) => {
        const { many, flag } = e.target.dataset;
        if (many) { filter[many] = [...head.querySelectorAll(`[data-many="${many}"]:checked`)].map(i => i.value); Changed(); }
        else if (flag) { filter[flag] = e.target.checked; Changed(); }
        else if (e.target.matches('[data-all]')) { rows.filter(u => u.role !== 'admin').forEach(u => { if (e.target.checked) picked.set(u.id, u); else picked.delete(u.id); }); DrawRows(); }
    });
    head.addEventListener('click', (e) => {
        const b = e.target.closest('[data-sort], [data-noteacher], [data-group]');
        if (!b) return;
        if (b.dataset.sort) sort = b.dataset.sort;
        else if (b.dataset.group) filter.group = filter.group?.id === b.dataset.group ? undefined : groups.find(g => g.id === b.dataset.group);
        else delete filter.teacher;
        Changed(true);
    });

    // ---------- sorok ----------
    body.addEventListener('click', (e) => {
        const tr = e.target.closest('tr[data-id]');
        if (!tr || e.target.closest('.c-pick')) return;
        openUser(rows.find(u => u.id === tr.dataset.id), Reload);
    });
    body.addEventListener('change', (e) => {
        const tr = e.target.closest('tr'), u = rows.find(x => x.id === tr.dataset.id);
        if (e.target.checked) picked.set(u.id, u); else picked.delete(u.id);
        tr.classList.toggle('on', e.target.checked);
        DrawBulk();
    });

    // ---------- kozos muvelet a kijelolteken ----------
    const DrawBulk = () => {
        const n = picked.size;
        bulk.hidden = !n;
        if (!n) { bulk.innerHTML = ''; return; }
        if (bulk.childElementCount) { bulk.querySelector('b').textContent = `${n} kijelölve`; return; }
        const may = store.hasRight, givable = may('groups.give') ? groups.filter(g => g.kind === 'package' && !g.for_admins && !g.for_teachers) : [];
        bulk.innerHTML = `<b>${n} kijelölve</b>
            ${givable.length ? [['give', 'Csomag adása'], ['take', 'Csomag elvétele']].map(([id, name]) => `<div class="dropdown"><button type="button" class="btn btn-sm btn-light" data-bs-toggle="dropdown">${name}</button><div class="dropdown-menu adm-fmenu">${givable.map(g => `<button type="button" data-do="${id}" data-v="${esc(g.id)}">${esc(g.name)}</button>`).join('')}</div></div>`).join('') : ''}
            ${may('users.edit') ? `<div class="dropdown"><button type="button" class="btn btn-sm btn-light" data-bs-toggle="dropdown" data-bs-auto-close="outside">Tanárhoz rendelés</button><div class="dropdown-menu adm-fmenu"><div data-bteacher></div></div></div>
            <div class="dropdown"><button type="button" class="btn btn-sm btn-light" data-bs-toggle="dropdown">Szint</button><div class="dropdown-menu adm-fmenu">${LEVELS.map(l => `<button type="button" data-do="level" data-v="${l}">${l}</button>`).join('')}</div></div>` : ''}
            ${may('users.ban') ? `<div class="dropdown"><button type="button" class="btn btn-sm btn-light" data-bs-toggle="dropdown">Kitiltás</button><div class="dropdown-menu adm-fmenu">${BAN_DAYS.map(([d, name]) => `<button type="button" data-do="ban" data-v="${d}">${name}</button>`).join('')}<button type="button" data-do="ban" data-v="0">Kitiltás feloldása</button></div></div>` : ''}
            ${may('users.delete') ? '<button type="button" class="btn btn-sm btn-light" data-do="delete">Törlés</button>' : ''}<button type="button" class="btn btn-sm btn-link" data-none>Kijelölés törlése</button>`;
        const teacher = bulk.querySelector('[data-bteacher]');
        if (teacher) userPicker(teacher, { roles: ['teacher', 'admin'], label: 'Tanár keresése', none: 'Ne legyen tanáruk', onPick: (t) => Do('teacher', t?.id || '', t ? `Tanár beállítva: ${t.full_name || t.email}` : 'Tanár levéve') });
    };
    const Do = async (action, value, done) => {
        try { const n = await store.adminBulk([...picked.keys()], action, value); toast(`${done} (${n} felhasználó).`, 3500); await Reload(); }
        catch (e) { toast(e.message, 5000); }
    };
    bulk.addEventListener('click', async (e) => {
        const b = e.target.closest('[data-do], [data-none]');
        if (!b) return;
        const { do: action, v } = b.dataset, people = [...picked.values()];
        if (!action) { picked.clear(); head.querySelector('[data-all]').checked = false; DrawRows(); }
        else if (action === 'give' || action === 'take') {
            const g = groups.find(x => x.id === v), term = action === 'give' ? await askTerm(g, `${g.name}: ${people.length} felhasználónak`) : {};
            if (!term) return;
            try { const n = await store.groupSet([...picked.keys()], v, action === 'give', term); toast(`${g.name} ${action === 'give' ? 'odaadva' : 'elvéve'} (${n} felhasználó).`, 3500); await Reload(); } catch (err) { toast(err.message, 5000); }
        }
        else if (action === 'level') Do('level', v, `Szint beállítva: ${v}`);
        else if (action === 'ban' && v === '0') Do('ban', 0, 'Kitiltás feloldva');
        else if (action === 'ban') { if (await confirmAction({ title: `${people.length} felhasználó kitiltása`, people, text: `Mindegyiket kitiltod: ${b.textContent}. Bármikor feloldhatod.`, button: `Kitiltok ${people.length} felhasználót` })) Do('ban', v, 'Kitiltva'); }
        else if (await confirmAction({ title: `${people.length} felhasználó törlése`, people, text: 'Minden adatuk végleg elvész: szavak, haladás, írások, fórumbejegyzések. Nem vonható vissza.', button: `Végleg törlök ${people.length} felhasználót`, typed: people.length > 1 })) Do('delete', '', 'Törölve');
    });

    DrawHead();
    Changed();
    try { groups = await store.groupList(); } catch (e) { return; }      // nelkuluk is hasznalhato a lista
    if (main.isConnected) DrawHead();
}
export const viewAdmin = inAdmin('users', drawUsers);
