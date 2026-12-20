// Hibafigyelo, szintfelmero, vizsgainfo, beallitasok.
import * as store from '../store.js';
import { esc, toast, levelBadge } from '../ui.js';
import { MODULES } from '../modules.js';
import { PLACEMENT, LEVELS, LEVEL_NAMES } from '../data/content.js';
import { openAi, setAiContext } from '../ai.js';

export async function viewMistakes(main, userId) {
    setAiContext('Hibáim (hibafigyelő)');
    const list = await store.mistakeList(userId || undefined);
    const groups = {};
    for (const m of list) (groups[m.category] = groups[m.category] || []).push(m);
    const sorted = Object.entries(groups).sort((a, b) => b[1].length - a[1].length);
    main.innerHTML = `<div class="lp-page">
        <div class="lp-section-title"><i class="fa-solid fa-bug"></i>Hibáim</div>
        <p class="text-muted">Minden elrontott feladat, javított írás és rossz ismétlés ide kerül, témánként. A leggyakoribbat érdemes újra gyakorolni.</p>
        ${!sorted.length ? '<div class="lp-box">Még nincs rögzített hiba. Ez jó hír! 🙂</div>' : ''}
        ${sorted.map(([cat, items]) => {
            const lesson = MODULES.find(m => m.type === 'grammar' && m.tag === cat);
            return `<div class="lp-box"><div class="d-flex flex-wrap align-items-center gap-2 mb-2">
                <h3 class="mb-0 me-auto">${esc(cat)} <span class="badge text-bg-danger">${items.length}</span></h3>
                ${lesson ? `<a class="btn btn-sm btn-ink" href="#/m/${lesson.id}"><i class="fa-solid fa-book-open me-1"></i>${esc(lesson.title)}</a>` : ''}
                ${store.isDemo() ? '' : `<button class="btn btn-sm btn-lp" data-cat="${esc(cat)}"><i class="fa-solid fa-robot me-1"></i>Gyakoroltass belőle</button>`}</div>
                ${items.slice(-6).reverse().map(m => `<div class="lp-fix"><span class="wrong">${esc(m.wrong)}</span> → <span class="right">${esc(m.correct)}</span>
                    ${m.note && !/^[gwrs]-/.test(m.note) ? `<div class="small mt-1">${esc(m.note)}</div>` : ''}</div>`).join('')}
            </div>`;
        }).join('')}</div>`;
    main.querySelectorAll('[data-cat]').forEach(b => b.addEventListener('click', () => {
        const items = groups[b.dataset.cat].slice(-8).map(m => `- ${m.wrong} (helyes: ${m.correct})`).join('\n');
        openAi(`Ebben a témában hibázom gyakran: ${b.dataset.cat}. A hibáim:\n${items}\n\nMagyarázd el röviden magyarul, mi a szabály, aztán adj 6 gyakorló feladatot (ebből 2 legyen összefűzős mondat). A megoldásokat csak akkor írd meg, ha kérem.`);
    }));
}

export async function viewPlacement(main) {
    setAiContext('Szintfelmérő');
    main.innerHTML = `<div class="lp-page"><div class="lp-box" style="max-width:720px;margin:0 auto">
        <h3><i class="fa-solid fa-ruler me-2 text-danger"></i>Szintfelmérő</h3>
        <p class="text-muted">15 kérdés, egyre nehezebb. Ha nem tudod, hagyd üresen, ne tippelj – így pontosabb lesz. Ha teljesen kezdő vagy, nyugodtan hagyd ki, és indulj az A1-ről.</p>
        ${PLACEMENT.map((q, i) => `<div class="lp-ex" data-i="${i}"><div><b>${i + 1}.</b> ${esc(q.q)} <small class="text-muted">(${q.level})</small></div>
            ${q.options.map(o => `<label class="me-3"><input type="radio" class="form-check-input me-1" name="p${i}" value="${esc(o)}">${esc(o)}</label>`).join('')}</div>`).join('')}
        <button class="btn btn-lp mt-2" id="lp_pl">Kiértékelés</button> <a class="btn btn-outline-secondary mt-2" href="#/learn">Kihagyom, kezdő vagyok</a>
        <div id="lp_pl_res" class="mt-3"></div></div></div>`;
    document.getElementById('lp_pl').addEventListener('click', async () => {
        // szintenkent szamoljuk: a legmagasabb szint, ahol legalabb 2/3 jo es az alatta levok is megvannak
        let level = 'A1';
        for (const lv of LEVELS) {
            const qs = PLACEMENT.map((q, i) => ({ ...q, i })).filter(q => q.level === lv);
            const ok = qs.filter(q => { const c = main.querySelector(`input[name="p${q.i}"]:checked`); return c && c.value === q.a; }).length;
            if (ok >= 2) level = lv; else break;
        }
        PLACEMENT.forEach((q, i) => {
            const c = main.querySelector(`input[name="p${i}"]:checked`);
            main.querySelector(`.lp-ex[data-i="${i}"]`).classList.add(c && c.value === q.a ? 'ok' : 'bad');
        });
        const user = store.currentUser();
        document.getElementById('lp_pl_res').innerHTML = `<div class="lp-tip fs-5">Javasolt szint: ${levelBadge(level)} <b>${LEVEL_NAMES[level]}</b></div>
            ${user.role === 'student' && user.teacher_id ? '<p class="small text-muted">Tanárod is módosíthatja a szintedet.</p>' : ''}
            <button class="btn btn-lp" id="lp_set_lv">Beállítom ezt a szintet</button>`;
        document.getElementById('lp_set_lv').addEventListener('click', async () => {
            try { await store.userUpdate(user.id, { level }); toast('Szint beállítva: ' + level); location.hash = '#/learn'; }
            catch (e) { toast('Nem sikerült: ' + e.message); }
        });
    });
}

