// AI segito panel (a lebego segito gombbol nyilik, js/help.js; a PLM portal_ai mintajara). Tudja, melyik oldalon vagy.
import * as store from './store.js';
import { esc, toast } from './ui.js';
import { MODULES, TYPES } from './modules.js';
import { EXAMS } from './data/exams.js';
import { phoneticHu } from './phonetic.js';
import { featureOn, featureOfPath } from './features.js';
import { examsOpen, examHelp, gameOn } from './fairplay.js';
import { initHelp, placeHelp } from './help.js';

let history = [];
let pageContext = { title: 'Kezdőlap', text: '' };

// az oldal fo helyei: az AI ezekre visz el, es a "Hova menjek?" gomb AI nelkul is felsorolja oket
const PAGES = [
    ['#/', 'Kezdőlap', 'kezdolap fooldal'],
    ['#/learn', 'Tananyag (minden lecke)', 'tananyag lecke tanulas'],
    ['#/learn/grammar', 'Nyelvtan', 'nyelvtan grammar igeido'],
    ['#/learn/reading', 'Olvasás, történetek', 'olvasas tortenet konyv szoveg'],
    ['#/learn/writing', 'Levélírás', 'level iras email panasz foglalas allas'],
    ['#/learn/speaking', 'Beszéd', 'beszed szobeli kiejtes mikrofon'],
    ['#/speak', 'Beszédgyakorló (vizsgatémák, képleírás, szerepjáték)', 'beszed szobeli beszelgetes szerepjatek kepleiras kiejtes mikrofon'],
    ['#/bank/reading', 'Közös feladatbank: AI-val írt olvasmányok', 'uj olvasmany tortenet ai bank generalas'],
    ['#/bank/letter', 'Közös feladatbank: AI-val írt levélfeladatok', 'uj level feladat ai bank'],
    ['#/books', 'Könyvtár: új könyv íratása AI-val (szint, műfaj, hossz)', 'uj konyv ai iras regeny fejezet'],
    ['#/bank/book', 'Közös feladatbank: AI-val írt könyvek', 'ai konyv bank jovahagyas'],
    ['#/summary', 'Nyelvtan röviden: a 12 igeidő, a szenvedő, a műveltetés, a tudok, a kell és a feltételes egy lapon, mikor kell és mire jó', 'nyelvtan roviden osszefoglalo attekintes tablazat igeido melyik mikor kell'],
    ['#/course', 'Nyelvtani leckék: szintenként (A1-C1) sorba rendezett nyelvtan, lépésenként magyarázat és sok gyakorlás', 'nyelvtan tanfolyam kurzus igeido szint lecke present simple egyszeru jelen'],
    ['#/course/basics', 'Alapok gyorsan, 3 alkalom alatt: a meglévő tudás átnézése a módszerrel', 'alap alapok attekintes atnezes elolrol ismetles'],
    ['#/gram', 'Nyelvtan gyakorló: minden igeidő, feltételes mód, műveltetés, szenvedő külön vagy vegyesen', 'nyelvtan igeido present past perfect feltetel conditional if wish muveltetes have something done szenvedo passive'],
    ['#/drill', 'Végtelen mondatgyakorló (szórend, igeidők)', 'szorend mondat gyakorlo gyakorlas igeido kerdes tagadas'],
    ['#/verbs', 'Rendhagyó igék', 'rendhagyo ige igek went gone'],
    ['#/phrases', 'Kifejezések gyűjteménye magyarázattal (fordulatok, szólások, szókapcsolatok)', 'kifejezes kifejezesek szolas idioma idiom fordulat szokapcsolat'],
    ['#/phrasal', 'Phrasal verbs igénként', 'phrasal verb igei kifejezes get up look after'],
    ['#/base', 'Sokjelentésű igék: get, take, make, put, go...', 'sokjelentesu ige get take make put jelentese'],
    ['#/glossary', 'Szószedetem', 'szoszedet szavak szotar'],
    ['#/review', 'Ismétlés (szókártyák)', 'ismetles kartya gyakorlas'],
    ['#/mistakes', 'Hibáim', 'hiba hibaim'],
    ['#/solo', 'Felkészülés tanár nélkül: szóbeli és levél lépésenként', 'szobeli level tanar nelkul egyedul felkeszules'],
    ['#/oral', 'AI szóbeli vizsgáztató hanggal, pontozással (egy vizsgarész külön is)', 'szobeli vizsga vizsgaztato beszed'],
    ['#/essay', 'Levél- és esszéjavítás pontszámmal, A1–C1', 'level essze fogalmazas javitas pontozas'],
    ['#/pron/hear', 'Kiejtés: felveszed a hangod, és az AI meghallgatja', 'kiejtes hang felvetel mikrofon'],
    ['#/exams', 'Próbavizsgák', 'vizsga probavizsga ecl origo bme languagecert cambridge'],
    ['#/booking', 'Órafoglalás tanárnál', 'ora foglalas idopont tanar naptar dij'],
    ['#/placement', 'Gyors szintfelmérő (3 perc): mi a szinted, mivel kezdj, mit nézz át', 'szint szintfelmero teszt honnan mivel kezdjem'],
    ['#/profile', 'Profilom, beállítások', 'profil beallitas jelszo'],
    ['#/ai-jobs', 'AI-kéréseim: mi készül, mi akadt el és miért (könyvírás, pontozás stb.)', 'ai keres allapot elakadt hiba konyv felkesz folytat'],
    ['#/contact', 'Kapcsolat, hibabejelentés', 'kapcsolat hiba bejelentes email kerdes keres panasz uzenet'],
];
const Plain = t => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

