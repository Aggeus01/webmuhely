// A tanar vegigvezetesei (js/data/phrases/walk/): minden fulhoz van, a kiemelt elem letezik, es a szoveg kifer a tablara.
import test from 'node:test';
import assert from 'node:assert/strict';
import { WALKS, walkLines } from '../js/data/phrases/walk.js';
import { loadPhrases } from '../js/data/phrases/index.js';
import { BASE_VERBS, PARTICLES } from '../js/data/phrases/base.js';
import { Parse } from '../js/talkparse.js';

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const first = (p) => p.en.split(' ')[0], second = (p) => p.en.split(' ')[1];

// melyik ful alatt mi van, ugyanugy, ahogy a js/views/phrases.js osszeallitja
async function tabs() {
    const out = {}, add = (id, p) => (out[id] = out[id] || new Set()).add(slug(p.en));
    for (const kind of ['talk', 'idioms']) for (const p of await loadPhrases(kind)) add(`${kind}-${p.freq}`, p);
    const combos = await loadPhrases('combos'), own = combos.filter(p => p.group === 'v');
    for (const p of combos) add('combos-' + (p.group !== 'v' ? 'g-' + p.group : own.filter(x => first(x) === first(p)).length > 4 ? first(p) : 'more'), p);
    for (const p of await loadPhrases('verbs')) {
        add(BASE_VERBS.some(v => v.v1 === first(p)) ? first(p) : p.freq < 3 ? 'more' : 'rare', p);
        if (PARTICLES.some(([w]) => w === second(p))) add(second(p), p);
    }
    return out;
}

test('minden fülnek van végigvezetése, és a kiemelt elemek léteznek', async () => {
    const all = await tabs();
    assert.deepEqual(Object.keys(WALKS).sort(), Object.keys(all).sort());
    for (const [id, walk] of Object.entries(WALKS)) for (const s of walk.steps) if (s.key) assert.ok(all[id].has(s.key), `${id}: nincs ilyen elem: ${s.key}`);
});

test('a táblára egyszerre legfeljebb négy sor kerül, és minden jelölés lezárt', () => {
    for (const [id, walk] of Object.entries(WALKS)) {
        let lines = 0;
        for (const seg of Parse(walkLines(walk))) for (const p of seg.parts) {
            if (p.lang === 'clr') lines = 0;
            if (p.lang === 'board') assert.ok(++lines <= 4, `${id}: megtelt a tábla: ${p.text}`);
            if (p.lang === 'hu' || p.lang === 'en') assert.ok(!/[[\]{}*]/.test(p.text), `${id}: ${p.text}`);
        }
    }
});
