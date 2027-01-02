// Csoportok: elofizetesi csomagok (mit lat) es szerepkorok (mit kezelhet), a tagjaik, es a telefonszam (supabase/csoportok.sql).

import { DEMO_MODE } from '../config.js';
import { DemoDb, DemoSave, NoFn, me, sb } from './core.js';
import { logEvent } from './log.js';
import { forgetSettings } from './settings.js';
import { AI_DEFAULTS } from '../settings/aimodes.js';
import { TERMS, stillValid, termEnd } from '../packages.js';

const NoTable = (e) => ['42P01', 'PGRST205', 'PGRST106'].includes(e?.code);

// a belepett felhasznaloe: { packages: minden csomag, mine: a sajat, ervenyes csoportjai, ends: { csoport: a tagsag sora, benne a lejarat }, rights: a szerepkore jogai }; null = meg nincs bekapcsolva
export async function groupsOf(uid) {
    let groups, rows;
    if (DEMO_MODE) { const db = DemoGroups(DemoDb()); groups = db.access_groups; rows = db.group_members.filter(m => m.user_id === uid); }
    else {
        const [g, m] = await Promise.all([
            sb.from('access_groups').select('*').order('position'),
            sb.from('group_members').select('*').eq('user_id', uid),
        ]);
        const error = g.error || m.error;
        if (error) { if (NoTable(error)) return null; throw error; }
        groups = g.data; rows = m.data;
    }
    rows = rows.filter(stillValid);
    const mine = rows.map(m => m.group_id);
    return {
        packages: groups.filter(g => g.kind === 'package'), mine, ends: Object.fromEntries(rows.map(m => [m.group_id, m])),
        rights: groups.filter(g => g.kind === 'right' && mine.includes(g.id)).flatMap(g => g.parts || []),
    };
}

async function GroupCall(fn, args = {}) {
    if (DEMO_MODE) { const db = DemoGroups(DemoDb()), out = DEMO_GROUPS[fn](db, args); DemoSave(db); forgetSettings(); return out; }
    const { data, error } = await sb.rpc(fn, args);
    if (error) throw NoFn(error) ? Object.assign(new Error('Ez még nincs bekapcsolva. Szólj az oldal fejlesztőjének (hibakód: DB-csoportok).'), { code: 'not_deployed' }) : new Error(error.message);
    return data;
}
// { id, kind: 'package' | 'right', name, parts, ai, is_default, for_teachers, for_admins, prices: { idotartam: Ft }, members: a tagok szama }
export const groupList = () => GroupCall('group_list');
export const groupSave = async (group) => { const id = await GroupCall('group_save', { p_group: group }); forgetSettings(); return id; };
export const groupDelete = async (id) => { await GroupCall('group_delete', { p_id: id }); forgetSettings(); };
// weeks: mennyi idore (packages.js, TERMS); mode: 'once' egyszeri, 'renew' rendszeres, 'extend' ennyi hettel hosszabb. Mode nelkul nem jar le; weeks nelkul a mar meglevo idotartama marad. Visszaadja, hany felhasznalonal valtozott.
export const groupSet = (userIds, group, on, { mode = null, weeks = null } = {}) => GroupCall('group_set', { p_users: userIds, p_group: group, p_on: on, p_mode: mode, p_weeks: weeks });
export const groupGiveAll = (group, { mode = null, weeks = null } = {}) => GroupCall('group_give_all', { p_group: group, p_mode: mode, p_weeks: weeks });
// kereses nelkul a tagok; keresve barki, aki kaphatja, has: benne van-e
export const groupUsers = (group, q = '', after = null, limit = 25) => GroupCall('group_users', { p_group: group, p_q: q, p_after: after, p_limit: limit });
// egy felhasznalo ervenyes tagsagai: { group_id, weeks, expires_at, renews }
export async function userGroups(user_id) {
    if (DEMO_MODE) return DemoGroups(DemoDb()).group_members.filter(m => m.user_id === user_id && stillValid(m));
    const { data, error } = await sb.from('group_members').select('*').eq('user_id', user_id);
    if (error) throw error;
    return data.filter(stillValid);
}
// az adatlap mentese: { role, level, teacher_id, only_assigned }, csak ami valtozott
export const adminUserSave = (user_id, patch) => GroupCall('admin_user_save', { p_user: user_id, p_patch: patch });

