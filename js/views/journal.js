// „Angolul gondolkodom” napló: minden nap egy rövid kérdés a saját életedről, angolul válaszolsz,
// az AI kijavítja (hibák a Hibáim közé, elírt szavak a szótárfüzetbe), és visszanézheted a korábbi napokat.
// Tárolás: a meglévő writings táblában, module_id = 'journal:ÉÉÉÉ-HH-NN' (új SQL nem kell).
import * as store from '../store.js';
import { esc, levelBadge } from '../ui.js';
import { setAiContext, openAi } from '../ai.js';
import { logActivity } from '../activity.js';
import { phoneticHu } from '../phonetic.js';

// sajat kerdesek; a: alap (A1-A2), b: kozep (B1), c: halado (B2-C1)
const PROMPTS = {
    a: [
        ['What did you eat today? Did you like it?', 'Mit ettél ma? Ízlett?'],
        ['Describe your morning. What time did you get up?', 'Írd le a reggeledet. Mikor keltél?'],
        ['Who is your best friend? What is he or she like?', 'Ki a legjobb barátod? Milyen ember?'],
        ['What is the weather like today? How does it make you feel?', 'Milyen ma az idő? Hogy érzed magad tőle?'],
        ['What do you usually do at the weekend?', 'Mit szoktál csinálni hétvégén?'],
        ['Describe your room or your favourite place at home.', 'Írd le a szobádat vagy a kedvenc helyedet otthon.'],
        ['What are you wearing today? Why did you choose it?', 'Mit viselsz ma? Miért ezt választottad?'],
        ['What did you buy recently? Was it expensive?', 'Mit vettél mostanában? Drága volt?'],
        ['Write about your family. Who do you live with?', 'Írj a családodról. Kivel élsz együtt?'],
        ['What is your favourite food? Can you cook it?', 'Mi a kedvenc ételed? Meg tudod főzni?'],
        ['What did you do yesterday evening?', 'Mit csináltál tegnap este?'],
        ['What can you see from your window right now?', 'Mit látsz most az ablakodból?'],
        ['Describe a person you saw today.', 'Írj le valakit, akit ma láttál.'],
        ['What do you want to do tomorrow?', 'Mit szeretnél csinálni holnap?'],
        ['What music do you like? When do you listen to it?', 'Milyen zenét szeretsz? Mikor hallgatod?'],
        ['How do you get to work or school? How long does it take?', 'Hogyan jutsz el a munkába vagy iskolába? Mennyi idő?'],
        ['What is your favourite season and why?', 'Melyik a kedvenc évszakod, és miért?'],
        ['Write about a pet you have or would like to have.', 'Írj egy háziállatról, ami van vagy szeretnél.'],
        ['What did you do last summer?', 'Mit csináltál tavaly nyáron?'],
        ['What makes you happy? Write three things.', 'Mi tesz boldoggá? Írj hármat.'],
    ],
    b: [
        ['What was the best part of your day, and what was the most annoying?', 'Mi volt a napod legjobb és legidegesítőbb része?'],
        ['Describe a problem you solved recently. How did you do it?', 'Írj egy problémáról, amit nemrég megoldottál. Hogyan?'],
        ['If you had a free week and unlimited money, what would you do?', 'Ha lenne egy szabad heted és korlátlan pénzed, mit csinálnál?'],
        ['Write about a mistake you made and what you learned from it.', 'Írj egy hibádról, és arról, mit tanultál belőle.'],
        ['What habit would you like to change? Why is it difficult?', 'Melyik szokásodon változtatnál? Miért nehéz?'],
        ['Describe a film or series you watched recently. Would you recommend it?', 'Írj egy filmről vagy sorozatról, amit láttál. Ajánlanád?'],
        ['What have you learned this week, in English or anything else?', 'Mit tanultál ezen a héten, angolul vagy bármi mást?'],
        ['Write about a conversation you had today.', 'Írj egy beszélgetésről, ami ma volt.'],
        ['What would your perfect job look like?', 'Milyen lenne a tökéletes munkád?'],
        ['Describe a place you have visited that surprised you.', 'Írj egy helyről, ahol jártál, és meglepett.'],
        ['What are you worried about at the moment? What could help?', 'Mi miatt aggódsz most? Mi segíthetne?'],
        ['Tell the story of a funny or embarrassing moment.', 'Meséld el egy vicces vagy kínos pillanatodat.'],
        ['How has your life changed in the last five years?', 'Hogyan változott az életed az elmúlt öt évben?'],
        ['What do you think about social media? Does it make your life better?', 'Mit gondolsz a közösségi médiáról? Jobb tőle az életed?'],
        ['Write a short message to yourself one year from now.', 'Írj egy rövid üzenetet magadnak egy év múlvára.'],
        ['Why are you learning English? What will you do with it?', 'Miért tanulsz angolul? Mire fogod használni?'],
        ['Describe someone who has influenced you.', 'Írj valakiről, aki hatással volt rád.'],
        ['What did you do today that you are proud of?', 'Mit csináltál ma, amire büszke vagy?'],
        ['Plan your next holiday: where, with whom and why?', 'Tervezd meg a következő nyaralásod: hová, kivel, miért?'],
        ['What is something you used to believe but no longer do?', 'Miben hittél régen, amiben már nem?'],
    ],
    c: [
        ['Should cities ban cars from their centres? Argue for one side.', 'Ki kellene tiltani az autókat a belvárosokból? Érvelj az egyik oldal mellett.'],
        ['Reflect on a decision you are glad you made, and one you regret.', 'Gondold végig egy döntésedet, aminek örülsz, és egyet, amit bánsz.'],
        ['How will artificial intelligence change your profession in ten years?', 'Hogyan változtatja meg a mesterséges intelligencia a szakmádat tíz év alatt?'],
        ['Is it better to be a specialist or a generalist? Explain with examples.', 'Jobb szakembernek vagy sokoldalúnak lenni? Példákkal.'],
        ['Describe a tradition in your country and whether it should survive.', 'Írj egy hazai hagyományról, és arról, fenn kell-e maradnia.'],
        ['What does success mean to you, and has that changed over time?', 'Mit jelent neked a siker, és változott-e ez?'],
        ['Write about a book, article or idea that changed how you think.', 'Írj egy könyvről, cikkről vagy gondolatról, ami megváltoztatta a gondolkodásod.'],
        ['Should everyone learn a foreign language at school? Why or why not?', 'Mindenkinek tanulnia kellene idegen nyelvet az iskolában?'],
        ['Describe the biggest challenge facing young people today.', 'Mi a mai fiatalok legnagyobb kihívása?'],
        ['Imagine you could change one law. Which one, and what would happen?', 'Ha egy törvényt megváltoztathatnál, melyik lenne, és mi történne?'],
        ['Compare how your parents lived at your age with how you live now.', 'Hasonlítsd össze, hogyan élt a szüleid a te korodban és te most.'],
        ['Is working from home good for society? Weigh up the pros and cons.', 'Jó a társadalomnak az otthoni munka? Mérlegeld az előnyöket és hátrányokat.'],
        ['What would you tell your younger self, and why?', 'Mit mondanál a fiatalabb önmagadnak, és miért?'],
        ['Describe a moment when you changed your mind about someone.', 'Írj egy pillanatról, amikor megváltozott a véleményed valakiről.'],
        ['How much should tourists adapt to local customs? Give examples.', 'Mennyire kell a turistáknak alkalmazkodniuk a helyi szokásokhoz?'],
        ['Write a short opinion piece about fast fashion.', 'Írj egy rövid véleménycikket a gyorsdivatról.'],
        ['What role should the state play in people\'s health?', 'Mekkora szerepe legyen az államnak az emberek egészségében?'],
        ['Describe your ideal community. What would make it work?', 'Írd le az ideális közösséged. Mitől működne?'],
        ['Has technology made us more or less patient? Explain.', 'Türelmesebbek vagy türelmetlenebbek lettünk a technológiától?'],
        ['Reflect on what you have learned from a difficult period in your life.', 'Mit tanultál egy nehéz időszakodból?'],
    ],
};
const Band = lv => (lv === 'A1' || lv === 'A2') ? 'a' : lv === 'B1' ? 'b' : 'c';
const GOAL = { A1: 30, A2: 50, B1: 80, B2: 120, C1: 150 };
const DayNo = day => Math.floor(new Date(day + 'T12:00:00').getTime() / 86400000);
const Words = t => (String(t).trim().match(/\S+/g) || []).length;
const DayFmt = d => new Date(d + 'T12:00:00').toLocaleDateString('hu-HU', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' });

function PromptFor(level, day, shift = 0) {
    const list = PROMPTS[Band(level)];
    return list[((DayNo(day) + shift) % list.length + list.length) % list.length];
}

export async function viewJournal(main) {
    const user = store.currentUser();
    const level = user.level || 'A2';
    const today = store.localDay();
    let shift = Number(sessionStorage.getItem('lp_journal_shift_' + today) || 0);
    setAiContext('Angolul gondolkodom napló');
    const all = (await store.writingList()).filter(w => String(w.module_id).startsWith('journal:')).sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
    const days = new Set(all.map(w => w.module_id.slice(8)));
    let streak = 0;
    for (let d = new Date(today + 'T12:00:00'); ; d.setDate(d.getDate() - 1)) {
        const k = store.localDay(d);
        if (days.has(k)) streak++; else if (k !== today) break;
        if (streak > 999) break;
    }
    const todayEntry = all.find(w => w.module_id === 'journal:' + today);
    const draftKey = 'lp_journal_draft_' + today;
    const [qEn, qHu] = todayEntry?.feedback?.prompt ? [todayEntry.feedback.prompt, ''] : PromptFor(level, today, shift);

    main.innerHTML = `<div class="lp-page" style="max-width:860px">
        <div class="lp-section-title"><i class="fa-solid fa-feather-pointed"></i>Angolul gondolkodom – napló</div>
        <p class="text-muted">Minden nap pár mondat angolul a saját életedről. Nem kell tökéletesnek lennie: az a lényeg, hogy angolul fogalmazz, ne magyarból fordíts. Az AI kijavítja, a hibáid a Hibáim közé, az elírt szavak a szótárfüzetedbe kerülnek.</p>
        <div class="d-flex flex-wrap gap-3 mb-3">
            <div class="lp-box mb-0 py-2"><b>${streak}</b> nap egymás után 🔥</div>
            <div class="lp-box mb-0 py-2"><b>${days.size}</b> bejegyzés összesen</div>
            <div class="lp-box mb-0 py-2">Cél ma: <b>${GOAL[level] || 60}</b> szó ${levelBadge(level)}</div>
        </div>
        <div class="lp-box">
            <div class="small text-muted">${esc(DayFmt(today))}</div>
            <h3 class="lp-en mt-1 mb-1">${esc(qEn)}</h3>${qHu ? `<div class="small text-muted mb-2">${esc(qHu)}</div>` : ''}
            ${todayEntry ? '' : `<button class="btn btn-link btn-sm p-0 mb-2" id="lp_j_other"><i class="fa-solid fa-shuffle me-1"></i>Másik kérdést kérek</button>`}
            <textarea class="form-control lp-en" id="lp_j_text" rows="7" placeholder="Write here in English… Ne fordíts: gondold el egyszerűen, angolul." ${todayEntry ? 'disabled' : ''}>${esc(todayEntry ? todayEntry.text : (localStorage.getItem(draftKey) || ''))}</textarea>
            <div class="d-flex flex-wrap align-items-center gap-2 mt-2">
                ${todayEntry ? '<span class="text-success fw-bold"><i class="fa-solid fa-check me-1"></i>A mai bejegyzés kész.</span>' : `<button class="btn btn-lp" id="lp_j_check"><i class="fa-solid fa-wand-magic-sparkles me-1"></i>${store.isDemo() ? 'Mentés' : 'Javítsa az AI és mentés'}</button>
                <button class="btn btn-outline-secondary btn-sm" id="lp_j_help"><i class="fa-solid fa-robot me-1"></i>Elakadtam, segíts</button>`}
                <span class="ms-auto small text-muted" id="lp_j_wc"></span>
            </div>
            <div id="lp_feedback" class="mt-3">${todayEntry?.feedback?.score != null ? Feedback(todayEntry.feedback) : ''}</div>
        </div>
        <div class="lp-section-title mt-3"><i class="fa-solid fa-clock-rotate-left"></i>Korábbi bejegyzéseim</div>
        ${all.filter(w => w !== todayEntry).length ? all.filter(w => w !== todayEntry).map(w => `<details class="lp-box lp-journal-old">
            <summary><b>${esc(DayFmt(w.module_id.slice(8)))}</b> <span class="text-muted small">· ${Words(w.text)} szó${w.feedback?.score != null ? ` · ${esc(w.feedback.score)}/100` : ''}</span></summary>
            ${w.feedback?.prompt ? `<div class="small text-muted mt-2 lp-en">${esc(w.feedback.prompt)}</div>` : ''}
            <div class="lp-en mt-2" style="white-space:pre-wrap">${esc(w.text)}</div>
            ${w.feedback?.score != null ? Feedback(w.feedback) : ''}</details>`).join('') : '<div class="text-muted small">Még nincs korábbi bejegyzés. Holnap itt látod a mait. 🙂</div>'}
    </div>`;

    const ta = document.getElementById('lp_j_text');
    const Wc = () => { const n = Words(ta.value), g = GOAL[level] || 60; document.getElementById('lp_j_wc').innerHTML = `${n} / ${g} szó ${n >= g ? '✓' : ''}`; };
    Wc();
    if (todayEntry) return;
    ta.addEventListener('input', () => { localStorage.setItem(draftKey, ta.value); Wc(); });
    document.getElementById('lp_j_other').addEventListener('click', () => { shift++; sessionStorage.setItem('lp_journal_shift_' + today, shift); viewJournal(main); });
    document.getElementById('lp_j_help').addEventListener('click', () => openAi(`Naplót írok angolul erre a kérdésre: "${qEn}". Szintem: ${level}. Adj 5 egyszerű mondatkezdést és 8 hasznos szót magyar jelentéssel, de ne írd meg helyettem. Eddig ezt írtam: ${ta.value || '(még semmit)'}`));
    document.getElementById('lp_j_check').addEventListener('click', async e => {
        const text = ta.value.trim(), fb = document.getElementById('lp_feedback');
        if (Words(text) < 5) { fb.innerHTML = '<div class="text-danger small">Írj legalább néhány mondatot. 🙂</div>'; return; }
        const btn = e.currentTarget; btn.disabled = true;
        let r = { prompt: qEn };
        if (!store.isDemo()) {
            fb.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Az AI átnézi…';
            try {
                const ai = await store.aiCall('check_text', { text, level, task: `Napló (szabad írás, nem vizsga) erre a kérdésre: ${qEn}. Légy bátorító; a pontszám a nyelvhelyességet és a kifejezőkészséget tükrözze a szinthez mérten.` });
                r = { ...ai, prompt: qEn };
                for (const mk of ai.mistakes || []) store.mistakeAdd({ category: mk.category, wrong: mk.wrong, correct: mk.correct, note: mk.explanation_hu }).catch(() => {});
                for (const s of ai.misspelled || []) store.glossaryAdd({ word: s.correct, meaning: s.meaning_hu || '', phonetic: s.phonetic_hu || phoneticHu(s.correct).phon, example: `Elírtad így: ${s.wrong}`, source: 'journal' }).catch(() => {});
            } catch (ex) { fb.innerHTML = `<div class="text-danger small">${esc(ex.message)} A bejegyzést AI nélkül mentem.</div>`; }
        }
        try { await store.writingAdd('journal:' + today, text, r); } catch (ex) { fb.innerHTML = `<div class="text-danger small">Nem sikerült menteni: ${esc(ex.message)}</div>`; btn.disabled = false; return; }
        localStorage.removeItem(draftKey);
        logActivity('writing', 12);
        document.dispatchEvent(new CustomEvent('lp:glossary-changed'));
        viewJournal(main);
    });
}

function Feedback(r) {
    return `<div class="lp-tip mt-2"><b>${esc(r.score)}/100</b> – ${esc(r.summary_hu || '')}</div>
        ${(r.mistakes || []).map(x => `<div class="lp-fix"><span class="wrong">${esc(x.wrong)}</span> → <span class="right">${esc(x.correct)}</span><span class="cat">${esc(x.category || '')}</span><div class="small mt-1">${esc(x.explanation_hu || '')}</div></div>`).join('')}
        ${r.corrected ? `<div class="small fw-bold mt-2">Javított változat</div><div class="lp-en" style="white-space:pre-wrap">${esc(r.corrected)}</div>` : ''}
        ${(r.better_sentences || []).map(b => `<div class="lp-ex"><div class="text-muted small">${esc(b.original)}</div><div class="lp-en">${esc(b.improved)}</div><div class="small">${esc(b.why_hu || '')}</div></div>`).join('')}`;
}
