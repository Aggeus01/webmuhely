// Rendhagyo igek: alapalak | multido | 3. alak | magyar jelentes | magyaros kiejtes (3 alak) | gyakorisag (1 = legfontosabb)
// Sajat osszeallitas es sajat magyar jelentesek/kiejtesek.
const RAW = `
be|was / were|been|lenni (van)|BÍ|VOZ / VÖ|BÍN|1
have|had|had|birtokol, van neki|HEV|HED|HED|1
do|did|done|csinál, tesz|DU|DID|DAN|1
go|went|gone|megy|GÓU|VENT|GON|1
get|got|got|kap, szerez, lesz|GET|GOT|GOT|1
make|made|made|készít, csinál|MÉJK|MÉJD|MÉJD|1
say|said|said|mond|SZÉJ|SZED|SZED|1
see|saw|seen|lát|SZÍ|SZÓ|SZÍN|1
come|came|come|jön|KAM|KÉJM|KAM|1
take|took|taken|vesz, visz|TÉJK|TUK|TÉJKÖN|1
know|knew|known|tud, ismer|NÓU|NYÚ|NÓUN|1
think|thought|thought|gondol|SZINK|SZÓT|SZÓT|1
give|gave|given|ad|GIV|GÉJV|GIVÖN|1
find|found|found|talál|FÁJND|FAUND|FAUND|1
tell|told|told|elmond, mesél|TEL|TÓULD|TÓULD|1
feel|felt|felt|érez|FÍL|FELT|FELT|1
leave|left|left|elhagy, elmegy|LÍV|LEFT|LEFT|1
put|put|put|tesz, rak|PUT|PUT|PUT|1
mean|meant|meant|jelent, gondol|MÍN|MENT|MENT|1
keep|kept|kept|megtart|KÍP|KEPT|KEPT|1
let|let|let|hagy, enged|LET|LET|LET|1
begin|began|begun|kezd, kezdődik|BIGIN|BIGEN|BIGAN|1
bring|brought|brought|hoz|BRING|BRÓT|BRÓT|1
write|wrote|written|ír|RÁJT|RÓUT|RITÖN|1
sit|sat|sat|ül|SZIT|SZET|SZET|1
stand|stood|stood|áll|SZTEND|SZTUD|SZTUD|1
hear|heard|heard|hall|HÍÖ|HŐD|HŐD|1
pay|paid|paid|fizet|PÉJ|PÉJD|PÉJD|1
meet|met|met|találkozik|MÍT|MET|MET|1
run|ran|run|fut|RAN|REN|RAN|1
buy|bought|bought|vásárol|BÁJ|BÓT|BÓT|1
eat|ate|eaten|eszik|ÍT|ET / ÉJT|ÍTÖN|1
drink|drank|drunk|iszik|DRINK|DRENK|DRANK|1
sleep|slept|slept|alszik|SZLÍP|SZLEPT|SZLEPT|1
speak|spoke|spoken|beszél|SZPÍK|SZPÓUK|SZPÓUKÖN|1
read|read|read|olvas|RÍD|RED|RED|1
lose|lost|lost|elveszít|LÚZ|LOSZT|LOSZT|1
send|sent|sent|küld|SZEND|SZENT|SZENT|1
spend|spent|spent|költ, (időt) tölt|SZPEND|SZPENT|SZPENT|1
build|built|built|épít|BILD|BILT|BILT|2
understand|understood|understood|megért|ANDÖSZTEND|ANDÖSZTUD|ANDÖSZTUD|1
teach|taught|taught|tanít|TÍCS|TÓT|TÓT|1
catch|caught|caught|elkap|KECS|KÓT|KÓT|2
choose|chose|chosen|választ|CSÚZ|CSÓUZ|CSÓUZÖN|1
drive|drove|driven|vezet (autót)|DRÁJV|DRÓUV|DRIVÖN|1
fly|flew|flown|repül|FLÁJ|FLÚ|FLÓUN|1
forget|forgot|forgotten|elfelejt|FÖGET|FÖGOT|FÖGOTÖN|1
grow|grew|grown|nő, termeszt|GRÓU|GRÚ|GRÓUN|2
hold|held|held|tart, fog|HÓULD|HELD|HELD|2
lend|lent|lent|kölcsönad|LEND|LENT|LENT|2
sell|sold|sold|elad|SZEL|SZÓULD|SZÓULD|1
show|showed|shown|mutat|SÓU|SÓUD|SÓUN|1
sing|sang|sung|énekel|SZING|SZENG|SZANG|2
swim|swam|swum|úszik|SZVIM|SZVEM|SZVAM|2
wear|wore|worn|visel (ruhát)|VEÖ|VÓ|VÓN|1
win|won|won|nyer|VIN|VAN|VAN|1
break|broke|broken|eltör|BRÉJK|BRÓUK|BRÓUKÖN|1
fall|fell|fallen|esik, leesik|FÓL|FEL|FÓLÖN|1
cut|cut|cut|vág|KAT|KAT|KAT|2
cost|cost|cost|kerül valamibe|KOSZT|KOSZT|KOSZT|1
hurt|hurt|hurt|megsért, fáj|HŐT|HŐT|HŐT|2
hit|hit|hit|üt|HIT|HIT|HIT|2
shut|shut|shut|becsuk|SAT|SAT|SAT|2
set|set|set|beállít, (nap) lenyugszik|SZET|SZET|SZET|2
become|became|become|válik valamivé|BIKAM|BIKÉJM|BIKAM|1
feed|fed|fed|etet|FÍD|FED|FED|2
fight|fought|fought|harcol, verekszik|FÁJT|FÓT|FÓT|2
forgive|forgave|forgiven|megbocsát|FÖGIV|FÖGÉJV|FÖGIVÖN|2
freeze|froze|frozen|fagy, lefagyaszt|FRÍZ|FRÓUZ|FRÓUZÖN|2
hide|hid|hidden|elrejt, elbújik|HÁJD|HID|HIDÖN|2
lead|led|led|vezet (irányít)|LÍD|LED|LED|2
lie|lay|lain|fekszik|LÁJ|LÉJ|LÉJN|2
lay|laid|laid|lefektet, megterít|LÉJ|LÉJD|LÉJD|3
light|lit|lit|meggyújt|LÁJT|LIT|LIT|3
ride|rode|ridden|lovagol, (biciklit) hajt|RÁJD|RÓUD|RIDÖN|2
ring|rang|rung|cseng, felhív|RING|RENG|RANG|2
rise|rose|risen|emelkedik, felkel (nap)|RÁJZ|RÓUZ|RIZÖN|2
shake|shook|shaken|ráz|SÉJK|SUK|SÉJKÖN|3
shine|shone|shone|ragyog, süt (nap)|SÁJN|SON|SON|3
shoot|shot|shot|lő|SÚT|SOT|SOT|3
steal|stole|stolen|lop|SZTÍL|SZTÓUL|SZTÓULÖN|2
stick|stuck|stuck|ragaszt, beragad|SZTIK|SZTAK|SZTAK|3
strike|struck|struck|üt, sztrájkol|SZTRÁJK|SZTRAK|SZTRAK|3
swear|swore|sworn|esküszik, káromkodik|SZVEÖ|SZVÓ|SZVÓN|3
sweep|swept|swept|söpör|SZVÍP|SZVEPT|SZVEPT|3
tear|tore|torn|elszakít|TEÖ|TÓ|TÓN|3
throw|threw|thrown|dob|SZRÓU|SZRÚ|SZRÓUN|2
wake|woke|woken|felébred, felébreszt|VÉJK|VÓUK|VÓUKÖN|2
beat|beat|beaten|legyőz, megver|BÍT|BÍT|BÍTÖN|2
bite|bit|bitten|harap|BÁJT|BIT|BITÖN|3
blow|blew|blown|fúj|BLÓU|BLÚ|BLÓUN|3
burn|burnt / burned|burnt / burned|ég, éget|BŐN|BŐNT / BŐND|BŐNT / BŐND|3
dig|dug|dug|ás|DIG|DAG|DAG|3
draw|drew|drawn|rajzol, húz|DRÓ|DRÚ|DRÓN|2
dream|dreamt / dreamed|dreamt / dreamed|álmodik|DRÍM|DREMT / DRÍMD|DREMT / DRÍMD|2
hang|hung|hung|akaszt, lóg|HENG|HANG|HANG|3
kneel|knelt|knelt|letérdel|NÍL|NELT|NELT|3
learn|learnt / learned|learnt / learned|tanul|LŐN|LŐNT / LŐND|LŐNT / LŐND|1
lean|leant / leaned|leant / leaned|támaszkodik|LÍN|LENT / LÍND|LENT / LÍND|3
smell|smelt / smelled|smelt / smelled|szagol, illata van|SZMEL|SZMELT / SZMELD|SZMELT / SZMELD|3
spell|spelt / spelled|spelt / spelled|betűz|SZPEL|SZPELT / SZPELD|SZPELT / SZPELD|2
spill|spilt / spilled|spilt / spilled|kiönt|SZPIL|SZPILT / SZPILD|SZPILT / SZPILD|3
bend|bent|bent|hajlik, hajlít|BEND|BENT|BENT|3
bet|bet|bet|fogad (pénzben)|BET|BET|BET|3
bleed|bled|bled|vérzik|BLÍD|BLED|BLED|3
breed|bred|bred|tenyészt|BRÍD|BRED|BRED|3
broadcast|broadcast|broadcast|sugároz, közvetít|BRÓDKÁSZT|BRÓDKÁSZT|BRÓDKÁSZT|3
burst|burst|burst|kipukkad, kitör|BŐSZT|BŐSZT|BŐSZT|3
creep|crept|crept|kúszik, lopakodik|KRÍP|KREPT|KREPT|3
deal|dealt|dealt|foglalkozik, kezel|DÍL|DELT|DELT|2
flee|fled|fled|menekül|FLÍ|FLED|FLED|3
forbid|forbade|forbidden|megtilt|FÖBID|FÖBÉJD|FÖBIDÖN|3
quit|quit|quit|abbahagy, kilép|KVIT|KVIT|KVIT|3
seek|sought|sought|keres|SZÍK|SZÓT|SZÓT|3
shrink|shrank|shrunk|összemegy|SRINK|SRENK|SRANK|3
sink|sank|sunk|elsüllyed|SZINK|SZENK|SZANK|3
slide|slid|slid|csúszik|SZLÁJD|SZLID|SZLID|3
split|split|split|feloszt, szétválik|SZPLIT|SZPLIT|SZPLIT|3
spread|spread|spread|terjed, kiterít|SZPRED|SZPRED|SZPRED|3
spring|sprang|sprung|ugrik|SZPRING|SZPRENG|SZPRANG|3
sting|stung|stung|megcsíp (rovar)|SZTING|SZTANG|SZTANG|3
stink|stank|stunk|bűzlik|SZTINK|SZTENK|SZTANK|3
swing|swung|swung|leng, hintázik|SZVING|SZVANG|SZVANG|3
upset|upset|upset|felzaklat|APSZET|APSZET|APSZET|3
weep|wept|wept|sír|VÍP|VEPT|VEPT|3
wind|wound|wound|teker, felhúz (órát)|VÁJND|VAUND|VAUND|3
arise|arose|arisen|felmerül, keletkezik|ÖRÁJZ|ÖRÓUZ|ÖRIZÖN|3
awake|awoke|awoken|felébred|ÖVÉJK|ÖVÓUK|ÖVÓUKÖN|3
bear|bore|born / borne|elvisel, szül|BEÖ|BÓ|BÓN|3
bind|bound|bound|köt, összeköt|BÁJND|BAUND|BAUND|3
cling|clung|clung|ragaszkodik, kapaszkodik|KLING|KLANG|KLANG|3
grind|ground|ground|őröl, darál|GRÁJND|GRAUND|GRAUND|3
leap|leapt / leaped|leapt / leaped|ugrik, szökken|LÍP|LEPT / LÍPT|LEPT / LÍPT|3
mistake|mistook|mistaken|összetéveszt|MISZTÉJK|MISZTUK|MISZTÉJKÖN|3
overcome|overcame|overcome|leküzd|ÓUVÖKAM|ÓUVÖKÉJM|ÓUVÖKAM|3
withdraw|withdrew|withdrawn|visszavon, (pénzt) felvesz|VIDDRÓ|VIDDRÚ|VIDDRÓN|3
can|could|(been able to)|tud, képes (módbeli ige)|KEN|KUD|(BÍN ÉJBL TU)|1
`;

export const VERBS = RAW.trim().split('\n').map(l => {
    const [v1, v2, v3, hu, p1, p2, p3, f] = l.split('|');
    return { v1, v2, v3, hu, p1, p2, p3, freq: Number(f) || 3 };
});

export const FREQ_NAMES = { 1: 'Alap (a legfontosabbak)', 2: 'Gyakori', 3: 'Haladó' };
