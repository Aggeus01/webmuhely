// Heti haladasi jelentes (hetfotol vasarnapig). A diak a sajatjat, a tanar a diakjaiet latja.
import * as store from '../store.js';
import { esc, levelBadge } from '../ui.js';
import { setAiContext } from '../ai.js';
import { moduleById, TYPES } from '../modules.js';
import { DAILY_GOAL, STREAK_MIN, streakInfo, kindOf } from '../activity.js';
import { hwStatus } from './homework.js';

const KIND_HU = { grammar: 'Nyelvtan', reading: 'Olvasás', writing: 'Írás', speaking: 'Beszéd', listening: 'Hallás', exam: 'Próbavizsga', drill: 'Mondatgyakorló', verbs: 'Rendhagyó igék', hunmistakes: 'Magyar hibák', placement: 'Szintfelmérő', escape: 'Szabadulószoba', other: 'Egyéb' };
const DOW = ['H', 'K', 'Sze', 'Cs', 'P', 'Szo', 'V'];

function WeekStart(offset = 0) {
    const d = new Date(); d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7) + offset * 7);
    return d;
}
const Fmt = d => d.toLocaleDateString('hu-HU', { month: 'long', day: 'numeric' });
const In = (iso, a, b) => { const t = new Date(iso); return t >= a && t < b; };
const Arrow = (now, prev) => now > prev ? `<span class="text-success">▲ ${now - prev}</span>` : now < prev ? `<span class="text-danger">▼ ${prev - now}</span>` : '<span class="text-muted">=</span>';

