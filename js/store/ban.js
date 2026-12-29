// Kitiltas (supabase/felhasznalok.sql, felulete: js/ban.js). A tiltast a szerver tartatja be.
// Ha ezen a keszuleken kiderul, hogy egy fiok ki van tiltva, a bongeszo megjegyzi (lp_ban), es amig a tiltas tart,
// innen uj fiokot sem lehet nyitni; a mar meglevo mas fiokok (pl. csaladtag) hasznalhatok.

import { DEMO_MODE } from '../config.js';
import { readJson, writeJson } from '../util.js';
import { DemoDb, Now, sb } from './core.js';

const BAN_KEY = 'lp_ban';               // { email, until }
const FOREVER_MS = 5 * 365 * 864e5;     // ennel tavolabbi vege: visszavonasig
export const banText = (until) => Date.parse(until) - Date.now() > FOREVER_MS ? 'visszavonásig'
    : new Date(until).toLocaleString('hu-HU', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' }) + '-ig';
export const banNow = () => { const b = readJson(BAN_KEY); return b && Date.parse(b.until) > Date.now() ? b : null; };
// megkerdezi a szervert; visszaadja, meddig tart a tiltas, vagy null
export async function banCheck(email) {
    let until = null;
    if (DEMO_MODE) until = DemoDb().users.find(u => u.email === email && u.banned_until > Now())?.banned_until || null;
    else {
        const { data, error } = await sb.rpc('ban_until', { p_email: email });
        if (error) return null;         // nincs net, vagy a felhasznalok.sql meg nem futott le
        until = data;
    }
    if (until) writeJson(BAN_KEY, { email, until });
    else if (readJson(BAN_KEY)?.email === email) localStorage.removeItem(BAN_KEY);      // lejart, vagy az admin feloldotta
    return until;
}
export const BanError = (until) => new Error(`Ezt a fiókot az admin kitiltotta ${banText(until)}. Addig nem tudsz belépni.`);
