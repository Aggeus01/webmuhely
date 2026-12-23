// Kezdolap (bejelentkezve: sajat iranyitopult) es belepes.
import * as store from '../store.js';
import { esc, toast, heroTraces, levelBadge } from '../ui.js';
import { visibleModules, moduleById, TYPES } from '../modules.js';
import { dueCount } from '../srs.js';
import { LEVEL_NAMES } from '../data/content.js';
import { renderToday, loadPlanCtx, nowCardHtml } from './today.js';
import { needsStart, activeGoal } from '../goal.js';
import { featureOn } from '../features.js';
import { cupHome } from '../cup.js';

function Hero(user) {
    return `<section class="lp-hero">${heroTraces()}<div class="lp-hero-inner">
        <div class="lp-overline">Angol nyelvvizsga-felkészítő · A1 – C1</div>
        <h1 class="lp-title">${user ? `Szia, ${esc(GivenName(user))}!` : 'Tanulj angolul nulláról a nyelvvizsgáig'}</h1>
        <p class="lp-lead">${user
            ? `Szinted: ${levelBadge(user.level)} ${LEVEL_NAMES[user.level] || ''}. Ma is egy kicsit előrébb jutunk.`
            : 'Nyelvtan magyarul elmagyarázva, olvasás ahol minden szóra rákattinthatsz, saját szószedet magyaros kiejtéssel, levélírás és beszéd AI segítővel. Telefonon is.'}</p>
        <div>${['Nyelvtan', 'Olvasás', 'Levélírás', 'Beszéd', 'Saját szószedet', 'AI segítő', 'Vizsgafelkészítés'].map(c => `<span class="lp-chip">${c}</span>`).join('')}</div>
        ${user ? '' : '<a href="#/login" class="btn btn-lp mt-3 px-4">Kezdjük! <i class="fa-solid fa-arrow-right ms-1"></i></a>'}
    </div></section>`;
}

const FEATURES = [
    ['fa-spell-check', 'Nyelvtan magyarul', 'A szórendtől az inverzióig, lépésről lépésre, azonnali visszajelzéssel.'],
    ['fa-hand-pointer', 'Kattints a szóra', 'Olvasás közben bármelyik szóra bökve látod a jelentését és a kiejtését (you = JÚ).'],
    ['fa-book', 'Saját szószedet', 'A kijelölt és elrontott szavak maguktól bekerülnek, és a program emlékeztet, mikor ismételj.'],
    ['fa-microphone', 'Mondd ki!', 'A telefon meghallgatja a kiejtésedet, és megmondja, érthető volt-e.'],
    ['fa-envelope', 'Levélírás AI-val', 'Megírod, az AI kijavítja, és magyarul elmagyarázza a hibáidat.'],
    ['fa-chalkboard-user', 'Tanároknak', 'Osztályok, modulok kiosztása, a diákok haladása és hibái egy helyen.'],
];

