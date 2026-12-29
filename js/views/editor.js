// Tanari tartalomszerkeszto (#/editor): a tanar (es az admin) barmikor uj anyagot vehet fel barmelyik modulba:
// szolista, nyelvtani feladatsor, olvasmany kerdesekkel, hallasfeladat, levelfeladat, vizsgafeladat, reel, konyv.
// Minden a kozos bankba (content_items) kerul szint- es temacimkevel; a sajat teteleit szerkesztheti, torolheti.
// Az admin hagyja jova (vagy a Beallitasokban engedi, hogy a tanarok anyaga rogton megjelenjen).
import * as store from '../store.js';
import { esc, toast, levelBadge } from '../ui.js';
import { setAiContext } from '../ai.js';
import { modifyGate } from '../modify.js';
import { phoneticHu } from '../phonetic.js';
import { formFields } from '../editor/forms.js';
import { BookArt } from '../editor/book.js';
import { buildRow } from '../editor/build.js';

// a tematikus szotar (js/data/vocab, egy masik fejlesztes) teme-listaja es a tanari szavak befesulese, ha mar letezik
let VOCAB_TOPICS = [];
import('../data/vocab/index.js').then(m => {
    VOCAB_TOPICS = m.VOCAB_TOPICS || [];
    if (m.registerExtraWords) m.registerExtraWords(async () => {
        const lists = await store.contentListFull('words').catch(() => []);
        return lists.filter(c => c.status === 'approved' || c.created_by === store.currentUser()?.id)
            .flatMap(c => (c.data?.words || []).map(w => ({ en: w.en, hu: w.hu, ph: w.ph, ex: w.ex, topic: c.data.topic || c.topic, level: c.level })));
    });
}).catch(() => { /* a tematikus szotar meg nincs kint */ });

// tipusok: kind = a bank tipusa; sub = alfajta (hallas / vizsgafeladat a bankban exam_part)
const EDIT_KINDS = {
    words: { name: 'Szólista', icon: 'fa-spell-check', where: 'Szószedet és Közös bank › Szólisták' },
    grammar: { name: 'Nyelvtani feladatsor', icon: 'fa-pen', where: 'Nyelvtan' },
    reading: { name: 'Olvasmány', icon: 'fa-book-open', where: 'Könyvek › Rövid olvasmányok' },
    listening: { name: 'Hallásfeladat', icon: 'fa-headphones', where: 'Hallás' },
    letter: { name: 'Levélfeladat', icon: 'fa-envelope', where: 'Beszéd, írás › Levélírás' },
    exam: { name: 'Vizsgafeladat', icon: 'fa-award', where: 'Közös bank › Vizsgafeladatok' },
    reel: { name: 'Reel', icon: 'fa-clapperboard', where: 'Reels' },
    book: { name: 'Könyv', icon: 'fa-book-open-reader', where: 'Könyvtár' },
};
const KindOfItem = it => it.kind === 'exam_part' ? (it.data?.skill === 'listening' ? 'listening' : 'exam') : it.kind;
const ST = { approved: ['success', 'jóváhagyva'], pending: ['warning', 'jóváhagyásra vár'], rejected: ['secondary', 'elutasítva'] };
const Href = it => {
    const k = KindOfItem(it);
    return k === 'listening' ? `#/listening/lx-${it.id}` : k === 'book' ? `#/book/ai-${it.id}` : k === 'reel' ? `#/reels/tc-${it.id}` : k === 'words' ? `#/wordlist/${it.id}` : k === 'exam' ? `#/bank/exam_part` : `#/m/ai-${it.id}`;
};

