// Veszhelyzet. Sor: angol | magyar | kiejtes | szint | emoji | peldamondat | ellentet
export const RAW = `
help!|segítség!|HELP|A1|🆘|Help! Call an ambulance!
ambulance|mentő|EMBJULENSZ|A2|🚑|Call an ambulance!
fire|tűz|FÁJER|A1|🔥|Fire! Get out!
fire brigade|tűzoltóság|FÁJER BRIGÉJD|B1|🚒|Call the fire brigade.
emergency|vészhelyzet|IMÖRDZSENSZI|B1|🚨|In an emergency, call 112.
accident|baleset|EKSZIDENT|A2|💥|There was a car accident.
injured|sérült|INDZSERD|B1|🤕|Two people were injured.
first aid|elsősegély|FÖRSZT ÉJD|B1|⛑️|Do you know first aid?
first aid kit|elsősegélydoboz|FÖRSZT ÉJD KIT|B1|🧰|There's a first aid kit in the car.
bleed|vérzik|BLÍD|B1|🩸|His nose is bleeding.
faint|elájul|FÉJNT|B2|😵|She fainted in the heat.
unconscious|eszméletlen|ANKONSÖSZ|B2|😶|He was unconscious for a minute.|conscious
breathe|lélegzik|BRÍDZ|B1|🌬️|He can't breathe!
fire exit|vészkijárat|FÁJER EGZIT|B1|🚪|Use the fire exit.
smoke alarm|füstjelző|SZMÓK ELÁRM|B1|🔔|The smoke alarm went off.
evacuate|kiürít, kimenekít|IVEKJUÉJT|B2|🏃|They evacuated the building.
earthquake|földrengés|ÖRTKVÉJK|B1|🌍|A strong earthquake hit the city.
rescue|megment, mentés|RESZKJÚ|B1|🛟|The firefighters rescued the cat.
lifeguard|vízimentő|LÁJFGÁRD|B1|🏊|The lifeguard saved a boy.
drown|megfullad (vízben)|DRAUN|B2|🌊|He almost drowned.
choke|fuldoklik|CSÓK|B2|😮‍💨|She choked on a fish bone.
CPR|újraélesztés|SZÍ PÍ ÁR|C1|❤️‍🩹|The nurse gave him CPR.
paramedic|mentőtiszt|PEREMEDIK|B2|👨‍⚕️|The paramedics arrived quickly.
stretcher|hordágy|SZTRECSER|C1|🛏️|They put him on a stretcher.
emergency number|segélyhívó szám|IMÖRDZSENSZI NAMBER|A2|☎️|The emergency number in Europe is 112.
lost property|talált tárgyak|LOSZT PROPERTI|B1|🧳|Ask at lost property.
stolen|ellopott|SZTÓLEN|A2|🦹|My phone was stolen.
report|bejelent|RIPORT|B1|📝|I want to report a theft.
calm|nyugodt|KÁM|A2|😌|Stay calm!|panicky
panic|pánik, pánikol|PENIK|B1|😱|Don't panic!
police|rendőrség|PÖLÍSZ|A1|🚓|Call the police!
hospital|kórház|HOSZPITL|A1|🏥|Take him to hospital.
burn|ég, megéget|BÖRN|A2|🔥|I burned my hand.
broken|eltört|BRÓKEN|A2|🦴|My arm is broken.
hurt|fáj, megsérül|HÖRT|A2|🤕|My leg hurts.
danger|veszély|DÉJNDZSER|A2|⚠️|Danger! Keep out!
warning|figyelmeztetés|VORNING|B1|🚧|A storm warning.
siren|sziréna|SZÁJREN|B1|🚨|I heard a siren.
flood|árvíz|FLAD|B1|🌊|The flood destroyed houses.
storm|vihar|SZTORM|A2|⛈️|A big storm.
power cut|áramszünet|PAUER KAT|B1|🔌|There was a power cut.
gas leak|gázszivárgás|GESZ LÍK|B2|💨|There's a gas leak!
trapped|csapdába esett|TREPT|B2|🧱|People were trapped in the lift.
survivor|túlélő|SZÖRVÁJVER|B2|🧍|There were no survivors.
casualty|sérült, áldozat|KEZSUELTI|C1|🩹|The casualty department.
crash|ütközés, összetör|KRES|A2|💥|A car crash.
witness|szemtanú|VITNISZ|B1|👀|Were there any witnesses?
fire extinguisher|tűzoltó készülék|FÁJER IKSZTINGVISER|B2|🧯|Use the fire extinguisher.
assembly point|gyülekezési pont|ESZEMBLI POJNT|C1|📍|Go to the assembly point.
emergency room|sürgősségi osztály|IMÖRDZSENSZI RÚM|B1|🏥|Take him to the emergency room.
call for help|segítséget hív|KÓL FOR HELP|A2|📞|Call for help!
heart attack|szívroham|HÁRT ETEK|B1|💔|He had a heart attack.
stroke|agyvérzés, sztrók|SZTRÓK|B2|🧠|She had a stroke.
allergic reaction|allergiás reakció|ELÖRDZSIK RIEKSÖN|B2|⚠️|A severe allergic reaction.
bandage|kötés, pólya|BENDIDZS|B1|🩹|Put a bandage on it.
plaster|sebtapasz|PLÁSZTER|A2|🩹|A plaster for my finger.
wound|seb|VÚND|B2|🩸|A deep wound.
escape|menekül|ISZKÉJP|B1|🏃|They escaped from the fire.
triage|osztályozás (sérülteké)|TRIÁZS|C1|🏥|Patients go through triage first.
defibrillator|defibrillátor|DIFIBRILÉJTER|C1|⚡|There's a defibrillator by the door.
tourniquet|érszorító|TURNIKÉJ|C1|🩸|Apply a tourniquet to stop the bleeding.
hypothermia|kihűlés|HÁJPÖTÖRMIÖ|C1|🥶|The climber was suffering from hypothermia.
evacuee|kitelepített|IVEKJUÍ|C1|🧳|The evacuees stayed in a school.
resuscitate|újraéleszt|RISZASZITÉJT|C1|❤️|They tried to resuscitate him.
fall|elesik|FÓL|A1|🤕|He falls down.
doctor|orvos|DOKTER|A1|🩺|Call a doctor!
quick|gyors|KVIK|A1|⚡|Quick! Call 112!
car|autó|KÁR|A1|🚗|a car accident
pain|fájdalom|PÉJN|A1|🤕|I have a pain here.
blood|vér|BLAD|A1|🩸|There's blood!
Call an ambulance!|Hívjon mentőt!|KÓL ÖN EMBJULÖNSZ|A2|🚑|Call an ambulance! He's not breathing.
Is anyone hurt?|Megsérült valaki?|IZ ENIVAN HÖRT|A2|🩹|Is anyone hurt?
Stay calm and wait for help.|Maradj nyugodt, és várj a segítségre.|SZTÉJ KÁM END VÉJT FOR HELP|B1|🧘|Stay calm and wait for help.
There's been an accident.|Baleset történt.|DZSERZ BÍN ÖN EKSZIDÖNT|A2|🚧|Help! There's been an accident.
`;
