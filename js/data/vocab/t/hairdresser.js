// hairdresser. Sor: angol | magyar | kiejtes | szint | emoji | peldamondat | ellentet
export const RAW = `
I'd like a haircut, please.|Hajvágást szeretnék.|ÁJD LÁJK E HERKAT PLÍZ|A2|💇|Hello, I'd like a haircut, please.
Just a trim, please.|Csak egy kis igazítást kérek.|DZSASZT E TRIM PLÍZ|B1|✂️|Not too short. Just a trim, please.
Not too short, please.|Ne túl rövidre, kérem.|NOT TÚ SÓRT PLÍZ|A2|📏|Not too short at the back, please.
Can I book an appointment?|Foglalhatok időpontot?|KEN ÁJ BUK EN EPOJNTMENT|A2|📅|Can I book an appointment for Friday?
I'd like to dye my hair.|Szeretném befesteni a hajam.|ÁJD LÁJK TU DÁJ MÁJ HER|B1|🎨|I'd like to dye my hair dark brown.
highlights|melír|HÁJLÁJTSZ|B1|✨|She's got blonde highlights.
fringe|frufru|FRINDZS|B1|💇‍♀️|Could you cut my fringe a bit shorter?
layers|lépcsőzés (hajban)|LÉJÖZ|B2|💇|I'd like some layers to add volume.
parting|választék|PÁRTING|B2|〰️|I have my parting on the left.
blow-dry|beszárítás|BLÓ DRÁJ|B1|💨|A cut and blow-dry, please.
shave|borotvál|SÉJV|A2|🪒|He shaves every morning.
beard trim|szakálligazítás|BÍRD TRIM|B1|🧔|I'd like a beard trim too.
Short at the sides, please.|Oldalt röviden, kérem.|SÓRT ET DZSE SZÁJDZ PLÍZ|B1|💈|Short at the sides and a bit longer on top.
How would you like it?|Hogy szeretné?|HAU VUD JÚ LÁJK IT|A2|❓|How would you like it today?
Could I see it at the back?|Megnézhetem hátul?|KUD ÁJ SZÍ IT ET DZSE BEK|B1|🪞|Could I see it at the back with the mirror?
wash and cut|mosás és vágás|VOS END KAT|A2|🚿|A wash and cut costs £25.
curly|göndör|KÖRLI|A2|🌀|She's got long curly hair.|straight
split ends|töredezett hajvég|SZPLIT ENDZ|B2|💔|I need a cut, I've got split ends.
hair dryer|hajszárító|HER DRÁJÖ|A2|💨|Can I borrow your hair dryer?
hair gel|hajzselé|HER DZSEL|B1|🧴|He uses too much hair gel.
It looks great, thank you.|Nagyon jól néz ki, köszönöm.|IT LUKSZ GRÉJT TENK JÚ|A2|😊|Wow, it looks great, thank you.
barber|férfifodrász, borbély|BÁRBÖ|B1|💈|I go to the barber once a month.
haircut|hajvágás|HERKAT|A2|💇|I need a haircut.
bob|bubifrizura|BOB|B2|💇|She had her hair cut into a bob.
perm|dauer|PÖRM|B2|🌀|My mum had a perm in the 80s.
dye|hajfesték, fest|DÁJ|B2|🎨|She dyed her hair red.
dandruff|korpa|DENDRAF|B2|❄️|This shampoo is good for dandruff.
ponytail|lófarok|PÓNITÉJL|B2|👱‍♀️|She wears her hair in a ponytail.
bald|kopasz|BÓLD|B2|👨‍🦲|He went bald in his thirties.
stylist|fodrász, stylist|SZTÁJLISZT|B2|💇|My stylist recommended a shorter cut.
balayage|balayage (festési technika)|BELÖJÁZS|C1|🎨|I'd like a balayage, please.
undercut|oldalt felnyírt frizura|ANDERKAT|C1|💈|He has an undercut.
keratin|keratin|KERÖTIN|C1|✨|She had a keratin treatment.
frizzy|göndör, szöszös|FRIZI|C1|🌀|Humidity makes my hair frizzy.
tousled|kócos|TAUZLD|C1|💇|He had tousled hair.
coiffure|frizura|KVÁFJÚR|C1|👸|She had an elaborate coiffure.
cowlick|forgó (hajban)|KAULIK|C1|🐄|He has a cowlick at the front.
lowlights|sötétebb tincsek|LÓLÁJTSZ|C1|🎨|She added some lowlights.
thinning|ritkuló|TINING|C1|👨‍🦲|His hair is thinning.
pomade|hajzselé, pomádé|PÖMÉJD|C1|💈|He styles his hair with pomade.
hair|haj|HER|A1|💇|long hair
cut|vág|KAT|A1|✂️|Cut my hair, please.
short|rövid|SÓRT|A1|📏|short hair
long|hosszú|LONG|A1|💁|long hair
wash|mos|VOS|A1|🚿|Wash my hair, please.
brown|barna|BRAUN|A1|🟤|brown hair
blonde|szőke|BLOND|A1|👱|blonde hair
comb|fésű|KÓM|A1|🪮|a small comb
mirror|tükör|MIRER|A1|🪞|Look in the mirror.
black|fekete|BLEK|A1|⚫|black hair
Can you make it a bit shorter?|Lehetne egy kicsit rövidebb?|KEN JU MÉJK IT Ö BIT SÓRTER|A2|✂️|Can you make it a bit shorter?
I'd like to keep the length.|Szeretném megtartani a hosszát.|ÁJD LÁJK TU KÍP DZÖ LENGTH|B1|📏|I'd like to keep the length.
Could you take a little off the top?|Levágnál egy kicsit felül?|KUD JU TÉJK Ö LITL OF DZÖ TOP|B1|💇|Could you take a little off the top?
I want a new look.|Új külsőt szeretnék.|ÁJ VONT Ö NJÚ LUK|A2|✨|I want a new look.
Do you have time today?|Van ma időpontja?|DU JU HEV TÁJM TUDÉJ|A2|📅|Do you have time today?
How much is a haircut?|Mennyibe kerül egy hajvágás?|HAU MACS IZ Ö HERKAT|A2|💲|How much is a haircut?
I'd like it layered.|Lépcsőzetesen szeretném.|ÁJD LÁJK IT LÉJERD|B2|💁|I'd like it layered at the front.
Just tidy it up, please.|Csak igazítsa meg, kérem.|DZSASZT TÁJDI IT AP PLÍZ|B1|🪮|Just tidy it up, please.
Can you thin it out?|Ritkítaná?|KEN JU THIN IT AUT|B2|✂️|My hair is so thick. Can you thin it out?
Please don't use any product.|Kérem, ne tegyen rá semmit.|PLÍZ DÓNT JÚZ ENI PRODAKT|B1|🚫|Please don't use any product.
roots|hajtő|RÚTSZ|B2|🌱|My roots are showing.
side parting|oldalválaszték|SZÁJD PÁRTING|B2|↔️|a side parting
quiff|bóbita (frizura)|KVIF|C1|💈|He has a quiff.
crew cut|katonásan rövid haj|KRÚ KAT|B2|🪖|a crew cut
clippers|hajvágógép|KLIPERZ|B1|💈|Use the clippers at the sides.
`;
