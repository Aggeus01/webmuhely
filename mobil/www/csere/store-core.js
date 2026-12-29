// ---------- az app kiegészítése: net nélküli olvasás és várólista (mobil/www/sor.js) ----------
import * as sor from '#sor';

async function LoadProfile() {
    try { await LoadProfile0(); if (me) sor.profilMent(me); }
    catch (e) { if (!sor.halozati(e) || !sor.profil()) throw e; me = sor.profil(); }
}
export async function Select(tabla, filter = {}) { return DEMO_MODE ? Select0(tabla, filter) : sor.olvas(tabla, filter, () => Select0(tabla, filter)); }
export async function Insert(tabla, row) {
    return DEMO_MODE ? Insert0(tabla, row) : sor.iras({ u: me.id, tabla, mit: 'uj', sor: { id: Uid(), created_at: Now(), ...row } }, () => Insert0(tabla, row));
}
export async function Update(tabla, id, patch) {
    if (DEMO_MODE) return Update0(tabla, id, patch);
    const r = await sor.iras({ u: me.id, tabla, mit: 'ment', id, adat: patch }, () => Update0(tabla, id, patch));
    if (tabla === 'users') sor.profilMent(me);
    return r;
}
// a net nélkül végzett munka elküldése; visszaadja, hány lépés ment el
export async function syncNow() {
    if (DEMO_MODE || !me || !navigator.onLine || !sor.varakozik(me.id)) return 0;
    return sor.kuldes(me.id, async (l) => {
        if (l.mit === 'uj') { const { error } = await sb.from(l.tabla).insert(l.sor); if (error) throw error; }
        else if (l.mit === 'ment') { const { error } = await sb.from(l.tabla).update(l.adat).eq('id', l.id); if (error) throw error; }
        else {
            // ha közben másik eszközön is tanult, a nagyobb napi pont marad
            const { data, error: e1 } = await sb.from('progress').select('score').eq('user_id', l.u).eq('module_id', l.sor.module_id).maybeSingle();
            if (e1) throw e1;
            const { error } = await sb.from('progress').upsert({ ...l.sor, score: Math.max(l.sor.score, data?.score || 0) }, { onConflict: 'user_id,module_id' });
            if (error) throw error;
        }
    });
}
export async function reloadProfile() { if (!DEMO_MODE && navigator.onLine) await LoadProfile(); return me; }
export function clearLocal() { sor.torol(); }
