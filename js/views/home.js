// Kezdolap (bejelentkezve: sajat iranyitopult) es belepes.
import * as store from '../store.js';
import { esc, toast, heroTraces, levelBadge } from '../ui.js';
import { visibleModules, moduleById, TYPES } from '../modules.js';
import { dueCount } from '../srs.js';
import { LEVEL_NAMES } from '../data/content.js';

function Hero(user) {
    return `<section class="lp-hero">${heroTraces()}<div class="lp-hero-inner">
        <div class="lp-overline">Angol nyelvvizsga-felkészítő · A1 – C1</div>
        <h1 class="lp-title">${user ? `Szia, ${esc((user.full_name || '').split(' ').slice(-1)[0] || user.email)}!` : 'Tanulj angolul nulláról a nyelvvizsgáig'}</h1>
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
    const [gloss, assignments, progress, mistakes] = await Promise.all([
        store.glossaryList(), store.assignmentsFor(), store.progressList(), store.mistakeList(),
    ]);
    const due = dueCount(gloss);
    const done = new Map(progress.map(p => [p.module_id, p.score]));
    const visible = visibleModules(user, assignments);
    const next = visible.find(m => m.type === 'grammar' && !done.has(m.id));
    const assigned = assignments.map(a => moduleById(a.module_id)).filter(Boolean);
    const topMistakes = Object.entries(mistakes.reduce((a, m) => { a[m.category] = (a[m.category] || 0) + 1; return a; }, {}))
        .sort((a, b) => b[1] - a[1]).slice(0, 3);

    main.innerHTML = Hero(user) + `<div class="lp-page">
        ${store.isDemo() ? `<div class="lp-banner demo"><i class="fa-solid fa-flask"></i><div class="flex-grow-1">Bemutató mód: az adatok csak ebben a böngészőben vannak, AI nincs. A valódi belépéshez a README-ben leírt Supabase beállítás kell.</div></div>` : ''}
        ${due ? `<div class="lp-banner"><i class="fa-solid fa-bell"></i><div class="flex-grow-1"><b>${due} szó</b> vár ismétlésre.</div><a href="#/review" class="btn btn-sm btn-lp">Ismétlés most</a></div>` : ''}
        ${'Notification' in window && Notification.permission === 'default' ? `<div class="lp-banner"><i class="fa-regular fa-bell"></i><div class="flex-grow-1">Kérsz napi emlékeztetőt, amikor szavak várnak ismétlésre?</div><button class="btn btn-sm btn-ink" id="lp_notif">Igen, kérek</button></div>` : ''}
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
            <a class="lp-tile" href="#/learn/reading"><div class="lp-tile-icon"><i class="fa-solid fa-book-open"></i></div><div class="lp-tile-title">Olvass valamit</div><p class="lp-tile-text">Kattints az ismeretlen szavakra, és mentsd el őket.</p></a>
            ${topMistakes.length ? `<a class="lp-tile" href="#/mistakes"><div class="lp-tile-icon"><i class="fa-solid fa-bug"></i></div><div class="lp-tile-title">Gyakori hibáid</div>
                <p class="lp-tile-text">${topMistakes.map(([c, n]) => `${esc(c)} (${n})`).join(', ')}</p></a>` : ''}
            ${user.level === 'A1' && !done.size ? `<a class="lp-tile" href="#/placement"><div class="lp-tile-icon"><i class="fa-solid fa-ruler"></i></div><div class="lp-tile-title">Szintfelmérő</div><p class="lp-tile-text">Nem nulláról kezdesz? 15 kérdés, és beállítom a szintedet.</p></a>` : ''}
        </div>
    </div>`;
    const nb = document.getElementById('lp_notif');
    if (nb) nb.addEventListener('click', async () => {
        const p = await Notification.requestPermission();
        toast(p === 'granted' ? 'Rendben, szólok, ha ismételni kell.' : 'Az értesítés nincs engedélyezve.');
        viewHome(main);
    });
}

export function Tile(m, done = new Map(), flag = '', assigned = false) {
    const isDone = done.has(m.id);
    return `<a class="lp-tile ${isDone ? 'done' : ''} ${assigned ? 'assigned' : ''}" href="#/m/${m.id}">
        ${isDone ? `<span class="lp-tile-flag done"><i class="fa-solid fa-check"></i> ${done.get(m.id)}%</span>` : (assigned ? '<span class="lp-tile-flag assigned">kiosztva</span>' : (flag ? `<span class="lp-tile-flag assigned">${esc(flag)}</span>` : ''))}
        <div class="lp-tile-icon"><i class="fa-solid ${m.icon || TYPES[m.type].icon}"></i></div>
        <div class="lp-tile-title">${esc(m.title)}</div>
        <div class="lp-tile-sub">${levelBadge(m.level)} ${TYPES[m.type].name}${m.sub ? ' · ' + esc(m.sub) : ''}</div>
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
    main.innerHTML = `<div class="lp-page"><div class="lp-login lp-box">
        <ul class="nav nav-tabs mb-3"><li class="nav-item"><a class="nav-link active" href="#" data-tab="in">Belépés</a></li>
            <li class="nav-item"><a class="nav-link" href="#" data-tab="up">Regisztráció</a></li></ul>
        <form id="lp_auth">
            <div class="mb-2 d-none" id="lp_name_row"><label class="form-label">Teljes név</label><input class="form-control" name="name" autocomplete="name"></div>
            <div class="mb-2"><label class="form-label">E-mail</label><input class="form-control" name="email" type="email" required autocomplete="email"></div>
            <div class="mb-3"><label class="form-label">Jelszó</label><input class="form-control" name="password" type="password" required minlength="6" autocomplete="current-password"></div>
            <button class="btn btn-lp w-100" type="submit" id="lp_auth_btn">Belépés</button>
            <div class="text-danger small mt-2" id="lp_auth_err"></div>
            <button class="btn btn-link btn-sm p-0 mt-2" type="button" id="lp_forgot">Elfelejtettem a jelszavam</button>
        </form>
        <p class="small text-muted mt-3 mb-0">Regisztráció után diákként kezdesz. Tanári jogot az admin ad.</p>
    </div></div>`;
    let mode = 'in';
    const f = document.getElementById('lp_auth');
    main.querySelectorAll('[data-tab]').forEach(a => a.addEventListener('click', (e) => {
        e.preventDefault();
        mode = a.dataset.tab;
        main.querySelectorAll('[data-tab]').forEach(x => x.classList.toggle('active', x === a));
        document.getElementById('lp_name_row').classList.toggle('d-none', mode === 'in');
        document.getElementById('lp_auth_btn').textContent = mode === 'in' ? 'Belépés' : 'Regisztráció';
    }));
    document.getElementById('lp_forgot').addEventListener('click', async () => {
        const email = f.email.value.trim();
        if (!email) { document.getElementById('lp_auth_err').textContent = 'Írd be az e-mail címed.'; return; }
        try { await store.resetPassword(email); toast('Elküldtük a jelszó-visszaállító levelet.'); } catch (e) { document.getElementById('lp_auth_err').textContent = e.message; }
    });
    f.addEventListener('submit', async (e) => {
        e.preventDefault();
        const err = document.getElementById('lp_auth_err');
        err.textContent = '';
        try {
            if (mode === 'in') {
                await store.signIn(f.email.value.trim(), f.password.value);
                location.hash = '#/';
            } else {
                const r = await store.signUp(f.email.value.trim(), f.password.value, f.name.value.trim());
                if (r.needsConfirm) err.innerHTML = '<span class="text-success">Elküldtük a megerősítő levelet. Kattints a benne lévő linkre, utána be tudsz lépni.</span>';
                else location.hash = '#/placement';
            }
        } catch (ex) {
            err.textContent = /Invalid login/i.test(ex.message) ? 'Hibás e-mail vagy jelszó.' : ex.message;
        }
    });
}
