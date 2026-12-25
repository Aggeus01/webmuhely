// Futtatas: node js/data/vocab/count.mjs  -> ujrairja a counts.js-t (szavak szama temankent es szintenkent),
// es kiirja a duplikalt szavakat (ugyanaz a szo ket temaban is lehet, de egy teman belul ne).
import { readdirSync, writeFileSync } from 'node:fs';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { ShortHu, Playable } from './playable.js';
const dir = dirname(fileURLToPath(import.meta.url));
const counts = {}, play = {}; let total = 0; const seen = new Map();
for (const f of readdirSync(join(dir, 't')).filter(f => f.endsWith('.js')).sort()) {
    const id = f.replace(/\.js$/, '');
    const { RAW } = await import(pathToFileURL(join(dir, 't', f)).href);
    const c = {}, pl = {}; const own = new Set();
    for (const line of RAW.split('\n')) {
        const p = line.trim().split('|');
        if (!p[0] || !p[1] || line.trim().startsWith('#')) continue;
        if (p.length < 4) console.warn('rovid sor', id, line);
        const k = p[0].trim().toLowerCase();
        if (own.has(k)) console.warn('duplikat a temaban', id, k);
        own.add(k);
        if (seen.has(k)) seen.get(k).push(id); else seen.set(k, [id]);
        const lv = (p[3] || 'A1').trim(); c[lv] = (c[lv] || 0) + 1; total++;
        if (Playable({ en: p[0].trim(), hu2: ShortHu(p[1]) }, 'words')) pl[lv] = (pl[lv] || 0) + 1;
    }
    counts[id] = c; play[id] = pl;
}
writeFileSync(join(dir, 'counts.js'), '// GENERALT FAJL: node js/data/vocab/count.mjs\nexport const COUNTS = ' + JSON.stringify(counts, null, 0).replace(/\},/g, '},\n  ') + ';\n'
    + '// jatszhato egyszavas tetelek (playable.js, Haztomb)\nexport const PLAY = ' + JSON.stringify(play, null, 0).replace(/\},/g, '},\n  ') + ';\n');
console.log('osszesen', total, 'szo,', seen.size, 'kulonbozo');
