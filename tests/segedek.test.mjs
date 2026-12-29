// Kozos segedek (js/util.js) es az idozitett ismetles (js/srs.js).
import './browser.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { shuffle, randomItem, capitalize, readJson, writeJson } from '../js/util.js';
import { nextReview, isDue } from '../js/srs.js';

test('a keverés semmit nem hagy el, és az eredeti listához nem nyúl', () => {
    const list = Array.from({ length: 50 }, (_, i) => i), mixed = shuffle(list);
    assert.deepEqual(list, Array.from({ length: 50 }, (_, i) => i));
    assert.notDeepEqual(mixed, list);
    assert.deepEqual([...mixed].sort((a, b) => a - b), list);
    assert.ok(list.includes(randomItem(list)));
});

test('nagy kezdőbetű', () => {
    assert.equal(capitalize('she is'), 'She is');
    assert.equal(capitalize(''), '');
});

test('tárolás: visszaadja a mentettet, sérült adatnál és tele tárhelynél sem áll le', () => {
    writeJson('proba', { a: 1 });
    assert.deepEqual(readJson('proba'), { a: 1 });
    assert.equal(readJson('nincs'), null);
    localStorage.setItem('hibas', '{fel');
    assert.equal(readJson('hibas'), null);
    const { setItem } = localStorage;
    localStorage.setItem = () => { throw new Error('QuotaExceededError'); };
    try { assert.doesNotThrow(() => writeJson('proba', 2)); } finally { localStorage.setItem = setItem; }
});

test('ismétlés: jó válasz után később, rossz után holnap jön újra', () => {
    const days = (r) => Math.round((new Date(r.due_at) - Date.now()) / 864e5);
    const good = nextReview(3, true), bad = nextReview(3, false);
    assert.equal(good.box, 4);
    assert.ok(days(good) >= 13);
    assert.equal(bad.box, 0);
    assert.ok(days(bad) <= 1);
    assert.equal(isDue(good), false);
    assert.equal(isDue({ due_at: '2020-01-01' }), true);
});