export async function viewReport(main, userId, offArg) {
    const me = store.currentUser();
    let user = me;
    if (userId && userId !== 'me' && userId !== me.id) {
        const st = (await store.myStudents()).find(s => String(s.id) === userId);
        if (!st) { main.innerHTML = '<div class="lp-page"><div class="lp-box">Ennek a diáknak a jelentését nem láthatod.</div></div>'; return; }
        user = st;
    }
    const off = Math.min(0, Number(offArg) || 0);
    const a = WeekStart(off), b = WeekStart(off + 1), pa = WeekStart(off - 1);
    setAiContext(`Heti jelentés: ${user.full_name || ''}`);
    const [days, progress, mistakes, gloss, assigns] = await Promise.all([
        store.dayList(user.id).catch(() => []), store.progressList(user.id), store.mistakeList(user.id), store.glossaryList(user.id), store.assignmentsFor(user.id)]);
    const week = Array.from({ length: 7 }, (_, i) => { const d = new Date(a); d.setDate(a.getDate() + i); const k = store.localDay(d); return { k, d, score: (days.find(x => x.day === k) || {}).score || 0 }; });
    const pts = week.reduce((s, d) => s + d.score, 0);
    const prevPts = days.filter(d => d.day >= store.localDay(pa) && d.day < store.localDay(a)).reduce((s, d) => s + d.score, 0);
    const active = week.filter(d => d.score >= STREAK_MIN).length;
    const goalDays = week.filter(d => d.score >= DAILY_GOAL).length;
    const done = progress.filter(p => In(p.completed_at, a, b) && !String(p.module_id).startsWith('day:'));
    const byKind = {};
    for (const p of done) { const k = kindOf(p.module_id); (byKind[k] = byKind[k] || []).push(p); }
    const avg = done.length ? Math.round(done.reduce((s, p) => s + p.score, 0) / done.length) : null;
    const newWords = gloss.filter(g => In(g.created_at, a, b));
    const learned = gloss.filter(g => (g.box || 0) >= 3).length;
    const mis = mistakes.filter(m => In(m.created_at, a, b));
    const prevMis = mistakes.filter(m => In(m.created_at, pa, a));
    const cats = Object.entries(mis.reduce((o, m) => { o[m.category] = (o[m.category] || 0) + 1; return o; }, {})).sort((x, y) => y[1] - x[1]);
    const hws = assigns.map(x => ({ a: x, m: moduleById(x.module_id), st: hwStatus(x, progress) })).filter(x => x.m && (In(x.a.created_at, a, b) || (x.a.due_at && In(x.a.due_at, a, b))));
    const streak = streakInfo(days);
    const maxD = Math.max(DAILY_GOAL, ...week.map(d => d.score));
    const own = user.id === me.id;
    const name = own ? 'Te' : esc(user.full_name || user.email);

    // ertekeles es javaslatok
    const verdict = active >= 5 ? 'Kiváló hét! 🏆 Szinte minden nap tanultál.' : active >= 3 ? 'Jó hét! 👍 A rendszeresség a legfontosabb, így tovább.' : active >= 1 ? 'Volt egy kis tanulás, de több nap kellene. Napi 10–15 perc is sokat számít.' : 'Ezen a héten nem volt tanulás. Semmi baj, a következő hét új esély!';
    const tips = [];
    if (active < 5) tips.push(['fa-calendar-check', `Próbálj ${Math.min(7, active + 2)} napot tanulni: elég a napi terv első két tétele.`, '#/']);
    if (cats[0]) tips.push(['fa-bug', `A leggyakoribb hiba: „${cats[0][0]}” (${cats[0][1]}×). Gyakorold célzottan.`, '#/mistakes']);
    if (!byKind.listening) tips.push(['fa-headphones', 'Ezen a héten nem volt hallás utáni értés. Egy párbeszéd 8 perc.', '#/listening']);
    if (!newWords.length) tips.push(['fa-book', 'Nem gyűlt új szó. Olvass, és kattints az ismeretlen szavakra.', '#/learn/reading']);
    if (!byKind.exam && ['B1', 'B2', 'C1'].includes(user.level)) tips.push(['fa-award', 'Írj egy próbavizsgát, hogy lásd, hol tartasz.', '#/exams']);
    if (hws.some(x => !x.st.done)) tips.push(['fa-thumbtack', 'Van befejezetlen házi feladat.', '#/homework']);

    main.innerHTML = `<div class="lp-page lp-report" style="max-width:900px">
        ${!own ? `<a href="#/teacher/${esc(user.id)}" class="small text-muted"><i class="fa-solid fa-arrow-left me-1"></i>${esc(user.full_name || '')}</a>` : ''}
        <div class="d-flex flex-wrap align-items-center gap-2 mt-1 mb-3">
            <div class="lp-section-title mb-0 me-auto"><i class="fa-solid fa-chart-line"></i>Heti jelentés${own ? '' : ': ' + esc(user.full_name || user.email)}</div>
            <a class="btn btn-sm btn-outline-secondary" href="#/report/${own ? 'me' : esc(user.id)}/${off - 1}"><i class="fa-solid fa-chevron-left"></i></a>
            <span class="fw-bold">${Fmt(a)} – ${Fmt(new Date(b.getTime() - 1))}</span>
            <a class="btn btn-sm btn-outline-secondary ${off >= 0 ? 'disabled' : ''}" href="#/report/${own ? 'me' : esc(user.id)}/${off + 1}"><i class="fa-solid fa-chevron-right"></i></a>
            <button class="btn btn-sm btn-ink d-print-none" id="lp_rep_print"><i class="fa-solid fa-print me-1"></i>Nyomtatás / PDF</button>
        </div>
        <div class="lp-tip fs-6">${verdict}</div>
        <div class="row g-3 mb-3">
            <div class="col-6 col-md-3"><div class="lp-box lp-stat mb-0"><div class="num">${active}/7</div><div class="lbl">aktív nap</div></div></div>
            <div class="col-6 col-md-3"><div class="lp-box lp-stat mb-0"><div class="num">${pts}</div><div class="lbl">pont ${Arrow(pts, prevPts)}</div></div></div>
            <div class="col-6 col-md-3"><div class="lp-box lp-stat mb-0"><div class="num">${done.length}</div><div class="lbl">elvégzett feladat${avg != null ? ` · ${avg}%` : ''}</div></div></div>
            <div class="col-6 col-md-3"><div class="lp-box lp-stat mb-0"><div class="num">${newWords.length}</div><div class="lbl">új szó</div></div></div>
        </div>
        <div class="lp-box small"><b>Eddig összesen:</b> ${days.reduce((s, d) => s + d.score, 0).toLocaleString('hu-HU')} pont · ${progress.length} elvégzett lecke · ${gloss.length} szó a szószedetben · ${mistakes.length} rögzített hiba
            <div class="text-muted mt-1">Pont jár minden leckéért (10), ismételt szóért (1), 10 gyakorló mondatért (5), próbavizsgáért (20) és a játékokért is.</div></div>
        <div class="row g-3">
          <div class="col-md-6">
            <div class="lp-box"><h3>Napok</h3>
                <div class="lp-week" style="height:110px">${week.map((d, i) => `<div title="${d.k}: ${d.score} pont"><span style="height:${Math.round(d.score / maxD * 100)}%" class="${d.score >= STREAK_MIN ? 'ok' : ''}"></span><small>${DOW[i]}</small></div>`).join('')}</div>
                <div class="small text-muted mt-2">Napi cél (${DAILY_GOAL} pont) teljesítve: <b>${goalDays}</b> napon. Jelenlegi sorozat: <b>${streak.current}</b> nap, legjobb: ${streak.best}.</div></div>
            <div class="lp-box"><h3>Amit csinált${own ? 'ál' : ''}</h3>
                ${Object.entries(byKind).map(([k, ps]) => `<div class="mb-2"><div class="fw-bold small">${KIND_HU[k] || k} <span class="text-muted fw-normal">${ps.length} db</span></div>
                    ${ps.map(p => { const m = moduleById(p.module_id); return `<div class="d-flex justify-content-between small border-bottom py-1"><span>${m ? `${levelBadge(m.level)} ${esc(m.title)}` : esc(p.module_id)}</span><span>${p.score}%</span></div>`; }).join('')}</div>`).join('') || '<div class="small text-muted">Ezen a héten nem volt befejezett feladat.</div>'}
            </div>
          </div>
          <div class="col-md-6">
            <div class="lp-box"><h3>Hibák</h3>
                <div class="small mb-2">${mis.length} hiba ezen a héten ${mis.length < prevMis.length ? `<span class="text-success">▼ ${prevMis.length - mis.length}</span>` : mis.length > prevMis.length ? `<span class="text-danger">▲ ${mis.length - prevMis.length}</span>` : ''} <span class="text-muted">(előző hét: ${prevMis.length})</span></div>
                ${cats.slice(0, 5).map(([c, n]) => `<span class="badge text-bg-danger me-1 mb-1">${esc(c)}: ${n}</span>`).join('') || '<div class="small text-muted">Nem volt rögzített hiba.</div>'}
                ${mis.slice(-3).reverse().map(m => `<div class="lp-fix small"><span class="wrong">${esc(m.wrong)}</span> → <span class="right">${esc(m.correct)}</span></div>`).join('')}</div>
            <div class="lp-box"><h3>Szókincs</h3><div class="small">Új szavak: <b>${newWords.length}</b> · Megtanult szavak összesen: <b>${learned}</b> / ${gloss.length}</div>
                ${newWords.length ? `<div class="small text-muted mt-1 lp-en">${newWords.slice(0, 25).map(g => esc(g.word)).join(', ')}${newWords.length > 25 ? '…' : ''}</div>` : ''}</div>
            ${hws.length ? `<div class="lp-box"><h3>Házi feladat</h3>${hws.map(x => `<div class="d-flex justify-content-between small border-bottom py-1"><span>${esc(x.m.title)}</span><span>${x.st.done ? `<b class="text-success">${x.st.score}%</b>` : x.st.late ? '<span class="text-danger">lejárt</span>' : 'nincs kész'}</span></div>`).join('')}</div>` : ''}
          </div>
        </div>
        ${tips.length ? `<div class="lp-box"><h3>Javaslat a jövő hétre</h3>${tips.slice(0, 4).map(([ic, t, h]) => `<a class="lp-plan-item mb-2" href="${h}"><span class="lp-plan-check"><i class="fa-solid ${ic}"></i></span><span class="flex-grow-1">${esc(t)}</span></a>`).join('')}</div>` : ''}
        <div class="lp-box d-print-none" id="lp_rep_mail"></div>
    </div>`;
    document.getElementById('lp_rep_print').addEventListener('click', () => window.print());
    MailBox(document.getElementById('lp_rep_mail'), user, own);
}

