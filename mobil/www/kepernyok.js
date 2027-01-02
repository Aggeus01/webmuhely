// Az app saját képernyői (a szavaké: szavak.js).
import * as store from '../../js/store.js';
import { speak, toast } from '../../js/ui.js';
import { GivenName, HuError, viewLogin } from '../../js/views/home.js';
import { IDLE_TEXT, idleBack, idleNotice } from '../../js/idle.js';
import { bindGoalAsk, goalAskHtml } from '../../js/views/goalask.js';
import { loadPlanCtx } from '../../js/views/today.js';
import { buildPlan, streakInfo, todayKinds, logActivity, DAILY_GOAL } from '../../js/activity.js';
import { activeGoal, goalText, leftText, needsStart, testPending } from '../../js/goal.js';
import { chase } from '../../js/cup.js';
import { openAi } from '../../js/ai.js';
import { featureOfPath } from '../../js/features.js';
import { examsOf, EXAM_INFO, EXAM_LINKS, passText } from '../../js/data/exams.js';
import { LEVEL_NAMES } from '../../js/data/content.js';
import { loadBooks, booksError } from '../../js/data/books/load.js';
import { reminderAt, reminderOn, reminderOff, reminderSignOut, renderReminderOffer } from '../../js/reminder.js';
import { armMethod, viewMethod } from '../../js/views/method.js';
import { methodLength } from '../../js/methodoffer.js';
import { placeElsewhere, placeDone } from '../../js/sync.js';
import { recentScreens } from '../../js/resume.js';
import { placementStart } from '../../js/placement.js';
import { nextCourseStep } from '../../js/goal.js';
import { PHONE_HELP, normalPhone } from '../../js/phone.js';
import { adminTabs } from '../../js/views/adminshell.js';
import { mySteps } from '../../js/mypackages.js';
import { temak, jatekok, eszkozok, VIZSGAK, be } from './menu.js';
import { EGYENLET, MONDATOK } from './egyenlet.js';
import { $, $$, esc, ic, mix, fejlec, csik, sor, szintSor, varunk, kint, WEB, SZINTEK } from './kozos.js';

const DOW = ['V', 'H', 'K', 'Sze', 'Cs', 'P', 'Szo'];
const szam = n => n.toLocaleString('hu-HU');
const szintem = () => { const l = store.currentUser()?.level; return SZINTEK.includes(l) ? l : 'A1'; };
const koszon = () => { const o = new Date().getHours(); return o < 4 || o >= 18 ? 'Jó estét' : o < 10 ? 'Jó reggelt' : 'Szia'; };

// ---------- belépés előtt ----------
let hang = null;
// a bemutató hangja egyben töltődik be, így a fejezetek között ugrani is lehet
function hangTolt() { return hang ||= fetch('audio/modszer.mp3').then(r => r.blob()).then(b => { window.lpModszerHang = URL.createObjectURL(b); }).catch(() => { hang = null; }); }
export async function modszer(main) { await hangTolt(); armMethod(); return viewMethod(main); }

// a bemutató képe: a rajzolt tanár a táblánál, koppintásra indul a felmondott előadás
const videoKep = (cim) => `<a class="video" href="#/method" aria-label="A Londinium módszer bemutatása, indítás"><span class="videokep"></span><i class="lej">${ic('fa-play')}</i><span class="videocim">${cim}<small>${methodLength()} perc</small></span></a>`;
async function videoRajz(main) {
    const d = $('.videokep', main);
    try { const st = await import('../../js/methodstage.js'); if (d?.isConnected) st.createStage(d, { poster: true }).render(st.T('c4') + 0.6); } catch (e) { /* kép nélkül is indítható */ }
}

function udvozlo(main) {
    main.innerHTML = `<section class="udv"><img class="fotoh" src="foto/nyito.webp" alt=""><img class="jelv" src="logo.webp" alt="Londinium"><h1>Angolul, a nulláról a nyelvvizsgáig</h1>${videoKep('A Londinium módszer')}<div><a class="gomb" href="#/login?uj">Regisztrálok</a><a class="gomb ures" href="#/login">Van már fiókom, belépek</a><span class="alul"><a class="link" href="#/placement">Szintfelmérő, 3 perc</a><a class="link" href="#/contact">Kapcsolat</a></span></div></section>`;
    hangTolt(); videoRajz(main);
}

