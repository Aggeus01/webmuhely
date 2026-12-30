// Ami a gyakorlásnál nehezen megy: mikor ajánljuk átnézésre, és mit mond róla a napi értesítés.
import './browser.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';

// a szinkron ismetlodo idozitoje ne tartsa eletben a tesztet
const Repeat = globalThis.setInterval;
globalThis.setInterval = (...args) => Repeat(...args).unref();

const store = await import('../js/store.js');
const { cellOf } = await import('../js/data/gramsum.js');
const { KINDS } = await import('../js/data/gramsum_ten.js');
const { noteAnswers, noteReviewed, weakGrammar } = await import('../js/weakgrammar.js');
const { practiceHelp } = await import('../js/practicehelp.js');
await store.init();
await store.demoLogin('demo-student');

test('egy hiba még nem számít, több igen, és ami újra megy, az kikerül', () => {
    noteAnswers('if2', false);
    assert.deepEqual(weakGrammar(), []);
    noteAnswers('if2', false);
    noteAnswers('perf-pres', ...Array(5).fill(false));
    assert.deepEqual(weakGrammar(), ['perf-pres', 'if2']);
    noteAnswers('if2', true, true);
    assert.deepEqual(weakGrammar(), ['perf-pres']);
    noteReviewed('perf-pres');                      // a tanár újra elmondta
    assert.deepEqual(weakGrammar(), []);
    noteAnswers('perf-pres', false);                // de megint nem ment
    assert.deepEqual(weakGrammar(), ['perf-pres']);
    noteAnswers('perf-pres', ...Array(12).fill(true));
    noteAnswers('tof', ...Array(8).fill(true), false, false);       // tízből nyolc jó: ez megy
    assert.deepEqual(weakGrammar(), []);
});

test('gyakorlás közben az átnézést három rossz válasz után ajánljuk, és nem ismételgetjük', () => {
    const help = practiceHelp('if1');
    assert.equal(help.offer(false), '');
    assert.equal(help.offer(true), '');
    assert.equal(help.offer(false), '');
    assert.match(help.offer(false), /#\/summary\/if1/);
    assert.equal(help.offer(false), '');
    assert.equal(practiceHelp('').offer(false, false, false), '');  // nincs hova küldeni
});

test('a tíz mondat minden szerkezetéhez van magyarázat, ahová az értesítés vihet', () => {
    for (const [kind, k] of Object.entries(KINDS)) assert.ok(cellOf(k.cell), kind);
});

test('az értesítés néha az átnézendő nyelvtanra hív, felváltva a napi szavakkal', async () => {
    const { BuildMessages, KEY, todayOffer } = await import('../js/encourage.js');
    const words = { state: { n: 5, pace: 5, last: store.localDay(), got: 5, run: 1 }, next: ['issue', 'regarding', 'item', 'refund'] };
    const Messages = (review) => Object.values(BuildMessages({ level: 'B1', name: 'Teszt Diák' }, { days: [{ day: store.localDay(), score: 30 }], gloss: [], assignments: [], progress: [], courseRows: [], course: {}, ideas: [['ötlet', 'Csak 5 perc.']], words, review, courseOn: false }));
    const messages = Messages([{ key: 'if2', name: 'csak elképzelem' }]), some = messages.filter(m => m[2] === 'gram:if2');
    assert.ok(some.length >= 9 && some.length < 15, String(some.length));
    assert.ok(some.every(m => m[1].includes('csak elképzelem') && m[1].length <= 170));
    assert.ok(messages.some(m => m[2] === 'words') && messages.some(m => m[2] === 'quick'));
    messages.forEach((m, i) => assert.ok(!i || m[0] !== messages[i - 1][0], m[0]));
    assert.ok(!Messages([]).some(m => m[2]?.startsWith('gram')));
    localStorage.setItem(KEY, JSON.stringify({ uid: store.currentUser().id, days: { [store.localDay()]: some[0] } }));
    assert.equal(todayOffer(), '#/summary/if2');
});
