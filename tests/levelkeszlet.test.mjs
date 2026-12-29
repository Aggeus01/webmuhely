// A levélírás alapmondatai, a levélfajták és a mondatellenőrző.
import './browser.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';

const { SENTENCES, sentenceById, plain } = await import('../js/data/letterkit/sentences.js');
const { LETTER_TYPES, WHO, letterType, otherExamples } = await import('../js/data/letterkit/letters.js');
const { WALKS } = await import('../js/data/letterkit/walks.js');
const { LETTERS } = await import('../js/data/letters.js');
const { TABLES, walkOf } = await import('../js/data/gramsum.js');
const { sentenceMistake, firstLetters } = await import('../js/lettercheck.js');

test('legfeljebb 25 alapmondat van, mind kell valamelyik levélhez, és a nyelvtani hivatkozás él', () => {
    assert.ok(SENTENCES.length <= 25);
    const used = new Set(LETTER_TYPES.flatMap(t => t.lines.map(l => l[0])));
    assert.deepEqual(SENTENCES.filter(s => !used.has(s.id)).map(s => s.id), []);
    const cells = new Set(TABLES.flatMap(t => walkOf(t).map(w => w.key)));
    assert.deepEqual(SENTENCES.filter(s => s.gram && !cells.has(s.gram)).map(s => s.id), []);
});

test('a levélfajták csak létező alapmondatot használnak, hivatalosban nincs rövidítés', () => {
    const all = [...LETTER_TYPES, ...Object.values(WALKS).flatMap(w => w.cases.map(c => ({ ...c, who: letterType(w.id).who })))];
    for (const type of all) {
        assert.ok(WHO[type.who], type.id);
        for (const [id, en, hu] of type.lines) {
            assert.ok(sentenceById(id) && en && hu, `${type.id}: ${id}`);
            if (type.who !== 'friend') assert.doesNotMatch(en, /[’']/, `${type.id}: ${en}`);
        }
    }
});

test('a végigvezetés minden kérdésére van válasz, és hibánál mindig van másik mondat', () => {
    for (const walk of Object.values(WALKS)) {
        const type = letterType(walk.id);
        assert.ok(LETTERS.some(l => l.id === walk.exam));
        assert.equal(walk.build.length, type.lines.length + 2);
        assert.deepEqual(walk.clues.map(c => c[1]).sort(), walk.task.map((_, k) => k));
        for (const [id, en] of type.lines) assert.ok(id === 'look' || otherExamples(id, [en], walk.cases).length, `nincs másik mondat: ${id}`);
        const texts = [...walk.build.flatMap(([, wrong], k) => (k && k <= type.lines.length ? wrong.map(w => [w[0], plain(type.lines[k - 1][1])]) : []))];
        assert.deepEqual(texts.filter(([bad, good]) => !sentenceMistake(bad, good)), []);
        for (const c of walk.cases) assert.deepEqual(c.lines.map(l => l[0]), type.lines.map(l => l[0]));
    }
});

test('mondatellenőrző: a jó átmegy, a rossznál a konkrét ok jön', () => {
    const good = 'I look forward to hearing from you.';
    assert.equal(sentenceMistake('i look forward to hearing from you', good), null);
    assert.match(sentenceMistake('I look forward to hear from you.', good), /-ing/);
    const known = 'If I had known about this, I would have chosen another shop.', seen = 'When I opened the box, I noticed that the screen had been damaged.';
    assert.match(sentenceMistake('If I would have known about this, I would have chosen another shop.', known), /nem kerül would/);
    assert.match(sentenceMistake('If I had know about this, I would have chosen another shop.', known), /harmadik alak/);
    assert.match(sentenceMistake('When I opened the box, I noticed that the screen had damaged.', seen), /been/);
    assert.match(sentenceMistake('When I opened the box, I noticed that the screen has been damaged.', seen), /hátrébb/);
    assert.match(sentenceMistake('When I opened the box, I noticd that the screen had been damaged', seen), /elírás/);
    assert.match(sentenceMistake('When I opened box, I noticed that the screen had been damaged', seen), /Kimaradt: the/);
    assert.match(sentenceMistake('I told that it was the best model.', 'I was told that it was the best model.'), /én mondtam/);
    assert.match(sentenceMistake('I am writing about the laptop', 'about the laptop I am writing'), /sorrend/);
    assert.match(sentenceMistake("I'm still waiting.", 'I am still waiting.'), /nem rövidítünk/);
    assert.match(sentenceMistake('I am writing to you in connection the jacket', 'I am writing to you in connection with the jacket.'), /with/);
    assert.equal(sentenceMistake('I am sorry, but I cannot come.', 'I’m sorry, but I can’t come.'), null);
    assert.equal(firstLetters('I am writing.'), 'I a_ w______.');
});

test('rövid szövegek: minden helyre pontosan egy döntő infó jut, és van benne mellékes is', async () => {
    const { TEXT_GAPS } = await import('../js/data/letterkit/complaint_texts.js');
    for (const walk of Object.values(WALKS)) {
        for (const id of walk.optional) assert.ok(letterType(walk.id).lines.some(l => l[0] === id), id);
        for (const text of walk.texts) {
            assert.deepEqual(text.text.map(t => t[1]).sort(), [...TEXT_GAPS.map(g => g[0]), 'extra'].sort(), text.id);
            for (const [role] of TEXT_GAPS) assert.ok(text.answers[role]?.length, `${text.id}: ${role}`);
        }
    }
});
