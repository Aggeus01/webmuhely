// Automatikus kileptetesnel (js/idle.js): hol tartott a felhasznalo, es mit gepelt be, amit meg nem mentett el.
// Csak ezen a bongeszolapon marad meg (sessionStorage), es csak ugyanaz a felhasznalo kapja vissza.
// A Kapcsolat es a forum szoveget lapozaskor es ujratolteskor is megorzi (initDrafts); a tobbi iras sajat piszkozatot ment.
const KEY = 'lp_unsaved';           // { uid, hash, fields: { mezo: ertek } }
const RESTORE_MS = 6000;            // az oldal betoltesere legfeljebb ennyit varunk

const Main = () => document.getElementById('lp_main');
// minden mezonek sajat nev: azonosito vagy nev, es hogy hanyadik ilyen a lapon
function namedFields() {
    const seen = {}, all = {};
    for (const el of Main()?.querySelectorAll('textarea, select, input') || []) {
        if (/^(password|file|hidden|checkbox|radio)$/.test(el.type)) continue;
        const name = `${el.tagName}:${el.id || el.name}`;
        seen[name] = (seen[name] || 0) + 1;
        all[`${name}:${seen[name]}`] = el;
    }
    return all;
}
const isChanged = (el) => el.tagName === 'SELECT' ? ![...el.options].every(o => o.selected === o.defaultSelected) : el.value !== el.defaultValue;

// van-e barhol (az AI segito mezojeben is) meg el nem kuldott szoveg vagy nyitott szerkesztes
export function hasUnsaved() {
    if (document.querySelector('.lp-editing') || document.getElementById('ai_input')?.value.trim()) return true;
    return Object.values(namedFields()).some(el => !el.disabled && isChanged(el));
}

// a begepelt mezok, ha van koztuk hosszabb iras
function writtenFields() {
    const changed = Object.entries(namedFields()).filter(([, el]) => !el.disabled && isChanged(el));
    // rovid valaszokat nem orzunk: a gyakorlo visszalepeskor mar mas kerdest ad
    const writing = changed.some(([, el]) => el.tagName === 'TEXTAREA' && el.value.trim());
    return writing ? Object.fromEntries(changed.map(([name, el]) => [name, el.value])) : {};
}
export function keepUnsaved(uid) { keepPage(uid, location.hash, writtenFields()); }
export function keepPage(uid, hash, fields = {}) {
    try { sessionStorage.setItem(KEY, JSON.stringify({ uid, hash, fields })); } catch (e) { /* tele a tarhely */ }
}

// belepes utan: a cim, ahova vissza kell vinni, vagy null; a begepelt szoveg az oldal megjelenesekor kerul vissza
export function takeUnsaved(uid) {
    let kept = null;
    try { kept = JSON.parse(sessionStorage.getItem(KEY)); sessionStorage.removeItem(KEY); } catch (e) { /* nincs mentes */ }
    if (!kept || kept.uid !== uid) return null;
    if (Object.keys(kept.fields).length) refill(kept);
    return /^#\/(login|new-password)/.test(kept.hash) ? null : kept.hash;
}
// old: az elozo oldal tartalma; amig az latszik, nem irunk bele
function refill({ hash, fields }, old = null) {
    const until = Date.now() + RESTORE_MS;
    const timer = setInterval(() => {
        const now = location.hash === hash && !old?.isConnected ? namedFields() : {};
        for (const [name, value] of Object.entries(fields)) {
            const el = now[name];
            if (!el) continue;
            delete fields[name];
            if (el.disabled || isChanged(el)) continue;     // kozben mar irt bele
            el.value = value;
            for (const type of ['input', 'change']) el.dispatchEvent(new Event(type, { bubbles: true }));
        }
        if (!Object.keys(fields).length || Date.now() > until) clearInterval(timer);
    }, 200);
}

// ---------- lapozas, ujratoltes ----------
const DRAFTS = 'lp_page_drafts';    // { uid, pages: { cim: { mezo: ertek } } }
const DRAFT_PAGE = /^#\/(contact|forum(\/[\w-]+)?)$/;

function loadDrafts(uid) {
    try { const d = JSON.parse(sessionStorage.getItem(DRAFTS)); if (d?.uid === uid) return d; } catch (e) { /* nincs mentes */ }
    return { uid, pages: {} };
}
function keepDraft(uid, hash) {
    if (!uid || !DRAFT_PAGE.test(hash)) return;
    // letiltott kuldes gomb: eppen elkuldte, nem piszkozat
    const sent = Main()?.querySelector('form [type=submit]:disabled, form .btn-lp:disabled');
    const fields = sent ? {} : writtenFields(), all = loadDrafts(uid);
    // nevtelen mezo (valasz egy korabbi kereshez) kozben mas helyre kerulhet, azt nem toltjuk vissza
    for (const name of Object.keys(fields)) if (/^\w+::/.test(name)) delete fields[name];
    if (Object.keys(fields).length) all.pages[hash] = fields; else delete all.pages[hash];
    try { sessionStorage.setItem(DRAFTS, JSON.stringify(all)); } catch (e) { /* tele a tarhely */ }
}
function showDraft(uid, hash, old) {
    const fields = uid && DRAFT_PAGE.test(hash) && loadDrafts(uid).pages[hash];
    if (fields) refill({ hash, fields }, old);
}
// a menu sajat hashchange-figyeloje elott kell hivni, amig az elozo oldal mezoi meg megvannak
export function initDrafts(getUid) {
    let shown = location.hash;
    showDraft(getUid(), shown);
    window.addEventListener('hashchange', () => {
        keepDraft(getUid(), shown);
        shown = location.hash;
        showDraft(getUid(), shown, Main()?.firstElementChild);
    });
    window.addEventListener('pagehide', () => keepDraft(getUid(), shown));
}
