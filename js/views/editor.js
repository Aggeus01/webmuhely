// Tanari tartalomszerkeszto (#/editor): a tanar (es az admin) barmikor uj anyagot vehet fel barmelyik modulba:
// szolista, nyelvtani feladatsor, olvasmany kerdesekkel, hallasfeladat, levelfeladat, vizsgafeladat, reel, konyv.
// Minden a kozos bankba (content_items) kerul szint- es temacimkevel; a sajat teteleit szerkesztheti, torolheti.
// Az admin hagyja jova (vagy a Beallitasokban engedi, hogy a tanarok anyaga rogton megjelenjen).
import * as store from '../store.js';
import { esc, toast, levelBadge } from '../ui.js';
import { setAiContext } from '../ai.js';
import { modifyGate } from '../modify.js';
import { phoneticHu } from '../phonetic.js';
import { GENRES } from '../data/books/parse.js';
import { cover, scene, imageSvg, GENRE_SCENE, GENRE_COLOR, SCENE_PRESETS } from '../bookart.js';
import { parseQuestions, toAiItems, parseScript, parseWords, parseDrama } from '../teachercontent.js';

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
const EXAMS = ['LanguageCert', 'ECL', 'Origó', 'BME', 'Cambridge'];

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
export const EDIT_KINDS = {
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

const QHELP = `<div class="lp-ed-help">Soronként egy kérdés. <b>Feleletválasztós:</b> <code>Where does Tom live? | in Paris | *in London | in Rome</code> (* = helyes).
    <b>Kitöltős:</b> <code>She ___ to school every day. | =goes</code> (több jó válasz: <code>=goes / walks</code>).
    <b>Igaz/hamis:</b> <code>Tom has a dog. | hamis</code>. Magyarázat a végére: <code>| ? mert …</code></div>`;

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
        ${missing ? '<div class="lp-box small text-danger">A közös bank még nincs bekapcsolva: az adminnak le kell futtatnia a supabase/bank.sql és a supabase/tanari-tartalom.sql fájlt.</div>' : ''}
        <div class="lp-ed-kinds mb-3">${Object.entries(EDIT_KINDS).map(([k, t]) => `<a class="lp-ed-kind ${k === kind ? 'on' : ''}" href="#/editor/${k}"><i class="fa-solid ${t.icon}"></i><span>${t.name}</span></a>`).join('')}</div>
        <div id="lp_ed_form"></div>
        <div class="lp-section-title mt-4"><i class="fa-solid fa-folder-open"></i>Saját anyagaim (${mine.length})</div>
        <div id="lp_ed_mine"></div>
    </div>`;

    // ---------- sajat tetelek ----------
    const Mine = () => {
        const box = document.getElementById('lp_ed_mine');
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
            try { await store.contentRemove(b.dataset.del); mine = mine.filter(x => x.id !== b.dataset.del); Mine(); toast('Törölve.'); }
            catch (ex) { toast(ex.message, 4000); }
        }));
    };
    Mine();

    const formBox = document.getElementById('lp_ed_form');
    if (!kind) { formBox.innerHTML = '<div class="lp-box text-muted">Válaszd ki fent, milyen anyagot szeretnél felvenni.</div>'; return; }
    const d = item?.data || {};
    const r = d.r || {};
    const lv = item?.level || user.level || 'B1';
    const Lv = `<div class="col-6 col-sm-2"><label class="form-label small mb-1">Szint</label><select class="form-select" name="level">${LEVELS.map(l => `<option ${l === lv ? 'selected' : ''}>${l}</option>`).join('')}</select></div>`;
    const Title = (ph, val = item?.title || '') => `<div class="col-sm-6"><label class="form-label small mb-1">Cím</label><input class="form-control" name="title" required maxlength="140" placeholder="${esc(ph)}" value="${esc(val)}"></div>`;
    const Topic = (ph, val = item?.topic || '') => `<div class="col-sm-4"><label class="form-label small mb-1">Téma / címke</label><input class="form-control" name="topic" maxlength="80" placeholder="${esc(ph)}" value="${esc(val)}"></div>`;
    const TA = (name, label, rows, val, ph, extra = '') => `<div class="col-12"><label class="form-label small mb-1">${label}</label><textarea class="form-control lp-en" name="${name}" rows="${rows}" placeholder="${esc(ph)}">${esc(val || '')}</textarea>${extra}</div>`;
    let body = '';
    if (kind === 'words') {
        const topics = VOCAB_TOPICS.length ? `<div class="col-sm-4"><label class="form-label small mb-1">Téma</label><select class="form-select" name="topic">${VOCAB_TOPICS.map(t => `<option value="${esc(t.id)}" ${t.id === (d.topic || item?.topic) ? 'selected' : ''}>${esc((t.emoji || '') + ' ' + t.name)}</option>`).join('')}</select></div>` : Topic('pl. food, travel, munka');
        body = Title('pl. A konyhában', item?.title) + topics + Lv
            + TA('src', 'Szavak, soronként: angol | magyar | példamondat (nem kötelező) | kiejtés (nem kötelező, a gép kitalálja)', 10, (d.words || []).map(w => [w.en, w.hu, w.ex, w.ph].filter((x, i) => x || i < 2).join(' | ')).join('\n'), 'kitchen | konyha | I cook in the kitchen.\nfridge | hűtő | The milk is in the fridge.');
    } else if (kind === 'grammar') {
        body = Title('pl. Present Perfect – gyakorló', item?.title) + Topic('pl. igeidő, to/for') + Lv
            + TA('explain', 'Rövid magyarázat magyarul (nem kötelező, üres sor = új bekezdés)', 4, d.explain, 'A present perfect-et akkor használjuk, ha…', '')
            + TA('src', 'Feladatok', 10, d.src, 'I ___ (live) here since 2020. | =have lived / \'ve lived\nShe ___ to London last year. | went | *went | has gone', QHELP);
    } else if (kind === 'reading') {
        body = Title('pl. The lost key', item?.title) + Topic('pl. történet, utazás') + Lv
            + TA('text', 'A szöveg (angolul; üres sor = új bekezdés)', 12, d.text, 'Once upon a time…')
            + TA('src', 'Kérdések a szövegről', 6, d.src, 'Where did Anna find the key? | at home | *in the garden | at school', QHELP);
    } else if (kind === 'listening') {
        body = Title('pl. At the train station', item?.title) + Topic('pl. utazás, bolt') + Lv
            + `<div class="col-12"><label class="form-label small mb-1">Utasítás a diáknak (magyarul, nem kötelező)</label><input class="form-control" name="instr" maxlength="300" value="${esc(r.instructions_hu || '')}" placeholder="Hallgasd meg a párbeszédet, és válaszolj a kérdésekre."></div>`
            + TA('script', 'A felolvasandó szöveg, soronként: Név: mondat (a gép felolvassa, a nevek alapján női vagy férfi hangon)', 10, d.scriptSrc || (r.script || []).map(x => `${x.speaker}: ${x.line}`).join('\n'), 'Anna: Excuse me, when does the next train leave?\nMan: At half past ten, from platform 4.')
            + TA('src', 'Kérdések', 6, d.src, 'When does the train leave? | =10:30 / half past ten', QHELP);
    } else if (kind === 'letter') {
        body = Title('pl. Panaszlevél: hibás mosógép', item?.title) + Topic('pl. hivatalos, panasz') + Lv
            + TA('task_hu', 'A feladat magyarul (mit írjon, milyen pontokat)', 4, d.task_hu, 'Írj panaszlevelet egy webáruháznak… Térj ki: mit vettél, mi a hiba, mit kérsz.')
            + TA('task_en', 'A feladat angolul (vizsgaszerűen, nem kötelező)', 3, d.task_en, 'You bought a washing machine online…')
            + `<div class="col-6 col-sm-3"><label class="form-label small mb-1">Minimum szó</label><input class="form-control" type="number" name="min" min="20" max="500" value="${esc(d.min || 120)}"></div>
               <div class="col-6 col-sm-3"><label class="form-label small mb-1">Maximum szó</label><input class="form-control" type="number" name="max" min="30" max="800" value="${esc(d.max || 180)}"></div>`
            + TA('phrases', 'Hasznos kifejezések, soronként', 4, (d.phrases || []).join('\n'), 'I am writing to complain about…\nI would be grateful if you could…')
            + TA('model', 'Mintalevél (angolul)', 8, d.model, 'Dear Sir or Madam,\n…');
    } else if (kind === 'exam') {
        const ex = d.exam || 'ECL', sk = d.skill || 'reading';
        body = Title('pl. Reading – Part 2', item?.title)
            + `<div class="col-6 col-sm-2"><label class="form-label small mb-1">Vizsga</label><select class="form-select" name="exam">${EXAMS.map(e => `<option ${e === ex ? 'selected' : ''}>${e}</option>`).join('')}</select></div>
               <div class="col-6 col-sm-2"><label class="form-label small mb-1">Készség</label><select class="form-select" name="skill"><option value="reading" ${sk === 'reading' ? 'selected' : ''}>Olvasás</option><option value="use" ${sk === 'use' ? 'selected' : ''}>Nyelvhelyesség</option></select></div>` + Lv
            + `<div class="col-12"><label class="form-label small mb-1">Utasítás (ahogy a vizsgán)</label><input class="form-control" name="instr" maxlength="300" value="${esc(r.instructions_hu || '')}" placeholder="Olvasd el a szöveget, és válaszd ki a helyes választ."></div>`
            + TA('text', 'A szöveg (olvasásnál; nyelvhelyességnél üresen hagyható)', 10, r.text, '')
            + TA('src', 'Feladatok', 8, d.src, '', QHELP);
    } else if (kind === 'reel') {
        const t = d.type || 'drama';
        body = Title('pl. The fake millionaire', item?.title) + `<div class="col-6 col-sm-4"><label class="form-label small mb-1">Fajta</label><select class="form-select" name="rtype">
                <option value="drama" ${t === 'drama' ? 'selected' : ''}>🎭 Történet csavarral</option><option value="mistakes" ${t === 'mistakes' ? 'selected' : ''}>🇭🇺 Magyar hibák</option>
                <option value="word" ${t === 'word' ? 'selected' : ''}>💡 A nap szava</option><option value="idiom" ${t === 'idiom' ? 'selected' : ''}>🗣️ Kifejezés</option></select></div>` + Lv
            + `<div class="col-12 lp-ed-r lp-ed-r-drama"><label class="form-label small mb-1">Felvezetés magyarul (egy mondat, ami kíváncsivá tesz)</label><input class="form-control" name="hook" maxlength="200" value="${esc(d.hook || '')}" placeholder="Kinevették a szegényes ruhájú férfit… nagy hiba volt."></div>`
            + `<div class="col-12 lp-ed-r lp-ed-r-drama"><label class="form-label small mb-1">Forgatókönyv: <code>## Helyszín</code> új jelenet, <code>Név: mondat</code>, <code>Narrator: …</code> narráció</label><textarea class="form-control lp-en" name="dsrc" rows="10" placeholder="## 🚗 Autószalon&#10;Narrator: An old man walks into a car showroom.&#10;Sam: I'd like to look at the red car.&#10;Seller: That car is very expensive, sir.">${esc(t === 'drama' ? d.src || '' : '')}</textarea></div>`
            + `<div class="col-12 lp-ed-r lp-ed-r-drama"><label class="form-label small mb-1">A csavar (angolul, a végén a narrátor mondja)</label><input class="form-control lp-en" name="twist" maxlength="400" value="${esc(d.twist || '')}"></div>`
            + `<div class="col-12 lp-ed-r lp-ed-r-drama"><label class="form-label small mb-1">Záró kérdés (feleletválasztós sor)</label><input class="form-control lp-en" name="quiz" maxlength="300" value="${esc(d.quizSrc || '')}" placeholder="Who is Sam? | a poor man | *the owner | a seller"></div>`
            + `<div class="col-12 lp-ed-r lp-ed-r-mistakes"><label class="form-label small mb-1">Hibák, soronként: rossz | jó | miért (magyarul)</label><textarea class="form-control lp-en" name="msrc" rows="6" placeholder="I am agree. | I agree. | Az agree ige, nem kell elé am.">${esc(t === 'mistakes' ? d.src || '' : '')}</textarea></div>`
            + `<div class="col-sm-4 lp-ed-r lp-ed-r-word"><label class="form-label small mb-1">Szó / kifejezés</label><input class="form-control lp-en" name="word" maxlength="80" value="${esc(d.word || '')}"></div>
               <div class="col-sm-4 lp-ed-r lp-ed-r-word"><label class="form-label small mb-1">Jelentés</label><input class="form-control" name="hu" maxlength="120" value="${esc(d.hu || '')}"></div>
               <div class="col-sm-4 lp-ed-r lp-ed-r-word"><label class="form-label small mb-1">Kiejtés (nem kötelező)</label><input class="form-control" name="ph" maxlength="80" value="${esc(d.ph || '')}"></div>
               <div class="col-12 lp-ed-r lp-ed-r-word"><label class="form-label small mb-1">Példamondatok, soronként</label><textarea class="form-control lp-en" name="ex" rows="3">${esc(d.ex || '')}</textarea></div>
               <div class="col-12 lp-ed-r lp-ed-r-word"><label class="form-label small mb-1">Tipp (magyarul, nem kötelező)</label><input class="form-control" name="note" maxlength="200" value="${esc(d.note || '')}"></div>`
            + `<div class="col-12 lp-ed-r lp-ed-r-drama lp-ed-r-mistakes lp-ed-r-word"><label class="form-label small mb-1">Szavak (nem kötelező), soronként: angol | magyar</label><textarea class="form-control lp-en" name="vocab" rows="3">${esc(d.vocab || '')}</textarea></div>`;
    } else if (kind === 'book') {
        const g = d.genre || 'adventure';
        body = Title('pl. The Secret of the Old Mill', item?.title)
            + `<div class="col-6 col-sm-3"><label class="form-label small mb-1">Műfaj</label><select class="form-select" name="genre">${Object.entries(GENRES).map(([k, [n]]) => `<option value="${k}" ${k === g ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select></div>` + Lv
            + `<div class="col-12"><label class="form-label small mb-1">Fülszöveg (magyarul)</label><input class="form-control" name="blurb" maxlength="300" value="${esc(d.blurb || '')}"></div>`
            + TA('src', 'A könyv szövege: <code># Fejezetcím</code> új fejezet, <code>---</code> oldal vége, <code>? Kérdés | rossz | *jó | rossz</code> kérdés az oldal végén', 16, d.src, '# Chapter 1. The letter\nIt was a cold morning…\n? Who wrote the letter? | Tom | *his aunt | the teacher\n---')
            + TA('vocab', 'Szavak (nem kötelező), soronként: angol|magyar|KIEJTÉS', 3, d.vocab, 'mill|malom|MIL')
            + `<div class="col-12"><div class="lp-section-title mt-2"><i class="fa-solid fa-image"></i>Borító</div>
                <div class="lp-ed-cover"><div class="lp-ed-cover-prev lp-cover-sm" id="lp_ed_cv"></div>
                <div class="flex-grow-1">
                    <div class="small text-muted mb-2">A gép a cím, a műfaj és a választott jelenet alapján magától rajzol borítót. Választhatsz másik jelenetet, színt, vagy feltölthetsz saját képet.</div>
                    <label class="form-label small mb-1">Jelenet a borítón</label>
                    <select class="form-select mb-2" name="cv_scene">${SceneOpts()}</select>
                    <input class="form-control mb-2 lp-en" name="cv_custom" placeholder="saját kulcsszavak, pl. night castle moon dragon" style="display:none">
                    <div class="d-flex flex-wrap gap-3 align-items-center mb-2">
                        <label class="small d-flex align-items-center gap-1">Háttér <input type="color" name="cv_bg" class="form-control form-control-color p-1"></label>
                        <label class="small d-flex align-items-center gap-1">Kiemelés <input type="color" name="cv_ac" class="form-control form-control-color p-1"></label>
                        <button type="button" class="btn btn-sm btn-light" id="lp_ed_cv_reset">Műfaj színei</button></div>
                    <div class="d-flex flex-wrap gap-2 align-items-center">
                        <label class="btn btn-sm btn-outline-secondary mb-0"><i class="fa-solid fa-upload me-1"></i>Saját borítókép<input type="file" accept="image/*" id="lp_ed_cv_file" hidden></label>
                        <label class="small d-flex align-items-center gap-1" id="lp_ed_cv_tw"><input type="checkbox" name="cv_title"> a címet ráírja a képre</label>
                        <button type="button" class="btn btn-sm btn-light text-danger" id="lp_ed_cv_del"><i class="fa-solid fa-xmark me-1"></i>Saját kép törlése</button></div>
                    <div class="small text-muted mt-1">Álló kép a legjobb (2:3, pl. 800×1200). A gép kicsinyíti.</div>
                </div></div></div>
              <div class="col-12"><div class="lp-section-title mt-2"><i class="fa-solid fa-images"></i>Fejezetképek</div>
                <div class="small text-muted mb-2">Minden fejezet elején egy kép áll. Alapból a műfaj jelenete, de fejezetenként választhatsz másikat vagy feltölthetsz sajátot (fekvő, 16:9).</div>
                <div id="lp_ed_chs"></div></div>`;
    }

    formBox.innerHTML = `<div class="lp-box">
        <h3 class="mb-1"><i class="fa-solid ${EDIT_KINDS[kind].icon} me-2 text-danger"></i>${item ? 'Szerkesztés' : 'Új'}: ${EDIT_KINDS[kind].name}</h3>
        <div class="small text-muted mb-2">Itt jelenik meg: ${EDIT_KINDS[kind].where}</div>
        <form class="row g-2" id="lp_ed_f">${body}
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
    const Save = async () => {
        const msg = document.getElementById('lp_ed_msg');
        msg.innerHTML = '';
        let row;
        try { row = Build(kind, f); } catch (ex) { msg.innerHTML = `<span class="text-danger">${esc(ex.message)}</span>`; throw ex; }
        try {
            const saved = item ? await store.contentSave(item.id, row) : await store.contentAdd(row);
            toast(saved?.status === 'approved' ? 'Elmentve, mindenki látja. ✓' : 'Elmentve. A diákok az admin jóváhagyása után látják.');
            location.hash = `#/editor/${kind}/${saved?.id || item?.id || ''}`.replace(/\/$/, '');
            if (item) viewEditor(main, kind, item.id);
        } catch (ex) {
            const t = /check constraint|kind_check/i.test(ex.message) ? 'Ehhez a típushoz az adminnak le kell futtatnia a supabase/tanari-tartalom.sql fájlt.' : ex.message;
            msg.innerHTML = `<span class="text-danger">${esc(t)}</span>`;
            if (!item) store.logFail('tartalom', 'Új anyag mentése nem sikerült', (row.title || '') + ' (' + EDIT_KINDS[kind].name + ')', t);
            throw new Error(t);
        }
    };
    const gate = item ? modifyGate(formBox.querySelector('.lp-box'), { resource: 'content:' + item.id, label: `${EDIT_KINDS[kind].name}: ${item.title || ''}`, onSave: Save, onCancel: () => viewEditor(main, kind, item.id) }) : null;
    f.addEventListener('submit', async e => {
        e.preventDefault();
        if (gate) { gate.save(); return; }
        const btn = f.querySelector('button.btn-lp');
        if (btn) btn.disabled = true;
        try { await Save(); } catch (ex) { /* a hiba kiirva */ }
        if (btn) btn.disabled = false;
    });
}

// ---------- konyv: borito es fejezetkepek ----------
const SceneOpts = (sel = '') => `<option value="">Műfaj szerint (automatikus)</option>${SCENE_PRESETS.map(([n, v]) => `<option value="${esc(v)}" ${v === sel ? 'selected' : ''}>${esc(n)}</option>`).join('')}<option value="__custom">Saját kulcsszavak…</option>`;
const Chapters = src => [...new Set(String(src || '').split('\n').filter(l => l.startsWith('# ')).map(l => l.slice(2).trim()).filter(Boolean))];
const Hex = c => /^#[0-9a-f]{6}$/i.test(c || '') ? c : null;

// kep -> kicsinyitett JPEG data URL (a kozos bankba igy kerul)
function Shrink(file, w, h, q = 0.78) {
    return new Promise((res, rej) => {
        if (!file || !/^image\//.test(file.type)) return rej(new Error('Ez nem kép.'));
        if (file.size > 15e6) return rej(new Error('A kép túl nagy (max. 15 MB).'));
        const url = URL.createObjectURL(file), img = new Image();
        img.onload = () => {
            const c = document.createElement('canvas'); c.width = w; c.height = h;
            const g = c.getContext('2d'), k = Math.max(w / img.width, h / img.height);
            const sw = w / k, sh = h / k;
            g.fillStyle = '#fff'; g.fillRect(0, 0, w, h);
            g.drawImage(img, (img.width - sw) / 2, (img.height - sh) / 2, sw, sh, 0, 0, w, h);
            URL.revokeObjectURL(url); res(c.toDataURL('image/jpeg', q));
        };
        img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('A képet nem sikerült beolvasni.')); };
        img.src = url;
    });
}

