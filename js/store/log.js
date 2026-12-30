// Tevekenysegnaplo (activity_log tabla, supabase/naplo.sql; Admin > Tevekenysegnaplo, #/log)
// A beallitasok, szerepkorok es tartalmak valtozasat az adatbazis triggerei irjak be; a bongeszo a belepest,
// kilepest, a mentesi hibakat es a felbehagyott modositasokat jelenti. A naplozas hibaja soha nem akasztja meg a munkat.

import { DEMO_MODE } from '../config.js';
import { me, DemoDb, Uid, Now, DemoSave, NoFn, sb } from './core.js';
import { localDay } from './learning.js';
import { appSettingsGet, appSettingsSave } from './settings.js';

export const SET_HU = { ai: 'AI-keretek', modules: 'menüpontok láthatósága', plans: 'előfizetési csomagok', default_plan: 'alapértelmezett csomag', autogen: 'automatikus tartalomgyártás', content: 'tanári anyagok jóváhagyása', teacher_voice: 'a tanár hangja', idle: 'automatikus kiléptetés' };
let logTable = null; // false = a naplo.sql meg nincs lefuttatva
export async function logEvent(area, action, target = '', { ok = true, error = null, details = {} } = {}) {
    try {
        const page = location.hash || '#/';
        if (DEMO_MODE) {
            if (!me) return;
            const db = DemoDb(); db.activity = db.activity || [];
            db.activity.unshift({ id: Uid(), at: Now(), user_id: me.id, user_name: me.full_name || me.email, area, action, target, ok, error, page, details });
            db.activity.length = Math.min(db.activity.length, 2000);
            DemoSave(db); return;
        }
        if (!sb || logTable === false) return;
        const { error: e } = await sb.rpc('log_event', { p_area: area, p_action: action, p_target: String(target || ''), p_ok: ok, p_error: error, p_page: page, p_details: details || {} });
        if (e && /log_event|function/i.test(e.message || '')) logTable = false;
    } catch (e) { /* a naplo hibaja nem akaszthatja meg a munkat */ }
}
export function logFail(area, action, target, err, details = {}) {
    return logEvent(area, action, target, { ok: false, error: String(err?.message || err || 'ismeretlen hiba').slice(0, 500), details });
}
// naponta egyszer: megnyitotta az oldalt (mar belepve)
export function DailyOpen() {
    try {
        const k = localDay() + ':' + me.id;
        if (localStorage.getItem('lp_log_open') === k) return;
        localStorage.setItem('lp_log_open', k);
        logEvent('belepes', 'Megnyitotta az oldalt', me.email || '');
    } catch (e) { /* */ }
}
// egy oldal megnyitasa (js/pagelog.js): a naplosor azonositoja, vagy null, ha nem sikerult
export async function pageOpen(path, title) {
    try {
        if (DEMO_MODE) {
            const db = DemoDb(), id = Uid();
            db.pageViews = [{ id, at: Now(), user_id: me.id, path, title, seconds: 0 }, ...(db.pageViews || [])].slice(0, 1000);
            DemoSave(db);
            return id;
        }
        const { data, error } = await sb.rpc('page_open', { p_path: path, p_title: title });
        return error ? null : data;
    } catch (e) { return null; }
}
export async function pageTime(id, seconds) {
    try {
        if (!DEMO_MODE) { await sb.rpc('page_time', { p_id: id, p_seconds: seconds }); return; }
        const db = DemoDb(), view = (db.pageViews || []).find(v => v.id === id);
        if (view) { view.seconds = seconds; DemoSave(db); }
    } catch (e) { /* a naplo hibaja nem akaszthatja meg a munkat */ }
}

// admin: a teljes naplo, a legujabbal kezdve (supabase/oldalnaplo.sql). filter: { days, user, area, bad, q }; before: az elozo adag utolso soranak ideje
export async function adminLog(filter, before = null, limit = 200) {
    if (DEMO_MODE) return DemoLog(DemoDb(), filter, before, limit);
    const { data, error } = await sb.rpc('admin_log', { p_filter: filter, p_before: before, p_limit: limit });
    if (error) throw NoFn(error) ? Object.assign(new Error('not_deployed'), { code: 'not_deployed' }) : new Error(error.message);
    return data;
}
function DemoLog(db, f, before, limit) {
    const since = new Date(Date.now() - f.days * 864e5).toISOString(), q = (f.q || '').trim().toLowerCase();
    const names = Object.fromEntries(db.users.map(u => [u.id, u.full_name || u.email]));
    const views = (db.pageViews || []).map(v => ({ ...v, user_name: names[v.user_id], area: 'oldal', action: `Megnyitotta: ${v.title || v.path}`, target: '', ok: true, page: '#' + v.path, details: {} }));
    const hits = [...(db.activity || []), ...views].filter(r => r.at >= since && (!f.user || r.user_id === f.user) && (!f.area || r.area === f.area) && (!f.bad || !r.ok)
        && [r.user_name, r.action, r.target, r.error, r.page].join(' ').toLowerCase().includes(q)).sort((a, b) => b.at.localeCompare(a.at));
    const rest = before ? hits.filter(r => r.at < before) : hits;
    return { rows: rest.slice(0, limit), count: before ? null : hits.length, more: rest.length > limit };
}

// beallitas egy reszenek mentese: frissen beolvassa, es csak a megadott kulcsokat irja felul
// (igy ha ket admin egyszerre ment kulonbozo reszeket, nem irjak felul egymaset)
export async function appSettingsPatch(patch, defaults = {}) {
    let fresh = null;
    try { fresh = await appSettingsGet(); } catch (e) { fresh = null; }
    const data = { ...defaults, ...(fresh || {}), ...patch };
    await appSettingsSave(data);
    return data;
}
