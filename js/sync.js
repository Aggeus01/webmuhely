// Folytatas masik keszuleken: ami eddig csak ebben a bongeszoben volt meg (lecke allasa, konyv oldala, szokartyak,
// felbehagyott vizsga, piszkozat), az a kozos adatbazisba is felkerul (user_state tabla, supabase/folytatas.sql).
// A kepernyok tovabbra is a localStorage-ot hasznaljak: ez a modul figyeli a valtozast, feltolti, es behozza a masik keszulek munkajat.
//  - belepeskor es visszatereskor letolt, kozben par masodpercenkent feltolt
//  - ha ket keszuleken is valtozott valami, mezonkent olvasztja ossze (OSSZE), az egyben ertelmes allapotnal a kesobbi nyer (EGYBEN)
//  - ha a tabla meg nem letezik, vagy nincs net, minden a regi modon, ezen a keszuleken marad
import * as store from './store.js';
import { rememberScreen } from './resume.js';

const META = 'lp_sync', HOL = 'lp_hol', STASH = 'lp_stash_';
const OSSZE = 1, EGYBEN = 2;
// [kulcs, mod, melyik kepernyo mutatja]; az {u} a belepett felhasznalo azonositoja
const KULCS = [
    [/^lp_course_v1_{u}$/, OSSZE, /^\/(course|$)/], [/^lp_eq_v1_{u}$/, OSSZE], [/^lp_book_.+/, OSSZE, /^\/book\//],
    [/^lp_vocab_srs#.+/, OSSZE, /^\/(vocab|ismetles|t\/szavak)/], [/^lp_(gram|drill|pron)_stats$/, OSSZE], [/^lp_err_fix$/, OSSZE, /^\/errors/], [/^lp_quick_v1_{u}$/, OSSZE], [/^lp_examfit_{u}$/, EGYBEN, /^\/which/],
    [/^lp_(teach|phrase_notes|oral_results|letters_best|stress_best|reels_seen|reels_liked|selfpack)$/, OSSZE],
    [/^lp_blocks_(best|seen)_{u}$/, OSSZE], [/^lp_blocks_game_{u}$/, EGYBEN, /^\/blocks/], [/^lp_run_{u}_.+/, EGYBEN],
    [/^lp_escape_(best_)?{u}_.+/, EGYBEN, /^\/escape/], [/^lp_aiteacher_{u}_.+/, EGYBEN],
    [/^lp_exam_(?!x-ai$).+/, EGYBEN, /^\/exam\//], [/^lp_simrun$/, EGYBEN, /^\/sim/], [/^lp_(sim|first)_x-.+/, EGYBEN],
    [/^lp_(essay_state|placement|placement_asked|mirror_hist|day_kinds|biztato|biztato_ai|target_level|vocab_lv|method_seen|teacher_lang|teacher_subs|teacher_step|talk_rate)$/, EGYBEN],
    [/^lp_draft_.+/, EGYBEN, /^\/m\//], [/^lp_journal_draft_.+/, EGYBEN, /^\/journal/], [/^lp_hol$/, EGYBEN],
    [/^lp_letterkit_{u}$/, OSSZE], [/^lp_wordpath_{u}$/, OSSZE],      // wordpath: napi szoszam, honnan indul (js/wordpath.js)
    [/^lp_weakgram_{u}$/, OSSZE],    // melyik nyelvtan ment nehezen (js/weakgrammar.js)
    [/^lp_recent_{u}$/, OSSZE],      // reszenkent az utolso kepernyo, a kezdolap kartyajahoz
    [/^lp_places_{u}$/, OSSZE],      // felbehagyott magyarazatok es gyakorlo korok (js/resume.js)
    [/^lp_oral_pending_{u}$/, EGYBEN],      // befejezett, de meg nem ertekelt szobeli (js/views/oral.js)
];
// a melyebben levo mezok kulon olvadnak ossze (a lecke lepesei)
const BENT = { lp_course_v1: 'steps', lp_quick_v1: 'parts' };
const SRS = 'lp_vocab_srs', MAX = 500000;

const Json = (s) => { try { return JSON.parse(s); } catch (e) { return null; } };
const Obj = (x) => x && typeof x === 'object' && !Array.isArray(x);
function Hash(s) { let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) | 0; return (h >>> 0).toString(36) + s.length.toString(36); }
const Put = (k, v) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); return true; } catch (e) { return false; } };

