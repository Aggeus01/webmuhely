// Kezdolap (bejelentkezve: sajat iranyitopult) es belepes.
import * as store from '../store.js';
import { CONFIG } from '../config.js';
import { IDLE_TEXT, idleBack, idleNotice } from '../idle.js';
import { esc, toast, levelBadge } from '../ui.js';
import { TYPES } from '../modules.js';
import { LEVEL_NAMES } from '../data/content.js';
import { todayHtml, loadPlanCtx, nowCardHtml, quickCardHtml } from './today.js';
import { renderReminderOffer } from '../reminder.js';
import { needsStart, activeGoal } from '../goal.js';
import { bindGoalAsk, goalAskHtml } from './goalask.js';
import { featureOfPath, featureOn, menuModel } from '../features.js';
import { DAILY_GOAL, streakInfo } from '../activity.js';
import { cupHome } from '../cup.js';
import { levelProgress, progressBar } from '../placement.js';
import { examResults, levelHistory, changeText, DateHu } from '../levelhistory.js';
import { methodOfferHtml, methodOfferStart } from '../methodoffer.js';
import { soloHomeHtml } from './solo.js';
import { forgetScreen, recentScreens } from '../resume.js';
import { PHONE_HELP, normalPhone } from '../phone.js';

// belepes elott csak a bemutatkozas latszik: a Londinium plakat, rajta a modszer bemutatoja (#/method)
const POINTS = [
    ['Angol szórend', 'Értsd meg, miért fontos a mondat helyes felépítése!', '<i class="abc" aria-hidden="true">A\nB C</i>'],
    ['Segédigék', 'Ismerd meg szerepüket és helyes használatukat!', '<i class="fa-solid fa-check"></i>'],
    ['Nyelvtani fogalmak', 'A magyar elnevezések pontos értelmezésével!', '<i class="fa-solid fa-book-open"></i>'],
    ['A már tanult anyag rendszerezése', 'Lásd az összefüggéseket, és használd magabiztosan!', '<i class="fa-solid fa-puzzle-piece"></i>'],
];
const BRUSH = 'M12 13L21 13L31 15L40 15L50 15L59 17L68 20L78 20L87 20L97 18L106 19L115 18L125 17L134 16L144 16L153 19L162 18L172 17L181 16L191 12L200 12L209 13L219 13L228 13L238 12L247 8L256 10L266 10L275 9L285 7L294 9L303 7L313 12L322 12L332 11L341 11L350 15L360 14L369 16L379 17L388 16L409 20L402 27L389 34L408 41L396 48L403 55L385 62L381 69L390 76L379 83L388 90L409 97L386 104L374 111L376 118L380 125L402 132L388 139L379 141L369 139L360 138L350 138L341 141L332 135L322 135L313 137L303 134L294 135L285 134L275 133L266 136L256 131L247 132L238 130L228 133L219 131L209 132L200 134L191 132L181 135L172 137L162 133L153 134L144 136L134 140L125 139L115 138L106 139L97 138L87 140L78 137L68 141L59 142L50 142L40 140L31 140L21 134L12 135L12 130L10 123L4 116L31 109L14 102L7 95L3 88L3 81L6 74L22 67L6 60L2 53L16 46L9 39L32 32L5 25Z';
// amiben mas, mint a tobbi oldal
const PROMISES = [
    ['Elmagyarázzuk a nyelvtant', 'Nem csak gyakoroltatjuk.', 'fa-person-chalkboard'],
    ['Szóbeli és levél <span class="text-nowrap">AI-val</span>, bármikor', 'Tanár nélkül is: kérdez, javít, pontoz.', 'fa-microphone'],
    ['Kérj személyes konzultációt!', 'Élő tanár segít, ha több kell.', 'fa-comments', '#/contact'],
];