function BookArt(f, item) {
    const d = item?.data || {}, m = d.meta?.art || {};
    const A = f._art = { cover: m.cover || '', colors: m.colors || null, img: m.img || '', imgTitle: !!m.imgTitle, ch: { ...(d.art?.ch || {}) }, chImg: { ...(d.art?.chImg || {}) } };
    const prev = document.getElementById('lp_ed_cv'), chBox = document.getElementById('lp_ed_chs');
    const Book = () => ({ id: item?.id || 'new', title: f.title.value.trim() || 'Your Book Title', genre: f.genre.value, level: f.level.value });
    const isPreset = v => SCENE_PRESETS.some(p => p[1] === v);
    // kezdo allapot
    f.cv_scene.value = !A.cover ? '' : isPreset(A.cover) ? A.cover : '__custom';
    if (f.cv_scene.value === '__custom') { f.cv_custom.style.display = ''; f.cv_custom.value = A.cover; }
    f.cv_title.checked = A.imgTitle;
    const Colors = () => { const [bg, ac] = A.colors || GENRE_COLOR[f.genre.value] || ['#23303f', '#f4d27a']; f.cv_bg.value = bg; f.cv_ac.value = ac; };
    const Cover = () => {
        prev.innerHTML = cover(Book(), A);
        document.getElementById('lp_ed_cv_del').style.display = A.img ? '' : 'none';
        document.getElementById('lp_ed_cv_tw').style.display = A.img ? '' : 'none';
        f.querySelectorAll('[name=cv_bg],[name=cv_ac],#lp_ed_cv_reset,[name=cv_scene]').forEach(x => { x.disabled = !!A.img; });
    };
    const Chs = () => {
        const list = Chapters(f.src.value), g = f.genre.value;
        if (!list.length) { chBox.innerHTML = '<div class="small text-muted">Írj legalább egy <code># Fejezetcím</code> sort a szövegbe, és itt megjelennek a fejezetek.</div>'; return; }
        chBox.innerHTML = list.map((c, i) => { const v = A.ch[c] || ''; return `<div class="lp-ed-ch" data-ch="${esc(c)}">
            <div class="lp-ed-ch-img">${A.chImg[c] ? imageSvg(A.chImg[c], 800, 450, c) : scene(v || GENRE_SCENE[g] || 'day hills', { seed: Book().id + c, label: c })}</div>
            <div class="flex-grow-1"><div class="fw-bold small mb-1">${i + 1}. ${esc(c)}</div>
                <select class="form-select form-select-sm mb-1" data-chs ${A.chImg[c] ? 'disabled' : ''}>${SceneOpts(v).replace('<option value="__custom">Saját kulcsszavak…</option>', v && !isPreset(v) ? `<option value="${esc(v)}" selected>${esc(v)}</option>` : '')}</select>
                <label class="btn btn-sm btn-outline-secondary mb-0"><i class="fa-solid fa-upload me-1"></i>Saját kép<input type="file" accept="image/*" data-chf hidden></label>
                ${A.chImg[c] ? '<button type="button" class="btn btn-sm btn-light text-danger" data-chx><i class="fa-solid fa-xmark me-1"></i>Kép törlése</button>' : ''}</div></div>`; }).join('');
        chBox.querySelectorAll('.lp-ed-ch').forEach(row => {
            const c = row.dataset.ch;
            row.querySelector('[data-chs]').addEventListener('change', e => { if (e.target.value) A.ch[c] = e.target.value; else delete A.ch[c]; Chs(); });
            row.querySelector('[data-chf]').addEventListener('change', async e => { try { A.chImg[c] = await Shrink(e.target.files[0], 800, 450, 0.72); Chs(); } catch (ex) { toast(ex.message, 4000); } });
            row.querySelector('[data-chx]')?.addEventListener('click', () => { delete A.chImg[c]; Chs(); });
        });
    };
    let t = 0;
    f.title.addEventListener('input', () => { clearTimeout(t); t = setTimeout(Cover, 250); });
    f.level.addEventListener('change', Cover);
    f.genre.addEventListener('change', () => { if (!A.colors) Colors(); Cover(); Chs(); });
    f.cv_scene.addEventListener('change', () => {
        const v = f.cv_scene.value; f.cv_custom.style.display = v === '__custom' ? '' : 'none';
        A.cover = v === '__custom' ? f.cv_custom.value.trim().toLowerCase() : v; Cover();
    });
    f.cv_custom.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => { A.cover = f.cv_custom.value.trim().toLowerCase(); Cover(); }, 300); });
    const SetCol = () => { const bg = Hex(f.cv_bg.value), ac = Hex(f.cv_ac.value); if (bg && ac) A.colors = [bg, ac]; Cover(); };
    f.cv_bg.addEventListener('input', SetCol); f.cv_ac.addEventListener('input', SetCol);
    document.getElementById('lp_ed_cv_reset').addEventListener('click', () => { A.colors = null; Colors(); Cover(); });
    document.getElementById('lp_ed_cv_file').addEventListener('change', async e => { try { A.img = await Shrink(e.target.files[0], 400, 600, 0.8); Cover(); } catch (ex) { toast(ex.message, 4000); } e.target.value = ''; });
    document.getElementById('lp_ed_cv_del').addEventListener('click', () => { A.img = ''; Cover(); });
    f.cv_title.addEventListener('change', () => { A.imgTitle = f.cv_title.checked; Cover(); });
    f.src.addEventListener('input', () => { clearTimeout(f._cht); f._cht = setTimeout(Chs, 600); });
    Colors(); Cover(); Chs();
}

