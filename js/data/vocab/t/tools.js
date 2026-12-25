// Szerszamok, barkacsolas, auto. Sor: angol | magyar | kiejtes | szint | emoji | peldamondat | ellentet
export const RAW = `
tool|szerszám|TÚL|A2|🛠️|Where are the tools?
hammer|kalapács|HEMER|A2|🔨|Use a hammer to hit the nail.
nail|szög|NÉJL|A2|📌|Hit the nail with a hammer.
screw|csavar|SZKRÚ|B1|🔩|Turn the screw to the right.
screwdriver|csavarhúzó|SZKRÚDRÁJVER|B1|🪛|Pass me the screwdriver.
saw|fűrész|SZÓ|B1|🪚|Cut the wood with a saw.
drill|fúró; fúr|DRIL|B1|🛠️|Drill a hole in the wall.
spanner|villáskulcs|SZPENER|B2|🔧|I need a spanner to fix the bike.
ladder|létra|LEDER|B1|🪜|Climb the ladder carefully.
glue|ragasztó; ragaszt|GLÚ|A2|🧴|Glue the pieces together.
tape|ragasztószalag|TÉJP|A2|📼|Stick it with tape.
scissors|olló|SZIZERZ|A2|✂️|Cut the paper with scissors.
rope|kötél|RÓUP|B1|🪢|Tie it with a rope.
paint|festék; fest|PÉJNT|A2|🎨|White paint for the walls.
brush|ecset|BRAS|A2|🖌️|A wide brush.
bucket|vödör|BAKIT|B1|🪣|A bucket of water.
torch|zseblámpa|TÓRCS|B1|🔦|Take a torch, it's dark.
battery|elem|BETÖRI|A2|🔋|The torch needs new batteries.
wire|vezeték, drót|VÁJER|B1|〰️|A copper wire.
light bulb|villanykörte|LÁJT BALB|B1|💡|Change the light bulb.
fix|megjavít|FIKSZ|A2|🔧|Can you fix my bike?
repair|javít; javítás|RIPER|B1|🛠️|The car needs repairs.
build|épít|BILD|A2|🏗️|They built a new house.
measure|megmér|MEZSER|B1|📏|Measure the window.
tape measure|mérőszalag|TÉJP MEZSER|B2|📏|Use a tape measure.
toolbox|szerszámosláda|TÚLBOKSZ|B1|🧰|The toolbox is in the garage.
workshop|műhely|VÖRKSOP|B1|🏚️|Dad's workshop.
car|autó|KÁR|A1|🚗|A red car.
wheel|kerék|VÍL|A2|🛞|The front wheel.
engine|motor|ENDZSIN|B1|⚙️|The engine is too loud.
boot|csomagtartó|BÚT|B1|🧳|Put the bags in the boot.
bonnet|motorháztető|BONIT|B2|🚗|Open the bonnet.
windscreen|szélvédő|VINDSZKRÍN|B2|🪟|A crack in the windscreen.
headlights|fényszóró|HEDLÁJTSZ|B2|💡|Turn on your headlights.
gear|sebesség(fokozat)|GÍR|B2|⚙️|Change into second gear.
flat tyre|defekt|FLET TÁJER|B1|🛞|We had a flat tyre on the motorway.
spare tyre|pótkerék|SZPER TÁJER|B2|🛞|Put on the spare tyre.
jack|emelő (autó)|DZSEK|B2|🚗|Lift the car with a jack.
oil|olaj|OJL|A2|🛢️|Check the oil.
garage|autószerviz; garázs|GERÁZS|A2|🔧|Take the car to the garage.
service|szervizel; szerviz|SZÖRVISZ|B1|🔧|The car needs a service.
MOT|műszaki vizsga (brit)|EM ÓU TÍ|C1|📋|My car failed its MOT.
dent|horpadás|DENT|B2|🚗|There's a dent in the door.
scratch|karcolás|SZKRECS|B1|🚗|A scratch on the car.
DIY|barkácsolás|DÍ ÁJ VÁJ|B1|🔨|A DIY shop.
assemble|összeszerel|ÖSZEMBL|B2|🪑|Assemble the furniture yourself.
sand|csiszol|SZEND|B2|🪵|Sand the wood before you paint it.
plank|deszka|PLENK|B2|🪵|A wooden plank.
bolt|csavar (anyával)|BÓULT|B2|🔩|Nuts and bolts.
pliers|fogó|PLÁJERZ|B2|🛠️|Hold it with pliers.
key|kulcs|KÍ|A1|🔑|I lost my key.
lock|zár, bezár|LOK|A2|🔒|Lock the door.
box|doboz|BOKSZ|A1|📦|Put it in the box.
knife|kés|NÁJF|A1|🔪|A sharp knife.
string|zsinór, madzag|SZTRING|A2|🧵|Tie it with string.
needle|tű|NÍDL|B1|🪡|A needle and thread.
thread|cérna|TRED|B1|🧵|I need white thread.
broom|seprű|BRÚM|B1|🧹|Sweep the floor with a broom.
shovel|lapát|SAVL|B1|🪏|Use a shovel to dig.
axe|fejsze|EKSZ|B2|🪓|He cut the wood with an axe.
chain|lánc|CSÉJN|B1|⛓️|A bike chain.
hook|kampó, horog|HUK|B2|🪝|Hang your coat on the hook.
switch|kapcsoló|SZVICS|B1|🔘|Where's the light switch?
plug|dugó, csatlakozó|PLAG|B1|🔌|Plug in the kettle.
socket|konnektor|SZOKIT|B2|🔌|There's no socket near the bed.
wrench|csavarkulcs (US)|RENCS|B2|🔧|Hand me the wrench.
padlock|lakat|PEDLOK|B2|🔐|Lock your bike with a padlock.
lever|emelő, kar|LÍVER|C1|🕹️|Pull the lever.
chisel|véső|CSIZL|C1|🔨|He carved it with a chisel.
vice|satu|VÁJSZ|C1|🗜️|Hold the wood in a vice.
lathe|esztergagép|LÉJDZ|C1|⚙️|He made the bowl on a lathe.
mallet|fakalapács|MELIT|C1|🔨|Tap it gently with a mallet.
plane|gyalu|PLÉJN|C1|🪚|Smooth the wood with a plane.
soldering iron|forrasztópáka|SZOLDERING ÁJERN|C1|🔥|He fixed the wire with a soldering iron.
clamp|szorító|KLEMP|C1|🗜️|Use a clamp to hold the pieces.
awl|ár (szerszám)|ÓL|C1|📍|Make a hole with an awl.
cut|vág|KAT|A1|✂️|Cut the paper.
open|kinyit|ÓPÖN|A1|🔓|Open the box.
big|nagy|BIG|A1|🔨|a big hammer
small|kicsi|SZMÓL|A1|🔧|a small key
help|segít|HELP|A1|🤝|Help me, please.
pen knife|zsebkés|PEN NÁJF|A1|🔪|a small pen knife
spirit level|vízmérték|SZPIRIT LEVL|B2|📐|Use a spirit level.
sandpaper|csiszolópapír|SZENDPÉJPER|B1|🟫|rough sandpaper
nut|csavaranya|NAT|B1|🔩|nuts and bolts
washer|alátét|VOSER|B2|⭕|a metal washer
glue gun|ragasztópisztoly|GLÚ GAN|B1|🔫|a hot glue gun
staple gun|tűzőgép (kézi)|SZTÉJPL GAN|B2|📌|a staple gun
crowbar|feszítővas|KRÓBÁR|B2|🔧|open it with a crowbar
trowel|kőműveskanál|TRAUÖL|C1|🧱|a garden trowel
roller|festőhenger|RÓLER|B1|🎨|a paint roller
workbench|munkapad|VÖRKBENCS|B2|🛠️|tools on the workbench
hacksaw|fémfűrész|HEKSZÓ|C1|🪚|cut the pipe with a hacksaw
utility knife|tapétavágó|JUTILITI NÁJF|B2|🔪|a sharp utility knife
hinge|zsanér|HINDZS|B2|🚪|a squeaky hinge
drill bit|fúrófej|DRIL BIT|B2|🔩|a 6 mm drill bit
file|reszelő|FÁJL|B2|🪚|a metal file
rasp|ráspoly|RÁSZP|C2|🪚|a wood rasp
bradawl|ár (lyukasztó)|BREDÓL|C2|📍|Make a hole with a bradawl.
set square|derékszögű vonalzó|SZET SZKVER|B2|📐|draw with a set square
stud finder|gerendakereső|SZTAD FÁJNDER|C2|🔎|use a stud finder
sander|csiszológép|SZENDER|B2|🌀|an electric sander
jigsaw|dekopírfűrész|DZSIGSZÓ|C1|🪚|cut the curve with a jigsaw
circular saw|körfűrész|SZÖRKJULER SZÓ|B2|⚙️|a circular saw
handsaw|kézifűrész|HENDSZÓ|B2|🪚|cut it with a handsaw
Allen key|imbuszkulcs|ELÖN KÍ|B2|🔧|an Allen key for IKEA furniture
hammer drill|ütvefúró|HEMER DRIL|B2|🔨|drill into concrete with a hammer drill
nail gun|szegbelövő|NÉJL GAN|C1|🔫|a nail gun
wheelbarrow|talicska|VÍLBERÓ|B1|🛒|a wheelbarrow of soil
stepladder|fellépő létra|SZTEPLEDER|B2|🪜|stand on a stepladder
rivet|szegecs|RIVIT|C1|🔩|steel rivets
bracket|konzol, tartó|BREKIT|B2|📐|a shelf bracket
dowel|tipli, facsap|DAUÖL|C1|🪵|wooden dowels
varnish|lakk|VÁRNIS|B2|🖌️|a coat of varnish
primer|alapozó|PRÁJMER|C1|🎨|Use primer first.
sealant|tömítőanyag|SZÍLÖNT|C1|🧴|bathroom sealant
putty|gitt|PATI|C1|🟫|window putty
grout|fugázó|GRAUT|C2|⬜|tile grout
caulk|szilikonnal tömít|KÓK|C2|🧴|caulk the bath
`;
