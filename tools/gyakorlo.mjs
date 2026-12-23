// A vizsgagyakorlo vizsgahosszu olvasasai es hallasai: tools/gyakorlo/*.txt -> js/data/practice/long/<id>.js + long_list.js
// (a lista a cimeket tartalmazza, a szoveg csak megnyitaskor toltodik be).  Futtatas: node tools/gyakorlo.mjs
//
//   #R B2 ECL | cim          olvasas; #L B2 ECL | cim : hallas (soronkent  Nev: mondat)
//   ...szoveg...
//   ? kerdes | jo | rossz | rossz # idezet      feleletvalasztos (a sorrendet a gep keveri)
//   ? kerdes = jo / masik jo # idezet           beiros (egy feladaton belul mind ilyen)
//   T allitas # idezet    F allitas # idezet    N allitas     igaz / hamis / nincs benne
import { readdirSync, readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { words, expand } from './vizsga-szoveg.mjs';

const root = new URL('..', import.meta.url).pathname;
const dir = root + 'tools/gyakorlo/', out = root + 'js/data/practice/long/';
const LEN = { R: { A1: [120, 220], A2: [260, 380], B1: [480, 650], B2: [800, 1000], C1: [1200, 1300] }, L: { A1: [90, 200], A2: [180, 320], B1: [380, 600], B2: [600, 900], C1: [800, 1200] } };
const TF = ['True', 'False', 'Not given'];

const slug = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
const flat = s => s.toLowerCase().replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' ');
const hash = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
function shuffle(list, key) {
    const a = [...list]; let h = hash(key);
    for (let i = a.length - 1; i > 0; i--) { h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
}

const list = [];
rmSync(out, { recursive: true, force: true }); mkdirSync(out, { recursive: true });
for (const file of readdirSync(dir).filter(f => f.endsWith('.txt')).sort()) {
    for (const block of readFileSync(dir + file, 'utf8').split(/^(?=#[RL] )/m).filter(b => b.trim())) {
        const lines = block.split('\n');
        const head = /^#([RL]) (\S+) (\S+) \| (.+)$/.exec(lines.shift());
        if (!head) throw new Error(`${file}: hibas fejlec: ${block.slice(0, 60)}`);
        const [, type, level, exam, title] = head;
        const id = `xp-${type === 'R' ? 'rl' : 'll'}-${level.toLowerCase()}-${slug(title)}`;
        const q = lines.filter(l => /^([?] |[TFN] )/.test(l)), body = lines.filter(l => !/^([?] |[TFN] )/.test(l)).join('\n').trim();
        const script = type === 'L' ? body.split('\n').filter(l => l.trim()).map(l => { const m = /^([^:]{1,30}): (.+)$/.exec(l); if (!m) throw new Error(`${id}: hibas sor: ${l}`); return [m[1], m[2]]; }) : null;
        const text = script ? script.map(s => s[1]).join(' ') : body;
        const src = flat(text);
        const gap = q.some(l => /^\? [^|]+ = /.test(l));
        const items = q.map((l, i) => {
            const h = l.lastIndexOf(' # '), ev = h > 0 ? l.slice(h + 3).trim() : '', b = (h > 0 ? l.slice(0, h) : l).slice(2).trim();
            if (ev && !src.includes(flat(ev))) throw new Error(`${id}: az idezet nincs a szovegben: ${ev}`);
            if (!ev && l[0] !== 'N') throw new Error(`${id}: nincs idezet: ${b}`);
            const why = ev ? { why: `A szövegben: „${ev}”` } : { why: 'Erről a szöveg nem mond semmit.' };
            if (l[0] !== '?') { if (gap) throw new Error(`${id}: vegyes kerdestipus`); return { q: b, o: TF, a: 'TFN'.indexOf(l[0]), ...why }; }
            if (gap) {
                const [qq, a] = b.split(' = ');
                return { q: qq.trim(), a: [...new Set(a.split(' / ').flatMap(expand))], ...why };
            }
            const o = b.split(' | ').map(x => x.trim());
            if (o.length < 4 || new Set(o).size !== o.length) throw new Error(`${id}: hibas valaszok: ${b}`);
            const mixed = shuffle(o.slice(1), title + i);
            return { q: o[0], o: mixed, a: mixed.indexOf(o[1]), ...why };
        });
        const n = words(text), [min, max] = LEN[type][level];
        if (n < min || n > max) console.warn(`FIGYELEM ${id}: ${n} szo, ${min}–${max} kell`);
        const skill = type === 'R' ? 'reading' : 'listening', kind = gap ? 'gap' : 'choice';
        const minutes = Math.max(10, Math.ceil(type === 'R' ? n / 50 + items.length * 0.7 : n / 70 + items.length * 0.5 + 1));
        const instructions = type === 'R' ? 'Olvasd el a szöveget, és válaszd ki a helyes választ.'
            : gap ? 'Először olvasd el a kérdéseket. Írj be 1–4 szót vagy számot, amit a felvételen hallasz. Kétszer hallgathatod meg.' : 'Először olvasd el a kérdéseket, utána válaszd ki a helyes választ. Kétszer hallgathatod meg.';
        const ex = {
            id, practice: true, skill, exam, level, title, words: n,
            intro: `Vizsgahosszú ${type === 'R' ? 'olvasás' : 'hallás'} (${exam} típus, ${level}): ${n} szó, ${items.length} kérdés. Időzítővel; beadás után azonnal látod az eredményt.`,
            parts: [{ id: 'p1', skill, kind, minutes, title, instructions, ...(script ? { script } : { text }), items }],
        };
        if (list.some(x => x.id === id)) throw new Error('ket azonos azonosito: ' + id);
        writeFileSync(`${out}${id}.js`, `// GENERALT FAJL (tools/gyakorlo.mjs)\nexport default ${JSON.stringify(ex)};\n`);
        list.push({ id, practice: true, skill, exam, level, title, words: n, parts: [{ id: 'p1', skill, kind, minutes, title, n: items.length }] });
    }
}
writeFileSync(root + 'js/data/practice/long_list.js', `// GENERALT FAJL (tools/gyakorlo.mjs): a vizsgahosszu feladatok listaja, a szoveguk a long/ mappaban van.\nexport const PRACTICE_LONG = [\n${list.map(x => JSON.stringify(x)).join(',\n')}\n];\n`);
const count = {}; list.forEach(x => { const k = `${x.skill} ${x.level}`; count[k] = (count[k] || 0) + 1; });
console.log(count);
