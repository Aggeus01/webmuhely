// A tanar angol magyarazata (js/data/gramsum_english/): minden mondatnak megvan az angol parja, es a parok nem maradnak el a magyar szovegtol.
import './browser.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { Parse, spoken } from '../js/talkparse.js';

const { TABLES, talkLine, walkOf } = await import('../js/data/gramsum.js');
const { COACH_LINES } = await import('../js/data/gramsum_practice.js');
const { englishOf, englishWords, loadEnglish } = await import('../js/data/gramsum_english/index.js');

const Sentences = (line) => Parse([line]).map(spoken);

test('minden mondat megvan angolul, a kis és a nagy táblánál és a megállóknál is', async () => {
    for (const tab of TABLES) {
        await loadEnglish(tab.id);
        for (const cell of walkOf(tab)) for (const big of [true, false])
            for (const hu of Sentences(talkLine(cell, big))) assert.notEqual(englishOf(hu), undefined, `${cell.key}: nincs angol párja: ${hu}`);
    }
    await loadEnglish('megallo');
    for (const hu of COACH_LINES.flatMap(Sentences)) assert.notEqual(englishOf(hu), undefined, `megálló: nincs angol párja: ${hu}`);
});

test('nincs olyan angol mondat, aminek a magyar párja már megváltozott', async () => {
    const said = new Set([...TABLES.flatMap(walkOf).flatMap(c => [talkLine(c), talkLine(c, true)]), ...COACH_LINES].flatMap(Sentences));
    const folder = new URL('../js/data/gramsum_english/', import.meta.url);
    for (const file of readdirSync(folder).filter(f => f !== 'index.js')) {
        for (const hu of Object.keys((await import(new URL(file, folder))).TEXT)) assert.ok(said.has(hu), `${file}: ezt a magyar mondatot már nem mondja a tanár: ${hu}`);
    }
});

test('minden nyelvtanhoz van megtanulható szó, és mind benne van az angol szövegben', async () => {
    for (const cell of TABLES.flatMap(walkOf)) {
        const words = Object.keys(englishWords(cell.key)), text = [talkLine(cell), talkLine(cell, true)].flatMap(Sentences).map(englishOf).join(' ');
        assert.ok(words.length >= 2, `${cell.key}: nincs szó`);
        for (const word of words) assert.match(text, new RegExp(`\\b${word}`, 'i'), `${cell.key}: ${word}`);
    }
});