export async function viewEditor(main, kindArg, editId) {
    const user = store.currentUser();
    if (!user || (user.role !== 'teacher' && user.role !== 'admin')) { main.innerHTML = '<div class="lp-page"><div class="lp-box">Ez az oldal tanároknak és az adminnak szól.</div></div>'; return; }
    const kind = EDIT_KINDS[kindArg] ? kindArg : (kindArg === 'exam_part' ? 'exam' : null);
    setAiContext('Tanári tartalomszerkesztő');
    let mine = [], missing = false;
    try { mine = await store.contentMine(); } catch (e) { missing = true; }
    let item = null;
    if (editId) { try { item = await store.contentGet(editId); } catch (e) { item = null; } }
    const auto = store.contentAutoApproved();

    main.innerHTML = `<div class="lp-page" style="max-width:1000px">
        <div class="lp-section-title"><i class="fa-solid fa-chalkboard-user"></i>Tanári tartalomszerkesztő</div>
        <p class="text-muted mb-2">Bármikor felvehetsz új anyagot bármelyik részhez. Ami ide kerül, a diákok a saját helyén látják (pl. az olvasmány a Könyvek › Rövid olvasmányok alatt, a hallásfeladat a Hallás oldalon). ${auto ? '<b>Amit mentesz, rögtön mindenkinek megjelenik.</b>' : 'Amit mentesz, te rögtön látod, a diákok az admin jóváhagyása után.'}</p>
        ${missing ? '<div class="lp-box small text-danger">A közös bank még nincs bekapcsolva: szólj az oldal fejlesztőjének (hibakód: DB-bank).</div>' : ''}
        <div class="lp-ed-kinds mb-3">${Object.entries(EDIT_KINDS).map(([k, t]) => `<a class="lp-ed-kind ${k === kind ? 'on' : ''}" href="#/editor/${k}"><i class="fa-solid ${t.icon}"></i><span>${t.name}</span></a>`).join('')}</div>
        <div id="lp_ed_form"></div>
        <div class="lp-section-title mt-4"><i class="fa-solid fa-folder-open"></i>Saját anyagaim (${mine.length})</div>
        <div id="lp_ed_mine"></div>
    </div>`;

    showMine(document.getElementById('lp_ed_mine'), mine);
    if (kind) showForm(main, kind, item);
    else document.getElementById('lp_ed_form').innerHTML = '<div class="lp-box text-muted">Válaszd ki fent, milyen anyagot szeretnél felvenni.</div>';
}

// a sajat anyagok tablazata, megnyitas, szerkesztes, torles gombbal
function showMine(box, mine) {
    box.innerHTML = mine.length ? `<div class="table-responsive"><table class="table table-sm align-middle lp-table"><thead><tr><th>Cím</th><th>Típus</th><th>Szint</th><th>Állapot</th><th></th></tr></thead><tbody>
        ${mine.map(it => { const k = KindOfItem(it); const t = EDIT_KINDS[k] || { name: it.kind, icon: 'fa-file' }; const [c, n] = ST[it.status] || ST.pending; return `<tr>
            <td><b>${esc(it.title)}</b><div class="small text-muted">${esc(it.topic || '')}</div></td>
            <td class="small text-nowrap"><i class="fa-solid ${t.icon} me-1"></i>${esc(t.name)}</td><td>${levelBadge(it.level)}</td>
            <td><span class="badge text-bg-${c}">${n}</span></td>
            <td class="text-end text-nowrap"><a class="btn btn-sm btn-light" href="${Href(it)}" title="Megnézem"><i class="fa-solid fa-eye"></i></a>
                ${EDIT_KINDS[k] ? `<a class="btn btn-sm btn-light" href="#/editor/${k}/${esc(it.id)}" title="Szerkesztés"><i class="fa-solid fa-pen"></i></a>` : ''}
                <button class="btn btn-sm btn-light text-danger" data-del="${esc(it.id)}" title="Törlés"><i class="fa-solid fa-trash"></i></button></td></tr>`; }).join('')}
        </tbody></table></div>` : '<div class="small text-muted">Még nem vettél fel saját anyagot. Válassz fent egy típust!</div>';
    box.querySelectorAll('[data-del]').forEach(b => b.addEventListener('click', async () => {
        const it = mine.find(x => x.id === b.dataset.del);
        if (!confirm(`Biztosan törlöd: „${it?.title}”? Ez nem vonható vissza.`)) return;
        try { await store.contentRemove(b.dataset.del); showMine(box, mine.filter(x => x.id !== b.dataset.del)); toast('Törölve.'); }
        catch (ex) { toast(ex.message, 4000); }
    }));
}

// a kivalasztott anyagtipus urlapja (item: a szerkesztett anyag, ujnal null)
function showForm(main, kind, item) {
    const formBox = document.getElementById('lp_ed_form');
    formBox.innerHTML = `<div class="lp-box">
        <h3 class="mb-1"><i class="fa-solid ${EDIT_KINDS[kind].icon} me-2 text-danger"></i>${item ? 'Szerkesztés' : 'Új'}: ${EDIT_KINDS[kind].name}</h3>
        <div class="small text-muted mb-2">Itt jelenik meg: ${EDIT_KINDS[kind].where}</div>
        <form class="row g-2" id="lp_ed_f">${formFields(kind, item, store.currentUser().level, VOCAB_TOPICS)}
            <div class="col-12 d-flex flex-wrap gap-2 align-items-center mt-2">
                ${item ? `<a class="btn btn-outline-secondary btn-sm" href="#/editor/${kind}" data-free>Új anyag helyette</a>` : '<button class="btn btn-lp"><i class="fa-solid fa-floppy-disk me-1"></i>Mentés a közös bankba</button>'}
                <span class="small" id="lp_ed_msg"></span></div>
        </form></div>`;
    const f = document.getElementById('lp_ed_f');
    if (kind === 'book') BookArt(f, item);
    if (kind === 'reel') {
        const Sh = () => { const t = f.rtype.value === 'idiom' ? 'word' : f.rtype.value; f.querySelectorAll('.lp-ed-r').forEach(x => { x.style.display = x.classList.contains('lp-ed-r-' + t) ? '' : 'none'; }); };
        f.rtype.addEventListener('change', Sh); Sh();
    }
    // meglevo anyag: Modositas (zar) -> Mentes / Megse; uj anyag: rogton szerkesztheto, a form gombja ment
    const gate = item ? modifyGate(formBox.querySelector('.lp-box'), { resource: 'content:' + item.id, label: `${EDIT_KINDS[kind].name}: ${item.title || ''}`, onSave: () => saveItem(main, kind, item, f), onCancel: () => viewEditor(main, kind, item.id) }) : null;
    f.addEventListener('submit', async e => {
        e.preventDefault();
        if (gate) { gate.save(); return; }
        const btn = f.querySelector('button.btn-lp');
        if (btn) btn.disabled = true;
        try { await saveItem(main, kind, item, f); } catch (ex) { /* a hiba kiirva */ }
        if (btn) btn.disabled = false;
    });
}

