// Fotóból szókártya: a tanuló lefotóz valamit (étlap, utcatábla, a hűtő tartalma, egy könyvoldal),
// az AI kiválasztja a hasznos angol szavakat, ezek egy kattintással a szótárfüzetbe kerülnek, és jön 5 gyors feladat is.
// A kép a böngészőben kisebbre méreteződik (max 1024 px, JPEG), és nem mentjük el sehova.
import * as store from '../store.js';
import { esc, toast, levelBadge } from '../ui.js';
import { setAiContext } from '../ai.js';
import { phoneticHu } from '../phonetic.js';
import { say } from '../voice.js';
import { logActivity } from '../activity.js';

const MAX = 1024;

function Shrink(file) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
            const k = Math.min(1, MAX / Math.max(img.width, img.height));
            const c = document.createElement('canvas');
            c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
            c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
            URL.revokeObjectURL(img.src);
            const url = c.toDataURL('image/jpeg', 0.82);
            resolve({ url, data: url.split(',')[1], mime: 'image/jpeg' });
        };
        img.onerror = () => reject(new Error('Ezt a képet nem tudom megnyitni. Próbáld JPG vagy PNG formátumban.'));
        img.src = URL.createObjectURL(file);
    });
}

export async function viewPhoto(main) {
    setAiContext('Fotóból szókártya');
    const user = store.currentUser();
    const level = user.level || 'A2';
    let pic = null;
    main.innerHTML = `<div class="lp-page" style="max-width:860px">
        <div class="lp-section-title"><i class="fa-solid fa-camera"></i>Fotóból szókártya</div>
        <p class="text-muted">Fotózz le bármit: étlapot, utcatáblát, a konyhádat, egy termék dobozát vagy egy angol szöveget. Az AI kiválasztja belőle a ${levelBadge(level)} szintednek hasznos szavakat, kiejtéssel és példamondattal, és egy kattintással a szótárfüzetedbe kerülnek. A képet nem mentjük el.</p>
        <div class="lp-box">
            <label class="lp-photo-drop" id="lp_ph_drop">
                <input type="file" accept="image/*" capture="environment" id="lp_ph_file" hidden>
                <div id="lp_ph_prev"><i class="fa-solid fa-camera fa-2x mb-2"></i><div><b>Fotó készítése vagy kép választása</b></div><div class="small text-muted">telefonon a kamera nyílik meg</div></div>
            </label>
            <div class="d-flex flex-wrap gap-2 mt-2 align-items-center">
                <button class="btn btn-lp" id="lp_ph_go" disabled><i class="fa-solid fa-wand-magic-sparkles me-1"></i>Szavak kigyűjtése</button>
                <span class="small" id="lp_ph_msg"></span>
            </div>
        </div>
        <div id="lp_ph_res"></div>
    </div>`;
    const file = document.getElementById('lp_ph_file'), go = document.getElementById('lp_ph_go'), msg = document.getElementById('lp_ph_msg');
    file.addEventListener('change', async () => {
        const f = file.files && file.files[0];
        if (!f) return;
        try {
            pic = await Shrink(f);
            document.getElementById('lp_ph_prev').innerHTML = `<img src="${pic.url}" alt="A választott kép" class="lp-photo-img"><div class="small text-muted mt-1">Másik képhez kattints ide</div>`;
            go.disabled = false; msg.textContent = '';
        } catch (e) { msg.innerHTML = `<span class="text-danger">${esc(e.message)}</span>`; }
    });
    go.addEventListener('click', async () => {
        if (!pic) return;
        if (store.isDemo()) { msg.innerHTML = '<span class="text-muted">Bemutató módban nincs AI-képfelismerés.</span>'; return; }
        go.disabled = true; msg.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Az AI megnézi a képet…';
        try {
            const r = await store.aiCall('photo_words', { image: pic.data, mime: pic.mime, level });
            msg.textContent = '';
            Result(r);
        } catch (e) { msg.innerHTML = `<span class="text-danger">${esc(e.message)}</span>`; }
        go.disabled = false;
    });
}