export function belepes(main) {
    if (store.currentUser()) { location.replace('#/'); return; }
    if (store.isDemo()) return viewLogin(main);
    let uj = location.hash.endsWith('?uj');
    const rajz = () => {
        main.innerHTML = fejlec(uj ? 'Új fiók' : 'Belépés') + `<form class="belso urlap" novalidate>
            <h1>${uj ? 'Kezdjük el' : 'Üdv újra'}</h1><p class="halk">${uj ? 'Ezzel a fiókkal a weboldalon is beléphetsz.' : idleNotice() ? IDLE_TEXT : 'Ugyanaz a fiók, mint a weboldalon.'}</p>
            ${uj ? '<label>Teljes név<input name="nev" autocomplete="name"></label>' : ''}
            <label>E-mail<input name="email" type="email" autocomplete="email" autocapitalize="off" value="${esc(idleNotice()?.email || '')}"></label>
            <label>Jelszó<span class="jelszo"><input name="jelszo" type="password" autocomplete="${uj ? 'new-password' : 'current-password'}"><button type="button" data-szem aria-label="Jelszó mutatása">${ic('fa-eye')}</button></span></label>
            ${uj ? '<label>Telefonszám (nem kötelező)<input name="telefon" type="tel" autocomplete="tel" maxlength="30" placeholder="06 30 123 4567"></label>' : ''}
            <p class="uzenet" role="alert"></p><button class="gomb">${uj ? 'Regisztráció' : 'Belépés'}</button>
            <button type="button" class="gomb vil" data-valt>${uj ? 'Már van fiókom' : 'Új vagyok, regisztrálok'}</button>
            ${uj ? '' : '<button type="button" class="link" data-elf>Elfelejtettem a jelszavam</button>'}</form>`;
        const u = main.querySelector('form'), m = $('.uzenet', main), hiba = t => { m.className = 'uzenet hiba'; m.textContent = t; };
        $('[data-valt]', main).onclick = () => { uj = !uj; rajz(); };
        $('[data-szem]', main).onclick = () => { u.jelszo.type = u.jelszo.type === 'password' ? 'text' : 'password'; };
        if (!uj) $('[data-elf]', main).onclick = () => kint(WEB + '#/login');
        const ujra = (email, elott) => {
            m.className = 'uzenet'; m.innerHTML = `${elott} <button type="button" class="link">Levél újraküldése</button>`;
            $('button', m).onclick = async () => { try { await store.resendConfirm(email); toast('Újra elküldtük a levelet.'); } catch (e) { hiba(HuError(e.message)); } };
        };
        u.onsubmit = async (e) => {
            e.preventDefault(); m.textContent = '';
            const email = u.email.value.trim().toLowerCase(), pw = u.jelszo.value, b = $('.gomb', u);
            if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return hiba('Adj meg egy érvényes e-mail címet.');
            if (uj && u.nev.value.trim().length < 3) return hiba('Add meg a teljes neved.');
            if (pw.length < (uj ? 8 : 1)) return hiba(uj ? 'A jelszó legalább 8 karakter legyen.' : 'Írd be a jelszavad.');
            const tel = uj ? normalPhone(u.telefon.value) : '';
            if (tel === null) return hiba(PHONE_HELP);
            b.disabled = true;
            try {
                if (uj) {
                    const r = await store.signUp(email, pw, u.nev.value.trim(), tel);
                    if (r.needsConfirm) { uj = false; u.jelszo.value = ''; ujra(email, `<b>Már csak egy lépés!</b> Küldtünk egy levelet ide: <b>${esc(email)}</b>. Nyisd meg a benne lévő linket, aztán gyere vissza ide, és lépj be. Ha nem látod, nézd meg a Spam mappát is.`); return; }
                    location.replace('#/start');
                } else { await store.signIn(email, pw); location.replace(idleBack()); }
                document.dispatchEvent(new CustomEvent('lon:belepett'));
            } catch (ex) {
                if (/not confirmed/i.test(ex.message)) ujra(email, 'Ez a cím még nincs megerősítve. Nyisd meg a regisztrációs levélben lévő linket.');
                else hiba(navigator.onLine ? HuError(ex.message) : 'Nincs internet. A belépéshez kapcsolódj a hálózathoz.');
            } finally { b.disabled = false; }
        };
    };
    rajz();
}

