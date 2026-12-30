// „Kérdezek” gomb a rajzolt tanár mellett: a tanár megáll, válaszol arra, amit épp magyaráz, aztán ott folytatja, ahol abbahagyta.
// Ha ugyanezt már kérdezte valaki, és a válasz segített neki, azt kapja a következő diák is, AI-hívás nélkül. Az új kérdésre az AI felel,
// és a diák megmondja, segített-e: ettől függ, hogy más is megkapja-e (a szabály: supabase/tanari-kerdesek.sql).
import * as store from './store.js';
import { esc, toast } from './ui.js';
import { featureOn } from './features.js';
import { answerVoice } from './answervoice.js';
import { aiLocked, examsOpen, FAIR_MSG } from './fairplay.js';

const answerLang = () => (localStorage.getItem('lp_teacher_lang') === 'en' ? 'en' : 'hu');      // a fejléc HU/EN kapcsolója

// a gomb; attr: amivel az adott oldal a kattintást felismeri, pl. 'data-act="ask"'. Üres, ha a diáknak nincs AI
export function askButton(attr, look = 'btn-outline-secondary') {
    const { app, mine } = store.settingsNow();
    return featureOn('ai', store.currentUser(), app, mine) ? `<button type="button" class="btn ${look} at-open" ${attr}><i class="fa-solid fa-hand me-2" aria-hidden="true"></i>Kérdezek</button>` : '';
}
// a tanári szövegből a puszta mondat: a táblára író jelek és a kapcsos zárójelek nélkül
export const plainTalk = (text) => text.replace(/\[\[[^\]]*\]\]/g, '').replace(/[{}]/g, '').replace(/\s+/g, ' ').trim();

