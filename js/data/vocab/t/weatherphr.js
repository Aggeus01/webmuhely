// weatherphr. Sor: angol | magyar | kiejtes | szint | emoji | peldamondat | ellentet
export const RAW = `
It's pouring down.|Zuhog az eső.|ITSZ PÓRING DAUN|B1|🌧️|Take an umbrella, it's pouring down.
It's clearing up.|Kitisztul az ég.|ITSZ KLÍRING AP|B1|🌤️|Look, it's clearing up.
It's drizzling.|Szemerkél az eső.|ITSZ DRIZLING|B2|🌦️|It's only drizzling, we can go out.
It's boiling today.|Kánikula van ma.|ITSZ BOJLING TUDÉJ|B1|🥵|It's boiling today, let's go swimming.
It's freezing cold.|Fagyos hideg van.|ITSZ FRÍZING KÓLD|A2|🥶|Wear a hat, it's freezing cold.
What's the forecast for tomorrow?|Mit mond az előrejelzés holnapra?|VOTSZ DZSE FÓRKÁSZT FÓR TUMORÓ|B1|📺|What's the forecast for tomorrow?
It's supposed to rain.|Állítólag esni fog.|ITSZ SZÖPÓZD TU RÉJN|B1|☔|It's supposed to rain this afternoon.
There's a storm coming.|Vihar közeleg.|DZSERZ E SZTÓRM KAMING|B1|⛈️|Close the windows, there's a storm coming.
It's a bit chilly.|Kicsit hűvös van.|ITSZ E BIT CSILI|B1|🧥|It's a bit chilly this morning.
It's very humid.|Nagyon párás az idő.|ITSZ VERI HJÚMID|B2|💦|It's very humid in Budapest in July.
The sun's come out.|Kisütött a nap.|DZSE SZANZ KAM AUT|A2|☀️|Great, the sun's come out!
It's getting dark.|Sötétedik.|ITSZ GETING DÁRK|A2|🌆|It's getting dark, let's go home.
I got soaked.|Bőrig áztam.|ÁJ GOT SZÓKT|B1|💧|I forgot my umbrella and got soaked.
What a lovely day!|Milyen szép nap!|VOT E LAVLI DÉJ|A2|🌞|What a lovely day for a picnic!
It's windy.|Fúj a szél.|ITSZ VINDI|A1|💨|It's windy, hold your hat!
It's foggy.|Ködös az idő.|ITSZ FOGI|A2|🌫️|Drive carefully, it's foggy.
The roads are icy.|Jegesek az utak.|DZSE RÓDZ Á ÁJSZI|B1|🧊|The roads are icy this morning.
It's snowing heavily.|Erősen havazik.|ITSZ SZNÓING HEVILI|B1|❄️|It's snowing heavily in the mountains.
a heatwave|hőség, hőhullám|E HÍTVÉJV|B1|🔥|There's a heatwave in southern Europe.
It's mild for December.|Enyhe az idő decemberhez képest.|ITSZ MÁJLD FÓR DISZEMBÖ|B2|🌡️|It's mild for December.
It looks like rain.|Esőre áll.|IT LUKSZ LÁJK RÉJN|B1|🌥️|It looks like rain. Bring a jacket.
Lovely weather for ducks!|Kacsáknak való idő! (tréfás)|LAVLI VEDZSÖ FÓR DAKSZ|C1|🦆|Lovely weather for ducks, isn't it?
It's sunny.|Napos idő van.|ITSZ SZANI|A2|☀️|It's sunny today.
It's raining.|Esik az eső.|ITSZ RÉJNING|A2|🌧️|Take an umbrella, it's raining.
It's snowing.|Esik a hó.|ITSZ SZNÓING|A2|🌨️|Look, it's snowing!
It's cold today.|Ma hideg van.|ITSZ KÓLD TUDÉJ|A2|🥶|Wear a coat, it's cold today.
It's hot!|Meleg van!|ITSZ HOT|A2|🥵|It's hot! Let's go swimming.
It's cloudy.|Felhős az idő.|ITSZ KLAUDI|A2|☁️|It's cloudy but it isn't raining.
It's a scorcher!|Tűz a nap, kánikula van!|ITSZ Ö SZKORCSER|B2|🥵|It's a scorcher today, 36 degrees!
It's brightening up.|Kezd kitisztulni.|ITSZ BRÁJTÖNING AP|B2|🌤️|It's brightening up, let's go for a walk.
It's bitterly cold.|Csípős hideg van.|ITSZ BITERLI KÓLD|B2|🥶|Wrap up, it's bitterly cold.
There's a nip in the air.|Csíp a levegő.|DZERZ Ö NIP IN DZI ER|B2|🍂|Autumn is coming, there's a nip in the air.
It's close today.|Fülledt idő van.|ITSZ KLÓSZ TUDÉJ|B2|😓|It's close today, there might be a storm.
The heavens opened.|Leszakadt az ég.|DZÖ HEVÖNZ ÓPÖND|B2|⛈️|We were halfway home when the heavens opened.
It's spitting.|Szemerkél.|ITSZ SZPITING|B2|🌦️|It's only spitting, we don't need an umbrella.
It's blowing a gale.|Viharos szél fúj.|ITSZ BLÓING Ö GÉJL|C1|🌬️|Hold on to your hat, it's blowing a gale!
It's absolutely sweltering.|Fullasztó hőség van.|ITSZ EBSZÖLÚTLI SZVELTERING|C1|🥵|It's absolutely sweltering in here.
It's bucketing down.|Dézsából öntik.|ITSZ BAKITING DAUN|C1|🪣|Don't go out, it's bucketing down.
There's a cold snap coming.|Hirtelen lehűlés jön.|DZERZ Ö KÓLD SZNEP KAMING|C1|🥶|Wrap up, there's a cold snap coming.
It's a real pea-souper.|Sűrű, mint a borsóleves (köd).|ITSZ Ö RÍL PÍ SZÚPER|C1|🌫️|Drive carefully, it's a real pea-souper.
The weather's set fair.|Tartósan szép idő lesz.|DZÖ VEDZERZ SZET FER|C1|☀️|The weather's set fair for the weekend.
It's muggy today.|Fülledt idő van ma.|ITSZ MAGI TUDÉJ|C1|😓|It's muggy today, I can't breathe.
A storm is brewing.|Vihar készülődik.|Ö SZTORM IZ BRÚING|C1|⛈️|Look at those clouds, a storm is brewing.
It's perishing out there!|Dermesztő hideg van kint!|ITSZ PERISING AUT DZER|C1|❄️|Close the door, it's perishing out there!
It's cold.|Hideg van.|ITSZ KÓLD|A1|🥶|It's cold. Wear a coat.
It's hot.|Meleg van.|ITSZ HOT|A1|🥵|It's hot in July.
What's the weather like?|Milyen az idő?|VOTSZ DZÖ VEDZER LÁJK|A1|🌤️|What's the weather like in London?
It's a nice day.|Szép nap van.|ITSZ Ö NÁJSZ DÉJ|A1|😊|It's a nice day. Let's go out.
It's warm.|Meleg van (kellemes).|ITSZ VORM|A1|🌞|It's warm today.
It's windy today.|Fúj a szél ma.|ITSZ VINDI TUDÉJ|A1|🌬️|It's windy today.
It's a cold day.|Hideg nap van.|ITSZ Ö KÓLD DÉJ|A1|🥶|It's a cold day.
It's dark.|Sötét van.|ITSZ DÁRK|A1|🌑|It's dark at six.
It's very hot today.|Ma nagyon meleg van.|ITSZ VERI HOT TUDÉJ|A1|🥵|It's very hot today.
It's lovely and warm.|Kellemesen meleg van.|ITSZ LAVLI END VORM|A2|🌞|It's lovely and warm today.
It's going to snow.|Havazni fog.|ITSZ GÓING TU SZNÓ|A2|❄️|Look at the sky. It's going to snow.
The wind is picking up.|Feltámad a szél.|DZÖ VIND IZ PIKING AP|B2|🌬️|The wind is picking up.
We had a lot of rain.|Sok eső esett.|VÍ HED Ö LOT OV RÉJN|A2|🌧️|We had a lot of rain last week.
It's below zero.|Fagypont alatt van.|ITSZ BILÓ ZÍRÓ|A2|🥶|It's below zero tonight.
What a miserable day!|Micsoda nyomorult idő!|VOT Ö MIZERÖBL DÉJ|B1|🌧️|What a miserable day!
It's a bit cloudy.|Kicsit felhős.|ITSZ Ö BIT KLAUDI|A2|⛅|It's a bit cloudy, but warm.
The forecast says ...|Az előrejelzés szerint ...|DZÖ FORKÁSZT SZEZ|B1|📺|The forecast says rain tomorrow.
It's raining heavily.|Erősen esik.|ITSZ RÉJNING HEVILI|B1|☔|It's raining heavily.
There's thunder and lightning.|Mennydörög és villámlik.|DZERZ THANDER END LÁJTNING|B1|⛈️|There's thunder and lightning outside.
It's thirty degrees.|Harminc fok van.|ITSZ THÖRTI DIGRÍZ|A2|🌡️|It's thirty degrees in the shade.
`;
