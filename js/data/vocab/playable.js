// Melyik szo jatszhato a Haztomb jatekban (js/views/blocks.js). A count.mjs is ezt hasznalja, hogy a counts.js-ben
// temankent es szintenkent ott legyen a jatszhato egyszavas tetelek szama (PLAY): a Haztomb tema-listajaban csak
// azok a temak jelennek meg, amelyekben az adott szinten tenyleg van eleg jatszhato szo.
export const ShortHu = (hu) => hu.replace(/\([^)]*\)/g, '').split(/[;/]/)[0].replace(/\s+/g, ' ').replace(/ ,/g, ',').trim();
export const Playable = (w, kind) => (kind === 'phrases' ? /^[A-Za-z][A-Za-z' -]{3,27}$/.test(w.en) && w.en.includes(' ') : /^[A-Za-z][A-Za-z'-]{1,17}$/.test(w.en)) && w.hu2.length > 1 && w.hu2.length <= (kind === 'phrases' ? 34 : 22) && !/[…?!]|\.\./.test(w.hu2) && !/ vs /.test(w.en)
    && !w.hu2.toLowerCase().split(/[ ,]+/).includes(w.en.toLowerCase());
