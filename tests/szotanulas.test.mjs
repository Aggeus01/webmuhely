// Szavak a középfokig: teljes-e minden vizsgaszó, a szövegek a saját szavaikat kérik-e, és jól áll-e össze egy napi adag.
import './browser.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';

// a szinkron ismetlodo idozitoje ne tartsa eletben a tesztet
const Repeat = globalThis.setInterval;
globalThis.setInterval = (...args) => Repeat(...args).unref();

const { EXAM_LESSONS } = await import('../js/data/vocab/path/exam.js');
const { loadPath } = await import('../js/data/vocab/path/index.js');
const { loadTopic, topicById } = await import('../js/data/vocab/index.js');
const { goalPack } = await import('../js/data/vocab/path/goalwords.js');
const { JOB_AREAS } = await import('../js/data/vocab/path/jobs.js');
const { askAgain, buildQueue, checkWord, finishDate, meaningOptions, packSession, paceOn, unpackSession } = await import('../js/wordpath.js');

test('minden vizsgaszó teljes, és a lecke szövege pontosan a saját öt szavát kéri', async () => {
    const exam = (await loadPath()).find(s => s.id === 'exam').words;
    assert.equal(exam.length, EXAM_LESSONS.length * 5);
    for (const w of exam) {
        assert.ok(w.hu && w.why && w.exHu && w.ph && w.level && w.mates.every(m => m.length === 2 && m[0] && m[1]), w.en);
        assert.ok(w.topic === 'path' || topicById(w.topic), w.en);
    }
    const start = (text) => text.toLowerCase().slice(0, 4);
    for (const l of EXAM_LESSONS) {
        const hits = [...l.text.matchAll(/\[([^\]]+)\]/g)].map(m => m[1]), words = exam.filter(w => w.lesson === l.id);
        assert.equal(new Set(hits).size, 5, l.id);
        assert.deepEqual(hits.map(start).sort(), words.map(w => start(w.en)).sort(), l.id);
    }
});

test('egy szó csak egyszer szerepel az úton', async () => {
    const words = (await loadPath()).flatMap(s => s.words.map(w => w.en.toLowerCase()));
    assert.equal(new Set(words).size, words.length);
    assert.ok(words.length > 2700, String(words.length));
});

test('aki kihagy, kevesebbet kap, aztan visszaer a valasztott tempohoz', () => {
    const s = { n: 5, pace: 5, last: '2027-01-10', got: 5, run: 1 };
    assert.equal(paceOn({ n: 6 }, '2027-01-10'), 6);
    assert.equal(paceOn(s, '2027-01-12'), 5);        // egy nap kimaradt
    assert.equal(paceOn(s, '2027-01-13'), 4);        // ketto
    assert.equal(paceOn(s, '2027-01-15'), 3);
    assert.equal(paceOn(s, '2027-03-01'), 1);        // de mindig marad legalabb egy
    assert.equal(paceOn({ ...s, pace: 3, run: 2 }, '2027-01-11'), 3);
    assert.equal(paceOn({ ...s, pace: 3, run: 3 }, '2027-01-11'), 4);
    assert.equal(paceOn({ ...s, run: 9 }, '2027-01-11'), 5);
});

test('a napi adag: új szó kártyával, ismert szó csak előhívással, a végén a szöveg', async () => {
    const exam = (await loadPath()).find(s => s.id === 'exam').words, words = exam.slice(0, 5), known = new Set([words[0]]);
    const queue = await buildQueue(words, known, []);
    assert.equal(queue.filter(q => q.t === 'card').length, 4);
    assert.equal(queue.filter(q => q.t === 'recall').length, 5);
    assert.equal(queue.at(-1).t, 'text');
    // napi három szóval a szöveg még várat magára
    assert.ok(!(await buildQueue(exam.slice(0, 3), new Set(), [])).some(q => q.t === 'text'));
    // az elrontott szó a szöveg előtt jön vissza
    const last = queue.findLastIndex(q => q.t === 'recall');
    askAgain(queue, last, queue[last]);
    assert.equal(queue[last + 1].again, true);
    assert.equal(queue.at(-1).t, 'text');
    // félbehagyás és folytatás
    const back = await unpackSession(JSON.parse(JSON.stringify(packSession({ words, known, due: [], queue, i: 2, missed: [] }))));
    assert.deepEqual(back.queue, queue);
    assert.ok(back.known.has(words[0]));
});

test('válaszok és a várható befejezés', async () => {
    const exam = (await loadPath()).find(s => s.id === 'exam').words, w = (en) => exam.find(x => x.en === en);
    assert.equal(checkWord(w('provide'), 'provides'), 'good');
    assert.equal(checkWord(w('provide'), 'Provide '), 'base');
    assert.equal(checkWord(w('apologise'), 'apologize'), 'good');
    assert.equal(checkWord(w('issue'), 'problem'), 'bad');
    const opts = meaningOptions(w('issue'), exam);
    assert.equal(new Set(opts.map(o => o.hu)).size, 4);
    assert.equal(finishDate(1500, 5, new Date(2027, 0, 1)).getMonth(), 9);
});

