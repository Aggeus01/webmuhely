// Adatreteg. Ket mod:
//  - Supabase: valodi belepes, kozos adatbazis, jogok az adatbazis RLS szabalyaiban (supabase/schema.sql)
//  - bemutato: minden a bongeszo localStorage-ben, belepes helyett szerepkor valasztas
// A felulet csak ezt a modult hivja, igy nem kell tudnia, melyik mod fut.

import { captchaToken } from './captcha.js';
import { CONFIG, DEMO_MODE } from './config.js';
import { aiLocked, FAIR_MSG } from './fairplay.js';
import { cleanContent } from './contentsafe.js';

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
    const { createClient } = await import('../lib/supabase.js');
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
    if (me) DailyOpen();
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

// ---------- folytatas masik keszuleken (js/sync.js, supabase/folytatas.sql) ----------
let profileHook = null;
export function onProfile(fn) { profileHook = fn; }
// a megadott idopont ota valtozott sorok; null, ha a tabla meg nem letezik
const NoState = (e) => ['42P01', 'PGRST205', 'PGRST106'].includes(e.code);
export async function stateList(since) {
    const out = [];
    for (let from = 0; ; from += 500) {
        let q = sb.from('user_state').select('key,value,updated_at').eq('user_id', me.id).order('updated_at').range(from, from + 499);
        if (since) q = q.gt('updated_at', since);
        const { data, error } = await q;
        if (error) { if (NoState(error)) return null; throw error; }
        out.push(...data);
        if (data.length < 500) return out;
    }
}
export async function stateSave(rows) {
    const { error } = await sb.from('user_state').upsert(rows.map(r => ({ user_id: me.id, ...r })), { onConflict: 'user_id,key' });
    if (error) { if (NoState(error)) return false; throw error; }
    return true;
}

// a diak celja (melyik vizsga, milyen szint, mikor; js/goal.js). A belepesi fiok sajat adatai koze mentjuk,
// igy minden eszkozon megvan, es nem kell hozza uj tabla. Ha nincs net, legalabb ezen a keszuleken megmarad.
const GoalKey = (id) => 'lp_goal_' + id;
function GoalLocal(id) { try { return JSON.parse(localStorage.getItem(GoalKey(id))); } catch (e) { return null; } }
export async function goalSave(goal) {
    if (DEMO_MODE) { await Update('users', me.id, { goal }); return; }
    me.goal = goal;
    try { localStorage.setItem(GoalKey(me.id), JSON.stringify(goal)); } catch (e) { /* tele a tarhely */ }
    try { await sb.auth.updateUser({ data: { lp_goal: goal } }); } catch (e) { /* offline: a helyi peldany megvan */ }
}

// a szintfelmeresek eredmenye, a legujabb elol (js/placement.js); a celhoz hasonloan a belepesi fiokhoz kotve, igy minden keszuleken latszik
const PlacementKey = (id) => 'lp_placement_' + id;
function PlacementLocal(id) { try { return JSON.parse(localStorage.getItem(PlacementKey(id))) || []; } catch (e) { return []; } }
export async function placementSave(list) {
    if (DEMO_MODE) { await Update('users', me.id, { placement: list }); return; }
    me.placement = list;
    try { localStorage.setItem(PlacementKey(me.id), JSON.stringify(list)); } catch (e) { /* tele a tarhely */ }
    try { await sb.auth.updateUser({ data: { lp_placement: list } }); } catch (e) { /* offline: a helyi peldany megvan */ }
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
    const { error } = await sb.auth.signInWithPassword({ email, password, options: { captchaToken: await captchaToken() } });
    if (error) throw error;
    await LoadProfile();
    logEvent('belepes', 'Belépés', me?.email || '');
    try { localStorage.setItem('lp_log_open', localDay() + ':' + me.id); } catch (e) { /* */ }
    return me;
}