function Intro() {
    const n = CONFIG.APP_NAME;
    const enter = `<div class="lp-poster-btns"><a href="#/placement" class="btn lp-poster-enter">Mérd fel a szinted 3 perc alatt</a>
        <a href="#/login" class="btn lp-poster-enter alt">Belépés, regisztráció</a></div>`;
    // az egesz plakat a kepernyo magassagahoz igazodik (--u), hogy a bemutato gorgetes nelkul latszodjon
    return `<section class="lp-poster">
        <div class="lp-poster-top">
            <svg class="lp-poster-wave" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 100C190 78 560 100 1000 0V100Z" fill="#610313"/></svg>
            <img class="lp-poster-city" src="img/london.webp" alt="" width="634" height="472">
            <img class="lp-poster-logo" src="icons/logo.svg" alt="" width="520" height="480">
            <div class="lp-poster-txt">
                <h1>${n.toUpperCase()}</h1>
                <p class="lp-poster-sub">Az angol nyelvtanulás új rendszere</p>
                <svg class="lp-poster-line" viewBox="0 0 900 24" preserveAspectRatio="none" aria-hidden="true"><path d="M0 23C240 2 560 -2 860 8C560 5 260 9 0 23Z" fill="#610313"/></svg>
                <div class="lp-poster-who"><p><b>Emberi módszer</b><span>szakemberektől, magyar anyanyelvűeknek, végtelen gyakorlással az AI-tól</span></p>
                    <p><b>20+ év</b><span>tanítás, angoltanári diploma, külföldi tapasztalat</span></p></div>
                <div class="lp-poster-box"><h2>Máshol gyakorolsz. <b>Itt meg is érted.</b></h2>
                    <p>Eddig miért nem ment? <b>Mert gyakoroltattak, de nem magyarázták el.</b></p>
                    <ul>${PROMISES.map(([t, d, ic, href]) => { const x = `<i class="fa-solid ${ic}"></i><span><b>${t}</b><small>${d}</small></span>`; return `<li>${href ? `<a href="${href}">${x}</a>` : `<div>${x}</div>`}</li>`; }).join('')}</ul></div>
                <ul class="lp-poster-list">${POINTS.map(([t, d, ic]) => `<li>${ic}<div><b>${t}</b><span>${d}</span></div></li>`).join('')}</ul>
                <div class="lp-poster-film" id="lp_film"></div>
                ${enter}
            </div>
        </div>
        <div class="lp-poster-end">
            <p><b>${n}</b> – Értsd meg a rendszert,<br>és válj <b>magabiztossá</b> az angol nyelvhasználatodban!</p>
            ${enter}
            <p class="lp-poster-brush"><svg viewBox="0 0 412 150" role="img" aria-label="Logikus rendszer. Magabiztos tudás."><path d="${BRUSH}" fill="#fff"/>
                <g fill="#610313" font-size="33" font-weight="700" font-style="italic" text-anchor="middle" transform="rotate(-4 206 75)"><text x="206" y="68">Logikus rendszer.</text><text x="206" y="110">Magabiztos tudás.</text></g></svg></p>
        </div>
    </section>`;
}

// a szint alatt: a meresek szerinti haladas, kulon a gyakorlas, es az uj felmeres; akinek meg nincs szintje, annak a szintfelmero
function LevelLine(user, course, history) {
    const known = history.now || user.level !== 'A1';      // felmerte, vagy maga allitotta be
    const button = `<a class="btn btn-sm ${known ? 'btn-outline-secondary' : 'btn-ink'} lp-lv-test" href="#/placement"><i class="fa-solid fa-ruler me-2"></i>${known ? 'Új felmérés' : 'Mérd fel a szinted 3 perc alatt'}</a>`;
    if (!history.now) return button;
    const p = levelProgress(user, course), change = changeText(history);
    return `<a class="lp-lv-line" href="#/placement"><span><b>${esc(change || `Felmérve: ${DateHu(history.now.date)}`)}</b></span></a>
        <a class="lp-lv-line" href="#/placement">${progressBar(p.pct)}<span>Gyakorlás: ${p.done}/${p.all} lecke</span></a>${button}`;
}

// belepve: koszones es a sajat pontok (osszes, mai, sorozat)
function MyHero(user, days, course, history, { reportOn, testOn }) {
    const st = streakInfo(days);
    const total = days.reduce((a, d) => a + d.score, 0);
    const [open, close] = reportOn ? ['<a class="lp-pts" href="#/report" title="Heti jelentés">', '</a>'] : ['<div class="lp-pts">', '</div>'];
    return `<section class="lp-hero lp-hero-me"><div class="lp-hero-inner">
        <div class="lp-hero-hi"><h1 class="lp-title">Szia, ${esc(GivenName(user))}!</h1>
            <p class="lp-lead mb-0">Szinted: ${levelBadge(user.level)} ${LEVEL_NAMES[user.level] || ''}</p>${testOn ? LevelLine(user, course, history) : ''}</div>
        ${open}
            <span class="main"><i class="fa-solid fa-star"></i><b>${total.toLocaleString('hu-HU')}</b><small>összes pontom</small></span>
            <span><i class="fa-solid fa-bullseye"></i><b>${st.today}<em>/${DAILY_GOAL}</em></b><small>mai pont</small></span>
            <span><i class="fa-solid fa-fire"></i><b>${st.current}</b><small>napos sorozat</small></span>
        ${close}
    </div></section>`;
}

