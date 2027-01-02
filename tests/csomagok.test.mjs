// Elofizetesi csomagok es szerepkorok szabalyai (js/packages.js, js/rights.js), es a telefonszam alakja (js/phone.js)
import './browser.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
const { BASICS, featureInPlans, priceRange, priceText, isTimed, termEnd, termsOf, stillValid, untilText, hasPart, partCount, partTree, partsOf, setPart, stepsOfGram, topicInPlans } = await import('../js/packages.js');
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
    for (const f of FEATURES.filter(f => !f.roles && !['gramsum', 'course', 'gram'].includes(f.id))) assert.ok(all.includes('f:' + f.id), f.id);
});
test('egy igeido kulon adhato: csak az nyilik meg', () => {
    const settings = { plans: [pack('kezdo', [], true), pack('jelen', ['g:ps'])] }, mine = { packages: ['jelen'] };
    assert.ok(topicInPlans('ps', student, settings, mine));
    assert.ok(!topicInPlans('pp', student, settings, mine));
    assert.ok(featureInPlans('course', student, settings, mine));
    assert.ok(!featureInPlans('course', student, settings, {}));
    assert.ok(!featureOn('books', student, settings, mine));
});
test('tobb csomag osszeadodik, csomag nelkul az alapcsomag jar', () => {
    const settings = { plans: [pack('alap', ['f:books'], true), pack('a', ['g:ps']), pack('b', ['g:pp'])] };
    assert.ok(topicInPlans('ps', student, settings, { packages: ['a', 'b'] }) && topicInPlans('pp', student, settings, { packages: ['a', 'b'] }));
    assert.ok(!featureOn('books', student, settings, { packages: ['a'] }));
    for (const mine of [{}, { packages: [] }, { packages: ['mar-torolt'] }]) assert.ok(featureOn('books', student, settings, mine));
    assert.ok(topicInPlans('pp', student, {}, {}));
});
test('egyedul a csomag dont: a tanarra is ervenyes, a regi szerepkori es egyeni beallitas nem szamit', () => {
    const settings = { plans: [pack('a', ['g:ps'], true)], modules: { student: { gramsum: false } } }, mine = { packages: ['a'], modules: { books: true } };
    for (const role of ['student', 'teacher']) { assert.ok(featureOn('gramsum', { role }, settings, mine)); assert.ok(!featureOn('books', { role }, settings, mine)); }
    assert.ok(featureOn('books', { role: 'admin' }, settings, {}) && featureOn('teacher', { role: 'teacher' }, settings, mine) && !featureOn('teacher', student, settings, mine));
});
test('egy resz kiveheto egy teljes mappabol, es vissza is teheto', () => {
    const less = setPart(['*'], 'g:pp', false);
    assert.ok(!hasPart(less, 'g:pp') && hasPart(less, 'g:ps') && hasPart(less, 'f:books'));
    const { on, all } = partCount(less, '*');
    assert.equal(on, all - 1);
    assert.deepEqual(setPart(less, 'g:pp', true), ['*']);
    assert.deepEqual(setPart(['g:ps', 'g:pp'], '*', false), []);
});
test('atvett regi beallitas: ami el volt rejtve, az nincs benne', () => {
    for (const parts of [null, ['*'], ['t:fun', 'f:books']]) {
        const now = partsOf({ parts, legacy: { reels: false, journal: false } });
        assert.ok(!hasPart(now, 'f:reels') && hasPart(now, 'f:cup') && hasPart(now, 'f:books') && !hasPart(now, 'f:journal'));
    }
    assert.ok(!hasPart(partsOf({ legacy: { gramsum: false, course: false, gram: false } }), 'g:ps'));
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
test('ar, lejarat: az egyszeri a vegen lejar, a rendszeres nem', () => {
    const past = new Date(Date.now() - 1000).toISOString(), later = new Date(Date.now() + 864e5).toISOString();
    assert.ok(stillValid({ expires_at: null }) && stillValid({ expires_at: later }) && stillValid({ expires_at: past, renews: true }) && !stillValid({ expires_at: past }));
    const small = { kind: 'package', prices: { 1: 100, 2: 180, 3: 250, 4: 300 } };
    assert.equal(priceText(small, 2), '180 Ft');
    assert.equal(priceRange(small), '100–300 Ft, 1 hét – 4 hét (havi)');
    assert.equal(priceRange({ prices: { 1: 0, 52: 0 } }), '0 Ft, 1 hét – 1 év');
    assert.equal(priceRange({}), 'nem jár le');
    assert.deepEqual(termsOf({ prices: { 2: 0, 13: 500 } }).map(([n]) => n), [2, 13]);
    assert.equal(termEnd('2027-01-02T12:00:00Z', 52).slice(0, 10), '2028-01-02');
    assert.equal(termEnd('2027-01-02T12:00:00Z', 2).slice(0, 10), '2027-01-16');
    assert.ok(isTimed(small) && isTimed({ ...small, is_default: true }) && !isTimed({ ...small, for_teachers: true }) && !isTimed({ kind: 'right' }));
    assert.match(untilText({ expires_at: later, renews: true }), /^megújul: /);
    assert.match(untilText({ expires_at: later }), /^lejár: /);
    assert.equal(untilText({ expires_at: null }), '');
});
