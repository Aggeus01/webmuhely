// A harom ido szinei es a 12 igeido kozos idovonala (js/timecolors.js, js/tensemap.js)
import test from 'node:test';
import assert from 'node:assert/strict';
import './browser.mjs';
import { TABLES, cellOf, walkOf } from '../js/data/gramsum.js';
import { timeOf, cellTime } from '../js/timecolors.js';
import { tenseMap } from '../js/tensemap.js';

const Time = (key, en) => timeOf(en, cellOf(key));
test('a jovo minden darabja jovo szinu', () => {
    for (const en of ['will', 'be', 'cooking', 'will be', 'I’ll cook when I get home.']) assert.equal(Time('cont-will', en), 'will', en);
});
test('a masik idobol vett pelda a sajat szinet kapja', () => {
    assert.equal(Time('cont-past', 'am'), 'pres');
    assert.equal(Time('perf-pres', 'I cooked dinner yesterday.'), 'past');
    assert.equal(Time('perf-past', 'have'), 'pres');
    assert.equal(Time('caus-perfpres', 'have had'), 'pres');
});
test('ami nem mutat idot, az nem kap szint', () => {
    for (const en of ['go, went, gone', 'Future Continuous.', 'since']) assert.equal(Time('cont-will', en), '', en);
});
test('az idovonalon mind a 12 igeido ott van, a tanar sorrendjeben szamozva', () => {
    const walk = walkOf(TABLES.find(t => t.id === 'ido'));
    const svg = tenseMap(walk, 'cont-will', { w: 1000, x: [260, 540, 820], reach: 90, top: 74, step: 116, r: 13, font: 20, number: 17 });
    walk.forEach((entry, n) => { assert.match(svg, new RegExp(`data-key="${entry.key}"[^>]*aria-label="${n + 1}\\. `)); assert.equal(cellTime(entry), entry.t); });
    assert.equal(walk.length, 12);
});