export async function signUp(email, password, full_name) {
    const { data, error } = await sb.auth.signUp({ email, password, options: { data: { full_name }, emailRedirectTo: RedirectUrl(), captchaToken: await captchaToken() } });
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
// automatikus kileptetes (js/idle.js): csak ez a keszulek lep ki, a tobbi nem; a profil megmarad, hogy a nyitott lap folytathato legyen
export async function idleSignOut() {
    await logEvent('belepes', 'Automatikus kiléptetés (tétlenség)', me?.email || '');
    try { if (!DEMO_MODE) await sb.auth.signOut({ scope: 'local' }); } catch (e) { /* offline */ }
    dropSession();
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
    if (error) { if (table === 'users') logFail('felhasznalo', 'Felhasználó mentése nem sikerült', id, error, { patch }); throw error; }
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

export async function glossaryUpdate(id, patch) {
    const r = await Update('glossary', id, patch);
    if ('box' in patch) document.dispatchEvent(new CustomEvent('lp:review', { detail: { id, ok: (patch.box || 0) > 0 } }));
    return r;
}
export const glossaryRemove = (id) => Remove('glossary', id);

// ---------- hibak (hibafigyelo) ----------
export async function mistakeAdd(m) {
    return Insert('mistakes', { user_id: me.id, category: m.category || 'egyéb', wrong: m.wrong || '', correct: m.correct || '', note: m.note || '' });
}
export const mistakeList = (userId = me.id) => Select('mistakes', { user_id: userId });

// ---------- haladas ----------
export async function progressSet(module_id, score) {
    await ProgressWrite(module_id, score);
    document.dispatchEvent(new CustomEvent('lp:progress', { detail: { module_id, score } }));
}
// pont nelkul: ujra foglalkozott vele, de a korabbi (szamito) eredmeny marad
export async function progressTouch(module_id) {
    const row = (await Select('progress', { user_id: me.id, module_id }))[0];
    if (row) await ProgressWrite(module_id, row.score);
}
// pont nelkul: ugyanannak a beadasnak pontosabb eredmenye (pl. az AI kesobb ertekelte az irast)
export const progressFix = (module_id, score) => ProgressWrite(module_id, score);
async function ProgressWrite(module_id, score) {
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
// a napi pontok (day:EEEE-HH-NN sorok) kulon listaban jonnek, ne keveredjenek a leckek koze
export const progressList = async (userId = me.id) => (await Select('progress', { user_id: userId })).filter(p => !/^(day|course):/.test(String(p.module_id)));
// nyelvtan tanfolyam: module_id = 'course:<lepes>', score = a lepes elsajatitasa szazalekban
export const courseRows = async (userId = me.id) => (await Select('progress', { user_id: userId }))
    .filter(p => String(p.module_id).startsWith('course:')).map(p => ({ id: p.module_id.slice(7), score: p.score, completed_at: p.completed_at }));
export const courseList = async (userId = me.id) => Object.fromEntries((await courseRows(userId)).map(r => [r.id, r.score]));
export async function courseSave(stepId, pct) {
    if (!me) return;
    await ProgressWrite('course:' + stepId, pct);
    document.dispatchEvent(new CustomEvent('lp:course'));
}

// ---------- napi emlekezteto (js/reminder.js, supabase/emlekezteto.sql) ----------
export async function reminderKey() {
    const { data, error } = await sb.rpc('reminder_key');
    if (error) { if (error.code === 'PGRST202') return null; throw error; } // PGRST202: az SQL meg nem futott le
    return data;
}
export async function reminderSave(sub, at, name) {
    const { error } = await sb.rpc('reminder_save', { p_endpoint: sub.endpoint, p_p256dh: sub.keys.p256dh, p_auth: sub.keys.auth,
        p_at: at, p_tz: Intl.DateTimeFormat().resolvedOptions().timeZone || 'Europe/Budapest', p_name: name });
    if (error) throw error;
}
export async function reminderRemove(endpoint) {
    const { error } = await sb.from('reminders').delete().eq('endpoint', endpoint);
    if (error) throw error;
}
export async function reminderTest(endpoint) {
    const { error } = await sb.functions.invoke(CONFIG.REMINDER_FUNCTION, { body: { endpoint } });
    if (!error) return;
    let msg = error.message;
    try { msg = (await error.context.json()).error || msg; } catch (e) { /* nincs json */ }
    throw new Error(msg);
}

// ---------- napi aktivitas (sorozat, napi cel, heti jelentes) ----------
// a progress tablaban taroljuk: module_id = 'day:2026-12-20', score = aznapi pontok. Igy nem kell uj tabla,
// es a tanar ugyanazzal a joggal latja, mint a diak tobbi haladasat.
export function localDay(d = new Date()) { const x = new Date(d); x.setMinutes(x.getMinutes() - x.getTimezoneOffset()); return x.toISOString().slice(0, 10); }
let dayCache = null;
export function dayRefresh() { dayCache = null; }     // kozben masik keszuleken is szerezhetett pontot
export async function dayBump(points) {
    if (!me || !points) return 0;
    const day = localDay();
    if (!dayCache || dayCache.day !== day || dayCache.uid !== me.id) {
        const rows = await Select('progress', { user_id: me.id, module_id: 'day:' + day });
        dayCache = { uid: me.id, day, score: rows[0] ? rows[0].score : 0 };
    }
    dayCache.score += points;
    await ProgressWrite('day:' + day, dayCache.score);
    return dayCache.score;
}
export async function dayList(userId = me.id) {
    const rows = await Select('progress', { user_id: userId });
    return rows.filter(p => String(p.module_id).startsWith('day:')).map(p => ({ day: p.module_id.slice(4), score: p.score })).sort((a, b) => a.day.localeCompare(b.day));
}

// ---------- kiosztas (tanar -> diak) ----------
export const assignmentsFor = (studentId = me.id) => Select('assignments', { student_id: studentId });
// hazi feladat: hatarido es utasitas is (ha a hazi.sql meg nem futott le, ezek nelkul menti)
export async function assignmentAdd(student_id, module_id, extra = {}) {
    const base = { student_id, module_id, assigned_by: me.id };
    const full = { ...base, ...(extra.due_at ? { due_at: extra.due_at } : {}), ...(extra.note ? { note: extra.note } : {}) };
    if (DEMO_MODE) {
        const db = DemoDb();
        const old = db.assignments.find(a => a.student_id === student_id && a.module_id === module_id);
        if (old) { Object.assign(old, full, { created_at: Now() }); DemoSave(db); return old; }
        return Insert('assignments', full);
    }
    const { data: old } = await sb.from('assignments').select('id').eq('student_id', student_id).eq('module_id', module_id).maybeSingle();
    if (old) { await Remove('assignments', old.id); }
    try { return await Insert('assignments', full); }
    catch (e) {
        if (full === base || !/due_at|note|column/i.test(e.message || '')) throw e;
        return Insert('assignments', base);
    }
}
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
// a szomagyarazatokat a bongeszo is megjegyzi, igy ugyanazt a szot nem kerdezzuk ujra (penzt sporol)
const WORD_CACHE = 'lp_word_cache_v1';
function WordCache() { try { return JSON.parse(localStorage.getItem(WORD_CACHE)) || {}; } catch (e) { return {}; } }
// Minden AI-keres (a szomagyarazat kivetelevel) bekerul az ai_requests naploba: igy a felhasznalo (es az admin)
// latja, mi fut, mi keszult el, es ha valami elakadt, miert (js/aijobs.js, #/ai-jobs oldal).
// A sort a bongeszo nyitja meg, es a szerver (hyper-processor) is lezarja, ha a bongeszo kozben eltunne.
const NO_LOG = new Set(['word', 'book_start', 'job_kick']);
// verseny kozben a tanulast segito AI-keresek nem mennek (a hatterben keszulo konyv igen)
const FAIR_OK = /^(gen_|book_|job_)/;
export async function aiCall(mode, payload, opts = {}) {
    if (aiLocked(opts.examHelp) && !FAIR_OK.test(mode)) { const err = new Error(FAIR_MSG); err.code = 'limit'; throw err; }
    const wkey = mode === 'word' ? String(payload?.word || '').trim().toLowerCase() : '';
    if (wkey) { const c = WordCache()[wkey]; if (c) return c; }
    document.dispatchEvent(new CustomEvent('lp:alive'));
    const job = !NO_LOG.has(mode) && opts.log !== false ? await jobOpen(mode, opts.title) : null;
    let res;
    try {
        res = await AiCallRaw(mode, job ? { ...payload, _job: job.id } : payload);
    } catch (e) {
        if (job) jobClose(job.id, e).catch(() => {});
        throw e;
    }
    if (job) jobClose(job.id).catch(() => {});
    if (wkey && res && res.meaning) {
        const c = WordCache(); c[wkey] = res;
        const keys = Object.keys(c); if (keys.length > 3000) keys.slice(0, keys.length - 3000).forEach(k => delete c[k]);
        try { localStorage.setItem(WORD_CACHE, JSON.stringify(c)); } catch (e) { /* tele a tarhely */ }
    }
    return res;
}

// az oldal hatterbe kerult-e a keres kozben (telefon lezarva, masik alkalmazas): ez a leggyakoribb oka a megszakadt kapcsolatnak
let hiddenAt = 0;
if (typeof document !== 'undefined') document.addEventListener('visibilitychange', () => { if (document.hidden) hiddenAt = Date.now(); });

// AI-hiba -> magyar ok es kod (a naploba es a felhasznalonak)
export const AI_ERR = {
    network: 'Megszakadt a kapcsolat a szerverrel (gyenge internet, vagy a böngésző leállította a kérést).',
    offline: 'Nincs internetkapcsolat.',
    page_hidden: 'A képernyő lezárult, vagy másik alkalmazásra/lapra váltottál, és a böngésző közben megszakította a kapcsolatot.',
    page_left: 'Elhagytad vagy bezártad az oldalt, mielőtt a válasz megjött.',
    not_deployed: 'Az AI most nem elérhető az oldalon (hibakód: AI-1).',
    old_function: 'Ez az AI-funkció még nincs bekapcsolva a szerveren (hibakód: AI-2).',
    jwt: 'Az AI most nem fogadja a kéréseket (hibakód: AI-3).',
    auth: 'Lejárt a belépésed: lépj ki és be újra.',
    timeout: 'Túl sokáig tartott, a szerver megszakította (időtúllépés).',
    relay: 'A szerver nem érte el az AI-t (átmeneti hiba).',
};
const KNOWN_CODES = new Set([...Object.keys(AI_ERR), 'limit', 'ai_error', 'overload', 'key', 'no_table', 'bad_request', 'missing']);
async function AiCallRaw(mode, payload) {
    if (DEMO_MODE) throw new Error('Bemutató módban nincs AI.');
    const started = Date.now();
    let data, error;
    try { ({ data, error } = await sb.functions.invoke(CONFIG.AI_FUNCTION, { body: { mode, ...payload } })); }
    catch (e) { error = e; }
    if (error) {
        let msg = error.message, code = '', j = null;
        const status = error.context?.status || 0;
        try { j = await error.context.json(); if (j && j.error) msg = j.error; if (j && j.code && KNOWN_CODES.has(j.code)) code = j.code; } catch (e) { /* nincs json */ }
        if (!code) {
            if (error.name === 'FunctionsFetchError' || /fetch|network|load failed/i.test(String(error.message)) && !status) code = !navigator.onLine ? 'offline' : hiddenAt >= started ? 'page_hidden' : 'network';
            else if (error.name === 'FunctionsRelayError') code = 'relay';
            else if (status === 404) code = 'not_deployed';
            else if (status === 401) code = /jwt/i.test(msg) ? 'jwt' : 'auth';
            else if (status === 429) code = 'limit';
            else if (status === 400 && /ismeretlen/i.test(msg)) code = 'old_function';
            else if (status === 504 || status === 546 || /timeout|worker_limit|wall ?clock/i.test(msg)) code = 'timeout';
            else code = 'ai_error';
        }
        if (AI_ERR[code] && !(j && j.error && code !== 'old_function')) msg = AI_ERR[code];
        const err = new Error(msg);
        err.code = code; err.status = status;
        throw err;
    }
    if (data && data.error) { const err = new Error(data.error); err.code = data.code || 'ai_error'; throw err; }
    return data;
}

// ---------- AI-kerelmek naploja (ai_requests, supabase/ai-kerelmek.sql) ----------
// ha a tabla meg nincs letrehozva, a bongeszoben (localStorage) vezetjuk, hogy a sajat kereseid akkor is latsszanak
const JOB_LOCAL = 'lp_ai_jobs_v1';
let jobTable = DEMO_MODE ? false : null; // null = meg nem tudjuk, false = nincs tabla
function JobsLocal() { try { return JSON.parse(localStorage.getItem(JOB_LOCAL)) || []; } catch (e) { return []; } }
function JobsLocalSave(a) { try { localStorage.setItem(JOB_LOCAL, JSON.stringify(a.slice(0, 80))); } catch (e) { /* */ } }
const NoTable = (error) => error && (error.code === '42P01' || error.code === 'PGRST205' || /ai_requests/.test(error.message || ''));
export function jobTableMissing() { return jobTable === false && !DEMO_MODE; }
export async function jobOpen(kind, title = '', extra = {}) {
    if (!me) return null;
    const row = { id: Uid(), user_id: me.id, kind, title, status: 'running', progress: 0, total: 0, page: location.hash || '#/', ...extra };
    if (jobTable !== false) {
        const { error } = await sb.from('ai_requests').insert(row);
        if (!error) { jobTable = true; return row; }
        if (NoTable(error)) jobTable = false; else return null;
    }
    const a = JobsLocal(); a.unshift({ ...row, created_at: Now(), updated_at: Now() }); JobsLocalSave(a);
    return row;
}
export async function jobClose(id, err) {
    const patch = err
        ? { status: 'failed', error: String(err.message || err), error_code: err.code || 'ai_error' }
        : { status: 'done', error: null, error_code: null };
    patch.updated_at = Now(); patch.finished_at = Now();
    if (jobTable) { await sb.from('ai_requests').update(patch).eq('id', id).eq('status', 'running'); return; }
    const a = JobsLocal(); const j = a.find(x => x.id === id); if (j && j.status === 'running') Object.assign(j, patch); JobsLocalSave(a);
}
// all = mindenkie (csak az adminnak)
export async function jobList({ all = false, limit = 150 } = {}) {
    if (jobTable !== false && !DEMO_MODE) {
        let q = sb.from('ai_requests').select('*').order('created_at', { ascending: false }).limit(limit);
        if (!all || me.role !== 'admin') q = q.eq('user_id', me.id);
        const { data, error } = await q;
        if (!error) { jobTable = true; return data; }
        if (!NoTable(error)) throw error;
        jobTable = false;
    }
    return JobsLocal().filter(j => j.user_id === me.id);
}
export async function jobGet(id) {
    if (jobTable === false || DEMO_MODE) return JobsLocal().find(j => j.id === id) || null;
    const { data, error } = await sb.from('ai_requests').select('*').eq('id', id).maybeSingle();
    if (error) throw error;
    return data;
}
// a konyvekhez tartozo legutobbi kerelmek (a Konyvtar "Felbemaradt konyveid" soranak)
export async function jobsForRefs(ids) {
    if (!ids.length || jobTable === false || DEMO_MODE) return [];
    const { data, error } = await sb.from('ai_requests').select('*').in('ref_id', ids.map(String)).order('created_at', { ascending: false }).limit(200);
    if (error) { if (NoTable(error)) jobTable = false; return []; }
    return data;
}
export async function jobRemove(id) {
    if (jobTable === false || DEMO_MODE) { JobsLocalSave(JobsLocal().filter(j => j.id !== id)); return; }
    const { error } = await sb.from('ai_requests').delete().eq('id', id);
    if (error) throw error;
}

// ---------- orafoglalas ----------
// a tanar meghirdeti az idopontjait, a diak lefoglal egyet; a naptar a slots_list fuggvenyen at jon,
// igy mas diakok neve rejtve marad, csak az latszik, hogy foglalt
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
    const all = await usersList();
    return all.filter(u => u.role === 'teacher' || u.role === 'admin');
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

// ---------- kozos feladatbank (AI-val generalt olvasmanyok, levelfeladatok, vizsgafeladatok) ----------
function DemoContent(db) { if (!db.content) db.content = []; return db.content; }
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
// ---------- forum (supabase/forum.sql): minden a szerver fuggvenyein at megy ----------
export async function forumCall(fn, args = {}) {
    if (DEMO_MODE || !sb) throw new Error('Bemutató módban nincs fórum.');
    const { data, error } = await sb.rpc(fn, args);
    if (!error) return data ?? (fn === 'forum_topic' ? null : true);
    if (error.code === 'PGRST202') throw Object.assign(new Error('A fórum még nincs beállítva.'), { code: 'not_deployed' });
    if (error.code === 'P0001') throw new Error(error.message);
    throw new Error('Nem sikerült elérni a fórumot. Nézd meg, van-e internet, és próbáld újra.');
}
const NoFn = error => error.code === 'PGRST202' || /schema cache|does not exist/i.test(error.message || '');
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

// ---------- oldal-beallitasok: menupontok lathatosaga, AI-korlatok (Admin > Beallitasok) ----------
// app_settings (egy sor) + user_settings (felhasznalonkenti felulbiralas). Ha a tabla meg nincs letrehozva, ures beallitas.
let settingsCache = null; // { uid, app, mine }
export async function loadSettings(force = false) {
    const uid = me?.id || '';
    if (!force && settingsCache && settingsCache.uid === uid) return settingsCache;
    let app = {}, mine = {};
    if (DEMO_MODE) { const db = DemoDb(); app = db.app_settings || {}; mine = (db.user_settings || {})[uid] || {}; }
    else if (uid) {
        const [a, m] = await Promise.all([
            sb.from('app_settings').select('data').eq('id', 1).maybeSingle(),
            sb.from('user_settings').select('*').eq('user_id', uid).maybeSingle(),
        ]);
        app = a.data?.data || {}; mine = m.data || {};
    }
    settingsCache = { uid, app, mine };
    return settingsCache;
}
export function settingsNow() { return settingsCache || { app: {}, mine: {} }; }
export async function appSettingsSave(data) {
    if (DEMO_MODE) {
        const db = DemoDb(); const old = db.app_settings || {};
        const changed = [...new Set([...Object.keys(old), ...Object.keys(data)])].filter(k => JSON.stringify(old[k]) !== JSON.stringify(data[k]));
        db.app_settings = data; DemoSave(db);
        if (changed.length) logEvent('beallitas', 'Beállítás módosítva: ' + changed.map(k => SET_HU[k] || k).join(', '), 'Admin › Beállítások');
    }
    else {
        const { error } = await sb.from('app_settings').update({ data, updated_at: new Date().toISOString() }).eq('id', 1);
        if (error) { logFail('beallitas', 'Beállítás mentése nem sikerült', 'Admin › Beállítások', error); throw error; }
    }
    settingsCache = null;
}
export async function appSettingsGet() {
    if (DEMO_MODE) return DemoDb().app_settings || null;
    const { data, error } = await sb.from('app_settings').select('data').eq('id', 1).maybeSingle();
    if (error) throw error;
    return data ? data.data : null;
}
export async function userSettingsList() {
    if (DEMO_MODE) { const us = DemoDb().user_settings || {}; return Object.entries(us).map(([user_id, v]) => ({ user_id, ai: {}, modules: {}, ...v })); }
    const { data, error } = await sb.from('user_settings').select('*');
    if (error) throw error;
    return data;
}
// plan: csomag azonosito; undefined = nem nyulunk hozza (igy a csomagok.sql nelkul is mukodik), null = alapertelmezett csomag
export async function userSettingsSave(user_id, ai, modules, plan) {
    const empty = !Object.keys(ai || {}).length && !Object.keys(modules || {}).length && !plan;
    if (DEMO_MODE) {
        const db = DemoDb(); db.user_settings = db.user_settings || {};
        if (empty) delete db.user_settings[user_id]; else db.user_settings[user_id] = { ai: ai || {}, modules: modules || {}, plan: plan || null };
        DemoSave(db);
    } else if (empty) {
        const { error } = await sb.from('user_settings').delete().eq('user_id', user_id);
        if (error) throw error;
    } else {
        const row = { user_id, ai: ai || {}, modules: modules || {} };
        if (plan !== undefined) row.plan = plan || null;
        const { error } = await sb.from('user_settings').upsert(row);
        if (error && /plan/.test(error.message || '')) throw new Error('A csomagok még nincsenek bekapcsolva. Szólj az oldal fejlesztőjének (hibakód: DB-csomagok).');
        if (error) throw error;
    }
    settingsCache = null;
}
// AI-hasznalat az utolso n napban (admin mindenkiet latja)
export async function aiUsageList(days = 31) {
    const from = new Date(Date.now() - days * 864e5).toISOString().slice(0, 10);
    if (DEMO_MODE) return (DemoDb().ai_usage || []).filter(r => r.day >= from);
    const { data, error } = await sb.from('ai_usage').select('*').gte('day', from).order('day', { ascending: false }).limit(5000);
    if (error) throw error;
    return data;
}

// ---------- heti jelentes e-mailben (report_contacts tabla, supabase/heti-email.sql) ----------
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

// ---------- tevekenysegnaplo (activity_log tabla, supabase/naplo.sql; Admin > Tevekenysegnaplo, #/log) ----------
// A beallitasok, szerepkorok es tartalmak valtozasat az adatbazis triggerei irjak be; a bongeszo a belepest,
// kilepest, a mentesi hibakat es a felbehagyott modositasokat jelenti. A naplozas hibaja soha nem akasztja meg a munkat.
const SET_HU = { ai: 'AI-keretek', modules: 'menüpontok láthatósága', plans: 'előfizetési csomagok', default_plan: 'alapértelmezett csomag', autogen: 'automatikus tartalomgyártás', content: 'tanári anyagok jóváhagyása', idle: 'automatikus kiléptetés' };
let logTable = null; // false = a naplo.sql meg nincs lefuttatva
export async function logEvent(area, action, target = '', { ok = true, error = null, details = {} } = {}) {
    try {
        const page = location.hash || '#/';
        if (DEMO_MODE) {
            if (!me) return;
            const db = DemoDb(); db.activity = db.activity || [];
            db.activity.unshift({ id: Uid(), at: Now(), user_id: me.id, user_name: me.full_name || me.email, area, action, target, ok, error, page, details });
            db.activity.length = Math.min(db.activity.length, 2000);
            DemoSave(db); return;
        }
        if (!sb || logTable === false) return;
        const { error: e } = await sb.rpc('log_event', { p_area: area, p_action: action, p_target: String(target || ''), p_ok: ok, p_error: error, p_page: page, p_details: details || {} });
        if (e && /log_event|function/i.test(e.message || '')) logTable = false;
    } catch (e) { /* a naplo hibaja nem akaszthatja meg a munkat */ }
}
export function logFail(area, action, target, err, details = {}) {
    return logEvent(area, action, target, { ok: false, error: String(err?.message || err || 'ismeretlen hiba').slice(0, 500), details });
}
// naponta egyszer: megnyitotta az oldalt (mar belepve)
function DailyOpen() {
    try {
        const k = localDay() + ':' + me.id;
        if (localStorage.getItem('lp_log_open') === k) return;
        localStorage.setItem('lp_log_open', k);
        logEvent('belepes', 'Megnyitotta az oldalt', me.email || '');
    } catch (e) { /* */ }
}
// admin: naplosorok az utolso n napbol; null = a tabla meg nincs letrehozva
export async function activityList({ days = 7, limit = 1000 } = {}) {
    const since = new Date(Date.now() - days * 864e5).toISOString();
    if (DEMO_MODE) return (DemoDb().activity || []).filter(r => r.at >= since).slice(0, limit);
    const { data, error } = await sb.from('activity_log').select('*').gte('at', since).order('at', { ascending: false }).limit(limit);
    if (error) { if (/activity_log|relation|schema cache/i.test(error.message || '')) return null; throw error; }
    return data;
}
// beallitas egy reszenek mentese: frissen beolvassa, es csak a megadott kulcsokat irja felul
// (igy ha ket admin egyszerre ment kulonbozo reszeket, nem irjak felul egymaset)
export async function appSettingsPatch(patch, defaults = {}) {
    let fresh = null;
    try { fresh = await appSettingsGet(); } catch (e) { fresh = null; }
    const data = { ...defaults, ...(fresh || {}), ...patch };
    await appSettingsSave(data);
    return data;
}

// ---------- szerkesztesi zar (Modositas gomb, js/modify.js; edit_locks tabla, supabase/naplo.sql) ----------
// Valasz: { ok, until } vagy { ok: false, user_name, since, until }. Ha a tabla meg nincs, mindig sikerul (zar nelkul).
let lockTable = null;
export async function lockTake(resource, label = '', minutes = 10) {
    const until = () => new Date(Date.now() + minutes * 60e3).toISOString();
    if (DEMO_MODE) {
        const db = DemoDb(); db.locks = db.locks || {};
        const l = db.locks[resource];
        if (l && l.user_id !== me.id && Date.parse(l.until) > Date.now()) return { ok: false, user_name: l.user_name, since: l.since, until: l.until };
        const mine = l && l.user_id === me.id && Date.parse(l.until) > Date.now();
        db.locks[resource] = { user_id: me.id, user_name: me.full_name || me.email, since: mine ? l.since : Now(), until: until() };
        DemoSave(db);
        if (!mine) logEvent('szerkesztes', 'Módosítás megkezdve', label || resource);
        return { ok: true, until: db.locks[resource].until };
    }
    if (lockTable === false) return { ok: true, until: until(), nolock: true };
    const { data, error } = await sb.rpc('lock_take', { p_resource: resource, p_label: label, p_minutes: minutes });
    if (error) {
        if (/lock_take|function|schema cache/i.test(error.message || '')) { lockTable = false; return { ok: true, until: until(), nolock: true }; }
        throw error;
    }
    return data;
}
export async function lockRelease(resource, how = 'save', label = '') {
    try {
        if (DEMO_MODE) {
            const db = DemoDb(); db.locks = db.locks || {};
            if (db.locks[resource]?.user_id === me?.id) delete db.locks[resource];
            DemoSave(db);
            const msg = { save: 'Módosítás mentve', cancel: 'Módosítás elvetve (Mégse)', expired: 'Módosítás lejárt, mentés nélkül' }[how] || 'Módosítás félbehagyva (elnavigált, mentés nélkül)';
            logEvent('szerkesztes', msg, label || resource, { ok: how === 'save' || how === 'cancel' });
            return;
        }
        if (lockTable === false || !sb) return;
        await sb.rpc('lock_release', { p_resource: resource, p_how: how, p_label: label });
    } catch (e) { /* lejar magatol */ }
}

// ---------- sajat hangfelvetelek a hangos magyarazathoz (Supabase Storage, „hang” tarolo) ----------
// Fajlnev: <lepes>/<mondat-azonosito>.<webm|m4a>; a mondat-azonosito a mondat szovegebol jon, igy ha a szoveg valtozik, a regi felvetel nem szol rossz helyen.
const VOICE_BUCKET = 'hang';
const demoVoice = new Map(); // bemutato modban csak erre a munkamenetre
export async function voiceList(stepId) {
    const out = new Map();
    if (DEMO_MODE) { demoVoice.forEach((v, k) => { if (k.startsWith(stepId + '/')) out.set(k.split('/')[1].split('.')[0], { name: k, url: v.url }); }); return out; }
    const { data, error } = await sb.storage.from(VOICE_BUCKET).list(stepId, { limit: 1000 });
    if (error) throw error;
    (data || []).forEach(f => {
        if (!f.name || f.name.startsWith('.')) return;
        const { data: u } = sb.storage.from(VOICE_BUCKET).getPublicUrl(`${stepId}/${f.name}`);
        out.set(f.name.split('.')[0], { name: `${stepId}/${f.name}`, url: u.publicUrl + '?v=' + encodeURIComponent(f.updated_at || '') });
    });
    return out;
}
export async function voiceSave(stepId, key, blob) {
    const ext = /mp4|m4a|aac/.test(blob.type) ? 'm4a' : 'webm';
    const name = `${stepId}/${key}.${ext}`;
    if (DEMO_MODE) { demoVoice.set(name, { url: URL.createObjectURL(blob) }); return; }
    const other = `${stepId}/${key}.${ext === 'm4a' ? 'webm' : 'm4a'}`;
    await sb.storage.from(VOICE_BUCKET).remove([other]).catch(() => {});
    const { error } = await sb.storage.from(VOICE_BUCKET).upload(name, blob, { upsert: true, contentType: blob.type || 'audio/webm', cacheControl: '3600' });
    if (error) { logFail('tartalom', 'Hangfelvétel mentése nem sikerült', name, error); throw error; }
}
export async function voiceRemove(name) {
    if (DEMO_MODE) { demoVoice.delete(name); return; }
    const { error } = await sb.storage.from(VOICE_BUCKET).remove([name]);
    if (error) throw error;
}
