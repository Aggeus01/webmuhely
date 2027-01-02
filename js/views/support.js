// Beerkezett keresek (#/support): akinek van joga, itt latja es valaszolja meg a Kapcsolat oldalon kuldott uzeneteket.
// Az admin itt adja meg azt is, ki valaszolhat rajta kivul.
import * as store from '../store.js';
import { esc, toast } from '../ui.js';
import { setAiContext } from '../ai.js';
import { inAdmin } from './adminshell.js';
import { thread, ticketCode, When } from '../supportui.js';
import { attachField, attachList, attachListen, attachShow, attachUpload } from '../attach.js';

const STATUS = { 'új': ['válaszra vár', 'text-bg-danger'], 'megválaszolva': ['megválaszolva', 'text-bg-info'], 'kész': ['lezárva', 'text-bg-success'] };
let onlyOpen = true;

function Card(f, canAttach) {
    const [label, cls] = STATUS[f.status] || STATUS['új'];
    return `<article class="lp-box lp-sup" data-id="${esc(f.id)}">
        <div class="d-flex flex-wrap gap-2 align-items-center"><span class="badge ${cls}">${label}</span>${ticketCode(f) ? `<b class="lp-sup-no">${ticketCode(f)}</b>` : ''}<b>${esc(f.name)}</b>${f.email ? `<span class="small text-muted">${esc(f.email)}</span>` : ''}
            <span class="small text-muted">${esc(When(f.created_at))} · ${esc(f.kind)}${f.page ? ` · ${esc(f.page)}` : ''}</span></div>
        <div class="lp-sup-t">${esc(f.message)}</div>${attachList(f.files)}${thread(f.messages, f.name)}
        ${f.ai_state === 'keres' ? '<div class="lp-sup-wait">Az AI segítő most nézi.</div>' : ''}
        <form class="mt-3" data-reply><textarea class="form-control" rows="3" maxlength="4000" required aria-label="Válasz" placeholder="Válasz ${esc(f.name)} részére"></textarea>${attachField(canAttach)}
            <label class="small d-flex gap-2 align-items-center mt-2"><input type="checkbox" class="form-check-input m-0" data-learn> Hasonló kérdésre legközelebb az AI is ezt válaszolhatja</label>
            <div data-q hidden><input class="form-control form-control-sm mt-2" maxlength="200" aria-label="A kérdés röviden" placeholder="A kérdés röviden, név és személyes adat nélkül"></div>
            <div class="d-flex flex-wrap gap-2 mt-2"><button class="btn btn-lp btn-sm">Válasz küldése</button><button type="button" class="btn btn-sm btn-outline-secondary" data-st="${f.status === 'kész' ? 'új' : 'kész'}">${f.status === 'kész' ? 'Újranyitom' : 'Lezárom válasz nélkül'}</button></div></form></article>`;
}

// mi nincs meg bekapcsolva; a kod alapjan a fejleszto tudja, mi a teendo
function Notice(s) {
    const text = !s ? 'Válaszolni innen még nem lehet, az üzeneteket viszont látod és lezárhatod (hibakód: DB-ugyfelszolgalat).'
        : !s.ai ? 'Az azonnali AI-válasz és az értesítő levél még nincs bekapcsolva (hibakód: UGYF-1).'
        : /\b535\b|invalid login|password/i.test(s.mail_error || '') ? 'A levelek nem mennek ki, mert a küldő postafiók nem fogadja el a megadott jelszót (hibakód: MAIL-3).'
        : s.mail_error ? 'A levelek küldése most nem sikerül, a küldő postafiók hibát jelez (hibakód: MAIL-2).'
        : !s.mail ? 'Az értesítő levelek még nincsenek bekapcsolva (hibakód: MAIL-1). Az AI-válasz működik.' : '';
    return text ? `<div class="alert alert-warning small">${text}</div>` : '';
}

