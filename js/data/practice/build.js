// Vizsgagyakorlo: rovid, egyreszes feladatok a probavizsgak formatumaban (lasd exams.js).
// Minden feladat egy "mini vizsga" egyetlen resszel, igy ugyanaz a futtato (#/exam/:id) kezeli.
// Tomor forrasformatum, hogy sok feladat konnyen bovitheto legyen:
//   R(level, exam, title, text, [[kerdes, [opciok], helyes_index], ...])     olvasas, feleletvalasztos
//   U(level, exam, title, text, [['a|b|c', helyes_index, 'magyar magyarazat'], ...])  nyelvhelyesseg, (1) ___ hianyok
//   G(level, exam, title, instructions, [[mondat ___, 'valasz|masik'], ...]) nyelvhelyesseg, nyitott
//   L(level, exam, title, [[beszelo, mondat], ...], [[kerdes, [opciok], i]]) hallas
//   W(level, exam, title, task, min, max)                                    iras
//   S(level, exam, title, [kerdesek])                                        beszed

const slug = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
// determinisztikus keveres: a helyes valasz ne mindig ugyanott legyen, de minden betolteskor ugyanott maradjon
const hash = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
const mix = (o, a, seed) => {
    if (o[0] === 'True') return { o, a };   // igaz/hamis/nincs benne: fix sorrend
    const idx = o.map((_, i) => i);
    let h = hash(seed);
    for (let i = idx.length - 1; i > 0; i--) { h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0; const j = h % (i + 1); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    return { o: idx.map(i => o[i]), a: idx.indexOf(a) };
};

const mk = (skill, level, exam, title, part) => ({
    id: `xp-${skill.slice(0, 2)}-${level.toLowerCase()}-${slug(exam)}-${slug(title)}`,
    practice: true, skill, exam, level, title,
    intro: `Gyakorló feladat (${exam} típus, ${level}). Egyetlen rész, időzítővel; beadás után azonnal látod az eredményt.`,
    parts: [{ id: 'p1', skill, ...part, title }],
});

export const R = (level, exam, title, text, qs) => mk('reading', level, exam, title, {
    kind: 'choice', minutes: level < 'B1' ? 10 : 15,
    instructions: 'Read the text and choose the correct answer. (Olvasd el a szöveget, és válaszd ki a helyes választ.)',
    text, items: qs.map(([q, o, a], i) => ({ q, ...mix(o, a, title + i) })),
});
export const U = (level, exam, title, text, gaps) => mk('use', level, exam, title, {
    kind: 'choice', minutes: 10,
    instructions: 'Choose the word or phrase that best fits each gap. (Válaszd ki, melyik szó illik a hiányba.)',
    text, items: gaps.map(([o, a, why], i) => ({ q: `(${i + 1})`, ...mix(o.split('|'), a, title + i), ...(why ? { why } : {}) })),
});
export const G = (level, exam, title, instructions, items) => mk('use', level, exam, title, {
    kind: 'gap', minutes: 10, instructions,
    items: items.map(([q, a]) => ({ q, a: a.split('|') })),
});
export const L = (level, exam, title, script, qs) => mk('listening', level, exam, title, {
    kind: 'choice', minutes: 10,
    instructions: 'Listen and choose the correct answer. You can listen twice. (Hallgasd meg, és válaszd ki a helyes választ. Kétszer hallgathatod meg.)',
    script, items: qs.map(([q, o, a], i) => ({ q, ...mix(o, a, title + i) })),
});
export const W = (level, exam, title, task, min, max) => mk('writing', level, exam, title, {
    kind: 'text', minutes: max <= 60 ? 15 : max <= 150 ? 25 : 40, min, max, task,
    instructions: `Write ${min}–${max} words. (Írj ${min}–${max} szót.) Beadás után az AI értékeli.`,
});
export const S = (level, exam, title, prompts) => mk('speaking', level, exam, title, {
    kind: 'speak', minutes: 10, prompts,
    instructions: 'Answer each question aloud in full sentences. (Válaszolj hangosan, egész mondatokban.) Beadás után az AI értékeli.',
});
