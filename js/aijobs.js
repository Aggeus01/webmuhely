// AI-kérések állapota: mi fut, mi készült el, mi akadt el és miért (ai_requests tábla, supabase/ai-kerelmek.sql).
// #/ai-jobs oldal: a felhasználó a sajátjait, az admin mindenkiét látja. A könyvírásnál Folytatom gomb,
// a többi kérésnél Újrapróbálom (visszavisz oda, ahonnan indult). Lent balra kis jelző, amíg egy könyv készül.
import * as store from './store.js';
import { esc, toast } from './ui.js';

export const KIND_HU = {
    book: 'AI-könyv írása', chat: 'AI segítő', check_text: 'Szövegjavítás', exercises: 'AI-feladatok', check_sentence: 'Mondatjavítás',
    gen_reading: 'Új olvasmány', gen_letter: 'Új levélfeladat', mock_part: 'Új vizsgafeladat', gen_book_plan: 'Könyvterv', gen_book_chapter: 'Könyvfejezet',
    photo_words: 'Fotóból szavak', oral_turn: 'Szóbeli vizsgáztató', oral_score: 'Szóbeli pontozás', mark_writing: 'Írásbeli javítás',
    grade_writing: 'Levél-/esszépontozás', mirror: 'Tükörmondat', hunglish: 'Hunglish-szűrő', self_pack: 'Szóbeli puska', teach_back: 'Fordított óra',
    ai_teacher: 'AI tanár',
};

// mit tegyen a felhasználó (vagy az admin) az egyes hibáknál
const HINT = {
    network: 'Nyomd meg az Újrapróbálom gombot.',
    offline: 'Ha újra van internet, nyomd meg az Újrapróbálom gombot.',
    page_hidden: 'Nyomd meg az Újrapróbálom gombot, és amíg dolgozik, maradj az oldalon.',
    page_left: 'Nyomd meg az Újrapróbálom gombot.',
    lost: 'Nyomd meg az Újrapróbálom gombot.',
    not_deployed: 'Admin teendő: a Supabase-ben telepíteni kell a hyper-processor függvényt.',
    old_function: 'Admin teendő: a Supabase-ben újra kell telepíteni a hyper-processor függvényt (Code → Deploy).',
    jwt: 'Admin teendő: a hyper-processor függvénynél kapcsold ki a „Verify JWT” kapcsolót.',
    auth: 'Lépj ki és be újra, aztán próbáld újra.',
    limit: 'Holnap folytatható, vagy az admin megemelheti a keretet (Admin → Beállítások).',
    overload: 'Átmeneti hiba: pár perc múlva próbáld újra.',
    ai_error: 'Átmeneti hiba: próbáld újra.',
    timeout: 'Próbáld újra; ha mindig ez lesz, szólj az adminnak.',
    relay: 'Átmeneti hiba: próbáld újra.',
    key: 'Admin teendő: ellenőrizd a GEMINI_API_KEY titkot a Supabase-ben.',
    no_table: 'Admin teendő: futtasd le a supabase/ai-kerelmek.sql-t az SQL Editorban.',
    missing: 'A könyv törlődött, ezt már nem lehet folytatni.',
    stuck: 'A Folytatom gomb újraindítja.',
    bad_request: 'Ezt a kérést a szerver nem ismeri: frissítsd az oldalt; ha így marad, szólj az adminnak.',
};

const Ago = (t) => Date.now() - Date.parse(t || 0);

