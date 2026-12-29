// Orafoglalas: havi naptar, napi idopontok, foglalas / lemondas; a tanar itt hirdeti meg az idopontjait es az oradijat.
import * as store from '../store.js';
import { esc, toast } from '../ui.js';
import { setAiContext } from '../ai.js';

const DAYS = ['H', 'K', 'Sze', 'Cs', 'P', 'Szo', 'V'];
const state = { teacherId: null, month: null, day: null, multi: null };
// huzassal kijeloles: az egergomb felengedesekor rajzoljuk ujra
let drag = null, redraw = null;
document.addEventListener('pointerup', () => { if (drag !== null) { drag = null; redraw && redraw(); } });
document.addEventListener('touchend', () => { if (drag !== null) { drag = null; redraw && redraw(); } });

const Pad = n => String(n).padStart(2, '0');
const DayKey = d => `${d.getFullYear()}-${Pad(d.getMonth() + 1)}-${Pad(d.getDate())}`;
const Time = d => `${Pad(d.getHours())}:${Pad(d.getMinutes())}`;
const Money = n => n == null ? '' : n.toLocaleString('hu-HU') + ' Ft';
const DayTitle = d => d.toLocaleDateString('hu-HU', { month: 'long', day: 'numeric', weekday: 'long' });

// a honap racsanak elso napja: a honap elsejet tartalmazo het hetfoje
function gridStartOf(first) {
    const d = new Date(first);
    d.setDate(1 - ((first.getDay() + 6) % 7));
    return d;
}

export function bookingState() { return { ...state }; }

export async function viewBooking(main, opts = {}) {
    const me = store.currentUser();
    const isTeacher = me.role === 'teacher' || me.role === 'admin';
    const teachers = await store.teachersList();
    if (opts.teacherId) state.teacherId = opts.teacherId;
    if (!state.teacherId || !teachers.some(t => t.id === state.teacherId)) {
        state.teacherId = isTeacher ? me.id : (teachers.find(t => t.id === me.teacher_id) || teachers.find(t => t.role === 'teacher') || teachers[0] || {}).id || null;
    }
    const today = new Date(); today.setHours(0, 0, 0, 0);
    if (opts.day) { state.day = opts.day; const [y, m] = opts.day.split('-').map(Number); state.month = new Date(y, m - 1, 1); }
    if (!state.month) state.month = new Date(today.getFullYear(), today.getMonth(), 1);
    if (!state.day) state.day = DayKey(today);
    setAiContext('Időpontfoglalás (tanári órák naptára)');

    const teacher = teachers.find(t => t.id === state.teacherId);
    const own = teacher && teacher.id === me.id;
    // a havi racs: hetfotol vasarnapig, a honap elotti/utani napokkal kiegeszitve
    const first = new Date(state.month);
    const gridStart = gridStartOf(first);
    const gridEnd = new Date(gridStart); gridEnd.setDate(gridStart.getDate() + 42);
    const now = new Date();
    const horizon = new Date(); horizon.setDate(horizon.getDate() + 120);
    const [slots, mine] = await Promise.all([
        teacher ? store.slotsList(teacher.id, gridStart, gridEnd) : [],
        store.slotsList(null, now, horizon),
    ]);
    // az AI segito tudja, milyen idopontok szabadok (igy "foglalj nekem csutortok 17-re" is mukodik)
    const freeTxt = slots.filter(s => !s.booked && new Date(s.starts_at) > now).slice(0, 60)
        .map(s => { const d = new Date(s.starts_at); return `${DayKey(d)} ${Time(d)} (${s.minutes} perc${s.price != null ? ', ' + s.price + ' Ft' : ''})`; }).join('; ');
    setAiContext('Időpontfoglalás (tanári órák naptára)', teacher ? `Kiválasztott tanár: ${teacher.full_name || ''}${teacher.hourly_rate != null ? ', óradíj ' + teacher.hourly_rate + ' Ft / 60 perc' : ''}. Szabad időpontok ebben a nézetben: ${freeTxt || 'nincs'}.` : 'Nincs tanár.');
    const byDay = {};
    for (const s of slots) (byDay[DayKey(new Date(s.starts_at))] = byDay[DayKey(new Date(s.starts_at))] || []).push(s);

    const selDate = new Date(state.day + 'T00:00:00');
    const daySlots = byDay[state.day] || [];
    const upcoming = mine.filter(s => new Date(s.starts_at) > now);
    if (!own) state.multi = null;
    const multiOn = !!(own && state.multi);
    const page = { me, own, first, today, now, byDay, selDate, daySlots, multiOn, again: () => viewBooking(main) };

    main.innerHTML = `<div class="lp-page">
        <div class="lp-section-title"><i class="fa-solid fa-calendar-days"></i>Időpontfoglalás</div>
        ${upcoming.length ? `<div class="lp-box"><b><i class="fa-solid fa-bell me-1"></i>Közelgő óráim</b>
            <div class="mt-2">${upcoming.map(s => SlotRow(s, me, { list: true })).join('')}</div></div>` : ''}
        ${isTeacher ? RateBox(me) : ''}
        ${teacherBox(teachers, teacher, me)}
        ${teacher ? `<div class="lp-cal-wrap">
            ${calendarBox(page)}
            ${dayBox(page)}
        </div>` : ''}
    </div>`;

    redraw = page.again;
    wireCalendar(main, page);
    wireSlots(main, page.again);
    wireForms(page);
}

