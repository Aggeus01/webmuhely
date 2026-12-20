// Forditott ora – Tanits te! (#/teach): az AI egy zavarodott diak, te magyarazod el neki a nyelvtani szabalyt.
// Visszakerdez, rossz peldat mond, amit ki kell javitanod. Aki el tudja magyarazni, az erti igazan.
import * as store from '../store.js';
import { esc, toast, levelBadge } from '../ui.js';
import { setAiContext } from '../ai.js';
import { GRAMMAR } from '../data/grammar.js';
import { canDictate, startDictation } from '../mic.js';
import { logActivity } from '../activity.js';
import { levelIndex } from '../modules.js';

const NAMES = ['Bence', 'Lili', 'Marci', 'Zsófi', 'Dani', 'Panni'];
const MAX_TURNS = 10;

export async function viewTeach(main, gid) {
    setAiContext('Fordított óra: a tanuló tanítja az AI-diákot. Ne magyarázd el helyette a szabályt.');
    const user = store.currentUser();
    const g = GRAMMAR.find(x => x.id === gid);
    if (!g) {
        const list = GRAMMAR.filter(x => levelIndex(x.level) <= Math.max(1, levelIndex(user.level)) + 1);
        const best = (() => { try { return JSON.parse(localStorage.getItem('lp_teach')) || {}; } catch (e) { return {}; } })();
        main.innerHTML = `<div class="lp-page"><div style="max-width:900px;margin:0 auto">
            <a href="#/plus" class="small"><i class="fa-solid fa-arrow-left me-1"></i>Csak nálunk</a>
            <div class="lp-section-title mt-2"><i class="fa-solid fa-person-chalkboard"></i>Fordított óra: taníts te!</div>
            <p class="text-muted">Most te vagy a tanár. Az AI egy kicsit zavarodott diák, aki nem érti a témát. Magyarázd el neki magyarul (írva vagy mondva): visszakérdez, és néha hibás példát mond, amit neked kell kijavítanod. Ha teljes és helyes a magyarázatod, „megértette”. Aki el tudja magyarázni, az érti igazán.</p>
            ${store.isDemo() ? '<div class="lp-box">Ehhez AI kell (bemutató módban nem működik).</div>' : ''}
            <div class="lp-tiles">${list.map(x => `<a class="lp-tile ${best[x.id] ? 'done' : ''}" href="#/teach/${x.id}"><div class="d-flex justify-content-between"><div class="lp-tile-icon"><i class="fa-solid ${x.icon || 'fa-spell-check'}"></i></div>${levelBadge(x.level)}</div>
                <div class="lp-tile-title">${esc(x.title)}</div><p class="lp-tile-text">${esc(x.sub || '')}</p>${best[x.id] ? `<div class="small text-success fw-bold"><i class="fa-solid fa-check me-1"></i>Megértette (${best[x.id]}%)</div>` : ''}</a>`).join('')}</div>
        </div></div>`;
        return;
    }
    const student = NAMES[Math.floor(Math.random() * NAMES.length)];
    const history = [{ who: 'student', text: `Szia! ${student} vagyok. Holnap dolgozatot írok ebből: „${g.title}”, és egyáltalán nem értem. Elmagyaráznád? Mikor kell használni, és hogyan kell képezni?` }];
    let understood = 0, done = false, busy = false, dict = null;
    main.innerHTML = `<div class="lp-page"><div style="max-width:820px;margin:0 auto">
        <a href="#/teach" class="small"><i class="fa-solid fa-arrow-left me-1"></i>Témák</a>
        <div class="d-flex align-items-center gap-2 mt-2"><h2 class="me-auto mb-0" style="font-size:22px;font-weight:700">Taníts: ${esc(g.title)} ${levelBadge(g.level)}</h2></div>
        <div class="lp-box mt-2"><div class="d-flex justify-content-between small"><span>Mennyire érti ${esc(student)}</span><b id="lp_tb_pct">0%</b></div>
            <div class="progress" style="height:10px"><div class="progress-bar bg-success" id="lp_tb_bar" style="width:0%"></div></div>
            <div class="small text-muted mt-1" id="lp_tb_miss">Kezdd a szabállyal, mondj rá példát, és mondd el a tipikus hibát is.</div></div>
        <div class="lp-box"><div class="lp-oral-chat" id="lp_tb_chat" style="max-height:420px"></div>
            <textarea class="form-control mt-2" rows="3" id="lp_tb_in" lang="hu" placeholder="Magyarázd el magyarul… (az angol példákat angolul írd)"></textarea>
            <div class="d-flex flex-wrap gap-2 mt-2"><button class="btn btn-light" id="lp_tb_mic" ${canDictate() ? '' : 'disabled'}><i class="fa-solid fa-microphone me-1"></i>Mondom</button>
                <button class="btn btn-lp ms-auto" id="lp_tb_send"><i class="fa-solid fa-paper-plane me-1"></i>Elküldöm</button></div>
            <details class="small mt-2"><summary>Puska: a lecke anyaga (csak ha elakadsz)</summary><div class="mt-2">${g.html}</div></details></div></div></div>`;
    const chat = document.getElementById('lp_tb_chat'), inp = document.getElementById('lp_tb_in');
    const Draw = () => { chat.innerHTML = history.map(h => `<div class="ai-msg ${h.who === 'teacher' ? 'user' : 'bot'}">${h.who === 'teacher' ? '' : `<b>${esc(student)}:</b> `}${esc(h.text)}</div>`).join(''); chat.scrollTop = chat.scrollHeight; };
    Draw();
    async function Send() {
        if (busy || done) return;
        if (dict) { dict.stop(); }
        const text = inp.value.trim();
        if (text.length < 5) { toast('Írj egy kicsit többet!'); return; }
        busy = true; inp.value = '';
        history.push({ who: 'teacher', text }); Draw();
        chat.insertAdjacentHTML('beforeend', `<div class="ai-msg bot text-muted" id="lp_tb_typing">${esc(student)} gondolkodik…</div>`);
        try {
            const r = await store.aiCall('teach_back', { topic: g.title, level: g.level, history });
            understood = Math.max(understood, Math.max(0, Math.min(100, Math.round(r.understood))));
            history.push({ who: 'student', text: r.reply_hu });
            document.getElementById('lp_tb_pct').textContent = understood + '%';
            document.getElementById('lp_tb_bar').style.width = understood + '%';
            document.getElementById('lp_tb_miss').textContent = r.done ? '' : (r.missing_hu ? 'Még hiányzik: ' + r.missing_hu : '');
            const turns = history.filter(h => h.who === 'teacher').length;
            if (r.done || turns >= MAX_TURNS) {
                done = true;
                const best = (() => { try { return JSON.parse(localStorage.getItem('lp_teach')) || {}; } catch (e) { return {}; } })();
                if (r.done) { best[g.id] = Math.max(best[g.id] || 0, understood); localStorage.setItem('lp_teach', JSON.stringify(best)); logActivity('teach', 10); }
                Draw();
                chat.insertAdjacentHTML('beforeend', `<div class="lp-tip">${r.done ? `<b>🎓 ${esc(student)} megértette!</b> ` : '<b>Most nem sikerült teljesen.</b> '}${esc(r.verdict_hu || r.missing_hu || '')}
                    <div class="mt-2"><a class="btn btn-sm btn-lp" href="#/teach">Másik téma</a> <a class="btn btn-sm btn-light" href="#/m/${g.id}">A lecke</a></div></div>`);
                chat.scrollTop = chat.scrollHeight;
            } else Draw();
        } catch (e) { const t = document.getElementById('lp_tb_typing'); if (t) t.remove(); history.pop(); inp.value = text; toast(e.message, 4000); }
        busy = false;
    }
    document.getElementById('lp_tb_send').addEventListener('click', Send);
    inp.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) Send(); });
    const mic = document.getElementById('lp_tb_mic');
    mic.addEventListener('click', () => {
        if (dict) { dict.stop(); return; }
        try {
            dict = startDictation({ lang: 'hu-HU', keep: inp.value, onText: t => { inp.value = t; }, onEnd: t => { dict = null; inp.value = t; mic.classList.remove('mic-on'); mic.innerHTML = '<i class="fa-solid fa-microphone me-1"></i>Mondom'; } });
            mic.classList.add('mic-on'); mic.innerHTML = '<i class="fa-solid fa-stop me-1"></i>Kész';
        } catch (e) { toast(e.message, 4000); }
    });
}
