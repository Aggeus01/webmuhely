// Belepesi pont: inditas, menu, utvalaszto (#/utvonal).
import { viewSettings } from './views/settings.js';
import { viewLog } from './views/log.js';
import { FEATURES, featureOn, featureOfPath, menuModel } from './features.js';
import * as store from './store.js';
import { esc, toast } from './ui.js';
import { initWordPop, hideWordPop } from './wordpop.js';
import { initAi, setAiContext, setAiVisible } from './ai.js';
import { initActivity } from './activity.js';
import { dueCount } from './srs.js';
import { viewHome, viewLogin, viewNewPassword } from './views/home.js';
import { viewLearn, viewModule } from './views/learn.js';
import { viewGlossary, viewReview } from './views/glossary.js';
import { viewMistakes, viewProfile } from './views/misc.js';
import { viewPlacement } from './views/placement.js';
import { viewStart } from './views/start.js';
import { viewNow } from './views/today.js';
import { reminderSync, reminderSignOut } from './reminder.js';
import { viewExams, viewExam, hydrateExamKeys } from './views/exam.js';
import { viewTeacher, viewStudent } from './views/teacher.js';
import { viewAdmin } from './views/admin.js';
import { viewVerbs } from './views/verbs.js';
import { viewBooking } from './views/booking.js';
import { viewContact } from './views/contact.js';
import { viewDrill } from './views/drill.js';
import { viewGram } from './views/gram.js';
import { initBack } from './back.js';
import { viewGramsum } from './views/gramsum.js';
import { viewCourse } from './views/course.js';
import { viewListeningList, viewListening } from './views/listening.js';
import { viewHmList, viewHm } from './views/hunmistakes.js';
import { viewHomework } from './views/homework.js';
import { viewReport } from './views/report.js';
import { viewReels } from './views/reels.js';
import { viewStress } from './views/stress.js';
import { viewJournal } from './views/journal.js';
import { viewPhoto } from './views/photo.js';
import { viewEditor, viewWordList } from './views/editor.js';
import { viewSpeak } from './views/speak.js';
import { viewBank } from './views/bank.js';
import { viewBooks, viewBook } from './views/books.js';
import { viewPlus } from './views/plus.js';
import { viewOral } from './views/oral.js';
import { viewPredict } from './views/predict.js';
import { viewErrors } from './views/errors.js';
import { viewMirror } from './views/mirror.js';
import { viewPron } from './views/pron.js';
import { viewSim } from './views/sim.js';
import { viewDuel } from './views/duel.js';
import { viewSelfpack } from './views/selfpack.js';
import { viewTeach } from './views/teach.js';
import { viewEscape } from './views/escape.js';
import { viewVocab } from './views/vocab.js';
import { viewPhrases, viewPhrasal, viewBase } from './views/phrases.js';
import { viewTravel } from './views/travel.js';
import { viewLetters } from './views/letters.js';
import { viewBlocks } from './views/blocks.js';
import { viewRunner } from './views/runner.js';
import { viewAiJobs, initJobChip } from './aijobs.js';
import { viewEssay } from './views/essay.js';
import { viewCup } from './views/cup.js';
import { initCup } from './cup.js';
import { idleAtStart, initIdle } from './idle.js';

