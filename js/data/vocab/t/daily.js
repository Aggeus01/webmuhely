// Napi rutin, gyakori igek. Sor: angol | magyar | kiejtes | szint | emoji | peldamondat | ellentet
export const RAW = `
wake up|felébred|VÉJK AP|A1|⏰|I wake up at seven every day.
get up|felkel|GET AP|A1|🛏️|What time do you get up?
have a shower|lezuhanyozik|HEV Ö SAUER|A1|🚿|I have a shower in the morning.
wash|mos, megmos|VOS|A1|🧼|Wash your hands, please.
brush|fogat mos, fésül|BRAS|A1|🪥|I brush my teeth after breakfast.
get dressed|felöltözik|GET DRESZT|A1|👕|Get dressed quickly, we're late!
have breakfast|reggelizik|HEV BREKFESZT|A1|🥣|We have breakfast at half past seven.
go to work|munkába megy|GÓU TU VÖRK|A1|💼|My mum goes to work by bus.
go to school|iskolába megy|GÓU TU SZKÚL|A1|🎒|The children go to school at eight.
come home|hazajön|KAM HÓUM|A1|🏠|Dad comes home at six.
do homework|leckét ír|DÚ HÓUMVÖRK|A1|📚|I do my homework after school.
watch TV|tévét néz|VOCS TÍVÍ|A1|📺|We watch TV in the evening.
go to bed|lefekszik|GÓU TU BED|A1|🛌|I usually go to bed at eleven.
do|csinál|DÚ|A1|🔨|What are you doing?
make|készít, csinál|MÉJK|A1|🛠️|I'll make some tea.
go|megy|GÓU|A1|🚶|Let's go to the park.|come
come|jön|KAM|A1|👋|Come here, please.|go
have|van neki; eszik/iszik|HEV|A1|🤲|I have two cats.
get|kap, szerez; lesz|GET|A1|📦|I got a letter from my friend.
take|visz, elvesz|TÉJK|A1|🤲|Take an umbrella, it's raining.
give|ad|GIV|A1|🎁|Give me the book, please.|take
put|tesz|PUT|A1|📥|Put your bag on the chair.
open|kinyit|ÓUPEN|A1|📖|Open the window, please.|close
close|becsuk|KLÓUZ|A1|🚪|Close the door, it's cold.|open
start|elkezd|SZTÁRT|A1|▶️|The film starts at eight.|finish
finish|befejez|FINIS|A1|🏁|I finish work at five.|start
help|segít|HELP|A1|🆘|Can you help me, please?
need|szüksége van valamire|NÍD|A1|🙋|I need a new phone.
want|akar|VONT|A1|🙏|I want to go home.
try|próbál|TRÁJ|A2|🎯|Try again!
use|használ|JÚZ|A1|🔧|Can I use your pen?
find|talál|FÁJND|A1|🔍|I can't find my keys.|lose
lose|elveszít|LÚZ|A2|❓|I always lose my glasses.|find
look for|keres|LUK FÓR|A2|🔎|I'm looking for my phone.
wait|vár|VÉJT|A1|⏳|Wait for me!
stay|marad|SZTÉJ|A2|🏠|We stayed at home all day.|leave
leave|elmegy, elhagy|LÍV|A2|🚪|The train leaves at nine.|arrive
clean|takarít; tiszta|KLÍN|A1|🧹|I clean my room on Saturdays.|dirty
tidy|rendet rak; rendes|TÁJDI|A2|🧺|Tidy your room, please!|messy
cook dinner|vacsorát főz|KUK DINER|A1|🍝|Who cooks dinner in your family?
do the shopping|bevásárol|DÚ DZSÖ SOPING|A2|🛒|I do the shopping on Fridays.
do the washing-up|elmosogat|DÚ DZSÖ VOSING AP|A2|🍽️|It's your turn to do the washing-up.
relax|pihen, lazít|RILEKSZ|A2|🧘|I relax with a good book.
busy|elfoglalt|BIZI|A1|📆|I'm too busy today.|free
early|korán|ÖRLI|A1|🌅|I get up early on weekdays.|late
late|későn; késik|LÉJT|A1|🌙|Sorry I'm late!|early
often|gyakran|OFN|A1|🔁|I often walk to work.|rarely
sometimes|néha|SZAMTÁJMZ|A1|🔀|Sometimes I cook dinner.
never|soha|NEVER|A1|🚫|I never drink coffee at night.|always
always|mindig|ÓLVÉJZ|A1|♾️|She always smiles.|never
usually|általában|JÚZSUELI|A1|📅|I usually take the bus.
every day|minden nap|EVRI DÉJ|A1|📅|I study English every day.
weekend|hétvége|VÍKEND|A1|🎉|What are you doing at the weekend?
routine|napirend, rutin|RÚTÍN|B1|🔁|Exercise is part of my daily routine.
habit|szokás|HEBIT|B1|🔁|Biting your nails is a bad habit.
oversleep|elalszik (túl sokáig alszik)|ÓUVERSZLÍP|B1|😴|I overslept and missed the bus.
commute|ingázik|KÖMJÚT|B1|🚆|I commute to Budapest every day.
set the alarm|beállítja az ébresztőt|SZET DZSI ELÁRM|B1|⏰|Set the alarm for six.
make the bed|beveti az ágyat|MÉJK DZSÖ BED|B1|🛏️|Make your bed before school.
do the laundry|mos (ruhát)|DÚ DZSÖ LÓNDRI|B1|🧺|I do the laundry on Sundays.
iron|vasal; vasaló|ÁJERN|B1|👔|I need to iron my shirt.
hoover|porszívózik|HÚVER|B1|🧹|Can you hoover the living room?
take out the rubbish|kiviszi a szemetet|TÉJK AUT DZSÖ RABIS|B1|🗑️|It's your turn to take out the rubbish.
water the plants|meglocsolja a növényeket|VÓTER DZSÖ PLÁNTSZ|B1|🪴|Don't forget to water the plants.
feed the dog|megeteti a kutyát|FÍD DZSÖ DOG|B1|🐕|Who's going to feed the dog?
get ready|elkészül|GET REDI|B1|💄|It takes me an hour to get ready.
hurry|siet|HARI|B1|🏃|Hurry up, we're late!
chat|beszélget, cseveg|CSET|B1|💬|We chatted for an hour.
nap|szundi, rövid alvás|NEP|B1|😴|I usually have a nap after lunch.
schedule|beosztás, menetrend|SEDJÚL|B1|🗓️|I have a busy schedule this week.
appointment|megbeszélt időpont|EPOJNTMENT|B1|📅|I have an appointment at three.
errand|elintéznivaló|ERÖND|B1|📋|I have a few errands to run.
chore|házimunka (feladat)|CSÓR|B1|🧽|I hate household chores.
manage|boldogul; sikerül|MENIDZS|B1|💪|Can you manage on your own?
deal with|foglalkozik valamivel, elintéz|DÍL VISZ|B1|📂|I'll deal with it tomorrow.
set off|elindul (útra)|SZET OF|B1|🚗|We set off early in the morning.
run out of|kifogy valamiből|RAN AUT OV|B1|🥛|We've run out of milk.
pick up|felvesz; elhoz valakit|PIK AP|B1|🚗|I'll pick you up at seven.
drop off|kitesz (valakit autóból)|DROP OF|B1|🚗|Can you drop me off at the station?
put off|elhalaszt|PUT OF|B1|📆|Don't put off your homework.
give up|felad, abbahagy|GIV AP|B1|🏳️|Don't give up!
carry on|folytat|KERI ON|B1|▶️|Carry on, you're doing well!
lifestyle|életmód|LÁJFSZTÁJL|B2|🧘|He has a very healthy lifestyle.
work-life balance|munka és magánélet egyensúlya|VÖRK LÁJF BELÖNSZ|B2|⚖️|It's hard to find a good work-life balance.
multitask|egyszerre több dolgot csinál|MALTITÁSZK|B2|🤹|Mothers are great at multitasking.
procrastinate|halogat|PRÓUKRESZTINÉJT|B2|⏳|Stop procrastinating and start working!
prioritise|fontossági sorrendet állít|PRÁJORITÁJZ|B2|📋|You need to prioritise your tasks.
get round to|sort kerít valamire|GET RAUND TU|B2|🗓️|I finally got round to cleaning the garage.
catch up on|bepótol|KECS AP ON|B2|😴|I need to catch up on sleep.
tidy up|rendet rak|TÁJDI AP|B2|🧹|Tidy up before the guests arrive.
throw away|kidob|SZRÓU EVÉJ|B2|🗑️|Don't throw away old clothes, give them away.
sort out|elrendez, megold|SZÓRT AUT|B2|🗂️|I need to sort out my papers.
fill in|kitölt|FIL IN|B2|📝|Fill in this form, please.
turn up|megjelenik|TÖRN AP|B2|🚪|He turned up two hours late.
show up|felbukkan, megjelenik|SÓU AP|B2|👋|Only five people showed up.
hang out|lóg, időt tölt (barátokkal)|HENG AUT|B2|🛹|We hung out at the mall.
get by|elboldogul|GET BÁJ|B2|🪙|We get by on very little money.
come across|rábukkan|KAM ÖKROSZ|B2|🔍|I came across an old photo.
stick to|ragaszkodik (tervhez)|SZTIK TU|B2|📌|Try to stick to your plan.
keep up with|lépést tart|KÍP AP VISZ|B2|🏃|It's hard to keep up with the news.
run late|késésben van|RAN LÉJT|B2|⏰|Sorry, I'm running late.
on the go|úton, folyton rohanva|ON DZSÖ GÓU|B2|🏃|I'm always on the go.
spare time|szabadidő|SZPER TÁJM|B2|🕰️|What do you do in your spare time?
time-consuming|időigényes|TÁJM KÖNSZJÚMING|B2|⌛|Cooking every day is very time-consuming.
exhausting|kimerítő|IGZÓSZTING|B2|😩|Moving house is exhausting.
productive|termékeny, hatékony|PRÖDAKTIV|B2|📈|I'm most productive in the morning.
monotonous|egyhangú|MÖNOTÖNÖSZ|B2|😐|The job is very monotonous.|varied
mundane|hétköznapi, unalmas|MANDÉJN|C1|🧺|Mundane tasks like washing up.
hectic|zsúfolt, mozgalmas|HEKTIK|C1|🌀|I had a hectic day at work.
leisurely|ráérős|LEZSERLI|C1|🐢|We had a leisurely breakfast.|hurried
juggle|zsonglőrködik (feladatokkal)|DZSAGL|C1|🤹|She juggles work and family.
squeeze in|beiktat (időbe)|SZKVÍZ IN|C1|🗓️|I can squeeze you in at three.
fit in|belefér (időbe); beilleszkedik|FIT IN|C1|🧩|I can't fit in a meeting today.
wind down|lazít, lecsillapodik|VÁJND DAUN|C1|🛀|I read to wind down before bed.
doze off|elbóbiskol|DÓUZ OF|C1|😴|I dozed off in front of the TV.
lie in|sokáig alszik (reggel)|LÁJ IN|C1|🛌|I love to lie in on Sundays.
run errands|ügyeket intéz|RAN ERÖNDZ|C1|🏃|I spent the morning running errands.
chores|házimunka|CSÓRZ|C1|🧹|We share the household chores.
make ends meet|kijön a pénzéből|MÉJK ENDZ MÍT|C1|💸|It's hard to make ends meet.
pressed for time|szorítja az idő|PRESZT FÓR TÁJM|C1|⏰|I'm a bit pressed for time.
punctuality|pontosság|PANKCSUELITI|C1|🕐|Punctuality is important in business.
streamline|egyszerűsít, hatékonnyá tesz|SZTRÍMLÁJN|C1|⚙️|We need to streamline our morning routine.
unwind|kikapcsolódik|ANVÁJND|C1|🧘|Yoga helps me unwind.
dawdle|piszmog, kószál|DÓDL|C1|🐌|Don't dawdle, we're late!
fritter away|elfecsérel|FRITER EVÉJ|C1|💸|He frittered away his savings.
brush your teeth|fogat mos|BRAS JOR TÍT|A1|🪥|Brush your teeth twice a day.
have lunch|ebédel|HEV LANCS|A1|🥪|We have lunch at noon.
take a nap|szundít|TÉJK E NEP|A2|😴|I take a nap after lunch.
walk the dog|sétáltatja a kutyát|VÓK DZE DOG|A2|🐕|I walk the dog every morning.
check emails|átnézi az e-maileket|CSEK ÍMÉJLZ|A2|📧|I check emails at work.
lay the table|megteríti az asztalt|LÉJ DZE TÉJBL|B1|🍽️|Can you lay the table?
clear the table|leszedi az asztalt|KLÍR DZE TÉJBL|B1|🧽|Clear the table after dinner.
do the ironing|vasal|DÚ DZI ÁJENING|B1|🧺|I do the ironing on Sundays.
stay up late|sokáig fennmarad|SZTÉJ AP LÉJT|B1|🌙|I stayed up late watching films.
daydream|álmodozik|DÉJDRÍM|B2|💭|Stop daydreaming!
to-do list|teendőlista|TU DÚ LISZT|B1|📝|I make a to-do list every day.
breakfast|reggeli|BREKFESZT|A2|🍳|I have breakfast at seven.
shower|zuhany|SAUER|A2|🚿|I have a shower every morning.
snooze|szundi gomb, szundít|SZNÚZ|B2|⏰|I pressed snooze three times.
catch the bus|eléri a buszt|KECS DZÖ BASZ|A2|🚌|I catch the bus at 7.
hang out the washing|kiteregeti a ruhát|HENG AUT DZÖ VOSING|B1|👕|Hang out the washing.
feed the cat|megeteti a macskát|FÍD DZÖ KET|A2|🐈|I feed the cat every morning.
pick up the kids|elhozza a gyerekeket|PIK AP DZÖ KIDZ|A2|🧒|I pick up the kids at four.
drop off the kids|leteszi a gyerekeket|DROP OF DZÖ KIDZ|B1|🏫|I drop off the kids at school.
do the school run|viszi a gyerekeket iskolába|DU DZÖ SZKÚL RAN|B2|🚗|Dad does the school run.
have a nap|szundít egyet|HEV Ö NEP|A2|😴|I have a nap after lunch.
put on make-up|kisminkeli magát|PUT ON MÉJK AP|A2|💄|She puts on make-up.
shave|borotválkozik|SÉJV|A2|🪒|He shaves every day.
comb your hair|megfésülködik|KÓM JOR HER|A2|💇|Comb your hair!
floss|fogselymez|FLOSZ|B1|🦷|Floss your teeth.
take a bath|fürdik (kádban)|TÉJK Ö BÁTH|A2|🛁|I take a bath on Sundays.
clock in|beblokkol|KLOK IN|B2|🕘|Clock in at nine.
clock out|kiblokkol|KLOK AUT|B2|🕔|I clock out at five.
grab a coffee|bekap egy kávét|GREB Ö KOFI|B1|☕|Let's grab a coffee.
skip breakfast|kihagyja a reggelit|SZKIP BREKFÖSZT|B1|🍳|Don't skip breakfast.
have a snack|eszik valami aprót|HEV Ö SZNEK|A2|🍎|I have a snack at eleven.
get stuck in traffic|dugóba kerül|GET SZTAK IN TREFIK|B1|🚗|I got stuck in traffic.
vacuum|porszívóz|VEKJÚM|A2|🧹|I vacuum on Saturdays.
dust|port töröl|DASZT|A2|🪶|Dust the shelves.
mop the floor|felmossa a padlót|MOP DZÖ FLOR|A2|🧽|Mop the floor.
load the dishwasher|bepakolja a mosogatógépet|LÓD DZÖ DISVOSER|B1|🍽️|Load the dishwasher.
unload the dishwasher|kipakolja a mosogatógépet|ANLÓD DZÖ DISVOSER|B1|🍽️|Can you unload the dishwasher?
get home|hazaér|GET HÓM|A2|🏠|I get home at six.
scroll through social media|görgeti a közösségi médiát|SZKRÓL THRÚ SZÓSÖL MÍDIÖ|B1|📱|I scroll through social media in bed.
I usually get up at seven.|Általában hétkor kelek.|ÁJ JÚZSUÖLI GET AP ET SZEVÖN|A1|⏰|I usually get up at seven.
I'm not a morning person.|Nem vagyok reggeli típus.|ÁJM NOT Ö MORNING PÖRSZN|B1|😴|I'm not a morning person.
I overslept this morning.|Ma reggel elaludtam.|ÁJ ÓVERSZLEPT DZSISZ MORNING|B1|🛌|I overslept this morning.
I grab a coffee on the way to work.|Munkába menet veszek egy kávét.|ÁJ GREB Ö KOFI ON DZSÖ VÉJ TU VÖRK|B1|☕|I grab a coffee on the way to work.
What time do you finish work?|Hánykor végzel a munkában?|VOT TÁJM DÚ JÚ FINIS VÖRK|A1|🕔|What time do you finish work?
I'm absolutely shattered.|Teljesen ki vagyok merülve.|ÁJM EBSZÖLÚTLI SETERD|B2|😩|I'm absolutely shattered after today.
I usually go to bed around midnight.|Általában éjfél körül fekszem le.|ÁJ JÚZSUÖLI GÓ TU BED ÖRAUND MIDNÁJT|A2|🌙|I usually go to bed around midnight.
It's the same old routine.|Mindig ugyanaz a rutin.|ITSZ DZSÖ SZÉJM ÓLD RÚTÍN|B1|🔁|Work, home, sleep. It's the same old routine.
I'm running a bit behind today.|Ma kicsit csúszásban vagyok.|ÁJM RANING Ö BIT BIHÁJND TUDÉJ|B2|🏃|Sorry, I'm running a bit behind today.
`;
