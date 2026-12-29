// A hallasvizsgak (js/data/listenexam): minden vizsga osszeall, es minden kerdesre van jo valasz, amit a felvetel ala is tamaszt.
import './browser.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';

const { SETS, setId } = await import('../js/data/listenexam/sets.js');
const { loadListeningExam } = await import('../js/listening/examset.js');
const { Score } = await import('../js/views/exam.js');
const { FORMATS } = await import('../tools/vizsga-sablonok.mjs');

const all = Object.entries(SETS).flatMap(([family, levels]) => Object.entries(levels).flatMap(([level, sets]) => sets.map((_, i) => ({ family, level, id: setId(family, level, i + 1) }))));
const plain = (text) => text.toLowerCase().replace(/[’‘]/g, "'");

test('a részek típusa és kérdésszáma megegyezik a vizsgáéval', async () => {
    for (const { family, level, id } of all) {
        const exam = await loadListeningExam(id);
        const official = Object.values(FORMATS[`${family} ${level}`]).filter(p => p.skill === 'listening').map(p => `${p.kind} ${p.n}`);
        assert.deepEqual(exam.parts.map(p => `${p.kind} ${p.items.length}`), official, id);
    }
});

test('minden kérdésnek van jó válasza, és az idézet elhangzik a felvételen', async () => {
    for (const { id } of all) {
        for (const p of (await loadListeningExam(id)).parts) {
            const heard = plain(p.script.map(([, line]) => line).join(' '));
            assert.ok(p.title && p.instructions && p.script.every(([who, line]) => who && line), `${id} ${p.id}`);
            for (const it of p.items) {
                const at = `${id} ${p.id}: ${it.q}`;
                if (p.kind === 'choice') assert.ok(it.o.length >= 3 && it.a >= 0 && it.a < it.o.length && new Set(it.o).size === it.o.length, at);
                if (p.kind === 'gap') assert.ok(it.a.length && it.a.every(Boolean), at);
                if (p.kind === 'pick') assert.ok(p.bank.some(([key]) => key === it.a), at);
                const quote = /„(.+)”/.exec(it.why || '')?.[1];
                if (quote) assert.ok(heard.includes(plain(quote)), `${at}: nem hangzik el: ${quote}`);
            }
        }
    }
});

test('a hibátlan hallásvizsga 100%', async () => {
    const exam = await loadListeningExam('xl-cam-c1-1');
    const answers = Object.fromEntries(exam.parts.flatMap(p => p.items.map((it, j) => [`${p.id}.${j}`, p.kind === 'gap' ? it.a[0] : it.a])));
    assert.equal(Score(exam, { answers, ai: {} }).overall, 100);
});
