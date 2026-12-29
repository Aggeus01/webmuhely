// Forum (#/forum, #/forum/new, #/forum/<tema>): visszajelzesek, otletek, kerdesek, amire a tobbi tanulo is valaszolhat.
// Minden a szerver fuggvenyein at megy (supabase/forum.sql), igy a weboldalon es az appban ugyanaz latszik.
import * as store from '../store.js';
import { esc, toast } from '../ui.js';
import { setAiContext } from '../ai.js';
import { linkButton, waitFor } from '../supportui.js';

const KINDS = [
    ['hiba', 'Hiba', 'Hibát találtam', 'Mi történt, és melyik oldalon? Mit csináltál előtte?'],
    ['ötlet', 'Ötlet', 'Ötletem van', 'Mit szeretnél, és mire használnád?'],
    ['kérdés', 'Kérdés', 'Kérdésem van', 'Mire vagy kíváncsi?'],
    ['egyéb', 'Egyéb', 'Vélemény, egyéb', 'Mi tetszik, mi nem, mit mondanál el másoknak?'],
];
const KIND = Object.fromEntries(KINDS.map(k => [k[0], k]));
const STATUS = { nyitott: 'nyitott', folyamatban: 'dolgozunk rajta', 'kész': 'kész' };
let view = { kind: '', view: 'all' };       // a lista szuroje megmarad, amig az oldal nyitva van

const Ago = (iso) => {
    const min = Math.round((Date.now() - Date.parse(iso)) / 60e3);
    if (min < 1) return 'most';
    if (min < 60) return `${min} perce`;
    if (min < 24 * 60) return `${Math.floor(min / 60)} órája`;
    if (min < 7 * 24 * 60) return `${Math.floor(min / 1440)} napja`;
    return new Date(iso).toLocaleDateString('hu-HU');
};
const Who = (a) => `<span class="lp-forum-av" aria-hidden="true">${esc(a.avatar)}</span><b>${esc(a.nick)}</b>${a.me ? ' <span class="text-muted">(te)</span>' : ''}${a.role === 'admin' ? ' <span class="lp-role">admin</span>' : a.role === 'teacher' ? ' <span class="lp-role">tanár</span>' : ''}${a.name ? ` <span class="text-muted">${esc(a.name)}</span>` : ''}`;
const Status = (s) => s === 'nyitott' ? '' : `<span class="lp-forum-st ${s === 'kész' ? 'done' : ''}">${STATUS[s] || esc(s)}</span>`;
const Page = (html) => `<div class="lp-page lp-forum">${html}</div>`;
const NickField = () => `<div class="mb-3"><label class="form-label" for="lp_f_nick">Milyen néven lássanak a többiek?</label>
    <input class="form-control" id="lp_f_nick" maxlength="20" required autocomplete="off" placeholder="Becenév" style="max-width:280px">
    <div class="form-text">Ne a teljes neved legyen. A játékok ranglistáján is ez a neved.</div></div>`;

// hiba kiirasa; ha a fuggvenyek meg nincsenek a szerveren, erthetoen
function Failed(main, e) {
    const user = store.currentUser();
    main.innerHTML = Page(`<div class="lp-section-title">Fórum</div><div class="lp-box">${e.code === 'not_deployed'
        ? `A fórum hamarosan nyílik. Addig a <a href="#/contact">Kapcsolat</a> oldalon írhatsz nekünk.${user.role === 'admin' ? '<div class="small text-muted mt-2">Szólj az oldal fejlesztőjének (hibakód: DB-forum).</div>' : ''}`
        : `${esc(e.message)} <button class="btn btn-sm btn-outline-secondary ms-2" id="lp_f_again">Újra</button>`}</div>`);
    document.getElementById('lp_f_again')?.addEventListener('click', () => viewForum(main, location.hash.split('/')[2]));
}

