// Az adatreteg alapja: a szerver kapcsolata, a bemutato mod adatai, a belepett felhasznalo es a tablak alapmuveletei.
// Amit csak a js/store/ fajljai hasznalnak (sb, Select, DemoDb...), azt a js/store.js nem adja tovabb a feluletnek.

import { trackSending } from '../sending.js';
import { captchaToken } from '../captcha.js';
import { DEMO_MODE, CONFIG } from '../config.js';
import { readJson } from '../util.js';
import { BanError, banCheck, banNow, banText } from './ban.js';
import { localDay } from './learning.js';
import { DailyOpen, logEvent, logFail } from './log.js';
import { GoalLocal, PlacementLocal, profileHook } from './profile.js';

export let sb = null;          // supabase kliens
export let me = null;          // a belepett felhasznalo profilja

// ---------- bemutato mod: localStorage ----------
const DEMO_KEY = 'lp_demo_db_v1';
const DEMO_USERS = [
    { id: 'demo-admin', full_name: 'Admin Anna', email: 'admin@demo', role: 'admin', level: 'C1', teacher_id: null, only_assigned: false },
    { id: 'demo-teacher', full_name: 'Tanár Tamás', email: 'tanar@demo', role: 'teacher', level: 'C1', teacher_id: null, only_assigned: false },
    { id: 'demo-student', full_name: 'Diák Dóri', email: 'dori@demo', role: 'student', level: 'A1', teacher_id: 'demo-teacher', only_assigned: false },
    { id: 'demo-student2', full_name: 'Diák Dani', email: 'dani@demo', role: 'student', level: 'B1', teacher_id: 'demo-teacher', only_assigned: true },
];

export function DemoDb() {
    let db = readJson(DEMO_KEY);
    if (!db) {
        db = { users: DEMO_USERS, glossary: [], mistakes: [], progress: [], assignments: [
            { id: Uid(), student_id: 'demo-student2', module_id: 'g-present-perfect', assigned_by: 'demo-teacher', created_at: Now() },
            { id: Uid(), student_id: 'demo-student2', module_id: 'w-b1-complaint', assigned_by: 'demo-teacher', created_at: Now() },
        ], writings: [], current: null };
        DemoSave(db);
    }
    return db;
}
export function DemoSave(db) { localStorage.setItem(DEMO_KEY, JSON.stringify(db)); }
export function Uid() { return (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random()); }
export function Now() { return new Date().toISOString(); }

// az oldal bezarasakor kuldott utolso keres (mennyi ideig hasznalta, js/pagelog.js) a bezaras utan is menjen at
const KeepaliveFetch = (url, options) => trackSending(options?.method, () => fetch(url, String(url).endsWith('/rpc/page_time') ? { ...options, keepalive: true } : options));

// ---------- inditas, belepes ----------
export async function init() {
    if (DEMO_MODE) {
        const db = DemoDb();
        me = db.current ? db.users.find(u => u.id === db.current) || null : null;
        return me;
    }
    const { createClient } = await import('../../lib/supabase.js');
    // pkce: a megerosito / jelszo-visszaallito link ?code=... formaban jon vissza, igy nem zavarja a #/ utvonalakat
    sb = createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_ANON_KEY, { auth: { flowType: 'pkce', detectSessionInUrl: true, persistSession: true }, global: { fetch: KeepaliveFetch } });
    const params = new URLSearchParams(location.search);
    const hadCode = params.has('code');
    const linkError = params.get('error_description');
    sb.auth.onAuthStateChange((event) => {
        if (event === 'PASSWORD_RECOVERY') authNotice = 'recovery';
    });
    const stored = readJson(SessionKey())?.user?.email;      // a kitiltott belepeset a szerver torli, a cimre utana mar csak innen tudunk rakerdezni
    const { data } = await sb.auth.getSession();
    if (hadCode || linkError) {
        // a link adatait levesszuk a cimsorbol
        history.replaceState(null, '', location.pathname + (authNotice === 'recovery' ? '#/new-password' : (location.hash || '#/')));
        if (linkError) authNotice = 'error:' + linkError;
        else if (data.session && authNotice !== 'recovery') authNotice = 'confirmed';
        else if (!data.session) authNotice = 'confirmed-elsewhere';
    }
    if (data.session) await LoadProfile();
    if (me) DailyOpen();
    else if (stored) {
        const until = await banCheck(stored).catch(() => null);
        if (until) document.dispatchEvent(new CustomEvent('lp:banned', { detail: until }));
    }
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
    const { error } = await sb.auth.resend({ type: 'signup', email, options: { emailRedirectTo: RedirectUrl(), captchaToken: await captchaToken() } });
    if (error) throw error;
}

