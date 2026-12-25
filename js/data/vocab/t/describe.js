// Leiro szavak, ellentetek. Sor: angol | magyar | kiejtes | szint | emoji | peldamondat | ellentet
export const RAW = `
big|nagy|BIG|A1|🐘|They have a big house.|small
small|kicsi|SZMÓL|A1|🐭|My room is very small.|big
large|nagy, tágas|LÁRDZS|A2|🏟️|Can I have a large coffee?|small
little|kicsi, kevés|LITL|A1|🐣|We have a little garden.
long|hosszú|LONG|A1|🐍|It was a long day.|short
good|jó|GUD|A1|👍|This is a good book.|bad
bad|rossz|BED|A1|👎|The weather is bad today.|good
new|új|NJÚ|A1|✨|I have a new phone.|old
easy|könnyű (nem nehéz)|ÍZI|A1|😌|The test was easy.|difficult
difficult|nehéz (bonyolult)|DIFIKÖLT|A1|🧩|English grammar is difficult.|easy
hard|nehéz; kemény|HÁRD|A1|🪨|This exercise is hard.|easy
heavy|nehéz (súlyú)|HEVI|A1|🏋️|My bag is very heavy.|light
right|helyes, jó|RÁJT|A1|✔️|That's right!|wrong
wrong|rossz, helytelen|RONG|A1|❌|Sorry, wrong number.|right
true|igaz|TRÚ|A1|✅|Is it true?|false
false|hamis|FÓLSZ|A2|❎|True or false?|true
rich|gazdag|RICS|A1|💰|He's a rich man.|poor
poor|szegény|PÓR|A1|🪙|They were poor but happy.|rich
clean|tiszta|KLÍN|A1|🧼|The kitchen is clean.|dirty
dirty|piszkos|DÖRTI|A1|🐷|Your shoes are dirty.|clean
same|ugyanaz|SZÉJM|A1|🟰|We go to the same school.|different
different|különböző, más|DIFRENT|A1|🔀|We are very different.|same
important|fontos|IMPÓRTENT|A1|❗|This is very important.
possible|lehetséges|POSZIBL|A2|✅|Is it possible to pay by card?|impossible
impossible|lehetetlen|IMPOSZIBL|A2|🚫|Nothing is impossible.|possible
safe|biztonságos|SZÉJF|A2|🛡️|This area is very safe.|dangerous
dangerous|veszélyes|DÉJNDZSERÖSZ|A2|⚠️|Swimming here is dangerous.|safe
strong|erős|SZTRONG|A1|💪|He's very strong.|weak
weak|gyenge|VÍK|A2|🥀|I feel weak after the illness.|strong
wide|széles|VÁJD|A2|↔️|The river is very wide here.|narrow
narrow|keskeny|NERÓU|A2|↕️|The streets are narrow in the old town.|wide
deep|mély|DÍP|A2|🌊|The lake is very deep.|shallow
high|magas (dolog)|HÁJ|A1|🏔️|The mountain is very high.|low
low|alacsony|LÓU|A2|📉|The prices are low.|high
thick|vastag|SZIK|A2|📚|This book is very thick.|thin
thin|vékony|SZIN|A2|📄|He's tall and thin.|thick
fat|kövér|FET|A1|🐖|Our cat is a bit fat.|thin
soft|puha|SZOFT|A2|🧸|This pillow is very soft.|hard
loud|hangos|LAUD|A2|📢|The music is too loud.|quiet
full|tele|FUL|A1|🍷|The bus was full.|empty
open|nyitott|ÓUPEN|A1|📖|The door is open.|closed
ready|kész|REDI|A1|✅|Dinner is ready!
famous|híres|FÉJMÖSZ|A1|⭐|She's a famous singer.|unknown
popular|népszerű|POPJULER|A2|👍|This is a very popular song.|unpopular
modern|modern|MODERN|A2|🏙️|The hotel is very modern.|old-fashioned
special|különleges|SZPESÖL|A2|🌟|Today is a special day.|ordinary
perfect|tökéletes|PÖRFIKT|A2|💯|Your English is perfect!
wonderful|csodálatos|VANDERFUL|A2|🤩|We had a wonderful time.|terrible
terrible|szörnyű|TERIBL|A2|😖|The food was terrible.|wonderful
lovely|kedves, bájos|LAVLI|A2|🌸|What a lovely day!
great|nagyszerű|GRÉJT|A1|👌|That's a great idea!
excellent|kiváló|EKSZELENT|A2|🏅|Your work is excellent.
strange|furcsa|SZTRÉJNDZS|A2|🤨|That's strange.|normal
quick|gyors|KVIK|A2|⚡|Can I ask a quick question?|slow
alone|egyedül|ÖLÓUN|A2|🧍|I live alone.|together
ancient|ősi|ÉJNSÖNT|B1|🏛️|Ancient Rome was a huge empire.|modern
awful|borzalmas|ÓFUL|B1|😖|The weather was awful.|lovely
amazing|lenyűgöző|ÖMÉJZING|B1|🤩|The view is amazing!
fantastic|fantasztikus|FENTESZTIK|B1|🎉|We had a fantastic time.
fascinating|lebilincselő|FESZINÉJTING|B1|🧐|The museum was fascinating.
impressive|lenyűgöző, impozáns|IMPRESZIV|B1|👏|His English is very impressive.
ordinary|átlagos, hétköznapi|ÓRDNERI|B1|😐|It was just an ordinary day.|extraordinary
typical|tipikus, jellemző|TIPIKÖL|B1|📌|Goulash is a typical Hungarian dish.
unusual|szokatlan|ANJÚZSUÖL|B1|🦄|That's an unusual name.|usual
obvious|nyilvánvaló|OBVIÖSZ|B1|💡|The answer is obvious.
certain|biztos|SZÖRTN|B1|✅|Are you certain?|uncertain
probably|valószínűleg|PROBÖBLI|B1|🤔|It'll probably rain tomorrow.
necessary|szükséges|NESZÖSZERI|B1|❗|Is it necessary to book?|unnecessary
useful|hasznos|JÚSZFUL|B1|🛠️|This app is very useful.|useless
useless|haszontalan|JÚSZLESZ|B1|🗑️|This old phone is useless.|useful
convenient|kényelmes, alkalmas|KÖNVÍNIÖNT|B1|👍|Is three o'clock convenient for you?|inconvenient
complicated|bonyolult|KOMPLIKÉJTID|B1|🧩|The rules are very complicated.|simple
simple|egyszerű|SZIMPL|B1|✏️|The recipe is very simple.|complicated
correct|helyes|KÖREKT|B1|✔️|That's correct.|incorrect
accurate|pontos|EKJURÖT|B1|🎯|The forecast was accurate.|inaccurate
exact|pontos, egzakt|IGZEKT|B1|🎯|What's the exact time?
similar|hasonló|SZIMILER|B1|🟰|Our houses are very similar.|different
equal|egyenlő|ÍKVÖL|B1|⚖️|Men and women should have equal rights.
huge|hatalmas|HJÚDZS|B1|🐋|They live in a huge house.|tiny
tiny|apró|TÁJNI|B1|🐜|A tiny little kitten.|huge
enormous|óriási|INÓRMÖSZ|B1|🦕|The pizza was enormous!
smart|okos; elegáns|SZMÁRT|B1|🎩|You look very smart today.
silent|csendes, néma|SZÁJLENT|B1|🤫|The room went silent.|noisy
fair|igazságos|FER|B1|⚖️|That's not fair!|unfair
gentle|szelíd, gyengéd|DZSENTL|B1|🕊️|He's very gentle with animals.|rough
fresh|friss, üde|FRES|B1|🌿|Let's get some fresh air.
valuable|értékes|VELJUÖBL|B1|💎|This painting is very valuable.|worthless
remarkable|figyelemre méltó|RIMÁRKÖBL|B2|🌟|She made a remarkable recovery.
outstanding|kiemelkedő|AUTSZTENDING|B2|🏆|An outstanding performance.
brilliant|ragyogó, zseniális|BRILJÖNT|B2|💡|What a brilliant idea!
superb|kitűnő|SZÚPÖRB|B2|👌|The food was superb.
dreadful|rettenetes|DREDFUL|B2|😖|We had a dreadful journey.
horrible|borzasztó|HORIBL|B2|😣|What a horrible smell!
ridiculous|nevetséges|RIDIKJULÖSZ|B2|🤡|That's a ridiculous price.
absurd|abszurd|ÖBZÖRD|B2|🙃|The idea is absurd.
essential|nélkülözhetetlen|ISZENSÖL|B2|❗|Water is essential for life.
crucial|döntő fontosságú|KRÚSÖL|B2|🔑|This is a crucial moment.
significant|jelentős|SZIGNIFIKÖNT|B2|📈|There's a significant difference.|insignificant
considerable|jelentős, tekintélyes|KÖNSZIDERÖBL|B2|📊|It cost a considerable amount of money.
reliable|megbízható|RILÁJÖBL|B2|✅|Is this information reliable?|unreliable
rare|ritka|RER|B2|💎|This bird is very rare.|common
common|gyakori|KOMÖN|B2|🔁|It's a common mistake.|rare
contemporary|kortárs|KÖNTEMPERÖRI|B2|🖼️|I like contemporary art.
traditional|hagyományos|TRÖDISÖNÖL|B2|🎎|They serve traditional Hungarian food.|modern
relevant|releváns, idevágó|RELEVÖNT|B2|🎯|That's not relevant to the question.|irrelevant
appropriate|megfelelő, helyénvaló|ÖPRÓUPRIÖT|B2|👔|Jeans are not appropriate for the interview.|inappropriate
efficient|hatékony|IFISÖNT|B2|⚙️|This heater is very efficient.|inefficient
precise|precíz, pontos|PRISZÁJSZ|B2|🎯|Give me precise instructions.|vague
vague|homályos|VÉJG|B2|🌫️|His answer was very vague.|precise
genuine|valódi, őszinte|DZSENJUIN|B2|💯|She showed genuine interest.|fake
extraordinary|rendkívüli|IKSZTRÓRDINERI|B2|✨|She has an extraordinary voice.|ordinary
peculiar|különös|PIKJÚLIER|B2|🤨|There's a peculiar smell in here.
tremendous|óriási, roppant|TRIMENDÖSZ|B2|💥|It made a tremendous noise.
vast|hatalmas, kiterjedt|VÁSZT|B2|🌌|The Sahara is a vast desert.
minor|kisebb, jelentéktelen|MÁJNER|B2|🔹|It's only a minor problem.|major
major|jelentős, fő|MÉJDZSER|B2|🔷|It was a major problem.|minor
inevitable|elkerülhetetlen|INEVITÖBL|C1|⏳|Change is inevitable.|avoidable
plausible|hihető, elfogadható|PLÓZIBL|C1|🤔|A plausible explanation.|implausible
feasible|megvalósítható|FÍZIBL|C1|✅|Is the plan feasible?|unfeasible
viable|életképes|VÁJÖBL|C1|🌱|A viable business.
coherent|összefüggő, koherens|KÓUHÍRENT|C1|🧩|A coherent argument.|incoherent
ambiguous|kétértelmű|EMBIGJUÖSZ|C1|❔|An ambiguous answer.|clear
explicit|kifejezett, egyértelmű|IKSZPLISZIT|C1|📢|Explicit instructions.|implicit
implicit|ki nem mondott, hallgatólagos|IMPLISZIT|C1|🤫|An implicit agreement.|explicit
profound|mély, mélyreható|PRÖFAUND|C1|🌊|A profound change.|superficial
superficial|felszínes|SZÚPERFISÖL|C1|🫧|A superficial conversation.|profound
compelling|meggyőző, lenyűgöző|KÖMPELING|C1|📢|A compelling argument.
controversial|vitatott, ellentmondásos|KONTRÖVÖRSÖL|C1|⚖️|A controversial decision.
unprecedented|példátlan|ANPRESZIDENTID|C1|❗|An unprecedented event.
intricate|bonyolult, aprólékos|INTRIKÖT|C1|🕸️|An intricate pattern.|simple
mundane|hétköznapi, prózai|MANDÉJN|C1|😐|Mundane details.
obscure|homályos, kevéssé ismert|ÖBSZKJÚR|C1|🌫️|An obscure poet.|well-known
prominent|kiemelkedő, kiálló|PROMINÖNT|C1|⭐|A prominent politician.
indispensable|nélkülözhetetlen|INDISZPENSZIBL|C1|🔑|My phone is indispensable.|dispensable
redundant|felesleges|RIDANDÖNT|C1|🗑️|Remove redundant words.
arbitrary|önkényes|ÁRBITRÖRI|C1|🎲|An arbitrary decision.
meticulous|aprólékos, precíz|MÖTIKJULÖSZ|C1|🔍|Meticulous planning.|sloppy
exquisite|gyönyörű, kifinomult|IKSZKVIZIT|C1|💎|An exquisite necklace.
ubiquitous|mindenütt jelen lévő|JÚBIKVITÖSZ|C1|📱|Smartphones are ubiquitous.
transient|múló, átmeneti|TRENZIENT|C1|⏳|Transient happiness.|permanent
tangible|kézzelfogható|TENDZSIBL|C1|✋|Tangible results.|intangible
nice|kedves, szép|NÁJSZ|A1|😊|What a nice day!
beautiful|gyönyörű|BJÚTIFUL|A1|🌸|A beautiful garden.|ugly
ugly|csúnya|AGLI|A1|👹|An ugly building.|beautiful
old|régi, öreg|ÓLD|A1|👴|An old house.|new
young|fiatal|JANG|A1|👶|He is very young.|old
short|rövid, alacsony|SORT|A1|📏|A short film.|long
tall|magas|TÓL|A1|🦒|My brother is tall.|short
hot|forró|HOT|A1|🔥|The soup is hot.|cold
cold|hideg|KÓLD|A1|🥶|It's cold outside.|hot
slow|lassú|SZLÓ|A1|🐢|A slow train.|quick
cheap|olcsó|CSÍP|A1|🏷️|A cheap ticket.|expensive
busy|elfoglalt, forgalmas|BIZI|A1|🏃|A busy street.|quiet
empty|üres|EMPTI|A2|🫙|The fridge is empty.|full
dark|sötét|DÁRK|A1|🌑|A dark room.|light
light|világos; könnyű|LÁJT|A2|💡|A light bag.|heavy
sharp|éles|SÁRP|B1|🔪|A sharp knife.|blunt
blunt|tompa; nyers (stílus)|BLANT|B2|🗡️|A blunt pencil.|sharp
smooth|sima|SZMÚDZ|B1|🪨|Smooth skin.|rough
messy|rendetlen|MESZI|B1|🧺|A messy room.|tidy
tidy|rendes, rendezett|TÁJDI|A2|🧹|A tidy desk.|messy
flexible|rugalmas|FLEKSZIBL|B2|🤸|Flexible working hours.|rigid
rigid|merev|RIDZSID|C1|🧱|Rigid rules.|flexible
temporary|ideiglenes|TEMPRERI|B2|⏳|A temporary job.|permanent
permanent|állandó|PÖRMENENT|B2|♾️|A permanent address.|temporary
straightforward|egyszerű, egyenes|SZTRÉJTFORVÖRD|C1|➡️|The task was straightforward.|complicated
cumbersome|nehézkes|KAMBERSZÖM|C1|🐘|A cumbersome process.
substantial|jelentős|SZÖBSZTENSL|C1|📦|A substantial amount.
widespread|elterjedt|VÁJDSZPRED|B2|🌍|A widespread problem.
adequate|megfelelő|EDIKVIT|C1|👌|Adequate food.|inadequate
diverse|sokszínű|DÁJVÖRSZ|B2|🌈|A diverse city.
overwhelming|elsöprő|ÓVERVELMING|C1|🌊|Overwhelming support.
remote|távoli|RIMÓT|B2|🏔️|A remote village.
harsh|kemény, zord|HÁRS|B2|❄️|A harsh winter.|mild
striking|feltűnő|SZTRÁJKING|C1|✨|A striking resemblance.
notorious|hírhedt|NÓTORIÖSZ|C1|😈|A notorious criminal.
thorough|alapos|TARÓ|B2|🔍|A thorough check.|superficial
adorable|imádnivaló|ÖDORÖBL|B1|🥰|an adorable puppy
bald|kopasz|BÓLD|A2|👨‍🦲|a bald man
bearded|szakállas|BÍRDID|B1|🧔|a bearded man
chubby|pufók|CSABI|B1|👶|chubby cheeks
clumsy|ügyetlen|KLAMZI|B1|🤦|I'm so clumsy.
cramped|szűkös|KREMPT|B2|📦|a cramped flat
curly|göndör|KÖRLI|A2|🌀|curly hair
dainty|finom, kecses|DÉJNTI|C1|🌸|dainty little cups
dazzling|vakító, lenyűgöző|DEZLING|B2|✨|a dazzling smile
dull|unalmas, tompa|DAL|B1|😑|a dull colour
elegant|elegáns|ELIGÖNT|B1|👗|an elegant woman
filthy|mocskos|FILTHI|B2|🦨|filthy hands
flawless|hibátlan|FLÓLESZ|B2|💎|flawless skin
fragile|törékeny|FREDZSÁJL|B2|🥚|Fragile! Handle with care.
frizzy|kócos (göndör)|FRIZI|C1|🦁|frizzy hair
gigantic|gigantikus|DZSÁJGENTIK|B2|🦕|a gigantic dinosaur
glamorous|elbűvölő|GLEMÖRÖSZ|B2|💃|a glamorous star
glossy|fényes|GLOSZI|B2|✨|glossy hair
graceful|kecses|GRÉJSZFUL|B2|🦢|a graceful dancer
greasy|zsíros|GRÍZI|B1|🍟|greasy hair
hideous|förtelmes|HIDIÖSZ|C1|👹|a hideous jumper
hollow|üreges|HOLÓ|B2|🕳️|a hollow tree
immaculate|makulátlan|IMEKJULÖT|C1|🤍|an immaculate suit
lanky|nyurga|LENKI|C1|🦒|a lanky teenager
lean|szikár|LÍN|B2|🏃|lean and fit
massive|hatalmas|MESZIV|B1|🐘|a massive house
miniature|miniatűr|MINICSER|B2|🔍|a miniature train
muscular|izmos|MASZKJULER|B1|💪|muscular arms
plump|gömbölyded|PLAMP|B2|🍑|a plump woman
rugged|zord, markáns|RAGID|C1|🏔️|rugged good looks
rusty|rozsdás|RASZTI|B1|🔩|a rusty old bike
scruffy|ápolatlan|SZKRAFI|B2|👕|scruffy jeans
shabby|kopott|SEBI|B2|🧥|a shabby coat
shiny|fényes|SÁJNI|A2|✨|shiny shoes
skinny|sovány|SZKINI|B1|🦴|skinny jeans
sleek|sima, áramvonalas|SZLÍK|C1|🚗|a sleek car
slender|karcsú|SZLENDER|B2|🧍|slender fingers
spotless|ragyogóan tiszta|SZPOTLESZ|B2|✨|a spotless kitchen
stocky|zömök|SZTOKI|C1|🧍|a stocky man
sturdy|strapabíró|SZTÖRDI|B2|🪑|a sturdy table
tanned|lebarnult|TEND|B1|☀️|tanned skin
transparent|átlátszó|TRENSZPERÖNT|B2|🪟|transparent plastic
wavy|hullámos|VÉJVI|B1|〰️|wavy hair
wrinkled|ráncos|RINKLD|B1|👵|wrinkled hands
petite|vékony, alacsony (nő)|PÖTÍT|B2|👩|a petite woman
freckled|szeplős|FREKLD|B2|🧒|a freckled face
gaunt|beesett arcú|GÓNT|C1|💀|a gaunt face
burly|termetes|BÖRLI|C1|🧔|a burly guard
unkempt|ápolatlan|ANKEMPT|C1|🦱|unkempt hair
dishevelled|zilált|DISEVLD|C1|🌪️|She looked dishevelled.
chiselled|markáns (vonású)|CSIZLD|C1|🗿|a chiselled jaw
well-built|jó felépítésű|VEL BILT|B2|💪|a well-built man
middle-aged|középkorú|MIDL ÉJDZSD|B1|🧑|a middle-aged woman
youthful|fiatalos|JÚTHFUL|B2|🧒|a youthful face
shoulder-length|vállig érő|SÓLDER LENGTH|B1|💇|shoulder-length hair
abundant|bőséges|ÖBANDÖNT|C1|🌾|abundant fruit
accessible|elérhető, hozzáférhető|ÖKSZESZIBL|B2|♿|easily accessible by bus
affordable|megfizethető|ÖFORDÖBL|B1|💷|affordable housing
alarming|riasztó|ÖLÁRMING|B2|🚨|an alarming rise in prices
appalling|borzalmas|ÖPÓLING|C1|😖|appalling weather
apparent|nyilvánvaló|ÖPERÖNT|C1|👀|for no apparent reason
authentic|eredeti, hiteles|ÓTHENTIK|B2|✅|authentic Italian food
bizarre|bizarr, furcsa|BIZÁR|B2|🦄|a bizarre story
bland|ízetlen|BLEND|B2|🥣|bland food
bleak|sivár|BLÍK|C1|🌫️|a bleak future
breathtaking|lélegzetelállító|BRETHTÉJKING|B2|🏔️|a breathtaking view
brittle|rideg, törékeny|BRITL|C1|🦴|brittle bones
bulky|terjedelmes|BALKI|B2|📦|a bulky parcel
chaotic|kaotikus|KÉJOTIK|B2|🌪️|a chaotic morning
coarse|durva (anyag)|KORSZ|C1|🧱|coarse sand
compact|kompakt, tömör|KOMPEKT|B2|📱|a compact car
complex|összetett|KOMPLEKSZ|B2|🧩|a complex problem
conspicuous|feltűnő|KÖNSZPIKJUÖSZ|C1|🔴|a conspicuous red hat
crisp|ropogós|KRISZP|B2|🍏|a crisp apple
crude|nyers, durva|KRÚD|C1|🪨|crude oil
damp|nyirkos|DEMP|B1|💧|a damp towel
delicate|kényes, finom|DELIKÖT|B2|🌸|a delicate flower
dense|sűrű|DENSZ|B2|🌳|a dense forest
desolate|kietlen|DESZÖLÖT|C1|🏜️|a desolate landscape
distinct|határozott, elkülönülő|DISZTINKT|C1|🔍|a distinct smell
durable|tartós|DJÚRÖBL|B2|🪨|durable material
eerie|hátborzongató|ÍRI|C1|👻|an eerie silence
elaborate|kidolgozott, bonyolult|ILEBÖRÖT|C1|🌀|an elaborate plan
faint|halvány|FÉJNT|B2|🌫️|a faint smell
feeble|gyenge, erőtlen|FÍBL|C1|🥀|a feeble excuse
fertile|termékeny|FÖRTÁJL|C1|🌱|fertile soil
fierce|heves, vad|FÍRSZ|B2|🐯|a fierce dog
flimsy|vékony, gyenge|FLIMZI|C1|📄|a flimsy box
fluffy|pihe-puha|FLAFI|B1|☁️|a fluffy towel
foul|bűzös, undorító|FAUL|C1|🦨|a foul smell
gloomy|borongós|GLÚMI|B2|☁️|a gloomy day
grim|komor, zord|GRIM|C1|😐|grim news
gritty|homokos; kemény (valósághű)|GRITI|C1|🎬|a gritty drama
hazy|párás, ködös|HÉJZI|B2|🌫️|a hazy morning
hectic|zsúfolt, rohanós|HEKTIK|B2|🏃|a hectic week
hefty|tetemes, súlyos|HEFTI|C1|🏋️|a hefty bill
humid|párás|HJÚMID|B1|💦|hot and humid
idyllic|idilli|IDILIK|C1|🏡|an idyllic village
immense|óriási|IMENSZ|B2|🐋|immense pressure
impeccable|kifogástalan|IMPEKÖBL|C1|✨|impeccable manners
lavish|fényűző|LEVIS|C1|💎|a lavish party
lush|buja, dús|LAS|C1|🌿|lush green hills
luxurious|luxus, fényűző|LAGZSÚRIÖSZ|B2|🛁|a luxurious hotel
magnificent|pompás|MEGNIFISZÖNT|B2|🏰|a magnificent palace
majestic|fenséges|MÖDZSESZTIK|C1|🦁|majestic mountains
meagre|szegényes|MÍGER|C1|🥣|a meagre meal
mediocre|középszerű|MÍDIÓKER|C1|😐|a mediocre film
minute|parányi|MÁJNJÚT|C1|🔬|minute details
moist|nedves (kellemesen)|MOJSZT|B2|🍰|a moist cake
monotonous|egyhangú|MÖNOTÖNÖSZ|C1|😴|a monotonous job
murky|zavaros, sötét|MÖRKI|C1|🌊|murky water
mysterious|rejtélyes|MISZTÍRIÖSZ|B1|🕵️|a mysterious stranger
opaque|átlátszatlan|ÓPÉJK|C1|🧱|opaque glass
ornate|díszes|ORNÉJT|C1|🏛️|an ornate ceiling
picturesque|festői|PIKCSERESZK|B2|🏞️|a picturesque village
pristine|érintetlen, makulátlan|PRISZTÍN|C1|🏝️|pristine beaches
quaint|különös, régies (bájos)|KVÉJNT|C1|🏘️|a quaint old shop
radiant|sugárzó|RÉJDIÖNT|C1|☀️|a radiant smile
rickety|rozoga|RIKITI|C1|🪑|a rickety old chair
ripe|érett|RÁJP|B1|🍌|ripe bananas
robust|erős, robusztus|RÓBASZT|C1|💪|a robust system
rotten|rothadt|ROTN|B1|🍎|a rotten apple
rough|durva, érdes|RAF|B1|🪵|rough skin
rustic|rusztikus|RASZTIK|C1|🪵|a rustic kitchen
scenic|festői (tájú)|SZÍNIK|B2|🏞️|a scenic route
secluded|félreeső|SZIKLÚDID|C1|🏡|a secluded beach
shallow|sekély|SELÓ|B1|🏊|shallow water
sheer|meredek; puszta|SÍR|C1|🧗|a sheer cliff
shimmering|csillogó|SIMERING|C1|✨|a shimmering lake
silky|selymes|SZILKI|B2|🧣|silky hair
slimy|nyálkás|SZLÁJMI|B2|🐌|a slimy snail
sloppy|hanyag|SZLOPI|C1|🙄|sloppy work
soggy|ázott, szottyos|SZOGI|C1|🥪|a soggy sandwich
sparse|gyér|SZPÁRSZ|C1|🌵|sparse vegetation
spacious|tágas|SZPÉJSÖSZ|B2|🏠|a spacious flat
spectacular|látványos|SZPEKTEKJULER|B2|🎆|a spectacular show
splendid|pompás|SZPLENDID|B2|🌟|a splendid idea
stale|állott|SZTÉJL|B2|🍞|stale bread
steep|meredek|SZTÍP|B1|⛰️|a steep hill
sticky|ragacsos|SZTIKI|B1|🍯|sticky fingers
stiff|merev|SZTIF|B2|🧍|a stiff neck
stunning|lenyűgöző|SZTANING|B2|😍|a stunning view
subtle|finom, árnyalt|SZATL|C1|🎨|a subtle difference
tacky|giccses|TEKI|C1|🎄|tacky decorations
tedious|fárasztó, unalmas|TÍDIÖSZ|C1|😩|a tedious task
tender|puha, gyengéd|TENDER|B2|🥩|tender meat
tranquil|nyugodt, csendes|TRENKVIL|C1|🧘|a tranquil garden
trendy|divatos|TRENDI|B1|🕶️|a trendy café
vibrant|élénk|VÁJBRÖNT|C1|🎨|vibrant colours
vivid|élénk|VIVID|B2|🌈|a vivid dream
weird|furcsa|VÍRD|B1|👽|a weird noise
wobbly|billegő|VOBLI|B2|🪑|a wobbly table
worn-out|elnyűtt|VORN AUT|B2|👟|worn-out shoes
ephemeral|múlékony|IFEMÖRÖL|C2|🫧|ephemeral fame
ineffable|kimondhatatlan|INEFÖBL|C2|✨|an ineffable joy
labyrinthine|labirintusszerű|LEBÖRINTHÁJN|C2|🌀|labyrinthine streets
resplendent|ragyogó, pompázó|RISZPLENDÖNT|C2|🌟|resplendent in gold
sumptuous|fényűző, dús|SZAMPCSUÖSZ|C2|🍽️|a sumptuous feast
dilapidated|lepusztult|DILEPIDÉJTID|C2|🏚️|a dilapidated house
ramshackle|rozzant|REMSEKL|C2|🛖|a ramshackle hut
decrepit|roskatag|DIKREPIT|C2|🏚️|a decrepit old building
gaudy|rikító|GÓDI|C2|🎪|gaudy colours
garish|harsány, rikító|GERIS|C2|🌈|a garish shirt
ostentatious|hivalkodó|OSZTÖNTÉJSÖSZ|C2|💍|an ostentatious display of wealth
austere|puritán, szigorú|OSZTÍR|C2|⬜|an austere room
spartan|spártai|SZPÁRTN|C2|🛏️|spartan conditions
opulent|dúsgazdag, pazar|OPJULÖNT|C2|💎|an opulent palace
palatial|palotaszerű|PÖLÉJSÖL|C2|🏰|a palatial home
cavernous|barlangszerű, hatalmas|KEVERNÖSZ|C2|🕳️|a cavernous hall
claustrophobic|klausztrofób, szűk|KLOSZTRÖFÓBIK|C1|📦|a claustrophobic room
nondescript|jellegtelen|NONDISZKRIPT|C2|🩶|a nondescript building
iridescent|szivárványosan csillogó|IRIDESZÖNT|C2|🫧|iridescent feathers
translucent|áttetsző|TRENZLÚSZÖNT|C2|🪟|translucent skin
luminous|világító, ragyogó|LÚMINÖSZ|C2|💡|luminous paint
incandescent|izzó|INKENDESZÖNT|C2|🔥|incandescent with rage
sombre|komor|SZOMBER|C2|🖤|a sombre mood
sultry|fülledt; érzéki|SZALTRI|C2|🌡️|a sultry evening
balmy|enyhe, langyos|BÁMI|C2|🌴|a balmy night
torrid|perzselő|TORID|C2|🔥|a torrid summer
frigid|fagyos|FRIDZSID|C2|🧊|frigid air
arid|száraz, kopár|ERID|C2|🏜️|an arid region
verdant|zöldellő|VÖRDÖNT|C2|🌿|verdant hills
bucolic|idilli (vidéki)|BJÚKOLIK|C2|🐄|a bucolic scene
pastoral|pásztori, vidéki|PÁSZTÖRÖL|C2|🐑|a pastoral landscape
urbane|kifinomult, udvarias|ÖRBÉJN|C2|🎩|an urbane gentleman
cosmopolitan|kozmopolita|KOZMÖPOLITN|C1|🌍|a cosmopolitan city
parochial|szűklátókörű|PÖRÓKIÖL|C2|🏘️|parochial attitudes
provincial|vidéki, kisstílű|PRÖVINSÖL|C2|🏡|a provincial town
kitsch|giccs|KICS|C2|🦩|1970s kitsch
avant-garde|avantgárd|EVON GÁRD|C2|🎨|avant-garde art
bespoke|mértékre készült|BISZPÓK|C2|🧵|a bespoke suit
artisanal|kézműves|ÁRTIZENL|C2|🧀|artisanal cheese
rudimentary|kezdetleges|RÚDIMENTRI|C2|🪨|a rudimentary knowledge
makeshift|rögtönzött|MÉJKSIFT|C2|⛺|a makeshift shelter
gargantuan|gigászi|GÁRGENCSUÖN|C2|🦖|a gargantuan meal
colossal|kolosszális|KÖLOSZL|C1|🗿|a colossal statue
minuscule|parányi|MINISZKJÚL|C2|🔬|a minuscule amount
infinitesimal|elenyészően kicsi|INFINITESZIMÖL|C2|🔬|an infinitesimal chance
diminutive|apró termetű|DIMINJUTIV|C2|🧚|a diminutive woman
svelte|karcsú, elegáns|SZVELT|C2|💃|a svelte figure
gangly|nyakigláb|GENGLI|C2|🦒|a gangly teenager
portly|pocakos, testes|PORTLI|C2|🧔|a portly gentleman
corpulent|elhízott|KORPJULÖNT|C2|🫃|a corpulent man
emaciated|lesoványodott|IMÉJSIÉJTID|C2|🦴|an emaciated dog
wizened|aszott, ráncos|VIZND|C2|👵|a wizened old woman
grizzled|őszülő|GRIZLD|C2|🧓|a grizzled beard
hirsute|szőrös|HÖRSZJÚT|C2|🐻|a hirsute chest
swarthy|sötét bőrű|SZVORDZI|C2|🧑|a swarthy face
sallow|fakó, sárgás|SZELÓ|C2|😷|sallow skin
ruddy|piros arcú|RADI|C2|🍎|ruddy cheeks
pallid|sápadt|PELID|C2|😶|a pallid face
wan|halovány|VON|C2|😔|a wan smile
haggard|elgyötört|HEGERD|C2|😩|He looked haggard.
wiry|szívós, inas|VÁJÖRI|C2|💪|a small, wiry man
brawny|izmos, erős|BRÓNI|C2|🏋️|brawny arms
scrawny|csontsovány|SZKRÓNI|C1|🦴|a scrawny cat
rotund|gömbölyded|RÓTAND|C2|⚪|a rotund little man
lithe|hajlékony, karcsú|LÁJDZS|C2|🤸|a lithe dancer
willowy|nyúlánk|VILÓI|C2|🌿|a tall, willowy woman
statuesque|szoborszerű|SZTECSUESZK|C2|🗽|a statuesque blonde
weather-beaten|viharvert|VEDZSER BÍTN|C1|🌬️|a weather-beaten face
pockmarked|himlőhelyes|POKMÁRKT|C2|🌑|a pockmarked face
clean-shaven|simára borotvált|KLÍN SÉJVN|B2|🪒|a clean-shaven man
balding|kopaszodó|BÓLDING|B2|👨‍🦲|a balding man
receding|visszahúzódó (hajvonal)|RISZÍDING|C1|🧑‍🦲|a receding hairline
wispy|vékony, gyér|VISZPI|C2|🌬️|wispy hair
matted|összecsomósodott|METID|C2|🐕|matted fur
dapper|elegáns, csinos|DEPER|C2|🎩|a dapper old gentleman
natty|divatos|NETI|C2|👔|a natty suit
frumpy|ódivatú, slampos|FRAMPI|C2|👵|a frumpy dress
dowdy|divatjamúlt|DAUDI|C2|🧥|dowdy clothes
lurid|rikító, harsány|LJÚRID|C2|🟪|lurid colours
drab|szürke, egyhangú|DREB|C1|🩶|a drab office
dingy|koszos, sötét|DINDZSI|C1|🏚️|a dingy little room
threadbare|kopott, foszló|THREDBER|C2|🧶|a threadbare carpet
grimy|kormos, mocskos|GRÁJMI|C1|🪟|grimy windows
grubby|maszatos|GRABI|C1|🤲|grubby hands
squalid|nyomorúságos|SZKVOLID|C2|🏚️|squalid conditions
sordid|mocskos, aljas|SZORDID|C2|🕳️|a sordid affair
derelict|elhagyatott|DERÖLIKT|C1|🏚️|a derelict factory
supple|hajlékony|SZAPL|C1|🤸|supple leather
pliable|hajlítható|PLÁJÖBL|C2|🧵|pliable wire
taut|feszes|TÓT|C2|🎯|a taut rope
slack|laza|SZLEK|C1|🪢|a slack rope
limp|ernyedt|LIMP|C1|🥀|a limp handshake
lumpy|csomós|LAMPI|B2|🛏️|a lumpy mattress
bumpy|göröngyös, rázós|BAMPI|B1|🛣️|a bumpy road
jagged|csipkézett, cakkos|DZSEGID|C1|⛰️|jagged rocks
serrated|fogazott|SZÖRÉJTID|C2|🔪|a serrated knife
gnarled|bütykös, göcsörtös|NÁRLD|C2|🌳|a gnarled old tree
knobbly|bütykös|NOBLI|C2|🦵|knobbly knees
gooey|ragacsos|GÚI|B2|🍫|gooey chocolate cake
mushy|pépes|MASI|B2|🥣|mushy peas
crumbly|morzsalékos|KRAMBLI|B2|🍪|crumbly cheese
crispy|ropogós|KRISZPI|A2|🍟|crispy chips
chewy|rágós|CSÚI|B2|🍬|chewy sweets
stringy|rostos, szálas|SZTRINGI|C1|🥩|stringy meat
velvety|bársonyos|VELVÖTI|C1|🍷|a velvety voice
prickly|szúrós|PRIKLI|B2|🌵|a prickly bush
bristly|sörtés|BRISZLI|C2|🐗|a bristly chin
fuzzy|bolyhos, homályos|FAZI|B2|🧸|a fuzzy photo
downy|pihés|DAUNI|C2|🐥|downy feathers
matt|matt|MET|B2|🎨|matt paint
gleaming|csillogó|GLÍMING|C1|✨|gleaming white teeth
glittering|csillámló|GLITÖRING|C1|💎|a glittering career
sparkling|szikrázó, szénsavas|SZPÁRKLING|B1|✨|sparkling water
misty|ködös|MISZTI|B1|🌫️|a misty morning
`;