export function viewProfile(main) {
    const u = store.currentUser();
    main.innerHTML = `<div class="lp-page"><div class="lp-box" style="max-width:560px;margin:0 auto">
        <h3><i class="fa-solid fa-sliders me-2 text-danger"></i>Beállítások</h3>
        <form id="lp_prof">
            <div class="mb-2"><label class="form-label">Név</label><input class="form-control" name="full_name" value="${esc(u.full_name || '')}"></div>
            <div class="mb-2"><label class="form-label">Szintem</label><select class="form-select" name="level" ${u.role === 'student' && u.only_assigned ? 'disabled' : ''}>
                ${LEVELS.map(l => `<option ${l === u.level ? 'selected' : ''} value="${l}">${l} – ${LEVEL_NAMES[l]}</option>`).join('')}</select></div>
            <button class="btn btn-lp">Mentés</button>
        </form>
        <hr><h3 class="mt-3" style="font-size:16px">Emlékeztető</h3>
        <p class="small text-muted">Ha engedélyezed, naponta egyszer szól a böngésző vagy a telefon, amikor szavak várnak ismétlésre (amikor megnyitod az oldalt, vagy telepített appként a háttérben is, ha a telefon engedi).</p>
        <button class="btn btn-ink btn-sm" id="lp_notif">${'Notification' in window && Notification.permission === 'granted' ? 'Engedélyezve ✓' : 'Értesítések engedélyezése'}</button>
        <p class="small text-muted mt-3 mb-0"><i class="fa-solid fa-mobile-screen me-1"></i>Telefonon a böngésző menüjében a „Hozzáadás a kezdőképernyőhöz” paranccsal appként is telepítheted.</p>
        <hr><h3 class="mt-3" style="font-size:16px">Fiókom törlése</h3>
        <p class="small text-muted">A fiókod és minden adatod (szószedet, hibák, haladás, írások) véglegesen törlődik, és nem állítható vissza. Részletek: <a href="adatvedelem.html" target="_blank" rel="noopener">Adatvédelmi tájékoztató</a>.</p>
        <form id="lp_del" class="d-flex gap-2 flex-wrap align-items-center">
            <input class="form-control form-control-sm" style="max-width:220px" name="ok" placeholder="Írd be: TÖRLÉS" autocomplete="off">
            <button class="btn btn-outline-danger btn-sm"><i class="fa-solid fa-trash me-1"></i>Fiók végleges törlése</button>
        </form>
    </div></div>`;
    document.getElementById('lp_prof').addEventListener('submit', async (e) => {
        e.preventDefault();
        const patch = { full_name: e.target.full_name.value.trim() };
        if (!e.target.level.disabled) patch.level = e.target.level.value;
        try { await store.userUpdate(u.id, patch); toast('Mentve.'); document.dispatchEvent(new CustomEvent('lp:glossary-changed')); }
        catch (ex) { toast('Nem sikerült: ' + ex.message); }
    });
    document.getElementById('lp_del').addEventListener('submit', async (e) => {
        e.preventDefault();
        if (e.target.ok.value.trim().toUpperCase() !== 'TÖRLÉS') { toast('A törléshez írd be a mezőbe: TÖRLÉS'); return; }
        try { await store.deleteMyAccount(); toast('A fiókodat és az adataidat töröltük.', 4000); location.hash = '#/'; }
        catch (ex) { toast('Nem sikerült törölni: ' + ex.message, 5000); }
    });
    document.getElementById('lp_notif').addEventListener('click', async () => {
        if (!('Notification' in window)) { toast('Ez a böngésző nem tud értesíteni.'); return; }
        const p = await Notification.requestPermission();
        toast(p === 'granted' ? 'Rendben!' : 'Nincs engedélyezve.');
        viewProfile(main);
    });
}
