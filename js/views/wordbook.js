// Szotarfuzet (#/glossary): a diak osszes szava egy listaban: angolul, magyaros kiejtessel, magyarul, es az alakjai (mult ido, fokozas).
// Ket helyrol jon: amit elmentett (glossary tabla, szerkesztheto), es amit a szotanulasban, jatekokban gyakorolt (lp_vocab_srs, views/vocab.js).
import * as store from '../store.js';
import { esc, toast, speak } from '../ui.js';
import { isDue, boxLabel, remindTomorrow } from '../srs.js';
import { phoneticHu } from '../phonetic.js';
import { setAiContext } from '../ai.js';
import { wordProgress } from './vocab.js';
import { formsHtml, isAdjective, isVerb, wordTabs, wordbookEntries } from './wordbookparts.js';

const PAGE = 50;        // ennyi szo latszik egyszerre
const FILTERS = {
    all: ['Mind', () => true],
    verb: ['Igék', e => isVerb(e.forms)],
    adj: ['Melléknevek', e => isAdjective(e.forms)],
    own: ['Amit én mentettem', e => e.own],
    due: ['Ma esedékes', e => isDue(e)],
    hard: ['Nehéz', e => e.own && (e.own.wrong || 0) > (e.own.correct || 0)],
    remind: ['Emlékeztetős', e => e.own && e.own.remind],
};

function dueText(e) {
    const when = isDue(e) ? '<b class="text-danger">ma ismételd</b>' : new Date(e.due_at).toLocaleDateString('hu-HU', { month: 'short', day: 'numeric' });
    return `${when} · ${boxLabel(e.box)}${e.own && e.own.remind ? ' · <i class="fa-regular fa-bell" title="Emlékeztetőt kértél"></i>' : ''}`;
}
const toolButton = (act, icon, title) => `<button class="btn btn-sm btn-light" data-a="${act}" title="${title}" aria-label="${title}"><i class="${icon}"></i></button>`;
const ownTools = () => toolButton('remind', 'fa-regular fa-bell', 'Emlékeztess holnap')
    + (store.isDemo() ? '' : toolButton('ai', 'fa-solid fa-robot', 'Az AI kitölti')) + toolButton('del', 'fa-solid fa-trash', 'Törlés');

function rowHtml(e) {
    const edit = e.own ? (field) => ` contenteditable="true" data-field="${field}" title="Kattints bele, ha javítanád"` : () => '';
    return `<article class="lp-wb-row" data-key="${esc(e.key)}">
        <div class="lp-wb-en"><button class="lp-wb-say" data-say="${esc(e.word)}" aria-label="Meghallgatom: ${esc(e.word)}"><i class="fa-solid fa-volume-high"></i></button>
            <div><b class="lp-en" lang="en">${esc(e.word)}</b><div class="lp-phon"${edit('phonetic')}>${esc(e.phonetic)}</div></div></div>
        <div class="lp-wb-hu"><div${edit('meaning')}>${esc(e.meaning)}</div>${e.example && e.example !== e.word ? `<small lang="en">${esc(e.example)}</small>` : ''}</div>
        <div class="lp-wb-forms">${formsHtml(e.forms)}</div>
        <div class="lp-wb-tools"><small>${dueText(e)}</small><div>${e.own ? ownTools() : toolButton('keep', 'fa-solid fa-bookmark', 'Mentés a saját szavaim közé')}</div></div>
    </article>`;
}

const ADD_FORM = `<details class="lp-wb-add"><summary><i class="fa-solid fa-plus me-1"></i>Új szó beírása</summary>
    <form class="row g-2" id="lp_add">
        <div class="col-12 col-md-3"><input class="form-control" name="word" placeholder="Angolul" aria-label="Angol szó" required autocapitalize="off"></div>
        <div class="col-12 col-md-4"><input class="form-control" name="meaning" placeholder="Magyarul (ha üres, az AI kitölti)" aria-label="Magyar jelentés"></div>
        <div class="col-8 col-md-3"><input class="form-control" name="phonetic" placeholder="Kiejtés (pl. JÚ)" aria-label="Kiejtés"></div>
        <div class="col-4 col-md-2"><button class="btn btn-lp w-100">Beírom</button></div>
    </form></details>`;
const EMPTY = '<p class="lp-wb-empty">Még üres a füzeted. Ha valahol nem értesz egy szót, nyomd meg a segítő gombot, válaszd a „Mit jelent?” pontot, koppints a szóra, majd a „Szótárfüzetbe” gombra. A <a href="#/quick/3">mai szavaid</a> maguktól ide kerülnek, ha gyakoroltad őket.</p>';