function SiteMap() {
    const u = store.currentUser() || {};
    const pages = [...PAGES, ...(u.role === 'teacher' || u.role === 'admin' ? [['#/teacher', 'Tanári felület: diákjaim', '']] : []), ...(u.role === 'admin' ? [['#/admin', 'Admin: felhasználók, szerepek', ''], ['#/settings', 'Beállítások: ki mit lát, AI-keretek, AI-költség', '']] : [])];
    const { app, mine } = store.settingsNow();
    const shown = pages.filter(p => { const f = featureOfPath(p[0].slice(1)); return !f || featureOn(f.id, u, app, mine); });
    pages.length = 0; pages.push(...shown);
    const order = ['grammar', 'writing', 'speaking', 'reading'];
    const mods = [...MODULES].sort((a, b) => order.indexOf(a.type) - order.indexOf(b.type));
    return 'Oldalak:\n' + pages.map(p => `${p[0]} = ${p[1]}`).join('\n') +
        '\nPróbavizsgák (#/exam/ID):\n' + EXAMS.filter(e => !e.full || e.set === 1).map(e => `${e.id} ${e.level} ${e.exam || ''}${e.full ? ` (1. teljes; a továbbiak -t2, -t3… végűek)` : ' (rövid)'}`).join('; ') +
        '\nLeckék (#/m/ID), típus és szint szerint:\n' + mods.map(m => `${m.id} | ${(TYPES[m.type] || {}).name || m.type} ${m.level} | ${m.title}`).join('\n');
}

// a valaszban levo [[go:...]] es [[do:...]] jelolesek -> gombok
function ParseActions(text) {
    const acts = [];
    const clean = String(text).replace(/\[\[(go|do):([^\]]{1,300})\]\]/g, (all, kind, body) => {
        const parts = body.split('|').map(x => x.trim());
        if (kind === 'go') {
            const path = parts[0];
            if (/^#\/[\w\/-]*$/.test(path)) acts.push({ kind, path, label: parts[1] || 'Megnyitás' });
        } else {
            const args = {};
            for (const p of parts.slice(1)) { const i = p.indexOf('='); if (i > 0) args[p.slice(0, i).trim()] = p.slice(i + 1).trim(); }
            if (parts[0] === 'add_word' && args.word) acts.push({ kind, type: 'add_word', args, label: `Szószedetbe: ${args.word}${args.meaning ? ' = ' + args.meaning : ''}` });
            if (parts[0] === 'book' && /^\d{4}-\d{2}-\d{2} \d{1,2}:\d{2}$/.test(args.when || '')) acts.push({ kind, type: 'book', args, label: `Óra foglalása: ${args.when}` });
        }
        return '';
    }).trim();
    return { text: clean, acts: acts.slice(0, 4) };
}

