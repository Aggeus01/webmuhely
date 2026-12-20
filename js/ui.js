// Kozos felulet segedek: html escape, uzenet, felolvasas, beszedfelismeres.

export function esc(s) {
    return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

export function toast(msg, ms = 2500) {
    const d = document.createElement('div');
    d.className = 'lp-toast';
    d.textContent = msg;
    document.body.appendChild(d);
    setTimeout(() => d.remove(), ms);
}

export function $(sel, root = document) { return root.querySelector(sel); }
export function $$(sel, root = document) { return [...root.querySelectorAll(sel)]; }

// valasz normalizalas osszehasonlitashoz (kis-nagybetu, felesleges szokoz, ' fajtak)
export function norm(s) {
    return String(s || '').toLowerCase().replace(/[’`]/g, "'").replace(/\s+/g, ' ').replace(/[.!?]+$/, '').trim();
}

// ---------- felolvasas (Web Speech API) ----------
let voice = null;
function PickVoice() {
    const vs = speechSynthesis.getVoices();
    voice = vs.find(v => /en-GB/i.test(v.lang)) || vs.find(v => /^en/i.test(v.lang)) || null;
}
if ('speechSynthesis' in window) {
    PickVoice();
    speechSynthesis.onvoiceschanged = PickVoice;
}

export function speak(text, rate = 0.9) {
    if (!('speechSynthesis' in window)) { toast('Ez a böngésző nem tud felolvasni.'); return; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = voice ? voice.lang : 'en-GB';
    if (voice) u.voice = voice;
    u.rate = rate;
    speechSynthesis.speak(u);
}

// ---------- beszedfelismeres ----------
export function canListen() { return !!(window.SpeechRecognition || window.webkitSpeechRecognition); }

// visszaad egy Promise-t a felismert szoveggel
export function listen({ lang = 'en-GB', onStart } = {}) {
    return new Promise((resolve, reject) => {
        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SR) { reject(new Error('Ez a böngésző nem támogatja a beszédfelismerést (Chrome vagy Android ajánlott).')); return; }
        const r = new SR();
        r.lang = lang;
        r.interimResults = false;
        r.maxAlternatives = 3;
        r.onstart = () => onStart && onStart();
        r.onerror = (e) => reject(new Error(e.error === 'not-allowed' ? 'Engedélyezd a mikrofont a böngészőben.' : 'Nem sikerült felismerni: ' + e.error));
        r.onresult = (e) => resolve([...e.results[0]].map(a => a.transcript));
        r.onend = () => resolve([]);
        r.start();
    });
}

export function levelBadge(lv) { return `<span class="lp-level ${esc(lv)}">${esc(lv)}</span>`; }

export function wordCount(t) { return (String(t).trim().match(/[A-Za-z'’-]+/g) || []).length; }

export function heroTraces() {
    // a PLM kezdolap "aramkor" diszitesenek mintajara, sajat rajz
    return `<svg class="lp-hero-traces" viewBox="0 0 600 300" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
        <path d="M600 40 H420 L380 80 H220"/><path class="red" d="M600 120 H470 L430 160 H300 L270 190 H160"/>
        <path d="M600 210 H500 L460 250 H330"/><path d="M600 270 H380 L350 240 H250"/>
        <circle cx="220" cy="80" r="7"/><circle cx="160" cy="190" r="7"/><circle cx="330" cy="250" r="7"/><circle cx="250" cy="240" r="7"/>
    </svg>`;
}