export async function viewHome(main) {
    const user = store.currentUser();
    if (!user) {
        main.innerHTML = Hero(null) + `<div class="lp-page"><div class="lp-tiles">${FEATURES.map(f =>
            `<div class="lp-tile"><div class="lp-tile-icon"><i class="fa-solid ${f[0]}"></i></div><div class="lp-tile-title">${f[1]}</div><p class="lp-tile-text">${f[2]}</p></div>`).join('')}</div>
            <div class="footer-note">LinguaPort · nyílt forráskódú tanulóoldal</div></div>`;
        return;
    }
    const ctx = await loadPlanCtx();
    const { gloss, assignments, progress, mistakes } = ctx;
    // az uj diak elobb a 3 kerdest kapja meg
    if (needsStart(user, progress)) { location.replace('#/start'); return; }
    const due = dueCount(gloss);
    const done = new Map(progress.map(p => [p.module_id, p.score]));
    const visible = visibleModules(user, assignments);
    const next = visible.find(m => m.type === 'grammar' && !done.has(m.id));
    const assigned = assignments.map(a => moduleById(a.module_id)).filter(Boolean);
    const topMistakes = Object.entries(mistakes.reduce((a, m) => { a[m.category] = (a[m.category] || 0) + 1; return a; }, {}))
        .sort((a, b) => b[1] - a[1]).slice(0, 3);

    // az elso napokban csak a nagy gomb latszik, a tobbi osszecsukva
    const fresh = user.role === 'student' && !!activeGoal(user) && done.size < 3 && !assigned.length;

    main.innerHTML = Hero(user) + `<div class="lp-page">
        ${store.isDemo() ? `<div class="lp-banner demo"><i class="fa-solid fa-flask"></i><div class="flex-grow-1">Bemutató mód: az adatok csak ebben a böngészőben vannak, AI nincs. A valódi belépéshez a README-ben leírt Supabase beállítás kell.</div></div>` : ''}
        ${nowCardHtml(ctx)}
        <div id="lp_cup_home"></div>
        ${fresh ? '<details class="lp-more"><summary>Mutass mindent</summary>' : ''}
        ${due ? `<div class="lp-banner"><i class="fa-solid fa-bell"></i><div class="flex-grow-1"><b>${due} szó</b> vár ismétlésre.</div><a href="#/review" class="btn btn-sm btn-lp">Ismétlés most</a></div>` : ''}
        ${'Notification' in window && Notification.permission === 'default' ? `<div class="lp-banner"><i class="fa-regular fa-bell"></i><div class="flex-grow-1">Kérsz napi emlékeztetőt, amikor szavak várnak ismétlésre?</div><button class="btn btn-sm btn-ink" id="lp_notif">Igen, kérek</button></div>` : ''}
        <div id="lp_today"></div>
        <div class="row g-3 mb-3">
            <div class="col-6 col-md-3"><div class="lp-box lp-stat"><div class="num">${gloss.length}</div><div class="lbl">szó a szószedetben</div></div></div>
            <div class="col-6 col-md-3"><div class="lp-box lp-stat"><div class="num">${due}</div><div class="lbl">ismétlésre vár</div></div></div>
            <div class="col-6 col-md-3"><div class="lp-box lp-stat"><div class="num">${done.size}</div><div class="lbl">elvégzett lecke</div></div></div>
            <div class="col-6 col-md-3"><div class="lp-box lp-stat"><div class="num">${mistakes.length}</div><div class="lbl">rögzített hiba</div></div></div>
        </div>
        ${assigned.length ? `<div class="lp-section-title"><i class="fa-solid fa-thumbtack"></i>Tanárod kiosztotta</div>
            <div class="lp-tiles mb-4">${assigned.map(m => Tile(m, done)).join('')}</div>` : ''}
        <div class="lp-section-title"><i class="fa-solid fa-route"></i>Folytasd innen</div>
        <div class="lp-tiles mb-4">
            ${next ? Tile(next, done, 'Következő lecke') : ''}
            <a class="lp-tile" href="#/review"><div class="lp-tile-icon"><i class="fa-solid fa-repeat"></i></div><div class="lp-tile-title">Szóismétlés</div><div class="lp-tile-sub">${due} esedékes</div><p class="lp-tile-text">Leírás, kimondás és mondatalkotás a saját szavaiddal.</p></a>
            <a class="lp-tile" href="#/books"><div class="lp-tile-icon"><i class="fa-solid fa-book-open-reader"></i></div><div class="lp-tile-title">Könyvtár</div><p class="lp-tile-text">Hosszú könyvek (10 000+ szó) lapozva, minden oldal után kérdéssel.</p></a>
            <a class="lp-tile" href="#/learn/reading"><div class="lp-tile-icon"><i class="fa-solid fa-book-open"></i></div><div class="lp-tile-title">Olvass valamit</div><p class="lp-tile-text">Kattints az ismeretlen szavakra, és mentsd el őket.</p></a>
            ${topMistakes.length ? `<a class="lp-tile" href="#/mistakes"><div class="lp-tile-icon"><i class="fa-solid fa-bug"></i></div><div class="lp-tile-title">Gyakori hibáid</div>
                <p class="lp-tile-text">${topMistakes.map(([c, n]) => `${esc(c)} (${n})`).join(', ')}</p></a>` : ''}
            ${user.level === 'A1' && !done.size ? `<a class="lp-tile" href="#/placement"><div class="lp-tile-icon"><i class="fa-solid fa-ruler"></i></div><div class="lp-tile-title">Szintfelmérő</div><p class="lp-tile-text">Nem nulláról kezdesz? 15 kérdés, és beállítom a szintedet.</p></a>` : ''}
        </div>
        ${fresh ? '</details>' : ''}
    </div>`;
    const { app, mine } = store.settingsNow();
    if (featureOn('cup', user, app, mine)) cupHome(document.getElementById('lp_cup_home'), !fresh);
    renderToday(document.getElementById('lp_today'), ctx).catch(e => console.error(e));
    const nb = document.getElementById('lp_notif');
    if (nb) nb.addEventListener('click', async () => {
        const p = await Notification.requestPermission();
        toast(p === 'granted' ? 'Rendben, szólok, ha ismételni kell.' : 'Az értesítés nincs engedélyezve.');
        viewHome(main);
    });
}