// ---------- telefonszam (nem kotelezo): a sajatjat mindenki, masét csak akinek joga van hozza ----------
export async function phoneGet(user_id = me.id) {
    if (DEMO_MODE) return DemoDb().phones?.[user_id] || '';
    const { data, error } = await sb.from('user_phones').select('phone').eq('user_id', user_id).maybeSingle();
    if (error) { if (NoTable(error)) return ''; throw error; }
    return data?.phone || '';
}
export async function phoneSave(phone, user_id = me.id) {
    if (DEMO_MODE) { const db = DemoDb(); db.phones = { ...db.phones, [user_id]: phone || undefined }; DemoSave(db); return; }
    const table = sb.from('user_phones');
    const { error } = phone ? await table.upsert({ user_id, phone, updated_at: new Date().toISOString() }) : await table.delete().eq('user_id', user_id);
    if (error) throw error;
}

// ---------- bemutato modban ugyanez a bongeszoben ----------
export function DemoGroups(db) {
    db.access_groups = db.access_groups || [{ id: 'teljes', kind: 'package', name: 'Teljes', parts: ['*'], ai: {}, is_default: true }];
    db.group_members = db.group_members || [];
    if (!db.access_groups.some(g => g.is_default)) db.access_groups.find(g => g.kind === 'package').is_default = true;
    if (!db.access_groups.some(g => 'for_teachers' in g)) db.access_groups.push({ id: 'tanari', kind: 'package', name: 'Tanár', parts: ['*'], ai: AI_DEFAULTS.roles.teacher, for_teachers: true });
    if (!db.access_groups.some(g => g.for_admins)) db.access_groups.push({ id: 'admin', kind: 'package', name: 'Admin', parts: ['*'], ai: { total: -1 }, for_admins: true },
        { id: 'kis', kind: 'package', name: 'Kis csomag', parts: ['t:grammar', 't:words'], ai: {} }, { id: 'nagy', kind: 'package', name: 'Nagy csomag', parts: ['*'], ai: {} });
    db.access_groups.forEach(g => { g.prices = g.prices || Object.fromEntries(TERMS.map(([n]) => [n, 0])); });
    db.group_members = db.group_members.filter(stillValid);
    // mindenkinek legalabb egy csomagja van, az adminnak az admin csomag
    const Give = (user_id, g) => { if (g && !db.group_members.some(m => m.user_id === user_id && m.group_id === g.id)) db.group_members.push({ user_id, group_id: g.id }); };
    db.users.filter(u => u.role === 'admin').forEach(u => Give(u.id, db.access_groups.find(g => g.for_admins)));
    db.users.filter(u => u.role !== 'admin' && !demoPackages(db, u.id).length).forEach(u => Give(u.id, db.access_groups.find(g => (u.role === 'teacher' ? g.for_teachers : g.is_default)) || db.access_groups.find(g => g.is_default)));
    return db;
}
const demoPackages = (db, user_id) => db.access_groups.filter(g => g.kind === 'package' && db.group_members.some(m => m.user_id === user_id && m.group_id === g.id));
const demoRole = (db, user_id) => db.access_groups.find(g => g.kind === 'right' && db.group_members.some(m => m.user_id === user_id && m.group_id === g.id));
export const demoGroupsOf = (db, user_id) => { const r = demoRole(DemoGroups(db), user_id); return { groups: demoPackages(db, user_id).map(g => g.name), role_group: r ? { id: r.id, name: r.name } : null }; };
function DemoSetRole(db, user_id, role) {
    const g = db.access_groups.find(x => x.id === role && x.kind === 'right'), old = demoRole(db, user_id), u = db.users.find(x => x.id === user_id);
    if (old) db.group_members = db.group_members.filter(m => m.user_id !== user_id || m.group_id !== old.id);
    if (g) db.group_members.push({ user_id, group_id: g.id });
    u.role = g ? (g.parts.includes('teach') ? 'teacher' : 'student') : role;
    const teachers = db.access_groups.find(x => x.for_teachers);
    if (teachers) db.group_members = db.group_members.filter(m => m.user_id !== user_id || m.group_id !== teachers.id);
    if (teachers && u.role === 'teacher') db.group_members.push({ user_id, group_id: teachers.id });
    DemoGroups(db);
}
const DEMO_GROUPS = {
    group_list: (db) => db.access_groups.map(g => ({ ...g, members: db.group_members.filter(m => m.group_id === g.id).length })),
    group_save: (db, { p_group: g }) => {
        if (db.access_groups.some(x => x.kind === g.kind && x.id !== g.id && x.name.toLowerCase() === g.name.toLowerCase())) throw new Error('Már van ilyen nevű csoport.');
        if (g.is_default) db.access_groups.forEach(x => { x.is_default = false; });
        const old = db.access_groups.find(x => x.id === g.id), id = old?.id || 'g' + Date.now();
        if (old) Object.assign(old, g, { legacy: null }); else db.access_groups.push({ ...g, id });
        if (g.kind === 'right') db.group_members.filter(m => m.group_id === id).forEach(m => { db.users.find(u => u.id === m.user_id).role = g.parts.includes('teach') ? 'teacher' : 'student'; });
        logEvent('csoport', old ? 'Csoport módosítva' : 'Csoport létrehozva', g.name);
        return id;
    },
    group_delete: (db, { p_id }) => {
        db.access_groups = db.access_groups.filter(g => g.id !== p_id);
        db.group_members = db.group_members.filter(m => m.group_id !== p_id);
        DemoGroups(db);
    },
    group_set: (db, { p_users, p_group, p_on, p_mode, p_weeks }) => {
        const g = db.access_groups.find(x => x.id === p_group), Later = (from, weeks) => termEnd(Math.max(Date.now(), new Date(from || 0)), weeks), has = (id) => db.group_members.some(m => m.user_id === id && m.group_id === p_group);
        const hit = db.users.filter(u => p_users.includes(u.id) && u.role !== 'admin' && (has(u.id) !== p_on || p_on && p_mode)).map(u => u.id);
        if (g.kind === 'right') hit.forEach(id => DemoSetRole(db, id, p_on ? p_group : g.parts.includes('teach') ? 'teacher' : 'student'));
        else if (p_on) hit.forEach(user_id => {
            let m = db.group_members.find(x => x.user_id === user_id && x.group_id === p_group);
            if (!m) db.group_members.push(m = { user_id, group_id: p_group });
            if (!p_mode) { Object.assign(m, { weeks: null, expires_at: null, renews: false }); return; }
            if (p_mode === 'extend') m.expires_at = Later(m.expires_at, p_weeks || m.weeks);
            else Object.assign(m, { renews: p_mode === 'renew', expires_at: p_weeks ? [m.expires_at || '', Later(0, p_weeks)].sort().pop() : m.expires_at });
            m.weeks = p_mode === 'extend' ? m.weeks || p_weeks : p_weeks || m.weeks;
        });
        else {
            if (g.is_default && hit.some(id => demoPackages(db, id).length === 1)) throw new Error('Legalább egy csomagja mindenkinek kell, hogy legyen. Előbb adj neki másikat, utána vedd el ezt.');
            db.group_members = db.group_members.filter(m => m.group_id !== p_group || !hit.includes(m.user_id));
            hit.filter(id => !demoPackages(db, id).length).forEach(user_id => db.group_members.push({ user_id, group_id: db.access_groups.find(x => x.is_default).id }));
        }
        return hit.length;
    },
    group_give_all: (db, { p_group, p_mode, p_weeks }) => DEMO_GROUPS.group_set(db, { p_mode, p_weeks, p_users: db.users.filter(u => u.role === 'student' && !db.group_members.some(m => m.user_id === u.id && m.group_id === p_group)).map(u => u.id), p_group, p_on: true }),
    group_users: (db, { p_group, p_q, p_after, p_limit }) => {
        const q = p_q.trim().toLowerCase();
        const rows = db.users.map(u => ({ id: u.id, full_name: u.full_name, email: u.email, role: u.role, level: u.level, has: false, ...(m => m && { has: true, expires_at: m.expires_at, renews: m.renews })(db.group_members.find(m => m.user_id === u.id && m.group_id === p_group)), cursor: { id: u.id } }))
            .filter(u => u.role !== 'admin' && (q ? `${u.full_name} ${u.email}`.toLowerCase().includes(q) : u.has))
            .sort((a, b) => (a.full_name || '').localeCompare(b.full_name || '', 'hu'));
        const from = p_after ? rows.findIndex(u => u.id === p_after.id) + 1 : 0;
        return rows.slice(from, from + p_limit);
    },
    admin_user_save: (db, { p_user, p_patch: { role, ...rest } }) => {
        Object.assign(db.users.find(u => u.id === p_user), rest);
        if (role) DemoSetRole(db, p_user, role);
    },
};