const ROUTES = [
    { re: /^\/?$/, view: viewHome, open: true },
    { re: /^\/login$/, view: viewLogin, open: true },
    { re: /^\/method$/, view: async (main) => (await import('./views/method.js')).viewMethod(main), open: true },
    { re: /^\/exams$/, view: viewExams },
    { re: /^\/exam\/([\w-]+)$/, view: viewExam },
    { re: /^\/new-password$/, view: viewNewPassword, open: true },
    { re: /^\/learn(?:\/(\w+))?$/, view: viewLearn },
    { re: /^\/m\/(l-[\w-]+)$/, view: viewListening },
    { re: /^\/m\/([\w-]+)$/, view: viewModule },
    { re: /^\/listening$/, view: viewListeningList },
    { re: /^\/hm$/, view: viewHmList },
    { re: /^\/homework$/, view: viewHomework },
    { re: /^\/reels(?:\/([\w-]+))?$/, view: viewReels },
    { re: /^\/stress$/, view: viewStress },
    { re: /^\/journal$/, view: viewJournal },
    { re: /^\/photo$/, view: viewPhoto },
    { re: /^\/editor(?:\/([\w]+))?(?:\/([\w-]+))?$/, view: viewEditor },
    { re: /^\/wordlist\/([\w-]+)$/, view: viewWordList },
    { re: /^\/report(?:\/([\w-]+))?(?:\/(-?\d+))?$/, view: viewReport },
    { re: /^\/hm\/([\w-]+)$/, view: viewHm },
    { re: /^\/listening\/([\w-]+)$/, view: viewListening },
    { re: /^\/verbs$/, view: viewVerbs },
    { re: /^\/booking$/, view: viewBooking },
    { re: /^\/contact$/, view: viewContact, open: true },
    { re: /^\/drill(?:\/([\w-]+))?$/, view: viewDrill },
    { re: /^\/gram(?:\/([\w-]+))?$/, view: viewGram },
    { re: /^\/summary(?:\/([\w-]+))?$/, view: viewGramsum },
    { re: /^\/course(?:\/([\w-]+))?$/, view: viewCourse },
    { re: /^\/speak(?:\/([\w-]+))?$/, view: viewSpeak },
    { re: /^\/bank(?:\/([\w-]+))?$/, view: viewBank },
    { re: /^\/books$/, view: viewBooks },
    { re: /^\/book\/([\w.-]+)$/, view: viewBook },
    { re: /^\/plus$/, view: viewPlus },
    { re: /^\/oral$/, view: viewOral },
    { re: /^\/predict$/, view: viewPredict },
    { re: /^\/errors(?:\/(drill))?$/, view: viewErrors },
    { re: /^\/mirror(?:\/(hunglish))?$/, view: viewMirror },
    { re: /^\/pron(?:\/([\w-]+))?$/, view: viewPron },
    { re: /^\/sim$/, view: viewSim },
    { re: /^\/essay(?:\/(history))?$/, view: viewEssay },
    { re: /^\/duel(?:\/([\w-]+))?$/, view: viewDuel },
    { re: /^\/cup(?:\/(play))?$/, view: viewCup },
    { re: /^\/selfpack$/, view: viewSelfpack },
    { re: /^\/teach(?:\/([\w-]+))?$/, view: viewTeach },
    { re: /^\/escape(?:\/([\w-]+))?$/, view: viewEscape },
    { re: /^\/vocab(?:\/([\w-]+))?$/, view: viewVocab },
    { re: /^\/phrases(?:\/(\w+))?(?:\/([\w-]+))?(?:\/([\w-]+))?$/, view: viewPhrases },
    { re: /^\/phrasal(?:\/(\w+))?(?:\/([\w-]+))?$/, view: viewPhrasal },
    { re: /^\/base(?:\/(\w+))?(?:\/([\w-]+))?$/, view: viewBase },
    { re: /^\/travel(?:\/(\w+))?(?:\/(quiz))?$/, view: viewTravel },
    { re: /^\/letters$/, view: viewLetters },
    { re: /^\/blocks$/, view: viewBlocks },
    { re: /^\/runner$/, view: viewRunner },
    { re: /^\/glossary$/, view: viewGlossary },
    { re: /^\/review$/, view: viewReview },
    { re: /^\/mistakes$/, view: viewMistakes },
    { re: /^\/placement$/, view: viewPlacement },
    { re: /^\/start$/, view: viewStart },
    { re: /^\/ma$/, view: viewNow },
    { re: /^\/profile$/, view: viewProfile },
    { re: /^\/ai-jobs$/, view: viewAiJobs },
    { re: /^\/teacher$/, view: viewTeacher, roles: ['teacher', 'admin'] },
    { re: /^\/teacher\/([\w-]+)$/, view: viewStudent, roles: ['teacher', 'admin'] },
    { re: /^\/admin$/, view: viewAdmin, roles: ['admin'] },
    { re: /^\/settings$/, view: viewSettings, roles: ['admin'] },
    { re: /^\/log$/, view: viewLog, roles: ['admin'] },
];

