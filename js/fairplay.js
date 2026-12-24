// Tiszta jatek: amig valaki versenyben jatszik (elo parbaj, bajnoki pontert) vagy probavizsgat ir, az AI segito es a szokartya nem erheto el.
// A zar a bongeszo tobbi lapjan is ervenyes (localStorage), es magatol lejar, ha az oldalt kozben bezartak.
const KEY = 'lp_fair_until';
const MAX_MS = 5 * 60000;
let on = false, words = false, own = false, timer = null;

// dictionary: a jatek resze a szotar (szabaduloszoba), ott a szokartya AI nelkul tovabbra is megnyilik
export function fairStart(ms = MAX_MS, { dictionary = false, ownAi = false } = {}) {
    on = true; words = dictionary; own = ownAi;
    document.body.classList.toggle('lp-fair-nowords', !words);
    document.body.classList.add('lp-fair');
    document.getElementById('ai_panel')?.classList.remove('on');
    document.getElementById('ai_btn')?.classList.remove('on');
    if (!words) document.getElementById('lp_word_pop')?.classList.remove('on');
    try { localStorage.setItem(KEY, String(Date.now() + ms)); } catch (e) { /* tele a tarhely */ }
}
export function fairEnd() {
    if (!on) return;
    on = false;
    document.body.classList.remove('lp-fair', 'lp-fair-nowords');
    localStorage.removeItem(KEY);
}
// probavizsga: a zar addig tart, amig alive() igaz (nincs beadva, es a vizsga oldala nyitva van); magatol megujul.
// ownAi: a vizsga sajat AI-hivasai (szobeli vizsgaztato, iras javitasa) mennek, a segitok nem.
export function examLock(alive) {
    clearInterval(timer);
    fairStart(MAX_MS, { ownAi: true });
    let last = Date.now();
    timer = setInterval(() => {
        if (!alive()) { clearInterval(timer); if (own) fairEnd(); return; }
        if (!on || Date.now() - last > 20000) { last = Date.now(); fairStart(MAX_MS, { ownAi: true }); }
    }, 1000);
}
export function examUnlock() { clearInterval(timer); if (own) fairEnd(); }
export function aiLocked() { return fairOn() && !(on && own); }
export function fairOn() { return on || Number(localStorage.getItem(KEY) || 0) > Date.now(); }
window.addEventListener('pagehide', fairEnd);
export function wordsLocked() { return fairOn() && !(on && words); }
export const FAIR_MSG = 'Verseny és próbavizsga közben az AI segítő pihen. Utána újra kérdezhetsz tőle.';