async function saveItem(main, kind, item, f) {
    const msg = document.getElementById('lp_ed_msg');
    msg.innerHTML = '';
    let row;
    try { row = buildRow(kind, f); } catch (ex) { msg.innerHTML = `<span class="text-danger">${esc(ex.message)}</span>`; throw ex; }
    try {
        const saved = item ? await store.contentSave(item.id, row) : await store.contentAdd(row);
        toast(saved?.status === 'approved' ? 'Elmentve, mindenki látja. ✓' : 'Elmentve. A diákok az admin jóváhagyása után látják.');
        location.hash = `#/editor/${kind}/${saved?.id || item?.id || ''}`.replace(/\/$/, '');
        if (item) viewEditor(main, kind, item.id);
    } catch (ex) {
        const t = /check constraint|kind_check/i.test(ex.message) ? 'Ez a típus még nincs bekapcsolva. Szólj az oldal fejlesztőjének (hibakód: DB-tanari-tartalom).' : ex.message;
        msg.innerHTML = `<span class="text-danger">${esc(t)}</span>`;
        if (!item) store.logFail('tartalom', 'Új anyag mentése nem sikerült', (row.title || '') + ' (' + EDIT_KINDS[kind].name + ')', t);
        throw new Error(t);
    }
}

// tanari szolista megnyitasa: a szavak egy kattintassal a sajat szoszedetbe
export async function viewWordList(main, id) {
    let it = null;
    try { it = await store.contentGet(id); } catch (e) { /* */ }
    if (!it || it.kind !== 'words') { main.innerHTML = '<div class="lp-page"><div class="lp-box">Nincs ilyen szólista. <a href="#/bank/words">Vissza</a></div></div>'; return; }
    const words = it.data?.words || [];
    setAiContext(`Szólista: ${it.title}`, words.map(w => `${w.en} = ${w.hu}`).join('\n'));
    main.innerHTML = `<div class="lp-page" style="max-width:860px">
        <a href="#/bank/words" class="small text-muted"><i class="fa-solid fa-arrow-left me-1"></i>Szólisták</a>
        <h2 class="mt-2 mb-1" style="font-weight:700">${esc(it.title)}</h2><div class="mb-3 text-muted">${levelBadge(it.level)} ${esc(it.topic || '')} · ${words.length} szó</div>
        <div class="lp-box"><button class="btn btn-lp mb-3" id="lp_wl_add"><i class="fa-solid fa-book me-1"></i>Mind a szószedetembe</button>
            ${words.map(w => `<div class="d-flex gap-2 border-bottom py-2"><span class="flex-grow-1"><b class="lp-en">${esc(w.en)}</b> <span class="text-muted small">[${esc(w.ph || '')}]</span> – ${esc(w.hu)}${w.ex ? `<div class="small text-muted lp-en">${esc(w.ex)}</div>` : ''}</span></div>`).join('')}</div></div>`;
    document.getElementById('lp_wl_add').addEventListener('click', async e => {
        const b = e.currentTarget; b.disabled = true; let n = 0;
        for (const w of words) { try { const { existed } = await store.glossaryAdd({ word: w.en, meaning: w.hu, phonetic: w.ph || phoneticHu(w.en).phon, example: w.ex || '', source: 'list:' + it.id }); if (!existed) n++; } catch (ex) { /* */ } }
        document.dispatchEvent(new CustomEvent('lp:glossary-changed'));
        toast(n ? `${n} új szó a szószedetedben. 📚` : 'Ezek már mind benne voltak.');
        b.innerHTML = '<i class="fa-solid fa-check me-1"></i>Hozzáadva';
    });
}
