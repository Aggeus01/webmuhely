// A tanár hangja: a hyper-processor a kapott hangból fele akkora, minden böngészőben lejátszható WAV-ot készít.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';

const read = (f) => fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const server = read('supabase/functions/ai/index.ts');
const code = server.slice(server.indexOf('export function SmallWav'), server.indexOf('async function Say('));
const { SmallWav } = await import('data:text/javascript,' + encodeURIComponent(stripTypeScriptTypes(code)));

const RATE = 24000, N = 4801;       // páratlan mintaszám: a WAV darabjai párosra egészülnek ki
const wave = (k) => Math.round(12000 * Math.sin(k / 9));
function pcm(extra = 0) {
    const b = Buffer.alloc(44 + extra + N * 2);
    b.write('RIFF', 0); b.writeUInt32LE(b.length - 8, 4); b.write('WAVEfmt ', 8);
    b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(RATE, 24); b.writeUInt32LE(RATE * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34);
    if (extra) { b.write('LIST', 36); b.writeUInt32LE(extra - 8, 40); }
    b.write('data', 36 + extra); b.writeUInt32LE(N * 2, 40 + extra);
    for (let k = 0; k < N; k++) b.writeInt16LE(wave(k), 44 + extra + 2 * k);
    return b;
}
const back = (u) => { u = ~u & 255; const x = (((u & 15) << 3) + 132 << ((u >> 4) & 7)) - 132; return u & 128 ? -x : x; };
function check(out, label) {
    const b = Buffer.from(out);
    assert.equal(b.toString('latin1', 0, 4) + b.toString('latin1', 8, 12) + b.toString('latin1', 50, 54), 'RIFFWAVEdata', label);
    assert.equal(b.readUInt32LE(4), b.length - 8);
    assert.equal(b.readUInt16LE(20), 7);
    assert.equal(b.readUInt32LE(24), RATE);
    assert.equal(b.readUInt32LE(54), N);
    for (let k = 0; k < N; k++) assert.ok(Math.abs(back(b[58 + k]) - wave(k)) <= 12 + Math.abs(wave(k)) * 0.04, `${label} ${k}: ${back(b[58 + k])} és ${wave(k)}`);
}

test('a hang fele akkora lesz, és ugyanúgy szól', () => {
    check(SmallWav(pcm()), 'wav');
    check(SmallWav(pcm(26)), 'wav további adatokkal');
    check(SmallWav(pcm().subarray(44)), 'fejléc nélküli hang');
});

test('az admin ugyanazokból a hangokból választ, amelyeket a szerver ismer', () => {
    const names = (text, name) => text.match(new RegExp(`${name} = \\[([^\\]]+)\\]`))[1].match(/\w+/g);
    assert.deepEqual(names(read('js/views/teacherquestions.js'), 'VOICES'), names(server, 'TTS_VOICES'));
});
