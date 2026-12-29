// Egy hallasvizsga osszeallitasa: a js/data/listenexam/sets.js terve alapjan osszerakja a reszeket a probavizsgak formatumaban.
// Rovid helyzet szoveges formatuma (js/data/listenexam/a1.js … c1.js), soronkent:
//   Nev: mondat
//   ? kerdes | jo valasz | rossz | rossz # idezet a szovegbol      (next tipusnal nincs kerdes es idezet)
//   ? kerdes = jo / masik jo # idezet                               (beiros)
import { loadExam } from '../data/exams.js';
import { setById } from '../data/listenexam/sets.js';

const LEVEL_DATA = {
    A1: () => import('../data/listenexam/a1.js'), A2: () => import('../data/listenexam/a2.js'), B1: () => import('../data/listenexam/b1.js'),
    B2: () => import('../data/listenexam/b2.js'), C1: () => import('../data/listenexam/c1.js'),
};
const NUMBERS = ['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];
const TITLES = {
    next: ['Befejezetlen beszélgetések', 'Minden beszélgetés félbeszakad. Válaszd ki, melyik mondat folytatja a legjobban.'],
    short: ['Rövid helyzetek', 'Minden rövid felvételhez egy kérdés tartozik.'],
    talks: ['Rövid beszélgetések', 'Minden beszélgetéshez két kérdés tartozik.'],
    choice: ['Hosszabb felvétel, feleletválasztós', 'Válaszd ki a helyes választ.'],
    gap: ['Jegyzet, rövid válaszok', 'Írj be 1–5 szót vagy számot, amit a felvételen hallasz.'],
};

// ismetelheto sorrend: a helyes valasz ne mindig elol alljon, de ugyanott maradjon
function hash(text) { let h = 2166136261; for (const c of text) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; }
function mixOptions(options, seed) {
    const mixed = [...options];
    let h = hash(seed);
    for (let i = mixed.length - 1; i > 0; i--) { h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0; const j = h % (i + 1); [mixed[i], mixed[j]] = [mixed[j], mixed[i]]; }
    return { o: mixed, a: mixed.indexOf(options[0]) };
}

const quoted = (quote) => (quote ? { why: `A szövegben: „${quote}”` } : {});
export function parseQuestion(line) {
    const [body, quote] = line.replace(/^\? /, '').split(' # ');
    if (body.includes(' = ')) { const [q, a] = body.split(' = '); return { q, a: a.split(' / '), ...quoted(quote) }; }
    const [q, ...options] = body.split(' | ');
    return { q, ...mixOptions(options, q), ...quoted(quote) };
}
export const parseScript = (text) => text.split('\n').map(l => { const i = l.indexOf(': '); return [l.slice(0, i), l.slice(i + 2)]; });

// rovid felvetelek egy reszben; clips: felvetelenkent kulon, mert mindegyik ketszer szol egymas utan
function clipPart(type, texts) {
    const clips = [], items = [];
    texts.forEach((text, i) => {
        const lines = text.split('\n');
        clips.push([['Narrator', `${NUMBERS[i]}.`], ...parseScript(lines.filter(l => !l.startsWith('? ')).join('\n'))]);
        for (const l of lines.filter(x => x.startsWith('? '))) {
            if (type === 'next') items.push({ q: 'Mi a legjobb folytatás?', ...mixOptions(l.slice(2).split(' | '), text) });
            else { const item = parseQuestion(l); items.push(type === 'talks' ? { ...item, q: `Conversation ${i + 1}: ${item.q}` } : item); }
        }
    });
    return { kind: 'choice', clips, script: clips.flat(), items };
}

// n kerdes egyenletesen elosztva, a felvetel sorrendjeben
function spread(items, n) { return n >= items.length ? items : Array.from({ length: n }, (_, i) => items[Math.floor(i * items.length / n)]); }

// a kerdesenkent megengedett valaszok szama: a felesleges rossz valaszok kimaradnak
function limitOptions(item, max) {
    if (!item.o || item.o.length <= max) return item;
    const right = item.o[item.a];
    let wrong = max - 1;
    const o = item.o.filter(x => x === right || wrong-- > 0);
    return { ...item, o, a: o.indexOf(right) };
}

async function longPart(kind, n, source, options, more) {
    const id = `xp-ll-${source}`, part = (await loadExam(id)).parts[0];
    const extra = more[id] || [];
    const items = [...extra.filter(([after]) => after === 0).map(x => x[1]).map(parseQuestion),
        ...part.items.flatMap((it, i) => [it, ...extra.filter(([after]) => after === i + 1).map(x => parseQuestion(x[1]))])];
    return { kind, script: part.script, items: spread(items, n).map(it => limitOptions(it, options)) };
}

function matchPart(speakers, second) {
    const answers = second ? speakers.answers2 : speakers.answers;
    return { kind: 'pick', title: second ? 'Öt beszélő, második feladat' : speakers.title, instructions: second ? speakers.task2 : speakers.task, script: parseScript(speakers.script),
        bank: Object.entries(second ? speakers.bank2 : speakers.bank), items: answers.map(([q, a, quote]) => ({ q, a, ...quoted(quote) })) };
}

export async function loadListeningExam(id) {
    const set = setById(id);
    if (!set) return null;
    const data = await LEVEL_DATA[set.level]();
    const parts = [];
    for (const [type, n, from = 0, options = 3] of set.parts) {
        const part = type === 'match' || type === 'match2' ? matchPart(data.speakers, type === 'match2')
            : type === 'choice' || type === 'gap' ? await longPart(type, n, from, options, data.more || {})
                : clipPart(type, data[type].slice(from, from + (type === 'talks' ? n / 2 : n)));
        const [title, instructions] = TITLES[type] || [];
        parts.push({ id: `l${parts.length + 1}`, skill: 'listening', title, instructions, ...part });
    }
    return { id, exam: set.family, level: set.level, title: `${set.family} ${set.level} – ${set.n}. hallásvizsga`, parts };
}
