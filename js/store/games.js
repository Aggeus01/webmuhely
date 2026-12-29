// Elo parbaj es heti bajnoksag.

import { DEMO_MODE } from '../config.js';
import { sb, me } from './core.js';

// ---------- elo parbaj (Supabase Realtime) es ranglista ----------
// a parbaj maga a Realtime "broadcast" csatornan megy (nem kell hozza tabla), az eredmenyek a duel_results tablaba
export function realtimeChannel(name, opts = {}) {
    if (DEMO_MODE || !sb) return null;
    return sb.channel(name, { config: { broadcast: { self: false, ack: false }, presence: { key: me ? me.id : '' }, ...opts } });
}
export function realtimeRemove(ch) { if (sb && ch) { try { sb.removeChannel(ch); } catch (e) { /* */ } } }

// ---------- heti bajnoksag (supabase/bajnoksag.sql): minden a szerver fuggvenyein at megy ----------
export async function cupCall(fn, args = {}) {
    if (DEMO_MODE || !sb) throw new Error('Bemutató módban nincs bajnokság.');
    const { data, error } = await sb.rpc(fn, args);
    if (error) throw new Error(error.message);
    return data;
}