export async function viewForum(main, id) {
    setAiContext('Fórum');
    try {
        if (id === 'new') await New(main);
        else if (id) await Topic(main, id);
        else await List(main);
    } catch (e) { Failed(main, e); }
}

// ---------- lista ----------
const Load = (before = null) => store.forumCall('forum_list', { p_kind: view.kind || null, p_view: view.view, p_before: before });
const Row = (t) => `<li><a href="#/forum/${esc(t.id)}">
    <div class="lp-forum-t"><b>${esc(t.title)}</b>${Status(t.status)}</div>
    <div class="lp-forum-s">${esc(t.body)}</div>
    <div class="lp-forum-m">${KIND[t.kind]?.[1] || ''} · ${Who(t.author)} · ${Ago(t.last_at)} · ${t.replies ? `${t.replies} válasz` : 'még nincs válasz'}</div></a></li>`;

async function List(main) {
    const d = await Load();
    if (!d.admin && view.view === 'reported') { view.view = 'all'; return List(main); }
    const tab = (on, attr, label) => `<button type="button" class="lp-forum-tab" aria-pressed="${on}" ${attr}>${label}</button>`;
    const filtered = view.kind || view.view !== 'all';
    main.innerHTML = Page(`
        <div class="d-flex flex-wrap gap-2 align-items-center mb-2"><div class="lp-section-title mb-0">Fórum</div><a class="btn btn-lp ms-auto" href="#/forum/new">Új téma</a></div>
        <p class="text-muted">Írd meg, mi nem működik, mit szeretnél, vagy mire vagy kíváncsi. Mindenki látja, és bárki válaszolhat rá.</p>
        <div class="lp-forum-tabs">${tab(!filtered, 'data-k="" data-v="all"', 'Mind')}${KINDS.map(k => tab(view.kind === k[0], `data-k="${k[0]}" data-v="all"`, k[1])).join('')}${tab(view.view === 'mine', 'data-k="" data-v="mine"', 'Ahol írtam')}${d.admin ? tab(view.view === 'reported', 'data-k="" data-v="reported"', `Jelentett${d.reported ? ` (${d.reported})` : ''}`) : ''}</div>
        <div class="lp-box p-0"><ul class="lp-forum-list" id="lp_f_list">${d.topics.map(Row).join('') || `<li class="empty">${filtered ? 'Itt még nincs téma.' : 'Még nincs téma. Nyisd meg te az elsőt!'}</li>`}</ul></div>
        <div class="text-center">${d.more ? '<button class="btn btn-outline-secondary" id="lp_f_more">Régebbi témák</button>' : ''}</div>
        ${d.hidden ? `<p class="small text-muted mt-3">${d.hidden} tanuló írásait elrejtetted. <button class="btn btn-link btn-sm p-0 align-baseline" id="lp_f_unhide">Mutasd újra</button></p>` : ''}`);
    main.querySelectorAll('.lp-forum-tab').forEach(b => b.addEventListener('click', () => { view = { kind: b.dataset.k, view: b.dataset.v }; viewForum(main); }));
    let last = d.topics.at(-1)?.last_at;
    document.getElementById('lp_f_more')?.addEventListener('click', async (e) => {
        const b = e.currentTarget; b.disabled = true;
        try {
            const m = await Load(last);
            document.getElementById('lp_f_list').insertAdjacentHTML('beforeend', m.topics.map(Row).join(''));
            last = m.topics.at(-1)?.last_at || last;
            if (m.more) b.disabled = false; else b.remove();
        } catch (ex) { toast(ex.message, 4000); b.disabled = false; }
    });
    document.getElementById('lp_f_unhide')?.addEventListener('click', async () => {
        try { await store.forumCall('forum_hide', { p_what: 'none' }); viewForum(main); } catch (ex) { toast(ex.message, 4000); }
    });
}

