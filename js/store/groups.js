// Csoportok: elofizetesi csomagok (mit tanulhat) es jogkorok (mit kezelhet), a tagjaik, es a telefonszam (supabase/csoportok.sql).

import { DEMO_MODE } from '../config.js';
import { DemoDb, DemoSave, NoFn, me, sb } from './core.js';
import { logEvent } from './log.js';
import { forgetSettings } from './settings.js';

const NoTable = (e) => ['42P01', 'PGRST205', 'PGRST106'].includes(e?.code);

// a belepett felhasznaloe: { packages: minden csomag, mine: a sajat csoportjai, rights: a jogai }; null = meg nincs bekapcsolva
export async function groupsOf(uid) {
    let groups, mine;
    if (DEMO_MODE) { const db = DemoGroups(DemoDb()); groups = db.access_groups; mine = db.group_members.filter(m => m.user_id === uid).map(m => m.group_id); }
    else {
        const [g, m] = await Promise.all([
            sb.from('access_groups').select('id,kind,name,parts,legacy,ai,is_default').order('position'),
            sb.from('group_members').select('group_id').eq('user_id', uid),
        ]);
        const error = g.error || m.error;
        if (error) { if (NoTable(error)) return null; throw error; }
        groups = g.data; mine = m.data.map(x => x.group_id);
    }
    return {
        packages: groups.filter(g => g.kind === 'package'), mine,
        rights: groups.filter(g => g.kind === 'right' && mine.includes(g.id)).flatMap(g => g.parts || []),
    };
}

async function GroupCall(fn, args = {}) {
    if (DEMO_MODE) { const db = DemoGroups(DemoDb()), out = DEMO_GROUPS[fn](db, args); DemoSave(db); forgetSettings(); return out; }
    const { data, error } = await sb.rpc(fn, args);
    if (error) throw NoFn(error) ? Object.assign(new Error('Ez még nincs bekapcsolva. Szólj az oldal fejlesztőjének (hibakód: DB-csoportok).'), { code: 'not_deployed' }) : new Error(error.message);
    return data;
}
// { id, kind: 'package' | 'right', name, parts, ai, is_default, members: a tagok szama }
export const groupList = () => GroupCall('group_list');
export const groupSave = async (group) => { const id = await GroupCall('group_save', { p_group: group }); forgetSettings(); return id; };
export const groupDelete = async (id) => { await GroupCall('group_delete', { p_id: id }); forgetSettings(); };
// visszaadja, hany felhasznalonal valtozott
export const groupSet = (userIds, group, on) => GroupCall('group_set', { p_users: userIds, p_group: group, p_on: on });
export const groupGiveAll = (group) => GroupCall('group_give_all', { p_group: group });
// kereses nelkul a tagok; keresve barki, aki kaphatja, has: benne van-e
export const groupUsers = (group, q = '', after = null, limit = 25) => GroupCall('group_users', { p_group: group, p_q: q, p_after: after, p_limit: limit });
// egy felhasznalo csoportjainak azonositoi
export async function userGroups(user_id) {
    if (DEMO_MODE) return DemoGroups(DemoDb()).group_members.filter(m => m.user_id === user_id).map(m => m.group_id);
    const { data, error } = await sb.from('group_members').select('group_id').eq('user_id', user_id);
    if (error) throw error;
    return data.map(m => m.group_id);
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
    return db;
}
const DemoGive = (db, users, group, on) => {
    const has = (id) => db.group_members.some(m => m.user_id === id && m.group_id === group), hit = users.filter(id => has(id) !== on);
    db.group_members = on ? [...db.group_members, ...hit.map(user_id => ({ user_id, group_id: group }))] : db.group_members.filter(m => m.group_id !== group || !hit.includes(m.user_id));
    return hit.length;
};
const DEMO_GROUPS = {
    group_list: (db) => db.access_groups.map(g => ({ ...g, members: db.group_members.filter(m => m.group_id === g.id).length })),
    group_save: (db, { p_group: g }) => {
        if (db.access_groups.some(x => x.kind === g.kind && x.id !== g.id && x.name.toLowerCase() === g.name.toLowerCase())) throw new Error('Már van ilyen nevű csoport.');
        const old = db.access_groups.find(x => x.id === g.id), id = old?.id || 'g' + Date.now();
        if (old) Object.assign(old, g, { legacy: null }); else db.access_groups.push({ ...g, id });
        logEvent('csoport', old ? 'Csoport módosítva' : 'Csoport létrehozva', g.name);
        return id;
    },
    group_delete: (db, { p_id }) => {
        db.access_groups = db.access_groups.filter(g => g.id !== p_id);
        db.group_members = db.group_members.filter(m => m.group_id !== p_id);
    },
    group_set: (db, { p_users, p_group, p_on }) => {
        const student = db.access_groups.find(g => g.id === p_group).kind === 'package';
        return DemoGive(db, db.users.filter(u => p_users.includes(u.id) && (student ? u.role === 'student' : u.role !== 'admin')).map(u => u.id), p_group, p_on);
    },
    group_give_all: (db, { p_group }) => DemoGive(db, db.users.filter(u => u.role === 'student').map(u => u.id), p_group, true),
    group_users: (db, { p_group, p_q, p_after, p_limit }) => {
        const { kind } = db.access_groups.find(g => g.id === p_group), q = p_q.trim().toLowerCase();
        const rows = db.users.map(u => ({ id: u.id, full_name: u.full_name, email: u.email, role: u.role, level: u.level, has: db.group_members.some(m => m.user_id === u.id && m.group_id === p_group), cursor: { id: u.id } }))
            .filter(u => (kind === 'package' ? u.role === 'student' : u.role !== 'admin') && (q ? `${u.full_name} ${u.email}`.toLowerCase().includes(q) : u.has))
            .sort((a, b) => (a.full_name || '').localeCompare(b.full_name || '', 'hu'));
        const from = p_after ? rows.findIndex(u => u.id === p_after.id) + 1 : 0;
        return rows.slice(from, from + p_limit);
    },
    admin_user_save: (db, { p_user, p_patch }) => { Object.assign(db.users.find(u => u.id === p_user), p_patch); },
};
