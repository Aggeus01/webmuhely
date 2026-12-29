// Felhasznalok (admin, tanar)

import { DEMO_MODE } from '../config.js';
import { DemoDb, sb, Update, me, DemoSave } from './core.js';

export async function usersList() {
    if (DEMO_MODE) return DemoDb().users;
    const { data, error } = await sb.from('profiles').select('*').order('full_name');
    if (error) throw error;
    return data;
}
export const userUpdate = (id, patch) => Update('users', id, patch);

export async function myStudents() {
    const all = await usersList();
    return all.filter(u => u.role === 'student' && (me.role === 'admin' || u.teacher_id === me.id));
}

// tanar e-mail alapjan sajat diakjava teszi (Supabase-ben szerverfuggveny ellenorzi a jogot)
export async function claimStudent(email) {
    if (DEMO_MODE) {
        const db = DemoDb();
        const u = db.users.find(x => x.email === email.trim().toLowerCase() && x.role === 'student');
        if (!u) throw new Error('Nincs ilyen e-mailű diák.');
        u.teacher_id = me.id;
        DemoSave(db);
        return u;
    }
    const { data, error } = await sb.rpc('claim_student', { student_email: email.trim().toLowerCase() });
    if (error) throw error;
    return data;
}
