// Levélfajták: ugyanaz a váz, más szavakkal. Minden sor egy alapmondat (sentences.js) a helyzethez igazítva, […] a kicserélt szavak.
// who: kinek írok (WHO kulcsa); lines: [alapmondat, angolul, magyarul, új bekezdés].
import { FORMAL_TYPES } from './types/formal.js';
import { FRIENDLY_TYPES } from './types/friendly.js';
import { GENRE_TYPES } from './types/genres.js';

export const WHO = {
    unknown: { hello: 'Dear Sir or Madam,', bye: 'Yours faithfully,', sign: 'Anna Kovács', label: 'hivatalos, nem tudom a nevét',
        why: 'Nem tudod, férfi vagy nő olvassa, ezért mindkettőt megszólítod. A faithfully ennek a párja.' },
    mr: { hello: 'Dear Mr Smith,', bye: 'Yours sincerely,', sign: 'Anna Kovács', label: 'hivatalos, tudom a nevét, férfi',
        why: 'Tudod a nevét, ezért vezetéknévvel szólítod meg. Férfinál Mr. Ilyenkor a zárás: sincerely.' },
    named: { hello: 'Dear Ms Brown,', bye: 'Yours sincerely,', sign: 'Anna Kovács', label: 'hivatalos, tudom a nevét, nő',
        why: 'Tudod a nevét, ezért vezetéknévvel szólítod meg. Nőnél a Ms mindig jó. Ilyenkor a zárás: sincerely.' },
    friend: { hello: 'Hi Tom,', bye: 'Best wishes,', sign: 'Anna', label: 'baráti',
        why: 'Barátnak úgy írsz, ahogy beszélsz: keresztnév, és lehet rövidíteni: I’m, can’t.' },
    // nem levél: nincs megszólítás és elköszönés, helyette cím áll (a típus title mezője)
    essay: { label: 'semleges, érvelő', why: 'Nem egy embernek írsz, ezért nincs megszólítás. Két oldalt mutatsz meg, és a végén döntesz.' },
    article: { label: 'élénk, az olvasónak szól', why: 'Az olvasó bárki lehet, ezért nincs megszólítás. A cím dolga, hogy elkezdje olvasni.' },
    report: { label: 'tárgyszerű', why: 'Döntéshez kell, ezért alcímekkel tagolod, hogy egy pillantással átlássák.' },
    story: { label: 'mesélő', why: 'Mesélsz, ezért szinte végig múlt idő kell, és a végén kiderül, mi lett belőle.' },
};

export const LETTER_TYPES = [...FORMAL_TYPES, ...FRIENDLY_TYPES, ...GENRE_TYPES];
export const FORMAL_WHO = ['unknown', 'mr', 'named'];
export const typeAs = (type, who, title) => ({ ...type, who: who || type.who, title: title || type.title });
export const isLetter = (type) => !!WHO[type.who].hello;
export const essayType = (type) => (type.who === 'friend' ? 'letter_informal' : isLetter(type) ? 'letter_formal' : type.id);     // a pontozó szövegtípusa (data/rubrics.js)
export const isLoose = (type) => ['friend', 'story'].includes(type.who);     // a vizsgán ezek a hosszabb, kötetlen szövegek
// a szöveg sorai a megszólítással és az elköszönéssel, vagy a címmel együtt: [alapmondat vagy null, angolul, magyarul, új bekezdés]
export const rowsOf = (type, lines = type.lines) => (isLetter(type) ? [[null, WHO[type.who].hello], ...lines, [null, WHO[type.who].bye]] : [[null, type.title], ...lines]);
export const letterType = (id) => LETTER_TYPES.find(t => t.id === id);

// ugyanaz az alapmondat más szavakkal: hiba után ezekből jön a következő mondat
export function otherExamples(id, skip, more, friend) {
    const seen = new Set(skip), out = [];
    for (const line of [...more, ...LETTER_TYPES.filter(t => (t.who === 'friend') === friend)].flatMap(t => t.lines)) if (line[0] === id && !seen.has(line[1])) { seen.add(line[1]); out.push(line); }
    return out;
}
