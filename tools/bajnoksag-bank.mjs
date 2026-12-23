// A heti bajnoksag kerdesbankja: a szotarbol, a magyar hibakbol es a rendhagyo igekbol SQL-t keszit.
// Hasznalat: node tools/bajnoksag-bank.mjs <kimenet.sql>
// A kimenet a helyes valaszokat is tartalmazza, ezert ne keruljon a repoba. Ujrafuttathato SQL.
import { writeFileSync } from 'node:fs';
import { loadAll } from '../js/data/vocab/index.js';
import { HM_TOPICS } from '../js/data/hunmistakes.js';
import { VERBS } from '../js/data/verbs.js';

const PER_LEVEL = 300;
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
let seed = 20261223;
const rnd = () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const shuffle = (a) => a.map(x => [rnd(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
const strip = (s) => String(s).replace(/<[^>]+>/g, '');

// olyan temak, ahol a szavak egymas rokonai vagy nem onallo szavak: ezekbol nem lenne egyertelmu kerdes
const SKIP = /idioms|falsefriends|confusing|britam|wordfamilies|prefixes|synonyms|phr$|phrasal|patterns|depprep|preps|grammarwords|connectors|intensifiers/;
const all = await loadAll();
const count = new Map();
for (const w of all) count.set(w.en.toLowerCase(), (count.get(w.en.toLowerCase()) || 0) + 1);
const seenEn = new Set();
const words = all.filter(w => {
    const k = w.en.toLowerCase();
    if (SKIP.test(w.topic) || !/^(to )?[a-z-]{3,}$/.test(w.en) || !w.hu || /[()/?!=]/.test(w.hu) || w.hu.length > 38 || seenEn.has(k)) return false;
    if (w.hu.toLowerCase() === k) return false;
    seenEn.add(k); return true;
});
const parts = (hu) => hu.toLowerCase().split(/[,;]\s*/).map(x => x.trim());
const verb = (w) => w.en.startsWith('to ') || /[^aeiouáéíóöőúüű](ik)$/.test(parts(w.hu)[0]);
// a rossz valaszok masik temabol, ugyanarrol a szintrol, hasonlo szofajbol jonnek, es jelentesben nem fednek at
function wrongs(w, pool, f) {
    const out = [];
    for (const x of shuffle(pool)) {
        if (x === w || x.topic === w.topic || verb(x) !== verb(w) || out.some(o => o.topic === x.topic)) continue;
        if (parts(x.hu).some(p => parts(w.hu).some(q => p.includes(q) || q.includes(p))) || f(x) === f(w)) continue;
        out.push(x);
        if (out.length === 3) break;
    }
    return out.length === 3 ? out.map(f) : null;
}

const rows = [];
for (const lv of LEVELS) {
    const pool = words.filter(w => w.level === lv);
    const list = [];
    const add = (key, q, hint, opts, why) => { if (opts && new Set(opts).size === opts.length && opts.length > 1) list.push({ k: `${lv}:${key}`, l: lv, q, h: hint, o: opts, w: why }); };
    for (const t of HM_TOPICS.filter(t => t.level === lv)) for (const it of t.items) {
        add('hm:' + it.q, it.q, it.hu || '', [it.o[it.a], ...it.o.filter((_, i) => i !== it.a)], strip(it.why || ''));
    }
    const vf = { A2: 1, B1: 2, B2: 3 }[lv];
    if (vf) for (const v of VERBS.filter(v => v.freq === vf && !/[(/]/.test(v.v2 + v.v3) && v.v1 !== v.v2)) {
        const form = rnd() < 0.5 ? 2 : 3;
        const right = form === 2 ? v.v2 : v.v3;
        const bad = [...new Set([v.v1 + (v.v1.endsWith('e') ? 'd' : 'ed'), form === 2 ? v.v3 : v.v2, v.v1])].filter(x => x !== right);
        add('v:' + v.v1 + form, `${v.v1} → ${form === 2 ? 'múlt idő (2. alak)' : '3. alak'}?`, v.hu, [right, ...bad], `${v.v1} – ${v.v2} – ${v.v3}`);
    }
    const extra = shuffle(list).slice(0, 90);
    list.length = 0;
    for (const w of shuffle(pool)) {
        if (list.length + extra.length >= PER_LEVEL) break;
        const why = `${w.en} = ${w.hu}`;
        const r = rnd();
        const gap = (w.ex || '').replace(new RegExp(`\\b${w.en.replace(/^to /, '')}\\b`), '_____');
        if (r < 0.4 && gap.includes('_____') && !gap.startsWith('_____')) add('gap:' + w.en, gap, w.hu, [w.en.replace(/^to /, ''), ...(wrongs(w, pool, x => x.en.replace(/^to /, '')) || [])], why);
        else if (r < 0.7) add('en:' + w.en, `Mit jelent: ${w.en}?`, '', [w.hu, ...(wrongs(w, pool, x => x.hu) || [])], why);
        else add('hu:' + w.en, `Hogy mondod angolul: ${w.hu}?`, '', [w.en, ...(wrongs(w, pool, x => x.en) || [])], why);
    }
    rows.push(...extra, ...list);
    console.log(lv, 'szó:', list.length, 'nyelvtan:', extra.length);
}
const J = JSON.stringify(rows).replace(/\},\{"k"/g, '},\n{"k"');
writeFileSync(process.argv[2], `-- LinguaPort: a heti bajnoksag kerdesbankja (${rows.length} kerdes). NE tedd a repoba!
insert into public.cup_bank (key, level, q, hint, opts, why)
select x ->> 'k', x ->> 'l', x ->> 'q', x ->> 'h', x -> 'o', x ->> 'w' from jsonb_array_elements($bank$${J}$bank$::jsonb) x
on conflict (key) do update set q = excluded.q, hint = excluded.hint, opts = excluded.opts, why = excluded.why;
`);
