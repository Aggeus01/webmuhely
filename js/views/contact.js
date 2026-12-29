// Kapcsolat: e-mail cim, es belepve hibabejelentes / kerdes / keres urlap, alatta a sajat uzenetek a valaszokkal.
// Ha van ra kesz megoldas, az AI par masodperc alatt valaszol; a tobbi a Beerkezett keresek oldalra kerul (support.js).
import * as store from '../store.js';
import { CONFIG } from '../config.js';
import { esc, toast } from '../ui.js';
import { setAiContext } from '../ai.js';
import { thread, ticketCode, waitFor, When } from '../supportui.js';
import { attachClear, attachField, attachList, attachListen, attachShow, attachUpload } from '../attach.js';

const KINDS = [['hiba', 'Hibát találtam', 'fa-bug'], ['kérdés', 'Kérdésem van', 'fa-circle-question'], ['kérés', 'Kérésem, ötletem van', 'fa-lightbulb'], ['egyéb', 'Egyéb', 'fa-comment']];
let lastPage = '';
window.addEventListener('hashchange', (e) => { const from = e.oldURL ? new URL(e.oldURL).hash : ''; if (!from.startsWith('#/contact')) lastPage = from; });

export async function viewContact(main) {
    setAiContext('Kapcsolat, hibabejelentés');
    const user = store.currentUser();
    const mail = CONFIG.CONTACT_EMAIL;
    const state = user ? await store.supportState().catch(() => null) : null;
    main.innerHTML = `<div class="lp-page" style="max-width:820px">
        <div class="lp-section-title"><i class="fa-solid fa-envelope"></i>${user ? 'Hibabejelentés, kapcsolat' : 'Kapcsolat'}</div>
        <div class="lp-box">
            <p class="mb-2">Ha valami nem működik, kérdésed van, vagy ötleted, kérésed az oldallal kapcsolatban, írj nyugodtan!</p>
            ${mail ? `<a class="btn btn-ink" href="mailto:${esc(mail)}?subject=${encodeURIComponent('Londinium')}"><i class="fa-solid fa-paper-plane me-1"></i>${esc(mail)}</a>` : ''}
        </div>
        ${user ? `<div class="lp-box">
            <b><i class="fa-solid fa-pen me-1"></i>Írj nekünk itt az oldalon</b>
            <div class="small text-muted">${state?.ai ? 'Ha van rá kész megoldás, az AI segítő azonnal válaszol. Ha nincs, mi nézzük meg. ' : ''}Ezt csak mi látjuk. Ha mások véleménye is érdekel, írj a <a href="#/forum">fórumba</a>.</div>
            <form id="lp_fb" class="mt-2">
                <div class="d-flex flex-wrap gap-2 mb-2">${KINDS.map(([k, l, ic], i) => `<input type="radio" class="btn-check" name="kind" id="fbk${i}" value="${k}" ${i === 0 ? 'checked' : ''}><label class="btn btn-sm btn-outline-secondary" for="fbk${i}"><i class="fa-solid ${ic} me-1"></i>${l}</label>`).join('')}</div>
                <textarea class="form-control" name="message" rows="5" maxlength="4000" required placeholder="Írd le, mi történt, vagy mit szeretnél. Hibánál segít, ha leírod, melyik oldalon és mit csináltál előtte."></textarea>
                ${attachField(state?.files)}
                <div class="small text-muted mt-1">Az üzenethez csatoljuk, melyik oldalról jöttél${lastPage ? ` (<span class="lp-en">${esc(lastPage)}</span>)` : ''}, hogy könnyebb legyen megtalálni a hibát.</div>
                <button class="btn btn-lp mt-2"><i class="fa-solid fa-paper-plane me-1"></i>Elküldöm</button>
            </form></div>
            <div class="lp-box" id="lp_fb_mine" hidden></div>
            ${state ? `<label class="lp-box d-flex gap-2 align-items-center small"><input type="checkbox" class="form-check-input m-0" id="lp_fb_mail" ${state.forum_mail ? 'checked' : ''}> Kérek levelet, ha válaszolnak a fórumtémámra</label>` : ''}`
        : `<div class="lp-box small text-muted">Ha <a href="#/login">belépsz</a>, itt az oldalon is küldhetsz hibabejelentést vagy kérdést.</div>`}
    </div>`;
    if (!user) return;
    const mine = document.getElementById('lp_fb_mine');
    DrawMine(mine, state).catch(() => {});
    document.getElementById('lp_fb_mail')?.addEventListener('change', async (e) => {
        try { await store.supportCall('support_forum_mail', { p_on: e.target.checked }); toast('Mentve.'); } catch (ex) { toast(ex.message, 4000); e.target.checked = !e.target.checked; }
    });
    attachListen(mine);
    attachListen(document.getElementById('lp_fb'));
    document.getElementById('lp_fb').addEventListener('submit', async (e) => {
        e.preventDefault();
        const f = e.target, btn = f.querySelector('.btn-lp');
        const msg = f.message.value.trim();
        if (msg.length < 3) { toast('Írj egy kicsit többet!'); return; }
        btn.disabled = true;
        try { await store.feedbackAdd(f.kind.value, msg, lastPage, await attachUpload(f)); attachClear(f); toast(state?.mail ? 'Köszönjük, megkaptuk! Levélben is visszaigazoljuk.' : 'Köszönjük, megkaptuk!', 3500); f.message.value = ''; await DrawMine(mine, state); mine.scrollIntoView({ behavior: 'smooth' }); }
        catch (ex) { toast(ex.message, 4000); }
        btn.disabled = false;
    });
}

