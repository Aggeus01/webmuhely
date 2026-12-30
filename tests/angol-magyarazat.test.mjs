// A tanar angol magyarazata (js/data/gramsum_english.js): minden angol mondatnak megvan a magyar parja, es ami elkezdodott, az vegig megvan angolul.
import './browser.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { Parse, spoken } from '../js/talkparse.js';

const { TABLES, talkLine, walkOf } = await import('../js/data/gramsum.js');
const { COACH_LINES } = await import('../js/data/gramsum_practice.js');
const { ENGLISH_KEYS, ENGLISH_WORDS, englishOf } = await import('../js/data/gramsum_english.js');

const DONE = ['simple-pres', 'simple-past', 'simple-will'];     // amit a tanar mar angolul is elmond
const cells = TABLES.flatMap(walkOf), Sentences = (line) => Parse([line]).map(spoken);

test('a kész részek minden mondata megvan angolul, a kis és a nagy táblánál is', () => {
    for (const key of DONE) for (const big of [true, false])
        for (const hu of Sentences(talkLine(cells.find(c => c.key === key), big))) assert.notEqual(englishOf(hu), undefined, `${key}: nincs angol párja: ${hu}`);
});

test('nincs olyan angol mondat, aminek a magyar párja már megváltozott', () => {
    const said = new Set([...cells.map(c => talkLine(c)), ...COACH_LINES].flatMap(Sentences));
    for (const hu of ENGLISH_KEYS) assert.ok(said.has(hu), `ezt a magyar mondatot már nem mondja a tanár: ${hu}`);
});

test('a megtanulandó szavak benne vannak az angol szövegben', () => {
    for (const [key, words] of Object.entries(ENGLISH_WORDS)) {
        const text = Sentences(talkLine(cells.find(c => c.key === key))).map(englishOf).join(' ');
        for (const word of Object.keys(words)) assert.match(text, new RegExp(`\\b${word}`, 'i'), `${key}: ${word}`);
    }
});
