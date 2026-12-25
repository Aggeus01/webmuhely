// Gyakori igek. Sor: angol | magyar | kiejtes | szint | emoji | peldamondat | ellentet
export const RAW = `
be|van, lenni|BÍ|A1|🟰|I am happy.
have|van neki|HEV|A1|🤲|I have a dog.
do|csinál|DÚ|A1|🛠️|What do you do?
say|mond|SZÉJ|A1|💬|She said hello.
go|megy|GÓU|A1|🚶|I go to work by bus.
get|kap; lesz|GET|A1|📦|I got a present.
make|készít|MÉJK|A1|🛠️|I made a cake.
know|tud, ismer|NÓU|A1|🧠|I know her.
think|gondol|SZINK|A1|💭|I think it's true.
take|visz, vesz|TÉJK|A1|🤲|Take your bag.
see|lát|SZÍ|A1|👀|I can see you.
come|jön|KAM|A1|👋|Come here.
want|akar|VONT|A1|🙏|I want a coffee.
look|néz|LUK|A1|👀|Look at me.
use|használ|JÚZ|A1|🔧|Use a pen.
find|talál|FÁJND|A1|🔍|I found my keys.
give|ad|GIV|A1|🎁|Give me the book.
tell|elmond|TEL|A1|🗣️|Tell me a story.
work|dolgozik|VÖRK|A1|💼|I work in an office.
feel|érez|FÍL|A1|💓|I feel tired.
try|próbál|TRÁJ|A2|🎯|Try again.
leave|elmegy, elhagy|LÍV|A2|🚪|I left at six.
call|hív|KÓL|A1|📞|Call me later.
keep|megtart|KÍP|A2|📦|Keep the change.
let|hagy, enged|LET|A2|✋|Let me help you.
begin|elkezd|BIGIN|A2|▶️|The film begins at eight.
seem|tűnik valaminek|SZÍM|B1|🤔|You seem tired.
show|mutat|SÓU|A2|👉|Show me your photos.
hear|hall|HÍR|A1|👂|I heard a noise.
run|fut|RAN|A1|🏃|He runs every morning.
move|mozog; költözik|MÚV|A2|📦|We moved to Pécs.
believe|hisz|BILÍV|A2|🙏|I believe you.
hold|tart, fog|HÓULD|A2|✋|Hold my hand.
bring|hoz|BRING|A2|🧺|Bring your friend.
happen|történik|HEPN|A2|❗|What happened?
write|ír|RÁJT|A1|✍️|Write your name.
sit|ül|SZIT|A1|🪑|Sit down, please.
stand|áll|SZTEND|A1|🧍|Stand in line.
lose|elveszít|LÚZ|A2|❓|I lost my phone.
pay|fizet|PÉJ|A1|💳|I'll pay.
meet|találkozik|MÍT|A1|🤝|Nice to meet you.
include|tartalmaz|INKLÚD|B1|📋|The price includes breakfast.
continue|folytat|KÖNTINJÚ|B1|▶️|Please continue.
learn|tanul|LÖRN|A1|📚|I'm learning English.
change|változik; változtat|CSÉJNDZS|A2|🔄|Things change.
lead|vezet|LÍD|B1|🧭|She leads the team.
understand|megért|ANDERSZTEND|A1|💡|Do you understand?
follow|követ|FOLÓU|A2|👣|Follow me.
stop|megáll|SZTOP|A1|🛑|Stop the car.
create|teremt, létrehoz|KRIÉJT|B1|✨|Create a new account.
allow|enged|ÖLAU|B1|✅|Dogs aren't allowed.
add|hozzáad|ED|A2|➕|Add some salt.
spend|tölt (időt); költ|SZPEND|A2|💸|I spend a lot of time online.
grow|nő; termeszt|GRÓU|A2|🌱|Children grow fast.
offer|felajánl|OFER|B1|🤲|He offered to help.
remember|emlékszik|RIMEMBER|A1|🧠|Remember my name.
consider|fontolgat|KÖNSZIDER|B2|🤔|Consider all the options.
appear|megjelenik|ÖPÍR|B1|✨|A man appeared at the door.|disappear
expect|vár (számít rá)|IKSZPEKT|B1|⏳|I expect him to call.
suggest|javasol|SZADZSESZT|B1|💡|I suggest a break.
raise|emel; felnevel|RÉJZ|B2|⬆️|Raise your hand.
pass|átad; elmegy mellette|PÁSZ|A2|🤲|Pass the salt.
require|igényel|RIKVÁJER|B2|📋|The job requires experience.
decide|eldönt|DISZÁJD|A2|✅|I decided to stay.
reach|elér|RÍCS|B1|🏁|We reached the top.
achieve|elér (célt)|ÖCSÍV|B1|🏆|She achieved her goal.
maintain|fenntart|MÉJNTÉJN|B2|🔧|Maintain a healthy weight.
emerge|előbukkan, felmerül|IMÖRDZS|C1|🌅|New problems emerged.
undergo|átesik valamin|ANDERGÓU|C1|🏥|He underwent surgery.
enhance|fokoz, javít|INHÁNSZ|C1|📈|Enhance your skills.
put|tesz, rak|PUT|A1|📥|Put the book on the table.
ask|kérdez, kér|ÁSZK|A1|❓|Can I ask a question?|answer
answer|válaszol|ÁNSZER|A1|💬|Please answer the phone.|ask
open|kinyit|ÓPEN|A1|🔓|Open the window, please.|close
close|bezár|KLÓZ|A1|🔒|Close the door.|open
buy|vásárol|BÁJ|A1|🛍️|I want to buy a new phone.|sell
sell|elad|SZEL|A1|💰|They sell fresh bread.|buy
carry|visz, cipel|KERI|A2|🎒|Can you carry this bag?
win|nyer|VIN|A2|🏆|Our team won the match.|lose
forget|elfelejt|FORGET|A2|🤔|Don't forget your keys.|remember
explain|elmagyaráz|IKSZPLÉJN|A2|🧑‍🏫|Can you explain this word?
borrow|kölcsönkér|BORÓ|A2|🤲|Can I borrow your pen?|lend
lend|kölcsönad|LEND|A2|🫴|I can lend you some money.|borrow
agree|egyetért|EGRÍ|A2|👍|I agree with you.|disagree
describe|leír, jellemez|DISZKRÁJB|A2|📝|Describe your best friend.
prefer|jobban szeret|PRIFÖR|A2|❤️|I prefer tea to coffee.
avoid|elkerül|EVOJD|B1|🙅|Avoid fast food.
admit|beismer|EDMIT|B1|🙋|He admitted his mistake.|deny
deny|tagad|DINÁJ|B1|🙅‍♂️|She denied everything.|admit
refuse|visszautasít|RIFJÚZ|B1|✋|He refused to help.|accept
accept|elfogad|EKSZEPT|B1|🤝|I accept your offer.|refuse
complain|panaszkodik|KOMPLÉJN|B1|😠|She complained about the noise.
encourage|bátorít|INKARIDZS|B1|💪|My teacher encouraged me.|discourage
improve|javít, fejlődik|IMPRÚV|B1|📈|I want to improve my English.
mention|megemlít|MENSÖN|B1|💬|He didn't mention it.
persuade|meggyőz|PÖRSZVÉJD|B2|🗣️|She persuaded me to come.
insist|ragaszkodik|INSZISZT|B2|☝️|He insisted on paying.
assume|feltételez|ESZJÚM|B2|🤔|I assume you're tired.
recognise|felismer|REKOGNÁJZ|B2|👀|I didn't recognise you.
convince|meggyőz (vmiről)|KONVINSZ|B2|✅|I'm convinced he's right.
hesitate|habozik|HEZITÉJT|B2|⏸️|Don't hesitate to call me.
acknowledge|elismer|EKNOLIDZS|C1|🙇|She acknowledged the problem.
anticipate|előre lát, számít rá|ENTISZIPÉJT|C1|🔮|We anticipate some delays.
undermine|aláás|ANDERMÁJN|C1|⛏️|This undermines our trust.
endorse|támogat, jóváhagy|INDORSZ|C1|✍️|The party endorsed her.
sleep|alszik|SZLÍP|A1|😴|I sleep eight hours.
read|olvas|RÍD|A1|📖|I read every evening.
speak|beszél|SZPÍK|A1|🗣️|Do you speak English?
listen|hallgat, figyel|LISZN|A1|👂|Listen to me.
watch|néz|VOCS|A1|👀|We watch films on Fridays.
help|segít|HELP|A1|🤝|Can you help me?
wait|vár|VÉJT|A1|⏳|Wait for me!
live|él, lakik|LIV|A1|🏠|I live in Budapest.
travel|utazik|TREVL|A2|✈️|I love to travel.
choose|választ|CSÚZ|A2|☝️|Choose a colour.
hope|remél|HÓP|A2|🤞|I hope you can come.
worry|aggódik|VARI|A2|😟|Don't worry!
break|eltör|BRÉJK|A2|💔|I broke my glasses.|fix
send|küld|SZEND|A2|📤|Send me a message.|receive
receive|kap|RISZÍV|B1|📥|I received your letter.|send
fail|megbukik, kudarcot vall|FÉJL|B1|❌|He failed his driving test.|succeed
succeed|sikerül|SZÖKSZÍD|B1|✅|She succeeded in her plan.|fail
increase|növekszik, növel|INKRÍSZ|B1|📈|Prices increased.|decrease
reduce|csökkent|RIDJÚSZ|B1|📉|Reduce the speed.|increase
predict|előre jelez|PRIDIKT|B1|🔮|Nobody can predict the future.
depend|függ|DIPEND|B1|🔗|It depends on the weather.
afford|megengedhet magának|EFORD|B1|💳|We can't afford it.
manage|boldogul, irányít|MENIDZS|B1|🧭|I managed to finish on time.
involve|bevon, magában foglal|INVOLV|B2|🧩|The job involves travelling.
obtain|megszerez|OBTÉJN|B2|📜|You need to obtain a visa.
determine|meghatároz|DITÖRMIN|B2|🎯|Genes determine eye colour.
interpret|értelmez|INTÖRPRIT|B2|🗨️|How do you interpret this poem?
emphasise|hangsúlyoz|EMFESZÁJZ|B2|❗|He emphasised the danger.
justify|igazol, indokol|DZSASZTIFÁJ|C1|⚖️|Can you justify your decision?
facilitate|elősegít|FESZILITÉJT|C1|🛠️|Technology facilitates learning.
assess|felmér, értékel|ESZESZ|C1|📊|Assess the risks.
contribute|hozzájárul|KONTRIBJÚT|B2|🤲|Everyone contributed.
ensure|biztosít|INSÚR|B2|✅|Ensure the door is locked.
highlight|kiemel|HÁJLÁJT|B2|🖍️|The report highlights problems.
implement|végrehajt, bevezet|IMPLIMENT|C1|⚙️|Implement the new rules.
overcome|leküzd|ÓVERKAM|B2|🧗|She overcame her fear.
pursue|folytat, törekszik|PÖRSZJÚ|C1|🏃|Pursue your dreams.
tackle|kezel, megold|TEKL|B2|🔧|Tackle climate change.
thrive|virágzik, boldogul|TRÁJV|C1|🌻|Plants thrive in sunlight.
outweigh|felülmúl|AUTVÉJ|C1|⚖️|The benefits outweigh the costs.
abandon|elhagy, felad|ÖBENDÖN|B2|🏚️|They abandoned the car.
absorb|elnyel|ÖBZORB|B2|🧽|A sponge absorbs water.
accuse|vádol|ÖKJÚZ|B2|👉|She accused him of lying.
adapt|alkalmazkodik|ÖDEPT|B2|🦎|Animals adapt to the cold.
admire|csodál|ÖDMÁJER|B1|😍|I admire your courage.
adore|imád|ÖDOR|B1|💕|I adore chocolate.
advise|tanácsol|ÖDVÁJZ|B1|💡|I advise you to rest.
apologise|bocsánatot kér|ÖPOLÖDZSÁJZ|B1|🙏|He apologised for being late.
applaud|tapsol|ÖPLÓD|B2|👏|The crowd applauded.
approve|jóváhagy|ÖPRÚV|B1|✅|My boss approved it.
argue|vitatkozik|ÁRGJÚ|A2|🗣️|They argue all the time.
arrange|elrendez, megszervez|ÖRÉJNDZS|B1|🗓️|I'll arrange a meeting.
arrest|letartóztat|ÖRESZT|B1|🚓|The police arrested him.
attach|csatol|ÖTECS|B1|📎|I've attached the file.
attack|megtámad|ÖTEK|B1|⚔️|The dog attacked the cat.
attend|részt vesz|ÖTEND|B1|🎓|I attend classes on Monday.
bake|süt (sütőben)|BÉJK|A2|🍞|I bake bread at home.
balance|egyensúlyoz|BELÖNSZ|B1|⚖️|Balance on one leg.
beg|könyörög|BEG|B1|🙏|I begged him to stay.
behave|viselkedik|BIHÉJV|A2|😇|Behave yourself!
belong|tartozik vkihez|BILONG|B1|👜|This bag belongs to me.
blame|hibáztat|BLÉJM|B1|👉|Don't blame me!
bless|megáld|BLESZ|B2|🙏|God bless you.
boast|dicsekszik|BÓSZT|B2|😎|He boasts about his car.
boil|forral|BOJL|A2|♨️|Boil the water.
bounce|pattog|BAUNSZ|B1|🏀|The ball bounced.
breathe|lélegzik|BRÍDZ|B1|🌬️|Breathe in slowly.
bury|eltemet|BERI|B2|⚰️|The dog buried a bone.
calculate|kiszámol|KELKJULÉJT|B1|🧮|Calculate the total.
celebrate|ünnepel|SZELÖBRÉJT|A2|🎉|We celebrated her birthday.
chase|üldöz|CSÉJSZ|B1|🏃|The dog chased the cat.
cheat|csal|CSÍT|B1|🃏|He cheated in the exam.
chew|rág|CSÚ|B1|🦷|Chew your food.
clap|tapsol|KLEP|A2|👏|Clap your hands.
collapse|összeomlik|KÖLEPSZ|B2|🏚️|The bridge collapsed.
collect|gyűjt|KÖLEKT|A2|📬|I collect stamps.
compare|összehasonlít|KÖMPER|B1|⚖️|Compare the prices.
compete|versenyez|KÖMPÍT|B1|🏁|We compete in the final.
confess|bevall|KÖNFESZ|B2|🙊|He confessed to the crime.
confuse|összezavar|KÖNFJÚZ|B1|😵|You're confusing me.
crawl|mászik, kúszik|KRÓL|B1|👶|The baby can crawl.
cure|meggyógyít|KJÚR|B1|💊|Can doctors cure it?
dare|mer|DER|B2|😬|I don't dare to ask.
decorate|feldíszít|DEKÖRÉJT|A2|🎄|Let's decorate the tree.
deliver|kiszállít|DILIVER|B1|📦|They deliver pizza.
deserve|megérdemel|DIZÖRV|B1|🏅|You deserve a break.
destroy|elpusztít|DISZTROJ|B1|💥|The fire destroyed the house.
disappear|eltűnik|DISZÖPÍR|A2|👻|The cat disappeared.
divide|eloszt|DIVÁJD|B1|➗|Divide it by two.
doubt|kételkedik|DAUT|B1|🤔|I doubt it.
drag|vonszol|DREG|B2|🧳|He dragged the bag.
drown|megfullad|DRAUN|B2|🌊|He nearly drowned.
earn|keres (pénzt)|ÖRN|A2|💰|She earns a lot.
escape|megszökik|ISZKÉJP|B1|🏃|The prisoner escaped.
examine|megvizsgál|IGZEMIN|B1|🔍|The doctor examined me.
explode|felrobban|IKSZPLÓD|B1|💥|The bomb exploded.
fasten|bekapcsol (övet)|FÁSZN|B1|🔗|Fasten your seat belt.
fetch|elhoz|FECS|B1|🐕|Fetch the ball!
float|lebeg, úszik|FLÓT|B1|🛟|Wood floats on water.
fold|összehajt|FÓLD|A2|📄|Fold the paper.
frighten|megijeszt|FRÁJTN|B1|😱|Don't frighten me!
gather|összegyűjt|GEDZER|B1|🧺|Gather the leaves.
glow|izzik, ragyog|GLÓ|B2|✨|The stars glow.
grab|megragad|GREB|B1|✊|Grab my hand!
greet|üdvözöl|GRÍT|B1|👋|She greeted us warmly.
grin|vigyorog|GRIN|B2|😁|He grinned at me.
guard|őriz|GÁRD|B1|💂|Two dogs guard the house.
hug|megölel|HAG|A2|🤗|Give me a hug!
hum|dúdol|HAM|B2|🎶|She hummed a tune.
hunt|vadászik|HANT|B1|🏹|Cats hunt mice.
hurry|siet|HARI|A2|🏃|Hurry up!
ignore|figyelmen kívül hagy|IGNOR|B1|🙉|Don't ignore me.
impress|lenyűgöz|IMPRESZ|B1|🤩|I was impressed.
interrupt|félbeszakít|INTÖRAPT|B1|✋|Sorry to interrupt.
invent|feltalál|INVENT|A2|💡|Who invented the phone?
juggle|zsonglőrködik|DZSAGL|B2|🤹|He can juggle five balls.
kneel|térdel|NÍL|B2|🧎|She knelt on the floor.
knit|köt (kötőtűvel)|NIT|B1|🧶|My grandma knits.
knock|kopog|NOK|A2|🚪|Knock on the door.
lick|nyal|LIK|B1|🍦|The dog licked my hand.
limp|sántít|LIMP|B2|🦵|He's limping.
melt|olvad|MELT|A2|🧊|The ice is melting.
memorise|megjegyez, bemagol|MEMÖRÁJZ|B1|🧠|Memorise these words.
mend|megjavít, megfoltoz|MEND|B1|🧵|Mend the hole.
moan|nyafog|MÓN|B2|😩|Stop moaning!
nod|bólint|NOD|B1|🙂|He nodded.
obey|engedelmeskedik|ÖBÉJ|B2|🫡|Obey the rules.
owe|tartozik (pénzzel)|Ó|B1|💸|I owe you ten euros.
peel|hámoz|PÍL|A2|🍌|Peel the potatoes.
pour|önt|POR|A2|🫗|Pour the milk.
pretend|tettet|PRITEND|B1|🎭|He pretended to sleep.
punish|megbüntet|PANIS|B1|🚫|They punished him.
rescue|megment|RESZKJÚ|B1|🛟|They rescued the cat.
rinse|leöblít|RINSZ|B2|🚿|Rinse the cup.
scatter|szétszór|SZKETER|B2|🌾|Scatter the seeds.
scold|megszid|SZKÓLD|B2|😠|Mum scolded me.
scratch|vakar|SZKRECS|B1|🐈|Don't scratch it.
scream|sikít|SZKRÍM|B1|😱|She screamed.
shiver|didereg|SIVER|B1|🥶|I'm shivering.
sigh|sóhajt|SZÁJ|B2|😮‍💨|He sighed.
sip|kortyol|SZIP|B1|🍵|Sip your tea.
slap|pofon üt|SZLEP|B2|✋|She slapped him.
sneak|lopakodik|SZNÍK|B2|🥷|He sneaked out.
snore|horkol|SZNOR|B1|😴|My dad snores.
spill|kilöttyent|SZPIL|B1|☕|I spilled my coffee.
squeeze|kinyom, szorít|SZKVÍZ|B1|🍋|Squeeze the lemon.
stare|bámul|SZTER|B1|👀|Don't stare at people.
stir|kever|SZTÖR|A2|🥄|Stir the soup.
swallow|lenyel|SZVOLÓ|B1|💊|Swallow the pill.
tease|ugrat|TÍZ|B2|😜|Don't tease your sister.
tremble|remeg|TREMBL|B2|😰|His hands trembled.
vanish|eltűnik|VENIS|B2|💨|He vanished.
wander|kóborol|VONDER|B1|🚶|We wandered around town.
wink|kacsint|VINK|B1|😉|He winked at me.
wipe|töröl|VÁJP|A2|🧽|Wipe the table.
wrap|becsomagol|REP|A2|🎁|Wrap the present.
yawn|ásít|JÓN|B1|🥱|Stop yawning!
yell|kiabál|JEL|B1|📢|Don't yell at me!
accelerate|gyorsít|ÖKSZELÖRÉJT|B2|🏎️|The car accelerated.
accommodate|elszállásol; befogad|ÖKOMÖDÉJT|C1|🏨|The hotel can accommodate 200 guests.
accomplish|véghez visz|ÖKOMPLIS|B2|🏆|We accomplished a lot.
acquire|megszerez|ÖKVÁJER|C1|🛒|to acquire new skills
activate|aktivál|EKTIVÉJT|B2|🔛|Activate your card.
adjust|beállít|ÖDZSASZT|B2|🔧|Adjust the mirror.
administer|beadagol; igazgat|ÖDMINISZTER|C1|💉|to administer a drug
advocate|szorgalmaz|EDVÖKÉJT|C1|📢|They advocate change.
alter|megváltoztat|ÓLTER|B2|✂️|to alter a dress
amend|módosít|ÖMEND|C1|📝|to amend the law
analyse|elemez|ENÖLÁJZ|B2|🔬|Analyse the data.
appoint|kinevez|ÖPOJNT|B2|🧑‍💼|She was appointed director.
appreciate|értékel, méltányol|ÖPRÍSIÉJT|B1|🙏|I appreciate your help.
assemble|összeszerel|ÖSZEMBL|B2|🪛|Assemble the furniture.
assign|kioszt, kijelöl|ÖSZÁJN|B2|📋|The teacher assigned homework.
assist|segédkezik|ÖSZISZT|B1|🤝|Can I assist you?
assure|biztosít vkit|ÖSÚR|B2|🫡|I assure you it's safe.
authorise|engedélyez|ÓTHÖRÁJZ|C1|✅|to authorise a payment
broadcast|sugároz|BRÓDKÁSZT|B2|📡|The match was broadcast live.
cancel|lemond, töröl|KENSZL|A2|❌|The flight was cancelled.
capture|elfog; megörökít|KEPCSER|B2|📸|to capture the moment
categorise|kategorizál|KETÖGÖRÁJZ|C1|🗂️|Categorise the words.
cease|megszűnik|SZÍSZ|C1|⏹️|The rain ceased.
challenge|kihív|CSELINDZS|B1|🥊|I challenge you to a race.
circulate|kering; terjeszt|SZÖRKJULÉJT|C1|🔄|Rumours circulated.
clarify|tisztáz|KLERIFÁJ|B2|💡|Could you clarify that?
collaborate|együttműködik|KÖLEBÖRÉJT|B2|🤝|We collaborate with schools.
combine|egyesít|KÖMBÁJN|B1|🔗|Combine the ingredients.
commence|megkezd|KÖMENSZ|C1|▶️|The ceremony will commence at noon.
commit|elkövet|KÖMIT|B2|🦹|to commit a crime
communicate|kommunikál|KÖMJÚNIKÉJT|B1|💬|We communicate by email.
compensate|kártalanít|KOMPÖNSZÉJT|C1|💶|They compensated us.
compile|összeállít|KÖMPÁJL|C1|📚|to compile a report
complement|kiegészít|KOMPLIMENT|C1|🧩|The wine complements the meal.
comply|eleget tesz (szabálynak)|KÖMPLÁJ|C1|📜|You must comply with the rules.
compose|komponál|KÖMPÓZ|B2|🎼|to compose music
comprise|magában foglal|KÖMPRÁJZ|C1|📦|The team comprises five people.
conceal|elrejt|KÖNSZÍL|C1|🙈|He concealed the truth.
concentrate|koncentrál|KONSZÖNTRÉJT|B1|🎯|I can't concentrate.
conclude|lezár; következtet|KÖNKLÚD|B2|🏁|We concluded that he was right.
conduct|végez; vezényel|KÖNDAKT|B2|🎼|to conduct research
confirm|megerősít|KÖNFÖRM|B1|✅|Please confirm your booking.
confront|szembesít|KÖNFRANT|B2|😤|She confronted him.
consent|beleegyezik|KÖNSZENT|C1|👍|They consented to the plan.
conserve|megóv, takarékoskodik|KÖNSZÖRV|B2|💧|Conserve water.
consolidate|megszilárdít|KÖNSZOLIDÉJT|C1|🧱|to consolidate your knowledge
consult|konzultál|KÖNSZALT|B2|🧑‍⚕️|Consult your doctor.
consume|fogyaszt|KÖNSZJÚM|B2|🍔|We consume too much sugar.
contaminate|beszennyez|KÖNTEMINÉJT|C1|☣️|contaminated water
contemplate|fontolgat|KONTÖMPLÉJT|C1|🤔|I'm contemplating moving abroad.
contradict|ellentmond|KONTRÖDIKT|C1|↔️|Don't contradict me.
convert|átalakít|KÖNVÖRT|B2|🔄|Convert euros to forints.
convey|közvetít, kifejez|KÖNVÉJ|C1|📨|to convey a message
cooperate|együttműködik|KÓOPERÉJT|B2|🤝|Please cooperate with the police.
coordinate|összehangol|KÓORDINÉJT|C1|🧭|She coordinates the project.
correspond|levelez; megfelel|KORISZPOND|C1|✉️|We corresponded for years.
criticise|kritizál|KRITISZÁJZ|B2|👎|Don't criticise him.
cultivate|termeszt; ápol|KALTIVÉJT|C1|🌱|to cultivate rice
declare|kijelent; bevall (vámnál)|DIKLER|B2|📢|Anything to declare?
decline|csökken; elutasít|DIKLÁJN|B2|📉|Sales declined.
dedicate|szentel|DEDIKÉJT|B2|📖|She dedicated the book to her mother.
define|meghatároz|DIFÁJN|B2|📖|Define the word.
delegate|delegál|DELIGÉJT|C1|👥|Learn to delegate tasks.
demonstrate|bemutat; tüntet|DEMÖNSZTRÉJT|B2|🪧|Let me demonstrate.
depict|ábrázol|DIPIKT|C1|🖼️|The painting depicts a storm.
derive|származtat|DIRÁJV|C1|🌳|The word derives from Latin.
detect|észlel|DITEKT|B2|📡|The alarm detects smoke.
devote|szentel (időt)|DIVÓT|B2|⏳|He devoted his life to music.
diagnose|diagnosztizál|DÁJÖGNÓZ|B2|🩺|She was diagnosed with flu.
dictate|diktál|DIKTÉJT|B2|🗣️|to dictate a letter
diminish|csökken|DIMINIS|C1|📉|The pain diminished.
disclose|nyilvánosságra hoz|DISZKLÓZ|C1|📰|to disclose information
discourage|eltántorít|DISZKARIDZS|B2|🚫|Don't discourage him.
dismiss|elbocsát; elvet|DISZMISZ|C1|🚪|He was dismissed.
display|kiállít, megjelenít|DISZPLÉJ|B2|🖥️|Prices are displayed here.
dispose of|megszabadul vmitől|DISZPÓZ OV|C1|🗑️|Dispose of your rubbish.
disrupt|megzavar|DISZRAPT|C1|🚧|The strike disrupted traffic.
distinguish|megkülönböztet|DISZTINGVIS|C1|🔍|distinguish between right and wrong
distort|eltorzít|DISZTORT|C1|🌀|to distort the truth
distribute|szétoszt|DISZTRIBJÚT|B2|📦|Distribute the leaflets.
dominate|uralkodik, dominál|DOMINÉJT|B2|👑|They dominated the game.
donate|adományoz|DÓNÉJT|B2|🎁|Donate blood.
draft|megfogalmaz (vázlatot)|DRÁFT|C1|📝|to draft a letter
duplicate|megkettőz|DJÚPLIKÉJT|C1|📄|to duplicate a key
eliminate|kiküszöböl|ILIMINÉJT|B2|❌|to eliminate errors
embrace|átölel; elfogad|IMBRÉJSZ|C1|🤗|to embrace change
enable|lehetővé tesz|INÉJBL|B2|🔓|The app enables you to pay.
enforce|érvényre juttat|INFORSZ|C1|👮|to enforce the law
engage|bevon; leköt|INGÉJDZS|C1|🎯|to engage students
enlarge|nagyít|INLÁRDZS|B2|🔍|to enlarge a photo
establish|alapít, létrehoz|ISZTEBLIS|B2|🏛️|The company was established in 1990.
evaluate|értékel|IVELJUÉJT|C1|📊|to evaluate the results
exaggerate|túloz|IGZEDZSÖRÉJT|B2|🎈|Don't exaggerate!
exceed|meghalad|IKSZÍD|C1|📈|Don't exceed the speed limit.
exclude|kizár|IKSZKLÚD|B2|🚫|Prices exclude VAT.
execute|végrehajt; kivégez|EKSZIKJÚT|C1|⚙️|to execute a plan
exhibit|kiállít|IGZIBIT|C1|🖼️|to exhibit paintings
expose|leleplez; kitesz|IKSZPÓZ|C1|📸|to expose the truth
extend|meghosszabbít|IKSZTEND|B2|↔️|Extend your visa.
extract|kivon, kihúz|IKSZTREKT|C1|🦷|to extract a tooth
fluctuate|ingadozik|FLAKCSUÉJT|C1|📉|Prices fluctuate.
formulate|megfogalmaz|FORMJULÉJT|C1|📝|to formulate a plan
foster|elősegít; nevel|FOSZTER|C1|🌱|to foster creativity
generate|termel, előállít|DZSENÖRÉJT|B2|⚡|to generate electricity
grant|megad, engedélyez|GRÁNT|C1|📜|to grant permission
guarantee|garantál|GERÖNTÍ|B2|✅|We guarantee quality.
illustrate|illusztrál|ILÖSZTRÉJT|B2|🖍️|to illustrate a book
imply|sugall|IMPLÁJ|C1|🤨|What are you implying?
impose|kiró, rákényszerít|IMPÓZ|C1|⚖️|to impose a tax
incorporate|beépít|INKORPÖRÉJT|C1|🧩|to incorporate ideas
indicate|jelez|INDIKÉJT|B2|👉|Indicate before you turn.
inherit|örököl|INHERIT|B2|💰|She inherited a house.
initiate|kezdeményez|INISIÉJT|C1|▶️|to initiate talks
insert|behelyez|INSZÖRT|B2|💳|Insert your card.
inspect|ellenőriz|INSZPEKT|B2|🔍|to inspect the building
install|telepít|INSZTÓL|B1|💿|Install the app.
integrate|beilleszt|INTIGRÉJT|C1|🧩|to integrate into society
intervene|közbelép|INTERVÍN|C1|✋|The police intervened.
investigate|kivizsgál|INVESZTIGÉJT|B2|🕵️|Police are investigating.
isolate|elszigetel|ÁJSZÖLÉJT|C1|🏝️|to isolate the patient
manipulate|manipulál|MÖNIPJULÉJT|C1|🎎|to manipulate people
maximise|maximalizál|MEKSZIMÁJZ|C1|📈|to maximise profits
minimise|minimalizál|MINIMÁJZ|C1|📉|to minimise risks
modify|módosít|MODIFÁJ|B2|🔧|to modify a design
monitor|figyel, ellenőriz|MONITER|B2|🖥️|to monitor progress
motivate|motivál|MÓTIVÉJT|B2|💪|to motivate students
negotiate|tárgyal|NIGÓSIÉJT|B2|🤝|to negotiate a deal
neglect|elhanyagol|NIGLEKT|C1|🥀|to neglect a garden
nominate|jelöl|NOMINÉJT|C1|🏅|She was nominated for an award.
notify|értesít|NÓTIFÁJ|C1|🔔|Notify us of any changes.
occupy|elfoglal|OKJUPÁJ|B2|🪑|Is this seat occupied?
oppose|ellenez|ÖPÓZ|B2|🙅|Many people oppose the plan.
overlook|figyelmen kívül hagy; néz vmire|ÓVERLUK|C1|🏞️|The hotel overlooks the sea.
participate|részt vesz|PÁRTISZIPÉJT|B2|🙋|Everyone can participate.
perceive|érzékel|PÖRSZÍV|C1|👁️|How do you perceive it?
persist|kitart, folytatódik|PÖRSZISZT|C1|🔁|If the pain persists, see a doctor.
portray|ábrázol|PORTRÉJ|C1|🎭|He portrays a detective.
possess|birtokol|PÖZESZ|C1|💼|He possesses great talent.
postpone|elhalaszt|PÓSZTPÓN|B2|⏩|The match was postponed.
precede|megelőz|PRISZÍD|C1|⏮️|the day that preceded the storm
presume|feltételez|PRIZJÚM|C1|🤔|I presume you're right.
prohibit|megtilt|PRÖHIBIT|C1|🚫|Smoking is prohibited.
promote|előléptet; reklámoz|PRÖMÓT|B2|📢|She was promoted to manager.
propose|javasol; megkéri a kezét|PRÖPÓZ|B2|💍|He proposed to her.
prosecute|vádat emel|PROSZIKJÚT|C1|⚖️|Trespassers will be prosecuted.
provoke|provokál|PRÖVÓK|C1|😠|Don't provoke him.
publish|kiad, publikál|PABLIS|B1|📚|The book was published in 2020.
qualify|kvalifikálja magát|KVOLIFÁJ|B2|🎓|She qualified as a doctor.
quote|idéz|KVÓT|B2|💬|to quote Shakespeare
recall|felidéz|RIKÓL|C1|🧠|I can't recall his name.
reckon|úgy gondol|REKÖN|B2|🤔|I reckon it'll rain.
recommend|ajánl|REKÖMEND|B1|👍|I recommend this book.
reconcile|kibékít; összeegyeztet|REKÖNSZÁJL|C1|🕊️|to reconcile work and family
recover|felépül|RIKAVER|B1|💪|She recovered quickly.
recruit|toboroz|RIKRÚT|B2|📣|to recruit new staff
regulate|szabályoz|REGJULÉJT|C1|⚖️|to regulate prices
reinforce|megerősít|RÍINFORSZ|C1|🧱|to reinforce a wall
reject|elutasít|RIDZSEKT|B2|🙅|They rejected my application.
release|kiad; elenged|RILÍSZ|B2|🎬|The film was released last year.
rely on|támaszkodik vkire|RILÁJ ON|B2|🤝|You can rely on me.
remedy|orvosol|REMÖDI|C1|💊|to remedy the situation
render|tesz vmivé|RENDER|C1|🎨|It rendered the machine useless.
renew|megújít|RINJÚ|B2|🔄|Renew your passport.
represent|képvisel|REPRIZENT|B2|🏛️|She represents Hungary.
reproduce|reprodukál; szaporodik|RÍPRÖDJÚSZ|C1|🐇|Rabbits reproduce quickly.
resign|lemond (állásról)|RIZÁJN|B2|✉️|The minister resigned.
resolve|megold|RIZOLV|C1|🧩|to resolve a problem
restore|helyreállít|RISZTOR|C1|🏛️|to restore an old building
restrict|korlátoz|RISZTRIKT|C1|🚧|to restrict access
retain|megtart|RITÉJN|C1|💾|to retain information
retrieve|visszakeres, visszaszerez|RITRÍV|C1|🐕|to retrieve data
reveal|felfed|RIVÍL|B2|🎁|She revealed the secret.
revise|átnéz, ismétel|RIVÁJZ|B1|📚|I'm revising for my exams.
sacrifice|feláldoz|SZEKRIFÁJSZ|B2|🕯️|She sacrificed everything.
secure|biztosít, megszerez|SZIKJÚR|C1|🔐|to secure a job
simulate|szimulál|SZIMJULÉJT|C1|🎮|to simulate a flight
specify|pontosan megad|SZPESZIFÁJ|C1|📏|Please specify the size.
speculate|találgat|SZPEKJULÉJT|C1|🔮|Don't speculate.
stimulate|ösztönöz|SZTIMJULÉJT|C1|⚡|to stimulate growth
submit|benyújt|SZÖBMIT|B2|📤|Submit your essay by Friday.
substitute|helyettesít|SZABSZTITJÚT|C1|🔄|Substitute honey for sugar.
sustain|fenntart|SZÖSZTÉJN|C1|🌱|to sustain growth
symbolise|jelképez|SZIMBÖLÁJZ|C1|🕊️|The dove symbolises peace.
terminate|megszüntet|TÖRMINÉJT|C1|⛔|to terminate a contract
transform|átalakít|TRENSZFORM|B2|🦋|It transformed my life.
transmit|továbbít|TRENZMIT|C1|📡|to transmit a signal
undertake|elvállal|ANDERTÉJK|C1|🛠️|to undertake a project
utilise|hasznosít|JÚTILÁJZ|C1|🔧|to utilise resources
verify|igazol, ellenőriz|VERIFÁJ|C1|✅|Verify your email address.
violate|megsért (szabályt)|VÁJÖLÉJT|C1|🚫|to violate the law
withdraw|kivesz (pénzt); visszavon|VIDZDRÓ|B2|🏧|to withdraw money
withstand|ellenáll|VIDZSZTEND|C1|🛡️|to withstand high temperatures
abdicate|lemond (trónról)|EBDIKÉJT|C2|👑|The king abdicated.
abhor|irtózik|ÖBHOR|C2|🤢|I abhor violence.
admonish|megfedd|ÖDMONIS|C2|☝️|She admonished the children.
alleviate|enyhít|ÖLÍVIÉJT|C2|💊|to alleviate pain
ameliorate|javít|ÖMÍLIÖRÉJT|C2|📈|to ameliorate conditions
annihilate|megsemmisít|ÖNÁJÖLÉJT|C2|💥|to annihilate the enemy
appease|kiengesztel, lecsillapít|ÖPÍZ|C2|🕊️|to appease the critics
ascribe|tulajdonít|ÖSZKRÁJB|C2|✍️|ascribe it to luck
assuage|csillapít|ÖSZVÉJDZS|C2|🫗|to assuage guilt
beguile|elbűvöl, rászed|BIGÁJL|C2|🎭|She was beguiled by his charm.
belittle|lekicsinyel|BILITL|C2|🤏|Don't belittle her work.
bemoan|siránkozik|BIMÓN|C2|😩|to bemoan the lack of money
berate|leteremt|BIRÉJT|C2|😠|He berated his staff.
bolster|megerősít|BÓLSZTER|C2|🧱|to bolster confidence
cajole|rábeszél (hízelgéssel)|KÖDZSÓL|C2|🍬|She cajoled him into going.
capitulate|megadja magát|KÖPICSULÉJT|C2|🏳️|They finally capitulated.
castigate|ostoroz (bírál)|KESZTIGÉJT|C2|🗯️|The report castigated the police.
circumvent|megkerül (szabályt)|SZÖRKÖMVENT|C2|↪️|to circumvent the law
coalesce|egyesül|KÓÖLESZ|C2|🫧|Ideas coalesced into a plan.
commiserate|együttérzését fejezi ki|KÖMIZÖRÉJT|C2|🫂|I commiserated with her.
condone|elnéz, szemet huny|KÖNDÓN|C2|🙈|We cannot condone violence.
corroborate|alátámaszt|KÖROBÖRÉJT|C2|✅|to corroborate a story
debilitate|legyengít|DIBILITÉJT|C2|🤒|a debilitating illness
decry|elítél (nyilvánosan)|DIKRÁJ|C2|📢|to decry injustice
deride|kigúnyol|DIRÁJD|C2|😏|They derided his idea.
disparage|becsmérel|DISZPERIDZS|C2|👎|to disparage rivals
dissipate|szétoszlik|DISZIPÉJT|C2|🌫️|The fog dissipated.
dwindle|fogy, csökken|DVINDL|C2|📉|Numbers are dwindling.
elucidate|megvilágít (magyaráz)|ILÚSZIDÉJT|C2|💡|Please elucidate.
emulate|utánoz, követ|EMJULÉJT|C2|🪞|to emulate your heroes
encroach|behatol, sért|INKRÓCS|C2|🚧|to encroach on privacy
engender|előidéz|INDZSENDER|C2|🌱|to engender trust
enthral|elbűvöl|INTHRÓL|C2|🤩|The story enthralled us.
eradicate|felszámol|IREDIKÉJT|C2|🧹|to eradicate poverty
exacerbate|súlyosbít|IGZESZÖRBÉJT|C2|🔥|to exacerbate the problem
exonerate|felment (vád alól)|IGZONÖRÉJT|C2|⚖️|He was exonerated.
extol|magasztal|IKSZTÓL|C2|🙌|to extol the virtues of sport
falter|megtorpan|FÓLTER|C2|🫨|His voice faltered.
flout|semmibe vesz (szabályt)|FLAUT|C2|🚫|to flout the rules
forestall|megelőz (elhárít)|FORSZTÓL|C2|🛡️|to forestall criticism
galvanise|felráz, mozgósít|GELVÖNÁJZ|C2|⚡|to galvanise supporters
hamper|akadályoz|HEMPER|C2|🧱|Snow hampered the rescue.
impede|gátol|IMPÍD|C2|🚧|to impede progress
implore|könyörög|IMPLOR|C2|🙏|I implore you!
incite|felbujt|INSZÁJT|C2|🔥|to incite violence
ingratiate|behízelgi magát|INGRÉJSIÉJT|C2|🍯|He ingratiated himself with the boss.
instigate|kezdeményez, szít|INSZTIGÉJT|C2|🧨|to instigate a riot
lament|kesereg|LÖMENT|C2|😢|to lament the past
languish|sínylődik|LENGVIS|C2|⛓️|to languish in prison
mitigate|mérsékel|MITIGÉJT|C2|🛡️|to mitigate the risk
mollify|lecsillapít|MOLIFÁJ|C2|😌|to mollify an angry customer
obfuscate|elhomályosít|OBFÖSZKÉJT|C2|🌫️|to obfuscate the truth
ostracise|kiközösít|OSZTRÖSZÁJZ|C2|🚷|He was ostracised by his peers.
placate|kiengesztel|PLÖKÉJT|C2|🕊️|to placate the protesters
plummet|zuhan|PLAMIT|C2|📉|Prices plummeted.
precipitate|kirobbant, siettet|PRISZIPITÉJT|C2|⏩|to precipitate a crisis
proliferate|elszaporodik|PRÖLIFÖRÉJT|C2|📈|Apps have proliferated.
rebuke|megró|RIBJÚK|C2|☝️|She rebuked him.
recant|visszavon (állítást)|RIKENT|C2|↩️|He recanted his statement.
relish|élvez|RELIS|C2|😋|I relish the challenge.
reprimand|megfedd|REPRIMÁND|C2|📝|He was reprimanded.
repudiate|elutasít, megtagad|RIPJÚDIÉJT|C2|🙅|to repudiate the claims
rescind|visszavon (döntést)|RISZIND|C2|❌|to rescind an order
reverberate|visszhangzik|RIVÖRBÖRÉJT|C2|🔊|The sound reverberated.
scrutinise|alaposan megvizsgál|SZKRÚTINÁJZ|C2|🔍|to scrutinise the data
squander|elherdál|SZKVONDER|C2|💸|to squander money
stifle|elfojt|SZTÁJFL|C2|🤐|to stifle a yawn
substantiate|alátámaszt|SZÖBSZTENSIÉJT|C2|📑|to substantiate a claim
supersede|felvált|SZÚPERSZÍD|C2|🔄|The new law supersedes the old one.
thwart|meghiúsít|THVORT|C2|🛑|to thwart a plan
vilify|gyaláz|VILIFÁJ|C2|🗯️|He was vilified by the press.
vindicate|igazol|VINDIKÉJT|C2|✅|I was vindicated.
waver|ingadozik|VÉJVER|C2|〰️|She never wavered.
`;
