// Gyakorlás közben a tanár hangja: amint megjelenik, miért jó vagy miért hibás a válasz, elmondja.
// A képernyőre kiírt szöveg mondataihoz keres kész AI-hangot (data/letterkit/practice_voice.js); amihez nincs, azt csak olvasni lehet.
import { Parse } from '../talkparse.js';
import { aiSentence, hasVoice } from '../talk.js';

const STEP = 'level-gyakorlas', OFF = 'lp_level_hang_ki', SPOKEN = '.lk-no, .lk-yes:not([data-quiet]), [data-hear]';
const audio = new Audio();
let run = 0;
function Stop() { run++; audio.pause(); }

async function Speak(texts) {
    Stop();
    const my = run;
    for (const seg of Parse(texts)) {
        const url = await aiSentence(STEP, seg.text);
        if (my !== run) return;
        if (!url) continue;
        audio.src = url;
        const ended = new Promise(done => { audio.onended = audio.onerror = audio.onpause = done; });
        try { await audio.play(); } catch { return; }     // a böngésző nem engedi, vagy közben leállt
        await ended;
        if (my !== run) return;
        document.dispatchEvent(new CustomEvent('lp:alive'));
    }
}

// main: az oldal; a benne megjelenő magyarázatokat mondja el. Kapcsolóval némítható, és a választás megmarad.
export async function mountPracticeVoice(main) {
    Stop();
    if (!await hasVoice(STEP) || !main.isConnected) return;
    let off = localStorage.getItem(OFF) === '1';
    const button = document.createElement('button');
    button.type = 'button'; button.className = 'btn btn-outline-secondary lk-sound';
    const Draw = () => { button.innerHTML = `<i class="fa-solid fa-volume-${off ? 'xmark' : 'high'} me-2" aria-hidden="true"></i>${off ? 'Hang bekapcsolása' : 'Hang kikapcsolása'}`; };
    button.onclick = () => { off = !off; localStorage.setItem(OFF, off ? '1' : ''); if (off) Stop(); Draw(); };
    Draw();
    const page = main.querySelector('.lk');
    page.append(button);
    const watch = new MutationObserver((changes) => {
        if (!page.isConnected) { watch.disconnect(); Stop(); return; }
        const added = changes.flatMap(c => [...c.addedNodes]).filter(n => n.nodeType === 1 && n.isConnected && !button.contains(n));
        const found = added.flatMap(n => (n.matches(SPOKEN) ? [n] : [...n.querySelectorAll(SPOKEN)])).filter(n => !n.closest('.lk-talk'));
        if (found.length && !off) Speak(found.map(n => (n.querySelector('a') ? n.firstChild.textContent : n.textContent).trim()));
        else if (added.some(n => n.matches('h2, .lk-count, form'))) Stop();     // új feladat jött, az előző magyarázat már nem kell
    });
    watch.observe(page, { childList: true, subtree: true });
}
window.addEventListener('hashchange', Stop);
document.addEventListener('lp:locked', Stop);
