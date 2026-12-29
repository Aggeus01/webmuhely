// Oldal-beallitasok: menupontok lathatosaga, AI-korlatok (Admin > Beallitasok)
// app_settings (egy sor) + user_settings (felhasznalonkenti felulbiralas). Ha a tabla meg nincs letrehozva, ures beallitas.

import { DEMO_MODE } from '../config.js';
import { me, DemoDb, sb, DemoSave } from './core.js';
import { logEvent, SET_HU, logFail } from './log.js';

let settingsCache = null; // { uid, app, mine }
export async function loadSettings(force = false) {
    const uid = me?.id || '';
    if (!force && settingsCache && settingsCache.uid === uid) return settingsCache;
    let app = {}, mine = {};
    if (DEMO_MODE) { const db = DemoDb(); app = db.app_settings || {}; mine = (db.user_settings || {})[uid] || {}; }
    else if (uid) {
        const [a, m] = await Promise.all([
            sb.from('app_settings').select('data').eq('id', 1).maybeSingle(),
            sb.from('user_settings').select('*').eq('user_id', uid).maybeSingle(),
        ]);
        app = a.data?.data || {}; mine = m.data || {};
    }
    settingsCache = { uid, app, mine };
    return settingsCache;
}
export function settingsNow() { return settingsCache || { app: {}, mine: {} }; }
export async function appSettingsSave(data) {
    if (DEMO_MODE) {
        const db = DemoDb(); const old = db.app_settings || {};
        const changed = [...new Set([...Object.keys(old), ...Object.keys(data)])].filter(k => JSON.stringify(old[k]) !== JSON.stringify(data[k]));
        db.app_settings = data; DemoSave(db);
        if (changed.length) logEvent('beallitas', 'Beállítás módosítva: ' + changed.map(k => SET_HU[k] || k).join(', '), 'Admin › Beállítások');
    }
    else {
        const { error } = await sb.from('app_settings').update({ data, updated_at: new Date().toISOString() }).eq('id', 1);
        if (error) { logFail('beallitas', 'Beállítás mentése nem sikerült', 'Admin › Beállítások', error); throw error; }
    }
    settingsCache = null;
}
export async function appSettingsGet() {
    if (DEMO_MODE) return DemoDb().app_settings || null;
    const { data, error } = await sb.from('app_settings').select('data').eq('id', 1).maybeSingle();
    if (error) throw error;
    return data ? data.data : null;
}
// egy felhasznalo egyeni beallitasa
export async function userSettingsGet(user_id) {
    const none = { ai: {}, modules: {}, plan: null };
    if (DEMO_MODE) return { ...none, ...(DemoDb().user_settings || {})[user_id] };
    const { data, error } = await sb.from('user_settings').select('*').eq('user_id', user_id).maybeSingle();
    if (error) throw error;
    return data || none;
}
// plan: csomag azonosito; undefined = nem nyulunk hozza (igy a csomagok.sql nelkul is mukodik), null = alapertelmezett csomag
export async function userSettingsSave(user_id, ai, modules, plan) {
    const empty = !Object.keys(ai || {}).length && !Object.keys(modules || {}).length && !plan;
    if (DEMO_MODE) {
        const db = DemoDb(); db.user_settings = db.user_settings || {};
        if (empty) delete db.user_settings[user_id]; else db.user_settings[user_id] = { ai: ai || {}, modules: modules || {}, plan: plan || null };
        DemoSave(db);
    } else if (empty) {
        const { error } = await sb.from('user_settings').delete().eq('user_id', user_id);
        if (error) throw error;
    } else {
        const row = { user_id, ai: ai || {}, modules: modules || {} };
        if (plan !== undefined) row.plan = plan || null;
        const { error } = await sb.from('user_settings').upsert(row);
        if (error && /plan/.test(error.message || '')) throw new Error('A csomagok még nincsenek bekapcsolva. Szólj az oldal fejlesztőjének (hibakód: DB-csomagok).');
        if (error) throw error;
    }
    settingsCache = null;
}
// AI-hasznalat az utolso n napban (admin mindenkiet latja)
export async function aiUsageList(days = 31) {
    const from = new Date(Date.now() - days * 864e5).toISOString().slice(0, 10);
    if (DEMO_MODE) return (DemoDb().ai_usage || []).filter(r => r.day >= from);
    const { data, error } = await sb.from('ai_usage').select('*').gte('day', from).order('day', { ascending: false }).limit(5000);
    if (error) throw error;
    return data;
}
