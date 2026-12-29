// Szerkesztesi zar (Modositas gomb, js/modify.js; edit_locks tabla, supabase/naplo.sql)
// Valasz: { ok, until } vagy { ok: false, user_name, since, until }. Ha a tabla meg nincs, mindig sikerul (zar nelkul).

import { DEMO_MODE } from '../config.js';
import { DemoDb, me, Now, DemoSave, sb } from './core.js';
import { logEvent } from './log.js';

let lockTable = null;
export async function lockTake(resource, label = '', minutes = 10) {
    const until = () => new Date(Date.now() + minutes * 60e3).toISOString();
    if (DEMO_MODE) {
        const db = DemoDb(); db.locks = db.locks || {};
        const l = db.locks[resource];
        if (l && l.user_id !== me.id && Date.parse(l.until) > Date.now()) return { ok: false, user_name: l.user_name, since: l.since, until: l.until };
        const mine = l && l.user_id === me.id && Date.parse(l.until) > Date.now();
        db.locks[resource] = { user_id: me.id, user_name: me.full_name || me.email, since: mine ? l.since : Now(), until: until() };
        DemoSave(db);
        if (!mine) logEvent('szerkesztes', 'Módosítás megkezdve', label || resource);
        return { ok: true, until: db.locks[resource].until };
    }
    if (lockTable === false) return { ok: true, until: until(), nolock: true };
    const { data, error } = await sb.rpc('lock_take', { p_resource: resource, p_label: label, p_minutes: minutes });
    if (error) {
        if (/lock_take|function|schema cache/i.test(error.message || '')) { lockTable = false; return { ok: true, until: until(), nolock: true }; }
        throw error;
    }
    return data;
}
export async function lockRelease(resource, how = 'save', label = '') {
    try {
        if (DEMO_MODE) {
            const db = DemoDb(); db.locks = db.locks || {};
            if (db.locks[resource]?.user_id === me?.id) delete db.locks[resource];
            DemoSave(db);
            const msg = { save: 'Módosítás mentve', cancel: 'Módosítás elvetve (Mégse)', expired: 'Módosítás lejárt, mentés nélkül' }[how] || 'Módosítás félbehagyva (elnavigált, mentés nélkül)';
            logEvent('szerkesztes', msg, label || resource, { ok: how === 'save' || how === 'cancel' });
            return;
        }
        if (lockTable === false || !sb) return;
        await sb.rpc('lock_release', { p_resource: resource, p_how: how, p_label: label });
    } catch (e) { /* lejar magatol */ }
}
