// Amit a tanar angolul kimond, az ugyanakkor a nagy tablan is megjelenjen: a szovegbe tablajeleket tesz minden {…} ele.
// "@/szoveg": uj sor a jegyzetek kozott, "@szoveg": a megkezdett sor folytatasa, "@→szoveg": abbol ez lett (js/tenseboard.js)
const Clean = (en) => (/^[A-Z].* .*[.?!]$/.test(en) ? en : en.replace(/[.,]$/, '').replace(/^(er|ly)$/, '-$1'));
const Bare = (en) => ` ${en.toLowerCase().replace(/[^\p{L}\d’-]+/gu, ' ').trim()} `;

// onBoard: ami mar ugyis kint van (a sor mondata, a levezetes lepese), azt nem irjuk ki meg egyszer
// phrases: csak a legalabb ket szavas peldak kellenek
export function withNotes(text, onBoard = '', phrases = false) {
    const there = Bare(onBoard);
    let end = 0, open = false, short = false, pairShown = false;     // hol ert veget az elozo angol resz; megkezdett sor van-e; csak egyes szavakbol all-e
    // az egyes szavak egy sorba gyulnek, a mondatok es a parok kulon sort kapnak
    return text.replace(/\{([^}]*)\}/g, (whole, en, at) => {
        const between = text.slice(end, at), swapped = end && /^ helyett $/.test(between), next = text.slice(at + whole.length);
        const newSentence = /[.!?:] /.test(between) || /[.!?:]\}$/.test(text.slice(0, end));
        end = at + whole.length;
        const pair = next.match(/^ helyett \{([^}]*)\}/), single = !/ /.test(en) && !pair;
        if (pair && there.includes(Bare(`${en} ${pair[1]}`))) { pairShown = true; return whole; }     // a csere mar ott all a tablan
        if (swapped && pairShown) { pairShown = false; return whole; }
        if (phrases && single && !swapped) return whole;
        if (!swapped && there.includes(Bare(en)) && !pair) return whole;
        if (newSentence && !(single && short)) open = false;
        const mark = swapped && open ? '→' : open ? '' : '/';
        open = true; short = single && !swapped;
        return `[[b:@${mark}${Clean(en)}]]${whole}`;
    });
}