export function Tile(m, done = new Map(), flag = '', assigned = false) {
    const isDone = done.has(m.id);
    return `<a class="lp-tile ${isDone ? 'done' : ''} ${assigned ? 'assigned' : ''}" href="${m.href || '#/m/' + m.id}">
        ${isDone ? `<span class="lp-tile-flag done"><i class="fa-solid fa-check"></i> ${done.get(m.id)}%</span>` : (assigned ? '<span class="lp-tile-flag assigned">kiosztva</span>' : (flag ? `<span class="lp-tile-flag assigned">${esc(flag)}</span>` : ''))}
        <div class="lp-tile-icon"><i class="fa-solid ${m.icon || (TYPES[m.type] || { icon: 'fa-list-check' }).icon}"></i></div>
        <div class="lp-tile-title">${esc(m.title)}</div>
        <div class="lp-tile-sub">${levelBadge(m.level)} ${(TYPES[m.type] || { name: m.typeName || 'Feladat' }).name}${m.sub ? ' · ' + esc(m.sub) : ''}</div>
    </a>`;
}

export async function viewLogin(main) {
    if (store.currentUser()) { location.hash = '#/'; return; }
    if (store.isDemo()) {
        const users = store.demoUsers();
        main.innerHTML = `<div class="lp-page"><div class="lp-login lp-box">
            <h3><i class="fa-solid fa-flask me-2 text-danger"></i>Bemutató belépés</h3>
            <p class="text-muted small">A Supabase még nincs beállítva, ezért kipróbálhatod bármelyik szerepkörrel. Az adatok csak ebben a böngészőben maradnak.</p>
            <div class="list-group">${users.map(u => `<button class="list-group-item list-group-item-action d-flex justify-content-between align-items-center" data-uid="${esc(u.id)}">
                <span><b>${esc(u.full_name)}</b><br><small class="text-muted">${{ admin: 'Admin: felhasználók, szerepek', teacher: 'Tanár: diákok, kiosztás, haladás', student: 'Diák' }[u.role]}${u.role === 'student' ? ' · ' + u.level + (u.only_assigned ? ' · csak kiosztott modulok' : '') : ''}</small></span>
                <span class="lp-role">${{ admin: 'admin', teacher: 'tanár', student: 'diák' }[u.role]}</span></button>`).join('')}</div>
            <button class="btn btn-link btn-sm mt-2 text-muted" id="lp_demo_reset">Bemutató adatok törlése</button>
        </div></div>`;
        main.querySelectorAll('[data-uid]').forEach(b => b.addEventListener('click', () => {
            store.demoLogin(b.dataset.uid);
            location.hash = '#/';
        }));
        document.getElementById('lp_demo_reset').addEventListener('click', () => { store.demoReset(); toast('Törölve.'); viewLogin(main); });
        return;
    }
    const notice = store.takeAuthNotice();
    const noticeHtml = notice === 'confirmed-elsewhere' ? '<div class="alert alert-success small">Az e-mail címed megerősítve. Most jelentkezz be.</div>'
        : notice.startsWith('error:') ? `<div class="alert alert-danger small">A link nem működött (lehet, hogy lejárt vagy már felhasználták): ${esc(notice.slice(6))}. Kérj újat lent.</div>` : '';
    main.innerHTML = `<div class="lp-page"><div class="lp-login lp-box">
        ${noticeHtml}
        <ul class="nav nav-tabs mb-3"><li class="nav-item"><a class="nav-link active" href="#" data-tab="in">Belépés</a></li>
            <li class="nav-item"><a class="nav-link" href="#" data-tab="up">Regisztráció</a></li></ul>
        <form id="lp_auth" novalidate>
            <div class="mb-2 d-none up-only"><label class="form-label">Teljes név</label><input class="form-control" name="name" autocomplete="name" placeholder="pl. Kovács Anna"></div>
            <div class="mb-2"><label class="form-label">E-mail</label><input class="form-control" name="email" type="email" required autocomplete="email"></div>
            <div class="mb-2"><label class="form-label">Jelszó</label><input class="form-control" name="password" type="password" required minlength="8" autocomplete="current-password">
                <div class="form-text d-none up-only">Legalább 8 karakter.</div></div>
            <div class="mb-3 d-none up-only"><label class="form-label">Jelszó még egyszer</label><input class="form-control" name="password2" type="password" autocomplete="new-password"></div>
            <button class="btn btn-lp w-100" type="submit" id="lp_auth_btn">Belépés</button>
            <div class="small mt-2" id="lp_auth_msg"></div>
            <button class="btn btn-link btn-sm p-0 mt-2" type="button" id="lp_forgot">Elfelejtettem a jelszavam</button>
        </form>
        <p class="small text-muted mt-3 mb-0">Regisztráció után e-mailt küldünk: a benne lévő linkre kattintva igazolod, hogy a cím a tiéd. Diákként kezdesz, tanári jogot az admin ad.</p>
    </div></div>`;
    let mode = 'in';
    const f = document.getElementById('lp_auth');
    const msg = document.getElementById('lp_auth_msg');
    const Err = (t) => { msg.className = 'small mt-2 text-danger'; msg.textContent = t; };
    const Ok = (html) => { msg.className = 'small mt-2'; msg.innerHTML = html; };
    const ResendButton = (email) => {
        const b = document.getElementById('lp_resend');
        if (b) b.addEventListener('click', async () => {
            try { await store.resendConfirm(email); toast('Újra elküldtük a megerősítő levelet.'); } catch (e) { Err(HuError(e.message)); }
        });
    };
    main.querySelectorAll('[data-tab]').forEach(a => a.addEventListener('click', (e) => {
        e.preventDefault();
        mode = a.dataset.tab;
        main.querySelectorAll('[data-tab]').forEach(x => x.classList.toggle('active', x === a));
        main.querySelectorAll('.up-only').forEach(x => x.classList.toggle('d-none', mode === 'in'));
        f.password.autocomplete = mode === 'in' ? 'current-password' : 'new-password';
        document.getElementById('lp_auth_btn').textContent = mode === 'in' ? 'Belépés' : 'Regisztráció';
        msg.textContent = '';
    }));
    document.getElementById('lp_forgot').addEventListener('click', async () => {
        const email = f.email.value.trim();
        if (!email) { Err('Írd be fent az e-mail címed, aztán kattints ide újra.'); return; }
        try { await store.resetPassword(email); Ok('<span class="text-success">Elküldtük a jelszó-visszaállító levelet. Nézd meg a postafiókodat (a Spam mappát is).</span>'); }
        catch (e) { Err(HuError(e.message)); }
    });
    f.addEventListener('submit', async (e) => {
        e.preventDefault();
        msg.textContent = '';
        const email = f.email.value.trim().toLowerCase();
        const pw = f.password.value;
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { Err('Adj meg egy érvényes e-mail címet.'); return; }
        const btn = document.getElementById('lp_auth_btn');
        btn.disabled = true;
        try {
            if (mode === 'in') {
                await store.signIn(email, pw);
                location.hash = '#/';
            } else {
                const name = f.name.value.trim();
                if (name.length < 3) { Err('Add meg a teljes neved.'); return; }
                if (pw.length < 8) { Err('A jelszó legalább 8 karakter legyen.'); return; }
                if (pw !== f.password2.value) { Err('A két jelszó nem egyezik.'); return; }
                const r = await store.signUp(email, pw, name);
                if (r.needsConfirm) {
                    f.querySelectorAll('input').forEach(i => { i.value = ''; });
                    Ok(`<div class="alert alert-success mb-0"><b>Már csak egy lépés!</b> Küldtünk egy levelet ide: <b>${esc(email)}</b>. Kattints a benne lévő <b>megerősítő linkre</b>, és utána be tudsz lépni.<br>
                        <small>Nem jött meg pár perc alatt? Nézd meg a Spam / Promóciók mappát, vagy <button type="button" class="btn btn-link btn-sm p-0 align-baseline" id="lp_resend">küldd el újra</button>.</small></div>`);
                    ResendButton(email);
                } else location.hash = '#/start';
            }
        } catch (ex) {
            if (/not confirmed/i.test(ex.message)) {
                Ok(`<span class="text-danger">Ez az e-mail cím még nincs megerősítve. Kattints a regisztrációs levélben lévő linkre.</span> <button type="button" class="btn btn-link btn-sm p-0 align-baseline" id="lp_resend">Levél újraküldése</button>`);
                ResendButton(email);
            } else Err(HuError(ex.message));
        } finally { btn.disabled = false; }
    });
}

