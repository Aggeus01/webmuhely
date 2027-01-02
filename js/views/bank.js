// Kozos feladatbank: AI-val keszult olvasmanyok, levelfeladatok, vizsgafeladatok.
// Barki kerhet ujat; a tobbiek az admin jovahagyasa utan latjak (a keszito rogton hasznalhatja).
import * as store from '../store.js';
import { esc, toast, levelBadge } from '../ui.js';
import { setAiContext } from '../ai.js';
import { inAdmin } from './adminshell.js';
import { moduleFromItem } from '../modules.js';
import { openExamPart } from './exam.js';

const KINDS = {
    reading: { name: 'Olvasmányok', icon: 'fa-book-open', one: 'olvasmány' },
    letter: { name: 'Levélfeladatok', icon: 'fa-envelope', one: 'levélfeladat' },
    exam_part: { name: 'Vizsgafeladatok', icon: 'fa-award', one: 'vizsgafeladat' },
    exam: { name: 'Próbavizsgák', icon: 'fa-file-pen', one: 'próbavizsga', manual: true },
    book: { name: 'Könyvek', icon: 'fa-book-open-reader', one: 'könyv' },
    words: { name: 'Szólisták', icon: 'fa-spell-check', one: 'szólista', manual: true },
    grammar: { name: 'Nyelvtani feladatsorok', icon: 'fa-pen', one: 'feladatsor', manual: true },
    reel: { name: 'Reels', icon: 'fa-clapperboard', one: 'reel', manual: true },
};
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
const IDEAS = {
    reading: ['rejtélyes csomag', 'első munkanap', 'elveszett kutya', 'utazás Skóciába', 'egy robot barát', 'főzőverseny', 'régi fénykép titka', 'focimeccs', 'éjszakai vonat', 'egészséges életmód', 'híres feltalálók', 'klímaváltozás a városban'],
    letter: ['késve érkezett csomag', 'szállásfoglalás nyárra', 'jelentkezés nyári munkára', 'meghívás születésnapra', 'köszönet egy barátnak', 'panasz zajos szomszédra', 'érdeklődés nyelvtanfolyamról', 'hibás termék visszaküldése'],
    exam_part: [], exam: [],
    book: [], words: [], grammar: [], reel: [],
};