function RedirectUrl() { return location.origin + location.pathname; }

async function LoadProfile() {
    const { data: u } = await sb.auth.getUser();
    if (!u || !u.user) { me = null; return; }
    const { data, error } = await sb.from('profiles').select('*').eq('id', u.user.id).single();
    if (error) throw error;
    me = data;
    // a fiokban es a keszuleken levo cel kozul az ujabb ervenyes (offline mentes utan a helyi lehet frissebb)
    const g1 = u.user.user_metadata?.lp_goal, g2 = GoalLocal(me.id);
    const p1 = u.user.user_metadata?.lp_placement || [], p2 = PlacementLocal(me.id);
    me.placement = (p2[0]?.date || '') > (p1[0]?.date || '') ? p2 : p1;
    me.goal = g1 && g2 ? (g2.set_at > g1.set_at ? g2 : g1) : g1 || g2 || null;
    if (profileHook) await profileHook(me);
}

export function currentUser() { return me; }
export function isDemo() { return DEMO_MODE; }

// net nelkul: van-e ezen a keszuleken elmentett belepes (a szerver ilyenkor nem kerdezheto meg)
export function offlineSession() {
    if (navigator.onLine || DEMO_MODE) return false;
    try { return !!localStorage.getItem(SessionKey()); } catch (e) { return false; }
}
const SessionKey = () => `sb-${new URL(CONFIG.SUPABASE_URL).hostname.split('.')[0]}-auth-token`;

export async function signIn(email, password) {
    await leaving;
    const { error } = await sb.auth.signInWithPassword({ email, password, options: { captchaToken: await captchaToken() } });
    if (error) {
        const until = error.code === 'user_banned' || /banned/i.test(error.message) ? await banCheck(email) : null;
        throw until ? BanError(until) : error;
    }
    await LoadProfile();
    logEvent('belepes', 'Belépés', me?.email || '');
    try { localStorage.setItem('lp_log_open', localDay() + ':' + me.id); } catch (e) { /* */ }
    return me;
}

// phone: nem kotelezo, mar egyseges alakban (js/phone.js); a szerver kulon tablaba teszi
export async function signUp(email, password, full_name, phone = '') {
    const ban = banNow();
    if (ban) {
        const until = await banCheck(ban.email);        // kozben feloldhattak
        if (until) throw new Error(`Erről az eszközről most nem lehet új fiókot nyitni, mert egy itt használt fiók ki van tiltva ${banText(until)}.`);
    }
    const { data, error } = await sb.auth.signUp({ email, password, options: { data: { full_name, ...(phone ? { phone } : {}) }, emailRedirectTo: RedirectUrl(), captchaToken: await captchaToken() } });
    if (error) throw error;
    if (data.session) await LoadProfile();
    return { needsConfirm: !data.session };
}

export async function resetPassword(email) {
    const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: RedirectUrl(), captchaToken: await captchaToken() });
    if (error) throw error;
}

export function demoUsers() { return DemoDb().users; }

export function demoLogin(userId) {
    const db = DemoDb();
    const u = db.users.find(x => x.id === userId);
    if (u?.banned_until > Now()) { banCheck(u.email); throw BanError(u.banned_until); }
    if (u) u.last_seen = Now();
    db.current = userId;
    DemoSave(db);
    me = db.users.find(u => u.id === userId);
    if (me) logEvent('belepes', 'Belépés (bemutató mód)', me.email || '');
    return me;
}