// ---------- az oldal reszei ----------
function teacherBox(teachers, teacher, me) {
    return `<div class="lp-box">
        <div class="d-flex flex-wrap gap-2 align-items-center">
            <label class="small text-muted me-1" for="lp_bteacher">Tanár:</label>
            <select class="form-select form-select-sm" id="lp_bteacher" style="max-width:260px">${teachers.map(t => `<option value="${esc(t.id)}" ${t.id === state.teacherId ? 'selected' : ''}>${esc(t.full_name || t.email)}${t.id === me.id ? ' (én)' : t.id === me.teacher_id ? ' (a tanárom)' : ''}</option>`).join('')}</select>
            ${teacher ? `<span class="lp-rate">${teacher.hourly_rate != null ? `<i class="fa-solid fa-tag me-1"></i>${Money(teacher.hourly_rate)} / 60 perc` : '<span class="text-muted small">Óradíj: egyeztetés szerint</span>'}</span>` : ''}
        </div>
        ${teacher && teacher.teacher_bio ? `<div class="small text-muted mt-2">${esc(teacher.teacher_bio)}</div>` : ''}
        ${!teachers.length ? '<div class="text-muted mt-2">Még nincs tanár az oldalon.</div>' : ''}
    </div>`;
}

// a havi racs: naponta a szabad, a foglalt es a sajat orak szama
function calendarCells({ own, first, today, now, byDay }) {
    const cells = [], gridStart = gridStartOf(first);
    for (let i = 0; i < 42; i++) {
        const d = new Date(gridStart); d.setDate(gridStart.getDate() + i);
        const key = DayKey(d);
        const list = byDay[key] || [];
        const free = list.filter(s => !s.booked && new Date(s.starts_at) > now).length;
        const taken = list.filter(s => s.booked && !s.mine).length;
        const my = list.filter(s => s.mine).length;
        const cls = ['lp-cal-day', d.getMonth() !== first.getMonth() ? 'other' : '', d < today ? 'past' : '', key === DayKey(today) ? 'today' : '', (state.multi && own ? state.multi.has(key) : key === state.day) ? 'sel' : ''].join(' ');
        cells.push(`<button class="${cls}" data-day="${key}" aria-label="${esc(DayTitle(d))}"><span class="n">${d.getDate()}</span>
            <span class="dots">${free ? `<span class="lp-cal-free" title="szabad">${free}</span>` : ''}${taken ? `<span class="lp-cal-taken" title="foglalt">${taken}</span>` : ''}${my ? `<span class="lp-cal-mine" title="az enyém">${my}</span>` : ''}</span></button>`);
    }
    return cells.join('');
}