// ---------- uj tema ----------
// a becenevet az elso irasnal kerjuk; hiba eseten a beirt szoveg megmarad
async function Submit(form, send) {
    const btn = form.querySelector('[type=submit]'), nick = form.querySelector('#lp_f_nick');
    btn.disabled = true;
    try {
        if (nick) { await store.forumCall('forum_nick', { p_nick: nick.value }); nick.closest('div').remove(); }
        return await send();
    } catch (e) { toast(e.message, 5000); btn.disabled = false; return null; }
}

async function New(main) {
    const d = await Load();
    const first = view.kind || 'hiba';
    main.innerHTML = Page(`<a class="lp-forum-back" href="#/forum">‹ Fórum</a><div class="lp-section-title">Új téma</div>
        <form class="lp-box" id="lp_f_new">
            <div class="d-flex flex-wrap gap-2 mb-3" role="group" aria-label="Miről szól?">${KINDS.map((k, i) => `<input type="radio" class="btn-check" name="kind" id="lp_fk${i}" value="${k[0]}" ${k[0] === first ? 'checked' : ''}><label class="btn btn-sm btn-outline-secondary" for="lp_fk${i}">${k[2]}</label>`).join('')}</div>
            <div class="mb-3"><label class="form-label" for="lp_f_title">Cím</label><input class="form-control" id="lp_f_title" minlength="3" maxlength="120" required autocomplete="off" placeholder="Röviden, miről van szó"></div>
            <div class="mb-3"><label class="form-label" for="lp_f_body">Szöveg</label><textarea class="form-control" id="lp_f_body" rows="6" minlength="3" maxlength="4000" required placeholder="${KIND[first][3]}"></textarea></div>
            ${d.nick ? '' : NickField()}
            <button type="submit" class="btn btn-lp">Közzéteszem</button>
            <div class="form-text mt-2">Minden belépett tanuló látja. Telefonszámot, címet, jelszót ne írj bele.</div>
        </form>`);
    const f = document.getElementById('lp_f_new');
    f.querySelectorAll('[name=kind]').forEach(r => r.addEventListener('change', () => { document.getElementById('lp_f_body').placeholder = KIND[r.value][3]; }));
    f.addEventListener('submit', async (e) => {
        e.preventDefault();
        const id = await Submit(f, () => store.forumCall('forum_post', { p_kind: f.kind.value, p_title: document.getElementById('lp_f_title').value, p_body: document.getElementById('lp_f_body').value }));
        if (id) { view = { kind: '', view: 'all' }; location.replace('#/forum/' + id); }
    });
}

// ---------- egy tema ----------
function Tools(what, x, admin, own) {
    const b = (act, label) => `<button type="button" class="btn btn-link btn-sm" data-act="${act}" data-what="${what}" data-id="${esc(x.id)}">${label}</button>`;
    return `<div class="lp-forum-tools">${x.reports ? `<span class="lp-forum-rep">${x.reports} jelentés</span>${b('clear', 'Rendben van')}` : ''}${own || admin ? b('delete', 'Törlés') : ''}${own || admin ? '' : b('report', 'Jelentem')}${own || ['admin', 'ai'].includes(x.author.role) ? '' : b('hide', 'Elrejtem az írásait')}</div>`;
}

