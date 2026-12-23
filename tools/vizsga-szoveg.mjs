// A teljes probavizsgak szoveges forrasanak (forras/teli/*.txt) beolvasasa es ellenorzese.
//
//   @exam ECL B2 1                       vizsga, szint, sorszam -> azonosito: x-ecl-b2-t1
//   @r1 [tipus] [| cim [| utasitas]]     resz a FORMATS szerint (tipus: choice | pick | gap, ha elter az alaptol)
//   ...szoveg...                         {{kivett resz}} = kerdes: pick: ez a helyes elem; choice: {{jo|rossz|rossz}};
//                                        gap: {{jo/masik jo}} vagy szokepzesnel {{jo<ALAPSZO}}
//   @script                              Nev: mondat (soronkent); ha elmarad, az elozo resz felvetele szol ujra
//   @extra a | b                         felesleges valaszok a pick listahoz
//   @bank  A | szoveg                    kezzel megadott lista (soronkent)
//   ? kerdes | jo | rossz | rossz # idezet a szovegbol      (choice; a sorrendet a gep keveri)
//   ? kerdes = jo / masik jo # idezet                        (gap; a (zarojeles) resz elhagyhato)
//   = allitas | B # idezet                                   (pick, @bank betui)
//   @task feladat szovege                - szobeli kerdes
import { FORMATS, TEXTS, TOTALS } from './vizsga-sablonok.mjs';

export const words = s => (String(s).match(/[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu) || []).length;
const flat = s => String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/\[\d+\]/g, ' ').replace(/\s+/g, ' ');
const SLUG = { ECL: 'ecl', LanguageCert: 'lc', 'Origó': 'origo', BME: 'bme', Cambridge: 'cam' };
const TITLE = { 'Origó': 'Origó MONO' };

// ismetelheto keveres: ugyanabbol a forrasbol mindig ugyanaz a sorrend (kulonben a mentett valaszok elcsusznanak)
function seeded(str) { let h = 2166136261; for (const c of str) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619) >>> 0; } return () => { h ^= h << 13; h >>>= 0; h ^= h >>> 17; h ^= h << 5; h >>>= 0; return h / 4294967296; }; }
function shuffle(list, key) { const r = seeded(key); r(); r(); const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

// "(the) old car" -> "the old car", "old car";   "(at / in) a shop" -> "at a shop", "in a shop", "a shop"
export function expand(s) {
    const m = /\(([^)]*)\)/.exec(s);
    if (!m) return [s.replace(/\s+/g, ' ').trim()];
    const a = s.slice(0, m.index), b = s.slice(m.index + m[0].length);
    return [...m[1].split(' / '), ''].flatMap(x => expand(a + x + b));
}
const answers = s => [...new Set(s.split(/ \/ (?![^(]*\))/).flatMap(expand))].filter(Boolean);
const bare = s => s.toLowerCase().replace(/^(the|a|an) /, '');