function calendarBox(page) {
    const { own, first } = page;
    return `<div class="lp-box lp-cal">
        <div class="d-flex align-items-center mb-2">
            <button class="btn btn-sm btn-light" id="lp_bprev" aria-label="Előző hónap"><i class="fa-solid fa-chevron-left"></i></button>
            <b class="flex-grow-1 text-center text-capitalize">${esc(first.toLocaleDateString('hu-HU', { year: 'numeric', month: 'long' }))}</b>
            <button class="btn btn-sm btn-light" id="lp_bnext" aria-label="Következő hónap"><i class="fa-solid fa-chevron-right"></i></button>
        </div>
        ${own ? `<div class="d-flex flex-wrap gap-2 mb-2">
            <button class="btn btn-sm ${state.multi ? 'btn-ink' : 'btn-outline-secondary'}" id="lp_bmulti"><i class="fa-regular fa-square-check me-1"></i>${state.multi ? 'Több nap kijelölése: BE' : 'Több nap kijelölése'}</button>
            ${state.multi ? `<button class="btn btn-sm btn-outline-secondary" id="lp_bweekdays">Hónap összes hétköznapja</button><button class="btn btn-sm btn-light" id="lp_bclear">Kijelölés törlése</button>` : ''}
        </div>${state.multi ? '<div class="small text-muted mb-2">Kattints vagy húzd végig az egeret a napokon, aztán lent egyszerre hirdeted meg az időpontokat mindegyikre.</div>' : ''}` : ''}
        <div class="lp-cal-grid">${DAYS.map(d => `<div class="lp-cal-head">${d}</div>`).join('')}${calendarCells(page)}</div>
        <div class="small text-muted mt-2 d-flex flex-wrap gap-3"><span><span class="lp-cal-free">n</span> szabad</span><span><span class="lp-cal-taken">n</span> foglalt</span><span><span class="lp-cal-mine">n</span> az enyém</span></div>
    </div>`;
}

// a kivalasztott nap (vagy tobb kijelolt nap) orai, a tanarnak az uj idopont urlapjaval
function dayBox({ me, own, selDate, daySlots, multiOn }) {
    return `<div class="lp-box lp-cal-dayview">${multiOn ? `<b>${state.multi.size} nap kijelölve</b>
        <div class="small text-muted mt-1">${[...state.multi].sort().map(k => esc(new Date(k + 'T00:00:00').toLocaleDateString('hu-HU', { month: 'short', day: 'numeric', weekday: 'short' }))).join(', ') || 'Jelölj ki napokat a naptárban.'}</div>
        ${state.multi.size ? AddForm(null, state.multi.size) : ''}` : `
        <b class="text-capitalize">${esc(DayTitle(selDate))}</b>
        <div class="mt-2" id="lp_bday">${daySlots.length ? daySlots.map(s => SlotRow(s, me, { own })).join('') : `<div class="text-muted small">${own ? 'Erre a napra még nem hirdettél időpontot.' : 'Erre a napra nincs meghirdetett időpont. Válassz egy napot zöld számmal!'}</div>`}</div>
        ${own ? AddForm(selDate) : ''}`}
    </div>`;
}