export async function signOut() {
    if (me) await logEvent('belepes', 'Kilépés', me.email || '');
    if (DEMO_MODE) { const db = DemoDb(); db.current = null; DemoSave(db); }
    else await sb.auth.signOut();
    me = null;
}

// a belepes torlese errol a keszulekrol, szerver nelkul (offline is). Igaz, ha volt mit torolni.
export function dropSession() {
    if (DEMO_MODE) { const db = DemoDb(), had = !!db.current; db.current = null; DemoSave(db); return had; }
    const key = SessionKey();
    const had = !!localStorage.getItem(key);
    localStorage.removeItem(key);
    return had;
}
// automatikus kileptetes (js/idle.js): csak ez a keszulek lep ki, a tobbi nem
let leaving = null;     // a kileptetes a hatterben fejezodik be; az ujabb belepes megvarja
export function idleSignOut() {
    leaving = (async () => {
        await logEvent('belepes', 'Automatikus kiléptetés (tétlenség)', me?.email || '');
        try { if (!DEMO_MODE) await sb.auth.signOut({ scope: 'local' }); } catch (e) { /* offline */ }
        dropSession();
    })();
    me = null;
}
export function forgetUser() { me = null; }
// egy masik lapon mar belepett: a kozos belepes atvetele
export async function resumeSession() {
    if (DEMO_MODE) return init();
    const { data } = await sb.auth.getSession();
    if (data.session) await LoadProfile();
    return me;
}

// egy felhasznalo minden adata a bemutato modban
export function DemoDelete(db, id) {
    for (const t of ['glossary', 'mistakes', 'progress', 'writings']) db[t] = db[t].filter(r => r.user_id !== id);
    db.assignments = db.assignments.filter(r => r.student_id !== id);
    db.users = db.users.filter(u => u.id !== id);
    db.users.forEach(u => { if (u.teacher_id === id) u.teacher_id = null; });
}

// Fiok vegleges torlese minden adattal (a Google Play eloirja).
export async function deleteMyAccount() {
    if (DEMO_MODE) {
        const db = DemoDb();
        const id = me && me.id;
        DemoDelete(db, id);
        db.current = null; DemoSave(db); me = null; return;
    }
    const { error } = await sb.rpc('delete_my_account');
    if (error) throw new Error(error.message);
    try { await sb.auth.signOut(); } catch (e) { /* a fiok mar nincs meg */ }
    me = null;
}

export function demoReset() { localStorage.removeItem(DEMO_KEY); }

// ---------- altalanos tabla muveletek ----------
// igaz, ha a szerveren meg nincs meg a hivott fuggveny (a hozza tartozo SQL nem futott le)
export const NoFn = (error) => error.code === 'PGRST202' || /schema cache|does not exist/i.test(error.message || '');

export async function Select(table, filter = {}) {
    if (DEMO_MODE) {
        return DemoDb()[table].filter(r => Object.entries(filter).every(([k, v]) => r[k] === v));
    }
    let q = sb.from(table).select('*');
    for (const [k, v] of Object.entries(filter)) q = q.eq(k, v);
    const { data, error } = await q;
    if (error) throw error;
    return data;
}

export async function Insert(table, row) {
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

export async function Update(table, id, patch) {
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
    if (error) { if (table === 'users') logFail('felhasznalo', 'Felhasználó mentése nem sikerült', id, error, { patch }); throw error; }
    if (table === 'users' && me && me.id === id) Object.assign(me, data);
    return data;
}

export async function Remove(table, id) {
    if (DEMO_MODE) {
        const db = DemoDb();
        db[table] = db[table].filter(x => x.id !== id);
        DemoSave(db);
        return;
    }
    const { error } = await sb.from(table).delete().eq('id', id);
    if (error) throw error;
}
