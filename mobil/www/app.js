// Az app indítása és útválasztója.
import * as store from '../../js/store.js';
import { esc, toast } from '../../js/ui.js';
import { initTeachLang, showTeachLang } from '../../js/teachlang.js';
import { initWordPop, hideWordPop, setWordBtn } from '../../js/wordpop.js';
import { currentPageName, initAi, setAiContext, setAiVisible } from '../../js/ai.js';
import { initPageLog, pageLeft, pageOpened } from '../../js/pagelog.js';
import { initActivity } from '../../js/activity.js';
import { initEncourage } from '../../js/encourage.js';
import { initCup } from '../../js/cup.js';
import { initJobChip } from '../../js/aijobs.js';
import { initBack } from '../../js/back.js';
import { idleAtStart, initIdle } from '../../js/idle.js';
import { initBan } from '../../js/ban.js';
import { featureOn, featureOfPath } from '../../js/features.js';
import { featureInPlans, featureKey } from '../../js/packages.js';
import { lockedHtml } from '../../js/mypackages.js';
import { reminderSync } from '../../js/reminder.js';
// ezek a részek maguk jelentkeznek be a napi tervhez, ezért az elején kellenek
import '../../js/views/listening.js';
import '../../js/views/hunmistakes.js';
import '../../js/views/errors.js';
import '../../js/aiteacher.js';
import '../../js/views/editor.js';
import { hydrateExamKeys } from '../../js/views/exam.js';
import { UTAK } from './utak.js';
import { minden, neve, szulo } from './menu.js';
import { esedekes } from './szavak.js';
import { $, $$, ic, sor, lap, lapZar, lapNyitva } from './kozos.js';

