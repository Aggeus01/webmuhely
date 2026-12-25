// Test. Sor: angol | magyar | kiejtes | szint | emoji | peldamondat | ellentet
export const RAW = `
body|test|BODI|A1|🧍|Exercise is good for your body.
head|fej|HED|A1|🗣️|My head hurts.
face|arc|FÉJSZ|A1|🙂|Wash your face.
eye|szem|ÁJ|A1|👁️|She has blue eyes.
ear|fül|ÍR|A1|👂|Elephants have very big ears.
nose|orr|NÓUZ|A1|👃|My nose is red because of the cold.
mouth|száj|MAUSZ|A1|👄|Open your mouth, please.
tooth|fog|TÚSZ|A1|🦷|I have a bad tooth.
teeth|fogak|TÍSZ|A1|🦷|Brush your teeth twice a day.
tongue|nyelv (testrész)|TANG|A2|👅|Don't show your tongue, it's rude!
lip|ajak|LIP|A2|👄|Her lips are dry because of the wind.
neck|nyak|NEK|A1|🦒|A giraffe has a long neck.
shoulder|váll|SÓULDER|A2|💪|He put his hand on my shoulder.
arm|kar|ÁRM|A1|💪|I broke my arm when I was ten.
hand|kéz|HEND|A1|✋|Wash your hands before dinner.
finger|ujj (kézen)|FINGER|A1|☝️|She has a ring on her finger.
thumb|hüvelykujj|SZAM|A2|👍|Thumbs up!
nail|köröm; szög|NÉJL|A2|💅|Don't bite your nails.
leg|láb (comb, lábszár)|LEG|A1|🦵|My legs are tired after the run.
knee|térd|NÍ|A2|🦵|I hurt my knee playing football.
foot|lábfej|FUT|A1|🦶|My left foot hurts.
feet|lábfejek|FÍT|A1|🦶|My feet are cold.
toe|lábujj|TÓU|A2|🦶|I hit my toe on the door.
back|hát (testrész)|BEK|A1|🔙|I have a pain in my back.
stomach|gyomor, has|SZTAMEK|A2|🤰|My stomach hurts. I ate too much.
chest|mellkas|CSESZT|A2|🫁|He felt a pain in his chest.
heart|szív|HÁRT|A2|❤️|Your heart beats faster when you run.
brain|agy|BRÉJN|A2|🧠|The brain needs a lot of sleep.
blood|vér|BLAD|A2|🩸|He lost a lot of blood in the accident.
bone|csont|BÓUN|A2|🦴|The dog is eating a bone.
skin|bőr|SZKIN|A2|🧴|Use sun cream to protect your skin.
beard|szakáll|BÍRD|A2|🧔|My grandfather has a white beard.
moustache|bajusz|MÖSZTÁS|A2|👨|He has a big black moustache.
eyebrow|szemöldök|ÁJBRAU|A2|🤨|She raised her eyebrows in surprise.
see|lát|SZÍ|A1|👀|I can't see without my glasses.
hear|hall|HÍR|A1|👂|Can you hear me?
smell|szag, illat; szagol|SZMEL|A2|👃|I can smell something burning.
touch|megérint|TACS|A2|🤚|Please don't touch the paintings.
smile|mosolyog; mosoly|SZMÁJL|A1|😊|She has a beautiful smile.
cry|sír|KRÁJ|A2|😢|The baby cried all night.|laugh
laugh|nevet|LÁF|A2|😂|We laughed at his jokes.|cry
breathe|lélegzik|BRÍDZS|A2|😮‍💨|Breathe in slowly.
forehead|homlok|FORID|B1|🤕|He has a scar on his forehead.
cheek|arc (orca)|CSÍK|B1|😊|She kissed him on the cheek.
chin|áll|CSIN|B1|🧔|He has a beard on his chin.
jaw|állkapocs|DZSÓ|B1|🦷|He broke his jaw in a fight.
throat|torok|SZRÓUT|B1|😷|I have a sore throat.
elbow|könyök|ELBÓU|B1|💪|Don't put your elbows on the table.
wrist|csukló|RISZT|B1|⌚|I wear my watch on my left wrist.
palm|tenyér|PÁM|B1|✋|She read my palm.
hip|csípő|HIP|B1|🧍|He hurt his hip when he fell.
ankle|boka|ENKL|B1|🦶|I twisted my ankle.
heel|sarok (láb)|HÍL|B1|👠|My heel hurts in these shoes.
muscle|izom|MASZL|B1|💪|He has big muscles.
lung|tüdő|LANG|B1|🫁|Smoking damages your lungs.
liver|máj|LIVER|B1|🫀|Too much alcohol damages the liver.
kidney|vese|KIDNI|B1|🫘|He needs a new kidney.
spine|gerinc|SZPÁJN|B1|🦴|Sit up straight, it's good for your spine.
skull|koponya|SZKAL|B1|💀|The skull protects the brain.
nerve|ideg|NÖRV|B1|🧠|The nerve in my tooth hurts.
sweat|izzad; izzadság|SZVET|B1|💦|I was sweating after the run.
yawn|ásít|JÓN|B1|🥱|Stop yawning, it's rude!
sneeze|tüsszent|SZNÍZ|B1|🤧|Cats make me sneeze.
shiver|reszket, didereg|SIVER|B1|🥶|She was shivering with cold.
nod|bólint|NOD|B1|🙂|He nodded and smiled.
wave|integet|VÉJV|B1|👋|She waved goodbye.
blink|pislog|BLINK|B1|😉|He didn't even blink.
stare|bámul|SZTER|B1|😳|Don't stare at people.
frown|ráncolja a homlokát|FRAUN|B1|😠|Why are you frowning?
scratch|vakar|SZKRECS|B1|🐈|The cat scratched me.
swallow|lenyel|SZVOLÓU|B1|💊|I can't swallow this big pill.
bleed|vérzik|BLÍD|B1|🩸|My finger is bleeding.
limb|végtag|LIM|B2|🦾|He lost a limb in the war.
organ|szerv|ÓRGÖN|B2|🫀|The heart is a vital organ.
vein|véna, ér|VÉJN|B2|🩸|The nurse found a vein in my arm.
artery|artéria, ütőér|ÁRTERI|B2|❤️|Fat can block your arteries.
joint|ízület|DZSOJNT|B2|🦴|My joints hurt when it's cold.
rib|borda|RIB|B2|🦴|He broke two ribs in the accident.
waist|derék|VÉJSZT|B2|📏|She has a narrow waist.
thigh|comb|SZÁJ|B2|🦵|I pulled a muscle in my thigh.
calf|vádli|KÁF|B2|🦵|My calves hurt after the run.
fist|ököl|FISZT|B2|✊|He hit the table with his fist.
eyelash|szempilla|ÁJLES|B2|👁️|She has long eyelashes.
eyelid|szemhéj|ÁJLID|B2|😌|My eyelids feel heavy.
pulse|pulzus|PALSZ|B2|💓|The nurse checked my pulse.
digest|megemészt|DÁJDZSESZT|B2|🍽️|Some people can't digest milk.
posture|testtartás|POSZCSER|B2|🧍|Good posture prevents back pain.
gesture|gesztus, mozdulat|DZSESZCSER|B2|👋|Italians use a lot of gestures.
grin|vigyorog|GRIN|B2|😁|He grinned at me.
giggle|kuncog|GIGL|B2|🤭|The girls giggled at the back of the class.
sigh|sóhajt|SZÁJ|B2|😮‍💨|She sighed and closed the book.
gasp|levegő után kapkod|GÁSZP|B2|😮|We gasped in surprise.
tremble|remeg|TREMBL|B2|🫨|Her hands were trembling.
stretch|nyújtózkodik|SZTRECS|B2|🙆|Stretch your arms above your head.
bend|hajol|BEND|B2|🙇|Bend your knees, not your back.
kneel|térdel|NÍL|B2|🧎|He knelt down to tie his shoe.
lean|hajol, támaszkodik|LÍN|B2|🧍|Don't lean out of the window.
squeeze|megszorít|SZKVÍZ|B2|🤏|She squeezed my hand.
grab|megragad|GREB|B2|✊|He grabbed my arm.
wink|kacsint|VINK|B2|😉|He winked at me across the room.
anatomy|anatómia|ÖNETÖMI|C1|🫀|We studied human anatomy.
abdomen|has (orvosi)|EBDÖMEN|C1|🩺|He felt a sharp pain in his abdomen.
torso|felsőtest, törzs|TÓRSZÓU|C1|🧍|He had bruises on his torso.
tendon|ín|TENDÖN|C1|🦵|He tore a tendon in his ankle.
cartilage|porc|KÁRTILIDZS|C1|🦴|The knee cartilage was damaged.
gland|mirigy|GLEND|C1|🔬|The thyroid is a gland in your neck.
saliva|nyál|SZÖLÁJVÖ|C1|💧|Saliva helps you digest food.
complexion|arcbőr, arcszín|KÖMPLEKSÖN|C1|🧴|She has a pale complexion.
dimple|gödröcske|DIMPL|C1|😊|She has dimples when she smiles.
knuckle|ujjperc|NAKL|C1|✊|He hurt his knuckles punching the wall.
spinal cord|gerincvelő|SZPÁJNL KÓRD|C1|🦴|The spinal cord carries messages from the brain.
reflex|reflex|RÍFLEKSZ|C1|⚡|The doctor tested my reflexes.
metabolism|anyagcsere|MÖTEBÖLIZM|C1|🔥|Exercise speeds up your metabolism.
dehydrated|kiszáradt|DÍHÁJDRÉJTID|C1|💧|Drink water, you're dehydrated.
numb|zsibbadt, érzéketlen|NAM|C1|🥶|My fingers are numb with cold.
twitch|rángatózik|TVICS|C1|😬|My eye keeps twitching.
clench|összeszorít|KLENCS|C1|✊|He clenched his fists in anger.
shrug|vállat von|SRAG|C1|🤷|She just shrugged and walked away.
squint|hunyorog|SZKVINT|C1|😑|She squinted in the bright sunlight.
gaze|tekint, néz (hosszan)|GÉJZ|C1|👀|He gazed out of the window.
glance|rápillant|GLÁNSZ|C1|👁️|She glanced at her watch.
stagger|tántorog|SZTEGER|C1|🥴|He staggered home after the party.
limp|biceg|LIMP|C1|🦯|He walked with a limp after the accident.
bruise|zúzódás, kék folt|BRÚZ|B2|🟣|I have a bruise on my leg.
appendix|vakbél|ÖPENDIKSZ|B2|🫃|He had his appendix out.
belly button|köldök|BELI BATN|A2|⭕|a belly button piercing
bladder|hólyag|BLEDER|B2|💧|a full bladder
bottom|fenék|BOTÖM|A2|🍑|I fell on my bottom.
collarbone|kulcscsont|KOLÖRBÓN|B2|🦴|a broken collarbone
eardrum|dobhártya|ÍRDRAM|B2|👂|a damaged eardrum
earlobe|fülcimpa|ÍRLÓB|B2|👂|a pierced earlobe
fingertip|ujjhegy|FINGERTIP|B1|☝️|at your fingertips
forearm|alkar|FORÁRM|B2|💪|a tattoo on his forearm
gums|íny|GAMZ|B1|🦷|My gums are bleeding.
hamstring|combhajlító ín|HEMSZTRING|C1|🦵|He pulled a hamstring.
kneecap|térdkalács|NÍKEP|B2|🦵|a broken kneecap
nostril|orrlyuk|NOSZTRÖL|B2|👃|Breathe through your nostrils.
pupil|pupilla|PJÚPL|B2|👁️|Her pupils were large.
scalp|fejbőr|SZKELP|B2|💆|an itchy scalp
shin|sípcsont|SIN|B2|🦵|He kicked me in the shin.
sole|talp|SZÓL|B1|🦶|the sole of your foot
temple|halánték|TEMPL|B2|🤕|a pain in my temple
womb|méh (anyaméh)|VÚM|C1|🤰|the baby in the womb
cheekbone|arccsont|CSÍKBÓN|B2|🦴|high cheekbones
armpit|hónalj|ÁRMPIT|B1|💪|Lift your arms.
fingernail|köröm (kézen)|FINGERNÉJL|A2|💅|a broken fingernail
navel|köldök|NÉJVL|B2|🫃|a pierced navel
toenail|lábköröm|TÓNÉJL|B1|🦶|cut your toenails
intestine|bél|INTESZTIN|B2|🫁|the small intestine
ligament|szalag (izom)|LIGÖMÖNT|C1|🦵|a torn ligament
retina|retina|RETINÖ|C1|👁️|damage to the retina
tonsils|mandulák|TONSZLZ|B2|👄|He had his tonsils out.
molar|őrlőfog|MÓLER|C1|🦷|a back molar
wisdom tooth|bölcsességfog|VIZDÖM TÚTH|B2|🦷|My wisdom tooth hurts.
freckle|szeplő|FREKL|B1|🧑|She has freckles.
wrinkle|ránc|RINKL|B1|👵|wrinkles around the eyes
Adam's apple|ádámcsutka|EDÖMZ EPL|B2|🗣️|His Adam's apple moved.
backbone|gerinc|BEKBÓN|B2|🦴|a strong backbone
biceps|bicepsz|BÁJSZEPSZ|B1|💪|big biceps
triceps|tricepsz|TRÁJSZEPSZ|B2|💪|triceps exercises
bloodstream|véráram|BLADSZTRÍM|C1|🩸|in the bloodstream
bone marrow|csontvelő|BÓN MERÓ|C1|🦴|a bone marrow transplant
bowel|bél|BAUÖL|C1|🫃|bowel cancer
breastbone|szegycsont|BRESZTBÓN|C1|🦴|pain in the breastbone
buttocks|fenék|BATÖKSZ|B2|🍑|an injection in the buttocks
calf muscle|vádliizom|KÁF MASZL|B2|🦵|a pulled calf muscle
digestive system|emésztőrendszer|DÁJDZSESZTIV SZISZTÖM|B2|🫃|the digestive system
eyeball|szemgolyó|ÁJBÓL|B2|👁️|a bloodshot eyeball
eye socket|szemüreg|ÁJ SZOKIT|C1|💀|a bruised eye socket
groin|ágyék|GROJN|C1|🩳|a groin injury
gullet|nyelőcső|GALIT|C1|👄|It stuck in my gullet.
hip bone|csípőcsont|HIP BÓN|B2|🦴|a broken hip bone
jawbone|állkapocscsont|DZSÓBÓN|B2|💀|a broken jawbone
larynx|gége|LERINKSZ|C1|🗣️|inflammation of the larynx
little finger|kisujj|LITL FINGER|A2|🤙|my little finger
index finger|mutatóujj|INDEKSZ FINGER|B1|☝️|point with your index finger
middle finger|középső ujj|MIDL FINGER|A2|🖕|my middle finger
ring finger|gyűrűsujj|RING FINGER|A2|💍|a ring on her ring finger
nape|tarkó|NÉJP|C1|💇|the nape of the neck
nervous system|idegrendszer|NÖRVÖSZ SZISZTÖM|B2|🧠|the central nervous system
pelvis|medence (csont)|PELVISZ|C1|🦴|a fractured pelvis
ribcage|bordakosár|RIBKÉJDZS|C1|🩻|the ribcage protects the lungs
shin bone|sípcsont|SIN BÓN|B2|🦵|I hit my shin bone.
skeleton|csontváz|SZKELITÖN|B1|💀|the human skeleton
taste buds|ízlelőbimbók|TÉJSZT BADZ|B2|👅|Your taste buds change.
thumbnail|hüvelykujjköröm|THAMNÉJL|B2|👍|a broken thumbnail
vocal cords|hangszalagok|VÓKL KORDZ|B2|🎤|She damaged her vocal cords.
windpipe|légcső|VINDPÁJP|C1|🫁|food in the windpipe
tears|könnyek|TÍRZ|A2|😢|tears in her eyes
blood type|vércsoport|BLAD TÁJP|B1|🩸|What's your blood type?
heartbeat|szívverés|HÁRTBÍT|B1|💓|a fast heartbeat
goosebumps|libabőr|GÚSZBAMPSZ|B1|🥶|I've got goosebumps.
birthmark|anyajegy|BÖRTHMÁRK|B2|🟤|a birthmark on his arm
blister|vízhólyag|BLISZTER|B1|🦶|new shoes gave me blisters
callus|bőrkeményedés|KELÖSZ|C1|🦶|calluses on my feet
dandruff|korpa (fejbőr)|DENDRÖF|B2|💇|anti-dandruff shampoo
eyesight|látás|ÁJSZÁJT|B1|👓|poor eyesight
hearing|hallás|HÍRING|B1|👂|good hearing
sense of smell|szaglás|SZENSZ OV SZMEL|B1|👃|a dog's sense of smell
immune system|immunrendszer|IMJÚN SZISZTÖM|B2|🛡️|a weak immune system
circulation|vérkeringés|SZÖRKJULÉJSÖN|B2|🩸|poor circulation
sneer|gúnyosan mosolyog|SZNÍR|C1|😏|He sneered at me.
pout|duzzog, csücsörít|PAUT|C1|😗|She pouted.
hiccup|csuklik|HIKAP|B1|😮|I've got hiccups.
burp|böfög|BÖRP|B1|😮‍💨|Don't burp at the table!
pant|liheg|PENT|B2|🐕|The dog was panting.
blush|elpirul|BLAS|B1|😊|She blushed.
flinch|összerezzen|FLINCS|C1|😬|He didn't flinch.
wince|eltorzul az arca (fájdalomtól)|VINSZ|C1|😣|She winced with pain.
My back is killing me.|Nagyon fáj a hátam.|MÁJ BEK IZ KILING MÍ|B2|😣|My back is killing me.
I've got a stiff neck.|Merev a nyakam.|ÁJV GOT Ö SZTIF NEK|B1|🙇|I slept badly, I've got a stiff neck.
She has her mother's eyes.|Az anyja szemét örökölte.|SÍ HEZ HER MADZSERZ ÁJZ|B1|👀|She has her mother's eyes.
He's left-handed.|Balkezes.|HÍZ LEFT HENDID|A2|✍️|He's left-handed.
My legs are aching after the run.|Futás után sajog a lábam.|MÁJ LEGZ ÁR ÉJKING ÁFTER DZSÖ RAN|B1|🦵|My legs are aching after the run.
I bit my tongue.|Megharaptam a nyelvem.|ÁJ BIT MÁJ TANG|B1|👅|Ouch! I bit my tongue.
He cracked his knuckles.|Megropogtatta az ujjait.|HÍ KREKT HIZ NAKLZ|C1|✊|He cracked his knuckles before playing.
I've got pins and needles in my foot.|Zsibbad a lábam.|ÁJV GOT PINZ END NÍDLZ IN MÁJ FUT|C1|🦶|I've got pins and needles in my foot.
`;
