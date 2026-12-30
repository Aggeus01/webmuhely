// A „Mi a célod?” kérdéssor és a célhoz tartozó szócsomagok (js/data/vocab/path/goalwords.js, jobs.js, jobwords.js).
const realInterval = globalThis.setInterval;
globalThis.setInterval = (...args) => { const t = realInterval(...args); t.unref?.(); return t; };
await import('./browser.mjs');
const { default: test } = await import('node:test');
const { default: assert } = await import('node:assert/strict');
const store = await import('../js/store.js');
const { VOCAB_TOPICS } = await import('../js/data/vocab/index.js');
const { JOB_AREAS, findJobs } = await import('../js/data/vocab/path/jobs.js');
const { JOB_WORDS } = await import('../js/data/vocab/path/jobwords.js');
const { goalPack } = await import('../js/data/vocab/path/goalwords.js');
const { goalText, needsWhy, suggestExam } = await import('../js/goal.js');
const { packSession, pathProgress, unpackSession } = await import('../js/wordpath.js');
await store.init();
await store.demoLogin('demo-student');
const jobs = JOB_AREAS.flatMap(a => a.jobs);

test('minden szakma létező témákra mutat, és az alapszavai teljesek', () => {
    const topics = new Set(VOCAB_TOPICS.map(t => t.id));
    for (const j of jobs) {
        assert.deepEqual(j.topics.filter(t => !topics.has(t)), [], j.id);
        assert.ok(!j.own || JOB_WORDS[j.own], j.id);
    }
    assert.equal(new Set(jobs.map(j => j.id)).size, jobs.length);
    for (const [id, text] of Object.entries(JOB_WORDS)) {
        assert.ok(jobs.some(j => j.own === id), id);
        for (const line of text.trim().split('\n')) {
            const parts = line.split('|');
            assert.equal(parts.length, 6, line);
            assert.ok(parts.every(p => p.trim()), line);
            assert.equal((parts[3].match(/\[[^\]]+\]/g) || []).length, 1, line);
            const start = (s) => s.toLowerCase().slice(0, 3);
            assert.equal(start(/\[(.+)\]/.exec(parts[3])[1]), start(parts[0]), line);
        }
    }
});

test('más csomag jut a mérnöknek, mint a szabónak', async () => {
    const pack = async (job) => (await goalPack({ why: 'work', job })).words.map(w => w.en);
    const engineer = await pack('engineer'), tailor = await pack('tailor');
    assert.ok(tailor.includes('sleeve') && !engineer.includes('sleeve'));
    assert.ok(engineer.includes('tolerance') && !tailor.includes('tolerance'));
    assert.ok(tailor.filter(w => engineer.includes(w)).length < 15);
    for (const j of jobs) assert.ok((await pack(j.id)).length >= 60, j.id);
    assert.equal(await goalPack({ why: 'exam', plans: true }), null);
    assert.deepEqual(findJobs('mernok').map(j => j.id), ['engineer', 'electrical-engineer', 'civil-engineer']);
});

test('a napi szavak felváltva jönnek a szakmából és az útról', async () => {
    await store.goalSave({ why: 'work', plans: false, job: 'tailor' });
    const { own, ahead } = await pathProgress();
    assert.equal(own.name, 'Szabó, varró');
    assert.deepEqual(ahead.slice(0, 5).map(w => w.stage === 'goal'), [true, false, true, false, true]);
    assert.equal(new Set(ahead.map(w => w.en.toLowerCase())).size, ahead.length);
    const words = ahead.slice(0, 5), back = await unpackSession(JSON.parse(JSON.stringify(packSession({ words, known: new Set(), due: [], queue: words.map(w => ({ t: 'card', w })), i: 0, missed: [] }))));
    assert.deepEqual(back.words.map(w => w.stage), words.map(w => w.stage));
});

test('a cél szövege, a javasolt vizsga és az egyszeri rákérdezés', () => {
    assert.equal(goalText({ why: 'work', plans: false, job: 'tailor' }), 'Angol a munkámhoz: Szabó, varró');
    assert.equal(goalText({ why: 'exam', plans: true, level: 'B2', family: 'ECL' }), 'ECL B2');
    assert.equal(goalText({ plans: false }), 'Tanulás vizsga nélkül');
    assert.deepEqual(['A1', 'A2', 'B1', 'B2', 'C1'].map(suggestExam), ['B1', 'B1', 'B2', 'B2', 'C1']);
    const student = (goal) => ({ role: 'student', goal });
    assert.equal(needsWhy(student({ plans: true })), true);
    assert.equal(needsWhy(student({ plans: true, why_asked: true })), false);
    assert.equal(needsWhy(student({ why: 'talk' })), false);
    assert.equal(needsWhy(student({ skipped: true })), false);
});
