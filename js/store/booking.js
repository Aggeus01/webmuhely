// Orafoglalas
// a tanar meghirdeti az idopontjait, a diak lefoglal egyet; a naptar a slots_list fuggvenyen at jon,
// igy mas diakok neve rejtve marad, csak az latszik, hogy foglalt

import { DEMO_MODE } from '../config.js';
import { Uid, Now, DemoSave, DemoDb, me, sb } from './core.js';

function DemoSlots(db) {
    if (!db.slots) {
        db.slots = [];
        const base = new Date(); base.setHours(0, 0, 0, 0);
        for (let d = 1; d <= 20; d++) {
            const day = new Date(base); day.setDate(base.getDate() + d);
            if (day.getDay() === 0 || day.getDay() === 6) continue;
            for (const h of [16, 17, 18]) {
                const t = new Date(day); t.setHours(h);
                db.slots.push({ id: Uid(), teacher_id: 'demo-teacher', starts_at: t.toISOString(), minutes: 60, student_id: d % 3 === 0 && h === 17 ? 'demo-student2' : null, price: null, note: '', created_at: Now() });
            }
        }
        const t = db.users.find(u => u.id === 'demo-teacher');
        if (t && t.hourly_rate === undefined) { t.hourly_rate = 7000; t.teacher_bio = 'Vizsgafelkészítés B1–C1, beszédgyakorlás.'; }
        DemoSave(db);
    }
    return db.slots;
}
function SlotPrice(s, teacher) {
    if (s.price != null) return s.price;
    return teacher && teacher.hourly_rate != null ? Math.round(teacher.hourly_rate * s.minutes / 60) : null;
}

export async function teachersList() {
    if (DEMO_MODE) DemoSlots(DemoDb());
    else {
        const { data, error } = await sb.from('profiles').select('*').in('role', ['teacher', 'admin']).order('full_name');
        if (error) throw error;
        return data;
    }
    return DemoDb().users.filter(u => u.role !== 'student');
}

// teacherId: egy tanar naptara; null: a sajat foglalasaim (diakkent es tanarkent)
export async function slotsList(teacherId, from, to) {
    if (DEMO_MODE) {
        const db = DemoDb();
        const slots = DemoSlots(db);
        const user = id => db.users.find(u => u.id === id);
        return slots.filter(s => s.starts_at >= from.toISOString() && s.starts_at < to.toISOString()
            && (teacherId ? s.teacher_id === teacherId : (s.student_id === me.id || (s.teacher_id === me.id && s.student_id))))
            .sort((a, b) => a.starts_at.localeCompare(b.starts_at))
            .map(s => {
                const see = s.teacher_id === me.id || s.student_id === me.id || me.role === 'admin';
                return { ...s, teacher_name: user(s.teacher_id)?.full_name, booked: !!s.student_id, mine: s.student_id === me.id,
                    student_id: see ? s.student_id : null, student_name: see && s.student_id ? user(s.student_id)?.full_name : null,
                    note: see ? s.note : '', price: SlotPrice(s, user(s.teacher_id)) };
            });
    }
    const { data, error } = await sb.rpc('slots_list', { p_teacher: teacherId, p_from: from.toISOString(), p_to: to.toISOString() });
    if (error) throw error;
    return data;
}

export async function slotsAdd(rows) {
    if (DEMO_MODE) {
        const db = DemoDb(); const slots = DemoSlots(db);
        let n = 0;
        for (const r of rows) if (!slots.some(s => s.teacher_id === me.id && s.starts_at === r.starts_at)) { slots.push({ id: Uid(), teacher_id: me.id, student_id: null, price: null, note: '', created_at: Now(), ...r }); n++; }
        DemoSave(db);
        return n;
    }
    const { data, error } = await sb.from('slots').upsert(rows.map(r => ({ teacher_id: me.id, ...r })), { onConflict: 'teacher_id,starts_at', ignoreDuplicates: true }).select('id');
    if (error) throw error;
    return data.length;
}

export async function slotRemove(id) {
    if (DEMO_MODE) { const db = DemoDb(); db.slots = DemoSlots(db).filter(s => s.id !== id); DemoSave(db); return; }
    const { error } = await sb.from('slots').delete().eq('id', id);
    if (error) throw error;
}

export async function slotBook(id, note = '') {
    if (DEMO_MODE) {
        const db = DemoDb(); const s = DemoSlots(db).find(x => x.id === id);
        if (!s || s.student_id || s.starts_at <= Now() || s.teacher_id === me.id) throw new Error('Ezt az időpontot már lefoglalták, vagy elmúlt.');
        Object.assign(s, { student_id: me.id, booked_at: Now(), note: String(note).slice(0, 500), price: SlotPrice({ ...s, price: null }, db.users.find(u => u.id === s.teacher_id)) });
        DemoSave(db); return s;
    }
    const { data, error } = await sb.rpc('book_slot', { p_slot: id, p_note: note });
    if (error) throw error;
    return data;
}

export async function slotCancel(id) {
    if (DEMO_MODE) {
        const db = DemoDb(); const s = DemoSlots(db).find(x => x.id === id);
        if (!s || s.starts_at <= Now() || !(s.student_id === me.id || s.teacher_id === me.id || me.role === 'admin')) throw new Error('Ezt a foglalást nem tudod lemondani.');
        Object.assign(s, { student_id: null, booked_at: null, note: '', price: null });
        DemoSave(db); return s;
    }
    const { data, error } = await sb.rpc('cancel_booking', { p_slot: id });
    if (error) throw error;
    return data;
}
