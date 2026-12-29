// ---------- az app kiegészítése: a net nélkül szerzett pont várólistára kerül (mobil/www/sor.js) ----------
import * as sor from '#sor';

async function ProgressWrite(module_id, score) {
    return DEMO_MODE ? ProgressWrite0(module_id, score)
        : sor.iras({ u: me.id, tabla: 'progress', mit: 'pont', sor: { user_id: me.id, module_id, score, completed_at: Now() } }, () => ProgressWrite0(module_id, score));
}
