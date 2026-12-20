// Adatreteg. Ket mod:
//  - Supabase: valodi belepes, kozos adatbazis, jogok az adatbazis RLS szabalyaiban (supabase/schema.sql)
//  - bemutato: minden a bongeszo localStorage-ben, belepes helyett szerepkor valasztas
// A felulet csak ezt a modult hivja, igy nem kell tudnia, melyik mod fut.

import { CONFIG, DEMO_MODE } from './config.js';

let sb = null;          // supabase kliens
let me = null;          // a belepett felhasznalo profilja

// ---------- bemutato mod: localStorage ----------
const DEMO_KEY = 'lp_demo_db_v1';
const DEMO_USERS = [
    { id: 'demo-admin', full_name: 'Admin Anna', email: 'admin@demo', role: 'admin', level: 'C1', teacher_id: null, only_assigned: false },
    { id: 'demo-teacher', full_name: 'Tanár Tamás', email: 'tanar@demo', role: 'teacher', level: 'C1', teacher_id: null, only_assigned: false },
    { id: 'demo-student', full_name: 'Diák Dóri', email: 'dori@demo', role: 'student', level: 'A1', teacher_id: 'demo-teacher', only_assigned: false },
    { id: 'demo-student2', full_name: 'Diák Dani', email: 'dani@demo', role: 'student', level: 'B1', teacher_id: 'demo-teacher', only_assigned: true },
];

function DemoDb() {
    let db;
    try { db = JSON.parse(localStorage.getItem(DEMO_KEY)); } catch (e) { db = null; }
    if (!db) {
        db = { users: DEMO_USERS, glossary: [], mistakes: [], progress: [], assignments: [
            { id: Uid(), student_id: 'demo-student2', module_id: 'g-present-perfect', assigned_by: 'demo-teacher', created_at: Now() },
            { id: Uid(), student_id: 'demo-student2', module_id: 'w-b1-complaint', assigned_by: 'demo-teacher', created_at: Now() },
        ], writings: [], current: null };
        DemoSave(db);
    }
    return db;
}
function DemoSave(db) { localStorage.setItem(DEMO_KEY, JSON.stringify(db)); }
function Uid() { return (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random()); }
function Now() { return new Date().toISOString(); }

// ---------- inditas, belepes ----------
export async function init() {
    if (DEMO_MODE) {
        const db = DemoDb();
        me = db.current ? db.users.find(u => u.id === db.current) || null : null;
        return me;
    }
    const { createClient } = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm');
    // pkce: a megerosito / jelszo-visszaallito link ?code=... formaban jon vissza, igy nem zavarja a #/ utvonalakat
    sb = createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_ANON_KEY, { auth: { flowType: 'pkce', detectSessionInUrl: true, persistSession: true } });
    const params = new URLSearchParams(location.search);
    const hadCode = params.has('code');
    const linkError = params.get('error_description');
    sb.auth.onAuthStateChange((event) => {
        if (event === 'PASSWORD_RECOVERY') authNotice = 'recovery';
    });
    const { data } = await sb.auth.getSession();
    if (hadCode || linkError) {
        // a link adatait levesszuk a cimsorbol
        history.replaceState(null, '', location.pathname + (authNotice === 'recovery' ? '#/new-password' : (location.hash || '#/')));
        if (linkError) authNotice = 'error:' + linkError;
        else if (data.session && authNotice !== 'recovery') authNotice = 'confirmed';
        else if (!data.session) authNotice = 'confirmed-elsewhere';
    }
    if (data.session) await LoadProfile();
    return me;
}

// a megerosito link utan mit irjunk ki (egyszer)
let authNotice = '';
export function takeAuthNotice() { const n = authNotice; if (n !== 'recovery') authNotice = ''; return n; }

export async function setNewPassword(password) {
    const { error } = await sb.auth.updateUser({ password });
    if (error) throw error;
    authNotice = '';
    await LoadProfile();
}

export async function resendConfirm(email) {
    const { error } = await sb.auth.resend({ type: 'signup', email, options: { emailRedirectTo: RedirectUrl() } });
    if (error) throw error;
}

function RedirectUrl() { return location.origin + location.pathname; }

async function LoadProfile() {
    const { data: u } = await sb.auth.getUser();
    if (!u || !u.user) { me = null; return; }
    const { data, error } = await sb.from('profiles').select('*').eq('id', u.user.id).single();
    if (error) throw error;
    me = data;
}

export function currentUser() { return me; }
export function isDemo() { return DEMO_MODE; }

export async function signIn(email, password) {
    const { error } = await sb.auth.signInWithPassword({ email, password });
    if (error) throw error;
    await LoadProfile();
    return me;
}

export async function signUp(email, password, full_name) {
    const { data, error } = await sb.auth.signUp({ email, password, options: { data: { full_name }, emailRedirectTo: RedirectUrl() } });
    if (error) throw error;
    if (data.session) await LoadProfile();
    return { needsConfirm: !data.session };
}

export async function resetPassword(email) {
    const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: RedirectUrl() });
    if (error) throw error;
}

export function demoUsers() { return DemoDb().users; }

export function demoLogin(userId) {
    const db = DemoDb();
    db.current = userId;
    DemoSave(db);
    me = db.users.find(u => u.id === userId);
    return me;
}

export async function signOut() {
    if (DEMO_MODE) { const db = DemoDb(); db.current = null; DemoSave(db); }
    else await sb.auth.signOut();
    me = null;
}

