// ---------- az app kiegészítése: net nélkül a legutóbb letöltött beállítások érvényesek (mobil/www/sor.js) ----------
import * as sor from '#sor';

export async function loadSettings(force = false) {
    if (!DEMO_MODE && me && !navigator.onLine) { const b = sor.beall(); if (b && b.uid === me.id) { settingsCache = b; return b; } }
    const b = await loadSettings0(force);
    if (!DEMO_MODE && me && navigator.onLine) sor.beallMent(b);
    return b;
}