// egy kérés megjelenítése: állapot, címke, ikon, ok, teendő
export function jobView(j) {
    const book = j.kind === 'book';
    if (j.status === 'done') return { state: 'done', label: 'Kész', icon: 'fa-circle-check', cls: 'text-success', why: '', hint: '' };
    if (j.status === 'failed') {
        let hint = HINT[j.error_code] || '';
        if (book && /Újrapróbálom|próbáld újra/.test(hint)) hint = 'Nyomd meg a Folytatom gombot: a már megírt fejezetek megmaradtak, és a szerveren folytatja (bezárhatod közben az oldalt).';
        return { state: 'failed', label: 'Elakadt', icon: 'fa-triangle-exclamation', cls: 'text-danger', why: j.error || 'Ismeretlen hiba.', hint };
    }
    // fut: de ha régóta nem mozdult, valójában megszakadt
    if (!book && Ago(j.updated_at) > 180e3) return { state: 'lost', label: 'Megszakadt', icon: 'fa-plug-circle-xmark', cls: 'text-danger', why: 'A válasz nem érkezett meg: valószínűleg bezárult az oldal, lezárult a képernyő vagy megszakadt a kapcsolat, mielőtt a kérés célba ért.', hint: HINT.lost };
    if (book && Ago(j.updated_at) > 240e3) return { state: 'stuck', label: 'Megállt', icon: 'fa-circle-pause', cls: 'text-warning', why: `A szerveren ${Math.round(Ago(j.updated_at) / 60000)} perce nem haladt${j.error ? ' (utolsó hiba: ' + j.error + ')' : ''}.`, hint: HINT.stuck };
    if (book && j.error) return { state: 'running', label: 'Újrapróbálja', icon: 'fa-rotate', cls: 'text-warning', why: j.error, hint: '' };
    return { state: 'running', label: book ? (j.ref_id ? `Készül: ${j.progress}/${j.total} fejezet` : 'Tervezi a könyvet') : 'Folyamatban', icon: 'fa-spinner fa-spin', cls: 'text-primary', why: '', hint: '' };
}

const When = (t) => { const d = new Date(t); return isNaN(d) ? '' : d.toLocaleString('hu-HU', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }); };

