// Miért így? A(z) farm téma szavaihoz. Egy sor: angol szó|miért így|a példamondat magyarul|új angol példamondat, [benne a szó] (csak ha a szótár példája nem egész mondat).
export const LINES = `
rabbit|Házinyúl. A mezei „hare”.|A nővéremnek fehér nyula van.|My sister has a white [rabbit].
goat|Kiejtve „góut”.|A kecske szinte mindent megeszik.|The [goat] eats almost everything.
donkey|Többes száma „donkeys”.|A szamár felvitte a táskákat a dombra.|The [donkey] carried the bags up the hill.
fence|Igeként vív.|Magas kerítés veszi körül a kertet.|There's a high [fence] around the garden.
tractor|Latin: húz.|Traktort vezet.|He drives a [tractor].
harvest|Ige is, főnév is.|Jó volt az őszi termés.|The autumn [harvest] was good.
hay|Száraz fű állatnak. A szalma „straw”.|A tehenek szénát esznek.|The cows eat [hay].
greenhouse|Zöld, bár üvegből van.|Üvegházban termesztünk paradicsomot.|We grow tomatoes in a [greenhouse].
dairy farm|A „diary” napló!|Tejgazdaságuk van Walesben.|They have a [dairy farm] in Wales.
sow|Kiejtve „szóu”. „Szau”-nak ejtve koca.|Tavasszal vesd el a magot!|[Sow] the seeds in spring!
irrigation|Két r. Az „irritate” idegesít.|Öntözés kell a földnek.|The field needs [irrigation].
combine harvester|Combine: egyesít, arat és csépel is.|Új kombájnt vettek.|They bought a new [combine harvester].
orchard|A ch itt cs. Nem „orchid”!|Almáskertünk van.|We have an apple [orchard].
manure|Kiejtve „mönjúör”.|Tehéntrágyát használunk.|We use cow [manure].
free-range|Range: szabad mező.|Szabadtartású tojást veszek.|I buy [free-range] eggs.
silo|Kiejtve „szájlóu”.|Tele van a gabonasiló.|The grain [silo] is full.
rooster|Amerikai. Britül „cock”.|Reggel kukorékol a kakas.|The [rooster] crows in the morning.
lamb|A b néma: „lem”. Bárányhús is.|A kisbárány fehér.|The little [lamb] is white.
goose|Többes száma „geese”.|Fehér libánk van.|We have a white [goose].
turkey|Nagy T-vel Törökország.|Karácsonykor pulykát eszünk.|We have [turkey] for Christmas.
pigsty|Sty: ól. Átvitten nagy rendetlenség.|Olyan a szobád, mint a disznóól!|Your room is a [pigsty]!
calf|Az l néma: „káf”. Vádli is.|A tehénnek borja van.|The cow has a [calf].
graze|Horzsolás is.|A tehenek a mezőn legelnek.|Cows [graze] in the field.
herd|Ugyanúgy hangzik, mint a „heard”.|Tehéncsordát láttunk.|We saw a [herd] of cows.
henhouse|Hen: tyúk.|Éjjel csukd be a tyúkólat!|Close the [henhouse] at night!
corn|Angliában régen bármilyen gabona.|Grillezett kukoricát ettünk a kerti sütésen.
pick fruit|A „fruit” itt egyes szám.|Nyáron gyümölcsöt szedünk a kertben.
tractor driver|Drive és -er.|Traktoros.
farmhouse|A gazda háza.|Egy régi parasztházban laktunk.
wheat|Kiejtve „vít”.|Búzából készül a kenyér.
milk a cow|A „milk” igeként fej.|A nagymamám kézzel tudott tehenet fejni.
scarecrow|Scare: ijeszt, crow: varjú.|Madárijesztő áll a mező közepén.
muddy|Mud: sár.|Sáros a csizmád.|Your boots are [muddy].
organic farming|Organic: vegyszermentes.|A biogazdálkodás nem használ vegyszert.
fertiliser|Fertile: termékeny.|A túl sok műtrágya szennyezi a folyókat.
pasture|Kiejtve „pászcsör”.|A legelőn vannak a tehenek.
pitchfork|Fork: villa.|Vasvillát használt.
shear|Shear, sheared, shorn.|Tavasszal nyírják a juhokat.
duckling|A -ling: kicsi.|Sárga a kiskacsa.|The [duckling] is yellow.
piglet|A -let is kicsinyít. Malacka is ő.|Rózsaszín a kismalac.|The [piglet] is pink.
milking|Milk: fej.|Ötkor van a fejés.|[Milking] is at five.
shepherd|A ph itt nem f: „sepörd”.|A juhásznak kutyája van.|The [shepherd] has a dog.
beehive|Bee: méh.|Van egy méhkas a tanyán.|There is a [beehive] on the farm.
sheepdog|Sheep és dog.|Okos a juhászkutya.|The [sheepdog] is clever.
agribusiness|Agri- és business.|Agrárcégek uralják a környéket.
smallholding|Small, kicsi és hold, birtokol.|Kis gazdaságuk van, kecskékkel.
fallow|Pihen a föld.|Egy évig parlagon hagyták a földet.
abattoir|Francia. Egyszerűbben „slaughterhouse”.|Vágóhídra vitték a marhákat.
threshing|Thresh: csépel.|Régen kézzel csépeltek.
monoculture|Mono: egyetlen növény.|A monokultúra árt a talajnak.
agronomist|A második szótagon a hangsúly.|Agronómus adott tanácsot a gazdáknak.
hayloft|Loft: padlás.|A gyerekek a szénapadláson játszottak.
trough|A gh itt f: „trof”.|A disznók a vályúból ettek.
foal|Kiejtve „fóul”.|Csikó született.|There is a newborn [foal].
ram|Igeként nekiront.|Nagy szarva van a kosnak.|The [ram] has big horns.
bale|A „bail” óvadék ugyanígy hangzik.|Szalmabálákra ültünk.|We sat on [bales] of straw.
husbandry|A „husband” régen gazda volt.|Állattenyésztést tanul.|He studies animal [husbandry].
arable|Az elején a hangsúly.|Ez szántóföld.|This is [arable] land.
fodder|A „food” rokona.|Takarmány kell az állatoknak.|The animals need [fodder].
ewe|Ugyanúgy hangzik, mint a „you”.|Az anyajuhnak báránya van.|The [ewe] has a lamb.
gosling|Goose, liba és -ling.|Pihés a kisliba.|The [gosling] is fluffy.
furrow|Homlokon mély ránc.|Mély a barázda.|The [furrows] are deep.
scythe|A c néma: „szájd”, selypes d-vel.|Kaszával vágta a füvet.|He cut the grass with a [scythe].
sickle|Kicsi, kézben tartod.|Régen sarlóval arattak.|They used to harvest with a [sickle].
granary|Grain: gabona.|Ez régi magtár.|This is an old [granary].
sheep|A bárány „lamb”.|A juhok a mezőn vannak.
barn|Hosszú á.|A pajtában van a széna.
plough|Rímel arra: „now”.|Ősszel szántják a földeket.
livestock|Többes száma nincs.|Állatokat tartanak a tanyán.
flock|Igeként odasereglik.|A mezőn birkanyáj legel.|A [flock] of sheep is in the field.
yield|Igeként terem, enged.|Gyenge volt az idei termés.
`;