// a Supabase angol hibauzenetei magyarul
function HuError(m) {
    if (/Invalid login/i.test(m)) return 'Hibás e-mail vagy jelszó.';
    if (/already registered|already been registered/i.test(m)) return 'Ezzel az e-mail címmel már regisztráltak. Lépj be, vagy kérj új jelszót.';
    if (/rate limit|too many|seconds/i.test(m)) return 'Túl sok próbálkozás vagy levél rövid idő alatt. Várj pár percet, és próbáld újra.';
    if (/Password should|weak/i.test(m)) return 'Túl gyenge jelszó. Legyen legalább 8 karakter, és ne legyen túl egyszerű.';
    if (/invalid.*email|Unable to validate email/i.test(m)) return 'Ez az e-mail cím nem tűnik érvényesnek.';
    return m;
}

// uj jelszo megadasa a jelszo-visszaallito link utan
export function viewNewPassword(main) {
    const user = store.currentUser();
    if (!user) { location.hash = '#/login'; return; }
    main.innerHTML = `<div class="lp-page"><div class="lp-login lp-box">
        <h3><i class="fa-solid fa-key me-2 text-danger"></i>Új jelszó</h3>
        <form id="lp_np"><div class="mb-2"><label class="form-label">Új jelszó</label><input class="form-control" name="p1" type="password" minlength="8" required autocomplete="new-password"></div>
        <div class="mb-3"><label class="form-label">Még egyszer</label><input class="form-control" name="p2" type="password" required autocomplete="new-password"></div>
        <button class="btn btn-lp w-100">Mentés</button><div class="small text-danger mt-2" id="lp_np_err"></div></form></div></div>`;
    document.getElementById('lp_np').addEventListener('submit', async (e) => {
        e.preventDefault();
        const err = document.getElementById('lp_np_err');
        if (e.target.p1.value.length < 8) { err.textContent = 'Legalább 8 karakter legyen.'; return; }
        if (e.target.p1.value !== e.target.p2.value) { err.textContent = 'A két jelszó nem egyezik.'; return; }
        try { await store.setNewPassword(e.target.p1.value); toast('Az új jelszavad elmentve.'); location.hash = '#/'; }
        catch (ex) { err.textContent = HuError(ex.message); }
    });
}

