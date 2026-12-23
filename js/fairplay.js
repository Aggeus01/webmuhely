// Tiszta jatek: amig valaki versenyben jatszik (elo parbaj, bajnoki pontert), az AI segito es a szokartya nem erheto el.
// A zar a bongeszo tobbi lapjan is ervenyes (localStorage), es magatol lejar, ha az oldalt kozben bezartak.
const KEY = 'lp_fair_until';
const MAX_MS = 5 * 60000;
let on = false, words = false;

// dictionary: a jatek resze a szotar (szabaduloszoba), ott a szokartya AI nelkul tovabbra is megnyilik
export function fairStart(ms = MAX_MS, { dictionary = false } = {}) {
    on = true; words = dictionary;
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
export function fairOn() { return on || Number(localStorage.getItem(KEY) || 0) > Date.now(); }
window.addEventListener('pagehide', fairEnd);
export function wordsLocked() { return fairOn() && !(on && words); }
export const FAIR_MSG = 'Verseny közben az AI segítő pihen. A játék után újra kérdezhetsz tőle.';
