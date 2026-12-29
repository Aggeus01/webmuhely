// A Nyelvtan roviden megalloi: minden cella pontosan egy reszben van, es minden reszhez ertelmes feladatok keszulnek.
import './browser.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';

const { TABLES, walkOf } = await import('../js/data/gramsum.js');
const { partsOf, tasksOf } = await import('../js/data/gramsum_practice.js');

test('a részek hézag nélkül végigérnek minden fülön, és egyik sem hosszabb öt cellánál', () => {
    for (const tb of TABLES) {
        const walk = walkOf(tb);
        let next = 0;
        for (const { from, to } of partsOf(tb, walk)) { assert.equal(from, next, tb.id); assert.ok(to >= from && to - from < 5, tb.id); next = to + 1; }
        assert.equal(next, walk.length, tb.id);
    }
});

test('minden feladatnak egyetlen jó megoldása van, és kirakható', () => {
    for (const tb of TABLES) {
        const walk = walkOf(tb);
        for (const { from, to } of partsOf(tb, walk)) for (let k = 0; k < 40; k++) for (const t of tasksOf(tb, walk.slice(from, to + 1))) {
            assert.ok(t.ask && t.why && walk.some(w => w.key === t.key), tb.id);
            if (t.kind === 'pick') { assert.ok(t.options.length > 1 && new Set(t.options).size === t.options.length); assert.equal(t.options.filter(o => o === t.good).length, 1); }
            else { const left = [...t.tiles]; for (const w of t.words) { const at = left.indexOf(w); assert.ok(at >= 0, `${tb.id}: ${w}`); left.splice(at, 1); } }
        }
    }
});
