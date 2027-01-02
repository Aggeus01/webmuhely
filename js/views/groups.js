// Admin > Csoportok (#/groups): ket oldalas fa. Bal oldalt a szerepkorok (mit kezelhet) es az elofizetesi csomagok (mit lat) a tartalmukkal,
// jobb oldalt a kivalasztott csoport: mi van benne (pipas fa, a reszek at is huzhatok a bal oldali csoportra), kik kaptak meg, es a csomagnal mennyi az AI-keret.
// Telefonon elobb a lista latszik, egy csoportra koppintva nyilik a tartalma. A reszek kodja: js/groups/.
import * as store from '../store.js';
import { esc, toast } from '../ui.js';
import { setAiContext } from '../ai.js';
import { inAdmin } from './adminshell.js';
import { confirmAction } from './adminuser.js';
import { isTimed, priceRange } from '../packages.js';
import { ROLES, drawAdminPackage, drawRole } from '../groups/rolepanel.js';
import { drawContent, drawPackageLimits, summaryOf } from '../groups/grouppanel.js';
import { drawMembers } from '../groups/members.js';

const TABS = {
    role: [['can', 'Mit kezelhet']],
    package: [['content', 'Tananyag'], ['people', 'Felhasználók'], ['ai', 'AI-keret']],
    right: [['content', 'Mit kezelhet'], ['people', 'Felhasználók']],
};
const KINDS = { package: ['Előfizetési csomagok', 'Új csomag', 'fa-box-open', 'Mit lát az oldalon. Mindenkinek legalább egy van.'], right: ['Szerepkörök', 'Új szerepkör', 'fa-user-gear', 'Mit kezelhet. Mindenkinek egy van.'] };
let tab = '';       // csoportvaltaskor ugyanaz a ful marad nyitva, ha ott is van ilyen

const Count = (n) => `${Number(n || 0).toLocaleString('hu-HU')} fő`;
const Summary = (parts) => parts.map(s => `<li data-sum="${esc(s.key)}"><span>${esc(s.label)}</span><em>${s.on === s.all ? 'mind' : `${s.on}/${s.all}`}</em></li>`).join('') || '<li class="grp-empty">Még üres.</li>';
const Item = (g, current) => `<div class="grp-item ${g.id === current ? 'grp-now' : ''}" data-drop="${esc(g.id)}"><a href="#/groups/${esc(g.id)}" ${g.id === current ? 'aria-current="true"' : ''}><i class="fa-solid ${g.icon}" aria-hidden="true"></i><b>${esc(g.name)}</b>${g.kind === 'role' ? '' : `<small data-members="${esc(g.id)}">${Count(g.members)}</small>`}</a>${g.kind === 'package' ? `<p>${isTimed(g) ? priceRange(g) + (g.is_default ? ' · alapcsomag: aki regisztrál, ezt kapja' : '') : g.for_teachers ? 'aki tanár, ezt kapja' : 'aki admin, ezt kapja'}</p>` : ''}
    ${g.id === current && g.kind !== 'role' ? `<ul data-summary>${Summary(summaryOf(g))}</ul>` : ''}</div>`;

// nev bekerese uj csoporthoz; '' = megse
function askName(title) {
    return new Promise((resolve) => {
        const d = document.createElement('dialog');
        d.className = 'adm-ask';
        d.innerHTML = `<form method="dialog"><h3>${esc(title)}</h3><label>Név<input class="form-control" maxlength="60" required autocomplete="off"></label><div><button class="btn btn-outline-secondary" value="no" formnovalidate>Mégse</button><button class="btn btn-lp" value="yes">Létrehozom</button></div></form>`;
        d.addEventListener('close', () => { const name = d.returnValue === 'yes' ? d.querySelector('input').value.trim() : ''; d.remove(); resolve(name); });
        document.body.append(d);
        d.showModal();
        d.querySelector('input').focus();
        d.querySelector('input').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); if (e.target.value.trim()) d.close('yes'); } });
    });
}