const Admin = (agents, kb) => `
    <div class="lp-section-title">Ki válaszolhat?</div>
    <div class="lp-box" id="lp_s_agents"><p class="small text-muted">Ők látják a beérkezett kéréseket, válaszolhatnak rájuk, és levelet kapnak, ha új érkezik. A tanulók e-mail címét csak az admin látja.</p>
        ${agents.map(a => `<div class="d-flex flex-wrap gap-2 align-items-center py-1"><b>${esc(a.name)}</b><span class="small text-muted">${esc(a.email)}</span>${a.admin ? '<span class="lp-role ms-auto">admin</span>' : `<button class="btn btn-sm btn-outline-danger ms-auto" data-off="${esc(a.email)}">Elveszem a jogát</button>`}</div>`).join('')}
        <form class="d-flex flex-wrap gap-2 mt-3"><input class="form-control form-control-sm" style="max-width:280px" type="email" required placeholder="Egy regisztrált felhasználó e-mail címe" aria-label="E-mail cím"><button class="btn btn-sm btn-lp">Megkapja a jogot</button></form></div>
    ${kb.length ? `<details class="lp-box" id="lp_s_kb"><summary><b>Amit az AI a válaszaitokból megtanult (${kb.length})</b></summary>${kb.map(k => `<div class="lp-fb mt-3"><b>${esc(k.question)}</b><div class="lp-sup-t">${esc(k.answer)}</div><button class="btn btn-sm btn-outline-danger mt-1" data-kb="${esc(k.id)}">Törlöm</button></div>`).join('')}</details>` : ''}`;

export const viewSupport = inAdmin('support', drawSupport);
async function drawSupport(main) {
    setAiContext('Beérkezett kérések');
    const user = store.currentUser(), admin = user.role === 'admin';
    const state = await store.supportState();
    if (!state?.staff && !store.hasRight('support')) { main.innerHTML = '<div class="lp-page"><div class="lp-box">Ehhez az oldalhoz nincs jogosultságod.</div></div>'; return; }
    const [list, agents, kb] = await Promise.all([store.supportList(onlyOpen), state && admin ? store.supportCall('support_agents_list') : null, state ? store.supportCall('support_kb_list') : []]);
    const again = () => drawSupport(main);
    const run = async (btn, work, done) => { btn.disabled = true; try { await work(); if (done) toast(done, 3000); await again(); } catch (e) { toast(e.message, 5000); btn.disabled = false; } };
    main.innerHTML = `<div class="lp-page" style="max-width:860px"><div class="lp-section-title">Beérkezett kérések</div>${store.isDemo() ? '' : Notice(state)}
        <div class="lp-forum-tabs"><button class="lp-forum-tab" aria-pressed="${onlyOpen}" data-tab="1">Válaszra vár</button><button class="lp-forum-tab" aria-pressed="${!onlyOpen}" data-tab="">Mind</button></div>
        <div id="lp_s_list">${list.map(f => Card(f, state?.files)).join('') || `<div class="lp-box text-muted">${onlyOpen ? 'Most semmi nem vár válaszra.' : 'Még nem jött üzenet.'}</div>`}</div>${agents ? Admin(agents, kb) : ''}</div>`;
    main.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => { onlyOpen = !!b.dataset.tab; again(); }));

    const box = document.getElementById('lp_s_list');
    attachListen(box);
    attachShow(box);
    box.addEventListener('change', (e) => { if (e.target.matches('[data-learn]')) { const q = e.target.closest('form').querySelector('[data-q]'); q.hidden = !e.target.checked; q.firstElementChild.required = e.target.checked; } });
    box.addEventListener('submit', (e) => {
        e.preventDefault();
        const f = e.target, learn = f.querySelector('[data-learn]').checked ? f.querySelector('[data-q] input').value : null;
        run(f.querySelector('.btn-lp'), async () => {
            const files = await attachUpload(f);
            await store.supportCall('support_reply', { p_id: f.closest('[data-id]').dataset.id, p_body: f.querySelector('textarea').value, p_staff: true, p_learn: learn, ...(files.length ? { p_files: files } : {}) });
        },
            state?.mail ? 'Elküldtük, levélben is megkapja.' : 'Elküldtük, az oldalon látja.');
    });
    box.addEventListener('click', (e) => { const b = e.target.closest('[data-st]'); if (b) run(b, () => store.feedbackSetStatus(b.closest('[data-id]').dataset.id, b.dataset.st)); });
    const ag = document.getElementById('lp_s_agents');
    ag?.addEventListener('submit', (e) => { e.preventDefault(); run(e.target.querySelector('button'), () => store.supportCall('support_agent_set', { p_email: e.target.querySelector('input').value, p_on: true }), 'Mostantól ő is válaszolhat.'); });
    ag?.addEventListener('click', (e) => { const b = e.target.closest('[data-off]'); if (b) run(b, () => store.supportCall('support_agent_set', { p_email: b.dataset.off, p_on: false })); });
    document.getElementById('lp_s_kb')?.addEventListener('click', (e) => { const b = e.target.closest('[data-kb]'); if (b) run(b, () => store.supportCall('support_kb_list', { p_delete: b.dataset.kb })); });
}