export async function viewAiJobs(main) {
    const me = store.currentUser();
    const isAdmin = me.role === 'admin';
    let all = isAdmin && sessionStorage.getItem('lp_jobs_all') !== '0';
    let onlyBad = false;
    let names = {};
    if (isAdmin) { try { (await store.usersList()).forEach(u => { names[u.id] = u.full_name || u.email; }); } catch (e) { /* */ } }
    main.innerHTML = `<div class="lp-page"><div class="lp-box">
        <h4 class="mb-1"><i class="fa-solid fa-list-check text-danger me-2"></i>AI-kéréseim</h4>
        <p class="small text-muted">Itt látod, mit kértél az AI-tól (könyvírás, levél- és esszépontozás, AI tanár, olvasmány stb.), hol tart, és ha valami elakadt, miért. A könyvírás a szerveren fut: akkor is halad, ha bezárod az oldalt.</p>
        <div class="d-flex flex-wrap gap-2 mb-2">
            ${isAdmin ? `<div class="btn-group btn-group-sm"><button class="btn ${all ? 'btn-outline-secondary' : 'btn-secondary'}" data-all="0">Csak az enyém</button><button class="btn ${all ? 'btn-secondary' : 'btn-outline-secondary'}" data-all="1">Mindenkié</button></div>` : ''}
            <button class="btn btn-sm btn-outline-danger" data-bad>Csak az elakadtak</button>
            <button class="btn btn-sm btn-light border" data-reload><i class="fa-solid fa-rotate me-1"></i>Frissítés</button>
        </div>
        <div id="lp_jobs_sum" class="small mb-2"></div>
        <div id="lp_jobs"></div></div></div>`;
    const box = main.querySelector('#lp_jobs');
    const page = main.querySelector('.lp-page');
    let timer = null;
    const alive = () => document.body.contains(box);
    const Draw = async () => {
        let jobs;
        try { jobs = await store.jobList({ all, limit: all ? 300 : 150 }); }
        catch (e) { box.innerHTML = `<div class="text-danger small">Nem sikerült betölteni: ${esc(e.message)}</div>`; return; }
        if (!alive()) return;
        // egy konyvhoz tobb kerelem is lehet (elakadt, aztan folytatta): a regebbi elakadt sor mar csak tortenet
        const seen = new Set();
        const views = jobs.map(j => {
            let v = jobView(j);
            if (j.kind === 'book' && j.ref_id) {
                if (seen.has(j.ref_id) && v.state !== 'done') v = { state: 'old', label: 'Később folytatva', icon: 'fa-forward', cls: 'text-muted', why: j.error || '', hint: '' };
                seen.add(j.ref_id);
            }
            return { j, v };
        });
        const bad = views.filter(x => x.v.state === 'failed' || x.v.state === 'lost' || x.v.state === 'stuck').length;
        const run = views.filter(x => x.v.state === 'running').length;
        main.querySelector('#lp_jobs_sum').innerHTML = `${run ? `<span class="badge text-bg-primary me-1">${run} folyamatban</span>` : ''}${bad ? `<span class="badge text-bg-danger me-1">${bad} elakadt</span>` : ''}<span class="text-muted">${jobs.length} kérés</span>${store.jobTableMissing() ? `<div class="alert alert-warning small mt-2 mb-0">A kérések most csak ebben a böngészőben látszanak, mert a Supabase-ben még nincs meg az <b>ai_requests</b> tábla. ${isAdmin ? 'Futtasd le a <code>supabase/ai-kerelmek.sql</code> fájlt az SQL Editorban.' : 'Szólj az adminnak.'}</div>` : ''}`;
        const list = onlyBad ? views.filter(x => ['failed', 'lost', 'stuck'].includes(x.v.state)) : views;
        box.innerHTML = list.length ? `<div class="list-group">${list.map(({ j, v }) => {
            const book = j.kind === 'book';
            const pct = book && j.total ? Math.round(100 * j.progress / j.total) : 0;
            const who = all && j.user_id !== me.id ? `<span class="badge text-bg-light border me-1"><i class="fa-solid fa-user me-1"></i>${esc(names[j.user_id] || 'ismeretlen')}</span>` : '';
            const canAct = j.user_id === me.id || isAdmin;
            let act = '';
            if (book && j.ref_id && v.state === 'done') act = `<a class="btn btn-sm btn-lp" href="#/book/ai-${esc(j.ref_id)}"><i class="fa-solid fa-book-open me-1"></i>Olvasom</a>`;
            else if (book && canAct && (v.state === 'failed' || v.state === 'stuck') && j.error_code !== 'missing') act = `<button class="btn btn-sm btn-lp" data-resume="${esc(j.id)}"><i class="fa-solid fa-play me-1"></i>Folytatom</button>`;
            else if (!book && j.user_id === me.id && (v.state === 'failed' || v.state === 'lost') && j.page) act = `<a class="btn btn-sm btn-lp" href="${esc(j.page)}"><i class="fa-solid fa-rotate-right me-1"></i>Újrapróbálom</a>`;
            return `<div class="list-group-item" data-job="${esc(j.id)}">
                <div class="d-flex flex-wrap align-items-center gap-2">
                    <i class="fa-solid ${v.icon} ${v.cls}"></i>
                    <b>${esc(KIND_HU[j.kind] || j.kind)}</b>${j.title ? `<span class="text-muted">· ${esc(j.title)}</span>` : ''}
                    <span class="ms-auto small text-muted">${who}${When(j.created_at)}</span>
                </div>
                <div class="small mt-1"><span class="${v.cls} fw-semibold">${esc(v.label)}</span>${v.why ? ` – ${esc(v.why)}` : ''}</div>
                ${v.hint ? `<div class="small text-muted"><i class="fa-solid fa-lightbulb me-1"></i>${esc(v.hint)}</div>` : ''}
                ${book && j.total ? `<div class="progress mt-1" style="height:6px"><div class="progress-bar ${v.state === 'done' ? 'bg-success' : v.state === 'running' ? 'bg-danger progress-bar-striped progress-bar-animated' : 'bg-warning'}" style="width:${pct}%"></div></div>` : ''}
                <div class="mt-1 d-flex gap-2 align-items-center">${act}<span class="lp-job-st small"></span>
                    ${canAct && v.state !== 'running' ? `<button class="btn btn-sm btn-link text-muted ms-auto p-0" data-del="${esc(j.id)}" title="Törlés a listából"><i class="fa-solid fa-xmark"></i></button>` : ''}</div>
            </div>`;
        }).join('')}</div>` : `<div class="text-muted small">${onlyBad ? 'Nincs elakadt kérés.' : 'Még nem kértél semmit az AI-tól.'}</div>`;
        clearTimeout(timer);
        if (run && alive()) timer = setTimeout(() => { if (alive()) Draw(); }, 6000);
    };
    page.addEventListener('click', async (e) => {
        const b = e.target.closest('[data-all],[data-bad],[data-reload],[data-resume],[data-del]');
        if (!b) return;
        if (b.dataset.all !== undefined) { all = b.dataset.all === '1'; sessionStorage.setItem('lp_jobs_all', all ? '1' : '0'); main.querySelectorAll('[data-all]').forEach(x => { x.className = 'btn ' + ((x.dataset.all === '1') === all ? 'btn-secondary' : 'btn-outline-secondary'); }); return Draw(); }
        if (b.dataset.bad !== undefined) { onlyBad = !onlyBad; b.classList.toggle('active', onlyBad); return Draw(); }
        if (b.dataset.reload !== undefined) return Draw();
        if (b.dataset.del) { try { await store.jobRemove(b.dataset.del); b.closest('[data-job]')?.remove(); } catch (ex) { toast(ex.message); } return; }
        if (b.dataset.resume) {
            const j = (await store.jobGet(b.dataset.resume)) || {};
            const stEl = b.parentElement.querySelector('.lp-job-st');
            b.disabled = true;
            try {
                const { continueBook } = await import('./bookgen.js');
                document.dispatchEvent(new CustomEvent('lp:jobs-changed'));
                const it = await continueBook(j.ref_id, (txt) => { stEl.textContent = txt; }, () => document.body.contains(stEl));
                if (it) toast('Kész a könyv: ' + it.title);
            } catch (ex) { stEl.innerHTML = `<span class="text-danger">${esc(ex.message)}</span>`; }
            if (alive()) Draw();
        }
    });
    await Draw();
}

