// Szabaduloszobak (js/escape/): minden szoba vegigjatszhato, minden rejtveny megoldhato, es minden angol szonak van jelentese.
import './browser.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const { ROOMS } = await import('../js/escape/rooms.js');
const { holds } = await import('../js/escape/builder.js');
const { problem, spotParts, gapParts } = await import('../js/escape/puzzles.js');
const { COMMON } = await import('../js/escape/common.js');
const { setLocalWords, lookupWordFull } = await import('../js/data/words.js');
const list = x => (x ? [].concat(x) : []);

const rooms = [];
for (const info of ROOMS) { const room = (await info.load()).default; if (room.things) rooms.push([info.id, room]); }
const rulesOf = room => Object.values(room.things).flat();

test('minden szoba szerepel a listában, és van fájlja', () => {
    assert.equal(new Set(ROOMS.map(r => r.id)).size, ROOMS.length);
    for (const level of ['A1', 'A2', 'B1', 'B2', 'C1']) assert.equal(ROOMS.filter(r => r.level === level).length, 6, level);
});

for (const [id, room] of rooms) test(`${id}: hibátlan leírás`, () => {
    const svg = room.scene(), ids = [...svg.matchAll(/data-h="([\w-]+)"/g)].map(m => m[1]);
    assert.ok(!/undefined|NaN/.test(svg), 'hibás rajz');
    assert.deepEqual([...new Set(ids)].sort(), Object.keys(room.things).sort(), 'a rajz és a things tárgyai');
    const flags = new Set(rulesOf(room).map(r => r.set).filter(Boolean));
    for (const [, f] of svg.matchAll(/data-(?:on|off)="([\w-]+)"/g)) assert.ok(flags.has(f), `a rajz ismeretlen jelzője: ${f}`);
    for (const r of rulesOf(room)) {
        for (const c of (r.if || '').split(' ').filter(Boolean)) { const k = c.replace('!', ''); assert.ok(k.startsWith('has:') ? room.items[k.slice(4)] : flags.has(k), `ismeretlen feltétel: ${c}`); }
        for (const i of [...list(r.give), ...list(r.drop)]) assert.ok(room.items[i], `ismeretlen tárgy: ${i}`);
        for (const n of [...list(r.read), ...list(r.play && r.play.listen)]) assert.ok(room.notes[n], `ismeretlen üzenet: ${n}`);
        if (r.play) assert.equal(problem(r.play), '', `${r.play.title}`);
    }
    for (const n of Object.values(room.notes)) if (n.who) assert.ok(room.voices[n.who], `nincs hangja: ${n.who}`);
    for (const s of room.steps) { assert.equal(s.length, 5, `segítség: ${s[0]}`); assert.ok(room.things[s[1]], s[1]); }
});

for (const [id, room] of rooms) test(`${id}: végigjátszható`, () => {
    const f = {}, items = []; let left = false;
    for (const [flag, at] of room.steps) {
        for (const [thing, rules] of Object.entries(room.things)) assert.ok(rules.some(r => holds(r.if, f, items)), `${thing} nem felel (${flag} előtt)`);
        const rule = room.things[at].find(r => holds(r.if, f, items));
        assert.equal(rule.set, flag, `${at}: nem a(z) ${flag} lépés jön`);
        if (rule.play && rule.play.kind === 'use') assert.ok(items.includes(rule.play.item), `nincs meg: ${rule.play.item}`);
        f[flag] = true; left = !!rule.leave;
        for (const i of [...list(rule.drop), ...(rule.play && rule.play.kind === 'use' && !rule.keep ? [rule.play.item] : [])]) items.splice(items.indexOf(i), 1);
        items.push(...list(rule.give));
    }
    assert.ok(left, 'az utolsó lépés nem nyitja ki az ajtót');
});

// a szoba osszes angol szovege
function english(room) {
    const out = [room.start, room.intro, ...Object.values(room.items).flatMap(i => [i.name, i.about]), ...Object.values(room.notes).flatMap(n => n.lines)];
    const Add = x => { if (typeof x === 'string') out.push(x.replace(/^\*/, '')); else if (Array.isArray(x)) x.forEach(Add); else if (x && typeof x === 'object' && !(x instanceof RegExp)) Object.values(x).forEach(Add); };
    for (const r of rulesOf(room)) {
        [r.show, r.say, r.leave].forEach(Add);
        if (!r.play) continue;
        const { kind, ans, ok, listen, item, html, cls, lines, opts, hints, ...rest } = r.play;
        Add(rest);
        if (hints) hints.forEach(h => Add(h[1]));
        if (opts) opts.forEach(o => Add(Array.isArray(o) ? o[1].replace(/<[^>]+>/g, ' ') : o));
        for (const l of lines || []) if (kind === 'spot') spotParts(l).forEach(x => Add(x.good || x.word)); else gapParts(l).forEach(x => Add(x.t || x.opts));
    }
    return out;
}
async function missing(room) {
    setLocalWords(room.vocab + COMMON);
    const words = new Map();
    for (const t of english(room)) for (const w of t.replace(/“[^”]*[áéíóöőúüű][^”]*”|\([^)]*=[^)]*\)/gi, ' ').match(/\p{L}[\p{L}'’-]*/gu) || []) if (/^[a-z'’-]+$/i.test(w)) words.set(w.replace(/’/g, "'").replace(/[-']+$/, '').toLowerCase(), t);
    const out = [];
    for (const [w, t] of words) if (w.length > 1 && !(await lookupWordFull(w))) out.push([w, t]);
    setLocalWords();
    return out;
}
for (const [id, room] of rooms) test(`${id}: minden szónak van jelentése`, async () => {
    setLocalWords(room.vocab + COMMON);
    for (const w of room.words) assert.ok(w.includes('|') || await lookupWordFull(w) || await lookupWordFull(w.replace(/^to /, '')), `a záróképernyőn nincs jelentése: ${w}`);
    assert.deepEqual((await missing(room)).map(x => x[0]), []);
});
