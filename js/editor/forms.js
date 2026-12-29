// Tartalomszerkeszto: az urlap mezoi, anyagtipusonkent egy fuggveny.
import { esc } from '../ui.js';
import { GENRES } from '../data/books/parse.js';
import { SceneOpts } from './book.js';

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
const EXAMS = ['LanguageCert', 'ECL', 'Origó', 'BME', 'Cambridge'];

const QHELP = `<div class="lp-ed-help">Soronként egy kérdés. <b>Feleletválasztós:</b> <code>Where does Tom live? | in Paris | *in London | in Rome</code> (* = helyes).
    <b>Kitöltős:</b> <code>She ___ to school every day. | =goes</code> (több jó válasz: <code>=goes / walks</code>).
    <b>Igaz/hamis:</b> <code>Tom has a dog. | hamis</code>. Magyarázat a végére: <code>| ? mert …</code></div>`;

const Level = (lv) => `<div class="col-6 col-sm-2"><label class="form-label small mb-1">Szint</label><select class="form-select" name="level">${LEVELS.map(l => `<option ${l === lv ? 'selected' : ''}>${l}</option>`).join('')}</select></div>`;
const Title = (ph, val = '') => `<div class="col-sm-6"><label class="form-label small mb-1">Cím</label><input class="form-control" name="title" required maxlength="140" placeholder="${esc(ph)}" value="${esc(val)}"></div>`;
const Topic = (ph, val = '') => `<div class="col-sm-4"><label class="form-label small mb-1">Téma / címke</label><input class="form-control" name="topic" maxlength="80" placeholder="${esc(ph)}" value="${esc(val)}"></div>`;
const TA = (name, label, rows, val, ph, extra = '') => `<div class="col-12"><label class="form-label small mb-1">${label}</label><textarea class="form-control lp-en" name="${name}" rows="${rows}" placeholder="${esc(ph)}">${esc(val || '')}</textarea>${extra}</div>`;

