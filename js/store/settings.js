// Oldal-beallitasok: menupontok lathatosaga, AI-korlatok (Admin > Beallitasok)
// app_settings (egy sor) + user_settings (felhasznalonkenti felulbiralas). Ha a tabla meg nincs letrehozva, ures beallitas.

import { DEMO_MODE } from '../config.js';
import { me, DemoDb, sb, DemoSave } from './core.js';
import { logEvent, SET_HU, logFail } from './log.js';
import { groupsOf } from './groups.js';

const FRESH_MS = 5 * 60e3;       // a menet kozben adott vagy elvett csomag ennyi idon belul ervenybe lep
let settingsCache = null; // { uid, at, app, mine, rights }; app.plans: az elofizetesi csomagok, mine.packages: a sajatjai, rights: a jogkorei jogai
let refreshing = false;
export async function loadSettings(force = false) {
    const uid = me?.id || '';
    if (!force && settingsCache && settingsCache.uid === uid) {
        // a regi adat azonnal hasznalhato, a friss a hatterben jon; ha nem sikerul, marad a regi
        if (Date.now() - settingsCache.at > FRESH_MS && !refreshing) { refreshing = true; readSettings(uid).catch(() => {}).finally(() => { refreshing = false; }); }
        return settingsCache;
    }
    return readSettings(uid);
}
async function readSettings(uid) {
    let app = {}, mine = {};
    if (DEMO_MODE) { const db = DemoDb(); app = db.app_settings || {}; mine = (db.user_settings || {})[uid] || {}; }
    else if (uid) {
        const [a, m] = await Promise.all([
            sb.from('app_settings').select('data').eq('id', 1).maybeSingle(),
            sb.from('user_settings').select('*').eq('user_id', uid).maybeSingle(),
        ]);
        if (a.error && settingsCache?.uid === uid) return settingsCache;
        app = a.data?.data || {}; mine = m.data || {};
    }
    const groups = uid ? await groupsOf(uid) : null;
    if (groups) { app = { ...app, plans: groups.packages }; mine = { ...mine, packages: groups.mine }; }
    if (uid === (me?.id || '')) settingsCache = { uid, at: Date.now(), app, mine, rights: groups?.rights || [] };     // kozben kilephetett
    return settingsCache || { app, mine, rights: [] };
}
// csoport valtozott: a kovetkezo lapnal frissul, addig a mostani jogok ervenyesek
export function forgetSettings() { if (settingsCache) settingsCache.at = 0; }
// szabad-e a belepettnek (js/rights.js kulcsai); ami igazan szamit, azt a szerver is ellenorzi
export function hasRight(key) { return me?.role === 'admin' || !!me && !!settingsCache?.rights?.some(r => r === key || r === '*'); }
export const isStaff = () => me?.role === 'admin' || !!me && !!settingsCache?.rights?.length;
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
    const none = { ai: {}, modules: {} };
    if (DEMO_MODE) return { ...none, ...(DemoDb().user_settings || {})[user_id] };
    const { data, error } = await sb.from('user_settings').select('*').eq('user_id', user_id).maybeSingle();
    if (error) throw error;
    return data || none;
}
export async function userSettingsSave(user_id, ai, modules) {
    if (DEMO_MODE) {
        const db = DemoDb(); db.user_settings = db.user_settings || {};
        db.user_settings[user_id] = { ...db.user_settings[user_id], ai: ai || {}, modules: modules || {} };
        DemoSave(db);
    } else {
        const { error } = await sb.from('user_settings').upsert({ user_id, ai: ai || {}, modules: modules || {} });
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
