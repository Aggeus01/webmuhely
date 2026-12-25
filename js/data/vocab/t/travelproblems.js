// travelproblems. Sor: angol | magyar | kiejtes | szint | emoji | peldamondat | ellentet
export const RAW = `
I've lost my passport.|Elvesztettem az útlevelem.|ÁJV LOSZT MÁJ PÁSZPORT|A2|🛂|Help! I've lost my passport.
My wallet has been stolen.|Ellopták a tárcámat.|MÁJ VOLIT HEZ BÍN SZTÓLEN|B1|👛|My wallet has been stolen.
I missed the last bus.|Lekéstem az utolsó buszt.|ÁJ MISZT DZE LÁSZT BASZ|A2|🚌|I missed the last bus. What can I do?
Our train was cancelled.|Törölték a vonatunkat.|AUER TRÉJN VOZ KENSZLD|B1|🚆|Our train was cancelled.
The hotel lost our booking.|A szálloda elvesztette a foglalásunkat.|DZE HÓTEL LOSZT AUER BUKING|B2|🏨|The hotel lost our booking!
Where is the embassy?|Hol van a nagykövetség?|VER IZ DZI EMBESZI|B1|🏛️|Where is the Hungarian embassy?
I need a doctor.|Orvosra van szükségem.|ÁJ NÍD E DOKTER|A1|🩺|Please, I need a doctor.
I don't speak the language.|Nem beszélem a nyelvet.|ÁJ DÓNT SZPÍK DZE LENGVIDZS|A2|🗣️|Sorry, I don't speak the language.
Can you write it down?|Le tudja írni?|KEN JÚ RÁJT IT DAUN|A2|✍️|Can you write the address down?
My phone is dead.|Lemerült a telefonom.|MÁJ FÓN IZ DED|B1|🪫|My phone is dead. Can I use yours?
I got on the wrong train.|Rossz vonatra szálltam.|ÁJ GOT ON DZE RONG TRÉJN|B1|🚆|I got on the wrong train!
Is there a cash machine nearby?|Van a közelben bankautomata?|IZ DZER E KES MESÍN NÍRBÁJ|A2|🏧|Is there a cash machine nearby?
The road is closed.|Le van zárva az út.|DZE RÓD IZ KLÓZD|A2|🚧|The road is closed because of snow.
We're stuck.|Elakadtunk.|VÍR SZTAK|B1|🧱|We're stuck in traffic.
Our flight is delayed.|Késik a járatunk.|AUER FLÁJT IZ DILÉJD|A2|⏳|Our flight is delayed by three hours.
I've locked myself out.|Kizártam magam.|ÁJV LOKT MÁJSZELF AUT|B1|🔒|I've locked myself out of my room.
The car broke down.|Lerobbant az autó.|DZE KÁR BRÓK DAUN|B1|🚗|The car broke down on the motorway.
I need to change my ticket.|Át kell cserélnem a jegyem.|ÁJ NÍD TU CSÉJNDZS MÁJ TIKIT|B1|🎫|I need to change my ticket to tomorrow.
Is there another train?|Van másik vonat?|IZ DZER ENADZER TRÉJN|A2|🚆|Is there another train to Vienna?
Where can I report a theft?|Hol jelenthetek be egy lopást?|VER KEN ÁJ RIPORT E TEFT|B2|🚓|Where can I report a theft?
I feel ill.|Rosszul vagyok.|ÁJ FÍL IL|A2|🤒|I feel ill. Is there a pharmacy?
We've been overcharged.|Túlszámláztak minket.|VÍV BÍN ÓVERCSÁRDZSD|C1|💸|I think we've been overcharged.
Can you help us, please?|Tudna segíteni?|KEN JÚ HELP ASZ PLÍZ|A1|🆘|Excuse me, can you help us, please?
My suitcase is damaged.|Megsérült a bőröndöm.|MÁJ SZÚTKÉJSZ IZ DEMIDZSD|B1|🧳|My suitcase is damaged.
My luggage hasn't arrived.|Nem érkezett meg a csomagom.|MÁJ LAGIDZS HEZNT ERÁJVD|B1|🧳|My luggage hasn't arrived from Paris.
I've missed my connection.|Lekéstem a csatlakozást.|ÁJV MISZT MÁJ KONEKSN|B1|✈️|I've missed my connection in Frankfurt.
Where is the nearest hospital?|Hol van a legközelebbi kórház?|VER IZ DZSE NÍRESZT HOSZPITL|A2|🏥|Excuse me, where is the nearest hospital?
I've been bitten by a dog.|Megharapott egy kutya.|ÁJV BÍN BITN BÁJ E DOG|B1|🐕|I've been bitten by a dog on the beach.
I've got sunburn.|Leégtem.|ÁJV GOT SZANBÖRN|A2|☀️|I've got terrible sunburn on my back.
The air conditioning is broken.|Elromlott a légkondi.|DZSI ER KONDISNING IZ BRÓKN|B1|❄️|The air conditioning is broken and it's 35 degrees.
I've got a flat tyre.|Defektem van.|ÁJV GOT E FLET TÁJÖ|B1|🛞|I've got a flat tyre on the motorway.
We've run out of petrol.|Kifogyott a benzinünk.|VÍV RAN AUT OV PETRÖL|B1|⛽|We've run out of petrol in the middle of nowhere.
Can you call a taxi for me?|Hívna nekem egy taxit?|KEN JÚ KÓL E TEKSZI FÓR MÍ|A2|🚕|Can you call a taxi for me, please?
I need a translator.|Tolmácsra van szükségem.|ÁJ NÍD E TRENSZLÉJTÖ|B1|🗣️|I need a translator at the police station.
Our booking was cancelled.|Törölték a foglalásunkat.|AUÖ BUKING VOZ KENSZLD|B1|📅|Our booking was cancelled without warning.
I've left my bag on the train.|A vonaton hagytam a táskámat.|ÁJV LEFT MÁJ BEG ON DZSE TRÉJN|A2|👜|I've left my bag on the train to Oxford.
My flight has been cancelled.|Törölték a járatomat.|MÁJ FLÁJT HEZ BÍN KENSZÖLD|B2|❌|My flight has been cancelled. What are my options?
I've been overbooked.|Túlfoglalták a járatot.|ÁJV BÍN ÓVERBUKT|B2|🛫|I've been overbooked. Can you help me?
Am I entitled to compensation?|Jár nekem kártérítés?|EM ÁJ INTÁJTLD TU KOMPÖNSZÉJSÖN|B2|💶|The delay was five hours. Am I entitled to compensation?
The room isn't as advertised.|A szoba nem olyan, mint amit hirdettek.|DZÖ RÚM IZNT EZ EDVÖRTÁJZD|B2|🏨|The room isn't as advertised. There's no sea view.
We're stranded.|Itt ragadtunk.|VÍR SZTRENDID|B2|🧍|The roads are closed. We're stranded.
Our hotel has no record of our booking.|A szálloda nem találja a foglalásunkat.|ÁVER HÓTEL HEZ NÓ REKORD OV ÁVER BUKING|B2|🏨|Our hotel has no record of our booking!
The car broke down on the motorway.|Lerobbant az autó az autópályán.|DZÖ KÁR BRÓK DAUN ON DZÖ MÓTÖRVÉJ|B2|🚗|The car broke down on the motorway.
Someone has stolen my wallet.|Valaki ellopta a pénztárcámat.|SZAMVAN HEZ SZTÓLÖN MÁJ VOLIT|B2|👛|Help, someone has stolen my wallet!
I've been stranded at the airport overnight.|Az éjszakát a reptéren kellett töltenem.|ÁJV BÍN SZTRENDID ET DZI ERPORT ÓVERNÁJT|C1|🛫|I've been stranded at the airport overnight.
Our connecting flight has been cancelled.|Törölték a csatlakozó járatunkat.|AUER KÖNEKTING FLÁJT HEZ BÍN KENSZÖLD|C1|✈️|Our connecting flight has been cancelled.
We've been double-booked.|Kétszer adták ki a szobánkat.|VÍV BÍN DABL BUKT|C1|🏨|I'm afraid we've been double-booked.
My luggage has gone astray.|Elkeveredett a csomagom.|MÁJ LAGIDZS HEZ GON ÖSZTRÉJ|C1|🧳|My luggage has gone astray.
I've been overcharged for the taxi.|Túlszámlázott a taxi.|ÁJV BÍN ÓVERCSÁRDZSD FOR DZÖ TEKSZI|C1|🚕|I think I've been overcharged for the taxi.
We missed our connection.|Lekéstük a csatlakozást.|VÍ MISZT AUER KÖNEKSÖN|C1|⏱️|We missed our connection in Frankfurt.
I'd like to file a complaint.|Panaszt szeretnék tenni.|ÁJD LÁJK TU FÁJL Ö KÖMPLÉJNT|C1|📝|I'd like to file a complaint about the hotel.
Our booking seems to have been lost.|Úgy tűnik, elveszett a foglalásunk.|AUER BUKING SZÍMZ TU HEV BÍN LOSZT|C1|❓|Our booking seems to have been lost.
I'm entitled to compensation.|Kártérítés jár nekem.|ÁJM INTÁJTLD TU KOMPÖNSZÉJSÖN|C1|💶|Under EU rules, I'm entitled to compensation.
I'm lost.|Eltévedtem.|ÁJM LOSZT|A1|🧭|Excuse me, I'm lost.
Where is my bag?|Hol a táskám?|VER IZ MÁJ BEG|A1|👜|Where is my bag?
I need help.|Segítség kell.|ÁJ NÍD HELP|A1|🆘|Please, I need help.
The bus is late.|Késik a busz.|DZÖ BASZ IZ LÉJT|A1|🚌|The bus is late again.
I'm ill.|Beteg vagyok.|ÁJM IL|A1|🤒|I'm ill. I need a doctor.
Where is the hotel?|Hol van a szálloda?|VER IZ DZÖ HÓTEL|A1|🏨|Excuse me, where is the hotel?
I don't understand.|Nem értem.|ÁJ DÓNT ANDERSZTEND|A1|🤷|Sorry, I don't understand.
Speak slowly, please.|Lassabban, kérem.|SZPÍK SZLÓLI PLÍZ|A1|🐢|Speak slowly, please.
Our room isn't ready.|Nincs kész a szobánk.|AUER RÚM IZNT REDI|A2|🛏️|Our room isn't ready.
The air conditioning isn't working.|Nem működik a légkondi.|DZI ER KÖNDISÖNING IZNT VÖRKING|B1|❄️|The air conditioning isn't working.
I've been stung by a jellyfish.|Megcsípett egy medúza.|ÁJV BÍN SZTANG BÁJ Ö DZSELIFIS|B2|🪼|I've been stung by a jellyfish.
I ate something bad.|Ettem valami rosszat.|ÁJ ÉJT SZAMTHING BED|A2|🤢|I ate something bad.
`;
