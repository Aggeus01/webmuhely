// Szakmák alapszavai: más csomag kell egy mérnöknek, és más egy szabónak. Ezekkel kezd, aki a munkájához tanul (js/data/vocab/path/goalwords.js), utána a szótár témái jönnek.
// Szó: angol | magyar | mire figyelj, miért ez a szó | mondat, [így] jelölve a szó | a mondat magyarul | kiejtés. A tests/celszavak.test.mjs ellenőrzi.
export const JOB_WORDS = {
engineer: `
drawing|műszaki rajz|A „draw” (rajzol) szóból jön. A munkában nem festményt, hanem tervrajzot jelent.|Please send me the latest [drawing].|Kérem, küldje el a legfrissebb rajzot.|DRÓING
measure|mér, megmér|Igeként mér, főnévként intézkedés. Itt mindig igeként használd.|We [measure] every part twice.|Minden alkatrészt kétszer mérünk meg.|MEZSÖ
size|méret|Általános szó a nagyságra. Ha pontos számok kellenek a rajzra, az a „dimensions”.|The [size] of the hole is wrong.|A furat mérete rossz.|SZÁJZ
tolerance|tűrés|Mennyit térhet el a kész darab a rajztól. Az emberi türelmet is ezzel mondják.|The [tolerance] is very small here.|Itt nagyon kicsi a tűrés.|TOLERENSZ
load|terhelés|Amit a szerkezetnek el kell bírnia. Rakományt is jelent, mert azt is viszi valami.|This beam carries a heavy [load].|Ez a gerenda nagy terhelést visel.|LÓUD
strength|szilárdság, erő|A „strong” (erős) főnévi alakja, ezért lesz a végén -th, mint a „length” szóban.|We tested the [strength] of the steel.|Megvizsgáltuk az acél szilárdságát.|SZTRENGSZ
steel|acél|Anyagnév, ezért nem kap „a” szót: made of steel.|The frame is made of [steel].|A váz acélból van.|SZTÍL
machine|gép|Maga a szerkezet. A „machinery” az összes gép együtt, annak nincs többes száma.|The [machine] stopped this morning.|A gép ma reggel leállt.|MÖSÍN
failure|meghibásodás|A „fail” (elromlik, nem sikerül) főneve. Szerkezetnél meghibásodás, embernél kudarc.|We found the cause of the [failure].|Megtaláltuk a meghibásodás okát.|FÉJLJÖ
replace|kicserél|Régi ki, új be. Ami az új, az „with” után jön: replace it with a new one.|We must [replace] this part today.|Ezt az alkatrészt ma ki kell cserélnünk.|RIPLÉJSZ
requirement|követelmény|Amit a megrendelő vagy a szabvány előír. Többnyire többes számban áll.|The design meets all the [requirements].|A terv minden követelménynek megfelel.|RIKVÁJÖMENT
efficient|hatékony|Kevés energiával sokat végez. Az „effective” csak annyit mond, hogy beválik.|The new pump is more [efficient].|Az új szivattyú hatékonyabb.|IFISÖNT
prototype|prototípus, első példány|Az első kipróbálható darab, mielőtt sokat gyártanak belőle.|We built a [prototype] in two weeks.|Két hét alatt megépítettük a prototípust.|PRÓUTÖTÁJP
safety|biztonság|A balesettől véd. A „security” a tolvajtól és a támadástól.|[Safety] comes first on this site.|Ezen a helyen a biztonság az első.|SZÉJFTI
deadline|határidő|Az utolsó nap. „Meet the deadline” annyi, mint tartani a határidőt.|The [deadline] is next Friday.|A határidő jövő péntek.|DEDLÁJN`,
tailor: `
fabric|szövet, anyag|Amiből a ruha készül. A „material” is jó, de az bármilyen anyag lehet.|This [fabric] is soft and light.|Ez az anyag puha és könnyű.|FEBRIK
needle|tű|Varrótű és injekciós tű is. A gombostű viszont „pin”.|I need a thinner [needle].|Vékonyabb tűre van szükségem.|NÍDL
thread|cérna|A szó eleje th, nyelvvel a fogak között: így nem lesz belőle „red”.|Do you have black [thread]?|Van fekete cérnája?|THRED
sew|varr|Úgy írjuk, mint a „new” szót, de „szó” a kiejtése. Múlt idő: sewed, majd sewn.|I [sew] every button by hand.|Minden gombot kézzel varrok fel.|SZÓU
button|gomb|A ruhán és a gépen is ez a gomb.|One [button] is missing.|Egy gomb hiányzik.|BATN
zip|cipzár|Brit szó, amerikaiul „zipper”. A vevő bármelyiket mondhatja.|The [zip] is broken.|Elromlott a cipzár.|ZIP
sleeve|ruhaujj|A kéz ujja „finger”, a ruháé „sleeve”. Magyarul egy szó, angolul kettő.|The [sleeves] are too long.|Az ujja túl hosszú.|SZLÍV
waist|derék|Ugyanúgy hangzik, mint a „waste” (hulladék), a mondatból derül ki, melyik.|The skirt is tight at the [waist].|A szoknya deréknál szűk.|VÉJSZT
measurements|méretek (emberé)|Amit mérőszalaggal veszel le. „Take your measurements” annyi, mint méretet venni.|Can I take your [measurements]?|Levehetem a méreteit?|MEZSÖMENTSZ
alter|átalakít, igazít|Kész ruhán igazítasz. A „change” itt félreérthető, mert az átöltözést is jelenthet.|We can [alter] this jacket for you.|Ezt a zakót át tudjuk alakítani önnek.|ÓLTÖ
shorten|felhajt, rövidít|A „short” (rövid) és az -en: rövidebbé tesz. A párja „lengthen”, hosszabbít.|Could you [shorten] these trousers?|Fel tudná hajtani ezt a nadrágot?|SÓRTN
fit|jó a mérete, illik rá|A méretre mondjuk. Ha színben, stílusban áll jól, az a „suit”.|The dress [fits] you perfectly.|A ruha mérete tökéletes önre.|FIT
loose|bő, laza|Egy s nélkül, „lose” alakban már azt jelenti: elveszít.|The coat is a bit [loose].|A kabát egy kicsit bő.|LÚSZ
tight|szűk, szoros|A „loose” ellentéte. A gh néma, mint a „night” szóban.|These trousers are too [tight].|Ez a nadrág túl szűk.|TÁJT
ready|kész|Ruháról: elviheted. „Will be ready” annyi, mint kész lesz.|Your suit will be [ready] on Monday.|Hétfőre kész lesz az öltönye.|REDI`,
metalworker: `
weld|hegeszt|Két fémdarabot olvasztva köt össze. A hegesztő: „welder”.|I [weld] steel pipes.|Acélcsöveket hegesztek.|VELD
metal|fém|Az összes fém közös neve. A vas „iron”, az acél „steel”.|Cut the [metal] here.|Itt vágd el a fémet.|METL
sheet|lemez|Bármi, ami vékony és lapos: fémlemez, papírlap, lepedő.|This is a two-millimetre [sheet].|Ez kétmilliméteres lemez.|SÍT
pipe|cső|Merev cső. A hajlékony, locsolóhoz való cső „hose”.|The [pipe] is too short.|A cső túl rövid.|PÁJP
drill|fúr; fúró|Ige és főnév is: a géppel fúrsz, és a gép neve is ez.|[Drill] four holes in the plate.|Fúrj négy lyukat a lapba.|DRIL
grind|köszörül|Darál is: kávét és húst is ezzel mondanak. Múlt idő: ground.|[Grind] the edges after cutting.|Vágás után köszörüld le az éleket.|GRÁJND
bend|hajlít|Múlt idő: bent. Ami már el van hajolva, az „bent”.|We [bend] the sheet on this machine.|Ezen a gépen hajlítjuk a lemezt.|BEND
sharp|éles|Kés, él és kanyar is lehet ilyen. A tompa: „blunt”.|Be careful, the edge is [sharp].|Vigyázz, éles a széle.|SÁRP
screw|csavar|Ez megy a fába vagy a lemezbe. Amire anya kerül, az a „bolt”.|One [screw] is loose.|Egy csavar laza.|SZKRÚ
nut|csavaranya|Dió is, anya is. A csavarok mellett mindig az anya.|Tighten the [nut] with this.|Ezzel húzd meg az anyát.|NAT
gloves|kesztyű|Párban jár, ezért többes szám. Magyarul egyes: kesztyű.|Always wear [gloves] here.|Itt mindig viselj kesztyűt.|GLAVZ
goggles|védőszemüveg|Erősebb, zárt szemüveg. A sima szemüveg „glasses”. Mindkettő többes szám.|Put on your [goggles] first.|Előbb vedd fel a védőszemüveget.|GOGLZ
accurate|pontos|A méretre, adatra. Az időben érkező ember „punctual”.|The cut must be [accurate].|A vágásnak pontosnak kell lennie.|EKJÖRET
rust|rozsda|A rozsdás: „rusty”. Az -y a végén ugyanaz, mint a magyar -s.|There is [rust] on this part.|Ez az alkatrész rozsdás.|RASZT
set up|beállít|A gépet munkára készíted. Két szó, és együtt adják a jelentést.|I [set up] the machine every morning.|Minden reggel én állítom be a gépet.|SZET AP`,
operator: `
shift|műszak|Eltolást is jelent: a munkanap egyik eltolt része. „Night shift” az éjszakás műszak.|My [shift] starts at six.|Hatkor kezdődik a műszakom.|SIFT
line|gyártósor|A „production line” rövidítve. Amúgy vonal és sor is.|The [line] stopped at nine.|Kilenckor leállt a sor.|LÁJN
part|alkatrész|Rész, darab. A tartalék alkatrész: „spare part”.|This [part] is damaged.|Ez az alkatrész sérült.|PÁRT
faulty|hibás|Tárgyra mondjuk, ami rosszul működik. Emberre nem.|Put the [faulty] pieces in this box.|A hibás darabokat ebbe a dobozba tedd.|FÓLTI
switch on|bekapcsol|A „switch” kapcsoló. On: be, off: ki.|[Switch on] the machine slowly.|Lassan kapcsold be a gépet.|SZVICS ON
switch off|kikapcsol|Az „off” a kikapcsolt állapot. A lámpánál is ezt látod.|[Switch off] the power first.|Előbb kapcsold ki az áramot.|SZVICS OF
press|megnyom|Gombot nyomsz meg. Ajtót vagy kocsit viszont „push”.|[Press] the red button to stop it.|Nyomd meg a piros gombot, hogy leálljon.|PRESZ
check|ellenőriz|Átnézed, rendben van-e. A „control” irányít, nem ellenőriz.|I [check] every piece.|Minden darabot ellenőrzök.|CSEK
supervisor|műszakvezető, felettes|Super: fölötte, vis: néz. Aki fölülről ránéz a munkára.|Call the [supervisor], please.|Hívd a műszakvezetőt, kérlek.|SZÚPÖVÁJZÖ
repair|megjavít|Hivatalosabb, mint a „fix”. Táblán és papíron ezt látod.|They will [repair] it tomorrow.|Holnap megjavítják.|RIPEÖ
break down|elromlik, lerobban|Gépre, autóra mondjuk. Ha tárgy törik el, elég a „break”.|The machines never [break down].|A gépek soha nem romlanak el.|BRÉJK DAUN
pack|csomagol|A csomagoló: „packer”, a csomag: „package”.|We [pack] two hundred boxes a day.|Napi kétszáz dobozt csomagolunk.|PEK
protective|védő|A „protect” (véd) szóból. Védőruha: protective clothing.|You need [protective] clothing here.|Itt védőruha kell.|PRÖTEKTIV
overtime|túlóra|Over: túl, time: idő. „Work overtime” annyi, mint túlórázni.|Can you work [overtime] today?|Tudsz ma túlórázni?|ÓUVÖTÁJM
break|szünet|A „break” eltör is. Itt megtöri a munkát: szünet.|We have a [break] at ten.|Tízkor van szünetünk.|BRÉJK`,
warehouse: `
warehouse|raktár|Ware: áru, house: ház. Az áruk háza.|I work in a [warehouse].|Raktárban dolgozom.|VEÖHAUSZ
forklift|targonca|Fork: villa, lift: emel. A két villájával emel.|Can you drive a [forklift]?|Tudsz targoncát vezetni?|FÓRKLIFT
pallet|raklap|Erre rakják az árut, a targonca ezt emeli fel.|Put the boxes on the [pallet].|Tedd a dobozokat a raklapra.|PELET
shelf|polc|Többes száma „shelves”: az f-ből v lesz.|The box is on the top [shelf].|A doboz a felső polcon van.|SELF
order|rendelés|Sorrend is, parancs is. Raktárban szinte mindig rendelés.|This [order] is not complete.|Ez a rendelés nem teljes.|ÓDÖ
delivery|szállítmány, kiszállítás|A „deliver” (kiszállít) főneve.|The [delivery] arrives at eight.|Nyolckor érkezik a szállítmány.|DILIVÖRI
load|felrak, megrak|Autóra vagy gépbe rakod. Leveszed: „unload”, az un- fordít.|We [load] the truck together.|Együtt rakjuk meg a teherautót.|LÓUD
unload|lerak, kirakodik|Az un- az ellenkezőjére fordít: load, unload.|[Unload] the van first.|Először a furgont rakjátok ki.|ANLÓUD
stock|készlet|Ami raktáron van. „In stock”: van készleten, „out of stock”: elfogyott.|We have none in [stock].|Nincs belőle készleten.|SZTOK
label|címke|A dobozra ragasztott cédula. Ruhában is ez van.|Check the [label] before you send it.|Nézd meg a címkét, mielőtt elküldöd.|LÉJBL
scan|leolvas, beolvas|A vonalkódot olvasod le vele: scan the barcode.|[Scan] every box, please.|Minden dobozt olvass be, kérlek.|SZKEN
heavy|nehéz (súlyra)|Csak a súlyra. A nehéz feladat „difficult” vagy „hard”.|This box is too [heavy].|Ez a doboz túl nehéz.|HEVI
weight|súly|A gh néma, ezért úgy hangzik, mint a „wait” (vár).|What is the [weight] of this pallet?|Mennyi ennek a raklapnak a súlya?|VÉJT
aisle|sor (polcok között)|Az s néma. A boltban és a repülőn is ez a folyosó két sor között.|It is in [aisle] seven.|A hetes sorban van.|ÁJL
missing|hiányzó|Ami nincs a helyén. „Two boxes are missing”: két doboz hiányzik.|Two boxes are [missing].|Két doboz hiányzik.|MISZING`,
driver: `
truck|teherautó, kamion|Amerikai szó, de Európában is értik. Az angolok „lorry” szót is mondanak.|My [truck] is outside.|Kint áll a kamionom.|TRAK
trailer|pótkocsi|A „trail” (von maga után) szóból: amit a kamion húz.|The [trailer] is empty.|A pótkocsi üres.|TRÉJLÖ
load|rakomány|Amit viszel. Igeként: megrak.|Where do I leave the [load]?|Hol hagyjam a rakományt?|LÓUD
deliver|kiszállít|Elviszed a helyére. A kiszállítás: „delivery”.|I have to [deliver] this by noon.|Ezt délig ki kell szállítanom.|DILIVÖ
address|cím|Két d, két s. A könyv vagy film címe viszont „title”.|Is this the right [address]?|Ez a jó cím?|EDRESZ
sign|aláír|A g néma. Főnévként tábla: az út mentén ezt nézed.|Please [sign] here.|Kérem, itt írja alá.|SZÁJN
receipt|átvételi elismervény, nyugta|A p néma: „riszít”. Erre írják alá, hogy megjött.|I need a [receipt], please.|Kérek egy átvételi elismervényt.|RISZÍT
customs|vám|Mindig s-sel a végén. S nélkül „custom” szokást jelent.|We waited at [customs] for hours.|Órákig vártunk a vámnál.|KASZTÖMZ
border|határ|Két ország között. A határidő viszont „deadline”.|I cross the [border] every week.|Minden héten átlépem a határt.|BÓDÖ
fuel|üzemanyag|Benzin és gázolaj együtt. A gázolaj „diesel”.|I stop for [fuel] here.|Itt állok meg üzemanyagért.|FJÚÖL
delay|késés|Főnév és ige is. Ha te késel: I am late.|There is a two-hour [delay].|Két óra késés van.|DILÉJ
route|útvonal|A brit kiejtése „rút”, az amerikai gyakran „raut”.|This [route] is shorter.|Ez az útvonal rövidebb.|RÚT
reverse|tolat|Visszafelé megy. Az autóban az R betű ezt jelzi.|You can [reverse] to gate four.|A négyes kapuhoz tolathatsz.|RIVÖRSZ
tyre|gumiabroncs|Brit írás, amerikaiul „tire”. Kiejtve ugyanaz.|I have a flat [tyre].|Defektes a kerekem.|TÁJÖ
rest|pihenő|A sofőrnek kötelező pihenője: „rest period”.|I must take a [rest] now.|Most pihenőt kell tartanom.|RESZT`,
carer: `
carer|gondozó, ápoló|A „care” (gondoskodik) és az -er: aki gondoskodik. Amerikaiul „caregiver”.|I work as a [carer].|Gondozóként dolgozom.|KEÖRÖ
elderly|idős|Udvariasabb, mint az „old”. Emberről ezt mondd.|I look after an [elderly] couple.|Egy idős házaspárt gondozok.|ELDÖLI
look after|gondoz, vigyáz valakire|Három szó közül ez a „look” nem nézést jelent. „Look for” viszont keres.|I [look after] my patients every day.|Minden nap gondozom a betegeimet.|LUK ÁFTÖ
get dressed|felöltözik|A „dress” ruha, „get dressed”: ruhás lesz, vagyis felöltözik.|Let me help you [get dressed].|Hadd segítsek felöltözni.|GET DRESZT
wash|megmos, megmosdat|Kezet, ruhát és embert is. Hajat is: wash your hair.|I [wash] her hair twice a week.|Hetente kétszer mosom meg a haját.|VOS
wheelchair|kerekesszék|Wheel: kerék, chair: szék. Pont mint magyarul.|Do you need the [wheelchair]?|Szüksége van a kerekesszékre?|VÍLCSEÖ
pain|fájdalom|„I have a pain in my leg”: fáj a lábam. A fájdalmas: „painful”.|Do you have any [pain]?|Van fájdalma?|PÉJN
tablet|tabletta|A „pill” is jó, de az orvos és a doboz „tablet” szót ír.|Take one [tablet] after breakfast.|Reggeli után vegyen be egy tablettát.|TEBLET
blood pressure|vérnyomás|Blood: vér, pressure: nyomás. Szó szerint ugyanaz.|Your [blood pressure] is normal.|Normális a vérnyomása.|BLAD PRESÖ
dizzy|szédülő|„I feel dizzy”: szédülök. Angolul úgy mondjuk, hogy szédülősnek érzem magam.|Do you feel [dizzy]?|Szédül?|DIZI
fall|esés; elesik|Múlt idő: fell. Időseknél az egyik legfontosabb szó.|She had a bad [fall] last week.|Múlt héten csúnyán elesett.|FÓL
lean on|rátámaszkodik|Erre a karra támaszkodik. „On”, mert rajta van a súly.|You can [lean on] me.|Támaszkodjon rám.|LÍN ON
bandage|kötés, fásli|Nagyobb kötés. A ragtapasz „plaster”.|I will change your [bandage].|Kicserélem a kötését.|BENDIDZS
appointment|időpont (orvosnál)|Megbeszélt időpont. A „meeting” munkahelyi megbeszélés.|Your [appointment] is at ten.|Tízre van időpontja.|ÖPOJNTMENT
gently|óvatosan, finoman|A „gentle” (gyengéd) és az -ly: hogyan? Gyengéden.|I will move you [gently].|Óvatosan fogom mozdítani.|DZSENTLI`,
security: `
security|biztonsági őrség, biztonság|Támadás és lopás ellen véd. A balesetek ellen a „safety”.|Please call [security].|Kérem, hívja a biztonságiakat.|SZIKJURITI
guard|őr|A u néma: „gárd”. „Security guard” a teljes neve.|The [guard] is at the main door.|Az őr a főbejáratnál van.|GÁRD
entrance|bejárat|Az „enter” (belép) főneve. A párja az „exit”.|The [entrance] is on the left.|A bejárat bal oldalon van.|ENTRENSZ
exit|kijárat|Minden zöld táblán ott van. Igeként: kimegy.|This is only an [exit].|Ez csak kijárat.|EKSZIT
badge|belépőkártya, kitűző|Amit a ruhádra csíptetsz. A dg egyetlen dzs hang.|Can I see your [badge]?|Láthatom a belépőkártyáját?|BEDZS
allowed|megengedett|„You are not allowed”: nem szabad. Udvariasabb, mint a „you can't”.|You are not [allowed] to park here.|Itt nem szabad parkolni.|ÖLAUD
search|átvizsgál|Táskát, embert, termet. „For” után az jön, amit keresel.|I need to [search] your bag.|Át kell vizsgálnom a táskáját.|SZÖRCS
empty|kiürít|Melléknévként üres, igeként kiürít.|Please [empty] your pockets.|Kérem, ürítse ki a zsebeit.|EMPTI
suspicious|gyanús|A „suspect” (gyanúsít) szóból. A gyanakvó emberre is mondják.|I saw a [suspicious] car.|Láttam egy gyanús autót.|SZÖSZPISÖSZ
theft|lopás|Maga a tett. Aki teszi, az a „thief”.|We report every [theft].|Minden lopást jelentünk.|THEFT
alarm|riasztó|Az ébresztőóra is „alarm”. Mindkettő megszólal: goes off.|The [alarm] went off at night.|Éjjel megszólalt a riasztó.|ÖLÁRM
report|jelent; jelentés|Ige és főnév is. A műszak végén „write a report”.|I have to [report] this.|Ezt jelentenem kell.|RIPÓRT
witness|szemtanú|Aki látta. Igeként: szemtanúja valaminek.|Is there a [witness]?|Van szemtanú?|VITNESZ
calm down|megnyugszik|Az l néma: „kám”. Mindig nyugodt hangon mondd.|Please [calm down], sir.|Kérem, nyugodjon meg, uram.|KÁM DAUN
visitor|látogató|A „visit” és az -or: aki látogat.|Every [visitor] signs here.|Minden látogató itt ír alá.|VIZITÖ`,
hairdresser: `
haircut|hajvágás|Hair: haj, cut: vágás. „I'd like a haircut”: hajat szeretnék vágatni.|Would you like a [haircut]?|Hajvágást szeretne?|HEÖKAT
fringe|frufru|Brit szó, amerikaiul „bangs”. A külföldi vendég bármelyiket mondhatja.|Shall I cut your [fringe]?|Levágjam a frufruját?|FRINDZS
layers|lépcsőzetes (fazon)|A „layer” réteg. Rétegekben vágod, attól lesz lépcsőzetes.|Do you want [layers]?|Lépcsőzetesre szeretné?|LÉJÖZ
trim|igazítás (hajvágásnál)|Csak a végéből egy keveset. A „cut” ennél több.|It is just a [trim].|Ez csak egy igazítás.|TRIM
dye|befest (hajat)|Úgy hangzik, mint a „die” (meghal), de y-nal írjuk. Falat festeni: „paint”.|We [dye] hair with natural colours.|Természetes színekkel festünk hajat.|DÁJ
highlights|melír|Kiemelt, világosabb tincsek. „High” és „light”: magas és világos.|She wants blonde [highlights].|Szőke melírt szeretne.|HÁJLÁJTSZ
roots|hajtő, lenövés|A növény gyökere is „root”. A hajnál a lenőtt tő.|Your [roots] are showing.|Látszik a lenövése.|RÚTSZ
curly|göndör|Az -y a végén, mint a magyar -s vagy -ös. Az egyenes: „straight”.|You have lovely [curly] hair.|Gyönyörű göndör haja van.|KÖRLI
straight|egyenes|A gh néma. Irányra is mondják: go straight.|Do you want it [straight]?|Egyenesre szeretné?|SZTRÉJT
rinse|leöblít|Vízzel, sampon után. Edényt és szájat is.|I will [rinse] your hair now.|Most leöblítem a haját.|RINSZ
dry|száraz; megszárít|Hajtípus és művelet is. A hajszárító: „hairdryer”.|Is your hair [dry] or oily?|Száraz vagy zsíros a haja?|DRÁJ
split ends|töredezett hajvég|Split: széthasadt, end: vég. Többes számban, mert sok van.|You have some [split ends].|Van egy kis töredezett hajvége.|SZPLIT ENDZ
shoulder|váll|„Shoulder-length”: vállig érő. Ezzel mutatod meg a hosszt.|I will cut it to your [shoulders].|Vállig érőre vágom.|SÓULDÖ
beard|szakáll|A bajusz: „moustache”. A férfi vendég mindkettőt kérheti.|Shall I trim your [beard]?|Megigazítsam a szakállát?|BÍRD
appointment|időpont|Megbeszélt időpont. „Make an appointment”: időpontot kér.|Do you have an [appointment]?|Van időpontja?|ÖPOJNTMENT`,
cleaner: `
mop|felmos; felmosó|Ige és főnév is. A hozzá való vödör: „bucket”.|I [mop] the floor every evening.|Minden este felmosom a padlót.|MOP
bucket|vödör|Vízhez, felmosáshoz. A szemetes viszont „bin”.|Fill the [bucket] with warm water.|Töltsd meg a vödröt meleg vízzel.|BAKIT
floor|padló; emelet|Szobában padló, épületben emelet. „Second floor”: második emelet.|The [floor] is wet.|Vizes a padló.|FLÓ
dust|por; letöröl|Főnév és ige is: „dust the shelves” annyi, mint leporolja a polcokat.|There is [dust] on the desk.|Poros az asztal.|DASZT
wipe|letöröl|Ruhával. A „clean” általános, a „wipe” maga a mozdulat.|[Wipe] the tables, please.|Töröld le az asztalokat, kérlek.|VÁJP
vacuum|porszívóz|Az angolok „hoover” szót is mondanak, egy márka után.|I [vacuum] the offices first.|Először az irodákat porszívózom ki.|VEKJÚM
bin|szemetes|Brit szó, amerikaiul „trash can”. „Empty the bins”: ürítsd ki.|The [bin] is full.|Tele van a szemetes.|BIN
rubbish|szemét|Brit szó, amerikaiul „trash” vagy „garbage”. Nincs többes száma.|Take out the [rubbish], please.|Vidd ki a szemetet, kérlek.|RABIS
stain|folt|Ami nehezen jön ki. Ruhán, szőnyegen.|I can't remove this [stain].|Ezt a foltot nem tudom kiszedni.|SZTÉJN
detergent|tisztítószer, mosószer|A dobozon ezt látod. Beszédben elég a „cleaning liquid”.|This [detergent] is very strong.|Ez a tisztítószer nagyon erős.|DITÖRDZSENT
sheets|lepedő, ágynemű|A „sheet” lap: ez az ágyra terített lap.|Change the [sheets] in room five.|Cseréld ki az ágyneműt az ötösben.|SÍTSZ
towel|törölköző|Fürdőben és konyhában is. A papírtörlő: „paper towel”.|The guests need clean [towels].|A vendégeknek tiszta törölköző kell.|TAUÖL
tidy|rendet rak; rendes|Elpakol. A „clean” koszt szed, a „tidy” rendet csinál.|I [tidy] the kitchen last.|Utoljára a konyhában rakok rendet.|TÁJDI
key|kulcs|Úgy hangzik, mint a „kí”. A megoldókulcs is „key”.|Where do I leave the [key]?|Hol hagyjam a kulcsot?|KÍ
finish|végez, befejez|Utána -ing jön: finish cleaning.|I [finish] at four.|Négykor végzek.|FINIS`,
};
