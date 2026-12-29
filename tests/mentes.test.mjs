// Belepes es mentes bemutato modban (js/store.js).
import './browser.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';

const store = await import('../js/store.js');     // a kornyezet utan toltjuk be
await store.init();

test('belépés és kilépés', async () => {
    assert.equal(store.isDemo(), true);
    store.demoLogin('demo-student');
    assert.equal(store.currentUser().role, 'student');
    await store.signOut();
    assert.equal(store.currentUser(), null);
});

test('szószedet: felvétel, módosítás, törlés', async () => {
    store.demoLogin('demo-student');
    await store.glossaryAdd({ word: 'bridge', meaning: 'híd' });
    const [saved] = await store.glossaryList();
    assert.equal(saved.word, 'bridge');
    await store.glossaryUpdate(saved.id, { meaning: 'híd, átjáró' });
    assert.equal((await store.glossaryList())[0].meaning, 'híd, átjáró');
    await store.glossaryRemove(saved.id);
    assert.deepEqual(await store.glossaryList(), []);
});

test('haladás és írás: mindenki csak a sajátját látja', async () => {
    store.demoLogin('demo-student');
    await store.progressSet('g-to-be', 80);
    await store.writingAdd('w-a1', 'Dear Tom,', null);
    assert.equal((await store.progressList()).find(p => p.module_id === 'g-to-be').score, 80);
    assert.equal((await store.writingList()).length, 1);
    store.demoLogin('demo-student2');
    assert.deepEqual(await store.progressList(), []);
    assert.deepEqual(await store.writingList(), []);
});
