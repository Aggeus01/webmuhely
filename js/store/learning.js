// A tanulas adatai: szoszedet, hibak, haladas, napi pontok, hazi feladat, irasok.

import { DEMO_MODE } from '../config.js';
import { me, Select, Insert, Now, Update, Remove, DemoDb, Uid, DemoSave, sb } from './core.js';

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
