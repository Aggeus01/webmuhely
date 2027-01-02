// Oldal-beallitasok (app_settings, egy sor), es mellettuk a belepett felhasznalo csomagjai es jogai. Ha a tabla meg nincs letrehozva, ures beallitas.

import { DEMO_MODE } from '../config.js';
import { me, DemoDb, sb, DemoSave } from './core.js';
import { logEvent, SET_HU, logFail } from './log.js';
import { groupsOf } from './groups.js';

const FRESH_MS = 5 * 60e3;       // a menet kozben adott vagy elvett csomag ennyi idon belul ervenybe lep
let settingsCache = null; // { uid, at, app, mine, rights }; app.plans: az elofizetesi csomagok, mine.packages: a sajatjai, rights: a szerepkore jogai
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
    let app = {}, mine = {}, groups = null;
    if (DEMO_MODE) { app = DemoDb().app_settings || {}; groups = uid ? await groupsOf(uid) : null; }
    else if (uid) {
        const [a, g] = await Promise.all([sb.from('app_settings').select('data').eq('id', 1).maybeSingle(), groupsOf(uid)]);
        if (a.error && settingsCache?.uid === uid) return settingsCache;
        app = a.data?.data || {}; groups = g;
    }
    if (groups) { app = { ...app, plans: groups.packages }; mine = { packages: groups.mine, ends: groups.ends }; }
    if (uid === (me?.id || '')) settingsCache = { uid, at: Date.now(), app, mine, rights: groups?.rights || [] };     // kozben kilephetett
    return settingsCache || { app, mine, rights: [] };
}
// csoport valtozott: a kovetkezo lapnal frissul, addig a mostani jogok ervenyesek
export function forgetSettings() { if (settingsCache) settingsCache.at = 0; }
// szabad-e a belepettnek (js/rights.js kulcsai); ami igazan szamit, azt a szerver is ellenorzi
export function hasRight(key) { return me?.role === 'admin' || !!me && !!settingsCache?.rights?.some(r => r === key || r === '*'); }
export const isStaff = () => me?.role === 'admin' || !!me && !!settingsCache?.rights?.some(r => r !== 'teach');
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
// AI-hasznalat az utolso n napban (admin mindenkiet latja)
export async function aiUsageList(days = 31) {
    const from = new Date(Date.now() - days * 864e5).toISOString().slice(0, 10);
    if (DEMO_MODE) return (DemoDb().ai_usage || []).filter(r => r.day >= from);
    const { data, error } = await sb.from('ai_usage').select('*').gte('day', from).order('day', { ascending: false }).limit(5000);
    if (error) throw error;
    return data;
}
