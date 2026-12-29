// Forum (supabase/forum.sql): minden a szerver fuggvenyein at megy

import { DEMO_MODE } from '../config.js';
import { sb, DemoDb, Uid, me, Now, DemoSave, NoFn } from './core.js';

export async function forumCall(fn, args = {}) {
    if (DEMO_MODE || !sb) throw new Error('Bemutató módban nincs fórum.');
    const { data, error } = await sb.rpc(fn, args);
    if (!error) return data ?? (fn === 'forum_topic' ? null : true);
    if (error.code === 'PGRST202') throw Object.assign(new Error('A fórum még nincs beállítva.'), { code: 'not_deployed' });
    if (error.code === 'P0001') throw new Error(error.message);
    throw new Error('Nem sikerült elérni a fórumot. Nézd meg, van-e internet, és próbáld újra.');
}
// a meccs indulasat es vegeredmenyet mindket jatekos bejelenti, a gyoztest a szerver mondja ki. null = a szerveren meg nincs ilyen fuggveny
export async function duelReport(fn, args) {
    if (DEMO_MODE) return false;
    const { data, error } = await sb.rpc(fn, args);
    if (error) { if (NoFn(error)) return null; throw error; }
    return data;
}
export async function duelSave(row) {
    if (DEMO_MODE) { const db = DemoDb(); (db.duels = db.duels || []).push({ id: Uid(), user_id: me.id, created_at: Now(), ...row }); DemoSave(db); return; }
    const { error } = await sb.from('duel_results').insert({ user_id: me.id, ...row });
    if (error) throw error;
}
export async function duelList(days = 30) {
    if (DEMO_MODE) return (DemoDb().duels || []);
    const since = new Date(Date.now() - days * 86400000).toISOString();
    const { data, error } = await sb.from('duel_results').select('user_id,name,opponent,level,score,opp_score,result,created_at').gte('created_at', since).order('created_at', { ascending: false }).limit(3000);
    if (error) throw error;
    return data;
}
