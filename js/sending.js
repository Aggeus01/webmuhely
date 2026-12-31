// Úton lévő mentések és AI-kérések számlálója. Amíg a szerver nem válaszolt, az oldal nem tölthető újra,
// mert a böngésző eldobná a félig elküldött kérést (js/newversion.js).
const GRACE_MS = 1500;      // az AI válasza után rögtön jöhet a mentése is
let open = 0, endedAt = 0;

export async function trackSending(method, send) {
    if (/^(GET|HEAD)$/i.test(method || 'GET')) return send();
    open++;
    try { return await send(); } finally { open--; endedAt = Date.now(); }
}
export const isSending = () => open > 0 || Date.now() - endedAt < GRACE_MS;
