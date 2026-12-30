// A felbehagyott reszek megjegyzese (js/resume.js), es hogy a mentett kor, felmeres ugyanonnan folytathato.
import './browser.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';

// az oldal idozitoi (js/sync.js) ne tartsak eletben a tesztet
const Repeat = globalThis.setInterval;
globalThis.setInterval = (...args) => Repeat(...args).unref();

const { savedPlace, keepPlace, dropPlace, rememberScreen, recentScreens, forgetScreen } = await import('../js/resume.js');
const store = await import('../js/store.js');
const { createTest } = await import('../js/placementtest.js');

test('a hely megmarad, felulirhato es torolheto', () => {
    assert.equal(savedPlace('sum'), null);
    keepPlace('sum', 3); keepPlace('walk:get', 1); keepPlace('sum', 5);
    assert.equal(savedPlace('sum'), 5);
    dropPlace('sum');
    assert.equal(savedPlace('sum'), null);
    assert.equal(savedPlace('walk:get'), 1);
});

test('a regi helyet mar nem ajanljuk fel', () => {
    localStorage.setItem('lp_places_guest', JSON.stringify({ regi: { v: 1, at: Date.now() - 10 * 864e5 }, osregi: { v: 1, at: 1 } }));
    assert.equal(savedPlace('regi'), 1);
    assert.equal(savedPlace('regi', 7), null);
    assert.equal(savedPlace('osregi'), null);
});

test('a szintfelmero a mar megadott valaszokkal folytatodik', () => {
    const first = createTest();
    for (let k = 0; k < 5; k++) { const q = first.next(); first.answer(q, k % 2 ? q.a : -1); }
    const again = createTest();
    again.restore(JSON.parse(JSON.stringify(first.save())));
    assert.equal(again.points(), first.points());
    assert.equal(again.answers.length, 5);
    assert.ok(!first.answers.some(a => a.q.q === again.next().q));
});

test('az 5 es 10 perces kor mentes utan ugyanaz', async () => {
    await store.init();
    store.demoLogin(store.demoUsers().find(u => u.role === 'student').id);
    const { buildRound, packRound, unpackRound } = await import('../js/quickround.js');
    for (const minutes of [5, 10]) {
        const round = await buildRound(minutes), back = unpackRound(JSON.parse(JSON.stringify(packRound(round))));
        assert.deepEqual(JSON.parse(JSON.stringify(back.screens)), JSON.parse(JSON.stringify(round.screens)));
        const word = back.screens.find(s => s.type === 'word');
        assert.ok(word.opts.includes(word.w), 'a jo valasz ugyanaz a szo marad');
    }
});

test('a kezdolap a nyelvtant es a levelirast is felajanlja, reszenkent az utolso helyet', () => {
    const now = Date.now();
    rememberScreen({ h: '#/letterkit/complaint', t: 'Reklamáció', at: now - 3000 });
    rememberScreen({ h: '#/course/be', t: 'A to be ige', at: now - 2000 });
    rememberScreen({ h: '#/course/ps', t: 'Egyszerű jelen', at: now - 1000 });
    rememberScreen({ h: '#/vocab/animals', t: 'Állatok', at: now - 30 * 864e5 });
    assert.deepEqual(recentScreens().map(p => p.h), ['#/course/ps', '#/letterkit/complaint']);
    forgetScreen('#/course/ps');
    assert.deepEqual(recentScreens().map(p => p.h), ['#/letterkit/complaint']);
});

test('a jatek nem szoritja ki a tanulast, es a regebben felbehagyott nyelvtan, leveliras is latszik', () => {
    const id = store.currentUser().id;
    localStorage.removeItem('lp_recent_' + id);
    localStorage.setItem('lp_course_v1_' + id, JSON.stringify({ steps: { be: { st: {}, done: '2026-12-01' }, ps: { st: {}, ls: 3 } } }));
    localStorage.setItem('lp_letterkit_' + id, JSON.stringify({ 'talk:level-dontes': 2, 'done:complaint:talk': 1 }));
    rememberScreen({ h: '#/escape/london', t: '', at: Date.now(), dev: 'telefon' });
    assert.deepEqual(recentScreens().map(p => p.h), ['#/course/ps', '#/letterkit/complaint', '#/escape/london']);
    forgetScreen('#/course/ps');
    assert.deepEqual(recentScreens().map(p => p.h), ['#/letterkit/complaint', '#/escape/london']);
});
