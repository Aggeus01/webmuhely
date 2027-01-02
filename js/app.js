// Belepesi pont: inditas, menu, utvalaszto (#/utvonal).
import { viewSettings } from './views/settings.js';
import { viewLog } from './views/log.js';
import { featureOn, featureOfPath, menuModel, pageLabel } from './features.js';
import * as store from './store.js';
import { esc, toast } from './ui.js';
import { initTeachLang, showTeachLang } from './teachlang.js';
import { initWordPop, hideWordPop, setWordBtn } from './wordpop.js';
import { currentPageName, initAi, setAiContext, setAiVisible } from './ai.js';
import { initPageLog, pageLeft, pageOpened } from './pagelog.js';
import { initActivity } from './activity.js';
import { initEncourage } from './encourage.js';
import { dueCount } from './srs.js';
import { viewHome, viewLogin, viewNewPassword } from './views/home.js';
import { viewLearn, viewModule } from './views/learn.js';
import { viewReview } from './views/glossary.js';
import { viewGlossary } from './views/wordbook.js';
import { viewMistakes, viewProfile } from './views/misc.js';
import { viewPlacement } from './views/placement.js';
import { drawLevelStrip } from './placement.js';
import { viewQuick } from './views/quick.js';
import { viewStart } from './views/start.js';
import { viewNow } from './views/today.js';
import { reminderSync, reminderSignOut } from './reminder.js';
import { viewExams, viewExam, hydrateExamKeys } from './views/exam.js';
import { viewTeacher, viewStudent } from './views/teacher.js';
import { viewAdmin } from './views/admin.js';
import { viewGroups } from './views/groups.js';
import { adminTabs } from './views/adminshell.js';
import { lockedHtml } from './mypackages.js';
import { featureInPlans, featureKey } from './packages.js';
import { viewSupport } from './views/support.js';
import { viewTeacherQuestions } from './views/teacherquestions.js';
import { viewVerbs } from './views/verbs.js';
import { viewBooking } from './views/booking.js';
import { viewContact } from './views/contact.js';
import { viewForum } from './views/forum.js';
import { viewDrill } from './views/drill.js';
import { viewGram } from './views/gram.js';
import { initBack } from './back.js';
import { viewGramsum, viewOldStructure } from './views/gramsum.js';
import { viewDecks } from './views/decks.js';
import { viewCourse } from './views/course.js';
import { viewBasics } from './views/basics.js';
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
import { syncAiExams } from './aiexams.js';
import { viewBooks, viewBook } from './views/books.js';
import { viewPlus } from './views/plus.js';
import { viewSolo } from './views/solo.js';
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
import { watchNewVersion } from './newversion.js';
import { initDrafts } from './unsaved.js';
import { initBan } from './ban.js';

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
    { re: /^\/forum(?:\/([\w-]+))?$/, view: viewForum },
    { re: /^\/drill(?:\/([\w-]+))?$/, view: viewDrill },
    { re: /^\/gram(?:\/([\w-]+))?$/, view: viewGram },
    { re: /^\/summary(?:\/([\w-]+))?$/, view: viewGramsum },
    { re: /^\/decks(?:\/(\d+))?$/, view: viewDecks },
    { re: /^\/structure$/, view: viewOldStructure },
    { re: /^\/course\/basics$/, view: viewBasics },
    { re: /^\/course(?:\/([\w-]+))?$/, view: viewCourse },
    { re: /^\/speak(?:\/([\w-]+))?$/, view: viewSpeak },
    { re: /^\/bank(?:\/([\w-]+))?$/, view: viewBank },
    { re: /^\/books$/, view: viewBooks },
    { re: /^\/book\/([\w.-]+)$/, view: viewBook },
    { re: /^\/plus$/, view: viewPlus },
    { re: /^\/solo(?:\/(oral|letter))?$/, view: viewSolo },
    { re: /^\/oral(?:\/(history))?$/, view: viewOral },
    { re: /^\/predict$/, view: viewPredict },
    { re: /^\/which$/, view: async (main) => (await import('./views/examfit.js')).viewExamFit(main) },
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
    { re: /^\/letterkit(?:\/([\w-]+))?(?:\/(\w+))?$/, view: async (main, ...args) => (await import('./views/letterkit.js')).viewLetterkit(main, ...args) },
    { re: /^\/letters$/, view: viewLetters },
    { re: /^\/blocks$/, view: viewBlocks },
    { re: /^\/runner$/, view: viewRunner },
    { re: /^\/glossary$/, view: viewGlossary },
    { re: /^\/review$/, view: viewReview },
    { re: /^\/mistakes$/, view: viewMistakes },
    { re: /^\/placement$/, view: viewPlacement, open: true },
    { re: /^\/start$/, view: viewStart },
    { re: /^\/quick(?:\/(3|5|10))?$/, view: viewQuick },
    { re: /^\/ma$/, view: viewNow },
    { re: /^\/profile$/, view: viewProfile },
    { re: /^\/ai-jobs$/, view: viewAiJobs },
    { re: /^\/teacher$/, view: viewTeacher, roles: ['teacher', 'admin'] },
    { re: /^\/teacher\/([\w-]+)$/, view: viewStudent, roles: ['teacher', 'admin'] },
    { re: /^\/admin$/, view: viewAdmin, right: ['users.view'] },
    { re: /^\/groups(?:\/([\w-]+))?$/, view: viewGroups, right: ['groups.give', 'groups.edit'] },
    { re: /^\/support$/, view: viewSupport },
    { re: /^\/questions$/, view: viewTeacherQuestions, roles: ['admin'] },
    { re: /^\/settings$/, view: viewSettings, roles: ['admin'] },
    { re: /^\/log$/, view: viewLog, right: ['log'] },
];


