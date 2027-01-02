// Admin > Felhasznalok (supabase/felhasznalok.sql): a szerver keres, rendez es lapoz, igy sok felhasznalonal is gyors.

import { DEMO_MODE } from '../config.js';
import { DemoGroups } from './groups.js';
import { DemoDb, DemoDelete, DemoSave, NoFn, Now, sb } from './core.js';
import { localDay } from './learning.js';
import { logEvent } from './log.js';

async function AdminCall(fn, args = {}) {
    if (DEMO_MODE) return DEMO_ADMIN[fn](DemoDb(), args);
    const { data, error } = await sb.rpc(fn, args);
    if (error) throw NoFn(error) ? Object.assign(new Error('Ez még nincs bekapcsolva. Szólj az oldal fejlesztőjének (hibakód: DB-felhasznalok).'), { code: 'not_deployed' }) : new Error(error.message);
    return data;
}
export const adminOverview = () => AdminCall('admin_overview');
// filter: { q, roles, levels, teacher, group, banned, today, fresh }; sort: 'seen' | 'new' | 'name' | 'name_desc'; after: az utolso sor cursor-a
export const adminUsers = (filter = {}, sort = 'seen', after = null, limit = 25) => AdminCall('admin_users', { p_filter: filter, p_sort: sort, p_after: after, p_limit: limit });
export const adminBan = (id, days, reason = '') => AdminCall('admin_ban_user', { p_user: id, p_days: days, p_reason: reason });
export const adminBulk = (ids, action, value = '') => AdminCall('admin_users_bulk', { p_users: ids, p_action: action, p_value: String(value) });

// bemutato modban ugyanez a bongeszoben
const DEMO_ADMIN = {
    admin_overview: (db) => ({
        users: db.users.length, today: db.users.filter(u => u.last_seen >= localDay()).length, banned: db.users.filter(u => u.banned_until > Now()).length,
        open: (db.feedback || []).filter(f => f.status === 'új').length, pending: {}, ai_cost: 0,
    }),
    admin_users: (db, { p_filter: f, p_sort: sort, p_after: after, p_limit: limit }) => {
        const week = new Date(Date.now() - 7 * 864e5).toISOString(), q = (f.q || '').trim().toLowerCase();
        const key = u => sort.startsWith('name') ? (u.full_name || '').toLowerCase() : (sort === 'new' ? u.created_at : u.last_seen) || '';
        const hits = db.users.filter(u => `${u.full_name} ${u.email}`.toLowerCase().includes(q) && (!f.roles?.length || f.roles.includes(u.role)) && (!f.levels?.length || f.levels.includes(u.level))
            && (!f.teacher || (f.teacher === 'none' ? u.role === 'student' && !u.teacher_id : u.teacher_id === f.teacher))
            && (!f.group || DemoGroups(db).group_members.some(m => m.group_id === f.group && m.user_id === u.id))
            && (!f.banned || u.banned_until > Now()) && (!f.today || u.last_seen >= localDay()) && (!f.fresh || u.created_at >= week))
            .sort((a, b) => (sort === 'name' ? 1 : -1) * (key(a).localeCompare(key(b), 'hu') || a.id.localeCompare(b.id)));
        const from = after ? hits.findIndex(u => u.id === after.id) + 1 : 0;
        const rows = hits.slice(from, from + limit).map(u => ({ ...u, banned_until: u.banned_until > Now() ? u.banned_until : null, teacher_name: db.users.find(t => t.id === u.teacher_id)?.full_name || null, cursor: { id: u.id },
            groups: DemoGroups(db).access_groups.filter(g => db.group_members.some(m => m.user_id === u.id && m.group_id === g.id)).map(g => g.name) }));
        return { rows, count: after ? null : hits.length };
    },
    admin_ban_user: (db, { p_user, p_days, p_reason }) => {
        const u = db.users.find(x => x.id === p_user), until = p_days ? new Date(Date.now() + p_days * 864e5).toISOString() : null;
        u.banned_until = until;
        DemoSave(db);
        logEvent('felhasznalo', until ? `Felhasználó kitiltva ${p_days} napra` : 'Kitiltás feloldva', u.full_name, { details: p_reason ? { indok: p_reason } : {} });
        return until;
    },
    admin_users_bulk: (db, { p_users, p_action, p_value }) => {
        const hit = db.users.filter(u => p_users.includes(u.id) && (p_action !== 'teacher' || u.role === 'student'));
        if (p_action === 'ban') p_users.forEach(id => DEMO_ADMIN.admin_ban_user(DemoDb(), { p_user: id, p_days: Number(p_value) }));
        else {
            if (p_action === 'delete') p_users.forEach(id => DemoDelete(db, id));
            else hit.forEach(u => { if (p_action === 'level') u.level = p_value; else u.teacher_id = p_value || null; });
            DemoSave(db);
            if (p_action === 'delete') hit.forEach(u => logEvent('felhasznalo', 'Felhasználó törölve', u.full_name));
        }
        return hit.length;
    },
};
