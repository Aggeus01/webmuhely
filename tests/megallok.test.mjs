// A Nyelvtan roviden megalloi: minden cella pontosan egy reszben van, es minden reszhez ertelmes feladatok keszulnek.
import './browser.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';

const { TABLES, walkOf, boardKeyOf, talkLine } = await import('../js/data/gramsum.js');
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
    const tb = TABLES.find(t => t.id === 'ido'), walk = walkOf(tb), keyOfAsk = new Map(), tests = walk.map(w => w.cell.test[0]);
    for (const { from, to } of partsOf(tb, walk)) for (let k = 0; k < 200; k++) for (const t of tasksOf(tb, walk.slice(from, to + 1))) {
        if (tests.includes(t.ask) || /^(three|when-|span-|future-|base-)/.test(t.mistake(t.kind === 'pick' ? 0 : [...t.words].reverse()))) continue;   // kezzel irt mondat, nem a keretbol keszul
        assert.equal(keyOfAsk.get(t.ask) || t.key, t.key, t.ask);
        keyOfAsk.set(t.ask, t.key);
        assert.match(t.ask, /^(Minden szombaton|Tegnap|Holnap|Most|Kész is van|Holnap|Mire Anna|Már két órája|Amikor Anna)/);
    }
});

test('a felismert hiba magyarázata a hibára szól', async () => {
    const { MISTAKES, mistakeOf } = await import('../js/data/gramsum_mistakes.js');
    const s = { voice: 'act', t: 'will', a: 'perf', w: 2, v: 2, op: 0 }, right = ['She', 'will', 'have', 'cleaned', 'the kitchen'];
    assert.equal(mistakeOf(['She', 'will', 'has', 'cleaned', 'the kitchen'], right, s), 'will-have');
    assert.equal(mistakeOf(['She', 'will', 'have', 'cleaning', 'the kitchen'], right, s), 'have-third');
    assert.equal(mistakeOf(['She', 'have', 'will', 'cleaned', 'the kitchen'], right, s), 'order');
    assert.equal(mistakeOf(['She', 'had', 'cleaned', 'the kitchen'], right, s), 'perf-will');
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

test('a nagy tábla minden gyakorlót elmagyaráz, kivéve egy alapleckét', () => {
    const missing = STEPS.filter(s => !boardKeyOf(s.id)).map(s => s.id);
    assert.deepEqual(missing, ['havegot']);
});

test('a tanár minden szerkezetnél kimondja az angol nevét', async () => {
    for (const entry of TABLES.filter(t => t.id !== 'keveres').flatMap(walkOf)) assert.match(talkLine(entry), /Angolul így hívják: \{[A-Z][^{}]+\.\}/, entry.key);
});

test('minden megállónak saját bevezetője van, és a feladatok nem ismétlődnek', async () => {
    const { STOP_LINES, stopNo } = await import('../js/data/gramsum_stops.js');
    const used = new Set();
    for (const tb of TABLES) { const walk = walkOf(tb); for (const { from } of partsOf(tb, walk)) { const n = stopNo(walk[from].key); assert.ok(n >= 0 && !used.has(n), walk[from].key); used.add(n); } }
    assert.equal(used.size, STOP_LINES.length);
    localStorage.clear();
    for (const tb of TABLES) { const walk = walkOf(tb); for (const { from, to } of partsOf(tb, walk)) {
        const rounds = [false, true].map(again => tasksOf(tb, walk.slice(from, to + 1), again));
        const said = rounds.flat().map(t => t.ask + t.good);
        assert.equal(new Set(said).size, said.length, walk[from].key);
    } }
});

test('az újramagyarázás után csak az elrontott cellából jön feladat', () => {
    for (const tb of TABLES.filter(t => t.id !== 'keveres')) for (const w of walkOf(tb)) for (let k = 0; k < 5; k++) for (const t of tasksOf(tb, [w], true)) assert.equal(t.key, w.key);
});

test('minden cellának van konkrét hibamagyarázata, és minden rossz válasz ad magyarázatot', async () => {
    const { MISTAKES } = await import('../js/data/gramsum_mistakes.js');
    const { WRONG } = await import('../js/data/gramsum_wrong.js');
    const { MORE } = await import('../js/data/gramsum_more.js');
    const keys = TABLES.flatMap(walkOf).map(w => w.key);
    assert.deepEqual(Object.keys(WRONG).sort(), [...keys].sort());
    for (const key of Object.keys(MORE)) { assert.ok(keys.includes(key), key); for (const [, good, bad] of MORE[key]) assert.notEqual(good, bad); }
    for (const tb of TABLES) { const walk = walkOf(tb); for (const { from, to } of partsOf(tb, walk)) for (const again of [false, true]) for (const t of tasksOf(tb, walk.slice(from, to + 1), again)) {
        if (t.kind === 'pick') t.options.forEach((o, k) => { if (o !== t.good) assert.ok(MISTAKES[t.mistake(k)], t.ask); });
        else assert.ok(MISTAKES[t.mistake([...t.words].reverse())], t.ask);
    } }
});

test('hiba után másik mondat jön ugyanarról, és a műveltetésnél a felcserélt sorrend a saját jelentését kapja', async () => {
    const { anotherOf } = await import('../js/data/gramsum_practice.js');
    const { orderMistake } = await import('../js/data/gramsum_order.js');
    const words = (s) => s.split(' ');
    assert.equal(orderMistake('caus-should', words('You should have checked your car'), words('You should have your car checked')), 'swap-caus-should');
    assert.equal(orderMistake('caus-past', words('I had repaired my car'), words('I had my car repaired')), 'swap-caus');
    assert.equal(orderMistake('caus-past', words('my car I had repaired'), words('I had my car repaired')), 'order-caus-past');
    for (const tb of TABLES) { const walk = walkOf(tb); for (const { from, to } of partsOf(tb, walk)) for (const again of [false, true]) for (const t of tasksOf(tb, walk.slice(from, to + 1), again)) {
        const other = anotherOf(t);
        assert.equal(other.key, t.key); assert.notEqual(other.ask + other.good, t.ask + t.good); assert.ok(other.another);
    } }
});

test('hiba után látszik, melyik szó volt rossz helyen', async () => {
    const { diffWords } = await import('../js/sentencediff.js');
    const Off = (list) => list.filter(w => w.off).map(w => w.word);
    const [said, good] = diffWords('You should have checked your car.', 'You should have your car checked.');
    assert.deepEqual([Off(said), Off(good)], [['checked'], ['checked.']]);
    assert.deepEqual(diffWords('She will has it.', 'She will have it.').map(Off), [['has'], ['have']]);
});

test('amit a tanár angolul kimond, a nagy táblán is megjelenik, a hang szövege közben nem változik', async () => {
    const { withNotes } = await import('../js/data/gramsum_notes.js');
    const { Plain, Parse, segKey } = await import('../js/talkparse.js');
    assert.equal(withNotes('Csere: {am} helyett {was}. Aztán {I go home.}'), 'Csere: [[b:@/am]]{am} helyett [[b:@→was]]{was}. Aztán [[b:@/I go home.]]{I go home.}');
    assert.equal(withNotes('Itt a {was}.', 'I was cooking.'), 'Itt a {was}.');
    assert.equal(withNotes('Csere: {go} helyett {went}.', 'go → *went*'), 'Csere: {go} helyett {went}.');     // ne alljon ott ketszer
    for (const tb of TABLES) for (const w of walkOf(tb)) {
        const Keys = (big) => Parse([talkLine(w, big)]).map(segKey).join();
        if (tb.id === 'ido') continue;
        assert.equal(Plain(talkLine(w, true)).replace(/\s+/g, ' ').trim(), Plain(talkLine(w)).replace(/\s+/g, ' ').trim(), w.key);
        assert.equal(Keys(true), Keys(false), w.key);
    }
});

test('a szavakra csak néhány résznél emlékeztet, mindig más mondattal', async () => {
    const { WORD_LINES, WORD_TIPS } = await import('../js/data/gramsum_words.js');
    const { COACH_LINES } = await import('../js/data/gramsum_practice.js');
    const starts = TABLES.flatMap(tb => { const walk = walkOf(tb); return partsOf(tb, walk).map(p => walk[p.from].key); }), keys = Object.keys(WORD_TIPS);
    for (const key of keys) assert.ok(starts.includes(key), key);
    assert.ok(keys.length < starts.length / 3);
    assert.equal(new Set(WORD_LINES).size, keys.length + 1);
    assert.deepEqual(COACH_LINES.slice(-WORD_LINES.length), WORD_LINES);
});

test('a szavak szintje a diák szintje, és a célja is, ha az magasabb', async () => {
    const { wordLevels } = await import('../js/goal.js');
    assert.deepEqual(wordLevels({ level: 'A2' }), ['A2']);
    assert.deepEqual(wordLevels({ level: 'A2', goal: { plans: true, level: 'B2' } }), ['A2', 'B2']);
    assert.deepEqual(wordLevels({ level: 'B2', goal: { plans: true, level: 'B2' } }), ['B2']);
});

test('a figyelmeztetés létező cellához tartozik, és a tanár is kimondja', async () => {
    const { CARE_KEYS, careOf } = await import('../js/data/gramsum_care.js');
    const cells = TABLES.flatMap(walkOf);
    for (const key of CARE_KEYS) { const entry = cells.find(w => w.key === key); assert.ok(entry, key); assert.ok(talkLine(entry).includes(careOf(key).text), key); }
});

test('az alapszabály létező cellához tartozik, és a tanár is kimondja', async () => {
    const { BASIC_KEYS, basicsOf } = await import('../js/data/gramsum_basics.js');
    const cells = TABLES.flatMap(walkOf);
    for (const key of BASIC_KEYS) { const entry = cells.find(w => w.key === key); assert.ok(entry, key); for (const { text } of basicsOf(key)) assert.ok(talkLine(entry).includes(text), key); }
});

test('a szakszavak koppinthatók, és a link létező cellára visz', async () => {
    const { TERMS, markTerms } = await import('../js/data/gramsum_terms.js');
    const keys = TABLES.flatMap(walkOf).map(w => w.key);
    for (const [, title, , link] of TERMS) { const key = link?.[0].match(/^#\/summary\/(.+)/)?.[1]; assert.ok(!key || keys.includes(key), title); }
    assert.equal(markTerms('Utána szótári alak jön.'), 'Utána <button type="button" class="gs-term" data-term="2">szótári alak</button> jön.');
    assert.equal((markTerms('A rendhagyó igéknél a harmadik alak kell, a harmadik alak.').match(/<button/g) || []).length, 2);
});