// item = a szerkesztett anyag (ujnal nincs), d = az adatai, r = a feladatsora, lv = szint, topics = a tematikus szotar temai
const FIELDS = {
    words({ item, d, lv, topics }) {
        const topicField = topics.length ? `<div class="col-sm-4"><label class="form-label small mb-1">Téma</label><select class="form-select" name="topic">${topics.map(t => `<option value="${esc(t.id)}" ${t.id === (d.topic || item?.topic) ? 'selected' : ''}>${esc((t.emoji || '') + ' ' + t.name)}</option>`).join('')}</select></div>` : Topic('pl. food, travel, munka', item?.topic || '');
        return Title('pl. A konyhában', item?.title) + topicField + Level(lv)
            + TA('src', 'Szavak, soronként: angol | magyar | példamondat (nem kötelező) | kiejtés (nem kötelező, a gép kitalálja)', 10, (d.words || []).map(w => [w.en, w.hu, w.ex, w.ph].filter((x, i) => x || i < 2).join(' | ')).join('\n'), 'kitchen | konyha | I cook in the kitchen.\nfridge | hűtő | The milk is in the fridge.');
    },
    grammar({ item, d, lv }) {
        return Title('pl. Present Perfect – gyakorló', item?.title) + Topic('pl. igeidő, to/for', item?.topic || '') + Level(lv)
            + TA('explain', 'Rövid magyarázat magyarul (nem kötelező, üres sor = új bekezdés)', 4, d.explain, 'A present perfect-et akkor használjuk, ha…', '')
            + TA('src', 'Feladatok', 10, d.src, 'I ___ (live) here since 2020. | =have lived / \'ve lived\nShe ___ to London last year. | went | *went | has gone', QHELP);
    },
    reading({ item, d, lv }) {
        return Title('pl. The lost key', item?.title) + Topic('pl. történet, utazás', item?.topic || '') + Level(lv)
            + TA('text', 'A szöveg (angolul; üres sor = új bekezdés)', 12, d.text, 'Once upon a time…')
            + TA('src', 'Kérdések a szövegről', 6, d.src, 'Where did Anna find the key? | at home | *in the garden | at school', QHELP);
    },
    listening({ item, d, r, lv }) {
        return Title('pl. At the train station', item?.title) + Topic('pl. utazás, bolt', item?.topic || '') + Level(lv)
            + `<div class="col-12"><label class="form-label small mb-1">Utasítás a diáknak (magyarul, nem kötelező)</label><input class="form-control" name="instr" maxlength="300" value="${esc(r.instructions_hu || '')}" placeholder="Hallgasd meg a párbeszédet, és válaszolj a kérdésekre."></div>`
            + TA('script', 'A felolvasandó szöveg, soronként: Név: mondat (a gép felolvassa, a nevek alapján női vagy férfi hangon)', 10, d.scriptSrc || (r.script || []).map(x => `${x.speaker}: ${x.line}`).join('\n'), 'Anna: Excuse me, when does the next train leave?\nMan: At half past ten, from platform 4.')
            + TA('src', 'Kérdések', 6, d.src, 'When does the train leave? | =10:30 / half past ten', QHELP);
    },
    letter({ item, d, lv }) {
        return Title('pl. Panaszlevél: hibás mosógép', item?.title) + Topic('pl. hivatalos, panasz', item?.topic || '') + Level(lv)
            + TA('task_hu', 'A feladat magyarul (mit írjon, milyen pontokat)', 4, d.task_hu, 'Írj panaszlevelet egy webáruháznak… Térj ki: mit vettél, mi a hiba, mit kérsz.')
            + TA('task_en', 'A feladat angolul (vizsgaszerűen, nem kötelező)', 3, d.task_en, 'You bought a washing machine online…')
            + `<div class="col-6 col-sm-3"><label class="form-label small mb-1">Minimum szó</label><input class="form-control" type="number" name="min" min="20" max="500" value="${esc(d.min || 120)}"></div>
               <div class="col-6 col-sm-3"><label class="form-label small mb-1">Maximum szó</label><input class="form-control" type="number" name="max" min="30" max="800" value="${esc(d.max || 180)}"></div>`
            + TA('phrases', 'Hasznos kifejezések, soronként', 4, (d.phrases || []).join('\n'), 'I am writing to complain about…\nI would be grateful if you could…')
            + TA('model', 'Mintalevél (angolul)', 8, d.model, 'Dear Sir or Madam,\n…');
    },
    exam({ item, d, r, lv }) {
        const ex = d.exam || 'ECL', sk = d.skill || 'reading';
        return Title('pl. Reading – Part 2', item?.title)
            + `<div class="col-6 col-sm-2"><label class="form-label small mb-1">Vizsga</label><select class="form-select" name="exam">${EXAMS.map(e => `<option ${e === ex ? 'selected' : ''}>${e}</option>`).join('')}</select></div>
               <div class="col-6 col-sm-2"><label class="form-label small mb-1">Készség</label><select class="form-select" name="skill"><option value="reading" ${sk === 'reading' ? 'selected' : ''}>Olvasás</option><option value="use" ${sk === 'use' ? 'selected' : ''}>Nyelvhelyesség</option></select></div>` + Level(lv)
            + `<div class="col-12"><label class="form-label small mb-1">Utasítás (ahogy a vizsgán)</label><input class="form-control" name="instr" maxlength="300" value="${esc(r.instructions_hu || '')}" placeholder="Olvasd el a szöveget, és válaszd ki a helyes választ."></div>`
            + TA('text', 'A szöveg (olvasásnál; nyelvhelyességnél üresen hagyható)', 10, r.text, '')
            + TA('src', 'Feladatok', 8, d.src, '', QHELP);
    },
    reel({ item, d, lv }) {
        const t = d.type || 'drama';
        return Title('pl. The fake millionaire', item?.title) + `<div class="col-6 col-sm-4"><label class="form-label small mb-1">Fajta</label><select class="form-select" name="rtype">
                <option value="drama" ${t === 'drama' ? 'selected' : ''}>🎭 Történet csavarral</option><option value="mistakes" ${t === 'mistakes' ? 'selected' : ''}>🇭🇺 Magyar hibák</option>
                <option value="word" ${t === 'word' ? 'selected' : ''}>💡 A nap szava</option><option value="idiom" ${t === 'idiom' ? 'selected' : ''}>🗣️ Kifejezés</option></select></div>` + Level(lv)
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
    },
    book({ item, d, lv }) {
        const g = d.genre || 'adventure';
        return Title('pl. The Secret of the Old Mill', item?.title)
            + `<div class="col-6 col-sm-3"><label class="form-label small mb-1">Műfaj</label><select class="form-select" name="genre">${Object.entries(GENRES).map(([k, [n]]) => `<option value="${k}" ${k === g ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select></div>` + Level(lv)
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
    },
};

export function formFields(kind, item, userLevel, topics) {
    const d = item?.data || {};
    return FIELDS[kind]({ item, d, r: d.r || {}, lv: item?.level || userLevel || 'B1', topics });
}
