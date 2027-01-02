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

test('szótárfüzet: felvétel, módosítás, törlés', async () => {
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

test('admin: keresés, lapozás, kitiltás, törlés', async () => {
    store.demoLogin('demo-admin');
    const first = await store.adminUsers({}, 'name', null, 3), rest = await store.adminUsers({}, 'name', first.rows.at(-1).cursor, 3);
    assert.equal(first.count, 4);
    assert.equal(new Set([...first.rows, ...rest.rows].map(u => u.id)).size, 4);
    assert.deepEqual((await store.adminUsers({ q: 'dani' })).rows.map(u => u.id), ['demo-student2']);

    await store.adminBan('demo-student2', 3);
    assert.throws(() => store.demoLogin('demo-student2'), /kitiltotta/);
    assert.equal((await store.adminUsers({ banned: true })).count, 1);
    await store.adminBan('demo-student2', 0);
    assert.equal(store.demoLogin('demo-student2').id, 'demo-student2');

    store.demoLogin('demo-admin');
    assert.equal(await store.adminBulk(['demo-student2'], 'delete'), 1);
    assert.equal((await store.adminUsers()).count, 3);
});
