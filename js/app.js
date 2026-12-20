// Belepesi pont: inditas, menu, utvalaszto (#/utvonal).
import { viewSettings } from './views/settings.js';
import { FEATURES, featureOn, featureOfPath } from './features.js';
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
import { viewExams, viewExam } from './views/exam.js';
import { viewTeacher, viewStudent } from './views/teacher.js';
import { viewAdmin } from './views/admin.js';
import { viewVerbs } from './views/verbs.js';
import { viewBooking } from './views/booking.js';
import { viewContact } from './views/contact.js';
import { viewDrill } from './views/drill.js';
import { viewGram } from './views/gram.js';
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
import { viewVocab } from './views/vocab.js';

const ROUTES = [
    { re: /^\/?$/, view: viewHome, open: true },
    { re: /^\/login$/, view: viewLogin, open: true },
    { re: /^\/exams$/, view: viewExams, open: true },
    { re: /^\/exam\/([\w-]+)$/, view: viewExam, open: true },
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
    { re: /^\/duel(?:\/([\w-]+))?$/, view: viewDuel },
    { re: /^\/selfpack$/, view: viewSelfpack },
    { re: /^\/teach(?:\/([\w-]+))?$/, view: viewTeach },
    { re: /^\/vocab(?:\/([\w-]+))?$/, view: viewVocab },
    { re: /^\/glossary$/, view: viewGlossary },
    { re: /^\/review$/, view: viewReview },
    { re: /^\/mistakes$/, view: viewMistakes },
    { re: /^\/placement$/, view: viewPlacement },
    { re: /^\/profile$/, view: viewProfile },
    { re: /^\/teacher$/, view: viewTeacher, roles: ['teacher', 'admin'] },
    { re: /^\/teacher\/([\w-]+)$/, view: viewStudent, roles: ['teacher', 'admin'] },
    { re: /^\/admin$/, view: viewAdmin, roles: ['admin'] },
    { re: /^\/settings$/, view: viewSettings, roles: ['admin'] },
];

function Menu(user) {
    const items = [];
    if (user) {
        // a menupontok a features.js-bol jonnek; amit az admin elrejtett, nem latszik
        const { app, mine } = store.settingsNow();
        items.push(['#/', 'fa-house', 'Kezdőlap']);
        for (const f of FEATURES) if (f.menu !== false && featureOn(f.id, user, app, mine)) items.push([f.href, f.icon, f.label, f.badge]);
        if (user.role === 'admin') items.push(['#/admin', 'fa-user-gear', 'Admin']);
    } else {
        items.push(['#/', 'fa-house', 'Kezdőlap']);
        items.push(['#/exams', 'fa-award', 'Vizsgák']);
    }
    return items;
}

const ROLE_HU = { admin: 'admin', teacher: 'tanár', student: 'diák' };