// topic: a magyarázat azonosítója; title: a címe; page: amit a tanár itt elmond; speakers: akiket meg kell állítani; talking: épp beszélt-e
// task: gyakorlásnál a feladat; hidden: még nem válaszolt rá, ezért a cím és mások kérdései nem látszanak; back: a visszavivő gomb felirata
export function askTeacher({ topic, title, page, speakers, talking, task = '', hidden = false, back = talking ? 'Folytassuk a magyarázatot' : 'Vissza a magyarázathoz' }) {
    if (aiLocked()) return toast(FAIR_MSG, 5000);
    if (examsOpen().length) return toast('Megkezdett próbavizsgád van. Előbb fejezd be, utána kérdezhetsz a tanártól.', 5000);
    speakers.forEach(s => s.hold());
    const place = (withTask = true) => ({ topic, lang: answerLang(), page: `${title}\n${page}${task && withTask ? `\n\nA feladat, amin most dolgozik:\n${task}` : ''}` });
    // gyakorlásnál az is jó válasz, amit magáról a magyarázatról kérdeztek
    const places = () => (task ? [place(false), place()] : [place()]);
    const box = document.createElement('dialog');
    box.className = 'at';
    box.setAttribute('aria-labelledby', 'at_title');
    box.innerHTML = `<header><div><h2 id="at_title">Kérdezz a tanártól</h2><p>${hidden ? 'Segítek, de a megoldást nem árulom el.' : esc(title)}</p></div><button type="button" class="at-sound" data-at="sound"></button><button type="button" class="btn-close" data-at="close" aria-label="Bezárás"></button></header>
        <div class="at-log" aria-live="polite"></div>
        <form><textarea class="form-control" rows="2" maxlength="400" aria-label="A kérdésed" placeholder="Mit nem értesz? Írd le a saját szavaiddal."></textarea>
            <button class="btn btn-lp" aria-label="Kérdés elküldése"><i class="fa-solid fa-paper-plane"></i></button></form>
        <button type="button" class="btn btn-ink at-back" data-at="close"><i class="fa-solid fa-play me-2" aria-hidden="true"></i>${back}</button>`;
    document.body.append(box);
    const log = box.querySelector('.at-log'), input = box.querySelector('textarea'), send = box.querySelector('form button');
    const voice = answerVoice(speakers[0], box.querySelector('.at-sound'));
    let last = null, asked = '';        // az utolsó válasz; a kérdés, amelyhez hasonlókat mutatunk

    const Add = (html, cls = '') => { const d = document.createElement('div'); d.className = `at-item ${cls}`; d.innerHTML = html; log.append(d); d.scrollIntoView({ block: 'nearest' }); return d; };
    const Busy = (on) => { box.querySelectorAll('form button, .at-log button').forEach(b => { b.disabled = on; }); box.classList.toggle('busy', on); };
    const offered = new Map();      // felajánlott kérdés -> melyik szöveghez tartozik
    const Choices = (list) => list.map(q => { offered.set(q.id, q.page); return `<button type="button" class="at-q" data-take="${esc(q.id)}">${esc(q.question)}</button>`; }).join('');
    const Answer = (a) => {
        last = a;
        const item = Add(`<p>${esc(a.answer)}</p>${a.example ? `<p class="at-ex"><b lang="en">${esc(a.example)}</b>${esc(a.example_hu || '')}</p>` : ''}
            ${a.id ? `<div class="at-rate" data-id="${esc(a.id)}"><span>Segített ez a válasz?</span><button type="button" class="btn btn-outline-secondary" data-rate="1">Igen, értem</button><button type="button" class="btn btn-outline-secondary" data-rate="">Nem segített</button></div>` : ''}`, 'teacher');
        if (a.id) voice.answer(a.id, item);
    };
    // egy lépés: közben a tanár gondolkodik; hibánál a kérdés visszakerül a mezőbe
    const Step = async (work, question) => {
        Busy(true);
        const wait = Add('<p>Gondolkodom…</p>', 'teacher wait');
        try { const show = await work(); wait.remove(); show(); }
        catch (e) { wait.remove(); Add(`<p>${esc(e.message)}</p>`, 'err'); if (question && !input.value) input.value = question; }
        Busy(false);
    };
    const AskAi = async (question, again = false) => {
        const { currentUser, aiCall } = store;
        const a = await aiCall('ask_teacher', { ...place(), title, question, prev: last?.id || '', again, level: currentUser()?.level }, { title });
        return () => Answer(a);
    };
    const Ask = (question) => Step(async () => {
        asked = question;
        const similar = [];
        for (const p of places()) {
            const found = await store.askFind(p, question, !!last);
            if (found.hit) return () => Answer(found.hit);
            similar.push(...found.similar.map(q => ({ ...q, page: p.page })));
        }
        if (!similar.length) return AskAi(question);
        return () => Add(`<p>Erre gondoltál?</p>${Choices(similar.slice(0, 3))}<button type="button" class="at-q other" data-at="new">Nem, én mást kérdezek</button>`, 'teacher');
    }, question);

    box.querySelector('form').addEventListener('submit', (e) => {
        e.preventDefault();
        const question = input.value.trim();
        if (!question || box.classList.contains('busy')) return;
        input.value = '';
        voice.unlock();
        Add(`<p>${esc(question)}</p>`, 'me');
        Ask(question);
    });
    box.addEventListener('keydown', (e) => e.stopPropagation());       // az oldal saját billentyűi (Enter, Szóköz) ne kapják meg
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); box.querySelector('form').requestSubmit(); } });
    box.addEventListener('click', (e) => {
        if (e.target === box) { box.close(); return; }       // a sötét részre koppintott
        const b = e.target.closest('button');
        if (!b) return;
        voice.unlock();
        if (b.dataset.at === 'close') box.close();
        else if (b.dataset.at === 'sound') voice.toggle();
        else if (b.dataset.voice) voice.press(b.dataset.voice);
        else if (b.dataset.at === 'new') { const question = asked; b.closest('.at-item').remove(); Step(() => AskAi(question), question); }
        else if (b.dataset.at === 'again') { b.remove(); Step(() => AskAi(last.question, true)); }
        else if (b.dataset.take) {
            const question = asked, text = b.textContent;
            b.closest('.at-item').remove();
            if (!question) Add(`<p>${esc(text)}</p>`, 'me');
            Step(async () => { const a = await store.askTake(b.dataset.take, offered.get(b.dataset.take), question); return a ? () => Answer(a) : AskAi(question || text); }, question);
        } else if (b.dataset.rate !== undefined) Rate(b.closest('.at-rate'), !!b.dataset.rate);
    });
    const Rate = async (row, helped) => {
        row.querySelectorAll('button').forEach(b => { b.disabled = true; });
        try { await store.askRate(row.dataset.id, helped); } catch (e) { row.querySelectorAll('button').forEach(b => { b.disabled = false; }); toast(e.message, 4000); return; }
        row.innerHTML = helped ? '<span><i class="fa-solid fa-check me-2" aria-hidden="true"></i>Örülök! Ha más is ezt kérdezi, ő is ezt a választ kapja.</span>'
            : `<span>Köszönöm, hogy szóltál.</span>${last?.id === row.dataset.id ? '<button type="button" class="btn btn-outline-secondary" data-at="again">Magyarázd el másképp</button>' : ''}`;
    };
    // másik oldalra lépve vagy kiléptetéskor a tanár nem folytatja
    const Leave = () => { talking = false; box.close(); };
    window.addEventListener('hashchange', Leave);
    document.addEventListener('lp:locked', Leave);
    box.addEventListener('close', () => {
        window.removeEventListener('hashchange', Leave);
        document.removeEventListener('lp:locked', Leave);
        voice.close();
        box.remove();
        if (talking) speakers.forEach(s => s.release()); else speakers.forEach(s => s.stop());
    });
    box.showModal();
    input.focus();
    if (store.isDemo()) { Add('<p>Bemutató módban a tanár nem tud válaszolni.</p>', 'err'); send.disabled = true; }
    else if (!hidden) {
        const first = place(false);
        store.askFind(first).then(({ similar }) => { if (similar.length && !log.children.length) Add(`<p>Mások ezt kérdezték:</p>${Choices(similar.map(q => ({ ...q, page: first.page })))}`); });
    }
}
