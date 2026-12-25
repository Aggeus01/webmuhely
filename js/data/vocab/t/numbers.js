// Szamok, ido, datum. Sor: angol | magyar | kiejtes | szint | emoji | peldamondat | ellentet
export const RAW = `
one|egy|VAN|A1|1️⃣|I have one brother.
two|kettő|TÚ|A1|2️⃣|Two coffees, please.
three|három|SZRÍ|A1|3️⃣|I have three cats.
four|négy|FÓR|A1|4️⃣|We are a family of four.
five|öt|FÁJV|A1|5️⃣|The shop opens at five.
six|hat|SZIKSZ|A1|6️⃣|I get up at six.
seven|hét (szám)|SZEVN|A1|7️⃣|There are seven days in a week.
eight|nyolc|ÉJT|A1|8️⃣|School starts at eight.
nine|kilenc|NÁJN|A1|9️⃣|My son is nine years old.
ten|tíz|TEN|A1|🔟|Count to ten.
eleven|tizenegy|ILEVN|A1|🔢|There are eleven players in a football team.
twelve|tizenkettő|TVELV|A1|🔢|There are twelve months in a year.
thirteen|tizenhárom|SZÖRTÍN|A1|🔢|She's thirteen.
fifteen|tizenöt|FIFTÍN|A1|🔢|The bus comes every fifteen minutes.
twenty|húsz|TVENTI|A1|🔢|I'm twenty years old.
thirty|harminc|SZÖRTI|A1|🔢|It's thirty degrees today.
forty|negyven|FÓRTI|A1|🔢|My dad is forty.
fifty|ötven|FIFTI|A1|🔢|It costs fifty euros.
hundred|száz|HANDRED|A1|💯|A hundred people came to the party.
thousand|ezer|SZAUZND|A1|🔢|It costs three thousand forints.
million|millió|MILJÖN|A2|🔢|Budapest has nearly two million people.
first|első|FÖRSZT|A1|🥇|This is my first time in London.|last
second|második; másodperc|SZEKÖND|A1|🥈|Wait a second!
third|harmadik|SZÖRD|A1|🥉|We live on the third floor.
last|utolsó; múlt|LÁSZT|A1|🔚|This is the last bus tonight.|first
next|következő|NEKSZT|A1|⏭️|See you next week!
half|fél|HÁF|A1|🌓|It's half past six.
quarter|negyed|KVÓRTER|A2|🕒|It's a quarter to three.
time|idő|TÁJM|A1|⏰|What time is it?
o'clock|óra (egész)|Ö KLOK|A1|🕐|It's ten o'clock.
minute|perc|MINIT|A1|⏱️|Wait a minute.
hour|óra (időtartam)|AUER|A1|⏳|The film is two hours long.
day|nap|DÉJ|A1|📅|I work eight hours a day.
week|hét (idő)|VÍK|A1|🗓️|See you next week.
month|hónap|MANSZ|A1|📆|I'm going on holiday next month.
year|év|JÍR|A1|📅|I've lived here for ten years.
date|dátum; randevú|DÉJT|A1|📅|What's the date today?
calendar|naptár|KELENDER|A2|📆|Write it in your calendar.
today|ma|TUDÉJ|A1|📍|Today is Monday.
tomorrow|holnap|TUMORÓU|A1|➡️|See you tomorrow!|yesterday
yesterday|tegnap|JESZTERDÉJ|A1|⬅️|I saw her yesterday.|tomorrow
morning|reggel, délelőtt|MÓRNING|A1|🌅|I drink coffee in the morning.
afternoon|délután|ÁFTERNÚN|A1|🌤️|See you this afternoon.
evening|este|ÍVNING|A1|🌆|What are you doing this evening?
night|éjszaka|NÁJT|A1|🌙|I can't sleep at night.
midnight|éjfél|MIDNÁJT|A2|🕛|The party ended at midnight.
Monday|hétfő|MANDÉJ|A1|📅|I have English on Monday.
Tuesday|kedd|TJÚZDÉJ|A1|📅|The museum is closed on Tuesday.
Wednesday|szerda|VENZDÉJ|A1|📅|We have a test on Wednesday.
Thursday|csütörtök|SZÖRZDÉJ|A1|📅|I go swimming on Thursday.
Friday|péntek|FRÁJDÉJ|A1|📅|Thank goodness it's Friday!
Saturday|szombat|SZETERDÉJ|A1|📅|I sleep late on Saturday.
Sunday|vasárnap|SZANDÉJ|A1|📅|We visit my grandma on Sunday.
January|január|DZSENJUERI|A1|❄️|My birthday is in January.
February|február|FEBRUERI|A1|❄️|February is the shortest month.
March|március|MÁRCS|A1|🌱|Spring starts in March.
April|április|ÉJPRIL|A1|🌷|It often rains in April.
May|május|MÉJ|A1|🌸|We have exams in May.
June|június|DZSÚN|A1|☀️|School ends in June.
July|július|DZSULÁJ|A1|🏖️|We go on holiday in July.
August|augusztus|ÓGESZT|A1|🌞|August is very hot here.
September|szeptember|SZEPTEMBER|A1|🍂|School starts in September.
October|október|OKTÓUBER|A1|🎃|The leaves fall in October.
November|november|NÓUVEMBER|A1|🌧️|November is grey and rainy.
December|december|DISZEMBER|A1|🎄|Christmas is in December.
ago|ezelőtt|ÖGÓU|A2|⏪|I met him two years ago.
soon|hamarosan|SZÚN|A2|🔜|See you soon!
dozen|tucat|DAZN|B1|🥚|A dozen eggs, please.
pair|pár (kettő)|PER|B1|🧦|A pair of shoes.
couple|pár, néhány|KAPL|B1|✌️|I'll be there in a couple of minutes.
billion|milliárd|BILJÖN|B1|🔢|There are 8 billion people in the world.
percent|százalék|PERSZENT|B1|💯|Fifty percent of students passed.
average|átlag; átlagos|EVRIDZS|B1|📊|The average age is 35.
total|teljes, összesen|TÓUTL|B1|➕|The total cost is 20,000 forints.
amount|mennyiség, összeg|ÖMAUNT|B1|💰|A large amount of money.
number|szám|NAMBER|B1|🔢|What's your phone number?
twice|kétszer|TVÁJSZ|B1|✌️|I've been to London twice.
once|egyszer|VANSZ|B1|☝️|I go swimming once a week.
decade|évtized|DEKÉJD|B1|📆|The town changed a lot in the last decade.
century|évszázad|SZENCSERI|B1|🏰|The castle was built in the 13th century.
fortnight|két hét|FÓRTNÁJT|B1|🗓️|We're going on holiday for a fortnight.
weekday|hétköznap|VÍKDÉJ|B1|📅|The shop is open on weekdays.
daily|napi, naponta|DÉJLI|B1|📰|A daily newspaper.
weekly|heti, hetente|VÍKLI|B1|🗓️|We have a weekly meeting.
monthly|havi, havonta|MANSZLI|B1|📆|What's your monthly salary?
annual|éves|ENJUÖL|B1|📅|The annual festival is in July.
recently|mostanában, nemrég|RÍSZNTLI|B1|🕒|Have you seen any good films recently?
lately|mostanában|LÉJTLI|B1|🕒|I've been very tired lately.
nowadays|manapság|NAUÖDÉJZ|B1|📱|Nowadays everybody has a smartphone.
in the past|a múltban|IN DZSÖ PÁSZT|B1|⏪|In the past, people wrote letters.
in the future|a jövőben|IN DZSÖ FJÚCSER|B1|⏩|In the future, cars will drive themselves.
at the moment|jelenleg|ET DZSÖ MÓUMENT|B1|⏸️|I'm busy at the moment.
immediately|azonnal|IMÍDIÖTLI|B1|⚡|Call me immediately!
eventually|végül (hosszú idő után)|IVENCSUÖLI|B1|🏁|Eventually we found the hotel.
meanwhile|közben|MÍNVÁJL|B1|⏳|Meanwhile, the rain stopped.
afterwards|utána|ÁFTERVÖRDZ|B1|➡️|We had dinner and afterwards we went for a walk.
deadline|határidő|DEDLÁJN|B1|⏰|The deadline is Friday at noon.
approximately|körülbelül|ÖPROKSZIMÖTLI|B2|≈|The trip takes approximately three hours.
roughly|nagyjából|RAFLI|B2|≈|Roughly 200 people came.
majority|többség|MÖDZSORITI|B2|📊|The majority of students passed.
proportion|arány, rész|PRÖPÓRSÖN|B2|🥧|A large proportion of the money went on rent.
ratio|arány (számarány)|RÉJSIÓU|B2|➗|The ratio of teachers to students is 1 to 10.
figure|szám, adat|FIGER|B2|📈|The latest figures show a rise in prices.
statistics|statisztika|SZTÖTISZTIKSZ|B2|📊|According to statistics, women live longer.
double|kétszeres; megduplázódik|DABL|B2|✖️|Prices have doubled.
triple|háromszoros|TRIPL|B2|3️⃣|Sales tripled last year.
increase|növekedés; növekszik|INKRÍSZ|B2|📈|There was a 10% increase in sales.|decrease
decrease|csökkenés; csökken|DIKRÍSZ|B2|📉|The number of smokers has decreased.|increase
fraction|tört, töredék|FREKSÖN|B2|➗|Only a fraction of the money was found.
odd number|páratlan szám|OD NAMBER|B2|1️⃣|Three is an odd number.|even number
even number|páros szám|ÍVN NAMBER|B2|2️⃣|Eight is an even number.|odd number
calculate|kiszámol|KELKJULÉJT|B2|🧮|Calculate the total cost.
estimate|becslés; megbecsül|ESZTIMÉJT|B2|🤔|Can you estimate the cost?
measure|mér|MEZSER|B2|📏|Measure the room before you buy a carpet.
millennium|évezred|MILENIÖM|B2|🎆|We celebrated the new millennium.
in the long run|hosszú távon|IN DZSÖ LONG RAN|B2|🛤️|It'll be cheaper in the long run.
for the time being|egyelőre|FÓR DZSÖ TÁJM BÍING|B2|⏸️|I'm staying here for the time being.
from time to time|időnként|FROM TÁJM TU TÁJM|B2|🔁|We meet from time to time.
in no time|pillanatok alatt|IN NÓU TÁJM|B2|⚡|We'll be there in no time.
overdue|lejárt, késedelmes|ÓUVERDJÚ|B2|⏰|The library book is overdue.
punctual|pontos|PANKCSUÖL|B2|🕐|The trains are very punctual here.
negligible|elhanyagolható|NEGLIDZSIBL|C1|🤏|The difference is negligible.
substantial|jelentős, tetemes|SZÖBSZTENSÖL|C1|💰|A substantial amount of money.
marginal|csekély, marginális|MÁRDZSINÖL|C1|📉|A marginal increase.
surge|hirtelen megugrás|SZÖRDZS|C1|📈|A surge in demand.
plummet|zuhan (érték)|PLAMIT|C1|📉|Prices plummeted.|soar
soar|szárnyal, megugrik|SZÓR|C1|🚀|House prices have soared.|plummet
fluctuate|ingadozik|FLAKCSUÉJT|C1|〰️|Exchange rates fluctuate daily.
peak|csúcspont; tetőzik|PÍK|C1|⛰️|Sales peaked in December.
dwindle|megfogyatkozik|DVINDL|C1|📉|Their savings dwindled.
exceed|meghalad|IKSZÍD|C1|⬆️|The cost must not exceed 1 million forints.
quota|kvóta, keret|KVÓUTÖ|C1|📊|We have a monthly sales quota.
tally|összesítés; egyezik|TELI|C1|🧮|The final tally was 52 votes.
interim|ideiglenes, átmeneti|INTERIM|C1|⏸️|An interim report.
imminent|küszöbön álló|IMINÖNT|C1|⏰|The storm is imminent.
prolonged|elhúzódó|PRÖLONGD|C1|⏳|A prolonged period of drought.
intermittent|szakaszos, időnként jelentkező|INTERMITÖNT|C1|🔁|Intermittent rain.
simultaneously|egyidejűleg|SZIMÖLTÉJNIÖSZLI|C1|⏯️|They spoke simultaneously.
henceforth|mostantól fogva|HENSZFÓRSZ|C1|➡️|Henceforth, all meetings will be online.
plus|meg, plusz|PLASZ|A2|➕|Two plus two is four.
minus|mínusz|MÁJNÖSZ|A2|➖|Ten minus three is seven.
zero|nulla|ZÍRÓ|A2|0️⃣|The temperature is zero today.
fourteen|tizennégy|FORTÍN|A2|🔢|My son is fourteen.
eighty|nyolcvan|ÉJTI|A2|🔢|My grandma is eighty.
`;
