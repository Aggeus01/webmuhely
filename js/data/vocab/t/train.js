// train. Sor: angol | magyar | kiejtes | szint | emoji | peldamondat | ellentet
export const RAW = `
platform|peron, vágány|PLETFÓRM|A2|🚉|The train leaves from platform 4.
carriage|vagon, kocsi|KERIDZS|B1|🚃|We're in carriage C.
ticket inspector|jegyellenőr, kalauz|TIKIT INSZPEKTÖ|B1|🎫|The ticket inspector checked our tickets.
timetable|menetrend|TÁJMTÉJBL|A2|📅|Check the timetable online.
delay|késés|DILÉJ|B1|⏳|There's a 20-minute delay.
change trains|átszáll|CSÉJNDZS TRÉJNZ|A2|🔁|You have to change trains in Győr.
direct train|közvetlen vonat|DÁJREKT TRÉJN|B1|➡️|Is there a direct train to Vienna?
first class|első osztály|FÖRSZT KLÁSZ|A2|💺|A first-class ticket.
seat reservation|helyjegy|SZÍT REZÖVÉJSN|B1|🪑|Do I need a seat reservation?
sleeper train|hálókocsis vonat|SZLÍPÖ TRÉJN|B2|🛏️|We took the sleeper train to Venice.
departure board|indulási tábla|DIPÁRCSÖ BÓRD|B1|🪧|Look at the departure board.
miss the train|lekési a vonatot|MISZ DZSE TRÉJN|A2|🏃|Hurry or we'll miss the train!
catch the train|eléri a vonatot|KECS DZSE TRÉJN|A2|🚆|We caught the 8:15 train.
Is this seat free?|Szabad ez a hely?|IZ DZSISZ SZÍT FRÍ|A1|💺|Excuse me, is this seat free?
Which platform for Szeged?|Melyik vágányról megy a szegedi?|VICS PLETFÓRM FÓR SZEGED|A2|❓|Which platform for Szeged, please?
The next station is ...|A következő állomás ...|DZSE NEKSZT SZTÉJSN IZ|A2|🔊|The next station is Kelenföld.
luggage rack|csomagtartó (vonaton)|LAGIDZS REK|B1|🧳|Put your bag on the luggage rack.
dining car|étkezőkocsi|DÁJNING KÁR|B1|🍽️|Let's get coffee in the dining car.
railway station|vasútállomás|RÉJLVÉJ SZTÉJSN|A2|🚉|The railway station is in the centre.
season ticket|bérlet|SZÍZN TIKIT|B1|🎫|I buy a monthly season ticket.
cancelled|törölve (járat)|KENSZLD|B1|❌|The 10:30 train is cancelled.
rail replacement bus|vonatpótló busz|RÉJL RIPLÉJSZMENT BASZ|C1|🚌|There's a rail replacement bus this weekend.
ticket|jegy|TIKIT|A2|🎫|A ticket to Győr, please.
sleeper|hálókocsi|SZLÍPER|B2|🛏️|We took the sleeper to Vienna.
conductor|kalauz|KÖNDAKTER|B2|🎫|The conductor checked our tickets.
buffet|büfékocsi|BUFÉJ|B2|☕|There's a buffet car on this train.
derailment|kisiklás|DIRÉJLMÖNT|B2|🚂|There was a derailment near Győr.
commuter|ingázó|KÖMJÚTER|B2|🚆|The train was full of commuters.
interchange|átszállóhely|INTERCSÉJNDZS|B2|🔀|Change at the interchange.
railcard|vasúti kedvezménykártya|RÉJLKÁRD|B2|💳|With a railcard you save a third.
compartment|fülke|KÖMPÁRTMÖNT|B2|🚃|We had the compartment to ourselves.
footbridge|gyalogos híd|FUTBRIDZS|B2|🌉|Cross the footbridge to platform 3.
rolling stock|gördülőállomány|RÓLING SZTOK|C1|🚃|The rolling stock is old.
signal failure|jelzőhiba|SZIGNÖL FÉJLJER|C1|🚦|Delays due to a signal failure.
level crossing|vasúti átjáró|LEVL KROSZING|C1|🚧|Stop at the level crossing.
The train terminates here.|A vonat itt végállomás.|DZÖ TRÉJN TÖRMINÉJTSZ HÍR|C1|🛑|This train terminates here. All change, please.
Please mind the doors.|Vigyázat, az ajtók záródnak.|PLÍZ MÁJND DZÖ DORZ|C1|🚪|Stand clear and please mind the doors.
We apologise for the delay.|Elnézést kérünk a késésért.|VÍ ÖPOLÖDZSÁJZ FOR DZÖ DILÉJ|C1|🙏|We apologise for the delay to this service.
This service is running late.|Ez a járat késik.|DZISZ SZÖRVISZ IZ RANING LÉJT|C1|⏰|This service is running fifteen minutes late.
Passengers are advised to ...|Az utasokat kérjük, hogy ...|PESZINDZSERZ ÁR ÖDVÁJZD TU|C1|📢|Passengers are advised to keep their luggage with them.
All change, please.|Mindenki szálljon át.|ÓL CSÉJNDZS PLÍZ|C1|🔄|This is the last stop. All change, please.
train|vonat|TRÉJN|A1|🚆|The train is late.
station|állomás|SZTÉJSÖN|A1|🚉|at the station
seat|ülés|SZÍT|A1|💺|Is this your seat?
late|késik|LÉJT|A1|⏰|The train is late.
fast|gyors|FÁSZT|A1|💨|a fast train
train ticket|vonatjegy|TRÉJN TIKIT|A1|🎫|a train ticket
window seat|ablak melletti hely|VINDÓ SZÍT|A1|🪟|a window seat
next stop|következő megálló|NEKSZT SZTOP|A1|🚏|Next stop: Vienna.
slow|lassú|SZLÓ|A1|🐢|a slow train
Does this train stop at ...?|Megáll ez a vonat ...?|DAZ DZISZ TRÉJN SZTOP ET|A2|🚉|Does this train stop at Győr?
When's the next train to ...?|Mikor indul a következő vonat ...?|VENZ DZÖ NEKSZT TRÉJN TU|A2|⏰|When's the next train to Vienna?
Is there a buffet car?|Van büfékocsi?|IZ DZER Ö BUFÉJ KÁR|B1|☕|Is there a buffet car on this train?
I'd like a return ticket.|Retúrjegyet kérek.|ÁJD LÁJK Ö RITÖRN TIKIT|A2|🎫|I'd like a return ticket to Pécs.
Do I need to change?|Át kell szállnom?|DU ÁJ NÍD TU CSÉJNDZS|A2|🔄|Do I need to change?
The train is packed.|Tömve van a vonat.|DZÖ TRÉJN IZ PEKT|B1|👥|The train is packed this morning.
Tickets, please!|Jegyeket kérem!|TIKITSZ PLÍZ|A2|🎟️|Tickets, please!
high-speed train|nagysebességű vonat|HÁJ SZPÍD TRÉJN|B1|🚄|a high-speed train to Paris
off-peak|csúcsidőn kívüli|OF PÍK|B2|🕐|an off-peak ticket
peak time|csúcsidő|PÍK TÁJM|B1|⏰|Trains are full at peak time.
railway line|vasútvonal|RÉJLVÉJ LÁJN|B1|🛤️|a new railway line
single ticket|egyirányú jegy|SZINGL TIKIT|A2|🎫|a single ticket to Szeged
track|vágány|TREK|B1|🛤️|Don't walk on the tracks.
tunnel|alagút|TANL|A2|🚇|The train went into a tunnel.
underground|metró|ANDERGRAUND|A2|🚇|Take the underground.
`;