let uid = null, rules = [], meta = null, off = false, raw = {}, changedAt = {}, pulling = null, pushing = false, seenAt = 0, lastPull = 0;
const Rule = (k) => rules.find(r => r[0].test(k));
const SaveMeta = () => Put(META, JSON.stringify(meta));

// ---------- a helyi tar ----------
// a szokartyak egyetlen nagy kulcsban vannak: temankent kulon sorba kerulnek, hogy egy kartya miatt ne menjen fel minden
function Locals() {
    const out = {};
    for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k === SRS) {
            const s = localStorage.getItem(k);
            if (raw[SRS]?.s !== s) {
                const all = Json(s) || {}, t = {};
                for (const [w, v] of Object.entries(all)) (t[SRS + '#' + w.split(':')[0]] ||= {})[w] = v;
                raw[SRS] = { s, t: Object.fromEntries(Object.entries(t).map(([n, v]) => [n, JSON.stringify(v)])) };
            }
            Object.assign(out, raw[SRS].t);
        } else if (Rule(k)) out[k] = localStorage.getItem(k);
    }
    return out;
}
function PutLocal(k, v) {
    if (!k.startsWith(SRS + '#')) return Put(k, v);
    const all = Json(localStorage.getItem(SRS)) || {}, t = k.slice(SRS.length + 1) + ':';
    for (const w of Object.keys(all)) if (w.startsWith(t)) delete all[w];
    return Put(SRS, JSON.stringify(Object.assign(all, Json(v) || {})));
}

// ---------- osszeolvasztas ----------
const Split = (k, o) => {
    const deep = Object.entries(BENT).find(([p]) => k.startsWith(p))?.[1], f = {};
    for (const [n, v] of Object.entries(o)) if (n === deep && Obj(v)) for (const [m, w] of Object.entries(v)) f[n + '\u0000' + m] = w; else f[n] = v;
    return f;
};
const Join = (f) => {
    const o = {};
    for (const [n, v] of Object.entries(f)) { const [a, b] = n.split('\u0000'); if (b === undefined) o[a] = v; else (o[a] ||= {})[b] = v; }
    return o;
};
// az utoljara egyeztetett allapot lenyomata: ebbol latszik, melyik oldalon valtozott valami
const Print = (k, v, mode) => {
    const o = mode === OSSZE && v != null ? Json(v) : null;
    return Obj(o) ? Object.fromEntries(Object.entries(Split(k, o)).map(([n, x]) => [n, Hash(JSON.stringify(x))])) : v == null ? null : Hash(v);
};
const Same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

function Merge(k, mode, mine, theirs, base, theirTime) {
    if ((mine ?? null) === theirs) return theirs;
    if (base !== undefined && Same(Print(k, theirs, mode), base)) return mine ?? null;      // ott nem valtozott semmi (a sajat feltoltesunk jott vissza)
    if (mine === undefined || Same(Print(k, mine, mode), base)) return theirs;      // itt nem valtozott semmi
    const a = Json(mine), b = theirs == null ? null : Json(theirs);
    if (mode === OSSZE && Obj(a) && Obj(b)) {
        const was = Obj(base) ? base : {}, x = Split(k, a), y = Split(k, b), out = { ...y };
        for (const n of Object.keys({ ...x, ...was })) {
            const now = n in x ? Hash(JSON.stringify(x[n])) : null;
            if (now === (was[n] ?? null)) continue;
            if (n in x) { if (was[n] !== undefined || !(n in y)) out[n] = x[n]; } else delete out[n];
        }
        return JSON.stringify(Join(out));
    }
    // mindket helyen valtozott: a kesobbi marad; ha itt sose volt egyeztetve, a kozos tar az igaz
    return base === undefined || (changedAt[k] || 0) < theirTime ? theirs : mine;
}