async function RunAction(a) {
    if (a.type === 'add_word') {
        const { existed } = await store.glossaryAdd({ word: a.args.word, meaning: a.args.meaning || '', phonetic: phoneticHu(a.args.word).phon, source: 'AI segítő' });
        document.dispatchEvent(new CustomEvent('lp:glossary-changed'));
        return existed ? `„${a.args.word}” már benne volt a szószedetedben.` : `„${a.args.word}” bekerült a szószedetedbe.`;
    }
    if (a.type === 'book') {
        const me = store.currentUser();
        const { bookingState } = await import('./views/booking.js');
        const teachers = await store.teachersList();
        const teacherId = bookingState().teacherId || me.teacher_id || (teachers.find(t => t.role === 'teacher') || {}).id;
        if (!teacherId) throw new Error('Nincs kiválasztott tanár. Nyisd meg az Órafoglalást.');
        const [d, t] = a.args.when.split(' ');
        const from = new Date(d + 'T00:00:00'), to = new Date(from); to.setDate(to.getDate() + 1);
        const [h, m] = t.split(':').map(Number);
        const slot = (await store.slotsList(teacherId, from, to)).find(s => { const x = new Date(s.starts_at); return x.getHours() === h && x.getMinutes() === m; });
        if (!slot) throw new Error('Ebben az időpontban nincs meghirdetett óra.');
        if (slot.booked) throw new Error('Ez az időpont már foglalt.');
        await store.slotBook(slot.id, 'AI segítővel foglalva');
        if (location.hash.startsWith('#/booking')) window.dispatchEvent(new HashChangeEvent('hashchange'));
        return `Lefoglalva: ${a.args.when}, ${slot.teacher_name || ''}${slot.price != null ? ', ' + slot.price.toLocaleString('hu-HU') + ' Ft' : ''}.`;
    }
    throw new Error('Ismeretlen művelet.');
}

function LocalGuess(text) {
    const q = Plain(text);
    return PAGES.filter(p => p[2].split(' ').some(k => k.length > 2 && q.includes(k))).slice(0, 4).map(p => ({ kind: 'go', path: p[0], label: p[1] }));
}

const QUICK = [
    ['Hová menjek?', null],
    ['Fordíts nekem', null],
    ['Magyarázd el egyszerűen', 'Magyarázd el egyszerűen, magyarul, példákkal azt, amit most tanulok.'],
    ['Adj gyakorló mondatokat', 'Adj 5 gyakorló mondatot a mostani anyaghoz, magyarul megadva, hogy én fordítsam le angolra. A megoldást csak akkor írd meg, ha kérem.'],
    ['Mondatépítő feladat', 'Adj 4 mondatpárt, amit nekem kell összefűznöm egy-egy kötőszóval (and, but, so, because, although, which, when). A megoldást csak akkor írd meg, ha kérem.'],
    ['to vagy for?', 'Magyarázd el röviden, mikor használok to-t és mikor for-t, és adj 5 kitöltős feladatot.'],
];

export function setAiContext(title, text = '') { pageContext = { title, text: String(text).slice(0, 4000) }; }

function Panel() { return document.getElementById('ai_panel'); }

function Draw() {
    const p = Panel();
    p.innerHTML = `
        <div class="ai-head"><i class="fa-solid fa-robot"></i><span class="t">AI segítő</span>
            <button data-act="clear" title="Új beszélgetés"><i class="fa-solid fa-rotate-left"></i></button>
            <button data-act="close" title="Bezár"><i class="fa-solid fa-xmark"></i></button></div>
        <div class="ai-body" id="ai_body"></div>
        <div class="ai-quick">${QUICK.map((q, i) => `<button data-quick="${i}">${esc(q[0])}</button>`).join('')}</div>
        <div class="ai-foot"><textarea class="form-control" id="ai_input" placeholder="Kérdezz bármit magyarul vagy angolul…"></textarea>
            <button class="btn btn-lp" data-act="send"><i class="fa-solid fa-paper-plane"></i></button></div>`;
    RenderMessages();
}

