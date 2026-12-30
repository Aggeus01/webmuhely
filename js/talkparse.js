// A hangos magyarazat szovegenek darabolasa: sorok -> mondatok -> magyar / angol / tabla darabok.
// Kulon fajlban, hogy a hanggyarto (tools/lecke-hang.py) is ugyanigy vagja fel a szoveget.
// egy sor -> mondatok -> [{lang, text}] darabok
export function Parse(lines) {
    const out = [];
    lines.forEach((line, li) => {
        // mondatokra vagas, de a {…} angol reszen belul nem
        const joined = [];
        let buf = '', depth = 0;
        for (let k = 0; k < line.length; k++) {
            const c = line[k], nx = line[k + 1];
            buf += c;
            if (c === '{' || c === '[') depth++;
            if (c === '}' || c === ']') depth--;
            const endHere = (nx === undefined || nx === ' ') && ((depth === 0 && /[.!?]/.test(c)) || (c === '}' && /[.!?]/.test(line[k - 1])));
            if (endHere) { joined.push(buf.trim()); buf = ''; }
        }
        if (buf.trim()) joined.push(buf.trim());
        joined.filter(Boolean).forEach(s => {
            const parts = [];
            s.split(/(\{[^}]*\}|\[\[[^\]]*\]\])/).forEach(p => {
                if (/^\[\[\d+\]\]$/.test(p)) { parts.push({ lang: 'pause', ms: Number(p.slice(2, -2)) * 1000 }); return; }
                // tabla: [[b:szoveg]] felir, [[p:2]] ramutat a 2. sorra, [[clr]] letorli
                let m;
                if ((m = p.match(/^\[\[b:(.*)\]\]$/))) { parts.push({ lang: 'board', text: m[1].trim() }); return; }
                if ((m = p.match(/^\[\[p:(\d+)\]\]$/))) { parts.push({ lang: 'point', n: Number(m[1]) }); return; }
                if (p === '[[clr]]') { parts.push({ lang: 'clr' }); return; }
                // [[c:full:I do]] bogre rajz (full / half / empty) felirattal
                if ((m = p.match(/^\[\[c:(full|half|empty):(.*)\]\]$/))) { parts.push({ lang: 'cup', level: m[1], text: m[2].trim() }); return; }
                if (!/[\p{L}\d]/u.test(p)) return;
                if (p.startsWith('{')) parts.push({ lang: 'en', text: p.slice(1, -1).trim() });
                else parts.push({ lang: 'hu', text: p.trim() });
            });
            // a gondolkodasi szunet a kerdes vegere tartozik, ne a valasz elejere
            const prev = out[out.length - 1];
            while (parts[0] && parts[0].lang === 'pause' && prev && prev.line === li) { prev.parts.push(parts.shift()); const m = s.match(/^\s*\[\[\d+\]\]\s*/); if (m) { prev.text += ' ' + m[0].trim(); s = s.slice(m[0].length); } }
            if (parts.length) out.push({ line: li, text: s, parts });
        });
    });
    return out;
}
export const Plain = s => s.replace(/\[\[[^\]]*\]\]/g, '').replace(/[{}]/g, '');

// mondat-azonosito a felvetelekhez: a kimondott szovegbol (jelolesek nelkul)
export function segKey(seg) {
    const t = spoken(seg);
    let h = 0x811c9dc5;
    for (let k = 0; k < t.length; k++) { h ^= t.charCodeAt(k); h = Math.imul(h, 0x01000193) >>> 0; }
    return h.toString(16).padStart(8, '0');
}
// a kimondott szoveg jelolesek nelkul: ez a kulcsa a mondat angol parjanak (data/gramsum_english.js)
export const spoken = (seg) => Plain(seg.text).replace(/\s+/g, ' ').trim();
