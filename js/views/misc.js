// Hibafigyelo, szintfelmero, vizsgainfo, beallitasok.
import { plansOf, untilText } from '../packages.js';
import * as store from '../store.js';
import { esc, toast } from '../ui.js';
import { MODULES } from '../modules.js';
import { activeGoal, goalText, leftText } from '../goal.js';
import { LEVELS, LEVEL_NAMES } from '../data/content.js';
import { renderReminderSettings } from '../reminder.js';
import { openAi, setAiContext } from '../ai.js';
import { PHONE_HELP, normalPhone } from '../phone.js';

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

// a sajat csomagjai, es hogy meddig szolnak
function packageBox() {
    const { app, mine } = store.settingsNow(), list = plansOf(store.currentUser(), app, mine);
    return !list?.length ? '' : `<hr><h3 class="mt-3" style="font-size:16px">Csomagom</h3><ul class="list-unstyled small mb-0">${list.map(p => `<li><b>${esc(p.name)}</b> ${untilText(mine.ends?.[p.id])}</li>`).join('')}</ul>`;
}

export function viewProfile(main) {
    const u = store.currentUser();
    const goal = activeGoal(u);
    main.innerHTML = `<div class="lp-page"><div class="lp-box" style="max-width:560px;margin:0 auto">
        <h3><i class="fa-solid fa-sliders me-2 text-danger"></i>Beállítások</h3>
        <form id="lp_prof">
            <div class="mb-2"><label class="form-label">Név</label><input class="form-control" name="full_name" value="${esc(u.full_name || '')}"></div>
            <div class="mb-2"><label class="form-label" for="lp_prof_tel">Telefonszám <span class="text-muted">(nem kötelező)</span></label><input class="form-control" id="lp_prof_tel" name="phone" type="tel" autocomplete="tel" maxlength="30" placeholder="06 30 123 4567"></div>
            <div class="mb-2"><label class="form-label">Szintem</label><select class="form-select" name="level" ${u.role === 'student' && u.only_assigned ? 'disabled' : ''}>
                ${LEVELS.map(l => `<option ${l === u.level ? 'selected' : ''} value="${l}">${l} – ${LEVEL_NAMES[l]}</option>`).join('')}</select></div>
            <button class="btn btn-lp">Mentés</button>
        </form>
        ${packageBox()}
        <hr><h3 class="mt-3" style="font-size:16px">Célom</h3>
        <p class="small text-muted mb-2">${goal ? `${esc(goalText(goal))}${leftText(goal) ? ` · ${leftText(goal)}` : ''}` : 'Még nem adtad meg, melyik vizsgára készülsz és mikor.'}</p>
        <a class="btn btn-ink btn-sm" href="#/start">${goal ? 'Cél módosítása' : 'Cél megadása'}</a>
        <hr><h3 class="mt-3" id="emlekezteto" style="font-size:16px"><i class="fa-regular fa-bell me-1"></i>Napi emlékeztető</h3>
        <div id="lp_remind"></div>
        <p class="small text-muted mt-3 mb-0"><i class="fa-solid fa-mobile-screen me-1"></i>Telefonon a böngésző menüjében a „Hozzáadás a kezdőképernyőhöz” paranccsal appként is telepítheted.</p>
        <hr><h3 class="mt-3" style="font-size:16px">Fiókom törlése</h3>
        <p class="small text-muted">A fiókod és minden adatod (szótárfüzet, hibák, haladás, írások) véglegesen törlődik, és nem állítható vissza. Részletek: <a href="adatvedelem.html" target="_blank" rel="noopener">Adatvédelmi tájékoztató</a>.</p>
        <form id="lp_del" class="d-flex gap-2 flex-wrap align-items-center">
            <input class="form-control form-control-sm" style="max-width:220px" name="ok" placeholder="Írd be: TÖRLÉS" autocomplete="off">
            <button class="btn btn-outline-danger btn-sm"><i class="fa-solid fa-trash me-1"></i>Fiók végleges törlése</button>
        </form>
    </div></div>`;
    // amig a mentett szam nem jott meg, nem irjuk felul
    const tel = document.getElementById('lp_prof_tel');
    let savedPhone = null;
    store.phoneGet().then(p => { savedPhone = p; if (!tel.value) tel.value = p; }).catch(() => { tel.disabled = true; });
    document.getElementById('lp_prof').addEventListener('submit', async (e) => {
        e.preventDefault();
        const patch = { full_name: e.target.full_name.value.trim() }, phone = normalPhone(tel.value);
        if (phone === null) { toast(PHONE_HELP, 5000); return; }
        if (!e.target.level.disabled) patch.level = e.target.level.value;
        try { await store.userUpdate(u.id, patch); if (savedPhone !== null && phone !== savedPhone) { await store.phoneSave(phone); savedPhone = phone; } toast('Mentve.'); document.dispatchEvent(new CustomEvent('lp:glossary-changed')); }
        catch (ex) { toast('Nem sikerült: ' + ex.message); }
    });
    document.getElementById('lp_del').addEventListener('submit', async (e) => {
        e.preventDefault();
        if (e.target.ok.value.trim().toUpperCase() !== 'TÖRLÉS') { toast('A törléshez írd be a mezőbe: TÖRLÉS'); return; }
        try { await store.deleteMyAccount(); toast('A fiókodat és az adataidat töröltük.', 4000); location.hash = '#/'; }
        catch (ex) { toast('Nem sikerült törölni: ' + ex.message, 5000); }
    });
    renderReminderSettings(document.getElementById('lp_remind'));
}
