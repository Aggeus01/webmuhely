// Etelek, gyumolcs, zoldseg. Sor: angol | magyar | kiejtes | szint | emoji | peldamondat | ellentet
export const RAW = `
food|étel, élelmiszer|FÚD|A1|🍽️|The food in this restaurant is great.
bread|kenyér|BRED|A1|🍞|I buy fresh bread every morning.
butter|vaj|BATER|A1|🧈|Put some butter on your bread.
cheese|sajt|CSÍZ|A1|🧀|I'd like a cheese sandwich, please.
egg|tojás|EG|A1|🥚|I have two eggs for breakfast.
milk|tej|MILK|A1|🥛|Do you take milk in your coffee?
meat|hús|MÍT|A1|🥩|My brother doesn't eat meat.
chicken|csirkehús|CSIKIN|A1|🍗|We had chicken and rice for lunch.
fish|hal (étel)|FIS|A1|🐟|Fish is healthy food.
rice|rizs|RÁJSZ|A1|🍚|Rice is very popular in Asia.
pasta|tészta|PESZTÖ|A1|🍝|The children love pasta with tomato sauce.
soup|leves|SZÚP|A1|🍲|This soup is too hot.
salad|saláta (étel)|SZELED|A1|🥗|I'll have a green salad.
sandwich|szendvics|SZENDVICS|A1|🥪|I take a sandwich to school.
pizza|pizza|PÍCÖ|A1|🍕|Let's order a pizza tonight.
cake|torta, sütemény|KÉJK|A1|🍰|Mum made a chocolate cake for my birthday.
chocolate|csokoládé|CSOKLET|A1|🍫|Chocolate is my favourite sweet.
ice cream|fagylalt|ÁJSZ KRÍM|A1|🍦|Two ice creams, please!
sugar|cukor|SUGER|A1|🍬|No sugar in my tea, thanks.
salt|só|SZÓLT|A1|🧂|Can you pass the salt?
fruit|gyümölcs|FRÚT|A1|🍇|You should eat more fruit.
apple|alma|EPL|A1|🍎|An apple a day keeps the doctor away.
banana|banán|BÖNÁNÖ|A1|🍌|Monkeys love bananas.
orange|narancs|ORINDZS|A1|🍊|I drink orange juice every morning.
lemon|citrom|LEMÖN|A1|🍋|Tea with lemon is good when you are ill.
strawberry|eper|SZTRÓBERI|A1|🍓|Strawberries are red and sweet.
grape|szőlő|GRÉJP|A2|🍇|We picked grapes in the vineyard.
pear|körte|PER|A2|🍐|This pear is very juicy.
peach|őszibarack|PÍCS|A2|🍑|Peaches grow well in Hungary.
cherry|cseresznye|CSERI|A2|🍒|There is a cherry tree in our garden.
watermelon|görögdinnye|VÓTERMELÖN|A2|🍉|Watermelon is perfect on a hot day.
vegetable|zöldség|VEDZSTÖBL|A1|🥦|Eat your vegetables!
potato|burgonya, krumpli|POTÉJTÓU|A1|🥔|We need a kilo of potatoes.
tomato|paradicsom|TOMÁTÓU|A1|🍅|Cut the tomatoes into small pieces.
carrot|sárgarépa|KERÖT|A1|🥕|Rabbits like carrots.
onion|hagyma|ANJÖN|A2|🧅|Onions make me cry.
garlic|fokhagyma|GÁRLIK|A2|🧄|This sauce has a lot of garlic in it.
pepper|paprika, bors|PEPER|A2|🫑|Hungarian food often has red pepper in it.
cucumber|uborka|KJÚKAMBER|A2|🥒|I put cucumber in my salad.
cabbage|káposzta|KEBIDZS|A2|🥬|Stuffed cabbage is a Hungarian dish.
mushroom|gomba|MASRÚM|A2|🍄|Do you want mushrooms on your pizza?
bean|bab|BÍN|A2|🫘|Bean soup is very filling.
corn|kukorica|KÓRN|A2|🌽|We had grilled corn at the festival.
nut|dió, mogyoró|NAT|A2|🥜|Some people are allergic to nuts.
biscuit|keksz|BISZKIT|A2|🍪|Would you like a biscuit with your tea?
honey|méz|HANI|A2|🍯|I put honey in my tea.
jam|lekvár|DZSEM|A2|🍓|Apricot jam is my favourite.
sausage|kolbász, virsli|SZOSZIDZS|A2|🌭|We grilled sausages in the garden.
ham|sonka|HEM|A2|🥓|A ham and cheese sandwich, please.
beef|marhahús|BÍF|A2|🥩|Goulash is made with beef.
pork|sertéshús|PÓRK|A2|🍖|Pork is very common in Hungarian cooking.
flour|liszt|FLAUER|A2|🌾|You need flour, eggs and milk for pancakes.
oil|olaj|OJL|A2|🫒|Fry the onions in a little oil.
snack|nassolnivaló, harapnivaló|SZNEK|A2|🍿|I always have a snack after school.
breakfast|reggeli|BREKFESZT|A1|🍳|What do you usually have for breakfast?
lunch|ebéd|LANCS|A1|🍱|We have lunch at one o'clock.
dinner|vacsora|DINER|A1|🍽️|Dinner is ready!
meal|étkezés, fogás|MÍL|A2|🍽️|Breakfast is the most important meal of the day.
hungry|éhes|HANGRI|A1|😋|I'm hungry. Let's eat something.|full
thirsty|szomjas|SZÖRSZTI|A1|🥤|It's hot and I'm really thirsty.
delicious|finom, ízletes|DILISÖSZ|A2|😋|This cake is delicious!|disgusting
sweet|édes|SZVÍT|A1|🍬|This tea is too sweet.|bitter
sour|savanyú|SZAUER|A2|🍋|Lemons are sour.|sweet
spicy|csípős, fűszeres|SZPÁJSZI|A2|🌶️|I don't like spicy food.|mild
fresh|friss|FRES|A2|🥖|This bread is fresh from the oven.|stale
ingredient|hozzávaló|INGRÍDIENT|B1|🧾|What are the ingredients of this cake?
vitamin|vitamin|VITÖMIN|B1|💊|Oranges are full of vitamin C.
protein|fehérje|PRÓUTÍN|B1|🍗|Meat and beans contain a lot of protein.
fat|zsír|FET|B1|🥓|This food is high in fat.
cereal|gabonapehely; gabona|SZÍRIÖL|B1|🥣|I have cereal with milk for breakfast.
dairy|tejtermék|DERI|B1|🧀|She doesn't eat dairy products.
seafood|tenger gyümölcsei|SZÍFÚD|B1|🦐|This restaurant is famous for its seafood.
lamb|bárányhús|LEM|B1|🍖|Roast lamb is popular at Easter.
turkey|pulyka|TÖRKI|B1|🦃|Americans eat turkey at Thanksgiving.
salmon|lazac|SZEMÖN|B1|🐟|Grilled salmon with vegetables, please.
tuna|tonhal|TJÚNÖ|B1|🐟|I'll have a tuna salad.
pastry|péksütemény; tészta|PÉJSZTRI|B1|🥐|French pastries are delicious.
pancake|palacsinta|PENKÉJK|B1|🥞|We make pancakes on Sundays.
noodles|tészta (hosszú, ázsiai)|NÚDLZ|B1|🍜|Chinese noodles with chicken.
lettuce|fejes saláta|LETISZ|B1|🥬|Wash the lettuce before you use it.
spinach|spenót|SZPINICS|B1|🥬|Spinach is full of iron.
pumpkin|tök|PAMPKIN|B1|🎃|Pumpkin soup is perfect in autumn.
apricot|sárgabarack|ÉJPRIKOT|B1|🍑|Hungarian apricot brandy is famous.
plum|szilva|PLAM|B1|🫐|My grandma makes plum jam.
raspberry|málna|RÁZBERI|B1|🍓|Raspberries grow in our garden.
pineapple|ananász|PÁJNEPL|B1|🍍|Do you like pineapple on pizza?
coconut|kókuszdió|KÓUKÖNAT|B1|🥥|Coconut milk is used in Thai food.
herb|fűszernövény|HÖRB|B1|🌿|Add some fresh herbs to the soup.
spice|fűszer|SZPÁJSZ|B1|🌶️|Paprika is an important Hungarian spice.
sauce|mártás, szósz|SZÓSZ|B1|🥫|Pasta with tomato sauce.
vinegar|ecet|VINIGER|B1|🫙|Put some oil and vinegar on the salad.
crisps|chips|KRISZPSZ|B1|🥔|A packet of crisps, please.
portion|adag|PÓRSÖN|B1|🍽️|The portions here are huge.
slice|szelet|SZLÁJSZ|B1|🍕|Can I have a slice of pizza?
raw|nyers|RÓ|B1|🥩|Don't eat raw chicken.|cooked
ripe|érett|RÁJP|B1|🍌|These bananas aren't ripe yet.
frozen|fagyasztott|FRÓUZN|B1|🧊|We bought frozen vegetables.|fresh
tasty|ízletes|TÉJSZTI|B1|😋|That was a really tasty meal.|tasteless
salty|sós|SZÓLTI|B1|🧂|The soup is too salty.
bitter|keserű|BITER|B1|☕|Dark chocolate is a bit bitter.|sweet
disgusting|undorító|DISZGASZTING|B1|🤮|This coffee is disgusting!|delicious
cuisine|konyha (főzési stílus)|KVIZÍN|B2|🍝|I love Italian cuisine.
appetite|étvágy|EPÖTÁJT|B2|🍽️|I've lost my appetite.
nutritious|tápláló|NJÚTRISÖSZ|B2|🥦|Vegetables are very nutritious.
nutrition|táplálkozás|NJÚTRISÖN|B2|🍎|Good nutrition is important for children.
calorie|kalória|KELÖRI|B2|🔢|This cake has 500 calories.
organic|bio, organikus|ÓRGENIK|B2|🌱|We only buy organic vegetables.
processed food|feldolgozott élelmiszer|PRÓUSZESZT FÚD|B2|🥫|Processed food is often unhealthy.
additive|adalékanyag|EDITIV|B2|🧪|This juice contains no additives.
vegan|vegán|VÍGÖN|B2|🌱|She's been vegan for two years.
gluten-free|gluténmentes|GLÚTN FRÍ|B2|🍞|Do you have any gluten-free bread?
craving|sóvárgás (étel után)|KRÉJVING|B2|🍫|I have a craving for chocolate.
starving|éhen hal (nagyon éhes)|SZTÁRVING|B2|😫|I'm starving! What's for dinner?
mouth-watering|ínycsiklandó|MAUSZ VÓTERING|B2|🤤|The cakes looked mouth-watering.
bland|ízetlen|BLEND|B2|😐|The soup was rather bland.|spicy
greasy|zsíros, olajos|GRÍSZI|B2|🍟|I don't like greasy chips.
stale|állott (kenyér)|SZTÉJL|B2|🍞|The bread is stale.|fresh
rotten|rothadt|ROTN|B2|🍎|There's a rotten apple in the bag.
crunchy|ropogós|KRANCSI|B2|🥕|I love crunchy vegetables.|soggy
juicy|lédús, szaftos|DZSÚSZI|B2|🍑|The steak was tender and juicy.
tender|puha (hús)|TENDER|B2|🥩|The meat was very tender.|tough
creamy|krémes|KRÍMI|B2|🍦|A creamy mushroom sauce.
savoury|sós, nem édes|SZÉJVÖRI|B2|🧀|I prefer savoury snacks to sweets.|sweet
crumb|morzsa|KRAM|B2|🍞|There are crumbs all over the table.
loaf|vekni, cipó|LÓUF|B2|🍞|A loaf of bread, please.
pickle|savanyúság|PIKL|B2|🥒|Hungarian pickles are delicious.
seasoning|fűszerezés|SZÍZNING|B2|🧂|Add seasoning to taste.
staple food|alapélelmiszer|SZTÉJPL FÚD|B2|🍚|Rice is the staple food in Asia.
binge|zabál (túlzásba visz)|BINDZS|B2|🍕|I binged on pizza last night.
delicacy|ínyencség|DELIKÖSZI|C1|🦪|Snails are a delicacy in France.
gourmet|ínyenc|GURMÉJ|C1|🍷|A gourmet restaurant.
palate|ízlés (ételben)|PELIT|C1|👅|This wine will please every palate.
succulent|zamatos, lédús|SZAKJULÖNT|C1|🥩|A succulent roast chicken.
aromatic|illatos, aromás|ERÖMETIK|C1|🌿|Aromatic herbs like basil and thyme.
tangy|pikáns, savanykás|TENGI|C1|🍋|A tangy lemon sauce.
pungent|szúrós szagú, csípős|PANDZSÖNT|C1|🧄|The pungent smell of garlic.
palatable|élvezhető, ehető|PELÖTÖBL|C1|🍽️|The food was barely palatable.|unpalatable
indigestion|emésztési zavar|INDIDZSESCSÖN|C1|🤢|Spicy food gives me indigestion.
malnutrition|alultápláltság|MELNJÚTRISÖN|C1|🥣|Millions of children suffer from malnutrition.
obesity|elhízás|ÓUBÍSZITI|C1|⚖️|Obesity is a growing problem.
wholesome|egészséges, tápláló|HÓULSZÖM|C1|🥗|Wholesome home-made food.
fortified|dúsított|FÓRTIFÁJD|C1|🥛|Fortified breakfast cereals contain extra vitamins.
perishable|romlandó|PERISÖBL|C1|🥬|Keep perishable food in the fridge.
shelf life|eltarthatóság|SELF LÁJF|C1|📅|Fresh bread has a short shelf life.
famine|éhínség|FEMIN|C1|🏜️|The famine killed thousands.
abstain|tartózkodik (valamitől)|ÖBSZTÉJN|C1|🚫|He abstains from alcohol.
indulge|kényezteti magát|INDALDZS|C1|🍰|I indulged in a huge slice of cake.
devour|felfal|DIVAUER|C1|🍔|The kids devoured the pizza.
nibble|rágcsál, csipeget|NIBL|C1|🐭|She nibbled on a biscuit.
feast|lakoma|FÍSZT|C1|🍗|They prepared a feast for the wedding.
morsel|falat|MÓRSZL|C1|🍞|He didn't eat a morsel.
condiment|ízesítő (ketchup, mustár)|KONDIMENT|C1|🧴|Ketchup and mustard are condiments.
yoghurt|joghurt|JOGERT|A2|🥛|I eat yoghurt with honey.
cream|tejszín|KRÍM|A2|🥛|Strawberries and cream.
sour cream|tejföl|SZAUER KRÍM|B1|🥣|Hungarian dishes often have sour cream.
cottage cheese|túró|KOTIDZS CSÍZ|B1|🧀|Túrós csusza is pasta with cottage cheese.
roll|zsemle|RÓUL|A2|🥯|I bought six rolls.
croissant|kifli, croissant|KRVÁSZON|A2|🥐|A coffee and a croissant, please.
dumpling|galuska, gombóc|DAMPLING|B1|🥟|Chicken paprika with dumplings.
stew|ragu, pörkölt|SZTJÚ|B1|🍲|Beef stew with potatoes.
goulash|gulyás|GÚLES|A2|🍲|Goulash is a Hungarian soup.
steak|steak, hússzelet|SZTÉJK|A2|🥩|How would you like your steak?
burger|hamburger|BÖRGER|A1|🍔|A burger and chips.
chips|sült krumpli|CSIPSZ|A1|🍟|Fish and chips.
mashed potatoes|krumplipüré|MEST PÖTÉJTÓUZ|B1|🥔|Sausages with mashed potatoes.
olive|olajbogyó|OLIV|A2|🫒|Greek salad with olives.
avocado|avokádó|EVÖKÁDÓU|A2|🥑|Avocado on toast.
broccoli|brokkoli|BROKÖLI|A2|🥦|Steamed broccoli.
pea|borsó|PÍ|A2|🟢|Green peas.
lentils|lencse|LENTILZ|B1|🫘|Lentil soup on New Year's Day.
cauliflower|karfiol|KOLIFLAUER|B1|🥦|Cauliflower cheese.
aubergine|padlizsán|ÓBERZSÍN|B1|🍆|Grilled aubergine.
courgette|cukkini|KURZSET|B1|🥒|Courgette soup.
radish|retek|REDIS|B1|🔴|Radishes are crunchy.
celery|zeller|SZELÖRI|B1|🥬|Add some celery to the soup.
poppy seed|mák|POPI SZÍD|B2|⚫|Poppy seed cake is a Hungarian favourite.
walnut|dió|VÓLNAT|B1|🌰|Walnut cake.
almond|mandula|ÁMÖND|B1|🌰|Almond milk.
cinnamon|fahéj|SZINÖMÖN|B1|🍂|Apple pie with cinnamon.
paprika|pirospaprika (őrölt)|PEPRÍKÖ|A2|🌶️|Hungarian paprika is famous.
mustard|mustár|MASZTERD|B1|🌭|Sausage with mustard.
mayonnaise|majonéz|MÉJÖNÉJZ|B1|🥚|Chips with mayonnaise.
ketchup|ketchup|KECSAP|A2|🍅|Do you want ketchup?
popcorn|pattogatott kukorica|POPKÓRN|A2|🍿|Popcorn at the cinema.
muffin|muffin|MAFIN|A2|🧁|A chocolate muffin.
doughnut|fánk|DÓUNAT|A2|🍩|A jam doughnut.
lemonade|limonádé|LEMÖNÉJD|A2|🍋|Homemade lemonade.
smoothie|turmix|SZMÚDZSI|B1|🥤|A banana smoothie.
asparagus|spárga|ÖSZPERÖGÖSZ|B1|🥬|green asparagus
artichoke|articsóka|ÁRTICSÓK|B2|🥬|grilled artichoke
beetroot|cékla|BÍTRÚT|B1|🟣|beetroot salad
leek|póréhagyma|LÍK|B1|🥬|leek soup
parsnip|paszternák|PÁRSZNIP|B2|🥕|roasted parsnips
turnip|tarlórépa|TÖRNIP|B2|🥔|a turnip
blackberry|szeder|BLEKBERI|A2|🫐|blackberry jam
blueberry|áfonya|BLÚBERI|A2|🫐|blueberry muffins
cranberry|vörös áfonya|KRENBERI|B1|🔴|cranberry juice
fig|füge|FIG|B1|🟣|fresh figs
gooseberry|egres|GÚZBERI|B2|🟢|gooseberry pie
grapefruit|grapefruit|GRÉJPFRÚT|A2|🍊|half a grapefruit
lime|lime|LÁJM|A2|🍋|a slice of lime
mango|mangó|MENGÓ|A2|🥭|a ripe mango
nectarine|nektarin|NEKTÖRÍN|B1|🍑|a juicy nectarine
papaya|papaja|PÖPÁJÖ|B1|🍈|papaya for breakfast
pomegranate|gránátalma|POMIGRENIT|B2|🔴|pomegranate seeds
rhubarb|rebarbara|RÚBÁRB|B2|🌿|rhubarb crumble
tangerine|mandarin|TENDZSÖRÍN|A2|🍊|a sweet tangerine
cashew|kesudió|KESÚ|B1|🥜|salted cashews
hazelnut|mogyoró|HÉJZLNAT|A2|🌰|hazelnut chocolate
pistachio|pisztácia|PISZTÁSIÓ|B1|🟢|pistachio ice cream
oats|zabpehely|ÓTSZ|A2|🥣|a bowl of oats
barley|árpa|BÁRLI|B2|🌾|barley soup
rye|rozs|RÁJ|B2|🍞|rye bread
quinoa|quinoa|KÍNVÁ|B2|🥗|quinoa salad
couscous|kuszkusz|KÚSZKÚSZ|B1|🍲|couscous with vegetables
waffle|gofri|VOFL|A2|🧇|a waffle with cream
bagel|bagel|BÉJGL|A2|🥯|a bagel with cream cheese
baguette|bagett|BEGET|A2|🥖|a fresh baguette
scone|pogácsa (angol)|SZKON|B1|🧁|scones with jam
brownie|brownie|BRAUNI|A2|🍫|a chocolate brownie
cheesecake|sajttorta|CSÍZKÉJK|A2|🍰|a slice of cheesecake
custard|vaníliasodó|KASZTERD|B1|🍮|apple pie and custard
marmalade|narancslekvár|MÁRMÖLÉJD|B1|🍊|toast and marmalade
gravy|szaft|GRÉJVI|B1|🍖|meat and gravy
risotto|rizottó|RIZOTÓ|B1|🍚|mushroom risotto
lasagne|lasagne|LÖZENJÖ|A2|🍝|a big lasagne
omelette|omlett|OMLÖT|A2|🍳|a cheese omelette
porridge|zabkása|PORIDZS|A2|🥣|hot porridge
granola|granola|GRÖNÓLÖ|B1|🥣|granola with yoghurt
mozzarella|mozzarella|MOCÖRELÖ|A2|🧀|tomato and mozzarella
salami|szalámi|SZÖLÁMI|A2|🍕|salami pizza
bacon|bacon|BÉJKÖN|A2|🥓|bacon and eggs
mince|darált hús|MINSZ|B1|🥩|500g of mince
venison|szarvashús|VENISZN|C1|🦌|venison stew
trout|pisztráng|TRAUT|B1|🐟|grilled trout
cod|tőkehal|KOD|B1|🐟|cod and chips
sardine|szardínia|SZÁRDÍN|B1|🐟|a tin of sardines
prawn|garnéla|PRÓN|B1|🦐|prawn cocktail
mussel|kékkagyló|MASZL|B2|🦪|mussels in wine
oyster|osztriga|OJSZTER|B2|🦪|fresh oysters
tofu|tofu|TÓFU|B1|🧈|fried tofu
hummus|humusz|HUMUSZ|B1|🥙|hummus and pitta
pesto|pesztó|PESZTÓ|B1|🌿|pasta with pesto
ginger|gyömbér|DZSINDZSER|B1|🫚|ginger tea
nutmeg|szerecsendió|NATMEG|B2|🌰|a pinch of nutmeg
oregano|oregánó|ORIGÁNÓ|B1|🌿|oregano on pizza
basil|bazsalikom|BEZL|B1|🌿|fresh basil
parsley|petrezselyem|PÁRSZLI|A2|🌿|chopped parsley
dill|kapor|DIL|B1|🌿|dill sauce
thyme|kakukkfű|TÁJM|B2|🌿|a sprig of thyme
rosemary|rozmaring|RÓZMERI|B2|🌿|lamb with rosemary
chives|metélőhagyma|CSÁJVZ|B2|🌿|cottage cheese with chives
coriander|koriander|KORIENDER|B2|🌿|fresh coriander
kale|fodros kel|KÉJL|B2|🥬|a kale smoothie
chickpeas|csicseriborsó|CSIKPÍZ|B1|🫘|a tin of chickpeas
lychee|licsi|LÁJCSÍ|C1|🍒|fresh lychees
roast beef|marhasült|RÓSZT BÍF|A2|🥩|roast beef and vegetables
Yorkshire pudding|yorkshire puding (sült tészta)|JORKSER PUDING|B2|🥧|roast beef with Yorkshire pudding
shepherd's pie|pásztorpite (darált hús, krumpli)|SEPÖRDZ PÁJ|B2|🥧|shepherd's pie for dinner
fish fingers|halrudacska|FIS FINGERZ|A2|🐟|fish fingers and chips
bangers and mash|kolbász krumplipürével|BENGERZ END MES|B2|🌭|bangers and mash in a pub
full English breakfast|angol reggeli|FUL INGLIS BREKFÖSZT|B1|🍳|a full English breakfast
beans on toast|bab pirítóson|BÍNZ ON TÓSZT|A2|🍞|beans on toast for lunch
jacket potato|héjában sült krumpli|DZSEKIT PÖTÉJTÓ|B1|🥔|a jacket potato with cheese
Sunday roast|vasárnapi sült|SZANDÉJ RÓSZT|B1|🍗|a traditional Sunday roast
curry|curry|KARI|A2|🍛|a hot curry
kebab|kebab|KIBEB|A2|🥙|a kebab after the party
burrito|burrito|BÖRÍTÓ|A2|🌯|a chicken burrito
taco|taco|TÁKÓ|A2|🌮|beef tacos
nachos|nachos|NÁCSÓZ|A2|🧀|nachos with cheese
sushi|szusi|SZÚSI|A2|🍣|sushi and green tea
ramen|ramen|RÁMEN|B1|🍜|a bowl of ramen
dim sum|dim sum (gombócok)|DIM SZAM|B2|🥟|dim sum in Hong Kong
spring roll|tavaszi tekercs|SZPRING RÓL|A2|🥢|vegetable spring rolls
paella|paella|PÁJELÖ|B1|🥘|seafood paella
tapas|tapas|TEPÖSZ|B1|🍢|tapas in Madrid
gazpacho|gazpacho (hideg leves)|GÖZPACSÓ|B2|🍅|cold gazpacho
carbonara|carbonara|KÁRBÖNÁRÖ|A2|🍝|spaghetti carbonara
bolognese|bolognai|BOLÖNÉJZ|A2|🍝|spaghetti bolognese
gnocchi|gnocchi (krumpligombóc)|NJOKI|B1|🥔|gnocchi with pesto
ravioli|ravioli|REVIÓLI|A2|🥟|cheese ravioli
focaccia|focaccia|FÖKECSÖ|B2|🍞|rosemary focaccia
bruschetta|bruschetta|BRUSZKETÖ|B2|🍅|tomato bruschetta
tiramisu|tiramisu|TIRÖMISZÚ|A2|🍰|homemade tiramisu
mousse|hab (desszert)|MÚSZ|B1|🍫|chocolate mousse
sorbet|sörbet|SZORBÉJ|B1|🍧|lemon sorbet
fudge|tejkaramella (puha)|FADZS|B2|🍬|homemade fudge
toffee|karamella (kemény)|TOFI|B1|🍬|sticky toffee pudding
marshmallow|pillecukor|MÁRSMELÓ|A2|🍡|toasted marshmallows
pretzel|perec|PRECL|A2|🥨|a salty pretzel
cupcake|muffin (díszes)|KAPKÉJK|A2|🧁|a pink cupcake
macaron|macaron|MEKÖRON|B1|🍪|French macarons
éclair|ekler|IKLER|B1|🥐|a chocolate éclair
strudel|rétes|SZTRÚDL|A2|🥧|apple strudel
crêpe|palacsinta (francia)|KREP|B1|🥞|a crêpe with Nutella
fritter|beignet, fánk (tésztás)|FRITER|C1|🍩|apple fritters
stuffed peppers|töltött paprika|SZTAFT PEPERZ|A2|🫑|stuffed peppers with tomato sauce
cabbage rolls|töltött káposzta|KEBIDZS RÓLZ|B1|🥬|cabbage rolls for Christmas
fisherman's soup|halászlé|FISERMÖNZ SZÚP|B1|🍲|spicy fisherman's soup
chicken paprikash|paprikás csirke|CSIKIN PEPRIKES|A2|🍗|chicken paprikash with dumplings
chimney cake|kürtőskalács|CSIMNI KÉJK|A2|🥐|a warm chimney cake
poppy seed roll|mákos bejgli|POPI SZÍD RÓL|B1|🥮|poppy seed roll at Christmas
cottage cheese dumplings|túrógombóc|KOTIDZS CSÍZ DAMPLINGZ|B1|🥟|cottage cheese dumplings
layered potatoes|rakott krumpli|LÉJERD PÖTÉJTÓZ|B1|🥔|layered potatoes with sausage
fried chicken|rántott csirke|FRÁJD CSIKIN|A2|🍗|fried chicken and chips
roast pork|sertéssült|RÓSZT PORK|A2|🐖|roast pork with cabbage
meatballs|húsgombóc|MÍTBÓLZ|A2|🍝|Swedish meatballs
schnitzel|rántott hús|SNICL|A2|🥩|schnitzel and potato salad
coleslaw|káposztasaláta|KÓLSZLÓ|B1|🥗|burgers with coleslaw
gherkin|csemegeuborka|GÖRKIN|B1|🥒|a pickled gherkin
pickles|savanyúság|PIKLZ|A2|🥒|a jar of pickles
sauerkraut|savanyú káposzta|SZAUERKRAUT|B1|🥬|sausages and sauerkraut
horseradish|torma|HORSZREDIS|B1|🌶️|ham with horseradish
whipped cream|tejszínhab|VIPT KRÍM|A2|🍦|strawberries and whipped cream
double cream|habtejszín|DABL KRÍM|B2|🥛|200 ml of double cream
buttermilk|író|BATERMILK|B2|🥛|buttermilk pancakes
kefir|kefir|KEFIR|B1|🥛|a glass of kefir
brie|brie|BRÍ|B1|🧀|creamy brie
feta|feta sajt|FETÖ|A2|🧀|Greek salad with feta
parmesan|parmezán|PÁRMIZEN|A2|🧀|grated parmesan
goat's cheese|kecskesajt|GÓTSZ CSÍZ|B1|🧀|a goat's cheese salad
blue cheese|kéksajt|BLÚ CSÍZ|B1|🧀|blue cheese dressing
smoked salmon|füstölt lazac|SZMÓKT SZEMÖN|B1|🐟|bagels with smoked salmon
caviar|kaviár|KEVIÁR|B2|🥄|black caviar
foie gras|libamáj|FVÁ GRÁ|C1|🦢|Hungarian foie gras
truffle|szarvasgomba; trüffel|TRAFL|B2|🍄|truffle pasta
saffron|sáfrány|SZEFRÖN|B2|🌼|a pinch of saffron
vanilla|vanília|VÖNILÖ|A2|🍦|vanilla ice cream
cocoa|kakaó|KÓKÓ|A2|☕|a cup of cocoa
maple syrup|juharszirup|MÉJPL SZIRÖP|B1|🥞|pancakes with maple syrup
golden syrup|aranyszirup|GÓLDÖN SZIRÖP|C1|🍯|a spoonful of golden syrup
treacle|melasz|TRÍKL|C1|🍯|treacle tart
icing sugar|porcukor|ÁJSZING SUGER|B1|🍰|dust with icing sugar
brown sugar|barna cukor|BRAUN SUGER|A2|🟫|a spoonful of brown sugar
baking powder|sütőpor|BÉJKING PAUDER|B1|🧁|a teaspoon of baking powder
yeast|élesztő|JÍSZT|B1|🍞|fresh yeast
cornflour|kukoricakeményítő|KORNFLAUER|B2|🌽|thicken it with cornflour
breadcrumbs|zsemlemorzsa|BREDKRAMZ|B1|🍞|egg and breadcrumbs
stock cube|leveskocka|SZTOK KJÚB|B1|🧊|a chicken stock cube
cumin|kömény (római)|KJÚMIN|B2|🌿|a pinch of cumin
turmeric|kurkuma|TÖRMÖRIK|B2|🟡|turmeric in curry
cardamom|kardamom|KÁRDÖMÖM|C1|🌿|cardamom in coffee
clove|szegfűszeg|KLÓV|B2|🌰|cloves in mulled wine
chilli|chili|CSILI|A2|🌶️|a hot chilli
cayenne|cayenne-bors|KÉJEN|C1|🌶️|a little cayenne pepper
sage|zsálya|SZÉJDZS|B2|🌿|sage and onion stuffing
mint|menta|MINT|A2|🌿|mint tea
bay leaf|babérlevél|BÉJ LÍF|B2|🍃|Add a bay leaf.
tarragon|tárkony|TERÖGÖN|C1|🌿|tarragon soup
fennel|édeskömény|FENL|C1|🌿|fennel salad
star anise|csillagánizs|SZTÁR ENISZ|C1|⭐|star anise in tea
wasabi|wasabi|VÖSZÁBI|B2|🟢|sushi with wasabi
soy sauce|szójaszósz|SZOJ SZÓSZ|A2|🍶|a little soy sauce
tahini|tahini|TÖHÍNI|C1|🥣|hummus with tahini
bulgur|bulgur|BALGER|C1|🌾|bulgur salad
kidney beans|vörösbab|KIDNI BÍNZ|B1|🫘|chilli with kidney beans
tempeh|tempeh|TEMPÉJ|C1|🟫|fried tempeh
seitan|szejtán (búzahús)|SZÉJTEN|C2|🌾|vegan seitan
polenta|puliszka|PÖLENTÖ|B2|🌽|creamy polenta
tagliatelle|tagliatelle|TELJÖTELI|B2|🍝|tagliatelle with mushrooms
sashimi|szasimi|SZÖSÍMI|B2|🍣|salmon sashimi
tempura|tempura|TEMPURÖ|B2|🍤|prawn tempura
korma|korma (curry)|KORMÖ|C1|🍛|a mild chicken korma
biryani|birjáni|BIRJÁNI|C1|🍛|lamb biryani
falafel|falafel|FÖLÁFL|B1|🧆|a falafel wrap
nacho|nacho|NÁCSÓ|B1|🧀|cheesy nachos
quesadilla|quesadilla|KÉJSZÖDÍJÖ|B2|🫓|a cheese quesadilla
brioche|briós|BRÍOS|B2|🍞|a soft brioche
crumpet|crumpet (lyukas palacsinta)|KRAMPIT|C1|🫓|crumpets with butter
eclair|ekler|IKLER|B2|🍫|a chocolate eclair
meringue|habcsók|MÖRENG|B2|🤍|lemon meringue pie
souffle|felfújt|SZÚFLÉJ|C1|🧁|a cheese souffle
trifle|trifle (rétegezett desszert)|TRÁJFL|C1|🍮|a Christmas trifle
crumble|morzsás sütemény|KRAMBL|B2|🍏|apple crumble
gelato|olasz fagylalt|DZSELÁTÓ|B2|🍨|pistachio gelato
fondue|fondü|FONDÚ|B2|🫕|cheese fondue
broth|húsleves, alaplé|BROTH|B2|🍲|chicken broth
haddock|foltos tőkehal|HEDÖK|C1|🐟|smoked haddock
plaice|lepényhal|PLÉJSZ|C2|🐟|fried plaice
sole|nyelvhal|SZÓL|C1|🐟|Dover sole
mackerel|makréla|MEKRÖL|B2|🐟|smoked mackerel
anchovy|szardella|ENCSÖVI|B2|🐟|pizza with anchovies
herring|hering|HERING|B2|🐟|pickled herring
carp|ponty|KÁRP|B2|🐟|fried carp at Christmas
pike|csuka|PÁJK|B2|🐟|a big pike
catfish|harcsa|KETFIS|B2|🐟|catfish stew
perch|sügér|PÖRCS|C1|🐟|Lake Balaton perch
eel|angolna|ÍL|B2|🐍|smoked eel
shrimp|garnélarák|SRIMP|B1|🦐|grilled shrimp
crab|rák (tengeri)|KREB|A2|🦀|crab salad
lobster|homár|LOBSZTER|B1|🦞|lobster for dinner
crayfish|folyami rák|KRÉJFIS|C1|🦞|crayfish soup
clam|kagyló (fésűs)|KLEM|B2|🐚|clam chowder
scallop|fésűkagyló|SZKOLÖP|C1|🐚|grilled scallops
squid|tintahal|SZKVID|B1|🦑|fried squid
octopus|polip|OKTÖPÖSZ|A2|🐙|grilled octopus
sirloin|bélszín, hátszín|SZÖRLOJN|C1|🥩|sirloin steak
fillet|filé|FILIT|B2|🥩|a fillet of fish
rump steak|fartő steak|RAMP SZTÉJK|C1|🥩|a juicy rump steak
brisket|szegy|BRISZKIT|C2|🥩|slow-cooked brisket
chop|szelet (bordás)|CSOP|B2|🥩|a pork chop
cutlet|borda, szelet|KATLIT|C1|🥩|a veal cutlet
ribs|oldalas|RIBZ|B1|🍖|barbecue ribs
loin|karaj|LOJN|C1|🥩|pork loin
shank|csülök|SENK|C2|🍖|lamb shank
liver|máj|LIVER|B1|🥩|chicken liver
kidney|vese|KIDNI|B2|🥩|steak and kidney pie
tripe|pacal|TRÁJP|C2|🍲|tripe stew
chorizo|chorizo|CSÖRÍZÓ|B2|🌭|spicy chorizo
pastrami|pastrami|PÖSZTRÁMI|C1|🥪|a pastrami sandwich
black pudding|véres hurka|BLEK PUDING|C1|🌭|black pudding for breakfast
veal|borjúhús|VÍL|B2|🥩|Wiener schnitzel is made of veal.
mutton|birkahús|MATÖN|B2|🐑|mutton stew
duck|kacsa (hús)|DAK|A2|🦆|roast duck
goose|liba (hús)|GÚSZ|B1|🪿|roast goose
quail|fürj|KVÉJL|C1|🥚|quail eggs
rabbit|nyúl (hús)|REBIT|B1|🐇|rabbit stew
game|vadhús|GÉJM|C1|🦌|game in autumn
I'm starving!|Éhen halok!|ÁJM SZTÁRVING|A2|😋|When's dinner? I'm starving!
This tastes delicious.|Ez nagyon finom.|DZSISZ TÉJSZTSZ DILISÖSZ|A2|😋|This tastes delicious!
I'm on a diet.|Diétázom.|ÁJM ON Ö DÁJÖT|A2|🥗|No cake for me, I'm on a diet.
Help yourself!|Szolgáld ki magad!|HELP JORSZELF|A2|🍽️|There's plenty of food. Help yourself!
I can't eat another bite.|Egy falatot sem tudok többet enni.|ÁJ KÁNT ÍT ÖNADZSER BÁJT|B1|🤰|I can't eat another bite.
It's a bit too salty.|Kicsit túl sós.|ITSZ Ö BIT TÚ SZÓLTI|A2|🧂|The soup is a bit too salty.
My mouth is watering.|Összefut a nyál a számban.|MÁJ MAUTH IZ VÓTERING|B2|🤤|That smells amazing, my mouth is watering.
I've got a sweet tooth.|Édesszájú vagyok.|ÁJV GOT Ö SZVÍT TÚTH|B2|🍰|I've got a sweet tooth.
Shall we get a takeaway tonight?|Rendeljünk ma este kaját?|SEL VÍ GET Ö TÉJKÖVÉJ TÖNÁJT|B1|🥡|I'm too tired to cook. Shall we get a takeaway tonight?
`;
