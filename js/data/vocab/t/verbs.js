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
`;
