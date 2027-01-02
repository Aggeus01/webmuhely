// Szotarfuzet: a szavak alakjai (mult ido, fokozas) es a lista osszeallitasa.
import './browser.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';

const { edSound, wordForms } = await import('../js/wordforms.js');
const { wordbookEntries } = await import('../js/views/wordbookparts.js');
const lines = (word, ph) => wordForms(word, ph).map(f => `${f.kind}${f.also ? '*' : ''}: ${f.forms.map(x => x[0]).join(', ')}`);

test('ige: rendhagyó három alakkal, szabályos -ed végződéssel', () => {
    assert.deepEqual(lines('go'), ['irregular: go, went, gone']);
    assert.deepEqual(lines('undo'), ['irregular: undo, undid, undone']);
    assert.deepEqual(lines('want'), ['regular: want, wanted']);
    assert.deepEqual(lines('study'), ['regular: study, studied']);
    assert.deepEqual(lines('stop'), ['regular: stop, stopped']);
    assert.deepEqual(lines('book'), ['regular*: book, booked']);
    assert.deepEqual(lines('injured'), ['regular*: injure, injured']);
});

test('kifejezésben az első szó az ige', () => {
    assert.deepEqual(lines('give up'), ['irregular: give up, gave up, given up']);
    assert.deepEqual(lines('look after'), ['regular: look after, looked after']);
    assert.deepEqual(lines('book club'), []);
    assert.equal(wordForms('give up', 'GIV AP')[0].forms[1][1], 'GÉJV AP');
});

test('melléknév fokozása', () => {
    assert.deepEqual(lines('big'), ['er: big, bigger, the biggest']);
    assert.deepEqual(lines('happy'), ['er: happy, happier, the happiest']);
    assert.deepEqual(lines('beautiful'), ['more: beautiful, more beautiful, the most beautiful']);
    assert.deepEqual(lines('good'), ['odd: good, better, the best']);
    for (const word of ['dead', 'daily', 'unique', 'table', 'How are you?']) assert.deepEqual(lines(word), [], word);
});

test('az -ed kiejtése', () => {
    assert.equal(edSound('work', 'VÖRK'), 'T');
    assert.equal(edSound('wash', 'VOS'), 'T');
    assert.equal(edSound('play', 'PLÉJ'), 'D');
    assert.equal(edSound('change', 'CSÉJNDZS'), 'D');
    assert.equal(edSound('need', 'NÍD'), 'ID');
});

test('a mentett és a gyakorolt szavak egy listában, ismétlés nélkül', () => {
    const due = '2027-01-01T04:00:00Z';
    const list = wordbookEntries([{ id: 1, word: 'go', meaning: 'megy', phonetic: 'GÓU', box: 0, due_at: due }],
        [{ w: { en: 'go', hu: 'megy', ph: 'GÓU' }, b: 1, d: due }, { w: { en: 'big', hu: 'nagy', ph: 'BIG' }, b: 2, d: due }], wordForms);
    assert.deepEqual(list.map(e => [e.word, !!e.own]), [['big', false], ['go', true]]);
});