// ---------- kezdő ----------
const csempe = (t, cls) => `<a class="csempe ${cls}" data-t="${t.id}" href="#${t.href || '/t/' + t.id}"><img src="foto/${t.id}.webp" alt="" loading="lazy"><span><b>${t.name}</b><small>${t.sub}</small></span></a>`;
const ALAK = { nyelvtan: 'magas', utazas: 'szeles' };

// a tanfolyam metróvonalként: minden megálló egy lecke, az első a módszer bemutatója
function vonal(user, pct) {
    if (!be('course')) return '';
    const sajatok = mySteps();      // csak a csomagjában levő leckék a megállók
    const innen = placementStart(user, pct), most = sajatok.includes(innen) ? innen : nextCourseStep(user.level, pct), latta = !!localStorage.getItem('lp_method_seen'), kesz = sajatok.filter(s => pct[s.id] >= 100).length;
    const elso = !latta && !kesz, i = most ? sajatok.indexOf(most) : Math.max(0, sajatok.length - 1), tol = Math.max(0, i - (elso ? 0 : 3));
    const allo = (href, nev, le, cls, jel) => `<a class="allo ${cls}" href="#${href}"><i>${jel}</i><b>${nev}</b><small>${le}</small></a>`;
    const lista = sajatok.slice(tol, i + 7).map(s => {
        const k = pct[s.id] >= 100, m = s === most && !elso;
        return allo('/course/' + s.id, esc(s.en), k ? 'kész' : m ? (pct[s.id] ? pct[s.id] + '%' : 'itt tartasz') : s.level, k ? 'kesz' : m ? 'most' : '', k ? ic('fa-check') : m ? ic('fa-play') : '');
    });
    const eleje = tol && latta ? '' : allo('/method', 'A módszer', latta ? 'megnézted' : `${methodLength()} perc`, elso ? 'most' : latta ? 'kesz' : '', elso ? ic('fa-play') : latta ? ic('fa-check') : '');
    return `<section class="vonalas"><h2>A te vonalad</h2><a href="#/course">${kesz} / ${sajatok.length} megálló</a><div class="metro">${eleje}${lista.join('')}<a class="allo veg" href="#/course"><i>${ic('fa-ellipsis')}</i><b>Mind</b><small>A1–C1</small></a></div></section>`;
}

// új verzió a Play Áruházban: egy koppintással frissül; elrejtve másnap szól újra
const FRISS_KESOBB = 'lonapp_friss_kesobb';
function frissitesSor() {
    const hely = $('#frissites'), v = window.lpHid?.ujVerzio;
    if (!hely) return;
    const kesobb = `${v}:${store.localDay()}`;
    if (!v || localStorage.getItem(FRISS_KESOBB) === kesobb) { hely.innerHTML = ''; return; }
    hely.innerHTML = `<div class="friss" role="status">${ic('fa-circle-down')}<span><b>Van új verzió</b><small>Pár perc, és mehetsz tovább.</small></span><button class="gomb" data-f>Frissítem</button><button class="el" aria-label="Most nem">${ic('fa-xmark')}</button></div>`;
    $('[data-f]', hely).onclick = () => window.LonAndroid.frissits();
    $('.el', hely).onclick = () => { localStorage.setItem(FRISS_KESOBB, kesobb); hely.innerHTML = ''; };
}
document.addEventListener('app:frissites', frissitesSor);

// ez a legelső kártya: akinek csak pár perce van, egy koppintással tanulni kezd
const otpercKartya = () => `<section class="otperc"><b>${todayKinds().quick ? 'Van még 5 perced?' : 'Van 5 perced? Tanulj egy kicsit! 😃'}</b>
    <a class="gomb" href="#/quick/5">${ic('fa-play')} Igen, kezdjük!</a>
    <div>${be('vocab') ? '<a href="#/quick/3">Csak a mai szavak</a>' : ''}<a href="#/quick/10">10 percem van</a></div></section>`;

