// Orszagok, nyelvek, nemzetisegek. Sor: angol | magyar | kiejtes | szint | emoji | peldamondat | ellentet
export const RAW = `
country|ország|KANTRI|A1|🗺️|Which country are you from?
Hungary|Magyarország|HANGERI|A1|🇭🇺|I'm from Hungary.
Hungarian|magyar|HANGERIEN|A1|🇭🇺|Hungarian is a difficult language.
England|Anglia|INGLEND|A1|🏴󠁧󠁢󠁥󠁮󠁧󠁿|London is the capital of England.
English|angol|INGLIS|A1|🇬🇧|I'm learning English.
Britain|Nagy-Britannia|BRITN|A1|🇬🇧|Have you ever been to Britain?
British|brit|BRITIS|A1|🇬🇧|She's British, but she lives in Spain.
the USA|az Egyesült Államok|DZSÖ JÚ ESZ ÉJ|A1|🇺🇸|My cousin lives in the USA.
American|amerikai|ÖMERIKÖN|A1|🇺🇸|He has an American accent.
Germany|Németország|DZSÖRMÖNI|A1|🇩🇪|Germany is next to Austria.
German|német|DZSÖRMÖN|A1|🇩🇪|My dad speaks German.
Austria|Ausztria|OSZTRIÖ|A1|🇦🇹|We often go skiing in Austria.
Austrian|osztrák|OSZTRIÖN|A2|🇦🇹|Vienna is an Austrian city.
France|Franciaország|FRÁNSZ|A1|🇫🇷|Paris is in France.
French|francia|FRENCS|A1|🇫🇷|French food is delicious.
Italy|Olaszország|ITELI|A1|🇮🇹|We spent our holiday in Italy.
Italian|olasz|ITELIÖN|A1|🇮🇹|I love Italian pizza.
Spain|Spanyolország|SZPÉJN|A1|🇪🇸|It's very hot in Spain in summer.
Spanish|spanyol|SZPENIS|A1|🇪🇸|Spanish is spoken in many countries.
Croatia|Horvátország|KRÓUÉJSÖ|A2|🇭🇷|Many Hungarians go to Croatia in summer.
Romania|Románia|RUMÉJNIÖ|A2|🇷🇴|My grandparents were born in Romania.
Slovakia|Szlovákia|SZLÓUVÁKIÖ|A2|🇸🇰|Slovakia is north of Hungary.
Poland|Lengyelország|PÓULÖND|A2|🇵🇱|Kraków is a beautiful city in Poland.
Polish|lengyel|PÓULIS|A2|🇵🇱|My neighbour is Polish.
Greece|Görögország|GRÍSZ|A2|🇬🇷|We had a wonderful holiday in Greece.
Greek|görög|GRÍK|A2|🇬🇷|Greek salad has feta cheese in it.
Russia|Oroszország|RASÖ|A2|🇷🇺|Russia is the biggest country in the world.
Russian|orosz|RASÖN|A2|🇷🇺|Do you speak Russian?
China|Kína|CSÁJNÖ|A1|🇨🇳|China has a very long history.
Chinese|kínai|CSÁJNÍZ|A1|🇨🇳|Chinese is hard to learn.
Japan|Japán|DZSÖPEN|A1|🇯🇵|Tokyo is the capital of Japan.
Japanese|japán|DZSEPÖNÍZ|A1|🇯🇵|I love Japanese food.
Ireland|Írország|ÁJERLÖND|A2|🇮🇪|Ireland is very green.
Irish|ír|ÁJRIS|A2|🇮🇪|My teacher is Irish.
Scotland|Skócia|SZKOTLÖND|A2|🏴󠁧󠁢󠁳󠁣󠁴󠁿|Edinburgh is in Scotland.
Scottish|skót|SZKOTIS|A2|🏴󠁧󠁢󠁳󠁣󠁴󠁿|He has a strong Scottish accent.
Canada|Kanada|KENEDÖ|A2|🇨🇦|Canada is very cold in winter.
Australia|Ausztrália|OSZTRÉJLIÖ|A2|🇦🇺|Kangaroos live in Australia.
Europe|Európa|JÚRÖP|A1|🇪🇺|Hungary is in Central Europe.
European|európai|JÚRÖPÍÖN|A2|🇪🇺|Hungary is a member of the European Union.
capital|főváros|KEPITL|A2|🏛️|Budapest is the capital of Hungary.
language|nyelv|LENGVIDZS|A1|🗣️|How many languages do you speak?
nationality|állampolgárság|NESÖNELITI|A2|🛂|What's your nationality?
accent|akcentus, kiejtés|EKSZENT|A2|🗣️|She speaks English with a French accent.
north|észak|NÓRSZ|A2|⬆️|Miskolc is in the north of Hungary.|south
south|dél|SZAUSZ|A2|⬇️|Szeged is in the south.|north
east|kelet|ÍSZT|A2|➡️|Debrecen is in the east of the country.|west
west|nyugat|VESZT|A2|⬅️|Győr is in the west.|east
Netherlands|Hollandia|NEDZSERLÖNDZ|B1|🇳🇱|Amsterdam is the capital of the Netherlands.
Dutch|holland|DACS|B1|🇳🇱|My neighbour speaks Dutch.
Belgium|Belgium|BELDZSÖM|B1|🇧🇪|Brussels is in Belgium.
Switzerland|Svájc|SZVICERLÖND|B1|🇨🇭|Switzerland is famous for chocolate.
Swiss|svájci|SZVISZ|B1|🇨🇭|I bought a Swiss watch.
Sweden|Svédország|SZVÍDN|B1|🇸🇪|Sweden is in Scandinavia.
Swedish|svéd|SZVÍDIS|B1|🇸🇪|IKEA is a Swedish company.
Norway|Norvégia|NÓRVÉJ|B1|🇳🇴|Norway has beautiful fjords.
Finland|Finnország|FINLÖND|B1|🇫🇮|Finnish and Hungarian are related languages.
Finnish|finn|FINIS|B1|🇫🇮|Finnish is a difficult language.
Denmark|Dánia|DENMÁRK|B1|🇩🇰|Copenhagen is the capital of Denmark.
Portugal|Portugália|PÓRCSUGÖL|B1|🇵🇹|We had a great holiday in Portugal.
Turkey|Törökország|TÖRKI|B1|🇹🇷|Istanbul is the biggest city in Turkey.
Turkish|török|TÖRKIS|B1|🇹🇷|Turkish coffee is very strong.
Czech Republic|Csehország|CSEK RIPABLIK|B1|🇨🇿|Prague is in the Czech Republic.
Serbia|Szerbia|SZÖRBIÖ|B1|🇷🇸|Serbia is south of Hungary.
Ukraine|Ukrajna|JÚKRÉJN|B1|🇺🇦|Ukraine is east of Hungary.
India|India|INDIÖ|B1|🇮🇳|India has more than a billion people.
Indian|indiai, indiai|INDIÖN|B1|🇮🇳|Indian food is very spicy.
Brazil|Brazília|BRÖZIL|B1|🇧🇷|They speak Portuguese in Brazil.
Mexico|Mexikó|MEKSZIKÓU|B1|🇲🇽|Mexico City is huge.
Egypt|Egyiptom|ÍDZSIPT|B1|🇪🇬|We saw the pyramids in Egypt.
Africa|Afrika|EFRIKÖ|B1|🌍|Lions live in Africa.
Asia|Ázsia|ÉJZSÖ|B1|🌏|China and Japan are in Asia.
continent|kontinens|KONTINENT|B1|🌐|Europe is a small continent.
border|határ|BÓRDER|B1|🛂|Hungary has a border with seven countries.
citizen|állampolgár|SZITIZN|B1|🪪|I'm a Hungarian citizen.
native speaker|anyanyelvi beszélő|NÉJTIV SZPÍKER|B1|🗣️|Our teacher is a native speaker.
mother tongue|anyanyelv|MADZSER TANG|B1|👄|My mother tongue is Hungarian.
fluent|folyékony (nyelvtudás)|FLÚENT|B1|💬|She's fluent in three languages.
bilingual|kétnyelvű|BÁJLINGVÖL|B1|🗣️|Their children are bilingual.
translate|fordít|TRENSZLÉJT|B1|🔁|Can you translate this letter?
nation|nemzet|NÉJSÖN|B2|🏳️|The whole nation watched the match.
nationwide|országos|NÉJSÖNVÁJD|B2|🗺️|There will be a nationwide strike.
ethnic|etnikai|ESZNIK|B2|🧑‍🤝‍🧑|The city has many ethnic groups.
minority|kisebbség|MÁJNORITI|B2|👥|Hungarian is a minority language in Slovakia.|majority
majority|többség|MÖDZSORITI|B2|👥|The majority of people agreed.|minority
immigrant|bevándorló|IMIGRÖNT|B2|🧳|Many immigrants came to the USA.
emigrate|kivándorol|EMIGRÉJT|B2|✈️|My uncle emigrated to Australia.
refugee|menekült|REFJUDZSÍ|B2|⛺|Thousands of refugees crossed the border.
heritage|örökség|HERITIDZS|B2|🏛️|The castle is part of our national heritage.
tradition|hagyomány|TRÖDISÖN|B2|🎎|It's a Hungarian tradition.
custom|szokás (népszokás)|KASZTÖM|B2|🎭|It's a local custom to give flowers.
cultural|kulturális|KALCSERÖL|B2|🎨|There are big cultural differences.
diverse|sokszínű|DÁJVÖRSZ|B2|🌈|London is a very diverse city.
patriotic|hazafias|PÉJTRIOTIK|B2|🇭🇺|He's very patriotic.
anthem|himnusz|ENSZÖM|B2|🎶|They sang the national anthem.
flag|zászló|FLEG|B2|🏁|The flag is red, white and green.
Scandinavia|Skandinávia|SZKENDINÉJVIÖ|B2|🇸🇪|Sweden and Norway are in Scandinavia.
Middle East|Közel-Kelet|MIDL ÍSZT|B2|🕌|He works in the Middle East.
the Balkans|a Balkán|DZSÖ BÓLKÖNZ|B2|🗺️|We travelled around the Balkans.
the Mediterranean|a Földközi-tenger (vidéke)|DZSÖ MEDITERÉJNIÖN|B2|🌊|The Mediterranean diet is healthy.
dialect|nyelvjárás|DÁJÖLEKT|B2|🗣️|They speak a local dialect.
slang|szleng|SZLENG|B2|😎|Teenagers use a lot of slang.
interpreter|tolmács|INTÖRPRITER|B2|🎧|We needed an interpreter.
stereotype|sztereotípia|SZTERIÖTÁJP|B2|🏷️|That's just a stereotype.
sovereignty|szuverenitás|SZOVRÖNTI|C1|🏛️|The country fought for its sovereignty.
sovereign|szuverén|SZOVRIN|C1|👑|A sovereign state.
indigenous|őshonos, bennszülött|INDIDZSÖNÖSZ|C1|🪶|Indigenous people of Australia.
expatriate|külföldön élő (expat)|EKSZPETRIÖT|C1|🌍|There are many expatriates in Dubai.
assimilate|beolvad, asszimilálódik|ÖSZIMILÉJT|C1|🔄|Immigrants often assimilate within a generation.
integration|beilleszkedés, integráció|INTIGRÉJSÖN|C1|🤝|The integration of refugees.
xenophobia|idegengyűlölet|ZENÖFÓUBIÖ|C1|🚫|Xenophobia is on the rise.
multicultural|multikulturális|MALTIKALCSERÖL|C1|🌈|London is a multicultural city.
diaspora|diaszpóra|DÁJESZPERÖ|C1|🌍|The Hungarian diaspora in America.
homeland|szülőföld, haza|HÓUMLEND|C1|🏡|They returned to their homeland.
lingua franca|közvetítő nyelv|LINGVÖ FRENKÖ|C1|🗣️|English is the lingua franca of business.
colloquial|köznyelvi, beszélt nyelvi|KÖLÓUKVIÖL|C1|💬|A colloquial expression.|formal
idiom|kifejezés, idióma|IDIÖM|C1|📚|English has many idioms.
fluency|folyékonyság|FLÚENSZI|C1|💬|Fluency comes with practice.
proficiency|jártasság, nyelvtudás szintje|PRÖFISÖNSZI|C1|🏅|A certificate of English proficiency.
mother country|anyaország|MADZSER KANTRI|C1|🏳️|They feel close to the mother country.
cross-cultural|interkulturális|KROSZ KALCSERÖL|C1|🤝|Cross-cultural communication.
globalisation|globalizáció|GLÓUBÖLÁJZÉJSÖN|C1|🌐|Globalisation has changed local cultures.
Slovenia|Szlovénia|SZLÓVÍNIE|A2|🇸🇮|Slovenia is next to Hungary.
Croatian|horvát|KRÓÉJSÖN|A2|🇭🇷|Croatian food.
Romanian|román|RÓMÉJNIEN|A2|🇷🇴|My neighbour is Romanian.
Slovak|szlovák|SZLÓVEK|A2|🇸🇰|He speaks Slovak.
Ukrainian|ukrán|JUKRÉJNIEN|A2|🇺🇦|Ukrainian refugees.
Serbian|szerb|SZÖRBIEN|A2|🇷🇸|A Serbian restaurant.
Portuguese|portugál|PORCSUGÍZ|A2|🇵🇹|Portuguese wine.
Norwegian|norvég|NORVÍDZSEN|B1|🇳🇴|Norwegian fjords.
Danish|dán|DÉJNIS|B1|🇩🇰|A Danish pastry.
Belgian|belga|BELDZSEN|B1|🇧🇪|Belgian chocolate.
Canadian|kanadai|KENÉJDIEN|A2|🇨🇦|A Canadian city.
Australian|ausztrál|OSZTRÉJLIEN|A2|🇦🇺|An Australian accent.
Mexican|mexikói|MEKSZIKEN|A2|🇲🇽|Mexican food is spicy.
Brazilian|brazil|BREZILIEN|A2|🇧🇷|Brazilian football.
Egyptian|egyiptomi|IDZSIPSÖN|B1|🇪🇬|Egyptian pyramids.
Korean|koreai|KÖRÍEN|A2|🇰🇷|Korean dramas.
Vietnam|Vietnam|VIETNEM|A2|🇻🇳|Vietnam is in Asia.
Thailand|Thaiföld|TÁJLEND|A2|🇹🇭|We went to Thailand.
Argentina|Argentína|ÁRDZSENTÍNE|A2|🇦🇷|Argentina is famous for steak.
South Africa|Dél-Afrika|SZAUT EFRIKE|A2|🇿🇦|Cape Town is in South Africa.
New Zealand|Új-Zéland|NJÚ ZÍLEND|A2|🇳🇿|New Zealand has beautiful nature.
Wales|Wales|VÉJLZ|A2|🏴|Cardiff is the capital of Wales.
Welsh|walesi|VELS|B1|🏴|The Welsh language.
Israel|Izrael|IZRÉJL|A2|🇮🇱|Tel Aviv is in Israel.
Albania|Albánia|ELBÉJNIÖ|B1|🇦🇱|Tirana is in Albania.
Algeria|Algéria|ELDZSÍRIÖ|B1|🇩🇿|Algeria is in North Africa.
Armenia|Örményország|ÁRMÍNIÖ|B1|🇦🇲|Yerevan is the capital of Armenia.
Azerbaijan|Azerbajdzsán|EZERBÁJDZSÁN|B2|🇦🇿|Baku is in Azerbaijan.
Bangladesh|Banglades|BENGLÖDES|B1|🇧🇩|clothes made in Bangladesh
Belarus|Fehéroroszország|BELÖRUSZ|B1|🇧🇾|Minsk is in Belarus.
Bolivia|Bolívia|BÖLIVIÖ|B1|🇧🇴|Bolivia has no coast.
Bosnia|Bosznia|BOZNIÖ|B1|🇧🇦|Sarajevo is in Bosnia.
Bulgaria|Bulgária|BALGERIÖ|A2|🇧🇬|holidays in Bulgaria
Cambodia|Kambodzsa|KEMBÓDIÖ|B1|🇰🇭|Angkor Wat is in Cambodia.
Cameroon|Kamerun|KEMÖRÚN|B2|🇨🇲|Cameroon is in Africa.
Chile|Chile|CSILI|A2|🇨🇱|Chile is a long country.
Colombia|Kolumbia|KÖLAMBIÖ|A2|🇨🇴|coffee from Colombia
Cuba|Kuba|KJÚBÖ|A2|🇨🇺|Havana, Cuba
Cyprus|Ciprus|SZÁJPRÖSZ|A2|🇨🇾|a holiday in Cyprus
the Czech Republic|Csehország|DZÖ CSEK RIPABLIK|A2|🇨🇿|Prague is in the Czech Republic.
Ecuador|Ecuador|EKVÖDOR|B1|🇪🇨|Ecuador is on the Equator.
Estonia|Észtország|ESZTÓNIÖ|B1|🇪🇪|Tallinn, Estonia
Ethiopia|Etiópia|ÍTHIÓPIÖ|B1|🇪🇹|coffee from Ethiopia
Georgia|Grúzia|DZSORDZSÖ|B1|🇬🇪|Tbilisi is in Georgia.
Ghana|Ghána|GÁNÖ|B1|🇬🇭|Accra, Ghana
Iceland|Izland|ÁJSZLÖND|A2|🇮🇸|volcanoes in Iceland
Indonesia|Indonézia|INDÖNÍZSÖ|B1|🇮🇩|Bali is in Indonesia.
Iran|Irán|IRÁN|A2|🇮🇷|Tehran, Iran
Iraq|Irak|IRÁK|A2|🇮🇶|Baghdad, Iraq
Jamaica|Jamaica|DZSÖMÉJKÖ|A2|🇯🇲|reggae from Jamaica
Jordan|Jordánia|DZSORDN|B1|🇯🇴|Petra is in Jordan.
Kazakhstan|Kazahsztán|KEZEKSZTÁN|B1|🇰🇿|Kazakhstan is huge.
Kenya|Kenya|KENJÖ|A2|🇰🇪|a safari in Kenya
Kosovo|Koszovó|KOSZÖVÓ|B1|🇽🇰|Pristina, Kosovo
Latvia|Lettország|LETVIÖ|B1|🇱🇻|Riga is in Latvia.
Lebanon|Libanon|LEBÖNÖN|B1|🇱🇧|Beirut, Lebanon
Lithuania|Litvánia|LITHJUÉJNIÖ|B1|🇱🇹|Vilnius, Lithuania
Luxembourg|Luxemburg|LAKSZÖMBÖRG|B1|🇱🇺|Luxembourg is small.
Malaysia|Malajzia|MÖLÉJZSÖ|B1|🇲🇾|Kuala Lumpur, Malaysia
Malta|Málta|MÓLTÖ|A2|🇲🇹|English is spoken in Malta.
Moldova|Moldova|MOLDÓVÖ|B1|🇲🇩|wine from Moldova
Mongolia|Mongólia|MONGÓLIÖ|B1|🇲🇳|horses in Mongolia
Montenegro|Montenegró|MONTINÍGRÓ|B1|🇲🇪|beaches in Montenegro
Morocco|Marokkó|MÖROKÓ|A2|🇲🇦|Marrakech, Morocco
Nepal|Nepál|NIPÓL|B1|🇳🇵|Mount Everest is in Nepal.
the Netherlands|Hollandia|DZÖ NEDZERLÖNDZ|A2|🇳🇱|Amsterdam is in the Netherlands.
Nigeria|Nigéria|NÁJDZSÍRIÖ|B1|🇳🇬|Lagos, Nigeria
North Macedonia|Észak-Macedónia|NORTH MESZIDÓNIÖ|B2|🇲🇰|Skopje, North Macedonia
Pakistan|Pakisztán|PEKISZTÁN|A2|🇵🇰|Islamabad, Pakistan
Peru|Peru|PÖRÚ|A2|🇵🇪|Machu Picchu is in Peru.
the Philippines|Fülöp-szigetek|DZÖ FILIPÍNZ|B1|🇵🇭|Manila, the Philippines
Saudi Arabia|Szaúd-Arábia|SZAUDI ÖRÉJBIÖ|B1|🇸🇦|oil in Saudi Arabia
Singapore|Szingapúr|SZINGÖPOR|A2|🇸🇬|Singapore is very clean.
South Korea|Dél-Korea|SZAUTH KÖRÍÖ|A2|🇰🇷|Seoul, South Korea
Sri Lanka|Srí Lanka|SZRÍ LENKÖ|B1|🇱🇰|tea from Sri Lanka
Syria|Szíria|SZIRIÖ|B1|🇸🇾|Damascus, Syria
Tunisia|Tunézia|TJÚNIZIÖ|B1|🇹🇳|a holiday in Tunisia
the United Arab Emirates|Egyesült Arab Emírségek|DZÖ JUNÁJTID ERÖB EMIRÖTSZ|B1|🇦🇪|Dubai is in the United Arab Emirates.
Uruguay|Uruguay|JÚRÖGVÁJ|B1|🇺🇾|Montevideo, Uruguay
Uzbekistan|Üzbegisztán|UZBEKISZTÁN|B2|🇺🇿|Samarkand, Uzbekistan
Venezuela|Venezuela|VENÖZVÉJLÖ|B1|🇻🇪|Caracas, Venezuela
Bulgarian|bolgár|BALGERIÖN|B1|🇧🇬|Bulgarian yoghurt
Czech|cseh|CSEK|A2|🇨🇿|Czech beer
Slovenian|szlovén|SZLÓVÍNIÖN|B1|🇸🇮|a Slovenian lake
Vietnamese|vietnami|VIETNÖMÍZ|B1|🇻🇳|Vietnamese food
Thai|thai|TÁJ|A2|🇹🇭|Thai curry
Argentinian|argentin|ÁRDZSÖNTINIÖN|B1|🇦🇷|Argentinian steak
Where are you from?|Honnan jöttél?|VER ÁR JÚ FROM|A1|🌍|Where are you from? I'm from Hungary.
I've never been abroad.|Még sosem voltam külföldön.|ÁJV NEVER BÍN ÖBROD|A2|✈️|I've never been abroad.
I'd love to visit Japan.|Nagyon szeretnék Japánba menni.|ÁJD LAV TU VIZIT DZSÖPEN|A2|🇯🇵|I'd love to visit Japan.
`;
