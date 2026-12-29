// Kapcsolat, hibabejelentes es ugyfelszolgalat.

import { DEMO_MODE } from '../config.js';
import { DemoDb, Uid, me, Now, DemoSave, sb, NoFn } from './core.js';
import { usersList } from './users.js';

// ---------- kapcsolat, hibabejelentes ----------
function DemoFeedback(db) { if (!db.feedback) db.feedback = []; return db.feedback; }
// files: [{ path, name }], elobb supportUpload
export async function feedbackAdd(kind, message, page, files = []) {
    if (DEMO_MODE) { const db = DemoDb(); const r = { id: Uid(), user_id: me.id, kind, message, page, status: 'új', created_at: Now() }; DemoFeedback(db).push(r); DemoSave(db); return r; }
    const { data, error } = await sb.from('feedback').insert({ kind, message, page, ...(files.length ? { files } : {}) }).select().single();
    if (error) throw error.code === 'P0001' ? new Error(error.message) : error;
    return data;
}
export async function feedbackList() {
    if (DEMO_MODE) { const db = DemoDb(); return DemoFeedback(db).filter(f => me.role === 'admin' || f.user_id === me.id).sort((a, b) => b.created_at.localeCompare(a.created_at)); }
    const { data, error } = await sb.from('feedback').select('*').order('created_at', { ascending: false });
    if (error) throw error;
    return data;
}
export async function feedbackSetStatus(id, status) {
    if (DEMO_MODE) { const db = DemoDb(); const f = DemoFeedback(db).find(x => x.id === id); if (f) f.status = status; DemoSave(db); return f; }
    const { error } = await sb.from('feedback').update({ status }).eq('id', id);
    if (error) throw error;
    support = null;
}

// ---------- ugyfelszolgalat: valaszok a keresekre (supabase/ugyfelszolgalat.sql) ----------
export async function supportCall(fn, args = {}) {
    if (DEMO_MODE || !sb) throw new Error('Bemutató módban ez nem érhető el.');
    const { data, error } = await sb.rpc(fn, args);
    if (!error) { support = null; return data; }
    if (NoFn(error)) throw Object.assign(new Error('Ez még nincs bekapcsolva (hibakód: DB-ugyfelszolgalat).'), { code: 'not_deployed' });
    if (error.code === 'P0001') throw new Error(error.message);
    throw new Error('Nem sikerült elérni a szervert. Nézd meg, van-e internet, és próbáld újra.');
}
// { ai, mail, staff, open, forum_mail, mail_error, files }; null, ha a szerveren meg nincs beallitva. Egy percig megjegyezzuk, mert a menu is keri
let support = null;
export async function supportState() {
    if (DEMO_MODE || !me) return null;
    if (support?.uid !== me.id || Date.now() - support.at > 60e3) {
        const uid = me.id, data = await supportCall('support_state').catch(e => { if (e.code !== 'not_deployed') throw e; return null; });
        support = { uid, at: Date.now(), data };
    }
    return support.data;
}
// a kezelok listaja; amig a szerveren nincs beallitva, az admin a regi modon latja az uzeneteket (valaszolni nem tud)
export async function supportList(open) {
    try { return await supportCall('support_list', { p_open: open }); }
    catch (e) {
        if (!DEMO_MODE && e.code !== 'not_deployed') throw e;
        const [list, users] = await Promise.all([feedbackList(), usersList()]);
        return list.filter(f => !open || f.status !== 'kész').map(f => { const u = users.find(x => x.id === f.user_id); return { ...f, name: u?.full_name || 'Névtelen', email: u?.email, messages: [], old: true }; });
    }
}
export async function feedbackMessages(ids) {
    if (DEMO_MODE || !ids.length) return [];
    const state = await supportState().catch(() => null);
    const { data, error } = await sb.from('feedback_messages').select('id,feedback_id,who,body,link,created_at' + (state?.files ? ',files' : '')).in('feedback_id', ids).order('created_at');
    if (error) { if (error.code === 'PGRST205' || error.code === '42P01') return []; throw error; }
    return data;
}

// csatolmanyok: zart tarhely, mindenki a sajat mappajaba tolt fel
const FILES_BUCKET = 'bejelentes';
export async function supportUpload(blob, ext, type) {
    const path = `${me.id}/${Uid()}.${ext}`;
    const { error } = await sb.storage.from(FILES_BUCKET).upload(path, blob, { contentType: type, cacheControl: '3600' });
    if (error) throw new Error(/row-level|policy/i.test(error.message) ? 'Ma már sok fájlt töltöttél fel. Holnap folytathatod.' : 'Nem sikerült feltölteni a csatolmányt. Nézd meg, van-e internet, és próbáld újra.');
    return path;
}
// { path: ideiglenes cim }
export async function supportFileUrls(paths) {
    const { data, error } = await sb.storage.from(FILES_BUCKET).createSignedUrls([...new Set(paths)], 3600);
    if (error) throw error;
    return Object.fromEntries(data.filter(d => d.signedUrl).map(d => [d.path, d.signedUrl]));
}
