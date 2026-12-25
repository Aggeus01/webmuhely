// holidayplan. Sor: angol | magyar | kiejtes | szint | emoji | peldamondat | ellentet
export const RAW = `
book a flight|repülőjegyet foglal|BUK E FLÁJT|A2|✈️|We booked a flight to Rome.
book a hotel|szállást foglal|BUK E HÓTEL|A2|🏨|I booked a hotel near the beach.
pack your suitcase|bepakol a bőröndbe|PEK JÓR SZÚTKÉJSZ|A2|🧳|Pack your suitcase tonight.
travel light|kevés csomaggal utazik|TREVL LÁJT|B1|🎒|I always travel light.
plan a trip|utat tervez|PLEN E TRIP|A2|🗺️|We're planning a trip to Scotland.
go abroad|külföldre megy|GÓ EBRÓD|A2|🌍|We go abroad every summer.
city break|városlátogatás (rövid)|SZITI BRÉJK|B1|🏙️|A weekend city break in Prague.
road trip|autós körutazás|RÓD TRIP|B1|🚗|A road trip across the USA.
destination|úti cél|DESZTINÉJSN|B1|📍|What's your favourite holiday destination?
check the weather|megnézi az időjárást|CSEK DZSE VEDZSÖ|A2|🌦️|Check the weather before you go.
exchange money|pénzt vált|IKSZCSÉJNDZS MANI|A2|💱|Exchange money at the airport.
renew your passport|megújítja az útlevelét|RINJÚ JÓR PÁSZPÓRT|B1|🛂|Renew your passport before it expires.
travel agent|utazási ügynök|TREVL ÉJDZSÖNT|A2|🧑‍💼|The travel agent found a great deal.
last-minute deal|last minute ajánlat|LÁSZT MINIT DÍL|B1|⚡|We got a last-minute deal to Crete.
early booking|előfoglalás|ÖRLI BUKING|B1|📅|Early booking is cheaper.
budget|költségkeret|BADZSIT|B1|💰|What's your budget for the holiday?
read reviews|értékeléseket olvas|RÍD RIVJÚZ|B1|⭐|Read reviews before you book.
go on holiday|nyaralni megy|GÓ ON HOLIDÉJ|A1|🏖️|When are you going on holiday?
holiday home|nyaraló|HOLIDÉJ HÓM|B1|🏡|They have a holiday home at Balaton.
half-term holiday|félévi szünet|HÁF TÖRM HOLIDÉJ|B2|📆|We're going away for half-term.
I can't wait!|Alig várom!|ÁJ KÁNT VÉJT|A2|🤩|Two weeks in Greece? I can't wait!
staycation|otthon töltött szabadság|SZTÉJKÉJSN|C1|🛋️|We're having a staycation this year.
suitcase|bőrönd|SZÚTKÉJSZ|A2|🧳|I packed my suitcase last night.
I'm torn between ... and ...|Nem tudok dönteni ... és ... között|ÁJM TORN BITVÍN|B2|⚖️|I'm torn between Greece and Croatia.
We're thinking of going to ...|Arra gondolunk, hogy ...ba megyünk|VÍR TINKING OV GÓING TU|B2|💭|We're thinking of going to Portugal.
off the beaten track|eldugott helyen|OF DZÖ BÍTÖN TREK|B2|🧭|We prefer places off the beaten track.
book in advance|előre foglal|BUK IN ÖDVÁNSZ|B2|📅|It's cheaper to book in advance.
all-inclusive package|all inclusive csomag|ÓL INKLÚSZIV PEKIDZS|B2|🍹|We booked an all-inclusive package.
hidden gem|rejtett kincs|HIDÖN DZSEM|B2|💎|This village is a hidden gem.
travel insurance|utasbiztosítás|TREVL INSÚRÖNSZ|B2|📄|Don't forget travel insurance.
peak season|főszezon|PÍK SZÍZÖN|B2|📈|Prices are high in peak season.
shoulder season|előszezon, utószezon|SÓLDER SZÍZÖN|B2|🍂|Travel in shoulder season to avoid crowds.
I'm itching to get away.|Már alig várom, hogy elutazzak.|ÁJM ICSING TU GET ÖVÉJ|C1|✈️|Work is crazy. I'm itching to get away.
We've decided to splash out on ...|Úgy döntöttünk, rászánunk ...|VÍV DISZÁJDID TU SZPLES AUT ON|C1|💸|We've decided to splash out on a five-star hotel.
a whistle-stop tour|villámtúra|Ö VISZL SZTOP TÚR|C1|🚂|We did a whistle-stop tour of Europe.
to go backpacking|hátizsákos utazásra megy|TU GÓ BEKPEKING|C1|🎒|We're going backpacking in Asia.
wanderlust|vándorlási vágy|VONDERLASZT|C1|🌍|I have serious wanderlust.
a once-in-a-lifetime trip|életre szóló utazás|Ö VANSZ IN Ö LÁJFTÁJM TRIP|C1|🌟|Antarctica was a once-in-a-lifetime trip.
to get away from it all|elmenekülni mindentől|TU GET ÖVÉJ FROM IT ÓL|C1|🏝️|We want to get away from it all.
a far-flung destination|távoli úti cél|Ö FÁR FLANG DESZTINÉJSÖN|C1|🗺️|We prefer far-flung destinations.
to recharge my batteries|feltöltődni|TU RÍCSÁRDZS MÁJ BETÖRIZ|C1|🔋|I need a week off to recharge my batteries.
I want to go to Italy.|Olaszországba akarok menni.|ÁJ VONT TU GÓ TU ITÖLI|A1|🇮🇹|I want to go to Italy this summer.
We go by plane.|Repülővel megyünk.|VÍ GÓ BÁJ PLÉJN|A1|✈️|We go by plane.
We stay in a hotel.|Szállodában lakunk.|VÍ SZTÉJ IN Ö HÓTEL|A1|🏨|We stay in a hotel near the sea.
For one week.|Egy hétre.|FOR VAN VÍK|A1|📅|We go for one week.
I like the beach.|Szeretem a strandot.|ÁJ LÁJK DZÖ BÍCS|A1|🏖️|I like the beach.
In July.|Júliusban.|IN DZSULÁJ|A1|☀️|We go in July.
With my family.|A családommal.|VIDZ MÁJ FEMILI|A1|👪|I go with my family.
By train.|Vonattal.|BÁJ TRÉJN|A1|🚆|We go by train.
I love Italy.|Imádom Olaszországot.|ÁJ LAV ITÖLI|A1|🇮🇹|I love Italy.
Have you booked anything yet?|Foglaltál már valamit?|HEV JU BUKT ENITHING JET|B1|📅|Have you booked anything yet?
It's within our budget.|Belefér a költségvetésünkbe.|ITSZ VIDZIN AUER BADZSIT|B2|💰|The hotel is within our budget.
We'd rather stay somewhere quiet.|Inkább csendes helyen maradnánk.|VÍD RÁDZER SZTÉJ SZAMVER KVÁJÖT|B1|🤫|We'd rather stay somewhere quiet.
Let's compare prices.|Hasonlítsuk össze az árakat.|LETSZ KÖMPER PRÁJSZIZ|A2|⚖️|Let's compare prices online.
Is breakfast included?|Benne van a reggeli?|IZ BREKFÖSZT INKLÚDID|A2|🍳|Is breakfast included?
We want to see the sights.|Meg akarjuk nézni a látnivalókat.|VÍ VONT TU SZÍ DZÖ SZÁJTSZ|A2|🏛️|We want to see the sights.
How long are you going for?|Mennyi időre mentek?|HAU LONG ÁR JU GÓING FOR|A2|⏳|How long are you going for?
We'll travel light.|Kevés csomaggal utazunk.|VÍL TREVL LÁJT|B2|🎒|We'll travel light this time.
I need to renew my passport.|Meg kell újítanom az útlevelem.|ÁJ NÍD TU RINJÚ MÁJ PÁSZPORT|B1|🛂|I need to renew my passport.
Shall we hire a car?|Béreljünk autót?|SEL VÍ HÁJER Ö KÁR|B1|🚗|Shall we hire a car?
half board|félpanzió|HÁF BORD|B1|🍽️|half board, please
travel agency|utazási iroda|TREVL ÉJDZSÖNSZI|A2|🧳|We booked at a travel agency.
Let's go somewhere warm.|Menjünk valahova, ahol meleg van.|LETSZ GÓ SZAMVER VORM|A2|☀️|Let's go somewhere warm this winter.
What's the best time to go?|Mikor a legjobb menni?|VOTSZ DZÖ BESZT TÁJM TU GÓ|A2|📅|What's the best time to go to Greece?
We'll need visas.|Vízum kell majd.|VÍL NÍD VÍZÖZ|B1|🛂|We'll need visas for that country.
itinerary|útiterv|ÁJTINERERI|B2|🗺️|Here's our itinerary.
Where are you going on holiday?|Hova mész nyaralni?|VER ÁR JÚ GÓING ON HOLIDÉJ|A1|🏖️|Where are you going on holiday this year?
We're going on a package holiday.|Társasutazásra megyünk.|VÍR GÓING ON Ö PEKIDZS HOLIDÉJ|B1|🧳|We're going on a package holiday to Greece.
We've booked a cottage by the sea.|Foglaltunk egy kis házat a tengerparton.|VÍV BUKT Ö KOTIDZS BÁJ DZSÖ SZÍ|B1|🏡|We've booked a cottage by the sea.
I need a holiday.|Rám fér egy szabadság.|ÁJ NÍD Ö HOLIDÉJ|A2|😩|I'm so tired. I need a holiday.
`;
