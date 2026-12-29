// Kozos feladatbank es a probavizsgak helyes valaszai.

import { DEMO_MODE } from '../config.js';
import { cleanContent } from '../contentsafe.js';
import { DemoDb, me, sb, Uid, Now, DemoSave } from './core.js';
import { logFail } from './log.js';
import { settingsNow } from './settings.js';

// ---------- kozos feladatbank (AI-val generalt olvasmanyok, levelfeladatok, vizsgafeladatok) ----------
export function DemoContent(db) { if (!db.content) db.content = []; return db.content; }
export async function contentList(kind) {
    if (DEMO_MODE) { const db = DemoDb(); return DemoContent(db).filter(c => c.kind === kind && (c.status === 'approved' || c.created_by === me.id || me.role === 'admin')).map(c => ({ ...c, meta: c.data?.meta })).map(cleanContent).sort((a, b) => b.created_at.localeCompare(a.created_at)); }
    // a konyveknel es a probavizsgaknal a teljes szoveg helyett csak az osszefoglalo adatok (data.meta) jonnek le
    const cols = 'id,kind,level,topic,title,status,created_by,created_at' + (kind === 'book' || kind === 'exam' ? ',meta:data->meta' : '');
    const { data, error } = await sb.from('content_items').select(cols).eq('kind', kind).order('created_at', { ascending: false }).limit(1000);
    if (error) throw error;
    return data.map(cleanContent);
}
export async function contentGet(id) {
    if (DEMO_MODE) return cleanContent(DemoContent(DemoDb()).find(c => c.id === id)) || null;
    const { data, error } = await sb.from('content_items').select('*').eq('id', id).maybeSingle();
    if (error) throw error;
    return cleanContent(data);
}
// jovahagyott allapotban mentheti-e: az admin mindig, a tanar ha az admin a Beallitasokban engedi
export function contentAutoApproved() {
    return me.role === 'admin' || (me.role === 'teacher' && !!settingsNow().app?.content?.teacher_autoapprove);
}
export async function contentAdd(item) {
    const row = { ...item, status: contentAutoApproved() ? 'approved' : 'pending' };
    if (DEMO_MODE) { const db = DemoDb(); const r = { id: Uid(), created_by: me.id, created_at: Now(), ...row }; DemoContent(db).push(r); DemoSave(db); return r; }
    const { data, error } = await sb.from('content_items').insert(row).select().single();
    if (error) throw error;
    return data;
}
export async function contentUpdate(id, patch) {
    if (DEMO_MODE) { const db = DemoDb(); const c = DemoContent(db).find(x => x.id === id); if (c) Object.assign(c, patch); DemoSave(db); return c; }
    const { data, error } = await sb.from('content_items').update(patch).eq('id', id).select().single();
    if (error) throw error;
    return data;
}
export async function contentSetStatus(id, status) {
    if (DEMO_MODE) { const db = DemoDb(); const c = DemoContent(db).find(x => x.id === id); if (c) c.status = status; DemoSave(db); return; }
    const { error } = await sb.from('content_items').update({ status }).eq('id', id);
    if (error) { logFail('tartalom', 'Jóváhagyás / elutasítás nem sikerült', id, error, { status }); throw error; }
}
export async function contentRemove(id) {
    if (DEMO_MODE) { const db = DemoDb(); db.content = DemoContent(db).filter(x => x.id !== id); DemoSave(db); return; }
    const { error } = await sb.from('content_items').delete().eq('id', id);
    if (error) throw error;
}

// ---------- probavizsgak: a helyes valaszok a szerveren vannak (supabase/valaszkulcs.sql) ----------
// Beadaskor a szerver pontoz, rogziti az eredmenyt, es csak ekkor kuldi vissza a kulcsot { "l1.0": {a, why}, ... }.
// record=false: mar beadott vizsga kulcsanak ujboli lekerese (nem szamit uj probalkozasnak).
export async function examGrade(examId, answers, record = true) {
    if (DEMO_MODE) throw Object.assign(new Error('Bemutató módban a próbavizsgák pontozása nem működik: a helyes válaszok a szerveren vannak.'), { code: 'demo' });
    const { data, error } = await sb.rpc('grade_exam', { p_exam: examId, p_answers: answers || {}, p_record: record });
    if (error) {
        const m = String(error.message || '');
        if (error.code === 'PGRST202' || /grade_exam|schema cache|does not exist/i.test(m)) throw Object.assign(new Error('A pontozás a szerveren még nincs beállítva (hibakód: DB-valaszkulcs).'), { code: 'not_deployed' });
        if (/unknown_exam/.test(m)) throw Object.assign(new Error('Ennek a vizsgának a megoldása még nincs feltöltve a szerverre.'), { code: 'unknown_exam' });
        throw Object.assign(new Error('Nem sikerült beadni: ' + (m || 'hálózati hiba') + '. A válaszaid megmaradtak, próbáld újra.'), { code: 'network' });
    }
    return data;
}

// a szerver altal pontozott beadasok (tanar: a diakjaie). Ha a tabla meg nincs, ures lista.
export async function examResults(userId) {
    if (DEMO_MODE || !me) return [];
    const Get = cols => sb.from('exam_results').select(cols).eq('user_id', userId || me.id).order('created_at');
    let { data, error } = await Get('exam_id, score, created_at, counted, seen');
    if (error) ({ data, error } = await Get('exam_id, score, created_at'));   // a szerver meg a regi (counted nelkuli) tablat hasznalja
    return error ? [] : data;
}