function ContactState(c) {
    if (!c.active) return ' <span class="badge text-bg-secondary">leiratkozott / szünetel</span>';
    return c.confirmed_at ? '' : ' <span class="badge text-bg-warning">még nem fogadta el</span>';
}

// heti jelentes e-mailben szulonek / tanarnak (report_contacts tabla + weekly-report edge fuggveny)
async function MailBox(box, user, own) {
    let list = [], missing = false;
    try { list = await store.reportContacts(user.id); } catch (e) { missing = true; }
    const Draw = () => {
        box.innerHTML = `<h3><i class="fa-solid fa-envelope me-2"></i>Heti jelentés e-mailben</h3>
            <p class="small text-muted mb-2">${own ? 'Add meg' : 'Megadhatod'} egy szülő vagy tanár e-mail címét: minden vasárnap este automatikus összefoglalót kap, ha a neki küldött levélben elfogadja (${own ? 'a heted' : 'a diák hete'}: aktív napok, feladatok, új szavak, hibák). A levél alján egy kattintással leiratkozhat.</p>
            ${missing ? '<div class="small text-danger">A heti e-mail még nincs bekapcsolva. Szólj az oldal fejlesztőjének (hibakód: DB-heti-email).</div>' : `
            ${list.map(c => `<div class="d-flex flex-wrap align-items-center gap-2 border-bottom py-1 small">
                <span class="flex-grow-1"><b>${esc(c.name || c.relation)}</b> <span class="text-muted">(${esc(c.relation)})</span> · ${esc(c.email)}
                ${ContactState(c)}${c.last_sent_at ? ` <span class="text-muted">· utoljára: ${new Date(c.last_sent_at).toLocaleDateString('hu-HU')}</span>` : ''}</span>
                ${c.confirmed_at ? '' : `<button class="btn btn-sm btn-light" data-inv="${esc(c.id)}">Felkérés küldése</button>`}
                <button class="btn btn-sm btn-light" data-tog="${esc(c.id)}">${c.active ? 'Szüneteltet' : 'Újraindít'}</button>
                <button class="btn btn-sm btn-light text-danger" data-del="${esc(c.id)}" title="Törlés"><i class="fa-solid fa-trash"></i></button></div>`).join('')}
            <form class="row g-2 mt-1" id="lp_rm_form">
                <div class="col-sm-5"><input class="form-control form-control-sm" type="email" name="email" required maxlength="200" placeholder="e-mail cím"></div>
                <div class="col-sm-3"><input class="form-control form-control-sm" name="name" maxlength="80" placeholder="név (pl. Anya)"></div>
                <div class="col-sm-2"><select class="form-select form-select-sm" name="rel"><option>szülő</option><option>tanár</option><option>egyéb</option></select></div>
                <div class="col-sm-2"><button class="btn btn-sm btn-lp w-100">Hozzáad</button></div>
            </form>
            ${list.some(c => c.active && c.confirmed_at) ? '<button class="btn btn-sm btn-outline-secondary mt-2" id="lp_rm_now"><i class="fa-solid fa-paper-plane me-1"></i>Küldés most (próba)</button>' : ''}
            <span class="small ms-2" id="lp_rm_msg"></span>`}`;
        if (missing) return;
        const msg = () => document.getElementById('lp_rm_msg');
        const SendInvite = async id => {
            msg().innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Küldöm a felkérést…';
            try { await store.reportInvite(id); msg().innerHTML = '<span class="text-success">Elküldtük neki a felkérést. A heti levél akkor indul, ha elfogadja.</span>'; }
            catch (ex) { msg().innerHTML = `<span class="text-danger">${esc(ex.message)}</span>`; }
        };
        box.querySelectorAll('[data-inv]').forEach(b => b.addEventListener('click', () => SendInvite(b.dataset.inv)));
        document.getElementById('lp_rm_form').addEventListener('submit', async e => {
            e.preventDefault();
            const f = e.target;
            try {
                const c = await store.reportContactAdd({ student_id: user.id, email: f.email.value.trim().toLowerCase(), name: f.name.value.trim(), relation: f.rel.value });
                list.push(c); Draw(); await SendInvite(c.id);
            } catch (ex) { msg().innerHTML = `<span class="text-danger">${esc(/duplicate|unique/i.test(ex.message) ? 'Ez a cím már szerepel.' : ex.message)}</span>`; }
        });
        box.querySelectorAll('[data-del]').forEach(b => b.addEventListener('click', async () => {
            await store.reportContactRemove(b.dataset.del).catch(() => {}); list = list.filter(c => c.id !== b.dataset.del); Draw();
        }));
        box.querySelectorAll('[data-tog]').forEach(b => b.addEventListener('click', async () => {
            const c = list.find(x => x.id === b.dataset.tog);
            try { await store.reportContactUpdate(c.id, { active: !c.active }); c.active = !c.active; Draw(); } catch (ex) { msg().textContent = ex.message; }
        }));
        const now = document.getElementById('lp_rm_now');
        if (now) now.addEventListener('click', async () => {
            now.disabled = true; msg().innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Küldöm…';
            try {
                const r = await store.reportSendNow(user.id);
                msg().innerHTML = r.sent ? `<span class="text-success">Elküldve ${r.sent} címre. ✓</span>` : `<span class="text-danger">${esc((r.errors || []).join('; ') || 'Nem ment ki levél.')}</span>`;
                list = await store.reportContacts(user.id).catch(() => list);
            } catch (ex) { msg().innerHTML = `<span class="text-danger">${esc(ex.message)}</span>`; }
            now.disabled = false;
        });
    };
    Draw();
}