// Fiok vegleges torlese minden adattal (a Google Play eloirja).
export async function deleteMyAccount() {
    if (DEMO_MODE) {
        const db = DemoDb();
        const id = me && me.id;
        for (const t of ['glossary', 'mistakes', 'progress', 'writings']) db[t] = db[t].filter(r => r.user_id !== id);
        db.assignments = db.assignments.filter(r => r.student_id !== id);
        db.users = db.users.filter(u => u.id !== id);
        db.current = null; DemoSave(db); me = null; return;
    }
    const { error } = await sb.rpc('delete_my_account');
    if (error) throw new Error(error.message);
    try { await sb.auth.signOut(); } catch (e) { /* a fiok mar nincs meg */ }
    me = null;
}

export function demoReset() { localStorage.removeItem(DEMO_KEY); }

// ---------- altalanos tabla muveletek ----------
async function Select(table, filter = {}) {
    if (DEMO_MODE) {
        return DemoDb()[table].filter(r => Object.entries(filter).every(([k, v]) => r[k] === v));
    }
    let q = sb.from(table).select('*');
    for (const [k, v] of Object.entries(filter)) q = q.eq(k, v);
    const { data, error } = await q;
    if (error) throw error;
    return data;
}

async function Insert(table, row) {
    if (DEMO_MODE) {
        const db = DemoDb();
        const r = { id: Uid(), created_at: Now(), ...row };
        db[table].push(r);
        DemoSave(db);
        return r;
    }
    const { data, error } = await sb.from(table).insert(row).select().single();
    if (error) throw error;
    return data;
}

async function Update(table, id, patch) {
    if (DEMO_MODE) {
        const db = DemoDb();
        const r = db[table].find(x => x.id === id);
        if (r) Object.assign(r, patch);
        DemoSave(db);
        if (table === 'users' && me && me.id === id) Object.assign(me, patch);
        return r;
    }
    const t = table === 'users' ? 'profiles' : table;
    const { data, error } = await sb.from(t).update(patch).eq('id', id).select().single();
    if (error) throw error;
    if (table === 'users' && me && me.id === id) Object.assign(me, data);
    return data;
}

async function Remove(table, id) {
    if (DEMO_MODE) {
        const db = DemoDb();
        db[table] = db[table].filter(x => x.id !== id);
        DemoSave(db);
        return;
    }
    const { error } = await sb.from(table).delete().eq('id', id);
    if (error) throw error;
}

// ---------- szoszedet ----------
export async function glossaryList(userId = me.id) {
    const rows = await Select('glossary', { user_id: userId });
    return rows.sort((a, b) => (a.word || '').localeCompare(b.word || ''));
}

export async function glossaryAdd(entry) {
    const word = entry.word.trim().toLowerCase();
    const list = await Select('glossary', { user_id: me.id });
    const old = list.find(g => g.word === word);
    if (old) return { row: old, existed: true };
    const row = await Insert('glossary', {
        user_id: me.id, word, meaning: entry.meaning || '', phonetic: entry.phonetic || '',
        example: entry.example || '', source: entry.source || '', box: 0,
        due_at: Now(), correct: 0, wrong: 0, remind: !!entry.remind,
    });
    return { row, existed: false };
}

export const glossaryUpdate = (id, patch) => Update('glossary', id, patch);
export const glossaryRemove = (id) => Remove('glossary', id);

// ---------- hibak (hibafigyelo) ----------
export async function mistakeAdd(m) {
    return Insert('mistakes', { user_id: me.id, category: m.category || 'egyéb', wrong: m.wrong || '', correct: m.correct || '', note: m.note || '' });
}
export const mistakeList = (userId = me.id) => Select('mistakes', { user_id: userId });

// ---------- haladas ----------
export async function progressSet(module_id, score) {
    if (DEMO_MODE) {
        const db = DemoDb();
        const r = db.progress.find(p => p.user_id === me.id && p.module_id === module_id);
        if (r) { r.score = Math.max(r.score, score); r.completed_at = Now(); }
        else db.progress.push({ id: Uid(), user_id: me.id, module_id, score, completed_at: Now() });
        DemoSave(db);
        return;
    }
    const { error } = await sb.from('progress').upsert({ user_id: me.id, module_id, score, completed_at: Now() }, { onConflict: 'user_id,module_id' });
    if (error) throw error;
}
export const progressList = (userId = me.id) => Select('progress', { user_id: userId });

// ---------- kiosztas (tanar -> diak) ----------
export const assignmentsFor = (studentId = me.id) => Select('assignments', { student_id: studentId });
export const assignmentAdd = (student_id, module_id) => Insert('assignments', { student_id, module_id, assigned_by: me.id });
export const assignmentRemove = (id) => Remove('assignments', id);

// ---------- irasok ----------
export const writingAdd = (module_id, text, feedback) => Insert('writings', { user_id: me.id, module_id, text, feedback });
export const writingList = (userId = me.id) => Select('writings', { user_id: userId });

// ---------- felhasznalok (admin, tanar) ----------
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

// ---------- AI ----------
export async function aiCall(mode, payload) {
    if (DEMO_MODE) throw new Error('Bemutató módban nincs AI. A README leírja, hogyan kapcsold be (Supabase + Anthropic kulcs).');
    const { data, error } = await sb.functions.invoke(CONFIG.AI_FUNCTION, { body: { mode, ...payload } });
    if (error) {
        let msg = error.message;
        try { const j = await error.context.json(); if (j && j.error) msg = j.error; } catch (e) { /* nincs json */ }
        throw new Error(msg);
    }
    if (data && data.error) throw new Error(data.error);
    return data;
}