async function DrawNav() {
    const user = store.currentUser();
    const hash = location.hash.replace(/^#/, '') || '/';
    let due = 0;
    if (user) { try { due = dueCount(await store.glossaryList()); } catch (e) { /* nem baj */ } }
    const items = Menu(user);
    const isActive = (href) => { const h = href.slice(1); return h === '/' ? hash === '/' : hash.startsWith(h); };
    document.getElementById('lp_menu_items').innerHTML = items.map(([href, icon, label, extra]) =>
        `<li class="nav-item"><a class="nav-link ${isActive(href) ? 'active' : ''}" href="${href}"><i class="fa-solid ${icon} me-1"></i>${label}${extra === 'due' && due ? `<span class="lp-badge-due">${due}</span>` : ''}</a></li>`).join('');
    document.getElementById('lp_user_menu').innerHTML = user
        ? `<li class="nav-item dropdown"><a class="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown"><i class="fa-solid fa-circle-user me-1"></i>${esc(user.full_name || user.email)} <span class="lp-role">${ROLE_HU[user.role] || user.role}</span></a>
             <ul class="dropdown-menu dropdown-menu-end">
               <li><a class="dropdown-item" href="#/profile"><i class="fa-solid fa-sliders me-2"></i>Beállítások (szint: ${esc(user.level)})</a></li>
               <li><a class="dropdown-item" href="#/report"><i class="fa-solid fa-chart-line me-2"></i>Heti jelentés</a></li>
               <li><a class="dropdown-item" href="#/placement"><i class="fa-solid fa-ruler me-2"></i>Szintfelmérő</a></li>
               <li><a class="dropdown-item" href="#/contact"><i class="fa-solid fa-envelope me-2"></i>Kapcsolat, hibabejelentés</a></li>
               <li><a class="dropdown-item" href="#" id="lp_logout"><i class="fa-solid fa-right-from-bracket me-2"></i>Kilépés</a></li>
             </ul></li>`
        : `<li class="nav-item"><a class="nav-link" href="#/contact"><i class="fa-solid fa-envelope me-1"></i>Kapcsolat</a></li><li class="nav-item"><a class="nav-link" href="#/login"><i class="fa-solid fa-right-to-bracket me-1"></i>Belépés</a></li>`;
    const tab = user ? [['#/', 'fa-house', 'Kezdő'], ['#/learn', 'fa-graduation-cap', 'Tanulás'], ['#/review', 'fa-repeat', 'Ismétlés'], ['#/glossary', 'fa-book', 'Szavak'], ['#/reels', 'fa-clapperboard', 'Reels']]
                     : [['#/', 'fa-house', 'Kezdő'], ['#/login', 'fa-right-to-bracket', 'Belépés']];
    const { app: ap, mine: mn } = store.settingsNow();
    document.getElementById('lp_tabbar').innerHTML = tab.filter(([href]) => { const f = user && featureOfPath(href.slice(1)); return !f || featureOn(f.id, user, ap, mn); }).map(([href, icon, label]) =>
        `<a href="${href}" class="${isActive(href) ? 'active' : ''}"><i class="fa-solid ${icon}"></i>${label}${href === '#/review' && due ? ` (${due})` : ''}</a>`).join('');
    const lo = document.getElementById('lp_logout');
    if (lo) lo.addEventListener('click', async (e) => { e.preventDefault(); await store.signOut(); location.hash = '#/'; Route(); });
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
    if (!r.open && !user) { location.hash = '#/login'; return; }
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

// emlekezteto: ha van esedekes szo es engedelyezett az ertesites, egyszer naponta szol
async function Remind() {
    const user = store.currentUser();
    if (!user || !('Notification' in window) || Notification.permission !== 'granted') return;
    const today = new Date().toDateString();
    if (localStorage.getItem('lp_last_remind') === today) return;
    const n = dueCount(await store.glossaryList());
    if (!n) return;
    localStorage.setItem('lp_last_remind', today);
    const reg = await navigator.serviceWorker?.getRegistration();
    const opts = { body: `${n} szó vár ismétlésre. Pár perc az egész!`, icon: 'icons/icon-192.png', tag: 'lp-review' };
    if (reg) reg.showNotification('LinguaPort – ismétlés', opts); else new Notification('LinguaPort – ismétlés', opts);
}

async function Start() {
    if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
    initWordPop();
    initAi();
    initActivity();
    try { await store.init(); } catch (e) { toast('Nem sikerült csatlakozni: ' + e.message, 5000); }
    if (!store.isDemo() && store.currentUser()) {
        const n = store.takeAuthNotice();
        if (n === 'confirmed') { toast('Sikeres megerősítés, üdv a LinguaPortban!', 4000); if (location.hash === '#/' || !location.hash) location.hash = '#/placement'; }
    }
    window.addEventListener('hashchange', Route);
    document.addEventListener('lp:glossary-changed', DrawNav);
    document.addEventListener('lp:auth-changed', Route);
    await Route();
    Remind();
    setInterval(Remind, 30 * 60 * 1000);
}

Start();