// ---------- gombok ----------
function wireCalendar(main, { first, today, multiOn, again }) {
    document.getElementById('lp_bteacher')?.addEventListener('change', e => { state.teacherId = e.target.value; again(); });
    document.getElementById('lp_bprev')?.addEventListener('click', () => { state.month = new Date(first.getFullYear(), first.getMonth() - 1, 1); again(); });
    document.getElementById('lp_bnext')?.addEventListener('click', () => { state.month = new Date(first.getFullYear(), first.getMonth() + 1, 1); again(); });
    // tobb nap kijelolese: kattintas vagy huzas
    const Mark = (b, on) => { if (on) state.multi.add(b.dataset.day); else state.multi.delete(b.dataset.day); b.classList.toggle('sel', on); };
    if (multiOn) {
        main.querySelectorAll('[data-day]').forEach(b => {
            b.addEventListener('pointerdown', (e) => { if (b.classList.contains('past')) return; e.preventDefault(); drag = !state.multi.has(b.dataset.day); Mark(b, drag); });
            b.addEventListener('pointerenter', () => { if (drag !== null && !b.classList.contains('past')) Mark(b, drag); });
        });
        main.querySelector('.lp-cal-grid').addEventListener('touchmove', (e) => {
            const t = e.touches[0]; const el = document.elementFromPoint(t.clientX, t.clientY)?.closest('[data-day]');
            if (el && drag !== null && !el.classList.contains('past')) { e.preventDefault(); Mark(el, drag); }
        }, { passive: false });
    }
    document.getElementById('lp_bmulti')?.addEventListener('click', () => { state.multi = state.multi ? null : new Set(new Date(state.day + 'T00:00:00') >= today ? [state.day] : []); again(); });
    document.getElementById('lp_bclear')?.addEventListener('click', () => { state.multi = new Set(); again(); });
    document.getElementById('lp_bweekdays')?.addEventListener('click', () => {
        for (let d = new Date(first); d.getMonth() === first.getMonth(); d.setDate(d.getDate() + 1)) if (d >= today && d.getDay() % 6 !== 0) state.multi.add(DayKey(d));
        again();
    });
    if (!multiOn) main.querySelectorAll('[data-day]').forEach(b => b.addEventListener('click', () => {
        state.day = b.dataset.day;
        const d = new Date(state.day + 'T00:00:00');
        if (d.getMonth() !== first.getMonth()) state.month = new Date(d.getFullYear(), d.getMonth(), 1);
        again().then(() => document.querySelector('.lp-cal-dayview')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }));
    }));
}

function wireSlots(main, again) {
    // foglalas: elobb megerosites (megjegyzessel), aztan foglal
    main.querySelectorAll('[data-book]').forEach(b => b.addEventListener('click', () => {
        const row = b.closest('.lp-slot');
        row.querySelector('.lp-slot-confirm').classList.remove('d-none');
        b.classList.add('d-none');
        row.querySelector('input')?.focus();
    }));
    main.querySelectorAll('[data-book-ok]').forEach(b => b.addEventListener('click', async () => {
        const row = b.closest('.lp-slot');
        b.disabled = true;
        try { await store.slotBook(b.dataset.bookOk, row.querySelector('input').value); toast('Lefoglalva! A közelgő óráid között látod.'); again(); }
        catch (ex) { toast(ex.message, 4000); b.disabled = false; again(); }
    }));
    main.querySelectorAll('[data-book-no]').forEach(b => b.addEventListener('click', again));
    main.querySelectorAll('[data-cancel]').forEach(b => b.addEventListener('click', async () => {
        if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.innerHTML = '<i class="fa-solid fa-triangle-exclamation me-1"></i>Biztosan lemondod?'; b.classList.replace('btn-outline-danger', 'btn-danger'); return; }
        b.disabled = true;
        try { await store.slotCancel(b.dataset.cancel); toast('Lemondva.'); again(); } catch (ex) { toast(ex.message, 4000); b.disabled = false; }
    }));
    main.querySelectorAll('[data-del]').forEach(b => b.addEventListener('click', async () => {
        b.disabled = true;
        try { await store.slotRemove(b.dataset.del); toast('Időpont törölve.'); again(); } catch (ex) { toast(ex.message, 4000); b.disabled = false; }
    }));
}