const ROLE_HU = { admin: 'admin', teacher: 'tanár', student: 'diák' };

async function DrawNav() {
    const user = store.currentUser();
    const hash = location.hash.replace(/^#/, '') || '/';
    let due = 0;
    if (user) { try { due = dueCount(await store.glossaryList()); } catch (e) { /* nem baj */ } }
    const isActive = (href) => { const h = href.slice(1); return h === '/' ? hash === '/' : (hash === h || hash.startsWith(h + '/') || (h.length > 2 && hash.startsWith(h))); };
    const badge = (b) => b === 'due' && due ? `<span class="lp-badge-due">${due}</span>` : '';
    const link = (href, icon, label, b) => `<li class="nav-item"><a class="nav-link ${isActive(href) ? 'active' : ''}" href="${href}"><i class="fa-solid ${icon} me-1"></i>${label}${badge(b)}</a></li>`;
    let html = link('#/', 'fa-house', 'Kezdőlap');
    if (user) {
        // a menu a features.js-bol jon (csoportok, almenuk); amit az admin elrejtett, nem latszik
        const { app, mine } = store.settingsNow();
        const { groups, top } = menuModel(user, app, mine);
        // a legjobban illeszkedo menupont aktiv (pl. #/learn/reading a "Rövid olvasmányok", nem a "Minden lecke")
        const all = groups.flatMap(g => [...g.sections.flatMap(s => s.items), ...(g.foot ? [g.foot] : [])]);
        const best = all.filter(it => isActive(it.href)).sort((a, b) => b.href.length - a.href.length)[0];
        const item = (it) => `<li><a class="dropdown-item ${it === best ? 'active' : ''}" href="${it.href}"><i class="fa-solid ${it.icon} fa-fw"></i><span>${it.label}${badge(it.badge)}${it.desc ? `<small>${it.desc}</small>` : ''}</span></a></li>`;
        const dd = (g) => {
            const on = g.sections.some(s => s.items.includes(best)) || (g.foot && g.foot === best);
            const body = g.sections.map(s => (s.name ? `<li class="lp-menu-head">${s.name}</li>` : '') + s.items.map(item).join('')).join('')
                + (g.foot ? `<li class="lp-menu-foot"><a class="dropdown-item ${g.foot === best ? 'active' : ''}" href="${g.foot.href}"><i class="fa-solid ${g.foot.icon} fa-fw"></i><span>${g.foot.label}</span></a></li>` : '');
            return `<li class="nav-item dropdown"><a class="nav-link dropdown-toggle ${on ? 'active' : ''}" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false"><i class="fa-solid ${g.icon} me-1"></i>${g.label}${g.sections.some(s => s.items.some(i => i.badge === 'due')) ? badge('due') : ''}</a>
                <div class="dropdown-menu lp-topic-menu"><ul class="list-unstyled mb-0">${body}</ul></div></li>`;
        };
        html += groups.map(dd).join('') + top.map(it => link(it.href, it.icon, it.label, it.badge)).join('');
        if (user.role === 'admin') html += `<li class="nav-item dropdown"><a class="nav-link dropdown-toggle ${/^\/(admin|settings|log)/.test(hash) ? 'active' : ''}" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false"><i class="fa-solid fa-user-gear me-1"></i>Admin</a>
            <div class="dropdown-menu"><ul class="list-unstyled mb-0">
              <li><a class="dropdown-item ${hash === '/admin' ? 'active' : ''}" href="#/admin"><i class="fa-solid fa-users fa-fw me-2"></i>Felhasználók, üzenetek</a></li>
              <li><a class="dropdown-item ${hash === '/settings' ? 'active' : ''}" href="#/settings"><i class="fa-solid fa-sliders fa-fw me-2"></i>Beállítások, csomagok, AI-keret</a></li>
              <li><a class="dropdown-item ${hash === '/log' ? 'active' : ''}" href="#/log"><i class="fa-solid fa-clock-rotate-left fa-fw me-2"></i>Tevékenységnapló</a></li>
              <li><a class="dropdown-item ${hash === '/ai-jobs' ? 'active' : ''}" href="#/ai-jobs"><i class="fa-solid fa-list-check fa-fw me-2"></i>AI-kérések (mindenkié)</a></li>
            </ul></div></li>`;
    } else {
        // belepes elott csak a bemutato, a kapcsolat es a belepes latszik
        html += link('#/method', 'fa-circle-play', 'A módszer');
        if (store.offlineSession()) html += link('#/travel', 'fa-suitcase-rolling', 'Utazáshoz');
    }
    document.getElementById('lp_menu_items').innerHTML = html;
    document.getElementById('lp_user_menu').innerHTML = user
        ? `<li class="nav-item dropdown"><a class="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown"><i class="fa-solid fa-circle-user me-1"></i><span class="lp-uname">${esc(user.full_name || user.email)}</span> <span class="lp-role">${ROLE_HU[user.role] || user.role}</span></a>
             <ul class="dropdown-menu dropdown-menu-end">
               <li><a class="dropdown-item" href="#/profile"><i class="fa-solid fa-sliders me-2"></i>Beállítások (szint: ${esc(user.level)})</a></li>
               <li><a class="dropdown-item" href="#/report"><i class="fa-solid fa-chart-line me-2"></i>Heti jelentés</a></li>
               <li><a class="dropdown-item" href="#/ai-jobs"><i class="fa-solid fa-list-check me-2"></i>AI-kéréseim (mi hol tart)</a></li>
               <li><a class="dropdown-item" href="#/contact"><i class="fa-solid fa-envelope me-2"></i>Kapcsolat, hibabejelentés</a></li>
               <li><a class="dropdown-item" href="#" id="lp_logout"><i class="fa-solid fa-right-from-bracket me-2"></i>Kilépés</a></li>
             </ul></li>`
        : `<li class="nav-item"><a class="nav-link" href="#/contact"><i class="fa-solid fa-envelope me-1"></i>Kapcsolat</a></li><li class="nav-item"><a class="nav-link" href="#/login"><i class="fa-solid fa-right-to-bracket me-1"></i>Belépés</a></li>`;
    const tab = user ? [['#/', 'fa-house', 'Kezdő'], ['#/course', 'fa-spell-check', 'Nyelvtan'], ['#/vocab', 'fa-shapes', 'Szavak'], ['#/review', 'fa-repeat', 'Ismétlés'], ['#/books', 'fa-book-open-reader', 'Könyvek'], ['#/reels', 'fa-clapperboard', 'Reels']]
                     : [['#/', 'fa-house', 'Kezdő'], store.offlineSession() ? ['#/travel', 'fa-suitcase-rolling', 'Utazáshoz'] : ['#/contact', 'fa-envelope', 'Kapcsolat'], ['#/login', 'fa-right-to-bracket', 'Belépés']];
    const { app: ap, mine: mn } = store.settingsNow();
    document.getElementById('lp_tabbar').innerHTML = tab.filter(([href]) => { const f = user && featureOfPath(href.slice(1)); return !f || featureOn(f.id, user, ap, mn); }).map(([href, icon, label]) =>
        `<a href="${href}" class="${isActive(href) ? 'active' : ''}"><i class="fa-solid ${icon}"></i>${label}${href === '#/review' && due ? ` (${due})` : ''}</a>`).join('');
    const lo = document.getElementById('lp_logout');
    if (lo) lo.addEventListener('click', async (e) => { e.preventDefault(); await reminderSignOut(); await store.signOut(); location.hash = '#/'; Route(); });
}

export async function Route() {
    hideWordPop();
    const path = location.hash.replace(/^#/, '') || '/';
    const user = store.currentUser();
    const main = document.getElementById('lp_main');
    const r = ROUTES.find(x => x.re.test(path.split('?')[0]));
    // telefonon becsukjuk a menut navigalas utan
    const menu = document.getElementById('lp_menu');
    if (menu.classList.contains('show') && window.bootstrap) window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
    if (user) { try { await store.loadSettings(); } catch (e) { /* a beallitas-tabla meg nincs letrehozva */ } }
    const { app, mine } = store.settingsNow();
    setAiVisible(!!user && featureOn('ai', user, app, mine));
    setAiContext('Kezdőlap');
    await DrawNav();
    if (!r) { main.innerHTML = '<div class="lp-page"><div class="lp-box">Nincs ilyen oldal. <a href="#/">Vissza a kezdőlapra</a></div></div>'; return; }
    // net nelkul a mentett belepes nem ellenorizheto, de aki ezen a keszuleken be van lepve, annak az utazos mondatok akkor is mukodnek
    const away = !user && store.offlineSession();
    if (!r.open && away && r.view !== viewTravel) { location.hash = '#/travel'; return; }
    if (!r.open && !user && !away) { location.hash = '#/login'; return; }
    const feat = user && featureOfPath(path.split('?')[0]);
    if (feat && !featureOn(feat.id, user, app, mine)) { main.innerHTML = `<div class="lp-page"><div class="lp-box">Ez a rész (${esc(feat.label)}) most nincs bekapcsolva neked. <a href="#/">Vissza a kezdőlapra</a></div></div>`; return; }
    if (r.roles && !r.roles.includes(user.role)) { main.innerHTML = '<div class="lp-page"><div class="lp-box">Ehhez az oldalhoz nincs jogosultságod.</div></div>'; return; }
    const m = path.split('?')[0].match(r.re);
    try {
        await r.view(main, ...m.slice(1));
    } catch (e) {
        console.error(e);
        main.innerHTML = `<div class="lp-page"><div class="lp-box text-danger">Hiba történt: ${esc(e.message)}</div></div>`;
    }
    window.scrollTo(0, 0);
}

// Nyitva hagyott lapon is legyen friss az oldal: idonkent megnezzuk, van-e uj valtozat, es ha van,
// a kovetkezo menupontra koppintaskor ujratoltunk (feladat kozben soha).
function WatchUpdate() {
    if (!('serviceWorker' in navigator)) return;
    const had = !!navigator.serviceWorker.controller;
    let fresh = false, reg = null, last = Date.now();
    navigator.serviceWorker.register('sw.js').then(r => { reg = r; }).catch(() => {});
    navigator.serviceWorker.addEventListener('controllerchange', () => { fresh = had; });
    const Check = () => { if (!reg || document.hidden || Date.now() - last < 5 * 60000) return; last = Date.now(); reg.update().catch(() => {}); };
    window.addEventListener('hashchange', Check);
    document.addEventListener('visibilitychange', Check);
    document.addEventListener('click', (e) => {
        const a = fresh && !e.ctrlKey && !e.metaKey && !e.shiftKey && e.target.closest('.lp-nav a[href^="#/"], .lp-tabbar a[href^="#/"]');
        if (!a) return;
        e.preventDefault(); e.stopPropagation();
        history.pushState(null, '', a.getAttribute('href'));
        location.reload();
    }, true);
}

async function Start() {
    WatchUpdate();
    initWordPop();
    initAi();
    initActivity();
    initCup();
    initJobChip();
    idleAtStart();
    try { await store.init(); } catch (e) { toast(navigator.onLine ? 'Nem sikerült csatlakozni: ' + e.message : store.offlineSession() ? 'Nincs internet. Az utazós mondatok így is működnek.' : 'Nincs internet. A belépéshez kapcsolódj a hálózathoz.', 5000); }
    if (store.offlineSession() && !store.currentUser() && /^#?\/?$/.test(location.hash)) location.hash = '#/travel';
    if (!store.isDemo() && store.currentUser()) {
        const n = store.takeAuthNotice();
        if (n === 'confirmed') { toast('Sikeres megerősítés, üdv a Londiniumban!', 4000); if (location.hash === '#/' || !location.hash) location.hash = '#/start'; }
    }
    initBack();
    window.addEventListener('hashchange', Route);
    document.addEventListener('lp:glossary-changed', DrawNav);
    document.addEventListener('lp:auth-changed', Route);
    await Route();
    initIdle();
    if (!store.isDemo()) hydrateExamKeys().catch(() => {});
    reminderSync();
}

Start();