// jatekok egy kattintasra: a Szorakozas menu jatekai, igy egy uj jatek magatol megjelenik itt is
const NOT_GAME = ['#/cup', '#/reels', '#/teach'];
function GamesHtml(user, app, mine) {
    const fun = menuModel(user, app, mine).groups.find(g => g.id === 'fun');
    const games = fun ? fun.sections.flatMap(s => s.items).filter(i => !NOT_GAME.includes(i.href)) : [];
    if (!games.length) return '<div id="lp_cup_home"></div>';
    return `<section class="lp-box lp-games"><h3><i class="fa-solid fa-gamepad text-danger me-2"></i>Játssz és tanulj <small>a játékért is pont jár</small></h3>
        <div class="lp-games-row">${games.map(g => `<a href="${g.href}" title="${esc(g.desc)}"><i class="fa-solid ${g.icon}"></i><span>${esc(g.label)}</span></a>`).join('')}</div>
        <div id="lp_cup_home"></div></section>`;
}

// a felbehagyott reszek, legfeljebb negy: a nyelvtant es a levelirast is onnan folytathatja, ahol abbahagyta
function resumeCardHtml(on) {
    const places = recentScreens(12).map(p => ({ ...p, part: featureOfPath(p.h.slice(1)) })).filter(p => !p.part || on(p.part.id)).slice(0, 4);
    if (!places.length) return '';
    return `<section class="lp-resume lp-resume-home"><span><b>Folytathatjuk? 😃</b><small>Onnan mész tovább, ahol abbahagytad.</small></span>
        <div>${places.map(({ h, t, part, elsewhere }) => {
            const name = part?.short || part?.label || t, where = [t !== name && t, elsewhere && 'a másik készülékeden'].filter(Boolean).join(', ');
            return `<div class="lp-resume-part"><a href="${esc(h)}"><i class="fa-solid ${part?.icon || 'fa-forward'}"></i><span><b>${esc(name)}</b>${where ? `<small>${esc(where)}</small>` : ''}</span></a>
                <button type="button" class="btn-close" data-forget="${esc(h)}" aria-label="${esc(name)}: ne ajánld fel"></button></div>`;
        }).join('')}</div></section>`;
}

