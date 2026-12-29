// Tiszta jatek: amig valaki versenyben jatszik (elo parbaj, bajnoki pontert), az AI segito es a szokartya nem erheto el.
// Probavizsgan a szokartya nem erheto el, az AI segito igen, de az elso valasza utan a vizsga ervenytelen (examHelp).
// A zar a bongeszo tobbi lapjan is ervenyes (localStorage), es magatol lejar, ha az oldalt kozben bezartak.
const KEY = 'lp_fair_until', KEY_EXAM = 'lp_fair_exam';   // jatek, illetve vizsga zarja
const OPEN_KEY = 'lp_exam_open';   // megkezdett vizsgak: { kulcs: { title, started, until, help } }; help: mikor kert segitseget
const MAX_MS = 5 * 60000;
let on = false, words = false, own = false, timer = null;
let exam = null;                  // az ezen a lapon futo vizsga: { key, title, started, until, keep, onHelp }
let leftAt = 0, onAway = null;   // mikor hagyta el a vizsga ablakat; onAway(mp): a visszateres jelzese (null = nem figyelunk)

// dictionary: a jatek resze a szotar (szabaduloszoba), ott a szokartya AI nelkul tovabbra is megnyilik
export function fairStart(ms = MAX_MS, { dictionary = false, ownAi = false } = {}) {
    const first = !on || own !== ownAi;
    on = true; words = dictionary; own = ownAi;
    document.body.classList.toggle('lp-fair-nowords', !words);
    document.body.classList.add('lp-fair');
    document.body.classList.toggle('lp-fair-exam', own);
    if (first || !own) {
        document.getElementById('ai_panel')?.classList.remove('on');
        document.getElementById('ai_btn')?.classList.remove('on');
    }
    if (!words) document.getElementById('lp_word_pop')?.classList.remove('on');
    try { localStorage.setItem(own ? KEY_EXAM : KEY, String(Date.now() + ms)); } catch (e) { /* tele a tarhely */ }
}
export function fairEnd() {
    if (!on) return;
    on = false;
    document.body.classList.remove('lp-fair', 'lp-fair-nowords', 'lp-fair-exam');
    localStorage.removeItem(own ? KEY_EXAM : KEY);
}
// probavizsga: a zar addig tart, amig alive() igaz (nincs beadva, es a vizsga oldala nyitva van); magatol megujul.
// ownAi: a vizsga sajat AI-hivasai (szobeli vizsgaztato, iras javitasa) mennek, a segitok nem.
// away(mp): ha kozben elhagyta az ablakot, visszateresnel figyelmeztetunk, es ezt is meghivjuk (false = nem figyelunk, pl. szunetben)
// ex: { key, title, started, until, keep, onHelp(mikor) }. keep: a vizsga felbehagyhato, ezert az oldal elhagyasa utan is megkezdettnek szamit (until-ig)
export function examLock(alive, away = () => {}, ex = null) {
    clearInterval(timer);
    exam = ex;
    if (exam) Register();
    leftAt = 0; onAway = away || null;
    fairStart(MAX_MS, { ownAi: true });
    let last = Date.now();
    timer = setInterval(() => {
        if (!alive()) { examUnlock(); return; }
        if (CheckHelp()) return;
        Back();
        if (!on || Date.now() - last > 20000) { last = Date.now(); fairStart(MAX_MS, { ownAi: true }); if (exam) Register(); }
    }, 1000);
}
export function examUnlock() {
    clearInterval(timer); onAway = null; leftAt = 0;
    document.getElementById('lp_away')?.remove();
    if (exam && !exam.keep) examClose(exam.key);
    exam = null;
    if (own) fairEnd();
}

// ---------- segitsegkeres vizsga kozben ----------
function OpenAll() { try { return JSON.parse(localStorage.getItem(OPEN_KEY)) || {}; } catch (e) { return {}; } }
function SaveOpen(all) { try { localStorage.setItem(OPEN_KEY, JSON.stringify(all)); } catch (e) { /* tele a tarhely */ } }
function Register() {
    const all = OpenAll(), now = Date.now();
    for (const [k, r] of Object.entries(all)) if (r.help ? now - r.help > 90 * 86400e3 : r.until < now) delete all[k];
    const old = all[exam.key]?.started === exam.started ? all[exam.key] : {};
    all[exam.key] = { title: exam.title, started: exam.started, until: Math.max(exam.until || 0, old.until || 0, now + MAX_MS), help: old.help || 0 };
    SaveOpen(all);
}
// kert-e mar segitseget ehhez a megkezdett vizsgahoz (0 = nem); masik lapon vagy az oldal elhagyasa utan is kerhetett
export function examHelped(key, started) { const r = OpenAll()[key]; return r && r.started === started ? r.help || 0 : 0; }
export function examClose(key) { const all = OpenAll(); delete all[key]; SaveOpen(all); }
// folyamatban levo, meg ervenyes vizsgak
export function examsOpen() { return Object.values(OpenAll()).filter(r => !r.help && r.until > Date.now()); }
// az AI segito valaszolt: minden folyamatban levo vizsga ervenytelen lesz
export function examHelp() {
    const all = OpenAll(), now = Date.now();
    for (const r of Object.values(all)) if (!r.help && r.until > now) r.help = now;
    SaveOpen(all);
    localStorage.removeItem(KEY_EXAM);
    CheckHelp();
}
function CheckHelp() {
    const at = exam && examHelped(exam.key, exam.started);
    if (!at) return false;
    const tell = exam.onHelp;
    exam.keep = true;            // a bejegyzes maradjon meg a vizsga vegeig
    examUnlock();
    if (tell) tell(at);
    return true;
}
export const HELP_HTML = `<div class="lp-help-note" role="status"><i class="fa-solid fa-ban me-2"></i><div><b>Ez a vizsga már nem érvényes,</b> mert közben az AI segítőtől kérdeztél. Az igazi vizsgán ezért kizárnának. Gyakorlásként befejezheted, az eredményt is látni fogod, de nem számít bele a pontjaidba és a jegybecslésbe, és a tanárod sem kapja meg.</div></div>`;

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
const Live = k => Number(localStorage.getItem(k) || 0) > Date.now();
export function gameOn() { return (on && !own) || Live(KEY); }
// examHelp: a diak vallalta, hogy a vizsgaja ervenytelen lesz
export function aiLocked(examHelp = false) { return gameOn() || (!examHelp && Live(KEY_EXAM) && !(on && own)); }
export function fairOn() { return on || Live(KEY) || Live(KEY_EXAM); }
window.addEventListener('pagehide', () => { if (exam && !exam.keep) examClose(exam.key); fairEnd(); });
export function wordsLocked() { return fairOn() && !(on && words); }
export const FAIR_MSG = 'Verseny és próbavizsga közben az AI pihen. Utána újra használhatod.';
