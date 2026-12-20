// Leiro szavak, ellentetek. Sor: angol | magyar | kiejtes | szint | emoji | peldamondat | ellentet
export const RAW = `
big|nagy|BIG|A1|🐘|They have a big house.|small
small|kicsi|SZMÓL|A1|🐭|My room is very small.|big
large|nagy, tágas|LÁRDZS|A2|🏟️|Can I have a large coffee?|small
little|kicsi, kevés|LITL|A1|🐣|We have a little garden.
long|hosszú|LONG|A1|🐍|It was a long day.|short
good|jó|GUD|A1|👍|This is a good book.|bad
bad|rossz|BED|A1|👎|The weather is bad today.|good
new|új|NJÚ|A1|✨|I have a new phone.|old
easy|könnyű (nem nehéz)|ÍZI|A1|😌|The test was easy.|difficult
difficult|nehéz (bonyolult)|DIFIKÖLT|A1|🧩|English grammar is difficult.|easy
hard|nehéz; kemény|HÁRD|A1|🪨|This exercise is hard.|easy
heavy|nehéz (súlyú)|HEVI|A1|🏋️|My bag is very heavy.|light
right|helyes, jó|RÁJT|A1|✔️|That's right!|wrong
wrong|rossz, helytelen|RONG|A1|❌|Sorry, wrong number.|right
true|igaz|TRÚ|A1|✅|Is it true?|false
false|hamis|FÓLSZ|A2|❎|True or false?|true
rich|gazdag|RICS|A1|💰|He's a rich man.|poor
poor|szegény|PÓR|A1|🪙|They were poor but happy.|rich
clean|tiszta|KLÍN|A1|🧼|The kitchen is clean.|dirty
dirty|piszkos|DÖRTI|A1|🐷|Your shoes are dirty.|clean
same|ugyanaz|SZÉJM|A1|🟰|We go to the same school.|different
different|különböző, más|DIFRENT|A1|🔀|We are very different.|same
important|fontos|IMPÓRTENT|A1|❗|This is very important.
possible|lehetséges|POSZIBL|A2|✅|Is it possible to pay by card?|impossible
impossible|lehetetlen|IMPOSZIBL|A2|🚫|Nothing is impossible.|possible
safe|biztonságos|SZÉJF|A2|🛡️|This area is very safe.|dangerous
dangerous|veszélyes|DÉJNDZSERÖSZ|A2|⚠️|Swimming here is dangerous.|safe
strong|erős|SZTRONG|A1|💪|He's very strong.|weak
weak|gyenge|VÍK|A2|🥀|I feel weak after the illness.|strong
wide|széles|VÁJD|A2|↔️|The river is very wide here.|narrow
narrow|keskeny|NERÓU|A2|↕️|The streets are narrow in the old town.|wide
deep|mély|DÍP|A2|🌊|The lake is very deep.|shallow
high|magas (dolog)|HÁJ|A1|🏔️|The mountain is very high.|low
low|alacsony|LÓU|A2|📉|The prices are low.|high
thick|vastag|SZIK|A2|📚|This book is very thick.|thin
thin|vékony|SZIN|A2|📄|He's tall and thin.|thick
fat|kövér|FET|A1|🐖|Our cat is a bit fat.|thin
soft|puha|SZOFT|A2|🧸|This pillow is very soft.|hard
loud|hangos|LAUD|A2|📢|The music is too loud.|quiet
full|tele|FUL|A1|🍷|The bus was full.|empty
open|nyitott|ÓUPEN|A1|📖|The door is open.|closed
ready|kész|REDI|A1|✅|Dinner is ready!
famous|híres|FÉJMÖSZ|A1|⭐|She's a famous singer.|unknown
popular|népszerű|POPJULER|A2|👍|This is a very popular song.|unpopular
modern|modern|MODERN|A2|🏙️|The hotel is very modern.|old-fashioned
special|különleges|SZPESÖL|A2|🌟|Today is a special day.|ordinary
perfect|tökéletes|PÖRFIKT|A2|💯|Your English is perfect!
wonderful|csodálatos|VANDERFUL|A2|🤩|We had a wonderful time.|terrible
terrible|szörnyű|TERIBL|A2|😖|The food was terrible.|wonderful
lovely|kedves, bájos|LAVLI|A2|🌸|What a lovely day!
great|nagyszerű|GRÉJT|A1|👌|That's a great idea!
excellent|kiváló|EKSZELENT|A2|🏅|Your work is excellent.
strange|furcsa|SZTRÉJNDZS|A2|🤨|That's strange.|normal
quick|gyors|KVIK|A2|⚡|Can I ask a quick question?|slow
alone|egyedül|ÖLÓUN|A2|🧍|I live alone.|together
ancient|ősi|ÉJNSÖNT|B1|🏛️|Ancient Rome was a huge empire.|modern
awful|borzalmas|ÓFUL|B1|😖|The weather was awful.|lovely
amazing|lenyűgöző|ÖMÉJZING|B1|🤩|The view is amazing!
fantastic|fantasztikus|FENTESZTIK|B1|🎉|We had a fantastic time.
fascinating|lebilincselő|FESZINÉJTING|B1|🧐|The museum was fascinating.
impressive|lenyűgöző, impozáns|IMPRESZIV|B1|👏|His English is very impressive.
ordinary|átlagos, hétköznapi|ÓRDNERI|B1|😐|It was just an ordinary day.|extraordinary
typical|tipikus, jellemző|TIPIKÖL|B1|📌|Goulash is a typical Hungarian dish.
unusual|szokatlan|ANJÚZSUÖL|B1|🦄|That's an unusual name.|usual
obvious|nyilvánvaló|OBVIÖSZ|B1|💡|The answer is obvious.
certain|biztos|SZÖRTN|B1|✅|Are you certain?|uncertain
probably|valószínűleg|PROBÖBLI|B1|🤔|It'll probably rain tomorrow.
necessary|szükséges|NESZÖSZERI|B1|❗|Is it necessary to book?|unnecessary
useful|hasznos|JÚSZFUL|B1|🛠️|This app is very useful.|useless
useless|haszontalan|JÚSZLESZ|B1|🗑️|This old phone is useless.|useful
convenient|kényelmes, alkalmas|KÖNVÍNIÖNT|B1|👍|Is three o'clock convenient for you?|inconvenient
complicated|bonyolult|KOMPLIKÉJTID|B1|🧩|The rules are very complicated.|simple
simple|egyszerű|SZIMPL|B1|✏️|The recipe is very simple.|complicated
correct|helyes|KÖREKT|B1|✔️|That's correct.|incorrect
accurate|pontos|EKJURÖT|B1|🎯|The forecast was accurate.|inaccurate
exact|pontos, egzakt|IGZEKT|B1|🎯|What's the exact time?
similar|hasonló|SZIMILER|B1|🟰|Our houses are very similar.|different
equal|egyenlő|ÍKVÖL|B1|⚖️|Men and women should have equal rights.
huge|hatalmas|HJÚDZS|B1|🐋|They live in a huge house.|tiny
tiny|apró|TÁJNI|B1|🐜|A tiny little kitten.|huge
enormous|óriási|INÓRMÖSZ|B1|🦕|The pizza was enormous!
smart|okos; elegáns|SZMÁRT|B1|🎩|You look very smart today.
silent|csendes, néma|SZÁJLENT|B1|🤫|The room went silent.|noisy
fair|igazságos|FER|B1|⚖️|That's not fair!|unfair
gentle|szelíd, gyengéd|DZSENTL|B1|🕊️|He's very gentle with animals.|rough
fresh|friss, üde|FRES|B1|🌿|Let's get some fresh air.
valuable|értékes|VELJUÖBL|B1|💎|This painting is very valuable.|worthless
`;