export function parseExams(src, file, warn) {
    const exams = [];
    let ex = null, p = null, mode = '';
    const fail = m => { throw new Error(`${file}: ${ex ? ex.id : ''} ${p ? p.id : ''}: ${m}`); };
    for (const raw of src.split('\n')) {
        const line = raw.replace(/\s+$/, '');
        let m;
        if ((m = /^@exam (\S+) (\S+) (\d+)$/.exec(line))) {
            const f = FORMATS[`${m[1]} ${m[2]}`]; if (!f) fail('ismeretlen vizsga: ' + line);
            ex = { id: `x-${SLUG[m[1]]}-${m[2].toLowerCase()}-t${m[3]}`, exam: m[1], level: m[2], set: Number(m[3]), full: true, title: `${TITLE[m[1]] || m[1]} ${m[2]} – ${m[3]}. próbavizsga`, f, raw: [] };
            exams.push(ex); p = null; continue;
        }
        if ((m = /^@(script|bank)$/.exec(line))) { mode = m[1]; continue; }
        if (line === '@items') continue;
        if ((m = /^@extra (.+)$/.exec(line))) { p.extra = m[1].split(' | ').map(x => x.trim()); continue; }
        if ((m = /^@task ?(.*)$/.exec(line))) { mode = 'task'; p.task = m[1] ? [m[1]] : []; continue; }
        if ((m = /^@(\w+)(?: (choice|pick|gap))?(?: \| ([^|]+))?(?: \| (.+))?$/.exec(line))) {
            const f = ex && ex.f[m[1]]; if (!f) fail('ismeretlen resz: ' + line);
            p = { id: m[1], f, kind: m[2] || f.kind, title: m[3], instr: m[4], text: [], script: [], bank: [], items: [], prompts: [], extra: [] };
            ex.raw.push(p); mode = 'text'; continue;
        }
        if (/^@/.test(line)) fail('ismeretlen sor: ' + line);
        if (!p) { if (line.trim()) fail('resz nelkuli sor: ' + line); continue; }
        if (p.f.kind === 'speak') { if (line.trim()) p.prompts.push(line.replace(/^- /, '')); continue; }
        if (mode === 'task') { p.task.push(line); continue; }
        if (/^\? /.test(line)) { p.items.push(['?', line.slice(2)]); continue; }
        if (/^= /.test(line)) { p.items.push(['=', line.slice(2)]); continue; }
        if (mode === 'script') { if (!line.trim()) continue; const s = /^([^:]{1,30}): (.+)$/.exec(line); if (!s) fail('hibas parbeszed-sor: ' + line); p.script.push([s[1], s[2]]); continue; }
        if (mode === 'bank') { if (!line.trim()) continue; const s = /^(\w) \| (.+)$/.exec(line); if (!s) fail('hibas lista-sor: ' + line); p.bank.push([s[1], s[2]]); continue; }
        p.text.push(line);
    }
    return exams.map(e => build(e, warn));
}

