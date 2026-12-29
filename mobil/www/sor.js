// Net nélküli használat: a saját adatok utolsó példánya a készüléken, és várólista a net nélkül elvégzett munkának.
// Amit net nélkül csinál a tanuló (pont, lecke, szóismétlés, új szó), az a következő kapcsolódáskor kerül a közös adatbázisba.
const T = 'lonapp_t_', SOR = 'lonapp_sor', PROFIL = 'lonapp_profil';
const olv = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
const ir = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };

export const HALOZAT = 'Nincs internetkapcsolat. Ez a rész neten működik.';
export function halozati(e) {
    if (!navigator.onLine) return true;
    return !!e && (e.nincsnet || e.name === 'AuthRetryableFetchError' || /failed to fetch|networkerror|load failed|network request failed|err_(internet|network|name)/i.test(String(e.message || e)));
}
const nincsNet = () => Object.assign(new Error(HALOZAT), { nincsnet: true });

export const profil = () => olv(PROFIL);
export const profilMent = u => ir(PROFIL, u);

// ---------- olvasás: neten a friss adat, net nélkül az utolsó ismert ----------
const TART = ['glossary', 'progress', 'mistakes', 'assignments'];
const kulcs = (t, f) => T + t + '|' + (f.user_id || f.student_id || '');
const szur = (sorok, f) => sorok.filter(r => Object.entries(f).every(([k, v]) => r[k] === v));
export async function olvas(tabla, f, valodi) {
    const teljes = Object.keys(f).every(k => k === 'user_id' || k === 'student_id');
    try {
        if (!navigator.onLine) throw nincsNet();
        const sorok = await valodi();
        if (teljes && TART.includes(tabla)) ir(kulcs(tabla, f), sorok);
        return sorok;
    } catch (e) {
        if (!halozati(e) || !TART.includes(tabla)) throw e;
        const van = olv(kulcs(tabla, f));
        if (!van) throw nincsNet();
        return szur(van, f);
    }
}

// ---------- írás net nélkül ----------
// lépés: { u, tabla, mit: 'uj' | 'ment' | 'pont', sor | id, adat }
const SORBA = { uj: ['glossary', 'mistakes', 'writings'], ment: ['glossary'], pont: ['progress'] };
const HELYBEN = ['glossary', 'progress', 'mistakes'];
function helyben(l) {
    if (!HELYBEN.includes(l.tabla)) return l.sor;
    const k = T + l.tabla + '|' + l.u, sorok = olv(k) || [];
    if (l.mit === 'uj') sorok.push(l.sor);
    if (l.mit === 'ment') Object.assign(sorok.find(r => r.id === l.id) || {}, l.adat);
    if (l.mit === 'pont') { const r = sorok.find(x => x.module_id === l.sor.module_id); if (r) Object.assign(r, l.sor); else sorok.push(l.sor); }
    ir(k, sorok);
    return l.mit === 'ment' ? sorok.find(r => r.id === l.id) : l.sor;
}
export async function iras(l, valodi) {
    try {
        if (!navigator.onLine) throw nincsNet();
        const r = await valodi();
        helyben(l.mit === 'uj' && r?.id ? { ...l, sor: r } : l);
        return r;
    } catch (e) {
        if (!halozati(e) || !SORBA[l.mit].includes(l.tabla)) throw e;
        const sor = olv(SOR) || [];
        const regi = l.mit === 'pont' && sor.find(x => x.mit === 'pont' && x.u === l.u && x.sor.module_id === l.sor.module_id);
        if (regi) regi.sor = l.sor; else sor.push(l);
        if (!ir(SOR, sor)) throw new Error('Betelt a telefon tárhelye, ezt most nem tudtam elmenteni.');
        return helyben(l);
    }
}
export const varakozik = u => (olv(SOR) || []).filter(l => l.u === u).length;

let fut = null;
// vegrehajt(lépés): valódi írás; hálózati hibánál a maradék megmarad, más hibánál a hibás lépés kiesik
export function kuldes(u, vegrehajt) {
    return fut ||= (async () => {
        let n = 0;
        while (navigator.onLine) {
            const sor = olv(SOR) || [], l = sor.find(x => x.u === u);
            if (!l) break;
            try { await vegrehajt(l); n++; } catch (e) { if (halozati(e)) break; console.warn('kimaradt', l.tabla, e.message); }
            const most = olv(SOR) || [], jel = JSON.stringify(l), hely = most.findIndex(x => JSON.stringify(x) === jel);
            if (hely >= 0) { most.splice(hely, 1); ir(SOR, most); }
        }
        return n;
    })().finally(() => { fut = null; });
}
// kilépéskor a személyes másolatok törlődnek (az el nem küldött munka megmarad a fiókhoz)
export function torol() {
    for (const k of Object.keys(localStorage)) if (k.startsWith(T) || k === PROFIL || k === 'lonapp_beall') localStorage.removeItem(k);
}
export const beallMent = b => ir('lonapp_beall', b);
export const beall = () => olv('lonapp_beall');
