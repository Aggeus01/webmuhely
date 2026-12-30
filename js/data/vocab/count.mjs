// Futtatas: node js/data/vocab/count.mjs  -> ujrairja a counts.js-t (szavak szama temankent es szintenkent),
// es kiirja a duplikalt szavakat (ugyanaz a szo ket temaban is lehet, de egy teman belul ne).
// Kozben elkesziti a szokartya szotarat is (dict/<kezdobetu>.js): szavak es rovid kifejezesek, 'angol|magyar|KIEJTES' sorok.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { ShortHu, Playable } from './playable.js';
import { buildTop } from './top/build.mjs';
const dir = dirname(fileURLToPath(import.meta.url));
const counts = {}, play = {}; let total = 0; const seen = new Map();
const entries = [];       // minden sor, a legfontosabb szavak (top/) osszeallitasahoz
const LV = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'], dict = new Map();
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
        entries.push({ en: p[0].trim(), hu: p[1].trim(), ph: p[2].trim(), level: lv, emoji: (p[4] || '').trim(), ex: (p[5] || '').trim(), opp: (p[6] || '').trim(), topic: id });
        // egy szo tobb temaban is lehet: a legalacsonyabb szintu a leggyakoribb jelentes
        const at = LV.indexOf(lv), dk = k.replace(/’/g, "'").replace(/^(to|an?|the) (?=[a-z' -]+$)/, '');
        if (/^[a-z][a-z' -]*$/.test(dk) && dk.split(' ').length <= 5 && !(dict.get(dk)?.at <= at)) dict.set(dk, { at, row: [dk, p[1].trim(), (dk === k ? p[2] : p[2].replace(/^\S+ /, '')).trim()].join('|') });
        if (Playable({ en: p[0].trim(), hu2: ShortHu(p[1]) }, 'words')) pl[lv] = (pl[lv] || 0) + 1;
    }
    counts[id] = c; play[id] = pl;
}
writeFileSync(join(dir, 'counts.js'), '// GENERALT FAJL: node js/data/vocab/count.mjs\nexport const COUNTS = ' + JSON.stringify(counts, null, 0).replace(/\},/g, '},\n  ') + ';\n'
    + '// jatszhato egyszavas tetelek (playable.js, Haztomb)\nexport const PLAY = ' + JSON.stringify(play, null, 0).replace(/\},/g, '},\n  ') + ';\n');
const D = join(dir, 'dict'), abc = {};
rmSync(D, { recursive: true, force: true }); mkdirSync(D);
for (const k of [...dict.keys()].sort()) (abc[k[0]] ||= []).push(dict.get(k).row);
for (const a in abc) writeFileSync(join(D, a + '.js'), '// GENERALT FAJL: node js/data/vocab/count.mjs\nexport const RAW = ' + JSON.stringify(abc[a].join('\n')).replace(/\\n/g, '\\n\\\n') + ';\n');
console.log('szokartya szotara:', dict.size, 'szo es kifejezes');
console.log('osszesen', total, 'szo,', seen.size, 'kulonbozo');
buildTop(entries);