function build(ex, warn) {
    const parts = Object.keys(ex.f).map(id => {
        const p = ex.raw.find(x => x.id === id);
        const where = `${ex.id} ${id}`;
        const fail = m => { throw new Error(`${where}: ${m}`); };
        if (!p) fail('hianyzo resz');
        const f = p.f, key = where;
        // ket feladat ugyanahhoz a felvetelhez (Cambridge C1 utolso resze): az elozo resz szovege szol ujra
        const again = f.skill === 'listening' && !p.script.length;
        if (again) { const i = ex.raw.indexOf(p); p.script = (ex.raw[i - 1] || {}).script || []; }
        let text = p.text.join('\n').trim();
        const inline = /\{\{/.test(text);
        const T = TEXTS[`${f.skill} ${p.kind}${inline ? ' inline' : ''}`] || TEXTS[`${f.skill} ${p.kind}`] || fail(`nincs cim: ${f.skill} ${p.kind}`);
        const out = { id, skill: f.skill, kind: p.kind, minutes: f.min, title: p.title || T[0], instructions: p.instr || T[1] };
        if (f.kind === 'text') { out.min = f.len[0]; out.max = f.len[1]; out.task = p.task.join('\n').trim(); if (!out.task) fail('nincs feladat'); if (!p.title) out.title = `Writing ${id.slice(1)}`; delete out.instructions; return out; }
        if (f.kind === 'speak') { out.prompts = p.prompts; if (p.prompts.length < 4) fail('keves szobeli kerdes'); return out; }
        const items = [], removed = [];
        text = text.replace(/\{\{([\s\S]+?)\}\}/g, (all, body) => {
            const n = removed.length + 1; removed.push(body);
            const it = { q: `[${n}]` };
            if (p.kind === 'choice') { const o = body.split('|').map(x => x.trim()); it.right = o[0]; it.o = o; }
            else if (p.kind === 'gap') { const [a, stem] = body.split('<'); it.a = a.split('/').map(x => x.trim()); if (stem) it.q += ` (${stem.trim()})`; }
            else it.right = body.trim();
            items.push(it); return `[${n}]`;
        });
        const full = p.text.join('\n').replace(/\{\{([\s\S]+?)\}\}/g, (a, b) => p.kind === 'choice' ? b.split('|')[0] : p.kind === 'gap' ? b.split('<')[0].split('/')[0] : b);
        const src = flat(full + ' ' + p.script.map(s => s[1]).join(' '));
        for (const [t, body] of p.items) {
            const h = body.lastIndexOf(' # ');
            const ev = h > 0 ? body.slice(h + 3).trim() : '';
            const b = h > 0 ? body.slice(0, h) : body;
            if (ev) { if (!src.includes(flat(ev))) fail(`az idezet nincs a szovegben: ${ev}`); }
            else if (f.skill !== 'use') warn(`${where}: nincs idezet: ${b.slice(0, 60)}`);
            const why = ev ? `A szövegben: „${ev}”` : undefined;
            if (t === '=') { const o = b.split(' | '); items.push({ q: o[0].trim(), a: o[1].trim(), why }); continue; }
            if (p.kind === 'gap') {
                const k = b.lastIndexOf(' = '); if (k < 0) fail('nincs valasz: ' + b);
                const a = answers(b.slice(k + 3));
                if (f.skill !== 'use' && !a.some(x => src.includes(bare(flat(x).trim())))) warn(`${where}: a valasz nem szo szerint van a szovegben: ${a[0]}`);
                const more = a.flatMap(x => /^(the|a|an) /i.test(x) ? [x, x.replace(/^(the|a|an) /i, '')] : f.skill === 'use' ? [x] : [x, 'the ' + x]);
                items.push({ q: b.slice(0, k).trim().replace(/ \/\/ /g, '\n'), a: [...new Set(more)], why }); continue;
            }
            const o = b.split(' | ').map(x => x.trim());
            items.push({ q: o[0], right: o[1], o: o.slice(1), why });
        }
        if (items.length !== f.n) fail(`${items.length} kerdes van, ${f.n} kell`);
        const w = words(full) * (p.text.join('').trim() ? 1 : 0) + p.script.reduce((s, x) => s + words(x[1]), 0);
        if (f.w && (w < f.w[0] || w > f.w[1])) warn(`${where}: ${w} szo, ${f.w[0]}–${f.w[1]} kell`);
        if (text) out.text = text;
        if (p.script.length) out.script = p.script;
        if (f.skill === 'listening' && !p.script.length) fail('nincs hanganyag');
        if (p.kind === 'pick') {
            if (p.bank.length) out.bank = p.bank;
            else {
                const all = [...items.map(i => i.right), ...p.extra];
                if (new Set(all).size !== all.length) fail('azonos elem a listaban');
                out.bank = shuffle(all, key).map((x, i) => [String.fromCharCode(65 + i), x]);
                items.forEach(i => { i.a = out.bank.find(b => b[1] === i.right)[0]; delete i.right; });
            }
            for (const i of items) if (!out.bank.some(b => b[0] === i.a)) fail('nincs ilyen betu: ' + i.a);
        }
        out.items = items.map((i, j) => {
            if (p.kind !== 'choice') return i.why ? i : { q: i.q, a: i.a };
            if (new Set(i.o).size !== i.o.length || i.o.length < 2) fail('hibas valaszlehetosegek: ' + i.q);
            const tf = i.o.every(x => /^(true|false|not given)$/i.test(x));
            const o = tf ? ['True', 'False', 'Not given'].filter(x => i.o.some(y => y.toLowerCase() === x.toLowerCase())) : shuffle(i.o, `${key}.${j}.${i.q}`);
            return { q: i.q, o, a: o.findIndex(x => x.toLowerCase() === i.right.toLowerCase()), ...(i.why ? { why: i.why } : {}) };
        });
        out.words = again ? 0 : w;
        return out;
    });
    const minutes = parts.reduce((s, x) => s + x.minutes, 0);
    const sum = k => parts.filter(x => x.skill === k).reduce((s, x) => [s[0] + (x.words || 0), s[1] + (x.items || []).length], [0, 0]);
    const r = sum('reading'), l = sum('listening');
    const t = TOTALS[`${ex.exam} ${ex.level}`];
    if (t && (r[0] < t[0] || r[0] > t[1])) warn(`${ex.id}: az olvasas ${r[0]} szo, ${t[0]}–${t[1]} kell`);
    if (t && (l[0] < t[2] * 0.97 || l[0] > t[3] * 1.05)) warn(`${ex.id}: a hallas ${l[0]} szo, ${t[2]}–${t[3]} kell`);
    parts.forEach(x => { delete x.words; });
    return { id: ex.id, exam: ex.exam, level: ex.level, set: ex.set, full: true, minutes, title: ex.title,
        intro: `Teljes hosszúságú próbavizsga: az olvasás ${r[0]} szó és ${r[1]} kérdés, a hallás ${l[0]} szó és ${l[1]} kérdés.`, parts };
}