export async function kezdo(main) {
    const user = store.currentUser();
    if (!user) return udvozlo(main);
    const [ctx, napok] = await Promise.all([loadPlanCtx(), store.dayList().catch(() => [])]);
    if (needsStart(user, ctx.progress)) { location.replace('#/start'); return; }
    const st = streakInfo(napok), ossz = napok.reduce((a, d) => a + d.score, 0);
    const van = h => { const f = featureOfPath(h.slice(1)); return !f || be(f.id); };
    const terv = buildPlan({ ...ctx, user }).filter(p => van(p.href));
    const ott = placeElsewhere(), itt = recentScreens(12).filter(p => van(p.h) && p.h !== ott?.h).slice(0, 3);
    const kov = ott && van(ott.h) ? { title: ott.t || 'Folytatom', sub: 'A másik készülékeden itt tartottál', href: ott.h, ott }
        : testPending(activeGoal(user), ctx.progress) && be('placement') ? { title: 'Szintfelmérő', sub: 'Megnézzük, honnan érdemes indulnod', href: '#/placement', min: 3 } : terv.find(p => !p.done);
    const kesz = terv.filter(p => p.done).length;
    main.innerHTML = `<section class="hos"><img class="fotoh" src="foto/kezdo.webp" alt=""><div class="hosfej"><img src="logo.webp" alt="Londinium"><span>${be('ai') ? `<button data-ai aria-label="AI segítő">${ic('fa-robot')}</button>` : ''}<button data-kereso aria-label="Keresés">${ic('fa-magnifying-glass')}</button></span></div>
        <div class="hosle"><h1>${koszon()}, ${esc(GivenName(user))}!</h1><div class="allas"><span>${ic('fa-fire')} ${st.current ? `${st.current} napja tanulsz` : 'Ma kezdheted a sorozatot'}</span><span>${ic('fa-star')} ${szam(ossz)} pont</span></div></div></section>
        ${be('quick') ? otpercKartya() : ''}
        <a class="folytat" href="${kov ? kov.href : '#/jatek'}"><span class="gyuru" style="--p:${Math.min(100, st.today / DAILY_GOAL * 100)}"><b>${st.today}</b><small>/ ${DAILY_GOAL}</small></span><span><small>${kov ? (kov.ott ? 'Folytasd innen' : 'Ma ezt csináld') : 'Mára kész vagy'}</small><b>${kov ? esc(kov.title) : 'Jöhet egy játék?'}</b><small>${kov ? `${esc(kov.sub || '')}${kov.min ? `, ${kov.min} perc` : ''}` : 'Minden mai feladat megvan'}</small></span>${ic('fa-play')}</a>
        ${itt.map((p, k) => `<a class="tervsor" href="${esc(p.h)}">${ic(featureOfPath(p.h.slice(1))?.icon || 'fa-rotate-left')} ${k ? '' : 'Folytathatjuk? 😃 '}${esc(p.t || featureOfPath(p.h.slice(1))?.label || '')} ${ic('fa-chevron-right')}</a>`).join('')}
        <div id="frissites"></div>
        ${goalAskHtml()}
        ${terv.length > 1 ? `<button class="tervsor" data-terv>${ic('fa-list-check')} Mai terv: ${kesz} / ${terv.length} kész ${ic('fa-chevron-right')}</button>` : ''}
        ${vonal(user, ctx.course)}
        <div id="emlekez"></div>
        <div class="racs">${temak().map(t => csempe(t, ALAK[t.id] || '')).join('')}</div>${videoKep('A Londinium módszer')}`;
    videoRajz(main);
    bindGoalAsk(main);
    frissitesSor();
    const m = $('.metro .most', main);
    if (m) m.parentElement.scrollLeft = m.offsetLeft - m.parentElement.offsetLeft - 90;
    if (kov?.ott) $('.folytat', main).addEventListener('click', placeDone);
    if ($('[data-ai]', main)) $('[data-ai]', main).onclick = () => openAi();
    if ($('[data-terv]', main)) $('[data-terv]', main).onclick = async () => (await import('./kozos.js')).lap(`<h2>Mai terv</h2><div class="sorok">${terv.map(p => `<a class="sor ${p.done ? 'kesz' : ''}" href="${p.href}">${ic(p.done ? 'fa-check' : p.icon)}<span><b>${esc(p.title)}</b><small>${esc(p.sub || '')}${p.done ? ', kész' : `, ${p.min} perc`}</small></span>${ic('fa-chevron-right')}</a>`).join('')}</div>`);
    if (ctx.progress.length || Object.keys(ctx.course).length) renderReminderOffer($('#emlekez', main));
}

