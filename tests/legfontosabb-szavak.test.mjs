// A 3000 legfontosabb szo adatai: teljes-e, nincs-e benne ismetlodes, es a temak jelolese letezo szora mutat-e.
import './browser.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';

const { COVER, PACKS, PACK, STEP, loadPack, loadStep, topicMarks, stepOf } = await import('../js/data/vocab/top/index.js');
const { MARKS } = await import('../js/data/vocab/top/marks.js');
const { VOCAB_TOPICS, topicById, loadTopic } = await import('../js/data/vocab/index.js');

test('a harom lepcso teljes, minden szo egyszer szerepel, es letezo temahoz tartozik', async () => {
    const words = (await Promise.all(COVER.map((_, step) => loadStep(step)))).flat();
    assert.equal(words.length, COVER.length * STEP);
    assert.equal(new Set(words.map(w => w.en.toLowerCase())).size, words.length);
    for (const w of words) assert.ok(topicById(w.topic) && w.hu && w.ph && w.ex, w.en);
});

test('a csomagok hezag nelkul kovetik egymast', async () => {
    assert.equal((await loadPack(0)).length, PACK);
    assert.equal((await loadPack(PACKS - 1)).length, PACK);
    assert.equal((await loadPack(0))[0].en, 'the');
});

test('a jelolt szavak benne vannak a temajukban', async () => {
    for (const id of Object.keys(MARKS).filter((_, i) => i % 20 === 0)) {
        const have = new Set((await loadTopic(id)).map(w => w.en.toLowerCase()));
        for (const en of (await topicMarks(id)).keys()) assert.ok(have.has(en), `${id}: ${en}`);
    }
    assert.ok(VOCAB_TOPICS.length > 800);
});

test('a szokartya tudja, melyik szo gyakori', async () => {
    assert.equal(await stepOf('to go'), 0);
    assert.equal(await stepOf('xylophone'), -1);
});
