// Folyamatos beszedfelismeres es hangfelvetel (szobeli vizsgaztato, kiejtesjavito, puska).
// A Web Speech API Chrome-ban es Androidon mukodik; mas bongeszoben a szoveget be lehet gepelni.

export const canDictate = () => !!(window.SpeechRecognition || window.webkitSpeechRecognition);

// Diktalas: amit mondasz, folyamatosan visszaadja (onText(teljes, vegleges?)).
// silenceMs utan csend eseten magatol leall (0 = csak gombra). Visszaad: { stop() }.
export function startDictation({ lang = 'en-GB', onText, onEnd, silenceMs = 0, keep = '' } = {}) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) throw new Error('Ez a böngésző nem ismeri fel a beszédet (Chrome vagy Android ajánlott). Írd be a válaszodat.');
    let finalText = keep ? keep.trim() + ' ' : '';
    let running = true, last = Date.now(), confs = [];
    const rec = new SR();
    rec.lang = lang; rec.continuous = true; rec.interimResults = true; rec.maxAlternatives = 1;
    rec.onresult = (e) => {
        let interim = '';
        last = Date.now();
        for (let i = e.resultIndex; i < e.results.length; i++) {
            const r = e.results[i];
            if (r.isFinal) { finalText += r[0].transcript.trim() + ' '; if (r[0].confidence) confs.push(r[0].confidence); }
            else interim += r[0].transcript;
        }
        onText && onText((finalText + interim).replace(/\s+/g, ' ').trim(), !interim);
    };
    rec.onerror = (e) => {
        if (e.error === 'not-allowed' || e.error === 'service-not-allowed') { running = false; Finish('Engedélyezd a mikrofont a böngészőben.'); }
    };
    rec.onend = () => { if (running) { try { rec.start(); } catch (e) { /* */ } } };
    const watch = silenceMs ? setInterval(() => { if (Date.now() - last > silenceMs && finalText.trim()) Stop(); }, 400) : null;
    function Finish(err) {
        clearInterval(watch);
        const conf = confs.length ? confs.reduce((a, b) => a + b, 0) / confs.length : null;
        onEnd && onEnd(finalText.replace(/\s+/g, ' ').trim(), { error: err || '', confidence: conf });
    }
    function Stop() {
        if (!running) return;
        running = false;
        try { rec.stop(); } catch (e) { /* */ }
        setTimeout(() => Finish(), 350);
    }
    rec.start();
    return { stop: Stop, get running() { return running; } };
}

// Egy mondat felismerese tobb alternativaval (kiejtesjavito). Promise: [{text, confidence}]
export function hearOnce({ lang = 'en-GB', onStart } = {}) {
    return new Promise((resolve, reject) => {
        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SR) { reject(new Error('Ez a böngésző nem ismeri fel a beszédet (Chrome vagy Android ajánlott).')); return; }
        const r = new SR();
        r.lang = lang; r.interimResults = false; r.maxAlternatives = 5; r.continuous = false;
        let got = false;
        r.onstart = () => onStart && onStart();
        r.onerror = (e) => { if (!got) reject(new Error(e.error === 'not-allowed' ? 'Engedélyezd a mikrofont a böngészőben.' : e.error === 'no-speech' ? 'Nem hallottam semmit. Beszélj közelebb a mikrofonhoz.' : 'Nem sikerült felismerni: ' + e.error)); };
        r.onresult = (e) => { got = true; resolve([...e.results[0]].map(a => ({ text: a.transcript, confidence: a.confidence || 0 }))); };
        r.onend = () => { if (!got) resolve([]); };
        r.start();
    });
}

// Hangfelvetel, hogy visszahallgathasd magad. Visszaad: { stop(): Promise<url|null> }
export async function recordAudio() {
    if (!navigator.mediaDevices || !window.MediaRecorder) return { stop: async () => null };
    let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { return { stop: async () => null }; }
    const chunks = [];
    const mr = new MediaRecorder(stream);
    mr.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
    mr.start();
    return {
        stop: () => new Promise(resolve => {
            mr.onstop = () => { stream.getTracks().forEach(t => t.stop()); resolve(chunks.length ? URL.createObjectURL(new Blob(chunks, { type: mr.mimeType || 'audio/webm' })) : null); };
            try { mr.stop(); } catch (e) { resolve(null); }
        }),
    };
}

// ket szoveg szavainak illesztese (LCS): melyik celszo hianyzik / mit hallott helyette
export function alignWords(target, heard) {
    const T = Words(target), H = Words(heard);
    const n = T.length, m = H.length;
    const L = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = T[i] === H[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    const out = []; let i = 0, j = 0, extra = [];
    while (i < n) {
        if (j < m && T[i] === H[j]) { out.push({ word: T[i], ok: true }); i++; j++; extra = []; }
        else if (j < m && L[i][j + 1] >= L[i + 1][j]) { extra.push(H[j]); j++; }
        else { out.push({ word: T[i], ok: false, heard: extra.shift() || '' }); i++; }
    }
    return out;
}
export function Words(t) { return String(t || '').toLowerCase().replace(/[’`]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').split(/\s+/).filter(Boolean); }