// urlap -> bank sor
function Need(v, what) { if (!String(v || '').trim()) throw new Error(`Hiányzik: ${what}.`); return String(v).trim(); }
function Qs(src, min = 1) {
    const { items, errors } = parseQuestions(src);
    if (errors.length) throw new Error(errors.slice(0, 3).join(' · '));
    if (items.length < min) throw new Error(`Legalább ${min} kérdés kell.`);
    return items;
}
function Build(kind, f) {
    const level = f.level.value, title = Need(f.title.value, 'a cím');
    const topic = f.topic ? f.topic.value.trim() : '';
    if (kind === 'words') {
        const words = parseWords(f.src.value).map(w => ({ ...w, ph: w.ph || phoneticHu(w.en).phon }));
        if (!words.length) throw new Error('Írj legalább egy szót: angol | magyar.');
        const bad = words.find(w => !w.hu); if (bad) throw new Error(`Hiányzik a jelentés: ${bad.en}`);
        return { kind: 'words', level, title, topic, data: { topic, words } };
    }
    if (kind === 'grammar') {
        const items = Qs(f.src.value, 2);
        return { kind: 'grammar', level, title, topic, data: { explain: f.explain.value.trim(), items, src: f.src.value } };
    }
    if (kind === 'reading') {
        const text = Need(f.text.value, 'a szöveg');
        const qs = Qs(f.src.value, 1).filter(q => q.type !== 'gap');
        const words = (text.match(/[A-Za-z'’-]+/g) || []).length;
        return { kind: 'reading', level, title, topic, data: { title, sub_hu: `Tanári olvasmány · kb. ${Math.round(words / 10) * 10} szó`, text,
            questions: toAiItems(qs).map(q => ({ q: q.q, options: q.options, answer_index: q.answer_index, explain_hu: q.explain_hu })), src: f.src.value } };
    }
    if (kind === 'listening') {
        const script = parseScript(f.script.value);
        if (script.length < 2) throw new Error('Írj legalább két sort a felolvasandó szövegbe (Név: mondat).');
        const items = toAiItems(Qs(f.src.value, 1));
        return { kind: 'exam_part', level, title, topic: `Tanári · listening${topic ? ' · ' + topic : ''}`,
            data: { exam: 'Tanári', skill: 'listening', r: { title, instructions_hu: f.instr.value.trim(), text: '', script, items }, scriptSrc: f.script.value, src: f.src.value } };
    }
    if (kind === 'letter') {
        const min = Math.max(20, Number(f.min.value) || 120), max = Math.max(min + 10, Number(f.max.value) || 180);
        return { kind: 'letter', level, title, topic, data: { title, task_hu: Need(f.task_hu.value, 'a feladat magyarul'), task_en: f.task_en.value.trim(), min, max,
            phrases: f.phrases.value.split('\n').map(x => x.trim()).filter(Boolean), model: f.model.value.trim() } };
    }
    if (kind === 'exam') {
        const exam = f.exam.value, skill = f.skill.value;
        const items = toAiItems(Qs(f.src.value, 1));
        if (skill === 'reading') Need(f.text.value, 'az olvasandó szöveg');
        return { kind: 'exam_part', level, title, topic: `${exam} · ${skill}`, data: { exam, skill, r: { title, instructions_hu: f.instr.value.trim(), text: f.text.value.trim(), script: [], items }, src: f.src.value } };
    }
    if (kind === 'reel') {
        const t = f.rtype.value, vocab = f.vocab.value.trim();
        const bgs = [['#1b1f3b', '#7a1f3d'], ['#0f2027', '#2c5364'], ['#2b1d0e', '#a8552b'], ['#1d2b1f', '#3f7a4a'], ['#30113d', '#8a3a8f']];
        const bg = bgs[Math.floor(Math.random() * bgs.length)];
        if (t === 'drama') {
            const p = parseDrama(f.dsrc.value);
            if (!p.scenes.length || p.scenes.reduce((a, s) => a + s.lines.length, 0) < 2) throw new Error('A forgatókönyvbe írj legalább két sort.');
            let quiz = null;
            if (f.quiz.value.trim()) { const q = Qs(f.quiz.value, 1)[0]; if (q.type !== 'mc') throw new Error('A záró kérdés feleletválasztós legyen (* = helyes).'); quiz = { q: q.q, o: q.o, a: q.a }; }
            return { kind: 'reel', level, title, topic: 'történet', data: { type: 'drama', hook: f.hook.value.trim(), src: f.dsrc.value, twist: Need(f.twist.value, 'a csavar'), quiz, quizSrc: f.quiz.value.trim(), vocab, bg } };
        }
        if (t === 'mistakes') {
            const rows = f.msrc.value.split('\n').map(l => l.split('|').map(x => x.trim())).filter(x => x[0] && x[1]);
            if (!rows.length) throw new Error('Írj legalább egy sort: rossz | jó | miért.');
            return { kind: 'reel', level, title, topic: 'magyar hibák', data: { type: 'mistakes', src: f.msrc.value, vocab, bg } };
        }
        const word = Need(f.word.value, 'a szó'), hu = Need(f.hu.value, 'a jelentés');
        return { kind: 'reel', level, title, topic: t === 'idiom' ? 'kifejezés' : 'a nap szava', data: { type: t, word, hu, ph: f.ph.value.trim() || phoneticHu(word).phon, ex: f.ex.value, note: f.note.value.trim(), vocab, bg } };
    }
    if (kind === 'book') {
        const src = Need(f.src.value, 'a könyv szövege');
        if (!/^# /m.test(src)) throw new Error('Kezdd az első fejezetet így: # Fejezetcím');
        const words = (src.replace(/^[#?].*$/gm, '').match(/[A-Za-z'’-]+/g) || []).length;
        const pages = Math.max(1, (src.match(/^---$/gm) || []).length);
        const genre = f.genre.value, blurb = f.blurb.value.trim();
        const A = f._art || {}, chs = Chapters(src);
        const ch = {}, chImg = {};
        chs.forEach(c => { if (A.ch?.[c]) ch[c] = A.ch[c]; if (A.chImg?.[c]) chImg[c] = A.chImg[c]; });
        const art = { cover: A.cover || '', colors: A.colors || null, img: A.img || '', imgTitle: !!A.imgTitle };
        if (JSON.stringify({ art, ch, chImg }).length > 3_500_000) throw new Error('A feltöltött képek együtt túl nagyok. Törölj néhány fejezetképet.');
        return { kind: 'book', level, title, topic: GENRES[genre]?.[0] || genre, data: { genre, blurb, vocab: f.vocab.value.trim(), src, teacher: true, art: { ch, chImg }, meta: { genre, blurb, total: 1, done: 1, words, pages, art } } };
    }
    throw new Error('Ismeretlen típus.');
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
