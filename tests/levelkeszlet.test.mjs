// A levélírás alapmondatai, a levélfajták és a mondatellenőrző.
import './browser.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';

const { SENTENCES, sentenceById, plain } = await import('../js/data/letterkit/sentences.js');
const { EXTRAS } = await import('../js/data/letterkit/extras.js');
const { LETTER_TYPES, WHO, letterType, otherExamples, isLetter } = await import('../js/data/letterkit/letters.js');
const { buildOf } = await import('../js/data/letterkit/slips.js');
const { WALKS } = await import('../js/data/letterkit/walks.js');
const { moduleById } = await import('../js/modules.js');
const { TABLES, walkOf } = await import('../js/data/gramsum.js');
const { sentenceMistake, firstLetters } = await import('../js/lettercheck.js');

test('legfeljebb 25 alapmondat van, mind kell valamelyik levélhez, és a nyelvtani hivatkozás él', () => {
    assert.ok(SENTENCES.length <= 25);
    const used = new Set(LETTER_TYPES.flatMap(t => t.lines.map(l => l[0])));
    assert.deepEqual(SENTENCES.filter(s => !used.has(s.id)).map(s => s.id), []);
    const cells = new Set(TABLES.flatMap(t => walkOf(t).map(w => w.key)));
    assert.deepEqual([...SENTENCES, ...EXTRAS].filter(s => s.gram && !cells.has(s.gram)).map(s => s.id), []);
    assert.equal(new Set([...SENTENCES, ...EXTRAS].map(s => s.id)).size, SENTENCES.length + EXTRAS.length);
    assert.ok(EXTRAS.every(s => s.more?.length === 2 && s.en && s.hu && s.why));
});

test('minden levélfajtának van végigvezetése', () => assert.deepEqual(LETTER_TYPES.map(t => t.id).filter(id => !WALKS[id]), []));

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
        assert.ok(!isLetter(type) || moduleById(walk.exam)?.taskEn, walk.exam);
        assert.ok(walk.base && walk.cases.length >= 2);
        const build = buildOf(type);
        for (const [question, wrong] of build) assert.ok(question && wrong.length === 2 && wrong[0][0] !== wrong[1][0], `${walk.id}: ${question} ${JSON.stringify(wrong)}`);
        assert.deepEqual(walk.clues.map(c => c[1]).sort((a, b) => a - b), walk.task.map((_, k) => k));
        for (const [id, en] of type.lines) assert.ok(id === 'look' || otherExamples(id, [en], walk.cases, type.who === 'friend').length, `nincs másik mondat: ${id}`);
        const texts = [...build.flatMap(([, wrong], k) => (k && k <= type.lines.length ? wrong.map(w => [w[0], plain(type.lines[k - 1][1])]) : []))];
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
    for (const walk of Object.values(WALKS)) {
        for (const id of walk.optional) assert.ok(letterType(walk.id).lines.some(l => l[0] === id), id);
        for (const text of walk.texts) {
            assert.deepEqual(text.text.map(t => t[1]).sort(), [...walk.gaps.map(g => g[0]), 'extra'].sort(), text.id);
            for (const [role] of walk.gaps) assert.ok(text.answers[role]?.length, `${text.id}: ${role}`);
        }
    }
});

test('a tanár minden levél minden soráról beszél, és van elég gyakorlófeladat', async () => {
    const { talkOf, INTRO, LETTER_TALKS } = await import('../js/data/letterkit/talk.js');
    const { tasksOf } = await import('../js/data/letterkit/tasks.js');
    for (const type of LETTER_TYPES) {
        const steps = talkOf(type.id), tasks = tasksOf(type);
        assert.deepEqual(steps.filter(s => s.row !== undefined).map(s => s.row), [...Array(type.lines.length + (isLetter(type) ? 2 : 1)).keys()], type.id);
        assert.ok(steps.every(s => s.h && s.say?.length), type.id);
        assert.ok(tasks.length >= 4 && tasks.every(t => (t.text.match(/^– /gm) || []).length === 4), type.id);
        assert.equal(new Set(tasks.map(t => t.id)).size, tasks.length);
    }
    const { ADDRESS_CASES, helloOptions, byeOptions } = await import('../js/data/letterkit/address.js');
    for (const item of ADDRESS_CASES) for (const list of [helloOptions(item), byeOptions(item)]) {
        assert.equal(list.filter(o => !o[1]).length, 1, item[1]);
        assert.ok(list.every(o => !/undefined/.test(o.join())), item[1]);
    }
    assert.ok(INTRO.every(s => s.say.length));
    assert.equal(Object.keys(LETTER_TALKS()).length, LETTER_TYPES.length + 3);
});

test('minden feladatban négy pont van, és a tanár minden sornál megmondja, miért kell és honnan van', async () => {
    const { DECIDE } = await import('../js/data/letterkit/verdicts.js');
    const { WHY } = await import('../js/data/letterkit/teach/index.js');
    const { ESSAY_BUILD } = await import('../js/data/letterkit/teach/essay.js');
    for (const walk of Object.values(WALKS)) {
        const ids = ['hello', ...letterType(walk.id).lines.map(l => l[0])];
        assert.equal(DECIDE[walk.id].length, 3);
        for (const c of walk.cases) assert.equal(c.task?.length, walk.task.length, `${walk.id}: ${c.id}`);
        const points = walk.task.map((s, k) => k).filter(k => walk.task[k].startsWith('– '));
        assert.equal(points.length, 4, walk.id);
        for (const k of points) assert.ok(Object.values(walk.from).includes(k) && walk.clues.find(c => c[1] === k)[6].length === 2, `${walk.id}: ${walk.task[k]}`);
        assert.deepEqual(Object.keys(walk.from).filter(id => !ids.includes(id)), [], walk.id);
        assert.deepEqual(Object.keys(WHY[walk.id] || ESSAY_BUILD).sort(), [...ids].sort(), walk.id);
        // amit a tanár a feladatból idéz, az tényleg benne van
        const task = plain(walk.task.join(' ')).toLowerCase();
        for (const [id, why] of Object.entries(WHY[walk.id] || {})) for (const [, quote] of why.join(' ').matchAll(/\{([^}]*)\}/g)) assert.ok(task.includes(quote.toLowerCase()), `${walk.id}: ${id} ${quote}`);
    }
});