// ---------- letoltes ----------
async function Pull() {
    if (!uid || off || !navigator.onLine) return [];
    const me = uid, rows = await store.stateList(meta.since);
    if (me !== uid) return [];
    lastPull = Date.now();
    if (!rows) { off = true; return []; }
    Notice();
    const now = Locals(), hit = [];
    for (const r of rows) {
        const rule = Rule(r.key);
        if (r.updated_at > meta.since) meta.since = r.updated_at;
        if (!rule) continue;
        const out = Merge(r.key, rule[1], now[r.key], r.value, meta.k[r.key], Date.parse(r.updated_at));
        const had = now[r.key] ?? null;
        if (out !== had && !PutLocal(r.key, out)) continue;
        if (out !== had) hit.push(r.key);
        meta.k[r.key] = Print(r.key, r.value, rule[1]);
        if (out === r.value) delete changedAt[r.key];
    }
    if (rows.length) { SaveMeta(); Remember(); }
    return hit;
}
// mi valtozott ezen a keszuleken a legutobbi nezes ota, es mikor
let last = {};
function Remember() { last = Locals(); }
function Notice() {
    const now = Locals();
    for (const k of Object.keys({ ...now, ...last })) if (now[k] !== last[k]) changedAt[k] = Date.now();
    last = now;
    return now;
}

// ---------- feltoltes ----------
async function Push() {
    if (!uid || off || pushing || !meta || !navigator.onLine) return;
    const now = Notice(), rows = [];
    for (const k of Object.keys({ ...now, ...meta.k })) {
        const rule = Rule(k);
        if (!rule || (now[k] || '').length > MAX) continue;
        const p = Print(k, now[k], rule[1]);
        if (!Same(p, meta.k[k] ?? null)) rows.push({ key: k, value: now[k] ?? null, p });
    }
    if (!rows.length) return;
    pushing = true;
    const me = uid;
    try {
        for (let i = 0; i < rows.length; i += 40) {
            const part = rows.slice(i, i + 40);
            if (!await store.stateSave(part.map(({ key, value }) => ({ key, value })))) { off = true; return; }
            if (me !== uid) return;
            for (const r of part) { meta.k[r.key] = r.p; if (last[r.key] === (r.value ?? undefined)) delete changedAt[r.key]; }
            SaveMeta();
        }
    } catch (e) { /* halozati hiba: a kovetkezo korben ujra */ } finally { pushing = false; }
}

export const syncPush = Push;

