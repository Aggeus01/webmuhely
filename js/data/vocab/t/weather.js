// Idojaras, evszakok. Sor: angol | magyar | kiejtes | szint | emoji | peldamondat | ellentet
export const RAW = `
weather|időjárás|VEDZSER|A1|🌦️|What's the weather like today?
sunny|napos|SZANI|A1|☀️|It's sunny and warm.
cloudy|felhős|KLAUDI|A1|☁️|It's cloudy, but it isn't raining.
rainy|esős|RÉJNI|A1|🌧️|It was a rainy day.
windy|szeles|VINDI|A1|💨|It's very windy on the hill.
foggy|ködös|FOGI|A2|🌫️|It's foggy this morning, drive carefully.
snowy|havas|SZNÓUI|A2|🌨️|The mountains are snowy in winter.
rain|eső; esik az eső|RÉJN|A1|🌧️|It's raining again.
snow|hó; havazik|SZNÓU|A1|❄️|The children are playing in the snow.
wind|szél|VIND|A1|💨|The wind is very strong today.
cloud|felhő|KLAUD|A1|☁️|There isn't a cloud in the sky.
fog|köd|FOG|A2|🌫️|The fog was so thick, we couldn't see anything.
storm|vihar|SZTÓRM|A2|⛈️|There was a big storm last night.
thunder|mennydörgés|SZANDER|A2|🌩️|The dog is afraid of thunder.
lightning|villám|LÁJTNING|A2|⚡|The tree was hit by lightning.
ice|jég|ÁJSZ|A1|🧊|Be careful, there's ice on the road.
rainbow|szivárvány|RÉJNBÓU|A2|🌈|Look, a rainbow!
hot|forró, meleg|HOT|A1|🥵|It's very hot today.|cold
warm|meleg|VÓRM|A1|🌤️|It's warm and sunny.|cool
cool|hűvös|KÚL|A2|🍃|It's a bit cool in the evening.|warm
cold|hideg|KÓULD|A1|🥶|It's cold outside, wear a coat.|hot
freezing|fagyos, nagyon hideg|FRÍZING|A2|🥶|It's freezing! Close the window.
wet|nedves, vizes|VET|A2|💦|My shoes are wet.|dry
dry|száraz|DRÁJ|A2|🏜️|The summer was very dry.|wet
degree|fok|DIGRÍ|A2|🌡️|It's 30 degrees today.
forecast|előrejelzés|FÓRKÁSZT|A2|📺|The weather forecast says it will rain.
season|évszak|SZÍZN|A1|🍂|Which season do you like best?
spring|tavasz|SZPRING|A1|🌷|The flowers come out in spring.
summer|nyár|SZAMER|A1|🏖️|We go to Lake Balaton every summer.
autumn|ősz|ÓTÖM|A1|🍂|The leaves fall in autumn.
winter|tél|VINTER|A1|⛄|It snows in winter.
climate|éghajlat|KLÁJMIT|A2|🌍|The climate is changing.
umbrella|esernyő|AMBRELÖ|A1|☂️|Don't forget your umbrella.
shine|süt (a nap), ragyog|SÁJN|A2|☀️|The sun is shining.
shower|zápor|SAUER|B1|🌦️|There will be showers in the afternoon.
pour|zuhog (eső)|PÓR|B1|🌧️|It's pouring with rain.
drizzle|szemerkél|DRIZL|B1|🌦️|It's only drizzling, we don't need an umbrella.
breeze|szellő|BRÍZ|B1|🍃|There's a nice cool breeze.
hail|jégeső|HÉJL|B1|🧊|The hail damaged the cars.
frost|fagy, dér|FROSZT|B1|❄️|There was frost on the grass this morning.
heatwave|hőség, kánikula|HÍTVÉJV|B1|🥵|There's a heatwave in Europe.
humid|párás|HJÚMID|B1|💦|It's hot and humid today.|dry
mild|enyhe|MÁJLD|B1|🌤️|The winter was very mild this year.|severe
chilly|hűvös, csípős|CSILI|B1|🥶|It's a bit chilly this morning.
boiling|tűző hőség (forró)|BOJLING|B1|🔥|It's boiling today!|freezing
clear|tiszta, derült|KLÍR|B1|🌌|The sky is clear tonight.|cloudy
bright|napos, világos|BRÁJT|B1|☀️|It's a bright sunny day.
gloomy|borongós|GLÚMI|B1|🌫️|It's a gloomy, grey day.
blow|fúj (szél)|BLÓU|B1|💨|The wind is blowing hard.
melt|elolvad|MELT|B1|☀️|The snow is melting.|freeze
freeze|megfagy|FRÍZ|B1|🧊|The lake froze last winter.|melt
temperature|hőmérséklet|TEMPRÖCSÖR|B1|🌡️|The temperature dropped below zero.
below zero|fagypont alatt|BILÓU ZÍRÓU|B1|🥶|It's five degrees below zero.
snowflake|hópehely|SZNÓUFLÉJK|B1|❄️|Every snowflake is different.
puddle|tócsa|PADL|B1|💧|The kids love jumping in puddles.
sunshine|napsütés|SZANSÁJN|B1|🌞|Let's enjoy the sunshine.
mist|pára, könnyű köd|MISZT|B1|🌫️|There was mist over the lake.
hurricane|hurrikán|HARIKÖN|B1|🌀|The hurricane hit Florida.
drought|aszály|DRAUT|B1|🏜️|The drought killed the crops.
mild climate|enyhe éghajlat|MÁJLD KLÁJMIT|B2|🌤️|The south of England has a mild climate.
tropical|trópusi|TROPIKÖL|B2|🌴|It was a tropical storm.
overcast|borult, felhős|ÓUVERKÁSZT|B2|☁️|The sky was overcast all day.
showery|záporos|SAUERI|B2|🌦️|It will be showery in the afternoon.
sleet|ónos eső, havas eső|SZLÍT|B2|🌨️|Rain turned to sleet in the evening.
blizzard|hóvihar|BLIZERD|B2|🌨️|The blizzard closed the roads.
gale|viharos szél|GÉJL|B2|💨|Gales are expected on the coast.
tornado|tornádó|TÓRNÉJDÓU|B2|🌪️|A tornado destroyed several houses.
thunderstorm|zivatar|SZANDERSZTÓRM|B2|⛈️|There was a thunderstorm last night.
downpour|felhőszakadás|DAUNPÓR|B2|🌧️|We got caught in a downpour.
scorching|perzselő|SZKÓRCSING|B2|🔥|It was a scorching hot day.
sweltering|fullasztó (hőség)|SZVELTERING|B2|🥵|It's sweltering in the office.
icy|jeges|ÁJSZI|B2|🧊|The roads are icy this morning.
slippery|csúszós|SZLIPERI|B2|⚠️|Be careful, the floor is slippery.
visibility|látótávolság|VIZIBILITI|B2|🌫️|Visibility was poor because of the fog.
humidity|páratartalom|HJÚMIDITI|B2|💦|The humidity is 90% today.
unpredictable|kiszámíthatatlan|ANPRIDIKTÖBL|B2|🎲|British weather is very unpredictable.|predictable
changeable|változékony|CSÉJNDZSÖBL|B2|🌦️|The weather is changeable in April.
clear up|kitisztul (idő)|KLÍR AP|B2|🌤️|It will clear up in the afternoon.
brighten up|kiderül|BRÁJTN AP|B2|☀️|Let's hope it brightens up later.
pour down|zuhog|PÓR DAUN|B2|🌧️|It poured down all weekend.
heat stroke|hőguta|HÍT SZTRÓUK|B2|🥵|Drink water to avoid heat stroke.
climate change|klímaváltozás|KLÁJMIT CSÉJNDZS|B2|🌍|Climate change affects us all.
natural disaster|természeti katasztrófa|NECSRÖL DIZÁSZTER|B2|🌋|Floods and earthquakes are natural disasters.
precipitation|csapadék|PRISZIPITÉJSÖN|C1|🌧️|There's a 60% chance of precipitation.
torrential|szakadó, özönvízszerű|TÖRENSÖL|C1|🌧️|Torrential rain caused floods.
sultry|fülledt|SZALTRI|C1|🥵|A hot, sultry evening.
balmy|enyhe, kellemes (idő)|BÁMI|C1|🌴|A balmy summer night.
inclement|zord (időjárás)|INKLEMÖNT|C1|⛈️|The match was cancelled due to inclement weather.
crisp|friss, csípős (levegő)|KRISZP|C1|🍂|A crisp autumn morning.
bleak|sivár, zord|BLÍK|C1|🌫️|A bleak winter day.
torrid|perzselő|TORID|C1|☀️|The torrid heat of the desert.
gust|széllökés|GASZT|C1|💨|A gust of wind blew my hat off.
cloudburst|felhőszakadás|KLAUDBÖRSZT|C1|🌧️|A sudden cloudburst soaked us.
frostbite|fagyási sérülés|FROSZTBÁJT|C1|🥶|The climbers suffered from frostbite.
cold snap|hirtelen lehűlés|KÓULD SZNEP|C1|❄️|A cold snap killed the early flowers.
heat haze|hőség okozta légremegés|HÍT HÉJZ|C1|🌫️|The road shimmered in the heat haze.
meteorologist|meteorológus|MÍTIÖROLÖDZSISZT|C1|📡|Meteorologists predict a hot summer.
monsoon|monszun|MONSZÚN|C1|🌧️|The monsoon season starts in June.
smog|szmog|SZMOG|C1|🏭|Smog covered the city.
subside|csillapodik|SZÖBSZÁJD|C1|🌬️|The storm began to subside.
abate|alábbhagy|ÖBÉJT|C1|🌧️|The rain showed no sign of abating.
cloudless|felhőtlen|KLAUDLESZ|B2|☀️|A cloudless sky.
thaw|olvadás, enged (fagy)|TÓ|C1|💧|The thaw came in March.
flood warning|árvízriasztás|FLAD VORNING|B2|🚨|There's a flood warning for the river.
weather report|időjárás-jelentés|VEDZER RIPORT|A2|📺|Did you see the weather report?
it's getting dark|sötétedik|ITSZ GETING DÁRK|A2|🌆|It's getting dark early.
dull|borongós, szürke|DAL|B2|🌥️|It was a dull, grey day.
pleasant|kellemes|PLEZENT|B1|🙂|The weather is pleasant today.
soaked|bőrig ázott|SZÓKT|B2|💦|I got soaked in the rain.
sky|ég, égbolt|SZKÁJ|A1|🌤️|The sky is blue.
sun|nap|SZAN|A1|☀️|The sun is shining.
it's raining|esik az eső|ITSZ RÉJNING|A1|🌧️|Take an umbrella, it's raining.
it's snowing|esik a hó|ITSZ SZNÓING|A1|🌨️|Look! It's snowing!
weather app|időjárás-alkalmazás|VEDZER EP|A2|📱|Check the weather app.
lightning rod|villámhárító|LÁJTNING ROD|C1|⚡|The church has a lightning rod.
hailstone|jégeső szem|HÉJLSZTÓN|B2|🧊|hailstones as big as eggs
snowdrift|hótorlasz|SZNÓDRIFT|B2|❄️|a car stuck in a snowdrift
slush|latyak|SZLAS|B2|💧|slush on the pavement
icicle|jégcsap|ÁJSZIKL|B1|🧊|icicles on the roof
black ice|ónos jég|BLEK ÁJSZ|B2|🧊|Watch out for black ice.
haze|pára|HÉJZ|B2|🌫️|a heat haze
flood|árvíz|FLAD|B1|🌊|The flood destroyed the village.
typhoon|tájfun|TÁJFÚN|B2|🌀|a typhoon in Japan
muggy|fülledt|MAGI|B2|😓|It's so muggy today.
damp|nyirkos|DEMP|B1|💧|a damp day
Celsius|Celsius|SZELSZIÖSZ|A2|🌡️|25 degrees Celsius
Indian summer|vénasszonyok nyara|INDIÖN SZAMER|C1|🍂|We're having an Indian summer.
sunny spell|napos időszak|SZANI SZPEL|B2|🌤️|showers and sunny spells
weather warning|időjárási figyelmeztetés|VEDZER VORNING|B1|⚠️|a weather warning for snow
yellow warning|sárga figyelmeztetés|JELÓ VORNING|B2|🟡|a yellow warning for wind
red warning|piros figyelmeztetés|RED VORNING|B2|🔴|a red warning for heat
storm warning|viharjelzés|SZTORM VORNING|B1|⛈️|a storm warning on the lake
heat warning|hőségriasztás|HÍT VORNING|B1|🥵|a heat warning for Budapest
high pressure|magasnyomás|HÁJ PRESER|B2|🌞|an area of high pressure
low pressure|alacsony nyomás|LÓ PRESER|B2|🌧️|low pressure brings rain
cold front|hidegfront|KÓLD FRANT|B2|🥶|A cold front is coming.
warm front|melegfront|VORM FRANT|B2|🌡️|a warm front from the south
wind chill|hőérzet (szél miatt)|VIND CSIL|C1|🌬️|With the wind chill, it feels like -10.
UV index|UV-index|JÚ VÍ INDEKSZ|B2|☀️|The UV index is high today.
pollen count|pollenszám|POLÖN KAUNT|B2|🌼|a high pollen count
rainfall|csapadék (eső)|RÉJNFÓL|B2|🌧️|heavy rainfall
snowfall|havazás|SZNÓFÓL|B1|❄️|a heavy snowfall
sunshine hours|napsütéses órák|SZANSÁJN AUERZ|B2|🌞|ten hours of sunshine
record temperature|rekordhőmérséklet|REKORD TEMPRÖCSER|B2|🌡️|a new record temperature
above average|átlag feletti|ÖBAV EVÖRIDZS|B1|📈|above average temperatures
It's pouring.|Ömlik az eső.|ITSZ PORING|B1|🌧️|Take an umbrella, it's pouring.
It's drizzling.|Szemerkél.|ITSZ DRIZLING|B1|🌦️|It's only drizzling.
raining cats and dogs|esik, mintha dézsából öntenék|RÉJNING KETSZ END DOGZ|B2|🐱|It's raining cats and dogs!
a nip in the air|csípős a levegő|Ö NIP IN DZI ER|C1|🥶|There's a nip in the air.
clear skies|tiszta égbolt|KLÍR SZKÁJZ|A2|🌌|clear skies tonight
cloudless sky|felhőtlen ég|KLAUDLESZ SZKÁJ|B1|☀️|a cloudless sky
grey skies|szürke ég|GRÉJ SZKÁJZ|A2|☁️|grey skies all day
scattered showers|szórványos zápor|SZKETERD SAUERZ|B2|🌦️|scattered showers in the afternoon
heavy showers|heves záporok|HEVI SAUERZ|B1|🌧️|heavy showers later
sunny intervals|napos időszakok|SZANI INTÖRVÖLZ|B2|🌤️|cloud with sunny intervals
patchy fog|foltokban köd|PECSI FOG|B2|🌫️|patchy fog in the morning
freezing fog|zúzmarás köd|FRÍZING FOG|B2|🌫️|Freezing fog makes roads icy.
ground frost|talajmenti fagy|GRAUND FROSZT|C1|❄️|a ground frost overnight
hard frost|erős fagy|HÁRD FROSZT|B2|🧊|a hard frost
light breeze|gyenge szellő|LÁJT BRÍZ|A2|🍃|a light breeze
strong winds|erős szél|SZTRONG VINDZ|A2|💨|strong winds tonight
gale-force winds|viharos szél|GÉJL FORSZ VINDZ|C1|🌪️|gale-force winds on the coast
thunder and lightning|mennydörgés és villámlás|THANDER END LÁJTNING|A2|⛈️|thunder and lightning all night
flash flood|villámárvíz|FLES FLAD|B2|🌊|a flash flood in the valley
hailstorm|jégeső|HÉJLSZTORM|B1|🧊|a sudden hailstorm
sandstorm|homokvihar|SZENDSZTORM|B1|🏜️|a sandstorm in the desert
snowstorm|hóvihar|SZNÓSZTORM|A2|🌨️|a big snowstorm
ice storm|ónos eső (vihar)|ÁJSZ SZTORM|B2|🧊|an ice storm
freak weather|szélsőséges időjárás|FRÍK VEDZER|C1|🌀|freak weather in June
mild winter|enyhe tél|MÁJLD VINTER|B1|🌤️|a mild winter
harsh winter|kemény tél|HÁRS VINTER|B2|❄️|a harsh winter
weatherman|meteorológus (tévés)|VEDZERMEN|B1|📺|The weatherman said rain.
rain gauge|csapadékmérő|RÉJN GÉJDZS|C1|🌧️|Check the rain gauge.
weathervane|szélkakas|VEDZERVÉJN|C1|🐓|a weathervane on the roof
What's the weather like today?|Milyen idő van ma?|VOTSZ DZSÖ VEDZSER LÁJK TUDÉJ|A1|🌤️|What's the weather like today? It's sunny.
It's pouring with rain.|Szakad az eső.|ITSZ PORING VIDZS RÉJN|B1|🌧️|Take an umbrella, it's pouring with rain.
It's freezing outside.|Kint fagyos hideg van.|ITSZ FRÍZING AUTSZÁJD|A2|🥶|Wear a coat, it's freezing outside.
It looks like rain.|Úgy néz ki, esni fog.|IT LUKSZ LÁJK RÉJN|B1|☁️|It looks like rain, let's go home.
The sun's coming out.|Kisüt a nap.|DZSÖ SZANZ KAMING AUT|A2|🌤️|Look, the sun's coming out!
It's supposed to snow tomorrow.|Állítólag holnap havazni fog.|ITSZ SZÖPÓZD TU SZNÓ TÖMORÓ|B1|❄️|It's supposed to snow tomorrow.
What's the forecast for the weekend?|Mit mond az előrejelzés hétvégére?|VOTSZ DZSÖ FORKÁSZT FOR DZSÖ VÍKEND|B1|📺|What's the forecast for the weekend?
I got soaked on the way home.|Hazafelé bőrig áztam.|ÁJ GOT SZÓKT ON DZSÖ VÉJ HÓM|B2|💦|I got soaked on the way home.
It's really muggy today.|Nagyon fülledt az idő ma.|ITSZ RIÖLI MAGI TUDÉJ|B2|🥵|It's really muggy today.
The temperature dropped below zero.|A hőmérséklet nulla fok alá esett.|DZSÖ TEMPRÖCSER DROPT BILÓ ZÍRÓ|B1|🌡️|Last night the temperature dropped below zero.
We're in for a heatwave.|Hőhullám vár ránk.|VÍR IN FOR Ö HÍTVÉJV|B2|☀️|According to the forecast, we're in for a heatwave.
The roads are icy, drive carefully.|Jegesek az utak, vezess óvatosan.|DZSÖ RÓDZ ÁR ÁJSZI DRÁJV KERFULI|B1|🧊|The roads are icy, drive carefully.
It cleared up in the afternoon.|Délutánra kitisztult.|IT KLÍRD AP IN DZSI ÁFTERNÚN|B2|🌤️|It rained all morning but cleared up in the afternoon.
There's a storm brewing.|Vihar készülődik.|DZSERZ Ö SZTORM BRÚING|C1|⛈️|Look at those clouds, there's a storm brewing.
It's been a mild winter.|Enyhe tél volt.|ITSZ BÍN Ö MÁJLD VINTER|B1|🌨️|It's been a mild winter this year.
The fog has lifted.|Felszállt a köd.|DZSÖ FOG HEZ LIFTID|B2|🌫️|We can go now, the fog has lifted.
I can't stand this humidity.|Ki nem állhatom ezt a páratartalmat.|ÁJ KÁNT SZTEND DZSISZ HJUMIDITI|B2|💧|I can't stand this humidity.
`;
