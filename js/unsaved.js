// Automatikus kileptetesnel (js/idle.js): hol tartott a felhasznalo, es mit gepelt be, amit meg nem mentett el.
// Csak ezen a bongeszolapon marad meg (sessionStorage), es csak ugyanaz a felhasznalo kapja vissza.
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

export function keepUnsaved(uid) {
    const changed = Object.entries(namedFields()).filter(([, el]) => !el.disabled && isChanged(el));
    // rovid valaszokat nem orzunk: a gyakorlo visszalepeskor mar mas kerdest ad
    const writing = changed.some(([, el]) => el.tagName === 'TEXTAREA' && el.value.trim());
    const fields = writing ? Object.fromEntries(changed.map(([name, el]) => [name, el.value])) : {};
    keepPage(uid, location.hash, fields);
}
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
function refill({ hash, fields }) {
    const until = Date.now() + RESTORE_MS;
    const timer = setInterval(() => {
        const now = location.hash === hash ? namedFields() : {};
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
