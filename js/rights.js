// Szerepkorok: mit kezelhet valaki. Mindenkinek egy van: diak, tanar, admin, vagy egy itt felsorolt jogokbol osszeallitott szerepkor.
// Hogy ki mit lat a tananyagbol, azt nem ez, hanem a csomagja donti el (js/packages.js). A kulcsokat a szerver is ellenorzi (supabase/csoportok.sql, has_right).
// Az adminnak minden joga megvan. A Beallitasok es a szerepkorok szerkesztese csak az admine, ezert itt nincs is rajuk kulcs.
export const RIGHTS = [
    { key: 'r:teach', label: 'Tanári munka', icon: 'fa-chalkboard-user', kids: [
        { key: 'teach', label: 'Saját diákok, házi kiosztása, Szerkesztő' },
    ] },
    { key: 'r:users', label: 'Felhasználók', icon: 'fa-users', kids: [
        { key: 'users.view', label: 'Felhasználók keresése, adatlap megnyitása' },
        { key: 'users.phone', label: 'Telefonszám megtekintése' },
        { key: 'users.edit', label: 'Diák szintje és tanára' },
        { key: 'users.ban', label: 'Kitiltás és feloldás' },
        { key: 'users.delete', label: 'Felhasználó törlése' },
    ] },
    { key: 'r:groups', label: 'Csomagok', icon: 'fa-box-open', kids: [
        { key: 'groups.give', label: 'Csomag adása és elvétele' },
        { key: 'groups.edit', label: 'Csomagok létrehozása, tartalmuk szerkesztése' },
    ] },
    { key: 'r:work', label: 'Napi munka', icon: 'fa-inbox', kids: [
        { key: 'support', label: 'Beérkezett kérések megválaszolása' },
        { key: 'bank', label: 'Közös feladatbank jóváhagyása' },
        { key: 'decks', label: 'Londinium oktatási anyagok feltöltése és cseréje' },
        { key: 'log', label: 'Tevékenységnapló' },
    ] },
];
// amelyik jog csak egy masikkal egyutt hasznalhato: bepipalaskor az is bekerul, annak elvetelekor ez is kikerul
const NEEDS = { 'users.phone': 'users.view', 'users.edit': 'users.view', 'users.ban': 'users.view', 'users.delete': 'users.view' };
export const ALL_RIGHTS = RIGHTS.flatMap(g => g.kids.map(r => r.key));

// key: egy jog vagy egy mappa; uj tombot ad vissza
export function setRight(rights, key, on) {
    const keys = RIGHTS.find(g => g.key === key)?.kids.map(r => r.key) || [key];
    const out = new Set(rights);
    if (on) keys.forEach(k => { out.add(k); if (NEEDS[k]) out.add(NEEDS[k]); });
    else keys.forEach(k => { out.delete(k); Object.entries(NEEDS).forEach(([a, b]) => { if (b === k) out.delete(a); }); });
    return ALL_RIGHTS.filter(k => out.has(k));
}
// melyik jog nyitja az Admin fuleit
export const TAB_RIGHTS = { users: ['users.view'], groups: ['groups.give', 'groups.edit'], support: ['support'], log: ['log'], bank: ['bank'] };
