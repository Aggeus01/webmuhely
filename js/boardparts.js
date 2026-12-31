// Ami a szeles (js/tenseboard.js) es a telefonos (js/phoneboard.js) feher tablan kozos: szinek, kezirasos betu, szavak merese, a mondat darabjai.
export const INK = '#2b2226';
export const NEW = '#b3122f';
export const SOFT = '#74666b';
export const FRAME = '#610313';
export const FONT = '"Caveat", "Segoe Print", cursive';
export const SVG_NS = 'http://www.w3.org/2000/svg';
const ruler = document.createElement('canvas').getContext('2d');
export const widthOf = (text, size = 50) => { ruler.font = `700 ${size}px ${FONT}`; return ruler.measureText(text).width; };

// cooked = cook + -ed: az ige vegzodese kulon darab
export function verbPieces(cell) {
    return cell.parts.filter(p => p.col !== 'R').flatMap(p => {
        const ending = p.col === 'V' && p.x.match(/^(.+)(ed|ing)$/);
        return ending ? [ending[1], '-' + ending[2]] : [p.x];
    });
}
// egy sor lanca: [honnan, hova, milyen alakot ker] a szavak sorszamaval
export function chainOf(words) {
    const Asks = (word, next) => (/^(will|must|can|should)$/.test(word) ? 'szótári' : /^(have|has|had)$/.test(word) ? '3. alak' : /^(am|is|are|was|were|be|been|being)$/.test(word) ? (/ing$/.test(next) ? '-ing' : '3. alak') : '');
    const full = words.map((word, n) => (words[n + 1] === '-ing' ? word + 'ing' : word));
    return full.flatMap((word, n) => { const form = n + 1 < full.length && Asks(word, full[n + 1]); return form ? [[n, n + 1, form]] : []; });
}
// a sajat betutipussal mas szelesek a szavak: amikor megerkezett, ujra kell rajzolni
export function whenFontReady(draw) {
    document.fonts?.load(`700 50px ${FONT}`).then(found => { if (found.length) draw(); else document.fonts.addEventListener('loadingdone', () => whenFontReady(draw), { once: true }); });
}
