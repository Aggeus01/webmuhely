// Ritkabb rendhagyo igek: nincsenek a megtanulando listaban (verbs.js), de ha a diak elment egyet, a Szotarfuzet ezt is jol mutatja.
// alapalak | multido | 3. alak | magyar jelentes | magyaros kiejtes (3 alak)
import { VERBS } from './verbs.js';

const RAW = `
spin|spun|spun|pörög, pörget|SZPIN|SZPAN|SZPAN
stride|strode|stridden|nagyokat lép|SZTRÁJD|SZTRÓUD|SZTRIDÖN
fit|fitted / fit|fitted / fit|illik, passzol|FIT|FITID / FIT|FITID / FIT
oversleep|overslept|overslept|elalszik (későn kel)|ÓUVÖRSZLÍP|ÓUVÖRSZLEPT|ÓUVÖRSZLEPT
unwind|unwound|unwound|kikapcsolódik, letekeredik|ANVÁJND|ANVAUND|ANVAUND
shed|shed|shed|levet, hullat|SED|SED|SED
underwrite|underwrote|underwritten|garantál, biztosít|ANDÖRRÁJT|ANDÖRRÓUT|ANDÖRRITÖN
rebuild|rebuilt|rebuilt|újjáépít|RÍBILD|RÍBILT|RÍBILT
overtake|overtook|overtaken|megelőz|ÓUVÖRTÉJK|ÓUVÖRTUK|ÓUVÖRTÉJKÖN
cast|cast|cast|dob, vet, szereposztást készít|KÁSZT|KÁSZT|KÁSZT
knit|knitted / knit|knitted / knit|köt (ruhát)|NIT|NITID / NIT|NITID / NIT
typecast|typecast|typecast|beskatulyáz (színészt)|TÁJPKÁSZT|TÁJPKÁSZT|TÁJPKÁSZT
proofread|proofread|proofread|korrektúráz|PRÚFRÍD|PRÚFRED|PRÚFRED
undergo|underwent|undergone|átesik valamin|ANDÖRGÓU|ANDÖRVENT|ANDÖRGON
overthrow|overthrew|overthrown|megdönt|ÓUVÖRSZRÓU|ÓUVÖRSZRÚ|ÓUVÖRSZRÓUN
undertake|undertook|undertaken|vállal|ANDÖRTÉJK|ANDÖRTUK|ANDÖRTÉJKÖN
withstand|withstood|withstood|ellenáll|VIDZSZTEND|VIDZSZTUD|VIDZSZTUD
rewrite|rewrote|rewritten|átír|RÍRÁJT|RÍRÓUT|RÍRITÖN
misunderstand|misunderstood|misunderstood|félreért|MISZANDÖRSZTEND|MISZANDÖRSZTUD|MISZANDÖRSZTUD
redo|redid|redone|újracsinál|RÍDÚ|RÍDID|RÍDAN
undo|undid|undone|visszacsinál, kigombol|ANDÚ|ANDID|ANDAN
overdo|overdid|overdone|túlzásba visz|ÓUVÖRDÚ|ÓUVÖRDID|ÓUVÖRDAN
bid|bid|bid|licitál, ajánlatot tesz|BID|BID|BID
outbid|outbid|outbid|túllicitál|AUTBID|AUTBID|AUTBID
rewind|rewound|rewound|visszateker|RÍVÁJND|RÍVAUND|RÍVAUND
reset|reset|reset|visszaállít|RÍSZET|RÍSZET|RÍSZET
inset|inset|inset|betesz, beilleszt|INSZET|INSZET|INSZET
offset|offset|offset|ellensúlyoz|OFSZET|OFSZET|OFSZET
sublet|sublet|sublet|albérletbe ad|SZABLET|SZABLET|SZABLET
rid|rid|rid|megszabadít|RID|RID|RID
repay|repaid|repaid|visszafizet|RIPÉJ|RIPÉJD|RIPÉJD
reread|reread|reread|újraolvas|RÍRÍD|RÍRED|RÍRED
misread|misread|misread|félreolvas|MISZRÍD|MISZRED|MISZRED
mislead|misled|misled|félrevezet|MISZLÍD|MISZLED|MISZLED
retell|retold|retold|újramesél|RÍTEL|RÍTÓULD|RÍTÓULD
foretell|foretold|foretold|megjósol|FÓRTEL|FÓRTÓULD|FÓRTÓULD
foresee|foresaw|foreseen|előre lát|FÓRSZÍ|FÓRSZÓ|FÓRSZÍN
rethink|rethought|rethought|újragondol|RÍSZINK|RÍSZÓT|RÍSZÓT
overhear|overheard|overheard|véletlenül meghall|ÓUVÖRHÍR|ÓUVÖRHŐD|ÓUVÖRHŐD
slay|slew|slain|megöl (régies)|SZLÉJ|SZLÚ|SZLÉJN
withdraw|withdrew|withdrawn|visszavon, pénzt kivesz|VIDZDRÓ|VIDZDRÚ|VIDZDRÓN
withhold|withheld|withheld|visszatart|VIDZHÓULD|VIDZHELD|VIDZHELD
uphold|upheld|upheld|fenntart (döntést)|APHÓULD|APHELD|APHELD
outgrow|outgrew|outgrown|kinő|AUTGRÓU|AUTGRÚ|AUTGRÓUN
overeat|overate|overeaten|túleszi magát|ÓUVÖRÍT|ÓUVÖRET|ÓUVÖRÍTÖN
override|overrode|overridden|felülbírál|ÓUVÖRRÁJD|ÓUVÖRRÓUD|ÓUVÖRRIDÖN
oversee|oversaw|overseen|felügyel|ÓUVÖRSZÍ|ÓUVÖRSZÓ|ÓUVÖRSZÍN
remake|remade|remade|újra elkészít|RÍMÉJK|RÍMÉJD|RÍMÉJD
resell|resold|resold|továbbad, újra elad|RÍSZEL|RÍSZÓULD|RÍSZÓULD
rerun|reran|rerun|újra lefuttat|RÍRAN|RÍREN|RÍRAN
unbind|unbound|unbound|kiold|ANBÁJND|ANBAUND|ANBAUND
outdo|outdid|outdone|túltesz valakin|AUTDÚ|AUTDID|AUTDAN
outrun|outran|outrun|lefut, gyorsabb nála|AUTRAN|AUTREN|AUTRAN
outshine|outshone|outshone|túlragyog|AUTSÁJN|AUTSON|AUTSON
forsake|forsook|forsaken|elhagy, cserben hagy|FÖRSZÉJK|FÖRSZUK|FÖRSZÉJKÖN
partake|partook|partaken|részt vesz, részesül|PÁRTÉJK|PÁRTUK|PÁRTÉJKÖN
behold|beheld|beheld|megpillant (irodalmi)|BIHÓULD|BIHELD|BIHELD
beset|beset|beset|gyötör, körülvesz|BISZET|BISZET|BISZET
underlie|underlay|underlain|alapjául szolgál|ANDÖRLÁJ|ANDÖRLÉJ|ANDÖRLÉJN
lip-read|lip-read|lip-read|szájról olvas|LIPRÍD|LIPRED|LIPRED
input|input|input|bevisz (adatot)|INPUT|INPUT|INPUT
`;
const known = new Set(VERBS.map(v => v.v1));
export const RARE_VERBS = RAW.trim().split('\n').map(l => l.split('|')).filter(p => !known.has(p[0]))
    .map(([v1, v2, v3, hu, p1, p2, p3]) => ({ v1, v2, v3, hu, p1, p2, p3 }));