function RenderMessages() {
    const b = document.getElementById('ai_body');
    if (!b) return;
    const intro = store.isDemo()
        ? '<div class="ai-msg err">Bemutató módban az AI nem érhető el. A „Hová menjek?” gomb így is működik.</div>'
        : `<div class="ai-msg bot">Szia! Itt vagyok: <b>${esc(pageContext.title)}</b>. Kérdezz nyelvtant, kérj fordítást vagy gyakorló mondatokat, írd be egy mondatodat és kijavítom, vagy mondd meg, hová vigyelek (pl. „foglalj órát csütörtök 17-re”). Amit helyetted csinálnék, azt előbb jóváhagyod.</div>`;
    const ex = store.isDemo() || gameOn() ? [] : examsOpen();
    const rule = ex.length ? `<div class="ai-msg err"><b>Próbavizsga közben vagy: ${esc(ex.map(x => x.title).join(', '))}.</b> Kérdezhetsz, de ha válaszolok, a vizsgád onnantól érvénytelen, mert az igazi vizsgán sem kérhetsz segítséget. Előtte még megkérdezem, biztosan akarod-e.</div>` : '';
    b.innerHTML = intro + rule + history.map((m, i) => {
        if (m.role === 'user') return `<div class="ai-msg user">${esc(m.content)}</div>`;
        const { text, acts } = m.err ? { text: m.content, acts: m.acts || [] } : ParseActions(m.content);
        const all = [...acts, ...(m.acts && !m.err ? m.acts : [])];
        return `<div class="ai-msg ${m.err ? 'err' : 'bot'}">${esc(text)}${all.length ? `<div class="ai-acts">${all.map((a, j) => a.kind === 'go'
            ? `<a class="btn btn-sm btn-ink" href="${esc(a.path)}" data-go><i class="fa-solid fa-arrow-right me-1"></i>${esc(a.label)}</a>`
            : `<button class="btn btn-sm btn-lp" data-do="${i}.${j}"><i class="fa-solid fa-wand-magic-sparkles me-1"></i>${esc(a.label)}</button>`).join('')}</div>` : ''}${m.confirm !== undefined ? `<div class="ai-confirm" lang="hu">Megcsináljam? <b>${esc(all[m.confirm].label)}</b><div class="mt-1"><button class="btn btn-sm btn-lp" data-yes="${i}">Igen, csináld</button> <button class="btn btn-sm btn-light" data-no="${i}">Mégse</button></div></div>` : ''}${m.ask ? `<div class="d-flex flex-wrap gap-1 mt-2"><button class="btn btn-sm btn-ink" data-nohelp="${i}">Nem kérdezek, folytatom a vizsgát</button><button class="btn btn-sm btn-outline-danger" data-help="${i}">Kérdezek, legyen érvénytelen</button></div>` : ''}</div>`;
    }).join('');
    b.scrollTop = b.scrollHeight;
}

async function Send(text) {
    text = text.trim();
    if (!text) return;
    // folyamatban levo probavizsga: elobb figyelmeztetunk, es csak megerosites utan kerdezunk
    if (!store.isDemo() && !gameOn() && examsOpen().length) {
        for (const m of history) if (m.ask) NoHelp(m);
        const q = { role: 'user', content: text, local: true };
        history.push(q, { role: 'assistant', local: true, ask: q, content: 'Biztosan kérdezel? Az igazi vizsgán nem kérhetsz segítséget, ezért ha válaszolok, a próbavizsgád érvénytelen lesz. Végig tudod csinálni gyakorlásként, de az eredménye nem számít.' });
        return RenderMessages();
    }
    history.push({ role: 'user', content: text });
    return Ask(text);
}

function NoHelp(m) { delete m.ask; m.content = 'Rendben, ezt nem válaszoltam meg, a vizsgád érvényes maradt. Sok sikert!'; }

// withHelp: a diak vallalta, hogy a vizsgaja ervenytelen lesz; csak akkor lesz az, ha tenyleg jott valasz
async function Ask(text, withHelp = false) {
    history.push({ role: 'assistant', content: '…', pending: true });
    const at = history[history.length - 1];
    const Put = m => { const i = history.indexOf(at); if (i >= 0) history[i] = m; };
    RenderMessages();
    try {
        const msgs = history.filter(m => !m.pending && !m.err && !m.local).slice(-12).map(m => ({ role: m.role, content: m.content }));
        const r = await store.aiCall('chat', { messages: msgs, context: pageContext, level: (store.currentUser() || {}).level, site: SiteMap() }, { examHelp: withHelp });
        if (withHelp) examHelp();
        Put({ role: 'assistant', content: r.text });
    } catch (e) {
        const guess = LocalGuess(text);
        Put({ role: 'assistant', content: e.message + (withHelp ? ' Nem kaptál választ, ezért a vizsgád érvényes maradt.' : '') + (guess.length ? ' Ezek az oldalak illenek a kérdésedhez:' : ''), err: true, acts: guess });
    }

    RenderMessages();
}

