// Csoportok > egy szerepkor: melyik menupont latszik neki, es mennyi a napi AI-kerete.
// Az oldal kozos beallitasai kozt taroljuk (app_settings: modules es ai.roles), ugyanott, ahol a regi Beallitasok tablazat tarolta.
import * as store from '../store.js';
import { esc, toast } from '../ui.js';
import { FEATURES, MENU_GROUPS } from '../features.js';
import { modifyGate } from '../modify.js';
import { AI_DEFAULTS, Est, Usd } from '../settings/aimodes.js';
import { checkTree } from './tree.js';
import { limitTable, readLimits } from './limits.js';

export const ROLES = [['student', 'Diák', 'fa-graduation-cap'], ['teacher', 'Tanár', 'fa-chalkboard-user'], ['admin', 'Admin', 'fa-user-shield']];

// a menu temai szerint; ami egyik temaban sincs, a vegen all
function menuKids(role) {
    const mine = FEATURES.filter(f => !f.roles || f.roles.includes(role)), left = new Map(mine.map(f => [f.id, f]));
    const Take = (id) => { const f = left.get(id); if (!f) return null; left.delete(id); return { key: id, label: f.label, icon: f.icon }; };
    const folders = MENU_GROUPS.map(g => ({ key: 'menu:' + g.id, label: g.label, kids: [...g.sections.flatMap(s => s.items), g.foot].filter(x => typeof x === 'string').map(Take).filter(Boolean) }));
    folders.push({ key: 'menu:other', label: 'Egyéb', kids: [...left.keys()].map(Take) });
    return folders.filter(f => f.kids.length);
}

// a szerepkor keretei: ami nincs elmentve, ott az alapertelmezett
export const roleLimits = (app, role) => ({ ...AI_DEFAULTS.roles[role], ...(app?.ai?.roles?.[role] || {}) });

export function drawRoleMenu(box, role, app, again) {
    if (role === 'admin') { box.innerHTML = '<p class="grp-hint">Az admin mindig minden menüpontot lát, és mindent kezelhet. Ezt nem lehet szűkíteni, így nem zárhatja ki magát senki.</p>'; return; }
    const hidden = new Set(Object.entries(app.modules?.[role] || {}).filter(([, v]) => v === false).map(([id]) => id)), kids = menuKids(role);
    box.innerHTML = `<div data-form><p class="grp-hint">Ami nincs bepipálva, az a ${role === 'student' ? 'diákoknak' : 'tanároknak'} eltűnik a menüből, és a címe sem nyitható meg.${role === 'student' ? ' Ez minden diákra vonatkozik, a csomagjától függetlenül. Hogy ki mit vett meg, azt a csomagoknál állítsd be.' : ''}</p><div data-tree></div></div>`;
    checkTree(box.querySelector('[data-tree]'), { id: 'menu-' + role, kids, search: 'Keresés a menüpontok között', isOn: (id) => !hidden.has(id), onToggle: (key, on) => {
        (kids.find(f => f.key === key)?.kids.map(k => k.key) || [key]).forEach(id => { if (on) hidden.delete(id); else hidden.add(id); });
    } });
    modifyGate(box.querySelector('[data-form]'), { resource: 'settings.modules', label: 'Csoportok › Menüpontok láthatósága', onCancel: again, onSave: async () => {
        const fresh = await store.appSettingsGet();
        await store.appSettingsPatch({ modules: { ...(fresh?.modules || {}), [role]: Object.fromEntries([...hidden].map(id => [id, false])) } }, { ai: AI_DEFAULTS });
        toast('Láthatóság elmentve.');
        again();
    } });
}

export function drawRoleLimits(box, role, app, again) {
    box.innerHTML = `<div data-form><p class="grp-hint">Fejenként és naponta. Üres mező = korlátlan, 0 = tiltva. Aki eléri a keretét, kedves üzenetet kap, és másnap folytathatja.${role === 'student' ? ' Egy csomag ennél többet vagy kevesebbet is adhat.' : ''} A havi költségplafon a <a href="#/settings">Beállításokban</a> van.</p>
        ${limitTable(roleLimits(app, role), { price: true })}
        <p class="grp-hint">Egy AI-könyv A1-en (12 fejezet) kb. ${Usd(Est([700, 1800]) + 12 * Est([2200, 1700]))}, C1-en (26 fejezet) kb. ${Usd(Est([700, 2200]) + 26 * Est([3000, 3600]))}. Egy szó jelentése csak egyszer kerül pénzbe, utána a közös szótárból jön.</p></div>`;
    const form = box.querySelector('[data-form]');
    modifyGate(form, { resource: 'settings.ai', label: `Csoportok › AI-keret: ${ROLES.find(r => r[0] === role)[1]}`, onCancel: again, onSave: async () => {
        const fresh = await store.appSettingsGet(), ai = fresh?.ai || {};
        await store.appSettingsPatch({ ai: { ...AI_DEFAULTS, ...ai, roles: { ...AI_DEFAULTS.roles, ...(ai.roles || {}), [role]: readLimits(form, true) } } });
        toast('AI-keret elmentve.');
        again();
    } });
}