// lent balra kis jelző, amíg a saját könyved készül a szerveren (bármelyik oldalon látszik)
let chipTimer = null;
async function ChipCheck() {
    clearTimeout(chipTimer);
    const me = store.currentUser();
    let chip = document.getElementById('lp_job_chip');
    if (!me || store.isDemo()) { chip?.remove(); return; }
    let jobs = [];
    try { jobs = (await store.jobList({ limit: 15 })).filter(j => j.kind === 'book' && jobView(j).state === 'running'); } catch (e) { /* */ }
    if (!jobs.length) { chip?.remove(); return; }
    if (!chip) {
        chip = document.createElement('a');
        chip.id = 'lp_job_chip';
        chip.href = '#/ai-jobs';
        chip.style.cssText = 'position:fixed;left:12px;bottom:76px;z-index:1040;background:#212529;color:#fff;border-radius:20px;padding:6px 12px;font-size:.8rem;text-decoration:none;box-shadow:0 2px 8px rgba(0,0,0,.3);max-width:70vw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis';
        document.body.appendChild(chip);
    }
    const j = jobs[0];
    chip.innerHTML = `<i class="fa-solid fa-feather-pointed fa-beat-fade me-1"></i>AI írja: ${esc(j.title || 'könyv')}${j.ref_id && j.total ? ` (${j.progress}/${j.total})` : ''}${jobs.length > 1 ? ` +${jobs.length - 1}` : ''}`;
    chipTimer = setTimeout(ChipCheck, 20000);
}
export function initJobChip() {
    document.addEventListener('lp:jobs-changed', () => setTimeout(ChipCheck, 1500));
    document.addEventListener('lp:auth-changed', () => setTimeout(ChipCheck, 1500));
    setTimeout(ChipCheck, 2500);
}
