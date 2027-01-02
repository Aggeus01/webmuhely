// A tanar bemutatoinak fajlnevebol sorszam es cim: '01. A MONDAT(szórend).ppt' -> { number: 1, title: 'A mondat (szórend)' }
export const DECK_FILE = /\.(pptx?|ppsx?)$/i;

// a csupa nagybetus szavak kisbetusek lesznek (a zarojeles angol nev marad), a cim nagybetuvel kezdodik
function Calm(text) {
    const words = text.split(' ').map(w => {
        const letters = w.replace(/[^\p{L}]/gu, ''), caps = letters.replace(/[^\p{Lu}]/gu, '');
        return caps.length > letters.length / 2 ? w.toLowerCase() : w;
    }).join(' ');
    return words.charAt(0).toUpperCase() + words.slice(1);
}

// number: null, ha a nev nem szammal kezdodik
export function deckName(file) {
    const name = file.normalize('NFC').replace(DECK_FILE, '');
    const [, number, rest] = /^\s*(\d{1,3})(?!\d)[\s._)-]*(.*)$/.exec(name) || [null, null, name];
    const title = rest.replace(/_/g, ' ').replace(/(\S)\(/g, '$1 (').replace(/\s+/g, ' ').trim();
    return { number: Number(number) || null, title: Calm(title) };
}

// a kimaradt sorszamok a legnagyobbig, tomoren: [1, 2, 5, 9] -> '3–4, 6–8'
export function missingNumbers(numbers) {
    const have = new Set(numbers), gaps = [];
    for (let n = 1, max = Math.max(0, ...numbers); n <= max; n++) {
        if (have.has(n)) continue;
        const from = n;
        while (!have.has(n + 1)) n++;
        gaps.push(from === n ? `${n}` : `${from}–${n}`);
    }
    return gaps.join(', ');
}
