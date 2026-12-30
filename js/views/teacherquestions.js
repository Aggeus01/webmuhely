// Admin > Kérdések a tanárnak (#/questions): mit kérdeztek a diákok magyarázat közben, és segített-e a válasz.
// Az admin javíthatja és jóváhagyhatja a választ (onnantól mindenki azt kapja), vagy elrejtheti.
import * as store from '../store.js';
import { esc, toast } from '../ui.js';
import { setAiContext } from '../ai.js';
import { inAdmin } from './adminshell.js';

const SHOW = [['bad', 'Nem segített'], ['new', 'Még nem értékelték'], ['shared', 'Mások is megkapják'], ['hidden', 'Elrejtve'], ['all', 'Mind']];
const PAGE = 20;
const day = (t) => new Date(t).toLocaleDateString('hu-HU');
let show = 'bad';

const stateOf = (a) => (a.status === 'hidden' ? 'elrejtve, senki nem kapja meg' : a.personal ? 'személyes, csak a kérdezőé' : a.status === 'approved' ? 'jóváhagyva, mindenki ezt kapja' : a.shared ? 'mások is megkapják' : 'más még nem kapja meg');
const Card = (a) => `<article class="lp-box tq" data-id="${esc(a.id)}">
    <p class="tq-meta">${esc(a.topic_title)}${a.lang === 'en' ? ' · angolul' : ''} · ${day(a.created_at)} · ${stateOf(a)}</p>
    <h3>${esc(a.question)}</h3>
    <textarea class="form-control" rows="4" maxlength="3000" aria-label="A válasz">${esc(a.answer)}</textarea>
    ${a.example ? `<p class="at-ex"><b lang="en">${esc(a.example)}</b> ${esc(a.example_hu)}</p>` : ''}
    <p class="tq-meta">Segített: <b>${a.good}</b> · nem segített: <b>${a.bad}</b> · új AI-válasz helyett kiadva: <b>${a.reused}</b></p>
    <div class="d-flex flex-wrap gap-2">${a.personal ? '' : `<button type="button" class="btn btn-lp" data-set="approved">${a.status === 'approved' ? 'Javítás mentése' : 'Jóváhagyom, mindenki ezt kapja'}</button>`}
        ${a.status === 'hidden' ? '<button type="button" class="btn btn-outline-secondary" data-set="auto">Visszaállítom</button>' : '<button type="button" class="btn btn-outline-secondary" data-set="hidden">Elrejtem</button>'}</div></article>`;

export const viewTeacherQuestions = inAdmin('questions', async (host) => {
    if (store.currentUser()?.role !== 'admin') { host.innerHTML = '<div class="lp-page"><div class="lp-box">Ehhez az oldalhoz nincs jogosultságod.</div></div>'; return; }
    setAiContext('Kérdések a tanárnak');
    host.innerHTML = `<div class="lp-page" style="max-width:860px"><h2 class="lp-section-title">Kérdések a tanárnak</h2>
        <p>Ezeket kérdezték a diákok magyarázat és gyakorlás közben. Ami segített valakinek, azt a következő diák azonnal megkapja, új AI-válasz nélkül. Ha egy válasz rossz, javítsd ki, és hagyd jóvá.</p>
        <div class="lp-forum-tabs">${SHOW.map(([id, name]) => `<button type="button" class="lp-forum-tab" data-show="${id}">${name}</button>`).join('')}</div>
        <input type="search" class="form-control my-3" placeholder="Keresés a kérdésekben" aria-label="Keresés a kérdésekben">
        <p class="tq-sum" aria-live="polite"></p><div class="tq-list"></div><button type="button" class="btn btn-outline-secondary" data-more hidden>Továbbiak</button></div>`;
    const $ = (s) => host.querySelector(s), list = $('.tq-list'), search = $('input');
    let shown = 0, run = 0, timer = 0;
    const Load = async (more = false) => {
        const my = ++run;
        if (!more) shown = 0;
        host.querySelectorAll('[data-show]').forEach(b => b.setAttribute('aria-pressed', b.dataset.show === show));
        try {
            const r = await store.askAdminList(show, search.value, shown);
            if (my !== run) return;
            if (!more) list.innerHTML = '';
            list.insertAdjacentHTML('beforeend', r.rows.map(Card).join('') || (more ? '' : '<div class="lp-box text-muted">Itt most nincs kérdés.</div>'));
            shown += r.rows.length;
            $('[data-more]').hidden = shown >= r.count || r.rows.length < PAGE;
            $('.tq-sum').innerHTML = `Eddig <b>${r.asked}</b> különböző válasz készült, és <b>${r.saved}</b> alkalommal nem kellett új.`;
        } catch (e) { if (my === run) list.innerHTML = `<div class="alert alert-warning">${esc(e.message)}</div>`; }
    };
    search.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(Load, 300); });
    host.firstElementChild.addEventListener('click', async (e) => {
        const b = e.target.closest('button');
        if (!b) return;
        if (b.dataset.show) { show = b.dataset.show; Load(); }
        else if (b.dataset.more !== undefined) Load(true);
        else if (b.dataset.set) {
            const card = b.closest('.tq');
            b.disabled = true;
            try { await store.askAdminSet(card.dataset.id, b.dataset.set, b.dataset.set === 'approved' ? card.querySelector('textarea').value : null); toast('Elmentve.'); Load(); }
            catch (err) { toast(err.message, 5000); b.disabled = false; }
        }
    });
    await Load();
});
