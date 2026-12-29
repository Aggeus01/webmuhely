// Kapcsolat: e-mail cim, es belepve hibabejelentes / kerdes / keres urlap (az admin az Admin oldalon latja).
import * as store from '../store.js';
import { CONFIG } from '../config.js';
import { esc, toast } from '../ui.js';
import { setAiContext } from '../ai.js';

const KINDS = [['hiba', 'Hibát találtam', 'fa-bug'], ['kérdés', 'Kérdésem van', 'fa-circle-question'], ['kérés', 'Kérésem, ötletem van', 'fa-lightbulb'], ['egyéb', 'Egyéb', 'fa-comment']];
let lastPage = '';
window.addEventListener('hashchange', (e) => { const from = e.oldURL ? new URL(e.oldURL).hash : ''; if (!from.startsWith('#/contact')) lastPage = from; });

export async function viewContact(main) {
    setAiContext('Kapcsolat, hibabejelentés');
    const user = store.currentUser();
    const mail = CONFIG.CONTACT_EMAIL;
    const mine = user ? await store.feedbackList().then(l => l.filter(f => f.user_id === user.id)).catch(() => []) : [];
    main.innerHTML = `<div class="lp-page" style="max-width:820px">
        <div class="lp-section-title"><i class="fa-solid fa-envelope"></i>Kapcsolat</div>
        <div class="lp-box">
            <p class="mb-2">Ha valami nem működik, kérdésed van, vagy ötleted, kérésed az oldallal kapcsolatban, írj nyugodtan!</p>
            ${mail ? `<a class="btn btn-ink" href="mailto:${esc(mail)}?subject=${encodeURIComponent('Londinium')}"><i class="fa-solid fa-paper-plane me-1"></i>${esc(mail)}</a>` : ''}
        </div>
        ${user ? `<div class="lp-box">
            <b><i class="fa-solid fa-pen me-1"></i>Írj nekünk itt az oldalon</b>
            <div class="small text-muted">Ezt csak mi látjuk. Ha mások véleménye is érdekel, írj a <a href="#/forum">fórumba</a>.</div>
            <form id="lp_fb" class="mt-2">
                <div class="d-flex flex-wrap gap-2 mb-2">${KINDS.map(([k, l, ic], i) => `<input type="radio" class="btn-check" name="kind" id="fbk${i}" value="${k}" ${i === 0 ? 'checked' : ''}><label class="btn btn-sm btn-outline-secondary" for="fbk${i}"><i class="fa-solid ${ic} me-1"></i>${l}</label>`).join('')}</div>
                <textarea class="form-control" name="message" rows="5" maxlength="4000" required placeholder="Írd le, mi történt, vagy mit szeretnél. Hibánál segít, ha leírod, melyik oldalon és mit csináltál előtte."></textarea>
                <div class="small text-muted mt-1">Az üzenethez csatoljuk, melyik oldalról jöttél${lastPage ? ` (<span class="lp-en">${esc(lastPage)}</span>)` : ''}, hogy könnyebb legyen megtalálni a hibát.</div>
                <button class="btn btn-lp mt-2"><i class="fa-solid fa-paper-plane me-1"></i>Elküldöm</button>
            </form></div>
            ${mine.length ? `<div class="lp-box"><b>Korábbi üzeneteim</b>${mine.map(f => `<div class="lp-fb mt-2"><span class="badge ${f.status === 'kész' ? 'text-bg-success' : 'text-bg-warning'}">${f.status === 'kész' ? 'megoldva' : 'feldolgozás alatt'}</span> <span class="small text-muted">${esc(new Date(f.created_at).toLocaleString('hu-HU'))} · ${esc(f.kind)}</span><div class="small mt-1" style="white-space:pre-wrap">${esc(f.message)}</div></div>`).join('')}</div>` : ''}`
        : `<div class="lp-box small text-muted">Ha <a href="#/login">belépsz</a>, itt az oldalon is küldhetsz hibabejelentést vagy kérdést.</div>`}
    </div>`;
    document.getElementById('lp_fb')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const f = e.target, btn = f.querySelector('button');
        const msg = f.message.value.trim();
        if (msg.length < 3) { toast('Írj egy kicsit többet!'); return; }
        btn.disabled = true;
        try { await store.feedbackAdd(f.kind.value, msg, lastPage); toast('Köszönjük, megkaptuk! Hamarosan foglalkozunk vele.', 3500); viewContact(main); }
        catch (ex) { toast(ex.message, 4000); btn.disabled = false; }
    });
}