export const fotofej = (kep, cim, le, vissza = true) => `<section class="temafej"><img src="foto/${kep}.webp" alt="">${vissza ? `<button class="vissza" data-vissza aria-label="Vissza">${ic('fa-arrow-left')}</button>` : ''}<h1>${cim}</h1><p>${le}</p></section>`;
export function tema(main, id) {
    const t = temak().find(x => x.id === id);
    if (!t) { location.replace('#/'); return; }
    main.innerHTML = `${fotofej(t.id, t.name, t.sub)}<div class="sorok">${t.items.map(sor).join('')}</div>`;
}

// ---------- az igeidők egyenlete ----------
export function egyenlet(main) {
    let ido = 1, mod = 'egyszeru';
    const IDO = ['Mögöttem', 'Nálam', 'Előttem'], MOD = [['egyszeru', 'Egyszerű'], ['folyamat', 'Folyamatban'], ['kesz', 'Kész']];
    main.innerHTML = fejlec('Az igeidők egyenlete') + `<div class="belso egy"><p>Az alany és a vége marad. Csak a középső elemet cseréled.</p><div id="egykep"></div>
        <h2>Hol van hozzám képest?</h2><div class="valto" id="ido">${IDO.map((x, i) => `<button data-i="${i}">${x}</button>`).join('')}</div><h2>Hogyan nézem?</h2><div class="valto" id="mod">${MOD.map(x => `<button data-m="${x[0]}">${x[1]}</button>`).join('')}</div><a class="gomb" href="#/mondat">Most te jössz: 5 mondat</a></div>`;
    const f = () => {
        const [en, hu] = EGYENLET[mod][ido];
        $('#egykep').innerHTML = `<div class="tabla"><div class="tagok" lang="en"><span>I</span><i>+</i>${en.map(x => `<span class="csere">${x}</span>`).join('<i>+</i>')}<i>+</i><span>dinner</span></div><p>${hu}</p><div class="vonal"><u style="left:${[14, 50, 86][ido]}%" class="${mod}"></u><small>múlt</small><small>én, most</small><small>jövő</small></div><button class="hang" aria-label="Meghallgatom">${ic('fa-volume-high')}</button></div>`;
        $('#egykep .hang').onclick = () => speak(`I ${en.join(' ')} dinner.`);
        $$('#ido button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.i === ido)); $$('#mod button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === mod));
    };
    $('#ido').onclick = e => { const b = e.target.closest('button'); if (b) { ido = +b.dataset.i; f(); } };
    $('#mod').onclick = e => { const b = e.target.closest('button'); if (b) { mod = b.dataset.m; f(); } };
    f();
}
export function mondat(main) {
    let i = 0, jo = 0;
    const uj = () => {
        if (i >= MONDATOK.length) {
            if (jo) logActivity('drill', jo);
            main.innerHTML = fejlec('Kész') + `<div class="eredmeny"><div class="nagy">${jo}<small> / ${MONDATOK.length}</small></div><h2>mondat elsőre jó</h2>${jo ? `<p class="halk">+${jo} pont</p>` : ''}<a class="gomb" href="#/drill">Még több mondat</a><button class="gomb vil" id="ujra">Még egyszer</button><a class="link" href="#/">Vissza a kezdőre</a></div>`;
            $('#ujra').onclick = () => mondat(main); return;
        }
        const [hu, jok, sz] = MONDATOK[i], ch = mix(sz.split(' '));
        let val = [], hibas = false, kesz = false;
        main.innerHTML = fejlec('Rakd össze', `<span class="szam">${i + 1} / ${MONDATOK.length}</span>`) + csik(i, MONDATOK.length) + `<div class="belso feladat"><h1>${hu}</h1><div class="hely" id="hely" lang="en"></div><div class="chipek" id="ch" lang="en"></div></div><div class="lab" id="lab" aria-live="polite"></div>`;
        const f = () => { $('#hely').innerHTML = val.map((k, n) => `<button data-n="${n}">${ch[k]}</button>`).join(''); $('#ch').innerHTML = ch.map((c, k) => `<button data-k="${k}" ${val.includes(k) ? 'disabled' : ''}>${c}</button>`).join(''); $('#lab').className = 'lab'; $('#lab').innerHTML = `<button class="gomb" id="ell" ${val.length ? '' : 'disabled'}>Ellenőrzés</button>`; $('#ell').onclick = ell; };
        const tovabb = () => { $('#tov').onclick = () => { i++; uj(); }; };
        const ell = () => {
            const m = val.map(k => ch[k]).join(' '), ok = jok.includes(m);
            if (ok) { kesz = true; if (!hibas) jo++; speak(m); } else hibas = true;
            $('#lab').className = 'lab ' + (ok ? 'jo' : 'rossz');
            $('#lab').innerHTML = ok ? `<p><b>Jó!</b> <span lang="en">${esc(m[0].toUpperCase() + m.slice(1))}.</span></p><button class="gomb" id="tov">Tovább</button>` : `<p><b>Még nem.</b> Koppints egy szóra fent, és cseréld ki.</p><button class="gomb vil" id="mut">Mutasd a megoldást</button>`;
            if (ok) tovabb(); else $('#mut').onclick = () => { kesz = true; $('#lab').innerHTML = `<p><b lang="en">${jok[0]}.</b></p><button class="gomb" id="tov">Tovább</button>`; tovabb(); };
        };
        $('#ch').onclick = e => { const b = e.target.closest('button'); if (b && !kesz) { val.push(+b.dataset.k); f(); } };
        $('#hely').onclick = e => { const b = e.target.closest('button'); if (b && !kesz) { val.splice(+b.dataset.n, 1); f(); } };
        f();
    };
    uj();
}

// ---------- könyvek ----------
const olvasas = id => { try { return JSON.parse(localStorage.getItem('lp_book_' + id)) || {}; } catch (e) { return {}; } };
const borito = b => `<img src="boritok/${b.id}.svg" alt="${esc(b.title)}" loading="lazy" decoding="async">`;
export async function konyvek(main) {
    main.innerHTML = varunk('Könyvek');
    let m;
    try { m = await loadBooks(); } catch (e) { return booksError(main, e); }
    if (!main.isConnected) return;
    const mind = m.BOOKS.filter(b => !b.long), lv = szintem();
    const most = mind.map(b => [b, olvasas(b.id)]).filter(([, s]) => s.page > 0 && !s.done);
    const [el, st] = most[0] || [mind.filter(b => b.level === lv).pop() || mind[mind.length - 1], {}];
    const szaz = st.page ? Math.round(100 * st.page / el.pages.length) : 0;
    const sorozat = [...new Set(mind.filter(b => b.series).map(b => b.series.name))].map(n => mind.filter(b => b.series?.name === n).sort((a, b) => a.series.n - b.series.n));
    const polc = (l) => `<div class="konyvsor">${l.map(b => { const s = olvasas(b.id); return `<a href="#/book/${b.id}">${borito(b)}${s.done ? `<small>${ic('fa-check')} kiolvasva</small>` : s.page > 0 ? `<small>${Math.round(100 * s.page / b.pages.length)}%</small>` : ''}</a>`; }).join('')}</div>`;
    const rend = [lv, ...SZINTEK.filter(s => s !== lv)];
    main.innerHTML = `<div class="polc">${fejlec('Könyvek')}<a href="#/book/${el.id}" class="kiemelt">${borito(el)}<span><small>${most.length ? `Itt tartasz: ${szaz}%` : 'Ajánlat neked'}</small><b>${esc(el.title)}</b><small>${el.level}, ${el.chapters} fejezet</small></span></a></div>
        <div class="belso">${rend.map(s => { const l = mind.filter(b => b.level === s); return l.length ? `<h2>${s} szint</h2>${polc(l)}` : ''; }).join('')}
        <h2>Sorozatok</h2>${sorozat.map(l => `<p class="polcnev"><b>${esc(l[0].series.name)}</b> ${l[0].level}, ${l.length} kötet</p>${polc(l)}`).join('')}
        <h2>Még több</h2></div><div class="sorok">${be('learn') ? sor({ href: '/learn/reading', icon: 'fa-book-open', nev: 'Rövid olvasmányok', le: 'történetek és cikkek kérdésekkel' }) : ''}${sor({ href: '/konyvtar', icon: 'fa-feather-pointed', nev: 'Teljes lista és új könyv kérése', le: 'műfaj szerint, vagy írass egyet AI-val' })}</div>`;
}

// ---------- játék, vizsga ----------
export async function jatek(main) {
    main.innerHTML = `${fotofej('jatek', 'Játékok', 'A játékért is pont jár.', false)}<div class="belso">${be('cup') ? `<a class="kupa" href="#/cup">${ic('fa-trophy')}<span><b>Heti bajnokság</b><small id="kupa">napi 10 kérdés, ranglistával</small></span>${ic('fa-chevron-right')}</a>` : ''}<div class="jatekracs">${jatekok().map(j => `<a href="#${j.href}" style="background:${j.bg}">${ic(j.icon)}<b>${esc(j.nev)}</b><small>${esc(j.le)}</small></a>`).join('')}</div></div>`;
    if (!be('cup') || store.isDemo()) return;
    try {
        const s = await store.cupCall('cup_state'), c = chase(s), el = $('#kupa', main);
        if (el && s.joined) el.textContent = `${c.me ? `${c.me.place}. hely, ${c.pts} pont` : 'Benne vagy'}${c.next ? `, még ${c.gap} pont a következő helyig` : ''}${s.daily.total > s.daily.answered ? ', vár a mai kihívás' : ''}`;
    } catch (e) { /* net nélkül marad az alapszöveg */ }
}

const VLV = 'lonapp_vizsga_szint';
export function vizsga(main) {
    const rajz = () => {
        const l0 = localStorage.getItem(VLV), lv = SZINTEK.includes(l0) ? l0 : activeGoal(store.currentUser())?.level || szintem();
        main.innerHTML = `${fotofej('vizsga', 'Vizsga', 'Próbavizsgák és felkészítő eszközök', false)}
            ${be('exams') ? `<div class="belso">${szintSor(lv)}<div class="vizsgak">${VIZSGAK.map(([id, nev]) => [id, nev, examsOf(nev, lv).length]).filter(x => x[2]).map(([id, nev, n]) => `<a href="#/vizsga/${id}"><b>${nev}</b><span>${n} feladatsor</span>${ic('fa-chevron-right')}</a>`).join('')}</div><h2>Felkészítő</h2></div>` : ''}<div class="sorok">${eszkozok().map(sor).join('')}</div>`;
        $$('[data-szint]', main).forEach(b => { b.onclick = () => { localStorage.setItem(VLV, b.dataset.szint); rajz(); }; });
    };
    rajz();
}
export async function vizsgaLista(main, id) {
    const nev = (VIZSGAK.find(v => v[0] === id) || [])[1];
    if (!nev || !be('exams')) { location.replace('#/vizsga'); return; }
    const jobb = new Map((await store.progressList().catch(() => [])).map(p => [p.module_id, p.score]));
    const rajz = () => {
        const van = SZINTEK.filter(s => examsOf(nev, s).length), l0 = localStorage.getItem(VLV), lv = van.includes(l0) ? l0 : van.includes(szintem()) ? szintem() : van[0], l = examsOf(nev, lv);
        main.innerHTML = fejlec(nev) + `<div class="belso">${szintSor(lv, van)}<p class="halk">Siker: ${passText(l[0])}.</p><div class="vizsgak">${l.map(x => `<a href="#/exam/${x.id}"><b>${x.full ? `${x.set}. próbavizsga` : 'Rövid próba'}<small>kb. ${x.minutes} perc</small></b>${jobb.has(x.id) ? `<span>${jobb.get(x.id)}%</span>` : ''}${ic('fa-chevron-right')}</a>`).join('')}</div>
            <p class="halk">${esc(EXAM_INFO[nev] || '')}</p>${EXAM_LINKS[nev] ? `<a class="gomb vil" href="${EXAM_LINKS[nev]}" target="_blank" rel="noopener">Hivatalos mintafeladatok ${ic('fa-arrow-up-right-from-square')}</a>` : ''}</div>`;
        $$('[data-szint]', main).forEach(b => { b.onclick = () => { localStorage.setItem(VLV, b.dataset.szint); rajz(); }; });
    };
    rajz();
}

// ---------- én ----------
const TABIKON = { users: 'fa-users', groups: 'fa-sitemap', settings: 'fa-gear', log: 'fa-clock-rotate-left' };
export async function en(main) {
    const u = store.currentUser(), napok = await store.dayList().catch(() => []), ugyf = await store.supportState().catch(() => null);
    const st = streakInfo(napok), ossz = napok.reduce((a, d) => a + d.score, 0), mx = Math.max(DAILY_GOAL, ...st.week.map(d => d.score));
    const cel = activeGoal(u), at = reminderAt(), fix = u.role === 'student' && u.only_assigned;
    const s = (href, icon, nev, le = '') => `<a href="${href}" ${/^http/.test(href) ? 'target="_blank" rel="noopener"' : ''}>${ic(icon)}<span>${nev}${le ? `<small>${esc(le)}</small>` : ''}</span></a>`;
    main.innerHTML = `<section class="focim"><h1>${esc(u.full_name || u.email)}</h1><p>${szam(ossz)} pont, ${st.current} napos sorozat${st.best > st.current ? `, a leghosszabb ${st.best}` : ''}</p></section><div class="belso">
        <h2>Az elmúlt hét nap</h2><div class="hetes">${st.week.map((d, i) => `<div><small>${d.score}</small><i style="height:${Math.max(3, d.score / mx * 110)}px" class="${d.score >= DAILY_GOAL ? 'elert' : ''}"></i><span>${i === 6 ? 'Ma' : DOW[new Date(d.day + 'T12:00:00').getDay()]}</span></div>`).join('')}</div>
        <h2>Szintem</h2>${fix ? `<p>${esc(u.level)}, a tanárod állítja</p>` : szintSor(u.level)}<p class="halk" id="szn">${esc(LEVEL_NAMES[u.level] || '')}</p>
        <div class="beall"><div>${ic('fa-bell')}<label for="emlek">Napi emlékeztető<small>ha aznap még nem tanultál</small></label><input type="time" id="mikor" value="${at || '18:00'}" aria-label="Mikor szóljon" ${at ? '' : 'hidden'}><input type="checkbox" role="switch" id="emlek" ${at ? 'checked' : ''}></div>
        ${s('#/start', 'fa-bullseye', 'Célom', cel ? [goalText(cel), leftText(cel)].filter(Boolean).join(', ') : 'társalgás, utazás, munka vagy vizsga')}
        ${be('report') ? s('#/report', 'fa-chart-line', 'Heti jelentés') : ''}${be('ai') ? s('#/ai-jobs', 'fa-list-check', 'AI-kéréseim', 'mi hol tart') : ''}
        ${s('#/profile', 'fa-sliders', 'Név és fiók', 'név módosítása, fiók törlése')}${s('#/method', 'fa-circle-play', 'A Londinium módszer')}</div>
        <h2>Kapcsolat</h2><div class="beall">${s('#/contact', 'fa-bug', 'Hibabejelentés', 'hiba, kérdés, ötlet: csak te és mi látjuk')}${be('forum') ? s('#/forum', 'fa-comments', 'Fórum', 'mindenki látja, és bárki válaszolhat') : ''}</div>
        <div class="beall">
        ${ugyf?.staff || u.role === 'admin' ? s('#/support', 'fa-inbox', 'Beérkezett kérések', ugyf?.open ? `${ugyf.open} válaszra vár` : '') : ''}
        ${adminTabs().filter(t => TABIKON[t.id]).map(t => s(t.href, TABIKON[t.id], t.name)).join('')}
        ${s(WEB + 'adatvedelem.html', 'fa-shield-halved', 'Adatvédelem')}<button data-ki>${ic('fa-right-from-bracket')}<span>Kilépés</span></button></div>
        <p class="minta">Londinium app ${esc(window.LonAndroid?.verzio?.() || '')}</p></div>`;
    $$('[data-szint]', main).forEach(b => { b.onclick = async () => { try { await store.userUpdate(u.id, { level: b.dataset.szint }); localStorage.removeItem('lp_vocab_lv'); $$('[data-szint]', main).forEach(x => x.setAttribute('aria-pressed', x === b)); $('#szn').textContent = LEVEL_NAMES[b.dataset.szint] || ''; toast('Átállítva: ' + b.dataset.szint); } catch (e) { toast(e.message, 4000); } }; });
    const E = $('#emlek'), M = $('#mikor');
    const allit = async () => { try { if (E.checked) { await reminderOn(M.value || '18:00'); toast(`Minden nap ${M.value} körül szólok.`, 3500); } else reminderOff(); M.hidden = !E.checked; } catch (e) { E.checked = false; M.hidden = true; toast(e.message, 6000); } };
    E.onchange = allit; M.onchange = allit;
    $('[data-ki]', main).onclick = async () => { await reminderSignOut(); try { await store.signOut(); } catch (e) { store.dropSession(); location.reload(); return; } store.clearLocal(); location.hash = '#/'; document.dispatchEvent(new CustomEvent('lon:belepett')); };
}
