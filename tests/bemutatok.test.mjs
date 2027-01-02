// A tanar bemutatoi: sorszam es cim a fajlnevbol, hianyzo sorszamok (js/deckname.js), feltoltes, csere, atnevezes (js/store/decks.js)
import './browser.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
const { deckName, missingNumbers } = await import('../js/deckname.js');
const store = await import('../js/store.js');

test('a fajl nevebol sorszam es olvashato cim lesz', () => {
    const names = {
        '01. A MONDAT(szórend).ppt': [1, 'A mondat (szórend)'],
        '03. TO BE ragozása és tagadása.ppt': [3, 'To be ragozása és tagadása'],
        '04. MUTATÓSzÓK.ppt': [4, 'Mutatószók'],
        '32. Segédigék.ppt': [32, 'Segédigék'],
        '40. FÜGGŐ BESZÉD (Indirect speech).PPTX': [40, 'Függő beszéd (Indirect speech)'],
        'Ünnepek.ppsx': [null, 'Ünnepek'],
    };
    for (const [file, [number, title]] of Object.entries(names)) for (const form of ['NFC', 'NFD']) assert.deepEqual(deckName(file.normalize(form)), { number, title }, file);
});
test('a kimaradt sorszamok tomoren latszanak', () => {
    assert.equal(missingNumbers([1, 2, 5, 9]), '3–4, 6–8');
    assert.equal(missingNumbers([2, 4]), '1, 3');
    assert.equal(missingNumbers([1, 2]), '');
    assert.equal(missingNumbers([]), '');
});
test('feltoltes, csere, atnevezes, torles', async () => {
    await store.deckSave(2, 'Névmások', { name: 'a.ppt' });
    await store.deckSave(1, 'A mondat', { name: 'b.ppt' });
    const [first, before] = await store.deckList();
    assert.equal(first.number, 1);
    await store.deckSave(2, 'Névmások', { name: 'c.pptx' });
    const after = (await store.deckList())[1];
    assert.ok(after.path !== before.path && after.path.endsWith('.pptx'));
    await assert.rejects(store.deckRename(2, { number: 1, title: 'Névmások' }), /már van/);
    await store.deckRename(2, { number: 3, title: 'Személyes névmások' });
    await store.deckRemove(first);
    assert.deepEqual((await store.deckList()).map(d => [d.number, d.title]), [[3, 'Személyes névmások']]);
});
