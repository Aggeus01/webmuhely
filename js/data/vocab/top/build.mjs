// A legfontosabb szavak adatfajljai a gyakorisagi sorrendbol (order.js) es a temak szavaibol. A count.mjs hivja.
//   1.js, 2.js, 3.js: lepcsonkent a szavak kesz sorai:  angol | magyar | kiejtes | szint | emoji | peldamondat | ellentet | tema
//   marks.js: temankent, hogy melyik szo hanyadik lepcsobe tartozik (a temak oldalan ebbol lesz a jeloles)
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { bareWord, meanings, sharesMeaning } from '../meaning.js';
import { ORDER } from './order.js';
import { STEP } from './cover.js';

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const NOTE = '// GENERALT FAJL: node js/data/vocab/count.mjs\n';
const Write = (name, text) => writeFileSync(fileURLToPath(new URL(name, import.meta.url)), NOTE + text);

// egy szonak tobb jelentese is lehet: az alapszavak temai (core…) dontenek, kulonben a legalacsonyabb szint leggyakoribb jelentese
function mainSense(entries) {
    const core = entries.find(e => e.topic.startsWith('core'));
    if (core) return core;
    const lowest = Math.min(...entries.map(e => LEVELS.indexOf(e.level)));
    const easy = entries.filter(e => LEVELS.indexOf(e.level) === lowest);
    const votes = (e) => easy.filter(x => meanings(x.hu)[0] === meanings(e.hu)[0]).length;
    return easy.reduce((best, e) => (votes(e) > votes(best) ? e : best));
}

export function buildTop(entries) {
    const byWord = Map.groupBy(entries, e => bareWord(e.en));
    const steps = [], marks = {};
    ORDER.forEach((word, i) => {
        const all = byWord.get(word);
        if (!all) { console.warn('nincs a szotarban, futtasd ujra: tools/gyakori-szavak.py', word); return; }
        const main = mainSense(all), step = Math.floor(i / STEP);
        (steps[step] ||= []).push([main.en, main.hu, main.ph, main.level, main.emoji, main.ex, main.opp, main.topic].join('|'));
        for (const e of all) if (sharesMeaning(e, main)) ((marks[e.topic] ||= [])[step] ||= new Set()).add(e.en.toLowerCase());
    });
    steps.forEach((rows, i) => Write(`${i + 1}.js`, `export const RAW = ${JSON.stringify(rows.join('\n')).replace(/\\n/g, '\\n\\\n')};\n`));
    const lines = Object.entries(marks).map(([topic, sets]) => `  ${topic}: ${JSON.stringify(Array.from({ length: steps.length }, (_, i) => [...(sets[i] || [])].join('|')))}`);
    Write('marks.js', `export const MARKS = {\n${lines.join(',\n')}\n};\n`);
    console.log('legfontosabb szavak:', steps.map(s => s.length).join(' + '));
}
