// supermarket. Sor: angol | magyar | kiejtes | szint | emoji | peldamondat | ellentet
export const RAW = `
trolley|bevásárlókocsi|TROLI|A2|🛒|Get a trolley, we need a lot.
basket|bevásárlókosár|BÁSZKIT|A1|🧺|I only need a basket.
aisle|sor (polcok között)|ÁJL|B1|🛒|The rice is in aisle five.
Which aisle is the coffee in?|Melyik sorban van a kávé?|VICS ÁJL IZ DZSE KOFI IN|B1|☕|Excuse me, which aisle is the coffee in?
checkout|pénztár|CSEKAUT|A2|🧾|There's a long queue at the checkout.
self-checkout|önkiszolgáló kassza|SZELF CSEKAUT|B1|🤖|I always use the self-checkout.
dairy products|tejtermékek|DERI PRODAKTSZ|B1|🥛|Dairy products are at the back.
frozen food|mirelit|FRÓZN FÚD|A2|🧊|Frozen food is in the freezers on the left.
fresh produce|friss zöldség-gyümölcs|FRES PRODJÚSZ|B2|🥬|The fresh produce is near the entrance.
bakery section|pékáru részleg|BÉJKÖRI SZEKSN|A2|🥖|The bakery section smells wonderful.
best before date|minőségmegőrzési idő|BESZT BIFÓR DÉJT|B1|📅|Check the best before date.
special offer|akció|SZPESL OFÖ|A2|🏷️|Pasta is on special offer this week.
own brand|saját márka|ÓN BREND|B1|🏪|Own brand products are cheaper.
Do you need a bag?|Kér zacskót?|DU JÚ NÍD E BEG|A1|🛍️|Do you need a bag? It's 10p.
Have you got a loyalty card?|Van törzsvásárlói kártyája?|HEV JÚ GOT E LOJÖLTI KÁRD|B1|💳|Have you got a loyalty card?
Can I pay by card?|Fizethetek kártyával?|KEN ÁJ PÉJ BÁJ KÁRD|A1|💳|Can I pay by card?
shopping list|bevásárlólista|SOPING LISZT|A1|📝|Don't forget the shopping list.
weigh the vegetables|lemérni a zöldséget|VÉJ DZSE VEDZSTÖBLZ|B1|⚖️|You have to weigh the vegetables first.
checkout assistant|pénztáros|CSEKAUT ESZISZTÖNT|B1|👩‍💼|The checkout assistant was very friendly.
receipt|blokk, nyugta|RISZÍT|A2|🧾|Keep the receipt.
It's out of stock.|Elfogyott.|ITSZ AUT OV SZTOK|B1|🚫|Sorry, it's out of stock.
deli counter|csemegepult|DELI KAUNTÖ|B2|🧀|Ask for sliced ham at the deli counter.
cashier|pénztáros|KESÍR|B1|💁|The cashier was very friendly.
queue|sor, sorban áll|KJÚ|B1|🧍|The queue was very long.
frozen|fagyasztott|FRÓZÖN|B1|🧊|Frozen food is at the back.
shelf|polc|SELF|B1|🗄️|The bread is on the top shelf.
bakery|pékáru részleg|BÉJKÖRI|B1|🥖|The bakery is next to the entrance.
dairy|tejtermék|DERI|B1|🥛|Milk and cheese are in the dairy aisle.
bread|kenyér|BRED|A2|🍞|Can you get some bread?
milk|tej|MILK|A2|🥛|We need milk.
bag|szatyor|BEG|A2|🛍️|Do you need a bag?
till|kassza|TIL|A2|🧾|Pay at the till.
cheap|olcsó|CSÍP|A2|💲|This shop is cheap.
loyalty card|törzsvásárlói kártya|LOJÖLTI KÁRD|B2|💳|Do you have a loyalty-card?
own-brand|saját márkás|ÓN BREND|B2|🏷️|Own-brand products are cheaper.
best-before|minőségét megőrzi|BESZT BIFÓR|B2|📅|Check the best-before date.
deli|csemegepult|DELI|B2|🧀|Ask for ham at the deli counter.
multipack|gyűjtőcsomag|MALTIPEK|B2|📦|a multipack of crisps
bulk|nagy tétel|BALK|B2|📦|Buying in bulk is cheaper.
groceries|élelmiszer, bevásárolnivaló|GRÓSZERIZ|B2|🛒|I get my groceries delivered.
markdown|leárazás|MÁRKDAUN|B2|🏷️|Look for markdowns at the end of the day.
greengrocery|zöldségrészleg|GRÍNGRÓSZÖRI|B2|🥬|The greengrocery section is on the left.
barcode|vonalkód|BÁRKÓD|B2|📊|Scan the barcode.
loss leader|veszteséges csalitermék|LOSZ LÍDER|C1|🏷️|Milk is often a loss leader.
shrinkage|leltárhiány|SRINKIDZS|C1|📉|Shoplifting causes shrinkage.
reduced to clear|kiárusítva|RIDJÚSZT TU KLÍR|C1|🏷️|These are reduced to clear.
point of sale|értékesítési pont|POJNT OV SZÉJL|C1|💳|point of sale displays
shoplifting|bolti lopás|SOPLIFTING|C1|🚨|Shoplifting is on the rise.
stockroom|raktár|SZTOKRÚM|C1|📦|I'll check the stockroom.
price tag|árcédula|PRÁJSZ TEG|C1|🏷️|There's no price tag on this.
checkout queue|pénztári sor|CSEKAUT KJÚ|C1|🧍|The checkout queue was huge.
perishables|romlandó áru|PERISÖBLZ|C1|🥬|Keep perishables in the fridge.
non-perishable|tartós (élelmiszer)|NON PERISÖBL|C1|🥫|Donate non-perishable food.
till receipt|blokk|TIL RISZÍT|C1|🧾|Keep your till receipt.
stocktake|leltár|SZTOKTÉJK|C1|📋|The shop is closed for stocktake.
shelf-stacker|árufeltöltő|SELF SZTEKER|C1|📦|He works as a shelf-stacker.
reshelve|visszapakol|RÍSELV|C1|🔄|Please reshelve the items.
eggs|tojás|EGZ|A1|🥚|a box of eggs
apples|alma|EPLZ|A1|🍎|a kilo of apples
cheese|sajt|CSÍZ|A1|🧀|some cheese
rice|rizs|RÁJSZ|A1|🍚|a bag of rice
water|víz|VÓTER|A1|💧|a bottle of water
juice|gyümölcslé|DZSÚSZ|A1|🧃|orange juice
fruit|gyümölcs|FRÚT|A1|🍎|fresh fruit
`;
