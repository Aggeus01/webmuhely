// Konnyen osszekevert szoparok (to vagy for, kesobb do vagy make...): egy par = egy fajl, benne minden, ami a leckehez kell.
// Uj par: 1. masold le a tofor.js-t; 2. vedd fel lent a PAIRS-be; 3. ha meg nincs ilyen lepes, tedd be a data/course.js-be
// a grammar.id-vel es a kulccsal (topics); 4. a grammar.id-t a data/grammar.js GRAMMAR_ORDER listajaba; a regi szoveget torold a talks*.js-bol es a lessons/-bol;
// 5. hang: python tools/lecke-hang.py <kulcs>
// Mezok: name, options (a valaszthato szavak), ask (a donto kerdes, ez a tipp a feladat alatt), talk (a tanar sorai, jelolesek: js/talkparse.js), screens es crib (lessons/kit.js),
// machine ([felirat, angol, magyar]), practice ({ magyarazat: [[angol mondat ___ hellyel, jo valasz, magyarul, sajat valaszthato szavak]] }),
// grammar (a Nyelvtan oldal reszletes szabalya; a tofor-e a data/grammar.js-ben all).
import { tofor } from './tofor.js';
import { sincefor } from './sincefor.js';
import { saytell } from './saytell.js';
import { todoing } from './todoing.js';
import { randomItem, shuffle } from '../../util.js';

export const PAIRS = { tofor, sincefor, saytell, todoing };

const Collect = (make) => Object.fromEntries(Object.entries(PAIRS).map(([id, pair]) => [id, make(pair)]));

export const PAIR_TALKS = Collect(p => p.talk);
export const PAIR_LESSONS = Collect(p => ({ screens: p.screens, crib: p.crib }));
export const PAIR_MACHINES = Collect(p => ({ groups: [p.machine.map(m => m[0])], start: [0], make: ([k]) => p.machine[k].slice(1) }));
export const PAIR_GRAMMAR = Object.values(PAIRS).map(p => p.grammar).filter(Boolean);
export const PAIR_NAMES = Collect(p => p.name);

// egy feladat: elobb a magyarazat (igy minden szabaly egyforman sorra kerul), aztan a mondat
function Exercise({ options, ask, practice }) {
    const [explain, items] = randomItem(Object.entries(practice)), [sentence, answer, hu, own] = randomItem(items);
    const q = `${sentence} (${hu})`;
    return Math.random() < 0.6 ? { type: 'choice', q, options: shuffle([...(own || options)]), a: answer, hint: ask, explain } : { type: 'fill', q, a: [answer], hint: ask, explain };
}
export const PAIR_TOPICS = Collect(p => () => Exercise(p));