async function DrawNav() {
    const user = store.currentUser();
    const hash = location.hash.replace(/^#/, '') || '/';
    let due = 0;
    if (user) { try { due = dueCount(await store.glossaryList()); } catch (e) { /* nem baj */ } }
    const sup = user && await store.supportState().catch(() => null);
    const inbox = user && (sup?.staff || user.role === 'admin') ? `<li><a class="dropdown-item ${hash === '/support' ? 'active' : ''}" href="#/support">Beérkezett kérések${sup?.open ? `<span class="lp-badge-due">${sup.open}</span>` : ''}</a></li>` : '';
    const isActive = (href) => { const h = href.slice(1); return h === '/' ? hash === '/' : (hash === h || hash.startsWith(h + '/') || (h.length > 2 && hash.startsWith(h))); };
    const badge = (b) => b === 'due' && due ? `<span class="lp-badge-due">${due}</span>` : '';
    const link = (href, label) => `<li class="nav-item"><a class="nav-link ${isActive(href) ? 'active' : ''}" href="${href}">${label}</a></li>`;
    // gepen a logo visz a kezdolapra, a telefonos menuben kulon sora van
    let html = `<li class="nav-item lp-only-m"><a class="nav-link ${isActive('#/') ? 'active' : ''}" href="#/">Kezdőlap</a></li>`;
    if (user) {
        // a menu a features.js-bol jon (csoportok, almenuk); amit az admin elrejtett, nem latszik
        const { app, mine } = store.settingsNow();
        const { groups } = menuModel(user, app, mine);
        // a legjobban illeszkedo menupont aktiv (pl. #/learn/reading a "Rövid olvasmányok", nem a "Minden lecke")
        const all = groups.flatMap(g => [...g.sections.flatMap(s => s.items), ...(g.foot ? [g.foot] : [])]);
        const best = all.filter(it => isActive(it.href)).sort((a, b) => b.href.length - a.href.length)[0];
        const item = (it) => `<li><a class="dropdown-item ${it === best ? 'active' : ''}" href="${it.href}">${it.label}${badge(it.badge)}${it.desc ? `<small>${it.desc}</small>` : ''}</a></li>`;
        const dd = (g) => {
            const on = g.sections.some(s => s.items.includes(best)) || (g.foot && g.foot === best);
            // teljes szelessegu lap: balra a tema neve, mellette oszloponkent a reszei; a hosszu lista ket hasabos
            const secs = g.sections.map(s => `<div class="${s.items.length > 4 ? 'wide' : ''}">${g.sections.some(x => x.name) ? `<div class="lp-mega-head">${s.name || 'Kezdd itt'}</div>` : ''}<ul class="list-unstyled mb-0">${s.items.map(item).join('')}</ul></div>`).join('');
            const due1 = g.sections.some(s => s.items.some(i => i.badge === 'due')) ? badge('due') : '';
            return `<li class="nav-item dropdown lp-mega"><a class="nav-link dropdown-toggle ${on ? 'active' : ''}" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">${g.label}${due1}</a>
                <div class="dropdown-menu"><div class="lp-mega-in"><div><div class="lp-mega-name">${g.label}</div>${g.foot ? `<a class="lp-mega-foot" href="${g.foot.href}">${g.foot.label}</a>` : ''}</div><div class="lp-mega-secs">${secs}</div></div></div></li>`;
        };
        // a modszer bemutatoja sajat helyet kap a temak elott, hogy senki ne menjen el mellette
        const test = featureOn('placement', user, app, mine) ? link('#/placement', 'Szintfelmérő') : '';
        html += link('#/method', 'A módszer') + test + groups.map(dd).join('');
        if (store.isStaff()) html += `<li class="nav-item dropdown lp-small"><a class="nav-link dropdown-toggle ${/^\/(admin|groups|settings|log|support|questions)/.test(hash) ? 'active' : ''}" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">Admin</a>
            <div class="dropdown-menu"><ul class="list-unstyled mb-0">
              ${adminTabs().map(t => t.id === 'support' ? inbox : `<li><a class="dropdown-item ${isActive(t.href) ? 'active' : ''}" href="${t.href}">${t.name}</a></li>`).join('')}
              ${user.role === 'admin' ? `<li><a class="dropdown-item ${hash === '/ai-jobs' ? 'active' : ''}" href="#/ai-jobs">AI-kérések (mindenkié)</a></li>` : ''}
            </ul></div></li>`;
    } else {
        // belepes elott csak a bemutato, a szintfelmero, a kapcsolat es a belepes latszik
        html += link('#/method', 'A módszer') + link('#/placement', 'Szintfelmérő');
        if (store.offlineSession()) html += link('#/travel', 'Utazáshoz');
    }
    document.getElementById('lp_menu_items').innerHTML = html;
    document.getElementById('lp_user_menu').innerHTML = user
        ? `<li class="nav-item dropdown lp-small"><a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false"><span class="lp-uname">${esc(user.full_name || user.email)}</span></a>
             <ul class="dropdown-menu dropdown-menu-end">
               <li><a class="dropdown-item" href="#/profile">Beállítások (szint: ${esc(user.level)})</a></li>
               <li><a class="dropdown-item" href="#/report">Heti jelentés</a></li>
               <li><a class="dropdown-item" href="#/ai-jobs">AI-kéréseim (mi hol tart)</a></li>
               ${store.isStaff() ? '' : inbox}
               <li><a class="dropdown-item" href="#" id="lp_logout">Kilépés</a></li>
             </ul></li>`
        : `<li class="nav-item"><a class="nav-link" href="#/contact">Kapcsolat</a></li><li class="nav-item"><a class="nav-link lp-enter" href="#/login">Belépés</a></li>`;
    const tab = user ? [['#/', 'fa-house', 'Kezdő'], ['#/course', 'fa-spell-check', 'Nyelvtan'], ['#/vocab', 'fa-shapes', 'Szavak'], ['#/review', 'fa-repeat', 'Ismétlés'], ['#/books', 'fa-book-open-reader', 'Könyvek'], ['#/reels', 'fa-clapperboard', 'Reels']]
                     : [['#/', 'fa-house', 'Kezdő'], ['#/placement', 'fa-ruler', 'Szintfelmérő'], store.offlineSession() ? ['#/travel', 'fa-suitcase-rolling', 'Utazáshoz'] : ['#/contact', 'fa-envelope', 'Kapcsolat'], ['#/login', 'fa-right-to-bracket', 'Belépés']];
    const { app: ap, mine: mn } = store.settingsNow();
    document.getElementById('lp_tabbar').innerHTML = tab.filter(([href]) => { const f = user && featureOfPath(href.slice(1)); return !f || featureOn(f.id, user, ap, mn); }).map(([href, icon, label]) =>
        `<a href="${href}" class="${isActive(href) ? 'active' : ''}"><i class="fa-solid ${icon}"></i>${label}${href === '#/review' && due ? ` (${due})` : ''}</a>`).join('');
    const lo = document.getElementById('lp_logout');
    if (lo) lo.addEventListener('click', async (e) => { e.preventDefault(); await reminderSignOut(); await store.signOut(); location.hash = '#/'; Route(); });
}

// halvany londoni hatter belepve: nyelvtannal, vizsganal, beszednel es irasnal a metroalagut, mashol az utca; a rajz: css/londinium.css
const METRO = /^\/(method|summary|decks|gram|drill|verbs|hm|mistakes|errors|mirror|exam|mock|sim|solo|oral|essay|predict|stress|practice|bank|listening|speak|pron|journal|letterkit|learn|m\/|topic\/(grammar|skills|exam))/;
function Backdrop(user, path) {
    if (user) document.body.dataset.bg = METRO.test(path) ? 'metro' : 'utca'; else delete document.body.dataset.bg;
}

export async function Route() {
    hideWordPop();
    const path = location.hash.replace(/^#/, '') || '/';
    const page = path.split('?')[0];
    pageLeft(page);
    const user = store.currentUser();
    const main = document.getElementById('lp_main');
    const r = ROUTES.find(x => x.re.test(path.split('?')[0]));
    // telefonon becsukjuk a menut navigalas utan
    const menu = document.getElementById('lp_menu');
    if (menu.classList.contains('show') && window.bootstrap) window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
    if (user) { try { await store.loadSettings(); } catch (e) { /* a beallitas-tabla meg nincs letrehozva */ } }
    const { app, mine } = store.settingsNow();
    setAiVisible(!!user && featureOn('ai', user, app, mine));
    showTeachLang(!!user);
    setWordBtn(!!user && !/^\/placement/.test(path));
    setAiContext(pageLabel(page));
    Backdrop(user, path);
    drawLevelStrip(user, path);
    await DrawNav();
    if (!r) { main.innerHTML = '<div class="lp-page"><div class="lp-box">Nincs ilyen oldal. <a href="#/">Vissza a kezdőlapra</a></div></div>'; return; }
    // net nelkul a mentett belepes nem ellenorizheto, de aki ezen a keszuleken be van lepve, annak az utazos mondatok akkor is mukodnek
    const away = !user && store.offlineSession();
    if (!r.open && away && r.view !== viewTravel) { location.hash = '#/travel'; return; }
    if (!r.open && !user && !away) { location.hash = '#/login'; return; }
    const feat = user && featureOfPath(path.split('?')[0]);
    if (feat && !featureOn(feat.id, user, app, mine)) { main.innerHTML = `<div class="lp-page">${!featureInPlans(feat.id, user, app, mine) ? lockedHtml(featureKey(feat.id)) : `<div class="lp-box">Ez a rész (${esc(feat.label)}) most nincs bekapcsolva neked. <a href="#/">Vissza a kezdőlapra</a></div>`}</div>`; return; }
    if ((r.roles && !r.roles.includes(user.role)) || (r.right && !r.right.some(store.hasRight))) { main.innerHTML = '<div class="lp-page"><div class="lp-box">Ehhez az oldalhoz nincs jogosultságod.</div></div>'; return; }
    // az ejszakankent keszult probavizsgak listaja: ahol vizsga latszik, megvarjuk, mashol a hatterben jon
    const exams = user && syncAiExams();
    if (exams && /^\/(exam|sim|predict|homework|errors)/.test(path)) await exams;
    const m = path.split('?')[0].match(r.re);
    try {
        await r.view(main, ...m.slice(1));
        if ((location.hash.slice(1) || '/').split('?')[0] === page) pageOpened(page, currentPageName());     // kozben nem lepett tovabb
    } catch (e) {
        console.error(e);
        main.innerHTML = `<div class="lp-page"><div class="lp-box text-danger">Hiba történt: ${esc(e.message)}</div></div>`;
    }
    window.scrollTo(0, 0);
}

async function Start() {
    watchNewVersion();
    initWordPop(); initTeachLang();
    initAi();
    initActivity();
    initPageLog();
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
    initDrafts(() => store.currentUser()?.id);
    window.addEventListener('hashchange', Route);
    document.addEventListener('lp:glossary-changed', DrawNav);
    document.addEventListener('lp:auth-changed', Route);
    document.addEventListener('lp:course', () => drawLevelStrip(store.currentUser(), location.hash.slice(1)));
    await Route();
    initIdle();
    initBan();
    if (!store.isDemo()) hydrateExamKeys().catch(() => {});
    reminderSync();
    initEncourage();
}

Start();