const FULEK = [['/', 'fa-house', 'Kezdő'], ['/ismetles', 'fa-repeat', 'Ismétlés'], ['/jatek', 'fa-gamepad', 'Játék'], ['/vizsga', 'fa-crown', 'Vizsga'], ['/en', 'fa-user', 'Én']];
const ut = () => location.hash.replace(/^#/, '') || '/';
const fo = p => FULEK.some(f => f[0] === p);
let main = $('#lp_main');
window.LP_APP = true;     // a „folytasd innen” ajánlat az appban a kezdőképernyő kártyáján van

// ---------- alsó menü ----------
async function fulek() {
    const u = store.currentUser(), p = ut(), nav = $('#lp_tabbar');
    nav.hidden = !u || !fo(p);
    document.body.classList.toggle('vanful', !nav.hidden);
    if (nav.hidden) return;
    const n = await esedekes().then(l => l.length).catch(() => 0);
    nav.innerHTML = FULEK.map(f => `<a href="#${f[0]}" ${f[0] === p ? 'aria-current="page"' : ''}><span>${ic(f[1])}${f[0] === '/ismetles' && n ? `<em>${n > 99 ? '99+' : n}</em>` : ''}</span>${f[2]}</a>`).join('');
}

// ---------- vissza ----------
// a bejárt út az app futása alatt; ha egy lap közvetlenül nyílt meg, a „fölötte” lévő képernyőre lépünk
let bejart = [];
function vissza() {
    if (lapNyitva()) { lapZar(); return true; }
    if ($('#lp_word_pop').classList.contains('on')) { hideWordPop(); return true; }
    if ($('#ai_panel').classList.contains('on')) { $('#ai_panel').classList.remove('on'); $('#ai_btn').classList.remove('on'); return true; }
    const ablak = [...document.querySelectorAll('dialog[open]:not(.lp-idle)')].pop();
    if (ablak) { ablak.close(); return true; }
    const nyitott = document.querySelector('.modal.show');
    if (nyitott && window.bootstrap) { window.bootstrap.Modal.getInstance(nyitott)?.hide(); return true; }
    const p = ut();
    if (p === '/') return false;
    if (fo(p)) { location.hash = '#/'; return true; }
    if (bejart.length > 1) history.back(); else location.replace('#' + szulo(p.split('?')[0]));
    return true;
}
// az Android vissza gombja; false: ki lehet lépni az appból
window.lpVissza = vissza;

// ---------- a tananyag képernyőinek címe az app fejlécébe kerül ----------
let sajat = true, cimzo = 0;
function cimez() {
    if (sajat) return;
    const mind = main.querySelectorAll('.lp-section-title'), t = mind[0];
    const c = mind.length === 1 && !t.closest('.lp-box') ? [...t.childNodes].filter(x => x.nodeType === 3 || (x.nodeType === 1 && !/^(I|A|BUTTON|SELECT)$/.test(x.tagName) && !x.classList.contains('badge'))).map(x => x.textContent).join(' ').replace(/\s+/g, ' ').trim() : '';
    if (c && c.length < 46) { $('#fejcim').textContent = c; t.classList.add('fejbe'); }
    // ami a fejlécben már ott van (cím, visszalépés), az a lapon nem kell még egyszer
    const h = main.querySelector('h1');
    if (h && h.textContent.trim() === $('#fejcim').textContent) h.classList.add('fejbe');
    $$('a.small[href^="#/"]', main).forEach(a => { if (a.firstElementChild?.matches('.fa-arrow-left')) a.classList.add('fejbe'); });
}
const figyelo = new MutationObserver(() => { clearTimeout(cimzo); cimzo = setTimeout(cimez, 0); });

// ---------- útválasztó ----------
let sorszam = 0, melyseg = 0;
const uzen = (html) => { main.innerHTML = `<div class="belso"><p>${html}</p><a class="gomb" href="#/">Vissza a kezdőre</a></div>`; };
async function Route() {
    const en = ++sorszam, teljes = ut(), p = teljes.split('?')[0], u = store.currentUser();
    pageLeft(p);
    hideWordPop();
    if (lapNyitva()) lapZar();
    window.speechSynthesis?.cancel?.();
    const r = UTAK.find(x => x.re.test(p));
    if (u) { try { await store.loadSettings(); } catch (e) { /* az alapbeállítás marad */ } }
    if (en !== sorszam) return;
    if (r && !r.open && !u) { location.replace('#/login'); return; }
    const { app, mine } = store.settingsNow();
    sajat = !r || !!r.sajat;
    setAiVisible(!sajat && p !== '/method' && !!u && featureOn('ai', u, app, mine));
    showTeachLang(!sajat && !!u);
    setWordBtn(!sajat && !!u && p !== '/placement');
    setAiContext(neve(p) || 'Kezdő', '', neve(p) || (p === '/' ? 'Kezdő' : p));
    const mely = fo(p) ? 0 : /^\/(t\/|books|vocab$|login)/.test(p) ? 1 : 2;
    // minden képernyő új elemre rajzol, így a régi képernyő késve érkező válasza nem írja felül
    const uj = document.createElement('main');
    uj.id = 'lp_main'; uj.className = sajat ? 'sajat' : 'kozos';
    main.replaceWith(uj); main = uj;
    figyelo.disconnect(); figyelo.observe(main, { childList: true, subtree: true });
    main.classList.add(mely > melyseg ? 'kep-be' : mely < melyseg ? 'kep-ki' : 'kep-at');
    melyseg = mely;
    $('#fej').hidden = sajat || p === '/method';
    $('#fejcim').textContent = neve(p);
    fulek();
    window.LonAndroid?.alja(p === '/method' || p === '/runner' || (p === '/' && !u));     // a telefon alsó sávja a képernyő aljához igazodik
    const feat = u && featureOfPath(p);
    if (!r) return uzen('Nincs ilyen képernyő.');
    if (feat && !featureOn(feat.id, u, app, mine)) {
        if (featureInPlans(feat.id, u, app, mine)) return uzen(`Ez a rész (${esc(feat.label)}) most nincs bekapcsolva neked.`);
        main.innerHTML = `<div class="lp-page">${lockedHtml(featureKey(feat.id))}</div>`;
        return;
    }
    if ((r.roles && !r.roles.includes(u.role)) || (r.right && !r.right.some(store.hasRight))) return uzen('Ehhez nincs jogosultságod.');
    const hova = main;
    const lassu = setTimeout(() => { if (!hova.childElementCount) hova.innerHTML = `<div class="varunk" role="status">${ic('fa-spinner fa-spin')} Egy pillanat…</div>`; }, 250);
    try {
        const m = await r.be();
        if (en !== sorszam) return;
        await m[r.nev](hova, ...p.match(r.re).slice(1));
        if (en === sorszam) pageOpened(p, currentPageName());
    } catch (e) {
        if (en !== sorszam) return;     // közben továbblépett
        console.error(e);
        uzen(navigator.onLine && !e.nincsnet ? `Hiba történt: ${esc(e.message)}` : 'Ehhez internet kell. A nyelvtan, a szókártyák, az utazós mondatok és a könyvek net nélkül is működnek.');
    } finally { clearTimeout(lassu); }
    if (en === sorszam) window.scrollTo(0, 0);
}

// ---------- kereső ----------
function kereso() {
    const l = minden(), s = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const b = lap(`<label class="kerm">${ic('fa-magnifying-glass')}<input id="ker" type="search" placeholder="Mit szeretnél gyakorolni?" autocomplete="off"></label><div class="talalat"></div>`);
    const f = async () => {
        const q = s($('#ker').value.trim());
        const { VOCAB_TOPICS } = await import('../../js/data/vocab/index.js');
        const temak = q.length > 1 ? VOCAB_TOPICS.filter(t => s(t.name).includes(q)).slice(0, 12).map(t => ({ href: '/vocab/' + t.id, icon: 'fa-shapes', nev: t.name, le: 'szavak ebben a témában' })) : [];
        const t = $('.talalat', b);
        if (t) t.innerHTML = [...l.filter(x => s(`${x.nev} ${x.le} ${x.hol}`).includes(q)), ...temak].map(sor).join('') || '<p class="halk">Nincs ilyen. Próbáld más szóval.</p>';
    };
    $('#ker').oninput = f; f(); $('#ker').focus();
}

document.addEventListener('click', e => {
    if (e.target.closest('[data-kereso]')) return kereso();
    if (e.target.id === 'lap' || e.target.closest('#lap a')) lapZar();
    if (e.target.closest('[data-vissza]')) return vissza();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && lapNyitva()) lapZar(); });

