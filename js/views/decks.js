// Londinium oktatasi anyagok (#/decks): a tanar bemutatoi kartyakon, sorszam szerint; egy bemutato (#/decks/5) az oldalon belul nyilik meg.
// A .ppt fajlt a bongeszo nem tudja kirajzolni, ezert a Microsoft ingyenes megjelenitoje mutatja egy keretben.
// Akinek joga van hozza (js/rights.js, 'decks'), ugyanitt tolt fel, cserel, nevez at es torol. Adatok: js/store/decks.js.
import * as store from '../store.js';
import { esc, toast } from '../ui.js';
import { setAiContext } from '../ai.js';
import { keepPlace, savedPlace } from '../resume.js';
import { DECK_FILE, deckName, missingNumbers } from '../deckname.js';

const VIEWER = 'https://view.officeapps.live.com/op/';
const ACCEPT = '.ppt,.pptx,.pps,.ppsx';
const TITLE = 'Londinium oktatási anyagok';
const mayEdit = () => store.hasRight('decks');

export async function viewDecks(main, number) {
    const decks = await store.deckList();
    if (number) return viewOne(main, decks, Number(number));
    drawList(main, decks);
}

// ---------- a kartyak ----------
function cardHtml(deck, last) {
    const tools = [['swap', 'fa-arrows-rotate', 'Csere'], ['name', 'fa-pen', 'Átnevezés'], ['drop', 'fa-trash', 'Törlés']];
    return `<article class="dk-card${deck.number === last ? ' last' : ''}" data-number="${deck.number}">
        <a href="#/decks/${deck.number}"><span class="dk-top"><b>${deck.number}</b><img src="icons/logo-96.png" alt="" width="56" height="56" loading="lazy"></span>
            <span class="dk-name">${esc(deck.title)}</span>${deck.number === last ? '<small>Legutóbb ezt nézted</small>' : ''}</a>
        ${mayEdit() ? `<div class="dk-tools">${tools.map(([act, icon, label]) => `<button type="button" data-act="${act}" aria-label="${label}: ${esc(deck.title)}"><i class="fa-solid ${icon}" aria-hidden="true"></i>${act === 'swap' ? label : ''}</button>`).join('')}</div>` : ''}
    </article>`;
}

function drawList(main, decks) {
    const missing = missingNumbers(decks.map(d => d.number)), last = savedPlace('decks');
    setAiContext(TITLE);
    main.innerHTML = `<div class="lp-page dk">
        <header class="dk-head"><div><h1>${TITLE}</h1><p>A tanár bemutatói sorban. Válassz egyet, és itt az oldalon megnyílik.</p></div>
            ${mayEdit() ? `<label class="btn btn-lp"><i class="fa-solid fa-upload me-2" aria-hidden="true"></i>Bemutatók feltöltése<input type="file" multiple accept="${ACCEPT}" data-add hidden></label>` : ''}</header>
        ${mayEdit() && missing ? `<p class="dk-missing">Még hiányzik: <b>${missing}</b>. Ezt csak te látod.</p>` : ''}
        <div data-panel></div>
        ${decks.length ? `<div class="dk-grid">${decks.map(d => cardHtml(d, last)).join('')}</div>`
            : `<div class="lp-box">${mayEdit() ? 'Még nincs itt bemutató. A „Bemutatók feltöltése” gombbal egyszerre többet is kiválaszthatsz; a sorszámot és a címet a fájl nevéből olvassuk ki.' : 'Ide kerülnek a tanár bemutatói. Hamarosan érkeznek.'}</div>`}
        ${mayEdit() ? `<input type="file" accept="${ACCEPT}" data-swap hidden>` : ''}</div>`;
    if (mayEdit()) listenEdit(main, decks);
}

// ---------- feltoltes, csere, atnevezes, torles ----------
function wrongFile(file) {
    if (!DECK_FILE.test(file.name)) return 'nem PowerPoint-fájl';
    if (file.size > store.DECK_MAX_MB * 1048576) return `nagyobb ${store.DECK_MAX_MB} MB-nál`;
    return '';
}