async function Topic(main, id) {
    const t = await store.forumCall('forum_topic', { p_id: id });
    if (!t) { main.innerHTML = Page('<a class="lp-forum-back" href="#/forum">‹ Fórum</a><div class="lp-box">Ez a téma már nem elérhető.</div>'); return; }
    const locked = t.replies.some(r => !r.author.me);       // mas is irt bele: csak az admin torolheti
    main.innerHTML = Page(`<a class="lp-forum-back" href="#/forum">‹ Fórum</a>
        <article class="lp-box"><div class="lp-forum-m">${KIND[t.kind]?.[1] || ''} ${Status(t.status)}</div>
            <h1 class="lp-forum-h">${esc(t.title)}</h1>
            <div class="lp-forum-m">${Who(t.author)} · ${Ago(t.created_at)}</div>
            <div class="lp-forum-body">${esc(t.body)}</div>
            ${t.admin ? `<label class="small d-flex align-items-center gap-2 mt-3">Állapot <select class="form-select form-select-sm w-auto" id="lp_f_status">${Object.entries(STATUS).map(([k, l]) => `<option value="${k}" ${t.status === k ? 'selected' : ''}>${l}</option>`).join('')}</select></label>` : ''}
            ${t.author.me && locked && !t.admin ? '' : Tools('topic', t, t.admin, t.author.me)}</article>
        <h2 class="lp-forum-h2">${t.replies.length ? `${t.replies.length} válasz` : 'Még nincs válasz'}</h2>
        <div class="lp-box lp-sup-wait" id="lp_f_ai" role="status" hidden><span class="spinner-border spinner-border-sm"></span> Az AI segítő most nézi, van-e rá kész válasz.</div>
        ${t.replies.map(r => `<article class="lp-box lp-forum-r"><div class="lp-forum-m">${Who(r.author)} · ${Ago(r.created_at)}</div><div class="lp-forum-body">${esc(r.body)}</div>${linkButton(r.link)}${Tools('reply', r, t.admin, r.author.me)}</article>`).join('')}
        <form class="lp-box" id="lp_f_reply"><label class="form-label" for="lp_f_body">Válaszod</label>
            <textarea class="form-control mb-3" id="lp_f_body" rows="3" maxlength="4000" required></textarea>${t.nick ? '' : NickField()}
            <button type="submit" class="btn btn-lp">Válaszolok</button></form>`);
    const f = document.getElementById('lp_f_reply');
    if (t.author.me && !t.replies.length && Date.now() - Date.parse(t.created_at) < 60e3) WaitAi(main, id);
    f.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (await Submit(f, () => store.forumCall('forum_reply', { p_topic: id, p_body: document.getElementById('lp_f_body').value }))) { await viewForum(main, id); toast('A válaszod kint van.'); }
    });
    document.getElementById('lp_f_status')?.addEventListener('change', async (e) => {
        try { await store.forumCall('forum_status', { p_topic: id, p_status: e.target.value }); toast('Állapot mentve.'); } catch (ex) { toast(ex.message, 4000); }
        viewForum(main, id);
    });
    main.querySelectorAll('[data-act]').forEach(b => b.addEventListener('click', async () => {
        const { act, what } = b.dataset, topic = what === 'topic';
        if (act === 'delete' && !confirm(topic ? 'Törlöd ezt a témát a válaszokkal együtt?' : 'Törlöd ezt a választ?')) return;
        if (act === 'hide' && !confirm('Ezután nem látod ennek a tanulónak az írásait. A fórum alján bármikor visszakapcsolhatod.')) return;
        b.disabled = true;
        const args = { p_what: what, p_id: b.dataset.id };
        try {
            if (act === 'delete') await store.forumCall('forum_delete', args);
            else if (act === 'hide') await store.forumCall('forum_hide', args);
            else await store.forumCall('forum_report', { ...args, p_clear: act === 'clear' });
            if (act === 'report') { b.textContent = 'Jelentve'; toast('Köszönjük, az admin megnézi.'); return; }
            if (topic && act !== 'clear') location.replace('#/forum'); else viewForum(main, id);
        } catch (ex) { toast(ex.message, 5000); b.disabled = false; }
    }));
}

// friss sajat tema: ha az AI tud ra valaszt, par masodperc mulva magatol megjelenik (a kozben beirt szoveget nem toroljuk)
async function WaitAi(main, id) {
    const box = document.getElementById('lp_f_ai');
    if (!(await store.supportState().catch(() => null))?.ai) return;
    box.hidden = false;
    waitFor(box, async (last) => {
        const t = await store.forumCall('forum_topic', { p_id: id });
        if (!last && !t?.replies.length) return false;
        if (t?.replies.length && !document.getElementById('lp_f_body').value) await Topic(main, id); else box.hidden = true;
        return true;
    }, 45);
}