const STATUS = { 'új': ['feldolgozás alatt', 'text-bg-warning'], 'megválaszolva': ['válaszoltunk', 'text-bg-info'], 'kész': ['megoldva', 'text-bg-success'] };
const NO_HELP = 'Ez nem oldotta meg, embert kérek.';

// egy sajat keres a valaszokkal
function Ticket(f, msgs, mail, canAttach) {
    const [label, cls] = STATUS[f.status] || STATUS['új'], answered = f.status === 'megválaszolva';
    return `<article class="lp-fb lp-sup mt-3" data-id="${esc(f.id)}"><span class="badge ${cls}">${label}</span> ${ticketCode(f) ? `<b class="lp-sup-no">${ticketCode(f)}</b> ` : ''}<span class="small text-muted">${esc(When(f.created_at))} · ${esc(f.kind)}</span>
        <div class="lp-sup-t">${esc(f.message)}</div>${attachList(f.files)}${thread(msgs, 'Te')}
        ${f.ai_state === 'keres' ? '<div class="lp-sup-wait" role="status"><span class="spinner-border spinner-border-sm"></span> Megkaptuk! Az AI segítő most nézi, van-e rá kész megoldás.</div>'
            : f.status === 'új' && f.ai_state !== undefined ? `<div class="lp-sup-wait">Megkaptuk, egy munkatársunk nézi meg, és hamarosan jelentkezünk.${mail ? ' A választ levélben is elküldjük.' : ''}</div>` : ''}
        ${answered ? `<div class="d-flex flex-wrap gap-2 mt-2"><button class="btn btn-sm btn-lp" data-ok>Megoldódott, köszönöm</button><button class="btn btn-sm btn-outline-secondary" data-human>Nem segített, embert kérek</button></div>` : ''}
        ${f.status !== 'kész' && f.ai_state !== undefined && f.ai_state !== 'keres' ? `<details class="mt-2"><summary class="small">Írok még hozzá</summary><form class="mt-2"><textarea class="form-control" rows="3" maxlength="4000" required aria-label="Üzenet"></textarea>${attachField(canAttach)}<button class="btn btn-sm btn-lp mt-2">Elküldöm</button></form></details>` : ''}</article>`;
}

// a sajat keresek doboza; amig az AI dolgozik, magatol frissul
async function DrawMine(box, state) {
    const uid = store.currentUser()?.id;
    const load = async () => {
        const list = (await store.feedbackList()).filter(f => f.user_id === uid);
        return { list, msgs: await store.feedbackMessages(list.map(f => f.id)) };
    };
    const show = ({ list, msgs }) => {
        box.hidden = !list.length;
        box.innerHTML = '<b>Az üzeneteim</b>' + list.map(f => Ticket(f, msgs.filter(m => m.feedback_id === f.id), state?.mail, state?.files)).join('');
        attachShow(box);
    };
    const waiting = (d) => d.list.some(f => f.ai_state === 'keres' && Date.now() - Date.parse(f.created_at) < 5 * 60e3);
    let d = await load();
    const late = (x) => x.list.forEach(f => { if (f.ai_state === 'keres') f.ai_state = 'továbbadta'; });     // tul sokaig tart: ne porogjon orokke
    if (!waiting(d)) late(d);
    show(d);
    if (waiting(d)) waitFor(box, async (last) => { d = await load(); if (!last && waiting(d)) return false; late(d); show(d); return true; });
    box.onclick = async (e) => {
        const b = e.target.closest('[data-ok],[data-human]'), id = b?.closest('[data-id]').dataset.id;
        if (!b) return;
        b.disabled = true;
        try {
            if ('ok' in b.dataset) { await store.supportCall('support_close', { p_id: id }); toast('Örülünk, hogy sikerült!'); }
            else { await store.supportCall('support_reply', { p_id: id, p_body: NO_HELP }); toast('Rendben, egy munkatársunk nézi meg.', 3500); }
            show(d = await load());
        } catch (ex) { toast(ex.message, 4000); b.disabled = false; }
    };
    box.onsubmit = async (e) => {
        e.preventDefault();
        const b = e.target.querySelector('.btn-lp');
        b.disabled = true;
        try {
            const files = await attachUpload(e.target);
            await store.supportCall('support_reply', { p_id: e.target.closest('[data-id]').dataset.id, p_body: e.target.querySelector('textarea').value, ...(files.length ? { p_files: files } : {}) });
            toast('Elküldtük.'); show(d = await load());
        }
        catch (ex) { toast(ex.message, 4000); b.disabled = false; }
    };
}