export async function viewGlossary(main) {
    setAiContext('Szótárfüzet');
    const [{ wordForms }, saved] = await Promise.all([import('../wordforms.js'), store.glossaryList()]);
    let entries = [], filter = 'all', query = '', shown = PAGE;
    const refresh = async () => { entries = wordbookEntries(await store.glossaryList(), wordProgress(), wordForms); draw(); };
    const changed = () => document.dispatchEvent(new CustomEvent('lp:glossary-changed'));

    main.innerHTML = `<div class="lp-page">${wordTabs('glossary')}
        <div class="lp-wb">
            <div class="lp-wb-head"><h1>Szótárfüzetem</h1><span id="lp_wb_count"></span><input class="form-control" type="search" id="lp_q" placeholder="Keresés angolul vagy magyarul" aria-label="Keresés"></div>
            <div class="lp-wb-filters">${Object.entries(FILTERS).map(([id, [name]]) => `<button data-filter="${id}" aria-pressed="${id === filter}">${name}</button>`).join('')}</div>
            ${ADD_FORM}<div id="lp_wb_list"></div>
        </div></div>`;
    const list = main.querySelector('#lp_wb_list');

    function draw() {
        const rows = entries.filter(FILTERS[filter][1]).filter(e => !query || e.word.toLowerCase().includes(query) || e.meaning.toLowerCase().includes(query)
            || e.forms.some(f => f.forms.some(x => x[0].includes(query))));
        main.querySelector('#lp_wb_count').textContent = rows.length === entries.length ? `${entries.length} szó` : `${rows.length} / ${entries.length} szó`;
        list.innerHTML = rows.slice(0, shown).map(rowHtml).join('') + (rows.length > shown ? `<button class="btn btn-outline-secondary w-100 mt-3" data-more>Mutass többet (még ${rows.length - shown})</button>` : '')
            || (entries.length ? '<p class="lp-wb-empty">Nincs ilyen szó a füzetedben.</p>' : EMPTY);
    }

    const actions = {
        async remind(e) { await store.glossaryUpdate(e.own.id, { remind: true, due_at: remindTomorrow() }); toast('Holnap emlékeztetlek.'); },
        async del(e) { await store.glossaryRemove(e.own.id); changed(); },
        async keep(e) { await store.glossaryAdd({ word: e.word, meaning: e.meaning, phonetic: e.phonetic, example: e.example, source: 'szótanulás' }); toast('Elmentve a saját szavaid közé.'); changed(); },
        async ai(e) {
            const r = await store.aiCall('word', { word: e.own.word, context: e.own.example });
            await store.glossaryUpdate(e.own.id, { meaning: r.meaning || e.own.meaning, phonetic: r.phonetic_hu || e.own.phonetic, example: e.own.example || r.example || '' });
        },
    };
    const entryOf = (el) => entries.find(e => e.key === el.closest('[data-key]').dataset.key);

    list.addEventListener('click', async (ev) => {
        const button = ev.target.closest('button');
        if (!button) return;
        if (button.dataset.say) speak(button.dataset.say, button.classList.contains('lp-wf-forms') ? 0.8 : 0.9);
        else if ('more' in button.dataset) { shown += PAGE; draw(); }
        else if (button.dataset.a) {
            button.disabled = true;
            try { await actions[button.dataset.a](entryOf(button)); await refresh(); } catch (ex) { button.disabled = false; toast(ex.message); }
        }
    });
    list.addEventListener('focusout', async (ev) => {
        const cell = ev.target.closest('[data-field]');
        if (!cell) return;
        const e = entryOf(cell), field = cell.dataset.field, value = cell.textContent.trim();
        if (e[field] === value) return;
        try { await store.glossaryUpdate(e.own.id, { [field]: value }); e[field] = e.own[field] = value; toast('Mentve.'); } catch (ex) { toast(ex.message); }
    });
    main.querySelector('#lp_q').addEventListener('input', (ev) => { query = ev.target.value.toLowerCase().trim(); shown = PAGE; draw(); });
    main.querySelector('.lp-wb-filters').addEventListener('click', (ev) => {
        const button = ev.target.closest('[data-filter]');
        if (!button) return;
        filter = button.dataset.filter; shown = PAGE;
        main.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed', b === button));
        draw();
    });
    main.querySelector('#lp_add').addEventListener('submit', async (ev) => {
        ev.preventDefault();
        const form = ev.target, word = form.word.value.trim();
        let meaning = form.meaning.value.trim(), phonetic = form.phonetic.value.trim(), example = '';
        if (!meaning && !store.isDemo()) {
            try { const r = await store.aiCall('word', { word }); meaning = r.meaning; phonetic ||= r.phonetic_hu; example = r.example || ''; } catch (ex) { toast(ex.message); }
        }
        try {
            const { existed } = await store.glossaryAdd({ word, meaning, phonetic: phonetic || phoneticHu(word).phon, example, source: 'kézi' });
            toast(existed ? 'Már benne van.' : 'Beírva a füzetbe.');
            form.reset();
            await refresh();
            changed();
        } catch (ex) { toast(ex.message); }
    });
    entries = wordbookEntries(saved, wordProgress(), wordForms);
    draw();
}
