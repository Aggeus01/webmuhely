// A diak sajat adatai a fiokjahoz kotve: cel, szintfelmeres, es a felbehagyott munka folytatasa masik keszuleken.

import { DEMO_MODE } from '../config.js';
import { readJson, writeJson } from '../util.js';
import { sb, me, Update } from './core.js';

// ---------- folytatas masik keszuleken (js/sync.js, supabase/folytatas.sql) ----------
export let profileHook = null;
export function onProfile(fn) { profileHook = fn; }
// a megadott idopont ota valtozott sorok; null, ha a tabla meg nem letezik
const NoState = (e) => ['42P01', 'PGRST205', 'PGRST106'].includes(e.code);
export async function stateList(since) {
    const out = [];
    for (let from = 0; ; from += 500) {
        let q = sb.from('user_state').select('key,value,updated_at').eq('user_id', me.id).order('updated_at').range(from, from + 499);
        if (since) q = q.gt('updated_at', since);
        const { data, error } = await q;
        if (error) { if (NoState(error)) return null; throw error; }
        out.push(...data);
        if (data.length < 500) return out;
    }
}
export async function stateSave(rows) {
    const { error } = await sb.from('user_state').upsert(rows.map(r => ({ user_id: me.id, ...r })), { onConflict: 'user_id,key' });
    if (error) { if (NoState(error)) return false; throw error; }
    return true;
}

// a diak celja (melyik vizsga, milyen szint, mikor; js/goal.js). A belepesi fiok sajat adatai koze mentjuk,
// igy minden eszkozon megvan, es nem kell hozza uj tabla. Ha nincs net, legalabb ezen a keszuleken megmarad.
const GoalKey = (id) => 'lp_goal_' + id;
export const GoalLocal = (id) => readJson(GoalKey(id));
export async function goalSave(goal) {
    if (DEMO_MODE) { await Update('users', me.id, { goal }); return; }
    me.goal = goal;
    writeJson(GoalKey(me.id), goal);
    try { await sb.auth.updateUser({ data: { lp_goal: goal } }); } catch (e) { /* offline: a helyi peldany megvan */ }
}

// a szintfelmeresek eredmenye, a legujabb elol (js/placement.js); a celhoz hasonloan a belepesi fiokhoz kotve, igy minden keszuleken latszik
const PlacementKey = (id) => 'lp_placement_' + id;
export const PlacementLocal = (id) => readJson(PlacementKey(id)) || [];
export async function placementSave(list) {
    if (DEMO_MODE) { await Update('users', me.id, { placement: list }); return; }
    me.placement = list;
    writeJson(PlacementKey(me.id), list);
    try { await sb.auth.updateUser({ data: { lp_placement: list } }); } catch (e) { /* offline: a helyi peldany megvan */ }
}
