// Elofizetesi csomagok es jogkorok szabalyai (js/packages.js, js/rights.js), es a telefonszam alakja (js/phone.js)
import './browser.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
const { BASICS, FREE, featureInPlans, hasPart, partCount, partTree, partsOf, setPart, stepsOfGram, topicInPlans } = await import('../js/packages.js');
const { FEATURES, featureOn } = await import('../js/features.js');
const { STEPS } = await import('../js/data/course.js');
const { GRAM_TOPICS } = await import('../js/data/gramgen.js');
const { ALL_RIGHTS, setRight } = await import('../js/rights.js');
const { normalPhone } = await import('../js/phone.js');

const student = { role: 'student', level: 'A1' };
const pack = (id, parts, is_default = false) => ({ id, name: id, parts, is_default });
const keys = (n) => [n.key, ...(n.kids || []).flatMap(keys)];

test('minden megvasarolhato funkcio es lecke pontosan egyszer van a faban', () => {
    const all = keys(partTree());
    assert.equal(new Set(all).size, all.length);
    for (const s of STEPS) assert.ok(all.includes('g:' + s.id), s.id);
    for (const f of FEATURES.filter(f => !f.roles && !FREE.includes(f.id) && !['gramsum', 'course', 'gram'].includes(f.id))) assert.ok(all.includes('f:' + f.id), f.id);
});
test('egy igeido kulon adhato: csak az nyilik meg', () => {
    const settings = { plans: [pack('kezdo', [], true), pack('jelen', ['g:ps'])] }, mine = { packages: ['jelen'] };
    assert.ok(topicInPlans('ps', student, settings, mine));
    assert.ok(!topicInPlans('pp', student, settings, mine));
    assert.ok(featureInPlans('course', student, settings, mine));
    assert.ok(!featureInPlans('course', student, settings, {}));
    assert.ok(!featureOn('books', student, settings, mine));
    for (const id of FREE) assert.ok(featureOn(id, student, settings, {}), id);
});
test('tobb csomag osszeadodik, tanarra es csomag nelkul nincs korlat', () => {
    const settings = { plans: [pack('a', ['g:ps']), pack('b', ['g:pp'])] };
    assert.ok(topicInPlans('ps', student, settings, { packages: ['a', 'b'] }) && topicInPlans('pp', student, settings, { packages: ['a', 'b'] }));
    assert.ok(topicInPlans('pp', { role: 'teacher' }, settings, {}));
    assert.ok(topicInPlans('pp', student, {}, {}));
});
test('egy resz kiveheto egy teljes mappabol, es vissza is teheto', () => {
    const less = setPart(['*'], 'g:pp', false);
    assert.ok(!hasPart(less, 'g:pp') && hasPart(less, 'g:ps') && hasPart(less, 'f:books'));
    const { on, all } = partCount(less, '*');
    assert.equal(on, all - 1);
    assert.deepEqual(setPart(less, 'g:pp', true), ['*']);
    assert.deepEqual(setPart(['g:ps', 'g:pp'], '*', false), []);
});
test('a regi csomag atvetele: ami ki volt kapcsolva, az nincs benne', () => {
    const parts = partsOf({ parts: null, legacy: { reels: false } });
    assert.ok(!hasPart(parts, 'f:reels') && hasPart(parts, 'f:books'));
    assert.ok(!hasPart(partsOf({ modules: { gramsum: false, course: false, gram: false } }), 'g:ps'));
});
test('az egyeni elteres erosebb a csomagnal', () => {
    const settings = { plans: [pack('a', ['*'], true)] };
    assert.ok(!featureOn('books', student, settings, { modules: { books: false } }));
    assert.ok(featureOn('books', student, { plans: [pack('a', [], true)] }, { modules: { books: true } }));
});
test('a szabad gyakorlas minden temaja tartozik valahova', () => {
    const steps = [BASICS, ...STEPS.map(s => s.id)];
    for (const t of GRAM_TOPICS.flatMap(g => g.items)) assert.ok(stepsOfGram(t.id).every(s => steps.includes(s)), t.id);
});
test('a tobbi felhasznaloi jog csak a keresessel egyutt adhato', () => {
    assert.deepEqual(setRight([], 'users.ban', true), ['users.view', 'users.ban']);
    assert.deepEqual(setRight(ALL_RIGHTS, 'users.view', false).filter(k => k.startsWith('users.')), []);
    assert.equal(setRight([], 'r:users', true).length, 5);
});
test('telefonszam egyseges alakban', () => {
    for (const t of ['06 30 123 4567', '+36 30 123-4567', '0036301234567', '30/1234567']) assert.equal(normalPhone(t), '+36301234567', t);
    assert.equal(normalPhone(''), '');
    for (const t of ['12', 'abc', '+36 30 12a']) assert.equal(normalPhone(t), null, t);
});