test('a minták vizsgahosszúságúak', () => {
    const count = (type) => type.lines.reduce((n, l) => n + plain(l[1]).split(/\s+/).length, 0);
    for (const type of LETTER_TYPES.filter(t => t.id !== 'essay')) for (const c of [type, ...WALKS[type.id].cases]) { const n = count(c); assert.ok(n >= 125 && n <= 165, `${type.id} ${c.id}: ${n}`); }
});

test('megfejtés: minden fajtához legalább 15 szöveg van, és a megszólítás kiderül belőlük', async () => {
    const { SHORT, LONG, FULL } = await import('../js/data/letterkit/riddles.js');
    const { GOALS } = await import('../js/data/letterkit/decide.js');
    const all = [...SHORT, ...LONG, ...FULL];
    for (const type of LETTER_TYPES) {
        const own = all.filter(r => r.type === type.id);
        assert.ok(own.length >= 15 && GOALS[type.id], type.id);
        for (const r of own) assert.equal(r.who === 'friend', type.who === 'friend', r.sentences.join(' '));
        assert.ok(isLetter(type) || own.every(r => r.who === 'text'), type.id);
    }
    for (const r of [...SHORT, ...LONG]) assert.ok(r.sentences.some(s => /\[/.test(s)), r.id);
    assert.equal(new Set(all.map(r => r.type + r.id)).size, all.length);
});

test('összekötés: a kötőszók a megfelelő hangnemből valók, és minden kapcsolatra van több mondatpár', async () => {
    const { RELATIONS, PAIRS, LETTER_LINKS, CONNECT_TALK, linkedLines, joined } = await import('../js/data/letterkit/connect.js');
    for (const type of LETTER_TYPES) {
        const tone = type.who === 'friend' ? 'friend' : 'formal', links = Object.entries(LETTER_LINKS[type.id]), ids = type.lines.map(l => l[0]);
        assert.ok(links.length >= 2 && links.length <= 4, type.id);
        for (const [id, [relation, word, why]] of links) assert.ok(ids.indexOf(id) > 0 && RELATIONS[relation][tone].includes(word) && why, `${type.id}: ${id}`);
        assert.deepEqual(links.map(l => l[0]), ids.filter(id => LETTER_LINKS[type.id][id]), type.id);
        assert.equal(linkedLines(type.id, type.lines).filter((l, k) => l[1] !== type.lines[k][1]).length, links.length);
    }
    for (const id of Object.keys(RELATIONS)) assert.ok(PAIRS.filter(p => p[0] === id).length >= 2, id);
    for (const [relation, tone, , , why, word] of PAIRS) assert.ok(why && (!word || RELATIONS[relation][tone].includes(word)));
    for (const s of CONNECT_TALK) assert.ok(!s.at || s.at.length === s.say.length, s.h);
    assert.equal(joined('because', 'I am happy.', 'The sun is shining.'), 'I am happy because the sun is shining.');
    assert.equal(joined('However,', 'I called.', 'Nobody answered.'), 'I called. However, nobody answered.');
});

test('regarding with: a hiba okát mondja meg', () => {
    assert.match(sentenceMistake('I would be grateful for your help regarding with this matter.', 'I would be grateful for your help regarding this matter.'), /regarding már/);
});

test('gyakorlás hangja: az angol részek jelölése nem változtat a kiírt szövegen', async () => {
    const { PRACTICE_LINES, markEnglish } = await import('../js/data/letterkit/practice_voice.js');
    const { Parse, segKey } = await import('../js/talkparse.js');
    const keys = new Set(Parse(PRACTICE_LINES()).map(segKey));
    for (const s of [...SENTENCES, ...EXTRAS]) for (const seg of Parse([s.why])) assert.ok(keys.has(segKey(seg)), `${s.id}: ${seg.text}`);
    assert.equal(markEnglish('Addig tartott, amíg jött. Ezért had been, és -ing.'), 'Addig tartott, amíg jött. Ezért {had been}, és -ing.');
});

test('a részenként épülő mondat: a lapra csak az kerül, ami épp elhangzik, és a végén a kész mondat áll ott', async () => {
    const { talkOf } = await import('../js/data/letterkit/talk.js');
    const { rowsOf } = await import('../js/data/letterkit/letters.js');
    const bare = (t) => t.replace(/[\[\]{}]/g, '').replace(/[.,]$/, '').toLowerCase();
    for (const type of LETTER_TYPES) for (const step of talkOf(type.id).filter(s => s.build)) {
        assert.equal(step.build.filter(Boolean).join(' '), rowsOf(type)[step.row][1], `${type.id}: ${step.h}`);
        step.build.forEach((put, i) => { if (put) assert.ok(bare(step.say[i]).includes(bare(put)), `nem mondja ki: ${put}`); });
    }
});
