// Minden hivatkozott fajl es fuggveny letezik-e. Egyetlen eliras vagy kimaradt fajl eleg ahhoz, hogy az oldal feheren maradjon.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const read = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8');
const exists = (file) => fs.existsSync(path.join(ROOT, file));
const files = fs.readdirSync(path.join(ROOT, 'js'), { recursive: true }).filter(f => f.endsWith('.js')).map(f => path.join('js', f));

const names = (list) => list.split(',').map(x => x.trim()).filter(Boolean);
const EXPORT = /^\s*export (?:async )?(?:function\*?|const|let|class) (\w+)/gm;
const EXPORT_MORE = /^export const [^=\n]*=.*?, (\w+) = /gm;      // export const A = …, B = …
const EXPORT_LIST = /^export \{([^}]*)\}/gm;

function exportsOf(file) {
    const source = read(file);
    return new Set([
        ...[...source.matchAll(EXPORT), ...source.matchAll(EXPORT_MORE)].map(m => m[1]),
        ...[...source.matchAll(EXPORT_LIST)].flatMap(m => names(m[1])).map(n => n.split(' as ').pop()),
    ]);
}

test('minden importált fájl és név létezik', () => {
    const wrong = [];
    for (const file of files) {
        const source = read(file), target = (to) => path.join(path.dirname(file), to);
        for (const [, to] of source.matchAll(/(?:from |import\(|^import )'(\.[^']+)'/gm)) if (!exists(target(to))) wrong.push(`${file}: nincs ilyen fájl: ${to}`);
        for (const [, list, to] of source.matchAll(/^import \{([^}]*)\} from '(\.[^']+)'/gm)) {
            if (!exists(target(to))) continue;
            const known = exportsOf(target(to));
            for (const name of names(list)) if (!known.has(name.split(' as ')[0])) wrong.push(`${file}: a ${to} fájlban nincs ${name}`);
        }
    }
    assert.deepEqual(wrong, []);
});

test('a kezdőlap stílusai, és a net nélküli működéshez elmentett fájlok megvannak', () => {
    const local = [...read('index.html').matchAll(/(?:href|src)="((?:css|js|icons)\/[^"]+|manifest\.webmanifest)"/g)].map(m => m[1]);
    const own = names(read('sw.js').match(/const OWN = \[(.*?)\];/)[1]).map(x => x.slice(1, -1)).filter(x => x !== './');
    assert.ok(local.length > 5 && own.length > 5);
    assert.deepEqual([...local, ...own].filter(f => !exists(f)), []);
});