function wireForms({ me, selDate, multiOn, again }) {
    document.getElementById('lp_badd')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const f = e.target;
        const [h, mi] = f.time.value.split(':').map(Number);
        const len = Number(f.len.value), count = Number(f.count.value), weeks = Number(f.weeks.value);
        const rows = [];
        const days = multiOn ? [...state.multi].map(k => new Date(k + 'T00:00:00')) : [selDate];
        for (const day of days) for (let w = 0; w < weeks; w++) for (let i = 0; i < count; i++) {
            const t = new Date(day); t.setDate(t.getDate() + 7 * w); t.setHours(h, mi + i * len, 0, 0);
            if (t > new Date()) rows.push({ starts_at: t.toISOString(), minutes: len });
        }
        if (!rows.length) { toast('Ez az időpont már elmúlt.'); return; }
        try { const n = await store.slotsAdd(rows); toast(n ? `${n} időpont meghirdetve.` : 'Ezek az időpontok már megvannak.'); if (multiOn) state.multi = null; again(); }
        catch (ex) { toast(ex.message, 4000); }
    });
    document.getElementById('lp_brate')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const f = e.target;
        const v = f.rate.value.trim();
        try { await store.userUpdate(me.id, { hourly_rate: v === '' ? null : Math.round(Number(v)), teacher_bio: f.bio.value.trim() }); toast('Óradíj mentve.'); again(); }
        catch (ex) { toast(ex.message, 4000); }
    });
}

function SlotRow(s, me, { own = false, list = false } = {}) {
    const start = new Date(s.starts_at), end = new Date(start.getTime() + s.minutes * 60000);
    const past = start <= new Date();
    const when = list ? `<b>${esc(start.toLocaleDateString('hu-HU', { month: 'short', day: 'numeric', weekday: 'short' }))} ${Time(start)}–${Time(end)}</b>` : `<b>${Time(start)}–${Time(end)}</b>`;
    const who = list ? (s.teacher_id === me.id ? `diák: ${esc(s.student_name || '')}` : `tanár: ${esc(s.teacher_name || '')}`) : '';
    let status, actions = '';
    if (s.mine) {
        status = '<span class="badge lp-badge-mine">Az én órám</span>';
        if (!past) actions = `<button class="btn btn-sm btn-outline-danger" data-cancel="${esc(s.id)}">Lemondás</button>`;
    } else if (s.booked) {
        status = s.student_name ? `<span class="badge text-bg-secondary">Foglalt: ${esc(s.student_name)}</span>` : '<span class="badge text-bg-secondary">Foglalt</span>';
        if ((own || list) && !past) actions = `<button class="btn btn-sm btn-outline-danger" data-cancel="${esc(s.id)}">Lemondás</button>`;
    } else if (past) {
        status = '<span class="badge text-bg-light">Elmúlt</span>';
    } else {
        status = '<span class="badge text-bg-success">Szabad</span>';
        actions = own ? `<button class="btn btn-sm btn-outline-secondary" data-del="${esc(s.id)}" title="Időpont törlése"><i class="fa-solid fa-trash"></i></button>`
            : `<button class="btn btn-sm btn-lp" data-book="${esc(s.id)}"><i class="fa-solid fa-check me-1"></i>Foglalás</button>`;
    }
    return `<div class="lp-slot ${s.mine ? 'mine' : s.booked ? 'taken' : ''}">
        <div class="d-flex flex-wrap align-items-center gap-2">
            <span>${when}</span><span class="small text-muted">${s.minutes} perc${s.price != null ? ' · ' + Money(s.price) : ''}</span>${who ? `<span class="small">${who}</span>` : ''}
            ${status}<span class="ms-auto d-flex gap-1">${actions}</span>
        </div>
        ${s.note ? `<div class="small text-muted mt-1"><i class="fa-regular fa-comment me-1"></i>${esc(s.note)}</div>` : ''}
        ${!own && !s.booked && !past ? `<div class="lp-slot-confirm d-none mt-2">
            <div class="small mb-1">Lefoglalod: <b>${esc(DayTitle(start))}, ${Time(start)}–${Time(end)}</b>${s.price != null ? `, díja <b>${Money(s.price)}</b>` : ''}.</div>
            <div class="d-flex flex-wrap gap-2"><input class="form-control form-control-sm" style="max-width:320px" maxlength="500" placeholder="Megjegyzés a tanárnak (nem kötelező), pl. miben segítsen">
            <button class="btn btn-sm btn-lp" data-book-ok="${esc(s.id)}">Igen, lefoglalom</button><button class="btn btn-sm btn-light" data-book-no>Mégse</button></div>
            <div class="small text-muted mt-1">A díjat a tanároddal egyeztetve fizeted, az oldalon nincs online fizetés.</div></div>` : ''}
    </div>`;
}