function Result(r) {
    const box = document.getElementById('lp_ph_res');
    const words = (r.words || []).filter(w => w.word);
    if (!words.length) { box.innerHTML = '<div class="lp-box">Ezen a képen nem találtam tanulható szavakat. Próbálj egy élesebb, közelebbi fotót. 🙂</div>'; return; }
    const ex = (r.exercises || []).filter(e => (e.options || []).length >= 2 && e.answer_index >= 0 && e.answer_index < e.options.length);
    box.innerHTML = `<div class="lp-box">
        <h3 class="mb-1">${esc(r.title || 'A képen')}</h3>
        ${r.text_seen ? `<div class="small text-muted lp-en mb-2">„${esc(r.text_seen)}”</div>` : ''}
        <div class="lp-photo-words">${words.map((w, i) => `<label class="lp-photo-w"><input type="checkbox" class="form-check-input me-2" data-pw="${i}" checked>
            <span class="flex-grow-1"><b class="lp-en">${esc(w.word)}</b> <span class="text-muted small">[${esc(w.phonetic_hu || phoneticHu(w.word).phon)}]</span> – ${esc(w.meaning_hu)}
            <div class="small text-muted lp-en">${esc(w.example || '')}</div></span>
            <button type="button" class="btn btn-sm btn-light" data-psay="${i}" title="Kiejtés"><i class="fa-solid fa-volume-high"></i></button></label>`).join('')}</div>
        <button class="btn btn-lp mt-2" id="lp_ph_add"><i class="fa-solid fa-book me-1"></i>A kijelöltek a szótárfüzetembe</button>
    </div>
    ${ex.length ? `<div class="lp-box" id="lp_ph_ex"><h3>Gyors gyakorlás</h3>${ex.map((e, i) => `<div class="lp-ex" data-pe="${i}"><div class="fw-bold lp-en mb-1">${i + 1}. ${esc(e.q)}</div>
        ${e.options.map((o, j) => `<button class="btn btn-sm btn-light me-1 mb-1 lp-en" data-po="${j}">${esc(o)}</button>`).join('')}</div>`).join('')}</div>` : ''}`;
    box.querySelectorAll('[data-psay]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); say(words[b.dataset.psay].word); }));
    document.getElementById('lp_ph_add').addEventListener('click', async e => {
        const btn = e.currentTarget; btn.disabled = true;
        const sel = [...box.querySelectorAll('[data-pw]:checked')].map(c => words[c.dataset.pw]);
        let added = 0;
        for (const w of sel) {
            try { const { existed } = await store.glossaryAdd({ word: w.word, meaning: w.meaning_hu || '', phonetic: w.phonetic_hu || phoneticHu(w.word).phon, example: w.example || '', source: 'photo' }); if (!existed) added++; } catch (ex) { /* */ }
        }
        document.dispatchEvent(new CustomEvent('lp:glossary-changed'));
        toast(added ? `${added} új szó a szótárfüzetedben. Az Ismétlésben előkerülnek. 📚` : 'Ezek már mind benne voltak a szótárfüzetedben.');
        btn.innerHTML = '<i class="fa-solid fa-check me-1"></i>Hozzáadva';
    });
    let right = 0, answered = 0;
    box.querySelectorAll('[data-pe]').forEach(d => {
        const e = ex[d.dataset.pe];
        d.querySelectorAll('[data-po]').forEach(b => b.addEventListener('click', () => {
            if (d.dataset.done) return; d.dataset.done = '1';
            const j = Number(b.dataset.po), ok = j === e.answer_index;
            d.classList.add(ok ? 'ok' : 'bad');
            d.querySelectorAll('[data-po]').forEach(x => { x.disabled = true; if (Number(x.dataset.po) === e.answer_index) x.className = 'btn btn-sm btn-success me-1 mb-1 lp-en'; else if (x === b) x.className = 'btn btn-sm btn-danger me-1 mb-1 lp-en'; });
            answered++; if (ok) right++;
            if (answered === ex.length) { logActivity('other', 5); toast(`${right}/${ex.length} jó válasz!`); }
        }));
    });
}