function listenEdit(main, decks) {
    const panel = main.querySelector('[data-panel]'), swap = main.querySelector('[data-swap]');
    const reload = async () => { const list = await store.deckList(); if (panel.isConnected) drawList(main, list); };
    const deckOf = (el) => decks.find(d => d.number === Number(el.closest('[data-number]').dataset.number));
    let target = null;

    main.querySelector('[data-add]').addEventListener('change', (e) => {
        const files = [...e.target.files], good = files.filter(f => !wrongFile(f));
        files.filter(wrongFile).forEach(f => toast(`${f.name}: ${wrongFile(f)}, ezért kimarad.`, 5000));
        e.target.value = '';
        if (good.length) drawUpload(panel, good, decks, reload);
    });
    swap.addEventListener('change', async () => {
        const [file] = swap.files, deck = target;
        swap.value = '';
        if (!file) return;
        if (wrongFile(file)) { toast(`${file.name}: ${wrongFile(file)}.`, 5000); return; }
        if (!confirm(`A(z) ${deck.number}. „${deck.title}” helyére ez kerül: ${file.name}\nA mostani fájl törlődik. Mehet?`)) return;
        toast('Feltöltöm…');
        try { await store.deckSave(deck.number, deck.title, file); toast(`Kicserélve: ${deck.number}. ${deck.title}`, 4000); await reload(); } catch (e) { toast(e.message, 6000); }
    });
    main.querySelector('.dk-grid')?.addEventListener('click', async (e) => {
        const act = e.target.closest('[data-act]')?.dataset.act;
        if (!act) return;
        target = deckOf(e.target);
        if (act === 'swap') swap.click();
        if (act === 'name') drawRename(e.target.closest('.dk-card'), target, reload);
        if (act === 'drop') {
            if (!confirm(`Törlöd ezt: ${target.number}. „${target.title}”? Ez nem vonható vissza.`)) return;
            try { await store.deckRemove(target); await reload(); } catch (err) { toast(err.message, 6000); }
        }
    });
}

const fieldsHtml = (number, title) => `<input class="form-control dk-no" type="number" name="number" min="1" max="999" required value="${number ?? ''}" aria-label="Sorszám">
    <input class="form-control" name="title" maxlength="200" required value="${esc(title)}" aria-label="Cím">`;

function drawRename(card, deck, reload) {
    card.innerHTML = `<form class="dk-rename">${fieldsHtml(deck.number, deck.title)}<button class="btn btn-lp">Mentés</button><button type="button" class="btn btn-outline-secondary" data-cancel>Mégse</button></form>`;
    const form = card.firstElementChild;
    form.elements.title.focus();
    form.querySelector('[data-cancel]').addEventListener('click', reload);
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        try { await store.deckRename(deck.number, { number: Number(form.elements.number.value), title: form.elements.title.value.trim() }); await reload(); } catch (err) { toast(err.message, 6000); }
    });
}

