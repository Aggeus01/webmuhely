// A vizsgak hallott szovegei: mondatonkent a felvett emberi hang szol, ahol van felvetel, kulonben a bongeszo gepi hangja.
// Felveteleket az admin keszithet a vizsga nyitooldalan (ugyanaz a felvevo es tarolo, mint a nyelvtani magyarazatoknal).
import * as store from './store.js';
import { toast } from './ui.js';
import { castVoices, say, stopVoice, voicesReady } from './voice.js';
import { segKey, createRecorder, stopTalk } from './talk.js';

const FEMALE = /^(mrs|ms|miss|woman|girl|mother|mum|anna|amy|alice|beth|carla|carol|chloe|clara|claire|daisy|diana|ella|ellen|emily|emma|eva|fiona|freya|gemma|grace|hannah|helen|holly|irene|isla|jane|janet|jess|jo|joan|judy|julia|kate|katie|kim|laura|lena|leah|lily|linda|lisa|lucy|maria|martha|maya|megan|mia|nadia|nina|nora|olivia|paula|penny|priya|rachel|rebecca|rita|rosa|rose|ruth|sally|sara|sarah|sofia|sophie|stella|sue|susan|tara|tessa|vera|wendy|yasmin|zoe|receptionist|speaker 2|speaker 4)\b/i;
const MALE = /^(mr|man|boy|father|dad|adam|alan|alex|andy|arthur|ben|bill|bob|brian|callum|carl|charlie|chris|dan|daniel|david|dylan|ed|eric|ethan|felix|frank|george|greg|harry|henry|ian|jack|jake|james|joe|john|josh|karl|kevin|leo|liam|luke|marcus|mark|martin|matt|max|michael|mike|nathan|neil|nick|noah|oliver|oscar|owen|patrick|paul|pete|peter|phil|rob|robert|ryan|sam|simon|stephen|steve|theo|tim|tom|tony|victor|will|speaker 1|speaker 3|speaker 5)\b/i;

export const voiceFolder = id => 'vizsga-' + id;
const Recs = new Map();
export function loadRecs(id) {
    if (!Recs.has(id)) Recs.set(id, store.voiceList(voiceFolder(id)).catch(() => new Map()));
    return Recs.get(id);
}

let token = 0;
const audio = new Audio();
audio.addEventListener('timeupdate', () => document.dispatchEvent(new CustomEvent('lp:alive')));
document.addEventListener('lp:locked', () => stopScript());
export function stopScript() { token++; stopVoice(); if (!audio.paused) audio.pause(); }
window.addEventListener('hashchange', stopScript);

const PlayUrl = url => new Promise(res => {
    const end = ok => { audio.onended = audio.onerror = audio.onpause = null; res(ok); };
    audio.onended = () => end(true); audio.onerror = () => end(false);
    audio.src = url; audio.playbackRate = 1;
    audio.play().then(() => { audio.onpause = () => end(true); }).catch(() => end(false));
});

export async function playScript(script, onEnd, examId = '') {
    stopScript(); stopTalk();
    const my = token;
    const recs = examId ? await loadRecs(examId) : new Map();
    if (!('speechSynthesis' in window) && !recs.size) { toast('Ez a böngésző nem tud felolvasni.'); onEnd(); return; }
    await voicesReady();
    const speakers = {};
    let flip = 0;
    for (const [who] of script) if (!(who in speakers)) speakers[who] = FEMALE.test(who) ? 'f' : MALE.test(who) ? 'm' : (flip++ % 2 ? 'm' : 'f');
    const cast = castVoices(speakers, 'GB');
    for (const [i, [who, line]] of script.entries()) {
        if (my !== token) break;
        const r = recs.get(segKey({ text: line }));
        // ha a felvetel nem indul el, a gepi hang mondja, hogy ne maradjon ki mondat
        if (!(r && await PlayUrl(r.url)) && my === token) { const c = cast[who] || {}; await say(line, { voice: c.voice, pitch: c.pitch, rate: 0.93 }); }
        if (my !== token) break;
        const nx = script[i + 1];
        await new Promise(res => setTimeout(res, nx && nx[0] === 'Narrator' ? 2500 : who === 'Narrator' ? 900 : 350));
    }
    onEnd();
}

// felvevo egy vizsga osszes hallott mondatahoz (csak admin)
export function mountExamRecorder(panel, exam) {
    const seen = new Set();
    const segs = exam.parts.filter(p => p.script).flatMap(p => p.script).map(([who, text]) => ({ who, text })).filter(s => { const k = segKey(s); if (seen.has(k)) return false; seen.add(k); return true; });
    let recs = new Map();
    const reload = async () => { recs = await store.voiceList(voiceFolder(exam.id)); Recs.set(exam.id, Promise.resolve(recs)); };
    const r = createRecorder(panel, segs, { stepId: voiceFolder(exam.id), recs: () => recs, reload, changed: () => r.draw(), pause: stopScript, audio });
    reload().catch(() => {}).then(() => r.open());
    return r;
}
