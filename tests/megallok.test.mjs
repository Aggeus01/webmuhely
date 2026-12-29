// A Nyelvtan roviden megalloi: minden cella pontosan egy reszben van, es minden reszhez ertelmes feladatok keszulnek.
import './browser.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';

const { TABLES, walkOf, boardKeyOf } = await import('../js/data/gramsum.js');
const { STEPS } = await import('../js/data/course.js');
const { partsOf, tasksOf } = await import('../js/data/gramsum_practice.js');

test('a részek hézag nélkül végigérnek minden fülön, és egyik sem hosszabb öt cellánál', () => {
    for (const tb of TABLES) {
        const walk = walkOf(tb);
        let next = 0;
        for (const { from, to } of partsOf(tb, walk)) { assert.equal(from, next, tb.id); assert.ok(to >= from && to - from < 5, tb.id); next = to + 1; }
        assert.equal(next, walk.length, tb.id);
    }
});

test('minden feladatnak egyetlen jó megoldása van, és kirakható', () => {
    for (const tb of TABLES) {
        const walk = walkOf(tb);
        for (const { from, to } of partsOf(tb, walk)) for (let k = 0; k < 40; k++) for (const t of tasksOf(tb, walk.slice(from, to + 1))) {
            assert.ok(t.ask && t.why && TABLES.some(x => walkOf(x).some(w => w.key === t.key)), tb.id);
            if (t.kind === 'pick') { assert.ok(t.options.length > 1 && new Set(t.options).size === t.options.length); assert.equal(t.options.filter(o => o === t.good).length, 1); }
            else { const left = [...t.tiles]; for (const w of t.words) { const at = left.indexOf(w); assert.ok(at >= 0, `${tb.id}: ${w}`); left.splice(at, 1); } }
        }
    }
});

test('a 12 igeidő magyar mondatából kiderül, melyik igeidő kell', () => {
    const tb = TABLES[0], walk = walkOf(tb), keyOfAsk = new Map(), tests = walk.map(w => w.cell.test[0]);
    for (const { from, to } of partsOf(tb, walk)) for (let k = 0; k < 200; k++) for (const t of tasksOf(tb, walk.slice(from, to + 1))) {
        if (tests.includes(t.ask) || (t.kind === 'pick' && t.mistake(0) === 'three')) continue;   // kezzel irt mondat, nem a keretbol keszul
        assert.equal(keyOfAsk.get(t.ask) || t.key, t.key, t.ask);
        keyOfAsk.set(t.ask, t.key);
        assert.match(t.ask, /^(Minden szombaton|Tegnap|Holnap|Most|Kész is van|Holnap|Mire Anna|Már két órája|Amikor Anna)/);
    }
});

test('a felismert hiba magyarázata a hibára szól', async () => {
    const { MISTAKES, mistakeOf, mistakeIn } = await import('../js/data/gramsum_mistakes.js');
    const s = { voice: 'act', t: 'will', a: 'perf', w: 2, v: 2, op: 0 }, right = ['She', 'will', 'have', 'cleaned', 'the kitchen'];
    assert.equal(mistakeOf(['She', 'will', 'has', 'cleaned', 'the kitchen'], right, s), 'will-have');
    assert.equal(mistakeOf(['She', 'will', 'have', 'cleaning', 'the kitchen'], right, s), 'have-third');
    assert.equal(mistakeOf(['She', 'have', 'will', 'cleaned', 'the kitchen'], right, s), 'order');
    assert.equal(mistakeOf(['She', 'had', 'cleaned', 'the kitchen'], right, s), 'perf-will');
    assert.equal(mistakeIn('He said he would helped.'), 'modal');
    for (const tb of TABLES) { const walk = walkOf(tb); for (const { from, to } of partsOf(tb, walk)) for (let k = 0; k < 40; k++) for (const t of tasksOf(tb, walk.slice(from, to + 1))) {
        const id = t.kind === 'pick' ? t.mistake(t.options.findIndex(o => o !== t.good)) : t.mistake([...t.tiles].slice(0, t.words.length));
        assert.ok(!id || MISTAKES[id], id);
    } }
});

test('a tíz mondat mind különböző, és az elrontott szerkezet többször jön', async () => {
    const { BANK, KINDS, pickTen } = await import('../js/data/gramsum_ten.js');
    const cells = TABLES.flatMap(walkOf).map(w => w.key);
    for (const [id, k] of Object.entries(KINDS)) { assert.ok(cells.includes(k.cell), id); assert.ok(BANK[id].length >= 4 && k.rivals.every(r => KINDS[r]), id); }
    let weakCount = 0;
    for (let n = 0; n < 200; n++) {
        const ten = pickTen({ caus: 2 });
        assert.equal(new Set(ten.map(s => s.hu)).size, 10);
        for (const s of ten) assert.ok(s.options.length === 3 && s.options.includes(s.kind));
        weakCount += ten.filter(s => s.kind === 'caus').length;
    }
    assert.ok(weakCount > 200);
});
test('minden hivatkozott cella létezik', () => {
    const cells = TABLES.flatMap(walkOf);
    for (const { key, cell } of cells) assert.ok(!cell.no[0] || cells.some(c => c.key === cell.no[0]), key);
});

test('a nagy tábla minden gyakorlót elmagyaráz, kivéve két alapleckét', () => {
    const missing = STEPS.filter(s => !boardKeyOf(s.id)).map(s => s.id);
    assert.deepEqual(missing, ['be', 'havegot']);
});

test('a tanár minden szerkezetnél kimondja az angol nevét', async () => {
    const { talkLine } = await import('../js/data/gramsum.js');
    for (const entry of TABLES.filter(t => t.id !== 'keveres').flatMap(walkOf)) assert.match(talkLine(entry), /Angolul így hívják: \{[A-Z][^{}]+\.\}/, entry.key);
});