export async function viewHome(main) {
    const user = store.currentUser();
    if (!user) {
        main.innerHTML = Intro();
        // a kep es a hang csak itt toltodik be, a belepett diakot nem lassitja
        import('./method.js').then(me => {
            const box = document.getElementById('lp_film');
            if (box) me.previewMethod(box);
        }).catch(e => console.error(e));
        return;
    }
    const [ctx, days, results] = await Promise.all([loadPlanCtx(), store.dayList().catch(() => []), examResults()]);
    // az uj diak elobb a 3 kerdest kapja meg
    if (needsStart(user, ctx.progress)) { location.replace('#/start'); return; }
    const { app, mine } = store.settingsNow();
    const on = (id) => featureOn(id, user, app, mine);
    // az elso napokban csak a nagy gomb es a jatekok latszanak, a tobbi osszecsukva
    const fresh = user.role === 'student' && !!activeGoal(user) && ctx.progress.length < 3 && !ctx.assignments.length;

    main.innerHTML = MyHero(user, days, ctx.course, levelHistory(user, ctx.progress, results), { reportOn: on('report'), testOn: on('placement') }) + `<div class="lp-page">
        ${store.isDemo() ? `<div class="lp-banner demo"><i class="fa-solid fa-flask"></i><div class="flex-grow-1">Bemutató mód: az adatok csak ebben a böngészőben vannak, AI nincs.</div></div>` : ''}
        ${on('quick') ? quickCardHtml(on('vocab')) : ''}
        ${goalAskHtml()}
        ${resumeCardHtml(on)}
        <div class="lp-now-row">${nowCardHtml(ctx)}${methodOfferHtml()}</div>
        ${soloHomeHtml()}
        ${GamesHtml(user, app, mine)}
        <div id="lp_remind"></div>
        ${fresh ? '<details class="lp-more"><summary>Mutass mindent</summary>' : ''}
        ${todayHtml(ctx, days)}
        ${fresh ? '</details>' : ''}
    </div>`;
    main.querySelector('.lp-resume-home')?.addEventListener('click', (e) => {
        const b = e.target.closest('[data-forget]');
        if (!b) return;
        forgetScreen(b.dataset.forget);
        const card = b.closest('.lp-resume-home');
        b.parentElement.remove();
        if (!card.querySelector('.lp-resume-part')) card.remove();
    });
    bindGoalAsk(main);
    methodOfferStart();
    if (on('cup')) cupHome(document.getElementById('lp_cup_home'), !fresh);
    renderReminderOffer(document.getElementById('lp_remind')).catch(e => console.error(e));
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
            <p class="text-muted small">Bemutató mód: kipróbálhatod bármelyik szerepkörrel. Az adatok csak ebben a böngészőben maradnak.</p>
            <div class="list-group">${users.map(u => `<button class="list-group-item list-group-item-action d-flex justify-content-between align-items-center" data-uid="${esc(u.id)}">
                <span><b>${esc(u.full_name)}</b><br><small class="text-muted">${{ admin: 'Admin: felhasználók, szerepek', teacher: 'Tanár: diákok, kiosztás, haladás', student: 'Diák' }[u.role]}${u.role === 'student' ? ' · ' + u.level + (u.only_assigned ? ' · csak kiosztott modulok' : '') : ''}</small></span>
                <span class="lp-role">${{ admin: 'admin', teacher: 'tanár', student: 'diák' }[u.role]}</span></button>`).join('')}</div>
            <button class="btn btn-link btn-sm mt-2 text-muted" id="lp_demo_reset">Bemutató adatok törlése</button>
        </div></div>`;
        main.querySelectorAll('[data-uid]').forEach(b => b.addEventListener('click', () => {
            try { store.demoLogin(b.dataset.uid); location.hash = idleBack(); } catch (e) { toast(e.message, 5000); }
        }));
        document.getElementById('lp_demo_reset').addEventListener('click', () => { store.demoReset(); toast('Törölve.'); viewLogin(main); });
        return;
    }
    const notice = store.takeAuthNotice();
    const noticeHtml = idleNotice() && !notice ? `<div class="alert alert-secondary small">${IDLE_TEXT}</div>`
        : notice === 'confirmed-elsewhere' ? '<div class="alert alert-success small">Az e-mail címed megerősítve. Most jelentkezz be.</div>'
        : notice.startsWith('error:') ? `<div class="alert alert-danger small">A link nem működött (lehet, hogy lejárt vagy már felhasználták): ${esc(notice.slice(6))}. Kérj újat lent.</div>` : '';
    main.innerHTML = `<div class="lp-page"><div class="lp-login lp-box">
        ${noticeHtml}
        <ul class="nav nav-tabs mb-3"><li class="nav-item"><a class="nav-link active" href="#" data-tab="in">Belépés</a></li>
            <li class="nav-item"><a class="nav-link" href="#" data-tab="up">Regisztráció</a></li></ul>
        <form id="lp_auth" novalidate>
            <div class="mb-2 d-none up-only"><label class="form-label">Teljes név</label><input class="form-control" name="name" autocomplete="name" placeholder="pl. Kovács Anna"></div>
            <div class="mb-2"><label class="form-label">E-mail</label><input class="form-control" name="email" type="email" required autocomplete="email" value="${esc(idleNotice()?.email || '')}"></div>
            <div class="mb-2"><label class="form-label">Jelszó</label><input class="form-control" name="password" type="password" required minlength="8" autocomplete="current-password">
                <div class="form-text d-none up-only">Legalább 8 karakter.</div></div>
            <div class="mb-3 d-none up-only"><label class="form-label">Jelszó még egyszer</label><input class="form-control" name="password2" type="password" autocomplete="new-password"></div>
            <div class="mb-3 d-none up-only"><label class="form-label" for="lp_auth_phone">Telefonszám <span class="text-muted">(nem kötelező)</span></label><input class="form-control" id="lp_auth_phone" name="phone" type="tel" autocomplete="tel" maxlength="30" placeholder="06 30 123 4567">
                <div class="form-text">Csak az oldal kezelői látják, ha fel kell hívniuk. Más nem.</div></div>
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
                location.hash = idleBack();
            } else {
                const name = f.name.value.trim();
                if (name.length < 3) { Err('Add meg a teljes neved.'); return; }
                if (pw.length < 8) { Err('A jelszó legalább 8 karakter legyen.'); return; }
                if (pw !== f.password2.value) { Err('A két jelszó nem egyezik.'); return; }
                const phone = normalPhone(f.phone.value);
                if (phone === null) { Err(PHONE_HELP); return; }
                const r = await store.signUp(email, pw, name, phone);
                if (r.needsConfirm) {
                    f.querySelectorAll('input').forEach(i => { i.value = ''; });
                    Ok(`<div class="alert alert-success mb-0"><b>Már csak egy lépés!</b> Küldtünk egy levelet ide: <b>${esc(email)}</b>. Kattints a benne lévő <b>megerősítő linkre</b>, és utána be tudsz lépni.
                        <span class="d-block mt-2"><b>Nem látod? Nézd meg a Spam mappát is.</b> A feladó: Londinium. Ha ott van, nyomd meg a levélben a „Nem spam” gombot, és utána kattints a megerősítésre.</span>
                        <small class="d-block mt-2">Pár perc múlva sincs sehol? <button type="button" class="btn btn-link btn-sm p-0 align-baseline" id="lp_resend">Küldd el újra</button></small></div>`);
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
export function HuError(m) {
    if (/captcha/i.test(m)) return 'Nem sikerült ellenőrizni, hogy nem robot vagy. Frissítsd az oldalt vagy az appot, kapcsold ki a reklámszűrőt, és próbáld újra.';
    if (/banned/i.test(m)) return 'Ezt a fiókot az admin kitiltotta.';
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
