// Probavizsgak valaszkulcsainak levalasztasa (node tools/vizsgakulcs.mjs <forras-mappa> <kimeneti.sql>)
//
// A probavizsgak teljes forrasa (helyes valaszokkal, magyarazatokkal) NEM a nyilvanos repoban van,
// hanem a projekt privat mappajaban (valaszkulcsok/forras/: exams.js, exams_a.js, exams_a2.js, exams_b1.js, exams_c1.js).
// Ez a szkript:
//   1. betolti a teljes forrast,
//   2. megirja a js/data/exams_list.js-t valaszok (a) es magyarazatok (why) NELKUL - ez kerul a weboldalra,
//   3. megirja az SQL-t, amely a kulcsokat a Supabase exam_keys tablajaba tolti (ezt az SQL Editorban kell futtatni).
// Uj vagy modositott probavizsga utan: a forrast kell szerkeszteni, ujrafuttatni ezt, es az SQL-t ujra lefuttatni.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const [src, outSql] = process.argv.slice(2);
if (!src || !outSql) { console.error('Hasznalat: node tools/vizsgakulcs.mjs <forras-mappa> <kimeneti.sql>'); process.exit(1); }
const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = path.join(repo, 'js', 'data');

// a forras a repo tobbi adatfajljat (practice/) is importalja: ideiglenes masolatban rakjuk ossze
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'lp-keys-'));
fs.cpSync(data, path.join(tmp, 'data'), { recursive: true });
for (const f of fs.readdirSync(src).filter(f => f.endsWith('.js'))) fs.copyFileSync(path.join(src, f), path.join(tmp, 'data', f));
const { EXAMS } = await import(pathToFileURL(path.join(tmp, 'data', 'exams.js')).href);
fs.rmSync(tmp, { recursive: true, force: true });

const KIND = { choice: 'c', gap: 'g', pick: 'p' };
const keys = {};
const pub = EXAMS.map(e => {
    const k = {};
    const ids = new Set();
    const parts = e.parts.map(p => {
        if (ids.has(p.id)) throw new Error(`Ket azonos reszazonosito: ${e.id} / ${p.id}`);
        ids.add(p.id);
        if (!p.items || !KIND[p.kind]) return p;
        const items = p.items.map((it, j) => {
            const { a, why, ...rest } = it;
            if (a === undefined) throw new Error(`Nincs helyes valasz: ${e.id} ${p.id}.${j}`);
            if (p.kind === 'choice' && !Number.isInteger(a)) throw new Error(`Hibas index: ${e.id} ${p.id}.${j}`);
            if (p.kind === 'gap' && !(Array.isArray(a) && a.length)) throw new Error(`Hibas beiros valasz: ${e.id} ${p.id}.${j}`);
            k[`${p.id}.${j}`] = { t: KIND[p.kind], s: p.skill, a, ...(why ? { why } : {}) };
            return rest;
        });
        return { ...p, items };
    });
    if (Object.keys(k).length) keys[e.id] = k;
    return { ...e, parts };
});

// ellenorzes: a nyilvanos valtozatban sehol ne maradjon valasz
const leak = JSON.stringify(pub).match(/"(a|why)":/);
if (leak) throw new Error('A nyilvanos valtozatban valasz maradt: ' + leak[0]);

fs.writeFileSync(path.join(data, 'exams_list.js'),
    '// GENERALT FAJL, ne szerkeszd kezzel (tools/vizsgakulcs.mjs). A probavizsgak a helyes valaszok nelkul:\n'
    + '// a kulcsok a Supabase-ben vannak (exam_keys), es csak beadas utan jonnek le (grade_exam).\n'
    + 'export const EXAMS_LIST = ' + JSON.stringify(pub) + ';\n');

const q = s => "'" + String(s).replace(/'/g, "''") + "'";
const rows = Object.entries(keys).map(([id, k]) => `(${q(id)}, ${q(JSON.stringify(k))}::jsonb)`);
fs.writeFileSync(outSql,
    '-- LinguaPort: probavizsgak valaszkulcsai. TITKOS, ne keruljon a nyilvanos repoba!\n'
    + '-- Elobb a supabase/valaszkulcs.sql fusson le. Ez ujra futtathato (a meglevo kulcsokat frissiti).\n'
    + 'insert into public.exam_keys (exam_id, keys) values\n' + rows.join(',\n')
    + '\non conflict (exam_id) do update set keys = excluded.keys, updated_at = now();\n'
    + `select count(*) as vizsgak_szama from public.exam_keys;\n`);
console.log(`${pub.length} probavizsga, ${Object.values(keys).reduce((s, k) => s + Object.keys(k).length, 0)} kulcs -> ${outSql}`);
