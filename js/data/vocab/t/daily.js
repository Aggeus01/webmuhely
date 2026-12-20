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
`;