async function drawGroups(main, id) {
    setAiContext('Admin: csoportok, szerepkörök, előfizetési csomagok');
    const admin = store.currentUser().role === 'admin';
    let groups;
    try { groups = await store.groupList(); }
    catch (e) { main.innerHTML = `<p class="text-danger">${esc(e.message)}</p>`; return; }
    groups = groups.map(g => ({ ...g, icon: KINDS[g.kind][2] }));
    const roles = admin ? ROLES.map(([role, name, icon]) => ({ id: 'role-' + role, role, kind: 'role', name, icon })) : [];
    const all = [...roles, ...groups];
    // gepen mindig van kivalasztott csoport, telefonon elobb a lista latszik
    const wide = matchMedia('(min-width: 768px)').matches, current = all.find(g => g.id === id) || (wide ? groups.find(g => g.kind === 'package') || all[0] : null);
    const canEdit = current && !current.for_admins && (current.kind === 'package' ? store.hasRight('groups.edit') : admin), canGive = current && (current.kind === 'package' ? store.hasRight('groups.give') : admin);
    const again = () => drawGroups(main, id);
    const Section = (title, hint, list, kind) => `<section><header><h2>${title}</h2>${kind && (kind === 'package' ? store.hasRight('groups.edit') : admin) ? `<button type="button" class="btn btn-sm btn-link" data-new="${kind}"><i class="fa-solid fa-plus"></i> ${KINDS[kind][1]}</button>` : ''}</header><p>${hint}</p>${list.map(g => Item(g, current?.id)).join('') || '<p class="grp-empty">Még nincs.</p>'}</section>`;

    main.innerHTML = `<div class="grp ${id && current ? 'grp-open' : ''}"><nav class="grp-side" aria-label="Csoportok">
            ${Section(KINDS.package[0], KINDS.package[3], groups.filter(g => g.kind === 'package'), 'package')}
            ${admin ? Section(KINDS.right[0], KINDS.right[3], [...roles, ...groups.filter(g => g.kind === 'right')], 'right') : ''}</nav>
        <div class="grp-main">${current ? `<a class="grp-back" href="#/groups"><i class="fa-solid fa-arrow-left"></i> Minden csoport</a>
            <header><h2>${esc(current.name)}</h2>${current.kind !== 'role' && canEdit && !current.is_default && !current.for_teachers ? '<button type="button" class="btn btn-sm btn-link text-danger" data-delete>Törlés</button>' : ''}</header>
            <div class="grp-tabs" role="tablist">${TABS[current.kind].filter(([t]) => (current.for_admins ? t === 'content' : t !== 'people' || canGive && !current.for_teachers)).map(([t, name]) => `<button type="button" role="tab" data-tab="${t}">${name}</button>`).join('')}</div><div data-panel></div>` : ''}</div></div>`;

    main.querySelectorAll('[data-new]').forEach(b => b.addEventListener('click', async () => {
        const kind = b.dataset.new, name = await askName(KINDS[kind][1]);
        if (!name) return;
        try { const made = await store.groupSave({ kind, name, parts: [], ai: {} }); tab = 'content'; toast('Létrehozva. A Módosítás gombbal töltsd meg.', 4000); location.hash = '#/groups/' + made; } catch (e) { toast(e.message, 5000); }
    }));
    if (!current) return;

    let form = null;        // a megnyitott tartalom: ide kerul, amit a fabol athuznak
    const panel = main.querySelector('[data-panel]'), summary = main.querySelector('[data-summary]'), side = main.querySelector('.grp-side');
    const live = (parts) => { summary.innerHTML = Summary(summaryOf(current, parts)); };
    const open = (t) => {
        const tabs = [...main.querySelectorAll('[data-tab]')];
        if (!tabs.some(b => b.dataset.tab === t)) t = tabs[0].dataset.tab;
        tabs.forEach(b => b.setAttribute('aria-selected', b.dataset.tab === t));
        form = null;
        if (current.kind === 'role') drawRole(panel, current.role);
        else if (current.for_admins) drawAdminPackage(panel);
        else if (t === 'content') form = drawContent(panel, current, { canEdit, live, again });
        else if (t === 'people') drawMembers(panel, current, (n) => { current.members += n; const el = side.querySelector(`[data-members="${CSS.escape(current.id)}"]`); if (el) el.textContent = Count(current.members); });
        else drawPackageLimits(panel, current, { canEdit, again });
    };
    main.querySelector('.grp-tabs').addEventListener('click', (e) => {
        const b = e.target.closest('[data-tab]');
        if (!b || b.getAttribute('aria-selected') === 'true') return;
        if (panel.querySelector('.lp-editing')) { toast('Előbb mentsd el, vagy nyomd meg a Mégse gombot.', 3500); return; }
        open(tab = b.dataset.tab);
    });
    main.querySelector('[data-delete]')?.addEventListener('click', async () => {
        const text = current.kind === 'package' ? `${Count(current.members)} kapta meg. Akinek más csomagja nincs, az az alapcsomagot kapja helyette. A haladásuk megmarad.` : `${Count(current.members)} veszíti el ezeket a jogokat. Sima diák vagy tanár marad belőlük.`;
        if (!await confirmAction({ title: `${current.name} törlése`, text, button: 'Törlöm' })) return;
        try { await store.groupDelete(current.id); toast('Törölve.'); if (location.hash === '#/groups') drawGroups(main); else location.hash = '#/groups'; } catch (e) { toast(e.message, 5000); }
    });

    // athuzas: a jobb oldali fa egy resze a bal oldali, kivalasztott csoportra (csak szerkesztes kozben)
    const target = side.querySelector('.grp-now');
    panel.addEventListener('pointerdown', (e) => { const row = e.target.closest('[data-drag]'); if (row) row.draggable = !!form?.editing() && e.pointerType === 'mouse'; });
    panel.addEventListener('dragstart', (e) => { const key = e.target.dataset?.drag; if (!key) return; e.dataTransfer.setData('text/plain', key); e.dataTransfer.effectAllowed = 'copy'; target.classList.add('grp-target'); });
    panel.addEventListener('dragend', () => target.classList.remove('grp-target', 'grp-over'));
    target.addEventListener('dragover', (e) => { if (target.classList.contains('grp-target')) { e.preventDefault(); target.classList.add('grp-over'); } });
    target.addEventListener('dragleave', () => target.classList.remove('grp-over'));
    target.addEventListener('drop', (e) => { e.preventDefault(); if (form?.editing()) form.add(e.dataTransfer.getData('text/plain')); });
    open(tab);
}
export const viewGroups = inAdmin('groups', drawGroups);