// ---------- net ----------
async function Kuldes() {
    try { const n = await store.syncNow(); if (n) { toast('Újra van net, a haladásodat elmentettem.', 3500); fulek(); } } catch (e) { console.warn(e); }
}
window.addEventListener('online', async () => { document.body.classList.remove('nincsnet'); try { await store.reloadProfile(); } catch (e) { /* később újra */ } Kuldes(); });
window.addEventListener('offline', () => { document.body.classList.add('nincsnet'); toast('Nincs net. Amit most tanulsz, később elmentem.', 3500); });

async function Start() {
    initWordPop(); initTeachLang(); initAi(); initActivity(); initPageLog(); initCup(); initJobChip(); idleAtStart();
    document.body.classList.toggle('nincsnet', !navigator.onLine);
    let hiba = '';
    try { await store.init(); } catch (e) { hiba = navigator.onLine ? 'Nem sikerült csatlakozni: ' + e.message : 'Nincs internet. A belépéshez kapcsolódj a hálózathoz.'; }
    initBack();
    bejart = [ut()];
    window.addEventListener('hashchange', () => {
        const p = ut(), i = bejart.lastIndexOf(p);
        if (i >= 0) bejart.length = i + 1; else bejart = [...bejart, p].slice(-40);
        Route();
    });
    document.addEventListener('lp:glossary-changed', fulek);
    document.addEventListener('lp:auth-changed', Route);
    document.addEventListener('lon:belepett', () => { bejart = [ut()]; reminderSync(); });
    await Route();
    if (hiba) toast(hiba, 5000);
    window.LonAndroid?.kesz();
    initIdle();
    initBan();
    if (!store.isDemo()) hydrateExamKeys().catch(() => {});
    await Kuldes();
    reminderSync();
    initEncourage();
}
Start();