test('az értesítés a napi szavakra hív, kihagyott napok után kevesebbel', async () => {
    const { BuildMessages } = await import('../js/encourage.js');
    const store = await import('../js/store.js');
    const back = (days) => { const d = new Date(); d.setDate(d.getDate() - days); return store.localDay(d); };
    const Messages = (days) => Object.values(BuildMessages({ level: 'B1', name: 'Teszt Diák' }, { days: [{ day: back(days), score: 30 }], gloss: [], assignments: [], progress: [], courseRows: [], course: {}, ideas: [['ötlet', 'Csak 5 perc.']],
        words: { state: { n: 5, pace: 5, last: back(days), got: 5, run: 1 }, next: ['issue', 'regarding', 'item', 'refund'] }, courseOn: false }));
    const messages = Messages(0), words = messages.filter(m => m[2] === 'words');
    assert.equal(messages.length, 30);
    assert.ok(words.length >= 9, String(words.length));
    assert.ok(words.some(m => /[Mm]a elég [1-4] szó is/.test(m[0])));
    assert.ok(messages.some(m => m[2] === 'quick') && messages.some(m => !m[2]));
    messages.forEach((m, i) => assert.ok(!i || m[0] !== messages[i - 1][0], m[0]));
});

test('próbavizsgát csak akkor ajánlunk, ha a szavak, a nyelvtan és az írás is megvan', async () => {
    const store = await import('../js/store.js');
    const { goalState, wordGoal } = await import('../js/wordgoal.js');
    const { SrsKnown } = await import('../js/views/vocab.js');
    await store.init();
    await store.demoLogin('demo-student');
    await store.goalSave({ why: 'exam', plans: true, level: 'B2', family: 'ECL' });
    assert.equal(wordGoal(store.currentUser()).level, 'B2');
    const early = await goalState(store.currentUser());
    assert.equal(early.offer, null);
    assert.ok(early.now.need > 1000 && early.own === null);
    for (const s of await loadPath()) if (s.id !== 'b2') for (const w of s.words) SrsKnown(w, true);
    assert.equal((await goalState(store.currentUser())).offer, null);       // a szavak önmagukban nem elegek
    const { STEPS } = await import('../js/data/course.js');
    const writingIds = (await import('../js/modules.js')).MODULES.filter(m => m.type === 'writing').slice(0, 2).map(m => m.id);
    assert.equal(writingIds.length, 2);
    for (const step of STEPS.filter(x => x.level <= 'B2')) await store.courseSave(step.id, 100);
    for (const id of writingIds) await store.progressSet(id, 80);
    const { now, offer } = await goalState(store.currentUser());
    assert.ok(now.letters >= 2 && now.grammar === 100, JSON.stringify(now));
    assert.equal(offer.exam.exam, 'ECL');
});

test('az út minden szavának van magyarázata, magyar mondata, és a mondatból kérdezhető', async () => {
    const { explain, loadWhy } = await import('../js/data/vocab/path/why/index.js');
    const stages = (await loadPath()).filter(s => s.id !== 'exam');
    for (const { id, words } of stages) {
        const lines = await loadWhy(id);
        assert.deepEqual([...lines.keys()].filter(en => !words.some(w => w.en === en)), [], `${id}: ismeretlen szó`);
        await explain(words);
        for (const w of words) {
            assert.ok(w.why && /[.!?]$/.test(w.why), `${w.en}: miért?`);
            assert.ok(w.exHu && /[.!?]$/.test(w.exHu), `${w.en}: magyar mondat`);
            assert.ok(/^[A-Z]/.test(w.ex) && /[.!?]$/.test(w.ex), `${w.en}: egész angol mondat`);
        }
    }
});

test('a régi szó is visszakapja a magyarázatát, de más jelentésű szó nem', async () => {
    const { explain } = await import('../js/data/vocab/path/why/index.js');
    const w = (await loadPath()).find(s => s.id === 'b1').words[0], old = { en: w.en, hu: w.hu, ex: w.ex }, other = { en: w.en, hu: 'egészen más', ex: w.ex };
    await explain([old, other]);
    assert.ok(old.why && old.exHu);
    assert.equal(other.why, undefined);
});

test('minden cél és mind az 59 szakma csomagjában van magyarázat, magyar mondat és egész angol mondat', async () => {
    const { explain } = await import('../js/data/vocab/path/why/index.js');
    const goals = [{ why: 'talk' }, { why: 'travel' }, { why: 'work' }, ...JOB_AREAS.flatMap(a => a.jobs).map(j => ({ why: 'work', job: j.id }))];
    for (const goal of goals) {
        const { words } = await goalPack(goal);
        await explain(words);
        for (const w of words) {
            const name = `${goal.job || goal.why}: ${w.en}`;
            assert.ok(/[.!?]$/.test(w.why || ''), `${name}: miért?`);
            assert.ok(/[.!?]$/.test(w.exHu || ''), `${name}: magyar mondat`);
            assert.ok(/^["'£A-Z0-9]/.test(w.ex) && /[.!?]["']?$/.test(w.ex), `${name}: egész angol mondat: ${w.ex}`);
            assert.ok(w.gap?.hit && w.ex.includes(w.gap.hit), `${name}: kérdezhető`);
        }
    }
});

test('a témák magyarázataiban csak létező szó van, és mindegyik fájl be van jegyezve', async () => {
    const { loadWhy } = await import('../js/data/vocab/path/why/index.js');
    const { EXPLAINED_TOPICS } = await import('../js/data/vocab/path/why/topics.js');
    const { readdirSync } = await import('node:fs');
    assert.deepEqual(readdirSync(new URL('../js/data/vocab/path/why/t/', import.meta.url)).map(f => f.replace('.js', '')).sort(), [...EXPLAINED_TOPICS].sort());
    for (const topic of EXPLAINED_TOPICS) {
        const known = new Set((await loadTopic(topic)).map(w => w.en));
        assert.deepEqual([...(await loadWhy(topic)).keys()].filter(en => !known.has(en)), [], topic);
    }
});
