// Tiszta jatek: amig valaki versenyben jatszik (elo parbaj, bajnoki pontert) vagy probavizsgat ir, az AI segito es a szokartya nem erheto el.
// A zar a bongeszo tobbi lapjan is ervenyes (localStorage), es magatol lejar, ha az oldalt kozben bezartak.
const KEY = 'lp_fair_until';
const MAX_MS = 5 * 60000;
let on = false, words = false, own = false, timer = null;
let leftAt = 0, onAway = null;   // mikor hagyta el a vizsga ablakat; onAway(mp): a visszateres jelzese (null = nem figyelunk)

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
// away(mp): ha kozben elhagyta az ablakot, visszateresnel figyelmeztetunk, es ezt is meghivjuk (false = nem figyelunk, pl. szunetben)
export function examLock(alive, away = () => {}) {
    clearInterval(timer);
    leftAt = 0; onAway = away || null;
    fairStart(MAX_MS, { ownAi: true });
    let last = Date.now();
    timer = setInterval(() => {
        if (!alive()) { examUnlock(); return; }
        Back();
        if (!on || Date.now() - last > 20000) { last = Date.now(); fairStart(MAX_MS, { ownAi: true }); }
    }, 1000);
}
export function examUnlock() { clearInterval(timer); onAway = null; leftAt = 0; document.getElementById('lp_away')?.remove(); if (own) fairEnd(); }

// A bongeszo nem mondja meg, hova ment a diak, csak azt, hogy elment. Ezert a szoveg nem vadol, csak a szabalyra emlekeztet.
const AWAY_MIN_MS = 3000;         // egy felugro engedelykeres vagy veletlen kattintas ne szamitson
const Left = () => { if (onAway && !leftAt) leftAt = Date.now(); };
function Back() {
    if (!leftAt || document.hidden || !document.hasFocus()) return;
    const ms = Date.now() - leftAt; leftAt = 0;
    if (!onAway || ms < AWAY_MIN_MS) return;
    onAway(Math.round(ms / 1000));
    document.getElementById('lp_away')?.remove();
    document.body.insertAdjacentHTML('beforeend', `<div class="lp-away" id="lp_away" role="alertdialog" aria-modal="true" aria-labelledby="lp_away_h"><div class="lp-away-box">
        <h3 id="lp_away_h"><i class="fa-solid fa-triangle-exclamation text-danger me-2"></i>Kiléptél a vizsga ablakából</h3>
        <p>Vizsga közben fordítót, szótárt vagy más segítséget használni <b>szabálytalan</b>. Az igazi vizsgán ezért ki is zárhatnak.</p>
        <p class="text-muted">Ha más miatt léptél ki, semmi gond. Az óra közben is ment.</p>
        <button class="btn btn-lp" id="lp_away_ok">Értem, folytatom</button></div></div>`);
    const ok = document.getElementById('lp_away_ok');
    ok.addEventListener('click', () => document.getElementById('lp_away')?.remove());
    ok.focus();
}
document.addEventListener('visibilitychange', () => (document.hidden ? Left() : Back()));
window.addEventListener('blur', Left);
window.addEventListener('focus', Back);
export function aiLocked() { return fairOn() && !(on && own); }
export function fairOn() { return on || Number(localStorage.getItem(KEY) || 0) > Date.now(); }
window.addEventListener('pagehide', fairEnd);
export function wordsLocked() { return fairOn() && !(on && words); }
export const FAIR_MSG = 'Verseny és próbavizsga közben az AI segítő pihen. Utána újra kérdezhetsz tőle.';
