// Rövidíthetek? Hivatalos szövegben minden szót kiírunk (I am), barátnak rövidítünk (I’m). Ezt a tanár az öt lépésnél és minden szövegfajtánál elmondja.
const HEADS = ['Hivatalos: kiírom', 'Baráti: rövidítek'];
const PAIRS = [['I am writing', 'I’m writing'], ['I would like', 'I’d like'], ['I do not know', 'I don’t know'], ['I cannot come', 'I can’t come'], ['I have bought', 'I’ve bought']];

export const SHORT_INTRO = { h: 'Kiírom, vagy rövidítek?', heads: HEADS, pairs: PAIRS, at: [null, 0, 1, 2, null, null], say: [
    'Ha tudod, kinek írsz, azt is tudod, rövidíthetsz-e.',
    'Cégnek, hivatalnak, idegennek mindent kiírsz: {I am writing}. Barátnak rövidítesz, mert neki úgy írsz, ahogy beszélsz: {I’m writing}.',
    'Az aposztróf azt mutatja, hogy ott kimaradt valami. Az {I would} szóból így lesz {I’d}.',
    'Tagadásnál ugyanez: {I do not know} egy hivatalnak, {I don’t know} egy barátnak.',
    'Esszében és beszámolóban is kiírjuk, mert azok sem baráti szövegek.',
    'A kettőt ne keverd egy szövegen belül! Ha nem vagy biztos benne, írd ki, mert az nyelvtanilag mindig jó.'] };

const FULL = 'minden szót kiírsz: {I am}, {I would}, {do not}.';
const LOOSE = 'Az {I’m} és a {don’t} a beszéd nyelve. Ide túl laza, és a hangnemre kevesebb pontot kaphatsz miatta.';
const RIGHT = 'Barátnak viszont pont ezek kellenek. Azokat a jobb oldalon látod.';
const SAY = {
    letter: [`Nem. Ez hivatalos levél, ezért ${FULL}`, LOOSE, RIGHT],
    friend: ['Igen. Barátnak úgy írsz, ahogy beszélsz: {I’m}, {I’d}, {don’t}.', 'Az aposztróf azt mutatja, hogy ott kimaradt valami.', 'Ha ugyanezt egy cégnek írnád, minden szót ki kellene írnod. Azt a bal oldalon látod.'],
    essay: [`Nem. Az esszé nem baráti szöveg, ezért ${FULL}`, LOOSE, RIGHT],
    report: [`Nem. A beszámolóból mások döntenek, ezért ${FULL}`, LOOSE, RIGHT],
    article: ['Cikkben nem hiba, mert az olvasóhoz beszélsz. A mintában mégis mindent kiírunk: {I would}, {did not}.', 'Így biztosan nem kevered a kettőt egy szövegen belül.', RIGHT],
    story: ['Amit te mesélsz, azt kiírod: {I did not know}.', 'Ha viszont valaki megszólal a történetben, ő rövidíthet, mert az beszéd: {I’m lost!}', RIGHT],
};
export const shortStep = (who) => ({ h: 'Rövidíthetek itt?', heads: HEADS, pairs: PAIRS, say: SAY[who] || SAY.letter });
// a levélpapír alatt mindig látszik
export const shortNote = (who) => (who === 'friend' ? ['Baráti: rövidítünk', 'I’m, I’d, don’t'] : ['Itt mindent kiírunk', 'I am, I would, do not']);
