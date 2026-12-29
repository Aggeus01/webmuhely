// Heti jelentes e-mailben (report_contacts tabla, supabase/heti-email.sql)

import { DEMO_MODE, CONFIG } from '../config.js';
import { cleanContent } from '../contentsafe.js';
import { DemoContent, contentUpdate, contentAutoApproved } from './content.js';
import { me, DemoDb, sb, DemoSave, Insert, Update, Remove } from './core.js';

function DemoContacts(db) { if (!db.report_contacts) db.report_contacts = []; return db.report_contacts; }
const CONTACT_COLS = 'id,student_id,email,name,relation,active,created_at,last_sent_at,confirmed_at';
export async function reportContacts(studentId = me.id) {
    if (DEMO_MODE) return DemoContacts(DemoDb()).filter(c => c.student_id === studentId);
    const { data, error } = await sb.from('report_contacts').select(CONTACT_COLS).eq('student_id', studentId).order('created_at');
    if (error) throw error;
    return data;
}
export async function reportContactAdd(c) {
    if (DEMO_MODE) { const db = DemoDb(); DemoContacts(db); DemoSave(db); return Insert('report_contacts', { active: true, ...c }); }
    const { data, error } = await sb.from('report_contacts').insert(c).select(CONTACT_COLS).single();
    if (error) throw error;
    return data;
}
export async function reportContactUpdate(id, patch) {
    if (DEMO_MODE) { const db = DemoDb(); DemoContacts(db); DemoSave(db); }
    if (DEMO_MODE) return Update('report_contacts', id, patch);
    const { error } = await sb.from('report_contacts').update(patch).eq('id', id);
    if (error) throw error;
}
export async function reportContactRemove(id) {
    if (DEMO_MODE) { const db = DemoDb(); DemoContacts(db); DemoSave(db); }
    return Remove('report_contacts', id);
}
export const reportSendNow = studentId => ReportCall({ student_id: studentId });
export const reportInvite = contactId => ReportCall({ invite: contactId });     // felkero level az uj cimre
async function ReportCall(body) {
    if (DEMO_MODE) throw new Error('Bemutató módban nem küldünk e-mailt.');
    const { data, error } = await sb.functions.invoke(CONFIG.REPORT_FUNCTION || 'weekly-report', { body });
    if (error) {
        let msg = error.message;
        try { const j = await error.context.json(); if (j && j.error) msg = j.error; } catch (e) { /* */ }
        throw new Error(msg);
    }
    return data;
}

// tanari tartalomszerkeszto: a teljes tetelek (adatokkal) es a sajat tetelek listaja
export async function contentListFull(kind, limit = 300) {
    if (DEMO_MODE) { const db = DemoDb(); return DemoContent(db).filter(c => c.kind === kind && (c.status === 'approved' || c.created_by === me.id || me.role === 'admin')).sort((a, b) => b.created_at.localeCompare(a.created_at)).slice(0, limit).map(cleanContent); }
    const { data, error } = await sb.from('content_items').select('*').eq('kind', kind).order('created_at', { ascending: false }).limit(limit);
    if (error) throw error;
    return data.map(cleanContent);
}
export async function contentMine() {
    if (DEMO_MODE) { const db = DemoDb(); return DemoContent(db).filter(c => c.created_by === me.id).sort((a, b) => b.created_at.localeCompare(a.created_at)); }
    const { data, error } = await sb.from('content_items').select('id,kind,level,topic,title,status,created_at').eq('created_by', me.id).order('created_at', { ascending: false }).limit(500);
    if (error) throw error;
    return data;
}
// szerkesztes: a modositas utan ujra jovahagyasra var (kiveve admin / automatikus jovahagyas)
export async function contentSave(id, patch) {
    return contentUpdate(id, { ...patch, status: contentAutoApproved() ? 'approved' : 'pending', ...(DEMO_MODE ? {} : { updated_at: new Date().toISOString() }) });
}
