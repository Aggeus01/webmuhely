// Felhasznalok (admin, tanar)

import { DEMO_MODE } from '../config.js';
import { DemoDb, sb, Update, me, DemoSave } from './core.js';

// Az osszes felhasznalot soha nem toltjuk be: vagy a szukseges sorokat kerjuk azonosito szerint, vagy a szerver keres es lapoz (adminUsers).
export const userUpdate = (id, patch) => Update('users', id, patch);

// azonosito -> nev, ennyi emberhez
export async function userNames(ids) {
    const need = [...new Set(ids)].filter(Boolean), names = {};
    if (DEMO_MODE) DemoDb().users.forEach(u => { if (need.includes(u.id)) names[u.id] = u.full_name || u.email; });
    else for (let i = 0; i < need.length; i += 100) {
        const { data, error } = await sb.from('profiles').select('id,full_name,email').in('id', need.slice(i, i + 100));
        if (error) throw error;
        data.forEach(u => { names[u.id] = u.full_name || u.email; });
    }
    return names;
}

// a tanar sajat diakjai; az adminnak az elso STUDENTS_MAX diak (a tobbit az Admin oldalon keresheti meg)
export const STUDENTS_MAX = 50;
export async function myStudents() {
    if (DEMO_MODE) return DemoDb().users.filter(u => u.role === 'student' && (me.role === 'admin' || u.teacher_id === me.id));
    let q = sb.from('profiles').select('*').eq('role', 'student').order('full_name');
    q = me.role === 'admin' ? q.limit(STUDENTS_MAX) : q.eq('teacher_id', me.id);
    const { data, error } = await q;
    if (error) throw error;
    return data;
}
// egy diak, ha a belepett tanar vagy admin lathatja; kulonben null
export async function studentGet(id) {
    if (DEMO_MODE) return (await myStudents()).find(s => s.id === id) || null;
    let q = sb.from('profiles').select('*').eq('id', id).eq('role', 'student');
    if (me.role !== 'admin') q = q.eq('teacher_id', me.id);
    const { data, error } = await q.maybeSingle();
    if (error) throw error;
    return data;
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