// ---------- frissites, ha a masik keszuleken haladt ----------
function Refresh(hit) {
    if (!hit.length) return;
    document.dispatchEvent(new CustomEvent('lp:synced', { detail: hit }));
    const path = (location.hash.replace(/^#/, '') || '/').split('?')[0], el = document.activeElement;
    if (el?.matches?.('textarea, input:not([type=checkbox]):not([type=radio])') && el.value) return;    // gepeles kozben nem rajzolunk ujra
    if (hit.some(k => Rule(k)?.[2]?.test(path)) || path === '/') window.dispatchEvent(new HashChangeEvent('hashchange'));
}
const Cycle = () => (pulling ||= (async () => { try { const hit = await Pull(); store.dayRefresh(); Refresh(hit); await Push(); } catch (e) { /* kesobb ujra */ } finally { pulling = null; } })());

// ---------- belepes, kilepes ----------
function Stash(owner) {
    // mas lepett be ezen a keszuleken: az elozo tanulo felbehagyott dolgai felre kerulnek, nem keverednek
    const keep = {};
    for (const k of Object.keys(localStorage)) if (k === SRS || (Rule(k) && !k.includes(uid))) { keep[k] = localStorage.getItem(k); localStorage.removeItem(k); }
    if (owner && Object.keys(keep).length) Put(STASH + owner, JSON.stringify(keep));
    const mine = Json(localStorage.getItem(STASH + uid)) || {};
    localStorage.removeItem(STASH + uid);
    for (const [k, v] of Object.entries(mine)) Put(k, v);
}
async function syncStart(user) {
    if (store.isDemo()) return;
    uid = user?.id || null;
    if (!uid) return;
    rules = KULCS.map(r => [new RegExp(r[0].source.replace('{u}', uid)), r[1], r[2]]);
    const m = Json(localStorage.getItem(META)), before = m?.uid || Json(localStorage.getItem('lp_idle'))?.uid;
    if (before && before !== uid) Stash(before);
    meta = m?.uid === uid ? m : { uid, since: '', k: {}, dev: m?.dev || Math.random().toString(36).slice(2, 10) };
    off = false; raw = {}; changedAt = {};
    Remember();
    // ami az oldal bezarasa elott mar nem ment fel, az is helyi valtozas
    for (const k of Object.keys(last)) if (meta.k[k] !== undefined && !Same(Print(k, last[k], Rule(k)[1]), meta.k[k])) changedAt[k] = m?.at || 0;
    // lassu neten nem varatjuk a belepest: a tobbi hatterben jon meg
    const first = Pull().catch(() => []);
    let late = false;
    await Promise.race([first, new Promise(r => setTimeout(() => { late = true; r(); }, 2500))]);
    first.then(hit => { if (late) Refresh(hit); Push(); });
}
store.onProfile(syncStart);

// ---------- hol tartott ----------
const HELY = /^\/(course|book|exam|m|vocab|escape|kartya|travel|phrases|summary|letterkit|quick|hm|gram|drill|listening|speak|phrasal|base)\/.+|^\/(summary|letterkit|gram|drill|blocks|letters|listening|speak|essay|sim|journal|base|phrasal|verbs|hm|reels|oral|pron|reading|selfpack)$/;
// a Nyelvtan roviden cimsora cellarol cellara valtozik, a helyet ott a js/resume.js tudja
const Screen = (hash) => hash.replace(/^#\/summary\/.*/, '#/summary');
// a kepernyo cime, a mellette allo szamlalo (.badge) nelkul
function ScreenTitle() {
    const root = document.getElementById('lp_main'), round = root?.querySelector('.lp-qk-play');
    if (round) return round.getAttribute('aria-label');
    const title = root?.querySelector('h1, h2, .lp-section-title, h3')?.cloneNode(true);
    title?.querySelectorAll('.badge').forEach(b => b.remove());
    return (title?.textContent || '').replace(/^\p{Extended_Pictographic}\uFE0F?/u, '').replace(/\s+/g, ' ').trim();
}
let holTimer = 0;
function Place() {
    clearTimeout(holTimer);
    const h = Screen(location.hash);
    if (!store.currentUser() || !HELY.test(h.replace(/^#/, '').split('?')[0])) return;
    // csak ahol tenyleg idozik
    holTimer = setTimeout(() => {
        if (Screen(location.hash) !== h) return;
        const t = ScreenTitle();
        const place = { h, t: t.slice(0, 60), at: Date.now(), dev: meta?.dev };
        Put(HOL, JSON.stringify(place));
        rememberScreen(place);
    }, 6000);
}
// a masik keszuleken utoljara megnyitott kepernyo, ha azota itt nem tanult tovabb: { h, t, at } vagy null
export function placeElsewhere() {
    const p = Json(localStorage.getItem(HOL));
    return uid && p && meta && p.dev !== meta.dev && /^#\//.test(p.h) && Date.now() - p.at < 7 * 864e5 && p.at > (meta.skip || 0) ? p : null;
}
export function placeDone() { if (meta) { meta.skip = Date.now(); SaveMeta(); } }

window.addEventListener('hashchange', Place);
document.addEventListener('lp:auth-changed', () => { if (!store.currentUser()) uid = null; });
setTimeout(Place, 1500);

// ---------- idozites ----------
const Alive = () => { const now = Date.now(), away = now - seenAt; seenAt = now; if (away > 45e3 && now - lastPull > 15e3) Cycle(); };
for (const e of ['pointerdown', 'keydown']) document.addEventListener(e, Alive, { capture: true, passive: true });
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (meta && uid) { meta.at = Date.now(); SaveMeta(); } Push(); } else if (uid) { seenAt = Date.now(); Cycle(); } });
window.addEventListener('pagehide', () => { Push(); });
window.addEventListener('online', () => { if (uid) Cycle(); });
setInterval(() => { if (!document.hidden) Push(); }, 4000);
// nyitva hagyott lap: percenkent megnezi, haladt-e kozben a masik keszuleken
setInterval(() => { if (!document.hidden && uid && Date.now() - seenAt < 30 * 60e3 && Date.now() - seenAt > 20e3) Cycle(); }, 60e3);