export const viewBank = inAdmin('bank', drawBank);
async function drawBank(main, kindArg) {
    const kind = KINDS[kindArg] ? kindArg : 'reading';
    const user = store.currentUser();
    const isAdmin = user.role === 'admin', mayApprove = store.hasRight('bank');
    setAiContext('Közös feladatbank: ' + KINDS[kind].name);
    let list = [];
    let missing = false;
    const done = new Map((await store.progressList().catch(() => [])).map(p => [p.module_id, p.score]));
    // melyik azonositoval menti az eredmenyt az adott feladat
    const Score = x => done.get((x.kind === 'exam' ? 'x-g-' : x.kind !== 'exam_part' ? 'ai-' : /listening/.test(x.topic || '') ? 'lx-' : 'xb-') + x.id);
    try { list = await store.contentList(kind); } catch (e) { missing = true; }
    let lvFilter = sessionStorage.getItem('lp_bank_lv') || '';
    const pendingN = list.filter(x => x.status === 'pending').length;

    main.innerHTML = `<div class="lp-page" style="max-width:1000px">
        <div class="lp-section-title"><i class="fa-solid fa-layer-group"></i>Közös feladatbank</div>
        <div class="d-flex flex-wrap gap-2 mb-3">${Object.entries(KINDS).map(([k, t]) => `<a class="btn btn-sm ${k === kind ? 'btn-ink' : 'btn-outline-secondary'}" href="#/bank/${k}"><i class="fa-solid ${t.icon} me-1"></i>${t.name}</a>`).join('')}</div>
        ${missing ? '<div class="lp-box small text-danger">A feladatbank még nincs bekapcsolva: szólj az oldal fejlesztőjének (hibakód: DB-bank).</div>' : ''}
        ${(user.role === 'teacher' || isAdmin) && kind !== 'exam' ? `<a class="lp-box d-flex align-items-center gap-2 text-decoration-none" href="#/editor/${kind === 'exam_part' ? 'exam' : kind}"><i class="fa-solid fa-pen-to-square text-danger fa-lg"></i><span class="me-auto"><b>Saját anyagot írok</b><br><span class="small text-muted">Tanári tartalomszerkesztő: bármelyik részhez felvehetsz új tételt.</span></span><span class="btn btn-sm btn-lp">Szerkesztő</span></a>` : ''}
        ${KINDS[kind].manual ? '' : `<div class="lp-box"><b><i class="fa-solid fa-wand-magic-sparkles text-danger me-1"></i>Kérj újat az AI-tól</b>
            ${kind === 'book' ? '<div class="small text-muted mt-1">Új könyvet a <a href="#/books">Könyvtár</a> oldal alján írathatsz az AI-val, fejezetenként; minden új könyv ide is bekerül.</div>' : store.isDemo() ? '<div class="small text-muted mt-1">Bemutató módban nincs AI.</div>' : kind === 'exam_part'
                ? `<div class="small text-muted mt-1">Vizsgafeladatot a <a href="#/exams">Vizsgák</a> oldal alján kérhetsz bármelyik vizsga formátumában; minden új feladat ide is bekerül.</div>`
                : `<form class="row g-2 mt-1 align-items-end" id="lp_bgen">
                <div class="col-sm-2"><label class="small text-muted">Szint</label><select class="form-select" name="level">${LEVELS.map(l => `<option ${l === user.level ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
                <div class="col-sm-3"><label class="small text-muted">Fajta</label><select class="form-select" name="sub">${kind === 'reading'
                    ? '<option value="story">Történet</option><option value="dialogue">Párbeszédes jelenet</option><option value="article">Ismeretterjesztő cikk</option>'
                    : '<option value="formal">Hivatalos levél</option><option value="informal">Baráti levél</option>'}</select></div>
                <div class="col-sm-5"><label class="small text-muted">Téma (nem kötelező)</label><input class="form-control" name="topic" maxlength="120" list="lp_bideas" placeholder="pl. ${esc(IDEAS[kind][0])}"><datalist id="lp_bideas">${IDEAS[kind].map(i => `<option value="${esc(i)}">`).join('')}</datalist></div>
                <div class="col-sm-2"><button class="btn btn-lp w-100">Kérem</button></div>
                <div class="col-12 small text-muted" id="lp_bmsg">${isAdmin ? 'Adminként amit kérsz, rögtön mindenkinek elérhető.' : 'Te rögtön használhatod; a többiek az admin jóváhagyása után látják.'}</div></form>`}
        </div>`}
        <div class="d-flex flex-wrap align-items-center gap-1 mb-2"><span class="small text-muted me-1">Szint:</span><button class="btn btn-sm ${!lvFilter ? 'btn-ink' : 'btn-light'}" data-lv="">Mind</button>${LEVELS.map(l => `<button class="btn btn-sm ${lvFilter === l ? 'btn-ink' : 'btn-light'}" data-lv="${l}">${l}</button>`).join('')}
            <span class="small text-muted ms-auto">${list.filter(x => x.status === 'approved').length} jóváhagyott ${KINDS[kind].one}${mayApprove && pendingN ? ` · <b class="text-danger">${pendingN} vár jóváhagyásra</b>` : ''}</span></div>
        <div id="lp_blist"></div></div>`;

    const Draw = () => {
        const rows = list.filter(x => !lvFilter || x.level === lvFilter).filter(x => x.status !== 'rejected' || mayApprove);
        document.getElementById('lp_blist').innerHTML = rows.length ? `<div class="lp-tiles">${rows.map(x => `<div class="lp-tile ${x.status === 'pending' ? 'assigned' : ''}">
            <div class="d-flex align-items-center gap-2">${levelBadge(x.level)}${Score(x) != null ? `<span class="badge text-bg-success"><i class="fa-solid fa-check"></i> ${Score(x)}%</span>` : ''}${x.status === 'pending' ? `<span class="badge text-bg-warning">${x.kind === 'exam' ? 'készül' : 'jóváhagyásra vár'}</span>` : x.status === 'rejected' ? '<span class="badge text-bg-secondary">elutasítva</span>' : ''}</div>
            <div class="lp-tile-title mt-2">${esc(x.title)}</div><div class="small text-muted">${esc(x.topic || '')}${x.meta && x.kind === 'exam' ? ` · ${x.meta.done}/${x.meta.total} rész kész` : x.meta ? ` · ${x.meta.done}/${x.meta.total} fejezet · kb. ${Math.round((x.meta.words || 0) / 100) * 100} szó` : ''}</div>
            <div class="d-flex flex-wrap gap-1 mt-2"><button class="btn btn-sm btn-lp" data-open="${esc(x.id)}">Megnyitás</button>
            ${mayApprove && x.status !== 'approved' && !(x.meta && x.meta.done < x.meta.total) ? `<button class="btn btn-sm btn-outline-success" data-st="approved" data-id="${esc(x.id)}">Jóváhagyom</button>` : ''}
            ${mayApprove && x.status !== 'rejected' ? `<button class="btn btn-sm btn-outline-secondary" data-st="rejected" data-id="${esc(x.id)}">Elutasítom</button>` : ''}</div></div>`).join('')}</div>`
            : `<div class="lp-box text-muted small">Még nincs itt semmi ezen a szinten.${KINDS[kind].manual ? (kind === 'exam' ? ' A próbavizsgák éjszaka készülnek, ha az admin bekapcsolta.' : '') : ' Kérj egyet az AI-tól fent!'}</div>`;
        main.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', () => Open(b.dataset.open)));
        main.querySelectorAll('[data-st]').forEach(b => b.addEventListener('click', async () => {
            try { await store.contentSetStatus(b.dataset.id, b.dataset.st); const it = list.find(x => x.id === b.dataset.id); if (it) it.status = b.dataset.st; toast(b.dataset.st === 'approved' ? 'Jóváhagyva, mindenki látja.' : 'Elutasítva.'); Draw(); }
            catch (ex) { toast(ex.message, 4000); }
        }));
    };
    main.querySelectorAll('[data-lv]').forEach(b => b.addEventListener('click', () => { lvFilter = b.dataset.lv; sessionStorage.setItem('lp_bank_lv', lvFilter); drawBank(main, kind); }));
    Draw();

    async function Open(id) {
        try {
            if (kind === 'exam') {
                if (list.find(x => x.id === id)?.status !== 'approved') { toast('Ez a próbavizsga még nem nyitható meg.'); return; }
                location.hash = '#/exam/x-g-' + id; return;
            }
            const it = await store.contentGet(id);
            if (!it) { toast('Nem található.'); return; }
            if (it.kind === 'book') { location.hash = '#/book/ai-' + it.id; return; }
            if (it.kind === 'words') { location.hash = '#/wordlist/' + it.id; return; }
            if (it.kind === 'reel') { location.hash = '#/reels/tc-' + it.id; return; }
            if (it.kind === 'exam_part' && it.data?.skill === 'listening') { location.hash = '#/listening/lx-' + it.id; return; }
            if (it.kind === 'exam_part') return openExamPart({ exam: it.data.exam, level: it.level, skill: it.data.skill, r: it.data.r, bank: it.id });
            const m = moduleFromItem(it);
            location.hash = '#/m/' + m.id;
        } catch (ex) { toast(ex.message, 4000); }
    }

    document.getElementById('lp_bgen')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const f = e.target, btn = f.querySelector('button'), msg = document.getElementById('lp_bmsg');
        btn.disabled = true;
        msg.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Az AI ír (fél percig is eltarthat)…';
        try {
            const level = f.level.value, topic = f.topic.value.trim(), sub = f.sub.value;
            const r = await store.aiCall(kind === 'reading' ? 'gen_reading' : 'gen_letter', { level, topic, kind: sub });
            if (kind === 'reading' && (!r.text || !(r.questions || []).length)) throw new Error('Az AI válasza hiányos volt, próbáld újra.');
            const subHu = { story: 'történet', dialogue: 'párbeszéd', article: 'cikk', formal: 'hivatalos', informal: 'baráti' }[sub];
            const it = await store.contentAdd({ kind, level, topic: [subHu, topic].filter(Boolean).join(' · '), title: r.title || 'AI feladat', data: r });
            toast('Kész! Megnyitom.');
            const m = moduleFromItem(it);
            location.hash = '#/m/' + m.id;
        } catch (ex) { msg.innerHTML = `<span class="text-danger">${esc(ex.message)}</span>`; btn.disabled = false; }
    });
}
