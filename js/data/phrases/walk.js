// A tanar vegigvezetese a kifejezeseken: mi ez, miert jo tudni, hogyan epul fel, es mikor melyiket mondjuk.
// A szovegek a walk/ mappaban vannak. Formatum:
//   # kulcs | a tabla cime          a kulcs a ful azonositoja (talk-1, combos-make, get, up...)
//   = elem | a lepes cime           elem: a tabla kiemelt eleme (lehet ures), alatta soronkent egy bekezdes
// A {…} resz angol, [[b:…]] a tablara ir (*piros*), [[clr]] letorli, [[3]] ennyi masodpercet hagy gondolkodni.
// A tablara a cim ala negy sor fer. Ha a szoveg valtozik, a hangot ujra kell gyartani: python tools/lecke-hang.py kif-<kulcs>
import { RAW as TALK } from './walk/talk.js';
import { RAW as COMBOS } from './walk/combos.js';
import { RAW as VERBS } from './walk/verbs.js';
import { RAW as SMALL } from './walk/small.js';

const Cells = (line) => line.slice(1).split('|').map(x => x.trim());
// kulcs: { board: a tabla cime, steps: [{ key, h, say }] }; a kepleiras is ezt hasznalja (js/data/picture.js)
export function parseWalks(texts) {
    const walks = {};
    let walk = null;
    for (const line of texts.join('\n').split('\n').map(x => x.trim()).filter(Boolean)) {
        if (line[0] === '#') { const [id, board] = Cells(line); walks[id] = walk = { board, steps: [] }; }
        else if (line[0] === '=') { const [key, h] = Cells(line); walk.steps.push({ key, h, say: [] }); }
        else walk.steps.at(-1).say.push(line);
    }
    return walks;
}
export const WALKS = parseWalks([TALK, COMBOS, VERBS, SMALL]);

// a tanar sorai: lepesenkent egy (ebbol keszul a hang is)
export const walkLines = (w) => w.steps.map(s => s.say.join(' '));
export const walkVoice = (id) => 'kif-' + id;