function RateBox(me) {
    return `<details class="lp-box" ${me.hourly_rate == null ? 'open' : ''}><summary><b><i class="fa-solid fa-tag me-1"></i>Óradíjam és bemutatkozásom</b>${me.hourly_rate != null ? ` <span class="text-muted small">(${Money(me.hourly_rate)} / 60 perc)</span>` : ''}</summary>
        <form class="row g-2 mt-1" id="lp_brate">
            <div class="col-sm-4"><label class="small text-muted">Óradíj (Ft / 60 perc)</label><input class="form-control" name="rate" type="number" min="0" step="500" value="${me.hourly_rate ?? ''}" placeholder="pl. 8000"></div>
            <div class="col-sm-8"><label class="small text-muted">Bemutatkozás (a diákok látják)</label><input class="form-control" name="bio" maxlength="300" value="${esc(me.teacher_bio || '')}" placeholder="pl. Vizsgafelkészítés B2–C1, üzleti angol"></div>
            <div class="col-12 small text-muted">A rövidebb órák díját arányosan számoljuk (pl. 45 perc = a díj háromnegyede). A már lefoglalt órák ára nem változik.</div>
            <div class="col-12"><button class="btn btn-lp btn-sm">Mentés</button></div>
        </form></details>`;
}

function AddForm(selDate, nDays = 0) {
    return `<form class="lp-addslot mt-3" id="lp_badd">
        <b class="small"><i class="fa-solid fa-plus me-1"></i>${nDays ? `Új időpontok mind a ${nDays} kijelölt napra` : 'Új időpont erre a napra'}</b>
        <div class="row g-2 mt-1">
            <div class="col-6 col-md-3"><label class="small text-muted">Kezdés</label><input class="form-control form-control-sm" name="time" type="time" value="17:00" step="900" required></div>
            <div class="col-6 col-md-3"><label class="small text-muted">Hossz</label><select class="form-select form-select-sm" name="len">${[30, 45, 60, 90].map(m => `<option value="${m}" ${m === 60 ? 'selected' : ''}>${m} perc</option>`).join('')}</select></div>
            <div class="col-6 col-md-3"><label class="small text-muted">Egymás után</label><select class="form-select form-select-sm" name="count">${[1, 2, 3, 4, 5, 6].map(n => `<option value="${n}">${n} óra</option>`).join('')}</select></div>
            <div class="col-6 col-md-3"><label class="small text-muted">Ismétlés</label><select class="form-select form-select-sm" name="weeks">${[1, 2, 4, 8, 12].map(n => `<option value="${n}">${n === 1 ? 'csak ez a nap' : n + ' héten át'}</option>`).join('')}</select></div>
        </div>
        <button class="btn btn-ink btn-sm mt-2">Meghirdetem</button>
        <div class="small text-muted mt-1">${nDays ? 'Pl. 17:00, 60 perc, 3 óra = minden kijelölt napon 17–20 óráig.' : `Pl. 17:00, 60 perc, 3 óra, 4 héten át = minden ${esc(selDate.toLocaleDateString('hu-HU', { weekday: 'long' }))} 17–20 óráig, egy hónapig.`}</div>
    </form>`;
}
