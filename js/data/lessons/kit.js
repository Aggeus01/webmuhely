// A lecke-kepernyok rovid jelolesei. A leckek sorai (S elso ket szama) a data/talks.js azonos lepesenek soraira mutatnak:
// ezt mondja a tanar (felvett vagy gepi hang), es ezt irja a tablara.
// b: tabla-sorok olyan kepernyohoz, ahol a beszelt szoveg nem ir fel semmit
export const S = (from, to, h, p = '', b = null) => ({ t: 'say', from, to, h, p, b });
// gyors kerdes: b = mi all a tablan, opts elso eleme a helyes (megjeleniteskor keverjuk)
export const Q = (h, b, opts, ok, no) => ({ t: 'quiz', h, b, opts, ok, no });
// szorend: a mondat szavai szokoznel (ha van benne |, csak ott) valnak szet; extra = becsapos szavak
export const O = (h, sentence, extra, ok, no) => {
    const i = sentence.indexOf('|');
    const words = i < 0 ? sentence.split(' ') : sentence.split('|');
    return { t: 'order', h, words, extra, ok, no };
};
// mondatgep: id a machines.js-ben
export const M = (id, h) => ({ t: 'machine', id, h });
