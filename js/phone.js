// Telefonszam egyseges alakban (+36301234567). '' = nincs megadva, null = nem telefonszam.
export function normalPhone(text) {
    const raw = String(text || '').trim();
    if (!raw) return '';
    let t = raw.replace(/[\s().\/-]/g, '');
    if (t.startsWith('00')) t = '+' + t.slice(2);
    else if (t.startsWith('06')) t = '+36' + t.slice(2);
    else if (/^(20|30|31|50|70)\d{7}$/.test(t)) t = '+36' + t;       // magyar mobil elotag nelkul
    return /^\+[1-9]\d{7,14}$/.test(t) ? t : null;
}
export const PHONE_HELP = 'Ezt a telefonszámot nem ismerjük fel. Így írd be: 06 30 123 4567 vagy +36 30 123 4567.';
