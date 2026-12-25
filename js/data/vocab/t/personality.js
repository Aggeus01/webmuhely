// Szemelyiseg. Sor: angol | magyar | kiejtes | szint | emoji | peldamondat | ellentet
export const RAW = `
kind|kedves|KÁJND|A1|😊|She is very kind.|unkind
funny|vicces|FANI|A1|😂|My dad is funny.
shy|félénk|SÁJ|A2|😳|He is shy with new people.|outgoing
lazy|lusta|LÉJZI|A2|🦥|Don't be lazy!|hard-working
hard-working|szorgalmas|HÁRD VÖRKING|A2|💪|She is hard-working.|lazy
clever|okos|KLEVER|A2|🧠|A clever student.|stupid
polite|udvarias|PÖLÁJT|A2|🙇|Be polite to guests.|rude
rude|udvariatlan, durva|RÚD|A2|😤|Don't be rude!|polite
friendly|barátságos|FRENDLI|A1|🙂|Our teacher is friendly.|unfriendly
honest|őszinte, becsületes|ONISZT|B1|🤞|He is an honest man.|dishonest
patient|türelmes|PÉJSÖNT|B1|⏳|Be patient with children.|impatient
generous|nagylelkű|DZSENERÖSZ|B1|🎁|My aunt is very generous.|mean
mean|fukar; gonosz|MÍN|B1|😒|Don't be mean to your sister.|generous
selfish|önző|SZELFIS|B1|🙋|He's so selfish.|selfless
outgoing|nyitott, társaságkedvelő|AUTGÓING|B1|🥳|She's very outgoing.|shy
reliable|megbízható|RILÁJEBL|B1|✅|A reliable worker.|unreliable
easy-going|laza, könnyed|ÍZI GÓING|B1|😎|My parents are easy-going.
bossy|parancsolgató|BOSZI|B1|👆|My sister is bossy.
stubborn|makacs|SZTABÖRN|B2|🐐|He's as stubborn as a mule.
ambitious|ambiciózus, törekvő|EMBISÖSZ|B2|🚀|An ambitious young lawyer.
sensible|józan, értelmes|SZENSZIBL|B2|🧐|A sensible decision.
sensitive|érzékeny|SZENSZITIV|B2|🥺|He's very sensitive.
modest|szerény|MODISZT|B2|🙏|She's modest about her success.|arrogant
arrogant|arrogáns|ERÖGENT|B2|😏|An arrogant manager.|modest
cheeky|szemtelen, pimasz|CSÍKI|B2|😜|A cheeky little boy.
thoughtful|figyelmes|TÓTFUL|B2|💐|How thoughtful of you!|thoughtless
moody|szeszélyes|MÚDI|B2|🌦️|He's moody in the morning.
open-minded|nyitott gondolkodású|ÓPEN MÁJNDID|B2|🌈|My grandma is very open-minded.|narrow-minded
narrow-minded|szűklátókörű|NERÓ MÁJNDID|B2|🚧|Narrow-minded people.|open-minded
conscientious|lelkiismeretes|KONSIENSÖSZ|C1|📋|A conscientious employee.
gullible|hiszékeny|GALIBL|C1|🐑|Don't be so gullible.
resilient|ellenálló, rugalmas lelkű|RIZILIENT|C1|🌱|Children are resilient.
assertive|határozott, magabiztos|ESZÖRTIV|C1|🗣️|Be more assertive at work.
introvert|introvertált|INTROVÖRT|C1|📚|Introverts need time alone.|extrovert
extrovert|extrovertált|EKSZTROVÖRT|C1|🎉|Extroverts love parties.|introvert
brave|bátor|BRÉJV|A2|🦁|A brave firefighter.|cowardly
cowardly|gyáva|KAUERDLI|B2|🐔|A cowardly act.|brave
calm|nyugodt|KÁM|A2|😌|She's always calm.
nervous|ideges|NÖRVÖSZ|A2|😬|I'm nervous before exams.
cheerful|vidám|CSÍRFUL|B1|😄|A cheerful girl.
serious|komoly|SZÍRIÖSZ|A2|🧐|He's very serious.
quiet|csendes|KVÁJET|A1|🤫|A quiet boy.|loud
talkative|beszédes|TÓKETIV|B1|🗣️|She's very talkative.|quiet
confident|magabiztos|KONFIDENT|B1|😎|A confident speaker.|insecure
insecure|bizonytalan|INSZIKJÚR|B2|😟|He feels insecure.|confident
careful|óvatos, gondos|KERFUL|A2|🧤|Be careful!|careless
careless|gondatlan|KERLESZ|B1|🙈|A careless mistake.|careful
curious|kíváncsi|KJÚRIÖSZ|B1|🔍|Children are curious.
creative|kreatív|KRIÉJTIV|B1|🎨|A creative person.
loyal|hűséges|LOJÖL|B2|🐕|A loyal friend.
mature|érett|MECSÚR|B2|🧑|Mature for her age.|immature
immature|éretlen|IMECSÚR|B2|🧒|An immature reaction.|mature
caring|gondoskodó|KERING|B1|🤲|A caring mother.
grumpy|morcos|GRAMPI|B2|😠|My grumpy neighbour.
naughty|rossz, szófogadatlan|NÓTI|A2|😈|A naughty boy.
humble|alázatos, szerény|HAMBL|C1|🙏|A humble leader.
decisive|határozott|DISZÁJSZIV|C1|⚡|A decisive manager.|indecisive
indecisive|határozatlan|INDISZÁJSZIV|C1|🤷|I'm so indecisive.|decisive
witty|szellemes|VITI|C1|😏|A witty remark.
nice|kedves|NÁJSZ|A1|😊|He is very nice.
good|jó|GUD|A1|👍|a good boy
happy|vidám|HEPI|A1|😀|She is always happy.
sad|szomorú|SZED|A1|😢|He is often sad.
bad|rossz|BED|A1|👎|a bad boy
nice person|kedves ember|NÁJSZ PÖRSZÖN|A1|😊|She's a nice person.
charming|elbűvölő|CSÁRMING|B1|😊|a charming young man
competitive|versengő|KÖMPETITIV|B1|🏆|He's very competitive.
considerate|figyelmes|KÖNSZIDÖRÖT|B2|🤲|a considerate neighbour
cruel|kegyetlen|KRÚÖL|B1|😈|Don't be cruel.
dependable|megbízható|DIPENDÖBL|B2|🪨|a dependable friend
determined|elszánt|DITÖRMIND|B1|💪|She's determined to win.
diligent|szorgalmas|DILIDZSÖNT|C1|📚|a diligent student
energetic|energikus|ENERDZSETIK|B1|⚡|an energetic teacher
enthusiastic|lelkes|INTHJÚZIESZTIK|B1|🤩|an enthusiastic fan
gentle|szelíd|DZSENTL|B1|🕊️|a gentle giant
greedy|kapzsi|GRÍDI|B1|🤑|Don't be greedy!
helpful|segítőkész|HELPFUL|A2|🤝|a helpful assistant
imaginative|fantáziadús|IMEDZSINÖTIV|B2|🎨|an imaginative child
impatient|türelmetlen|IMPÉJSÖNT|B1|⏰|He's so impatient.
impulsive|meggondolatlan|IMPALSZIV|B2|⚡|an impulsive decision
independent|önálló|INDIPENDÖNT|B1|🦅|She's very independent.
intelligent|intelligens|INTELIDZSÖNT|A2|🧠|an intelligent girl
jealous|féltékeny|DZSELÖSZ|B1|😒|He's jealous of his brother.
naive|naiv|NÁJÍV|B2|🐣|Don't be so naive.
nosy|kíváncsi (kotnyeles)|NÓZI|B2|👃|nosy neighbours
optimistic|optimista|OPTIMISZTIK|B1|🌞|I'm optimistic about it.
organised|szervezett|ORGÖNÁJZD|B1|🗂️|She's very organised.
passionate|szenvedélyes|PESÖNÖT|B2|🔥|passionate about music
pessimistic|pesszimista|PESZIMISZTIK|B1|🌧️|Don't be so pessimistic.
practical|gyakorlatias|PREKTIKL|B1|🔧|a practical person
punctual|pontos (időben)|PANKCSUÖL|B1|⏱️|Please be punctual.
rebellious|lázadó|RIBELIÖSZ|B2|✊|a rebellious teenager
reserved|tartózkodó|RIZÖRVD|B2|🤐|He's quite reserved.
responsible|felelősségteljes|RISZPONSZIBL|B1|🧑‍💼|a responsible adult
sincere|őszinte|SZINSZÍR|B2|💗|a sincere apology
sociable|társaságkedvelő|SZÓSÖBL|B1|🎉|She's very sociable.
spoilt|elkényeztetett|SZPOJLT|B1|👑|a spoilt child
tolerant|toleráns|TOLÖRÖNT|B2|🤝|a tolerant society
trustworthy|megbízható|TRASZTVÖRDZI|B2|🔐|a trustworthy friend
two-faced|kétszínű|TÚ FÉJSZT|B2|🎭|a two-faced liar
unreliable|megbízhatatlan|ANRILÁJÖBL|B1|🙄|He's so unreliable.
vain|hiú|VÉJN|B2|🪞|a vain man
warm-hearted|melegszívű|VORM HÁRTID|B2|❤️|a warm-hearted woman
absent-minded|szórakozott|EBSZÖNT MÁJNDID|B2|🤔|an absent-minded professor
big-headed|beképzelt|BIG HEDID|B2|😤|Don't get big-headed.
bad-tempered|rosszkedvű, ingerlékeny|BED TEMPERD|B1|😠|a bad-tempered old man
quick-tempered|lobbanékony|KVIK TEMPERD|B2|🔥|He's quick-tempered.
laid-back|laza|LÉJD BEK|B2|😎|He's very laid-back.
level-headed|higgadt|LEVL HEDID|C1|⚖️|a level-headed leader
self-centred|önző|SZELF SZENTERD|B2|🪞|a self-centred person
self-confident|magabiztos|SZELF KONFIDÖNT|B1|💪|She's very self-confident.
strong-willed|erős akaratú|SZTRONG VILD|B2|🦾|a strong-willed girl
tight-fisted|fösvény|TÁJT FISZTID|C1|🤑|He's so tight-fisted.
meticulous|aprólékos|MITIKJULÖSZ|C1|🔍|meticulous work
obstinate|makacs|OBSZTINÖT|C1|🐐|an obstinate child
pompous|nagyképű|POMPÖSZ|C1|🎩|a pompous man
resourceful|leleményes|RISZORSZFUL|C1|🧰|a resourceful student
scatterbrained|kelekótya|SZKETERBRÉJND|C1|🌪️|She's a bit scatterbrained.
sly|ravasz|SZLÁJ|B2|🦊|a sly fox
spontaneous|spontán|SZPONTÉJNIÖSZ|B2|🎲|a spontaneous person
tactful|tapintatos|TEKTFUL|C1|🤫|a tactful reply
tactless|tapintatlan|TEKTLESZ|C1|🙊|a tactless remark
temperamental|szeszélyes|TEMPRÖMENTL|C1|🌦️|a temperamental artist
quirky|különc|KVÖRKI|B2|🦄|a quirky sense of humour
down-to-earth|földhözragadt, józan|DAUN TU ÖRTH|B2|🌍|She's very down-to-earth.
affable|nyájas|EFÖBL|C2|😊|an affable host
aloof|tartózkodó, rideg|ÖLÚF|C2|🧊|He seemed aloof.
amiable|kedves, barátságos|ÉJMIÖBL|C2|🙂|an amiable man
astute|éleslátású|ÖSZTJÚT|C2|🦉|an astute observer
belligerent|harcias|BÖLIDZSÖRÖNT|C2|🥊|a belligerent drunk
brash|nagyhangú|BRES|C2|📢|a brash young man
cantankerous|zsémbes|KENTENKÖRÖSZ|C2|👴|a cantankerous old man
capricious|szeszélyes|KÖPRISÖSZ|C2|🌦️|a capricious boss
churlish|faragatlan|CSÖRLIS|C2|😒|It would be churlish to refuse.
complacent|elbizakodott|KÖMPLÉJSZÖNT|C2|😌|We can't afford to be complacent.
conceited|beképzelt|KÖNSZÍTID|C2|🦚|a conceited actor
contemptuous|lenéző|KÖNTEMPCSUÖSZ|C2|🙄|a contemptuous look
deferential|tisztelettudó|DEFÖRENSÖL|C2|🙇|deferential to authority
devious|alattomos|DÍVIÖSZ|C2|🐍|a devious plan
dogmatic|dogmatikus|DOGMETIK|C2|📏|a dogmatic teacher
duplicitous|kétszínű|DJÚPLISZITÖSZ|C2|🎭|a duplicitous politician
effusive|áradozó|IFJÚSZIV|C2|💐|effusive praise
egotistical|önimádó|ÍGÖTISZTIKL|C2|🪞|an egotistical star
erudite|művelt, tudós|ERUDÁJT|C2|📚|an erudite professor
fastidious|kényes, igényes|FESZTIDIÖSZ|C2|🧼|fastidious about cleanliness
feckless|semmirekellő|FEKLESZ|C2|🙃|a feckless son
fickle|állhatatlan|FIKL|C2|🌀|fickle fans
garrulous|fecsegő|GERÖLÖSZ|C2|🗣️|a garrulous neighbour
gregarious|társaságkedvelő|GRIGERIÖSZ|C2|🎉|a gregarious person
headstrong|önfejű|HEDSZTRONG|C2|🐂|a headstrong girl
imperious|parancsoló|IMPÍRIÖSZ|C2|👑|an imperious tone
impetuous|forrófejű|IMPECSUÖSZ|C2|⚡|an impetuous decision
indolent|tunya|INDÖLÖNT|C2|🛋️|an indolent student
insolent|pimasz|INSZÖLÖNT|C2|😛|an insolent reply
intransigent|hajthatatlan|INTRENZIDZSÖNT|C2|🧱|an intransigent attitude
irascible|ingerlékeny|IRESZIBL|C2|😠|an irascible old man
magnanimous|nagylelkű|MEGNENIMÖSZ|C2|🤝|magnanimous in victory
mercurial|változékony|MÖRKJÚRIÖL|C2|🌪️|a mercurial genius
obsequious|szolgalelkű|ÖBSZÍKVIÖSZ|C2|🙇|an obsequious waiter
officious|fontoskodó|ÖFISÖSZ|C2|📋|an officious clerk
pedantic|szőrszálhasogató|PIDENTIK|C2|🔍|a pedantic teacher
perfunctory|felületes|PÖRFANKTÖRI|C2|🙄|a perfunctory nod
pertinacious|kitartó (makacsul)|PÖRTINÉJSÖSZ|C2|🐢|a pertinacious researcher
phlegmatic|flegmatikus|FLEGMETIK|C2|😐|a phlegmatic character
pugnacious|kötekedő|PAGNÉJSÖSZ|C2|🥊|a pugnacious reporter
reticent|hallgatag|RETISZÖNT|C2|🤐|reticent about his past
sanctimonious|szenteskedő|SZENKTIMÓNIÖSZ|C2|😇|a sanctimonious speech
sardonic|kaján|SZÁRDONIK|C2|😏|a sardonic smile
scrupulous|lelkiismeretes|SZKRÚPJULÖSZ|C2|⚖️|scrupulous honesty
supercilious|fölényes|SZÚPERSZILIÖSZ|C2|🤨|a supercilious look
taciturn|szűkszavú|TESZITÖRN|C2|🤐|a taciturn farmer
truculent|harcias, durva|TRAKJULÖNT|C2|😤|a truculent teenager
unflappable|rendíthetetlen|ANFLEPÖBL|C2|🧘|an unflappable pilot
vivacious|életvidám|VIVÉJSÖSZ|C2|💃|a vivacious woman
zealous|buzgó|ZELÖSZ|C2|🔥|a zealous supporter
He's very easy-going.|Nagyon laza, könnyed ember.|HÍZ VERI ÍZI GÓING|B1|😎|He's very easy-going.
She's a bit bossy.|Kicsit parancsolgató.|SÍZ Ö BIT BOSZI|B1|👑|She's a bit bossy.
He's got a good sense of humour.|Jó a humorérzéke.|HÍZ GOT Ö GUD SZENSZ OV HJÚMER|B1|😂|He's got a good sense of humour.
She wears her heart on her sleeve.|Nem rejti véka alá az érzéseit.|SÍ VERZ HER HÁRT ON HER SZLÍV|C2|❤️|She wears her heart on her sleeve.
He's as stubborn as a mule.|Csökönyös, mint egy öszvér.|HÍZ EZ SZTABÖRN EZ Ö MJÚL|C1|🫏|He's as stubborn as a mule.
She doesn't suffer fools gladly.|Nem tűri a butaságot.|SÍ DAZNT SZAFER FÚLZ GLEDLI|C2|🙄|She doesn't suffer fools gladly.
`;