// feltoltes elott atnezheto: melyik fajl melyik sorszamra kerul, es mit cserel ki
function drawUpload(panel, files, decks, reload) {
    const rows = files.map(file => ({ file, ...deckName(file.name) })).sort((a, b) => (a.number ?? 999) - (b.number ?? 999));
    panel.innerHTML = `<form class="lp-box dk-up"><h2>Feltöltés előtt nézd át</h2>
        ${rows.map((r, i) => `<div class="dk-row" data-row="${i}">${fieldsHtml(r.number, r.title)}<small></small></div>`).join('')}
        <p class="text-danger" data-error role="alert"></p>
        <button class="btn btn-lp">${rows.length} bemutató feltöltése</button> <button type="button" class="btn btn-outline-secondary" data-cancel>Mégse</button></form>`;
    const form = panel.firstElementChild, lines = [...form.querySelectorAll('.dk-row')], error = form.querySelector('[data-error]');
    const noteOf = (line) => line.querySelector('small'), numberOf = (line) => Number(line.querySelector('.dk-no').value);
    const check = () => {
        const numbers = lines.map(numberOf);
        lines.forEach((line, i) => {
            if (line.dataset.done) return;
            const old = decks.find(d => d.number === numbers[i]);
            noteOf(line).textContent = old ? `kicseréli ezt: ${old.title}` : 'új';
        });
        error.textContent = new Set(numbers).size < numbers.length ? 'Két bemutatónak ugyanaz a sorszáma.' : '';
        return !error.textContent;
    };
    check();
    form.addEventListener('input', check);
    form.querySelector('[data-cancel]').addEventListener('click', () => { panel.innerHTML = ''; });
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!check()) return;
        form.querySelectorAll('input, button').forEach(el => { el.disabled = true; });
        let failed = 0;
        for (const [i, line] of lines.entries()) {
            if (line.dataset.done) continue;
            noteOf(line).textContent = 'feltöltés…';
            try { await store.deckSave(numberOf(line), line.querySelector('[name=title]').value.trim(), rows[i].file); line.dataset.done = '1'; noteOf(line).textContent = 'kész ✓'; }
            catch (err) { failed++; noteOf(line).textContent = err.message; }
        }
        if (!failed) { toast(`${lines.length} bemutató fent van.`, 4000); await reload(); return; }
        // ami nem sikerult, azt ujra lehet kuldeni; ami mar fent van, az zarolva marad
        lines.filter(line => !line.dataset.done).forEach(line => line.querySelectorAll('input').forEach(el => { el.disabled = false; }));
        form.querySelectorAll('button').forEach(el => { el.disabled = false; });
        error.textContent = `${failed} bemutató nem ment fel. A gombbal újra megpróbálhatod.`;
    });
}

// ---------- egy bemutato ----------
async function viewOne(main, decks, number) {
    const at = decks.findIndex(d => d.number === number), deck = decks[at];
    if (!deck) { main.innerHTML = '<div class="lp-page"><div class="lp-box">Ez a bemutató még nincs fent. <a href="#/decks">Vissza a bemutatókhoz</a></div></div>'; return; }
    setAiContext(`${TITLE}: ${deck.number}. ${deck.title}`);
    keepPlace('decks', number);
    const url = await store.deckUrl(deck), src = encodeURIComponent(url || '');
    const step = (d, label, icon) => (d ? `<a class="btn btn-outline-secondary" href="#/decks/${d.number}" title="${esc(d.title)}">${icon === 'left' ? '<i class="fa-solid fa-arrow-left me-2" aria-hidden="true"></i>' : ''}${label}: ${d.number}.${icon === 'right' ? '<i class="fa-solid fa-arrow-right ms-2" aria-hidden="true"></i>' : ''}</a>` : '<span></span>');
    main.innerHTML = `<div class="lp-page dk dk-one">
        <a class="dk-back" href="#/decks"><i class="fa-solid fa-arrow-left me-2" aria-hidden="true"></i>Minden bemutató</a>
        <h1><span>${deck.number}.</span> ${esc(deck.title)}</h1>
        ${url ? `<div class="dk-stage"><p>Betöltöm a bemutatót…</p><iframe src="${VIEWER}embed.aspx?src=${src}" title="${esc(deck.title)}" allowfullscreen></iframe></div>` : '<div class="lp-box">Bemutató módban a fájlok nem nyithatók meg.</div>'}
        <nav class="dk-nav">${step(decks[at - 1], 'Előző', 'left')}${url ? `<a class="dk-out" href="${VIEWER}view.aspx?src=${src}" target="_blank" rel="noopener">Nem látszik? Megnyitás külön lapon</a>` : ''}${step(decks[at + 1], 'Következő', 'right')}</nav></div>`;
}
