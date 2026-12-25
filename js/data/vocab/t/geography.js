// geography. Sor: angol | magyar | kiejtes | szint | emoji | peldamondat | ellentet
export const RAW = `
map|térkép|MEP|A1|🗺️|Look at the map.
north|észak|NORT|A2|⬆️|Scotland is in the north.|south
south|dél|SZAUT|A2|⬇️|Italy is in the south of Europe.|north
east|kelet|ÍSZT|A2|➡️|The sun rises in the east.|west
west|nyugat|VESZT|A2|⬅️|The sun sets in the west.|east
mountain|hegy|MAUNTIN|A1|⛰️|The highest mountain in Hungary is Kékes.
river|folyó|RIVER|A1|🏞️|The Danube is a long river.
lake|tó|LÉJK|A1|🏞️|Lake Balaton is beautiful.
sea|tenger|SZÍ|A1|🌊|We swam in the sea.
ocean|óceán|ÓSÖN|A2|🌊|The Pacific Ocean is huge.
island|sziget|ÁJLEND|A2|🏝️|Crete is a Greek island.
continent|kontinens, földrész|KONTINENT|B1|🌍|Africa is a big continent.
coast|tengerpart|KÓSZT|B1|🏖️|A town on the coast.
desert|sivatag|DEZERT|A2|🏜️|The Sahara is a desert.
forest|erdő|FORISZT|A1|🌲|A dark forest.
hill|domb|HIL|A2|⛰️|Our house is on a hill.
plain|síkság|PLÉJN|B2|🌾|The Great Hungarian Plain.
equator|egyenlítő|IKVÉJTER|B2|🌐|Countries near the equator are hot.
capital city|főváros|KEPITL SZITI|A2|🏙️|Vienna is the capital city of Austria.
border|határ|BORDER|B1|🛂|The border with Austria.
region|régió, vidék|RÍDZSÖN|B1|📍|A wine region.
peninsula|félsziget|PENINSZULE|B2|🗾|The Tihany peninsula.
bay|öböl|BÉJ|B2|⛵|A quiet bay.
landlocked|tengerparttal nem rendelkező|LENDLOKT|C1|🔒|Hungary is a landlocked country.
latitude|szélességi fok|LETITJÚD|C1|🧭|Budapest is at a latitude of 47 degrees.
longitude|hosszúsági fok|LONDZSITJÚD|C1|🧭|Longitude is measured east or west.
altitude|tengerszint feletti magasság|ELTITJÚD|C1|🏔️|At high altitude it is hard to breathe.
population density|népsűrűség|POPJULÉJSÖN DENSZITI|C1|👥|Population density is high in cities.
waterfall|vízesés|VÓTERFÓL|A2|💦|A huge waterfall.
globe|földgömb|GLÓB|B1|🌐|Find Hungary on the globe.
valley|völgy|VELI|A2|🏞️|A green valley.
volcano|vulkán|VOLKÉJNÓ|B1|🌋|An active volcano.
cliff|szirt|KLIF|B1|🪨|White cliffs.
jungle|dzsungel|DZSANGL|A2|🌴|The jungle is hot and wet.
glacier|gleccser|GLESZIER|B2|🧊|A huge glacier.
rainforest|esőerdő|RÉJNFORESZT|B1|🌳|The Amazon rainforest.
tropical|trópusi|TROPIKL|B1|🌺|A tropical island.
countryside|vidék|KANTRISZÁJD|A2|🐄|I live in the countryside.
hemisphere|félteke|HEMISZFÍR|C1|🌐|The southern hemisphere.
tributary|mellékfolyó|TRIBJUTERI|C1|🏞️|The Tisza is a tributary of the Danube.
strait|szoros|SZTRÉJT|C1|🌊|The Strait of Gibraltar.
archipelago|szigetcsoport|ÁRKIPELEGÓ|C1|🏝️|An archipelago of 1,000 islands.
time zone|időzóna|TÁJM ZÓN|B1|🕒|A different time zone.
climate zone|éghajlati öv|KLÁJMIT ZÓN|B2|🌡️|A temperate climate zone.
the Alps|az Alpok|DZI ELPSZ|A2|🏔️|We went skiing in the Alps.
the Danube|a Duna|DZE DENJÚB|A2|🌊|The Danube flows through Budapest.
the Great Plain|az Alföld|DZE GRÉJT PLÉJN|B1|🌾|The Great Plain is flat.
the Arctic|az Északi-sark vidéke|DZI ÁRKTIK|B1|🧊|Polar bears live in the Arctic.
Antarctica|Antarktisz|ENTÁRKTIKE|B1|🐧|Penguins live in Antarctica.
mountain range|hegylánc|MAUNTIN RÉJNDZS|B2|⛰️|The Carpathian mountain range.
sea level|tengerszint|SZÍ LEVL|B2|🌊|1,000 metres above sea level.
source|forrás (folyó)|SZORSZ|B2|💧|The source of the river.
plateau|fennsík|PLETÓ|B2|⛰️|The town is on a high plateau.
estuary|torkolat|ESZCSUÖRI|B2|🌊|Birds feed in the estuary.
tundra|tundra|TANDRÖ|C1|❄️|Few trees grow on the tundra.
topography|domborzat|TÖPOGRÖFI|C1|🗺️|The topography of the region is varied.
fjord|fjord|FJORD|C1|🏔️|We sailed along a Norwegian fjord.
watershed|vízválasztó|VÓTERSED|C1|⛰️|The ridge is a watershed.
country|ország|KANTRI|A1|🗺️|Hungary is a small country.
city|város|SZITI|A1|🏙️|Budapest is a big city.
world|világ|VÖRLD|A1|🌍|around the world
sky|ég|SZKÁJ|A1|☁️|a blue sky
canyon|kanyon|KENYÖN|B1|🏜️|the Grand Canyon
delta|delta|DELTÖ|B2|🗺️|the Danube delta
coastline|partvonal|KÓSZTLÁJN|B1|🏖️|a rocky coastline
lowland|alföld|LÓLÖND|B2|🌾|lowland areas
highlands|felföld|HÁJLÖNDZ|B2|⛰️|the Scottish Highlands
the Equator|az Egyenlítő|DZI IKVÉJTER|B1|🌍|near the Equator
Hungary is a landlocked country.|Magyarország tengerparttal nem rendelkező ország.|HANGÖRI IZ Ö LENDLOKT KANTRI|B2|🇭🇺|Hungary is a landlocked country.
The Danube flows through Budapest.|A Duna átfolyik Budapesten.|DZSÖ DENJÚB FLÓZ THRÚ BUDÖPEST|A2|🏞️|The Danube flows through Budapest.
It's in the north of the country.|Az ország északi részén van.|ITSZ IN DZSÖ NORTH OV DZSÖ KANTRI|A2|🧭|Debrecen is in the east of the country.
`;
