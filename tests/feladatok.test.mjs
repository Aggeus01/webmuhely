// A nyelvtani feladatgenerator es a vizsgapontozas.
import './browser.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';

// a kornyezet utan toltjuk be
const { GRAM_TOPICS, makeExercises } = await import('../js/data/gramgen.js');
const { GapOk, Score } = await import('../js/views/exam.js');

test('minden nyelvtani témából készül feladat, és a jó válasz a lehetőségek között van', () => {
    for (const { id, name } of GRAM_TOPICS.flatMap(g => g.items)) {
        const list = makeExercises(id, 40);
        assert.ok(list.length > 0, `${name}: nincs feladat`);
        for (const ex of list) {
            assert.ok(ex.q && ex.a?.length, `${name}: hiányos feladat`);
            assert.doesNotMatch(JSON.stringify(ex), /undefined|NaN/, name);
            if (ex.type !== 'choice') continue;
            assert.ok(ex.options.includes(ex.a), `${name}: nincs benne a jó válasz: ${ex.q}`);
            assert.equal(new Set(ex.options).size, ex.options.length, `${name}: ismétlődő válasz: ${ex.q}`);
        }
    }
});

test('kiegészítős válasz: a kis- és nagybetű és a pont nem számít, az üres nem jó', () => {
    const item = { a: ["don't", 'do not'] };
    assert.equal(GapOk(item, ' Do not. '), true);
    assert.equal(GapOk(item, 'don’t'), true);
    assert.equal(GapOk(item, 'does not'), false);
    assert.equal(GapOk(item, ''), false);
});

test('vizsga pontozása: részenként százalék, készségenként és összesen átlag', () => {
    const exam = { parts: [
        { id: 'r1', kind: 'choice', skill: 'reading', items: [{ a: 0 }, { a: 1 }, { a: 2 }, { a: 0 }] },
        { id: 'l1', kind: 'gap', skill: 'listening', items: [{ a: ['ten'] }, { a: ['Monday'] }] },
        { id: 'w1', kind: 'write', skill: 'writing' },
    ] };
    const result = Score(exam, { answers: { 'r1.0': 0, 'r1.1': 1, 'r1.2': 2, 'r1.3': 3, 'l1.0': 'Ten', 'l1.1': 'monday' }, ai: {} });
    assert.deepEqual(result.skills, [['reading', 75], ['listening', 100]]);
    assert.equal(result.overall, 88);
    assert.deepEqual(result.pending.map(p => p.id), ['w1']);
});
