// AI-keresek es a naplojuk.

import { DEMO_MODE, CONFIG } from '../config.js';
import { aiLocked, FAIR_MSG } from '../fairplay.js';
import { readJson, writeJson } from '../util.js';
import { sb, me, Uid, Now } from './core.js';

// ---------- AI ----------
// a szomagyarazatokat a bongeszo is megjegyzi, igy ugyanazt a szot nem kerdezzuk ujra (penzt sporol)
const WORD_CACHE = 'lp_word_cache_v1';
const WordCache = () => readJson(WORD_CACHE) || {};
// Minden AI-keres (a szomagyarazat kivetelevel) bekerul az ai_requests naploba: igy a felhasznalo (es az admin)
// latja, mi fut, mi keszult el, es ha valami elakadt, miert (js/aijobs.js, #/ai-jobs oldal).
// A sort a bongeszo nyitja meg, es a szerver (hyper-processor) is lezarja, ha a bongeszo kozben eltunne.
const NO_LOG = new Set(['word', 'book_start', 'job_kick']);
// verseny kozben a tanulast segito AI-keresek nem mennek (a hatterben keszulo konyv igen)
const FAIR_OK = /^(gen_|book_|job_)/;
export async function aiCall(mode, payload, opts = {}) {
    if (aiLocked(opts.examHelp) && !FAIR_OK.test(mode)) { const err = new Error(FAIR_MSG); err.code = 'limit'; throw err; }
    const wkey = mode === 'word' ? (payload?.lang === 'en' ? 'en:' : '') + String(payload?.word || '').trim().toLowerCase() : '';     // az angol magyarazat kulon szo a tarban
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
    if (wkey && res && (payload.lang === 'en' ? res.explain : res.meaning)) {
        const c = WordCache(); c[wkey] = res;
        const keys = Object.keys(c); if (keys.length > 3000) keys.slice(0, keys.length - 3000).forEach(k => delete c[k]);
        writeJson(WORD_CACHE, c);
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
const JobsLocal = () => readJson(JOB_LOCAL) || [];
const JobsLocalSave = (jobs) => writeJson(JOB_LOCAL, jobs.slice(0, 80));
const NoTable = (error) => error && (error.code === '42P01' || error.code === 'PGRST205' || /ai_requests/.test(error.message || ''));
export function jobTableMissing() { return jobTable === false && !DEMO_MODE; }
async function jobOpen(kind, title = '', extra = {}) {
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
async function jobClose(id, err) {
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
