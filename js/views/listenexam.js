// Hallasvizsga (#/listening/xl-…): csak a hallas resz, ugy, mint az igazi vizsgan.
// Menete reszenkent: olvasasi ido -> felvetel ketszer (megallitas nelkul) -> rovid ido a valaszokra; a vegen atnezes, utana magatol beadja.
// A reszeket a js/listening/examset.js allitja ossze, a kerdesek kinezete es a pontozas a probavizsgaval kozos (exam.js).
import * as store from '../store.js';
import { esc, levelBadge } from '../ui.js';
import { setAiContext } from '../ai.js';
import { passRule, passText } from '../data/exams.js';
import { playScript, stopScript } from '../examvoice.js';
import { examLock, examUnlock, HELP_HTML } from '../fairplay.js';
import { loadListeningExam } from '../listening/examset.js';
import { AddAway, AwayHtml, PartHtml, Score } from './exam.js';

const REPEAT_PAUSE = 4, ANSWER_SECS = 20, REVIEW_SECS = 120;     // masodperc
const TEST_LINE = [['Narrator', 'This is a sound test. If you can hear this clearly, you are ready to begin.']];

const readSecs = (part) => Math.min(60, Math.max(20, part.items.length * 5));
const clock = (secs) => `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
const wordCount = (part) => part.script.map(([, line]) => line).join(' ').split(/\s+/).length;
// a gepi hang kb. 150 szot mond percenkent, es minden felvetel ketszer szol
const estimatedMinutes = (exam) => Math.round((exam.parts.reduce((secs, p) => secs + readSecs(p) + wordCount(p) * 0.8 + REPEAT_PAUSE + ANSWER_SECS, 0) + REVIEW_SECS) / 60);

export async function viewListenExam(main, id) {
    const exam = await loadListeningExam(id);
    if (!exam) { main.innerHTML = '<div class="lp-page"><div class="lp-box">Nincs ilyen hallásvizsga. <a href="#/listening">Vissza</a></div></div>'; return; }
    setAiContext(`Hallásvizsga: ${exam.title}`);
    drawIntro(main, exam);
}

function drawIntro(main, exam) {
    const total = exam.parts.reduce((n, p) => n + p.items.length, 0);
    main.innerHTML = `<div class="lp-page"><div class="lp-box" style="max-width:820px;margin:0 auto">
        <a href="#/listening" class="small"><i class="fa-solid fa-arrow-left me-1"></i>Hallás utáni értés</a>
        <h2 class="mt-2" style="font-size:24px;font-weight:700">${esc(exam.title)} ${levelBadge(exam.level)}</h2>
        <table class="table table-sm"><thead><tr><th>Rész</th><th class="text-end">Kérdés</th></tr></thead>
            <tbody>${exam.parts.map((p, i) => `<tr><td>${i + 1}. ${esc(p.title)}</td><td class="text-end">${p.items.length}</td></tr>`).join('')}</tbody>
            <tfoot><tr><th>Összesen, kb. ${estimatedMinutes(exam)} perc</th><th class="text-end">${total}</th></tr></tfoot></table>
        <div class="lp-tip"><b>Így megy:</b> minden rész előtt van időd elolvasni a kérdéseket. Utána a felvétel magától elindul, és kétszer szól. Megállítani, lassítani és visszatekerni nem lehet, ezért olyankor kezdd el, amikor végig ráérsz. A felvételt gépi hang mondja.</div>
        <button class="btn btn-outline-secondary btn-lg me-2" id="lp_le_test"><i class="fa-solid fa-volume-high me-2"></i>Hangpróba</button>
        <button class="btn btn-lp btn-lg" id="lp_le_start"><i class="fa-solid fa-play me-2"></i>Kezdés</button>
    </div></div>`;
    document.getElementById('lp_le_test').addEventListener('click', () => playScript(TEST_LINE, () => {}));
    document.getElementById('lp_le_start').addEventListener('click', () => runExam(main, exam));
}

async function runExam(main, exam) {
    stopScript();
    const st = { started: Date.now(), answers: {}, plays: {}, submitted: false, ai: {} };
    main.innerHTML = `<div class="lp-page">
        <div class="lp-exam-bar"><div class="me-auto" role="status"><small>${esc(exam.title)}</small><br><b id="lp_le_state"></b></div>
            <span id="lp_le_clock" class="lp-clock"></span><button class="btn btn-sm btn-lp" id="lp_le_next" hidden></button></div>
        <div id="lp_le_help"></div>
        ${exam.parts.map((p, i) => `<div class="lp-box lp-exam-part" id="lp_part_${i}" data-noword hidden>${PartHtml(exam, { ...p, script: null, minutes: Math.max(1, Math.round(wordCount(p) * 0.8 / 60)) }, i, st)}</div>`).join('')}
    </div>`;
    const el = (id) => document.getElementById(id);
    const bar = el('lp_le_clock'), nextButton = el('lp_le_next');
    const alive = () => !st.submitted && document.body.contains(bar);
    const say = (text) => { if (alive()) el('lp_le_state').textContent = text; };

    main.querySelectorAll('[data-ans]').forEach(field => field.addEventListener(field.type === 'text' ? 'input' : 'change', () => {
        st.answers[field.dataset.ans] = field.type === 'radio' ? Number(field.value) : field.value;
    }));
    examLock(alive, secs => AddAway(st, secs), {
        key: 'lp_exam_' + exam.id, title: exam.title, started: st.started, until: st.started + (estimatedMinutes(exam) + 10) * 60000, keep: false,
        onHelp: at => { st.help = at; if (alive()) el('lp_le_help').innerHTML = HELP_HTML; },
    });

    // visszaszamlalas; a gombbal elobb is tovabb lehet menni
    const wait = (secs, buttonText) => new Promise(resolve => {
        const end = Date.now() + secs * 1000;
        const finish = () => { clearInterval(timer); nextButton.hidden = true; bar.textContent = ''; resolve(); };
        const tick = () => { const left = Math.ceil((end - Date.now()) / 1000); if (left <= 0 || !alive()) finish(); else bar.textContent = clock(left); };
        const timer = setInterval(tick, 250);
        nextButton.textContent = buttonText || '';
        nextButton.hidden = !buttonText;
        nextButton.onclick = finish;
        tick();
    });
    const play = (script) => new Promise(resolve => playScript(script, resolve));

    for (const [i, part] of exam.parts.entries()) {
        exam.parts.forEach((_, j) => { el(`lp_part_${j}`).hidden = j !== i; });
        window.scrollTo(0, 0);
        const name = `${i + 1}. rész`;
        say(`${name}: olvasd el a kérdéseket`);
        await wait(readSecs(part), 'Elolvastam, jöhet a felvétel');
        const clips = part.clips || [part.script];
        for (const [c, clip] of clips.entries()) for (const round of [1, 2]) {
            if (!alive()) return;
            say(`${name}: ${clips.length > 1 ? `${c + 1}. felvétel, ` : ''}${round}. hallgatás`);
            await play(clip);
            if (!alive()) return;
            await wait(clips.length > 1 ? 2 : REPEAT_PAUSE);
        }
        if (!alive()) return;
        say(`${name}: fejezd be a válaszokat`);
        if (i < exam.parts.length - 1) await wait(ANSWER_SECS, 'Következő rész');
        if (!alive()) return;
    }
    exam.parts.forEach((_, j) => { el(`lp_part_${j}`).hidden = false; });
    say('Nézd át a válaszaidat');
    await wait(REVIEW_SECS, 'Beadás');
    if (!alive()) return;
    st.submitted = true;
    examUnlock();
    await saveResult(exam, st);
    drawResult(main, exam, st);
}

function result(exam, st) {
    const parts = Score(exam, st).parts;
    const got = parts.reduce((n, r) => n + r.got, 0), max = parts.reduce((n, r) => n + r.max, 0);
    return { parts, got, max, pct: Math.round(got / max * 100) };
}

async function saveResult(exam, st) {
    if (st.help) return;
    try { await store.progressSet(exam.id, result(exam, st).pct); } catch (e) { /* mentes nelkul is latja az eredmenyt */ }
}

function verdict(exam, pct) {
    const { total, min } = passRule(exam);
    if (pct >= total) return ['pass', 'Ez a hallás rész elég lenne! 🎉'];
    if (min && pct >= min) return ['fail', 'A hallás minimuma megvan, de a többi résznek húznia kellene.'];
    return ['fail', 'Ez most még kevés lenne.'];
}

function drawResult(main, exam, st) {
    const r = result(exam, st), [look, text] = verdict(exam, r.pct);
    main.innerHTML = `<div class="lp-page">
        <a href="#/listening" class="small"><i class="fa-solid fa-arrow-left me-1"></i>Hallás utáni értés</a>
        <div class="lp-box lp-result mt-2 ${st.help ? 'fail' : look}">
            <div class="d-flex flex-wrap align-items-center gap-3"><div class="lp-result-big">${r.pct}%</div>
                <div><b>${st.help ? 'Érvénytelen vizsga (segítséggel készült)' : text}</b>
                <div class="small text-muted">${r.got} jó válasz a ${r.max} kérdésből. A sikerhez a teljes vizsgán kell: ${passText(exam)}.</div></div></div>
            <div class="lp-skillbars mt-3">${r.parts.map((x, i) => `<div><div class="d-flex justify-content-between small"><span>${i + 1}. ${esc(x.p.title)}</span><b>${x.got}/${x.max}</b></div>
                <div class="progress" style="height:8px"><div class="progress-bar ${x.pct >= passRule(exam).total ? 'bg-success' : 'bg-warning'}" style="width:${x.pct}%"></div></div></div>`).join('')}</div>
            <p class="small text-muted mt-3 mb-2">Lent minden résznél újra meghallgathatod a felvételt, és el is olvashatod.</p>${AwayHtml(st)}
            <button class="btn btn-ink btn-sm mt-2" id="lp_le_again"><i class="fa-solid fa-rotate-left me-1"></i>Újra</button>
        </div>
        ${exam.parts.map((p, i) => `<div class="lp-box lp-exam-part">${PartHtml(exam, { ...p, minutes: Math.max(1, Math.round(wordCount(p) * 0.8 / 60)) }, i, st)}</div>`).join('')}
    </div>`;
    window.scrollTo(0, 0);
    document.getElementById('lp_le_again').addEventListener('click', () => drawIntro(main, exam));
    main.querySelectorAll('[data-play]').forEach(b => b.addEventListener('click', () => playScript(exam.parts[b.dataset.play].script, () => {})));
    main.querySelectorAll('[data-stop]').forEach(b => b.addEventListener('click', stopScript));
}
