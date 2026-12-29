// Napi emlekezteto (js/reminder.js, supabase/emlekezteto.sql)

import { CONFIG } from '../config.js';
import { sb } from './core.js';

export async function reminderKey() {
    const { data, error } = await sb.rpc('reminder_key');
    if (error) { if (error.code === 'PGRST202') return null; throw error; } // PGRST202: az SQL meg nem futott le
    return data;
}
export async function reminderSave(sub, at, name) {
    const { error } = await sb.rpc('reminder_save', { p_endpoint: sub.endpoint, p_p256dh: sub.keys.p256dh, p_auth: sub.keys.auth,
        p_at: at, p_tz: Intl.DateTimeFormat().resolvedOptions().timeZone || 'Europe/Budapest', p_name: name });
    if (error) throw error;
}
export async function reminderRemove(endpoint) {
    const { error } = await sb.from('reminders').delete().eq('endpoint', endpoint);
    if (error) throw error;
}
export async function reminderTest(endpoint) {
    const { error } = await sb.functions.invoke(CONFIG.REMINDER_FUNCTION, { body: { endpoint } });
    if (!error) return;
    let msg = error.message;
    try { msg = (await error.context.json()).error || msg; } catch (e) { /* nincs json */ }
    throw new Error(msg);
}
