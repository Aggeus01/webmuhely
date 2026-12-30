// Leveliras vazzal: a tanar angol magyarazata (js/data/letterkit/english/) minden mondatra megvan, es nem marad el a magyar szovegtol.
import './browser.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { Parse, spoken } from '../js/talkparse.js';

const TALKS = (await import('../js/data/letterkit/talk.js')).LETTER_TALKS();
const { ENGLISH_LETTERS, letterEnglish, loadLetterEnglish } = await import('../js/data/letterkit/english/index.js');
const Sentences = (lines) => Parse(lines).map(spoken).filter(Boolean);

test('a levélírásnál a tanár minden mondata megvan angolul', async () => {
    assert.deepEqual([...ENGLISH_LETTERS].sort(), Object.keys(TALKS).sort());
    for (const [voice, lines] of Object.entries(TALKS)) {
        await loadLetterEnglish(voice);
        for (const hu of Sentences(lines)) assert.notEqual(letterEnglish(hu), undefined, `${voice}: nincs angol párja: ${hu}`);
        // egyik lepes sem maradhat angolul ures
        lines.forEach((line, k) => assert.ok(Sentences([line]).some(letterEnglish), `${voice} ${k + 1}. lépés: angolul üres`));
    }
});

test('nincs olyan angol mondat a leveleknél, aminek a magyar párja már megváltozott', async () => {
    const said = new Set(Object.values(TALKS).flatMap(Sentences)), folder = new URL('../js/data/letterkit/english/', import.meta.url);
    for (const file of readdirSync(folder).filter(f => f !== 'index.js')) {
        for (const hu of Object.keys((await import(new URL(file, folder))).TEXT)) assert.ok(said.has(hu), `${file}: ezt a magyar mondatot már nem mondja a tanár: ${hu}`);
    }
});
