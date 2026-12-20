// AI segito panel (jobb also gomb, a PLM portal_ai mintajara). Tudja, melyik oldalon vagy.
import * as store from './store.js';
import { esc } from './ui.js';

let history = [];
let pageContext = { title: 'Kezdőlap', text: '' };

const QUICK = [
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
        ? '<div class="ai-msg err">Bemutató módban az AI nem érhető el. Ha beállítod a Supabase-t és az Anthropic kulcsot (README), itt bármit kérdezhetsz.</div>'
        : `<div class="ai-msg bot">Szia! Itt vagyok: <b>${esc(pageContext.title)}</b>. Kérdezz nyelvtant, fordítást, kérj gyakorló mondatokat, vagy írd be egy mondatodat, és kijavítom.</div>`;
    b.innerHTML = intro + history.map(m => `<div class="ai-msg ${m.role === 'user' ? 'user' : (m.err ? 'err' : 'bot')}">${esc(m.content)}</div>`).join('');
    b.scrollTop = b.scrollHeight;
}

async function Send(text) {
    text = text.trim();
    if (!text) return;
    history.push({ role: 'user', content: text });
    history.push({ role: 'assistant', content: '…', pending: true });
    RenderMessages();
    try {
        const msgs = history.filter(m => !m.pending && !m.err).slice(-12).map(m => ({ role: m.role, content: m.content }));
        const r = await store.aiCall('chat', { messages: msgs, context: pageContext, level: (store.currentUser() || {}).level });
        history[history.length - 1] = { role: 'assistant', content: r.text };
    } catch (e) {
        history[history.length - 1] = { role: 'assistant', content: e.message, err: true };
    }
    RenderMessages();
}

export function openAi(prefill) {
    const p = Panel();
    if (!p.innerHTML) Draw();
    p.classList.add('on');
    document.getElementById('ai_btn').classList.add('on');
    if (prefill) Send(prefill);
}

export function initAi() {
    document.getElementById('ai_btn').addEventListener('click', () => {
        const p = Panel();
        if (p.classList.contains('on')) { p.classList.remove('on'); document.getElementById('ai_btn').classList.remove('on'); }
        else { Draw(); openAi(); }
    });
    Panel().addEventListener('click', (e) => {
        const b = e.target.closest('[data-act],[data-quick]');
        if (!b) return;
        if (b.dataset.quick !== undefined) return Send(QUICK[+b.dataset.quick][1]);
        if (b.dataset.act === 'close') { Panel().classList.remove('on'); document.getElementById('ai_btn').classList.remove('on'); }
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

export function setAiVisible(on) { document.getElementById('ai_btn').style.display = on ? '' : 'none'; if (!on) Panel().classList.remove('on'); }
