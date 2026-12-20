// Konyvtar: hosszu, oldalakra bontott sajat konyvek (graded readers), oldalankenti kerdesekkel.
// Tomor forrasformatum, hogy hosszu konyveket konnyu legyen irni:
//   # Fejezetcim            -> uj fejezet
//   (szoveg bekezdesekkel)  -> az aktualis oldal szovege
//   ? Kerdes | rossz | *jo | rossz   -> kerdes az oldal vegen (* = helyes valasz)
//   ---                     -> oldal vege
// Konyv: { id, level, genre, icon, title, blurb, src, vocab: 'en|hu|KIEJTES' sorok }

export const GENRES = {
    horror: ['Horror', 'fa-ghost'], fantasy: ['Fantasy', 'fa-dragon'], crime: ['Krimi', 'fa-user-secret'],
    scifi: ['Sci-fi', 'fa-user-astronaut'], adventure: ['Kaland', 'fa-compass'], romance: ['Romantikus', 'fa-heart'],
    thriller: ['Thriller', 'fa-bolt'], mystery: ['Rejtély', 'fa-magnifying-glass'],
    drama: ['Dráma', 'fa-masks-theater'],
};

const PAGE_WORDS = { A1: 250, A2: 300, B1: 350, B2: 400, C1: 450 };

export function parseBook(b) {
    const pages = [];
    let chapter = '', page = null;
    const Flush = () => {
        if (page && (page.text.trim() || page.q.length)) { page.text = page.text.trim(); pages.push(page); }
        page = null;
    };
    for (const raw of String(b.src).split('\n')) {
        const line = raw.replace(/\s+$/, '');
        if (line.startsWith('# ')) { Flush(); chapter = line.slice(2).trim(); continue; }
        if (line.trim() === '---') { Flush(); continue; }
        if (!page) page = { chapter, chapterStart: !pages.some(p => p.chapter === chapter), text: '', q: [] };
        if (line.startsWith('? ')) {
            const parts = line.slice(2).split('|').map(s => s.trim());
            const q = parts.shift();
            const a = parts.findIndex(o => o.startsWith('*'));
            page.q.push({ q, o: parts.map(o => o.replace(/^\*/, '').trim()), a: Math.max(0, a) });
        } else page.text += line + '\n';
    }
    Flush();
    const chapters = [...new Set(pages.map(p => p.chapter))];
    // rovid forras-oldalak osszefuzese valodi konyvoldalnyi hosszra (szintenkent egyre hosszabb), 1–3 kerdessel
    const target = PAGE_WORDS[b.level] || 300;
    const merged = [];
    let cur = null;
    for (const p of pages) {
        const n = (p.text.match(/[A-Za-z'’-]+/g) || []).length;
        if (!cur || cur.n + n / 2 > target || cur.q.length >= 3) { cur = { segments: [], q: [], n: 0 }; merged.push(cur); }
        cur.segments.push({ chapter: p.chapter, chapterStart: p.chapterStart, text: p.text });
        cur.q.push(...p.q); cur.n += n;
    }
    pages.length = 0;
    for (const m of merged) pages.push({ segments: m.segments, q: m.q, chapter: m.segments[0].chapter, text: m.segments.map(x => x.text).join('\n\n') });
    const words = pages.reduce((s, p) => s + (p.text.match(/[A-Za-z'’-]+/g) || []).length, 0);
    return { ...b, pages, words, chapters, questions: pages.reduce((s, p) => s + p.q.length, 0) };
}

export function bookVocab(b) {
    return String(b.vocab || '').trim().split('\n').map(l => l.split('|').map(x => x.trim()))
        .filter(p => p[0] && p[1]).map(([en, hu, ph]) => ({ en, hu, ph: ph || '', level: b.level }));
}