export function openAi(prefill) {
    const p = Panel();
    if (!p.innerHTML) Draw();
    p.classList.add('on');
    document.getElementById('ai_btn').classList.add('on');
    placeHelp();
    if (prefill) Send(prefill);
}

function Close() {
    Panel().classList.remove('on');
    document.getElementById('ai_btn').classList.remove('on');
    requestAnimationFrame(placeHelp);
}

// az athelyezett gomb mellett nyiljon az ablak (telefonon mindig a teljes szelesseget kitolti)
function PlacePanel() {
    const p = Panel();
    p.style.cssText = '';
    if (window.innerWidth < 768 || !p.classList.contains('on')) return;
    const b = document.getElementById('help_btn');
    const w = document.documentElement.clientWidth, x = b.offsetLeft, y = b.offsetTop, s = b.offsetWidth;
    const left = x + s / 2 > w / 2 ? x - p.offsetWidth - 10 : x + s + 10;
    const min = Math.min(document.querySelector('.lp-nav')?.offsetHeight || 0, 90) + 8;
    Object.assign(p.style, {
        left: Math.max(12, Math.min(left, w - p.offsetWidth - 12)) + 'px',
        top: Math.max(min, Math.min(y + s - p.offsetHeight, window.innerHeight - p.offsetHeight - 12)) + 'px',
        right: 'auto', bottom: 'auto',
    });
}

export function initAi() {
    initHelp({ onPlace: PlacePanel });
    document.getElementById('ai_btn').addEventListener('click', () => {
        const p = Panel();
        if (p.classList.contains('on')) { Close(); }
        else { Draw(); openAi(); }
    });
    Panel().addEventListener('click', (e) => {
        if (e.target.closest('[data-go]') && window.innerWidth < 768) { Close(); }
        const b = e.target.closest('[data-act],[data-quick],[data-do],[data-yes],[data-no],[data-help],[data-nohelp]');
        if (!b) return;
        if (b.dataset.nohelp) { NoHelp(history[+b.dataset.nohelp]); RenderMessages(); return Close(); }
        if (b.dataset.help) {
            const i = +b.dataset.help, q = history[i].ask;
            delete q.local;
            history.splice(i, 1);
            return Ask(q.content, true);
        }
        if (b.dataset.do) { const [i, j] = b.dataset.do.split('.').map(Number); history[i].confirm = j; return RenderMessages(); }
        if (b.dataset.no) { delete history[+b.dataset.no].confirm; return RenderMessages(); }
        if (b.dataset.yes) {
            const m = history[+b.dataset.yes];
            const { acts } = m.err ? { acts: m.acts || [] } : ParseActions(m.content);
            const a = [...acts, ...(m.acts && !m.err ? m.acts : [])][m.confirm];
            delete m.confirm;
            b.disabled = true;
            RunAction(a).then(msg => { history.push({ role: 'assistant', content: msg, local: true }); toast(msg); })
                .catch(ex => history.push({ role: 'assistant', content: ex.message, err: true }))
                .finally(RenderMessages);
            return;
        }
        if (b.dataset.quick !== undefined) {
            const q = QUICK[+b.dataset.quick];
            if (q[0] === 'Hová menjek?') { history.push({ role: 'assistant', content: 'Ide tudlak elvinni (vagy írd le, mit szeretnél, és megkeresem):', acts: PAGES.map(p => ({ kind: 'go', path: p[0], label: p[1] })), local: true }); return RenderMessages(); }
            if (q[0] === 'Fordíts nekem') { const i = document.getElementById('ai_input'); i.value = 'Fordítsd le (magyarról angolra vagy angolról magyarra), kiejtéssel: '; i.focus(); return; }
            return Send(q[1]);
        }
        if (b.dataset.act === 'close') { Close(); }
        if (b.dataset.act === 'clear') { history = []; RenderMessages(); }
        if (b.dataset.act === 'send') { const i = document.getElementById('ai_input'); Send(i.value); i.value = ''; }
    });
    Panel().addEventListener('keydown', (e) => {
        if (e.target.id === 'ai_input' && e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            Send(e.target.value);
            e.target.value = '';
        }
    });
}

export function setAiVisible(on) { document.getElementById('ai_btn').style.display = on ? '' : 'none'; if (!on) Panel().classList.remove('on'); requestAnimationFrame(placeHelp); }
