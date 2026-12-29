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

// Felvetel, amit az AI meghallgat: legfeljebb maxMs hosszu. Visszaad: { stop(), done: Promise<Blob> }.
export async function startRecording({ maxMs = 45000 } = {}) {
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) throw new Error('Ez a böngésző nem tud hangot felvenni. Próbáld Chrome-ban vagy Safariban.');
    let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); }
    catch (e) { throw new Error(e.name === 'NotFoundError' ? 'Nem találok mikrofont.' : 'Engedélyezd a mikrofont a böngészőben.'); }
    const mr = new MediaRecorder(stream), chunks = [];
    mr.ondataavailable = e => { if (e.data?.size) chunks.push(e.data); };
    const done = new Promise(resolve => { mr.onstop = () => { clearTimeout(limit); stream.getTracks().forEach(t => t.stop()); resolve(new Blob(chunks, { type: mr.mimeType || 'audio/webm' })); }; });
    mr.start();
    const Stop = () => { if (mr.state !== 'inactive') mr.stop(); };
    const limit = setTimeout(Stop, maxMs);
    return { stop: Stop, done };
}

// barmilyen felvetel -> 16 kHz-es, egycsatornas WAV base64-ben (minden bongeszo felvetele igy egyforman ertheto a szervernek)
export async function toWavBase64(blob) {
    const RATE = 16000;
    const ac = new (window.AudioContext || window.webkitAudioContext)();
    let buf;
    try { buf = await ac.decodeAudioData(await blob.arrayBuffer()); } catch (e) { throw new Error('A felvételt nem sikerült feldolgozni. Vedd fel újra.'); } finally { ac.close(); }
    const off = new OfflineAudioContext(1, Math.max(1, Math.ceil(buf.duration * RATE)), RATE);
    const src = off.createBufferSource(); src.buffer = buf; src.connect(off.destination); src.start();
    const pcm = (await off.startRendering()).getChannelData(0);
    const bytes = new Uint8Array(44 + pcm.length * 2), v = new DataView(bytes.buffer);
    const Txt = (at, t) => { for (let i = 0; i < t.length; i++) bytes[at + i] = t.charCodeAt(i); };
    Txt(0, 'RIFF'); v.setUint32(4, 36 + pcm.length * 2, true); Txt(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, RATE, true); v.setUint32(28, RATE * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); Txt(36, 'data'); v.setUint32(40, pcm.length * 2, true);
    let peak = 0;
    for (let i = 0; i < pcm.length; i++) { const x = Math.max(-1, Math.min(1, pcm[i])); peak = Math.max(peak, Math.abs(x)); v.setInt16(44 + i * 2, x * 32767, true); }
    let bin = '';
    for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    return { data: btoa(bin), seconds: buf.duration, silent: peak < 0.01 };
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
