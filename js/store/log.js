// Tevekenysegnaplo (activity_log tabla, supabase/naplo.sql; Admin > Tevekenysegnaplo, #/log)
// A beallitasok, szerepkorok es tartalmak valtozasat az adatbazis triggerei irjak be; a bongeszo a belepest,
// kilepest, a mentesi hibakat es a felbehagyott modositasokat jelenti. A naplozas hibaja soha nem akasztja meg a munkat.

import { DEMO_MODE } from '../config.js';
import { me, DemoDb, Uid, Now, DemoSave, sb } from './core.js';
import { localDay } from './learning.js';
import { appSettingsGet, appSettingsSave } from './settings.js';

export const SET_HU = { ai: 'AI-keretek', modules: 'menüpontok láthatósága', plans: 'előfizetési csomagok', default_plan: 'alapértelmezett csomag', autogen: 'automatikus tartalomgyártás', content: 'tanári anyagok jóváhagyása', idle: 'automatikus kiléptetés' };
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
// admin: naplosorok az utolso n napbol; null = a tabla meg nincs letrehozva
export async function activityList({ days = 7, limit = 1000 } = {}) {
    const since = new Date(Date.now() - days * 864e5).toISOString();
    if (DEMO_MODE) return (DemoDb().activity || []).filter(r => r.at >= since).slice(0, limit);
    const { data, error } = await sb.from('activity_log').select('*').gte('at', since).order('at', { ascending: false }).limit(limit);
    if (error) { if (/activity_log|relation|schema cache/i.test(error.message || '')) return null; throw error; }
    return data;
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