// megszolitas: magyar nevnel a keresztnev lehet elol vagy hatul is ("Bajzáth Dénes" / "Dénes Bajzáth"),
// ezert gyakori keresztnevek alapjan valasztunk, kulonben az elso szo
const GIVEN = new Set(('dori dani gabi zsuzsi kati evi peti feri jozsi pisti laci adam adrienn agnes agota akos albert aleksz alexandra alexa alfonz almos aliz amalia andi andras andrea aniko anita anna annamaria antal anett aron artur attila balazs barbara barnabas bela bence bendeguz bernadett bianka boglarka bálint balint benedek botond brigitta csaba csilla daniel daniella david denes dezso dora dorina dorottya edina edit elemer eniko emese emma erik erika erno erzsebet eszter eva ferenc fanni flora gabor gabriella gergely gergo gizella gyorgy gyula hajnalka hanna helga henrik ibolya ildiko ilona imre istvan ivett izabella janos jozsef judit julia julianna kamilla karoly katalin kata kinga klara kristof krisztian krisztina laszlo laura lajos lili lilla levente luca marcell marta marton maria marianna marika matyas mate melinda mihaly miklos milan monika nikolett nikoletta nora norbert oliver orsolya otto panna patrik peter petra piroska rajmund reka renata richard robert roland rozalia sandor sara sebestyen szabolcs szilard szilvia tamas tibor timea timi tunde vanda veronika viktor viktoria vilma vince zita zoltan zsofia zsolt zsuzsanna zsuzsa').split(' '));
export function GivenName(user) {
    const parts = String(user.full_name || '').trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return user.email || '';
    const plain = w => w.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    return parts.find(w => GIVEN.has(plain(w))) || parts[0];
}
