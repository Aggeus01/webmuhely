// Aki par napja nem tanult, azt az ertesites egy 5 perces korrel hivja vissza (#/quick/5), konkret javaslattal a sajat szintjen.
// A javaslatok a diak kovetkezo korebol keszulnek (js/quickround.js: szavak, mondat, nyelvtan), es az AI is ir melle parat,
// legfeljebb haromnaponta egyszer. Ha nincs AI (kikapcsolva, elfogyott a keret, nincs net), a kesz mondatok mennek.
import * as store from './store.js';
import { featureOn } from './features.js';
import { previewRound } from './quickround.js';

const AI_KEY = 'lp_biztato_ai';     // { uid, level, day, items: [[cim, szoveg]] }
const AI_DAYS = 3, AI_COUNT = 6, WAIT_MS = 25000;

const Allowed = (id) => { const { app, mine } = store.settingsNow(); return featureOn(id, store.currentUser(), app, mine); };
const Read = () => { try { return JSON.parse(localStorage.getItem(AI_KEY)); } catch (e) { return null; } };

// a kovetkezo kor tartalma: { topic, words, lesson }, vagy null, ha az 5 perces kor nem erheto el
export async function nextRound() {
    if (!Allowed('quick')) return null;
    const { topic, words, part } = await previewRound(5);
    const vocab = Allowed('vocab'), course = Allowed('course');
    return { topic: (vocab && topic?.name) || '', words: vocab ? words : [], lesson: (course && part?.step.title) || '' };
}

// kesz mondatok: [cim, szoveg]
function Templates({ topic, words, lesson }, level) {
    const short = words.filter(w => w.en.length <= 22 && !/[.?!]/.test(w.en));
    const examples = short.length > 1 ? `, például: ${short.slice(0, 3).map(w => w.en).join(', ')}` : '';
    const quiz = short[0], said = words.find(w => w.ex && w.ex.length <= 70 && w.ex !== w.en);
    return [
        words.length && ['csak 5 perced van? Elég!', `Tanulj ma pár új szót a te szinteden (${level}). Téma: ${topic}${examples}.`],
        said && ['érted ezt a mondatot?', `„${said.ex}” Egy 5 perces körben megtanulod a szavait is.`],
        lesson && ['van 5 perced nyelvtanra?', `Javaslat: ${lesson}. Rövid magyarázat, aztán pár kérdés a te szinteden (${level}).`],
        quiz && [`tudod, mit jelent: ${quiz.en}?`, 'Egy 5 perces körben kiderül, és mellé pár új szót is megtanulsz.'],
    ].filter(Boolean);
}

// az AI es a kesz mondatok felvaltva
export function comebackIdeas(round, level) {
    if (!round) return [];
    const saved = Read(), own = Templates(round, level);
    const ai = saved?.uid === store.currentUser().id && saved.level === level ? saved.items : [];
    return Array.from({ length: Math.max(ai.length, own.length) }, (_, i) => [ai[i], own[i]]).flat().filter(Boolean);
}

// ---------- AI ----------
function Prompt({ topic, words, lesson }, level) {
    return `Most NE beszélgess, hanem írj ${AI_COUNT} rövid telefonos értesítést egy magyar embernek, aki pár napja nem gyakorolta az angolt. A válaszod kizárólag egyetlen JSON objektum legyen, más szöveg és műveleti jelölés nélkül:
{"items":[{"title":"...","body":"..."}]}

Szabályok:
- Mindegyik egy 5 perces gyakorlásra hív, és mond egy konkrét javaslatot a szintjén (${level}): szavak, egy hasznos mondat vagy egy kis nyelvtan. Legyenek változatosak.
- title: legfeljebb 40 betű, kisbetűvel kezdődik, mert a keresztneve kerül elé. A nevét ne írd bele, és ne találj ki nevet.
- body: egy vagy két rövid mondat, legfeljebb 130 betű, és szerepeljen benne, hogy „5 perc”.
- Magyarul írj, tegezve, kedvesen, szemrehányás nélkül. Az angol példa legyen hibátlan, a szintjéhez illő, és ha nehezebb, írd mellé a jelentését.
- Ne ígérj semmit, ne írj számot arról, mennyit tanult, ne használj emojit és linket.

A következő köre: téma: ${topic || 'vegyes'}; szavak: ${words.map(w => `${w.en} = ${w.hu}`).join('; ') || 'nincs'}; nyelvtan: ${lesson || 'nincs'}.`;
}

// csak ami hasznalhato: megfelelo hosszu, benne van az 5 perc, es nincs benne link
function CheckItems(raw) {
    const { items } = JSON.parse(raw.slice(raw.indexOf('{'), raw.lastIndexOf('}') + 1));
    const Text = (v) => (typeof v === 'string' ? v.replace(/\*\*/g, '').replace(/\s+/g, ' ').trim() : '');
    return (Array.isArray(items) ? items : []).map(x => [Text(x?.title), Text(x?.body)])
        .filter(([t, b]) => t.length >= 5 && t.length <= 50 && b.length >= 15 && b.length <= 160 && /5 perc/i.test(t + b) && !/https?:|www\.|[<>{}[\]]/i.test(t + b))
        .slice(0, AI_COUNT);
}

// uj AI-javaslatok, ha a regiek elavultak; true, ha keszult uj
export async function refreshIdeas(round) {
    const user = store.currentUser(), saved = Read(), today = store.localDay();
    if (!round || document.hidden || store.isDemo() || !Allowed('ai')) return false;
    const age = saved ? (Date.parse(today) - Date.parse(saved.day)) / 864e5 : Infinity;
    // sikertelen probalkozas utan masnap ujra
    if (saved?.uid === user.id && saved.level === user.level && age < (saved.items.length ? AI_DAYS : 1)) return false;
    let items = [], timer;
    try {
        const call = store.aiCall('chat', { messages: [{ role: 'user', content: Prompt(round, user.level) }], context: { title: 'Értesítések' }, level: user.level }, { log: false });
        const late = new Promise((_, no) => { timer = setTimeout(() => no(new Error('Túl lassú válasz')), WAIT_MS); });
        items = CheckItems(String((await Promise.race([call, late])).text || ''));
    } catch (e) { console.warn('AI-javaslat az értesítéshez:', e.message); } finally { clearTimeout(timer); }
    if (store.currentUser()?.id !== user.id) return false;
    localStorage.setItem(AI_KEY, JSON.stringify({ uid: user.id, level: user.level, day: today, items }));
    return items.length > 0;
}
