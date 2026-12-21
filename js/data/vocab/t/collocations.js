// Szokapcsolatok (make/do/take/have...). Sor: angol | magyar | kiejtes | szint | emoji | peldamondat | ellentet
export const RAW = `
make a mistake|hibát vét|MÉJK Ö MISZTÉJK|A2|❌|Everybody makes mistakes.
make a decision|döntést hoz|MÉJK Ö DISZIZSÖN|B1|✅|We need to make a decision.
make friends|barátokat szerez|MÉJK FRENDZ|A2|🤝|It's easy to make friends here.
make money|pénzt keres|MÉJK MANI|A2|💰|He makes a lot of money.
make a phone call|telefonál|MÉJK Ö FÓUN KÓL|A2|📞|I need to make a phone call.
make an effort|erőfeszítést tesz|MÉJK ÖN EFERT|B1|💪|Please make an effort.
make progress|halad, fejlődik|MÉJK PRÓUGRESZ|B1|📈|You're making good progress.
make a noise|zajt csap|MÉJK Ö NOJZ|A2|🔊|Don't make a noise!
make sure|meggyőződik|MÉJK SÚR|B1|✔️|Make sure you lock the door.
make an appointment|időpontot kér|MÉJK ÖN EPOJNTMENT|B1|📅|Make an appointment with the dentist.
do homework|leckét ír|DÚ HÓUMVÖRK|A1|📚|Do your homework!
do the housework|házimunkát végez|DÚ DZSÖ HAUSZVÖRK|A2|🧹|I do the housework at weekends.
do business|üzletel|DÚ BIZNISZ|B1|💼|We do business with China.
do your best|megtesz minden tőle telhetőt|DÚ JÓR BESZT|A2|🏅|Just do your best.
do exercise|testmozgást végez|DÚ EKSZERSZÁJZ|A2|🏃|Do exercise every day.
do someone a favour|szívességet tesz|DÚ SZAMVAN Ö FÉJVER|B1|🙏|Can you do me a favour?
do damage|kárt okoz|DÚ DEMIDZS|B2|💥|The storm did a lot of damage.
do research|kutat|DÚ RISZÖRCS|B2|🔬|She's doing research on bees.
take a photo|fényképet készít|TÉJK Ö FÓUTÓU|A1|📸|Can you take a photo of us?
take a break|szünetet tart|TÉJK Ö BRÉJK|A2|☕|Let's take a break.
take a seat|helyet foglal|TÉJK Ö SZÍT|A2|🪑|Please take a seat.
take a shower|lezuhanyozik|TÉJK Ö SAUER|A2|🚿|I take a shower every morning.
take an exam|vizsgázik|TÉJK ÖN IGZEM|A2|📝|I'm taking an exam tomorrow.
take part in|részt vesz|TÉJK PÁRT IN|B1|🙋|Take part in the competition.
take place|megtörténik, zajlik|TÉJK PLÉJSZ|B1|📍|The concert takes place in May.
take care of|gondoskodik|TÉJK KER OV|B1|🤲|Take care of your sister.
take advantage of|kihasznál|TÉJK EDVÁNTIDZS OV|B2|🎯|Take advantage of the sale.
take responsibility|felelősséget vállal|TÉJK RISZPONSZIBILITI|B2|📋|Take responsibility for your actions.
take into account|figyelembe vesz|TÉJK INTU ÖKAUNT|C1|🧮|Take the cost into account.
have a good time|jól érzi magát|HEV Ö GUD TÁJM|A2|🥳|Have a good time at the party!
have breakfast|reggelizik|HEV BREKFESZT|A1|🍳|I have breakfast at seven.
have a look|megnéz|HEV Ö LUK|A2|👀|Have a look at this.
have fun|jól szórakozik|HEV FAN|A1|🎉|Have fun!
have an argument|összevesznek|HEV ÖN ÁRGJUMENT|B1|🗯️|We had an argument.
have a chat|beszélget egyet|HEV Ö CSET|B1|💬|Let's have a chat.
have no idea|fogalma sincs|HEV NÓU ÁJDÍÖ|B1|🤷|I have no idea.
pay attention|figyel|PÉJ ÖTENSÖN|B1|👂|Pay attention, please.
pay a visit|meglátogat|PÉJ Ö VIZIT|B2|🏠|Pay us a visit sometime.
pay a compliment|bókol|PÉJ Ö KOMPLIMENT|B2|💐|He paid me a compliment.
catch a cold|megfázik|KECS Ö KÓULD|A2|🤧|I caught a cold.
catch a bus|elcsípi a buszt|KECS Ö BASZ|A2|🚌|I have to catch a bus.
keep a secret|titkot tart|KÍP Ö SZÍKRIT|B1|🤫|Can you keep a secret?
keep in touch|tartja a kapcsolatot|KÍP IN TACS|B1|📱|Let's keep in touch.
keep calm|nyugodt marad|KÍP KÁM|B1|😌|Keep calm and carry on.
break a promise|megszeg egy ígéretet|BRÉJK Ö PROMISZ|B1|💔|Never break a promise.|keep a promise
keep a promise|megtartja az ígéretét|KÍP Ö PROMISZ|B1|🤞|He always keeps his promises.|break a promise
break the law|megszegi a törvényt|BRÉJK DZSÖ LÓ|B2|⚖️|He broke the law.
break a record|rekordot dönt|BRÉJK Ö REKÓRD|B2|🏅|She broke the world record.
save time|időt spórol|SZÉJV TÁJM|A2|⏱️|Take a taxi to save time.
waste time|időt pazarol|VÉJSZT TÁJM|B1|⌛|Don't waste time.
tell the truth|igazat mond|TEL DZSÖ TRÚSZ|A2|✅|Always tell the truth.|tell a lie
tell a lie|hazudik|TEL Ö LÁJ|B1|🤥|He told a lie.|tell the truth
heavy traffic|erős forgalom|HEVI TREFIK|B1|🚗|There was heavy traffic.
heavy rain|heves eső|HEVI RÉJN|B1|🌧️|Heavy rain is expected.
strong coffee|erős kávé|SZTRONG KOFI|A2|☕|I like strong coffee.|weak coffee
fast food|gyorsétel|FÁSZT FÚD|A2|🍔|Fast food is unhealthy.
highly recommended|nagyon ajánlott|HÁJLI REKÖMENDID|B2|⭐|This book is highly recommended.
deeply sorry|mélységesen sajnálja|DÍPLI SZORI|B2|🙏|I'm deeply sorry.
bitterly disappointed|keservesen csalódott|BITERLI DISZEPOJNTID|C1|😞|She was bitterly disappointed.
fully aware|teljesen tudatában van|FULI ÖVER|C1|🧠|I'm fully aware of the risks.
raise awareness|felhívja a figyelmet|RÉJZ ÖVERNISZ|C1|📢|A campaign to raise awareness of cancer.
meet a deadline|tartja a határidőt|MÍT Ö DEDLÁJN|B2|⏰|We must meet the deadline.
reach an agreement|megállapodásra jut|RÍCS ÖN EGRÍMENT|B2|🤝|They reached an agreement.
draw a conclusion|következtetést von le|DRÓ Ö KÖNKLÚZSÖN|C1|🧩|What conclusion can we draw?
pose a threat|fenyegetést jelent|PÓUZ Ö SZRET|C1|⚠️|Climate change poses a threat to us all.
make a cake|tortát süt|MÉJK E KÉJK|A1|🎂|Let's make a cake for Mum.
make dinner|vacsorát készít|MÉJK DINER|A1|🍝|Dad makes dinner on Sundays.
do the dishes|elmosogat|DÚ DZE DISIZ|A2|🍽️|It's your turn to do the dishes.
do the shopping|bevásárol|DÚ DZE SOPING|A2|🛒|I do the shopping on Saturdays.
have a bath|fürdik (kádban)|HEV E BÁT|A1|🛁|I have a bath every evening.
have a party|bulit tart|HEV E PÁRTI|A1|🎉|We're having a party on Friday.
take a bus|busszal megy|TÉJK E BASZ|A1|🚌|We took a bus to the centre.
take medicine|gyógyszert szed|TÉJK MEDSZIN|A2|💊|Take this medicine twice a day.
get married|megházasodik|GET MERID|A2|💍|They got married in June.
get lost|eltéved|GET LOSZT|A2|🗺️|We got lost in the forest.
get a job|munkát kap|GET E DZSOB|A2|💼|She got a job at a bank.
go shopping|vásárolni megy|GÓ SOPING|A1|🛍️|Let's go shopping.
go for a walk|sétálni megy|GÓ FOR E VÓK|A1|🚶|We went for a walk after lunch.
save money|pénzt spórol|SZÉJV MANI|A2|🐷|I'm saving money for a car.|waste money
spend money|pénzt költ|SZPEND MANI|A2|💸|She spends a lot of money on clothes.
make a plan|tervet készít|MÉJK E PLEN|A2|📋|Let's make a plan for the weekend.
make a suggestion|javaslatot tesz|MÉJK E SZEDZSESZCSÖN|B1|💡|Can I make a suggestion?
make a complaint|panaszt tesz|MÉJK E KOMPLÉJNT|B1|📢|I'd like to make a complaint.
make a difference|számít, változást hoz|MÉJK E DIFRENSZ|B1|🌍|Small changes make a difference.
take a risk|kockáztat|TÉJK E RISZK|B1|🎲|Sometimes you have to take a risk.
take action|lépéseket tesz|TÉJK EKSÖN|B2|🏃|We must take action now.
have an impact|hatással van|HEV EN IMPEKT|B2|💥|The film had a big impact on me.
miss a deadline|lekési a határidőt|MISZ E DEDLÁJN|B2|⌛|He missed the deadline again.|meet a deadline
gain experience|tapasztalatot szerez|GÉJN IKSZPÍRIENSZ|B2|📚|I gained experience abroad.
bear in mind|szem előtt tart|BER IN MÁJND|C1|🧠|Bear in mind that it's expensive.
strike a balance|egyensúlyt talál|SZTRÁJK E BELENSZ|C1|⚖️|Try to strike a balance between work and fun.
come to terms with|megbékél vmivel|KAM TU TÖRMZ VIDZ|C1|🕊️|He came to terms with the loss.
fall in love|beleszeret|FÓL IN LAV|A2|❤️|They fell in love in Paris.
make a wish|kíván valamit|MÉJK E VIS|A2|🌠|Close your eyes and make a wish.
make a list|listát ír|MÉJK E LISZT|A2|📝|Make a shopping list.
do the cooking|főz|DÚ DZE KUKING|A2|🍳|Who does the cooking?
have a rest|pihen|HEV E RESZT|A2|😴|Have a rest after lunch.
have a dream|álma van|HEV E DRÍM|A2|💭|I had a strange dream.
take notes|jegyzetel|TÉJK NÓTSZ|B1|📒|Take notes in class.
take a look|megnéz|TÉJK E LUK|A2|👀|Take a look at this.
catch fire|lángra kap|KECS FÁJER|B2|🔥|The house caught fire.
run a business|vállalkozást vezet|RAN E BIZNISZ|B2|🏪|She runs a small business.
set an example|példát mutat|SZET EN IGZÁMPL|B2|⭐|Parents should set an example.
throw a party|bulit csap|TRÓ E PÁRTI|B2|🎉|Let's throw a party.
give a hand|segít|GIV E HEND|B1|🤝|Can you give me a hand?
make a living|megélhetést biztosít|MÉJK E LIVING|B2|💼|He makes a living as a painter.
make room|helyet csinál|MÉJK RÚM|B1|📦|Can you make room for one more?
make a fuss|felhajtást csap|MÉJK E FASZ|B2|😤|Don't make a fuss, it's only a scratch.
do the ironing|vasal|DU DZSI ÁJÖNING|A2|👕|I hate doing the ironing.
do harm|árt|DU HÁRM|B2|⚠️|A little sugar won't do you any harm.
do without|megvan valami nélkül|DU VIDZSAUT|B2|🚫|I can't do without coffee.
take a chance|kockáztat|TÉJK E CSÁNSZ|B1|🎲|Take a chance and apply for the job.
take your time|ráér, nem kell sietni|TÉJK JÓR TÁJM|A2|⏳|Take your time, there's no hurry.
take offence|megsértődik|TÉJK OFENSZ|C1|😠|Don't take offence, it was a joke.
have a go|megpróbál|HEV E GÓ|B1|👍|Can I have a go on your bike?
have a word with|beszél valakivel (négyszemközt)|HEV E VÖRD VIDZS|B2|🗨️|Can I have a word with you?
have difficulty|nehézsége van|HEV DIFIKÖLTI|B2|😓|I have difficulty remembering names.
pay the price|megfizeti az árát|PÉJ DZSE PRÁJSZ|B2|💸|He's paying the price for his laziness.
pay tribute to|tiszteleg valaki előtt|PÉJ TRIBJÚT TU|C1|🎖️|The president paid tribute to the soldiers.
catch someone's eye|megakad rajta a szeme|KECS SZAMVANZ ÁJ|B2|👀|A red dress caught my eye.
keep a diary|naplót vezet|KÍP E DÁJERI|B1|📔|I've kept a diary since I was ten.
lose your temper|elveszti a türelmét|LÚZ JÓR TEMPÖ|B2|😡|He lost his temper and shouted.
lose weight|fogy|LÚZ VÉJT|A2|⚖️|I want to lose weight before summer.|put on weight
put on weight|hízik|PUT ON VÉJT|B1|🍔|I put on weight over Christmas.|lose weight
give a speech|beszédet mond|GIV E SZPÍCS|B1|🎤|She gave a speech at the wedding.
give birth|szül|GIV BÖRSZ|B2|👶|She gave birth to twins.
run a risk|kockázatot vállal|RAN E RISZK|C1|⚠️|You run the risk of losing everything.
hold a meeting|értekezletet tart|HÓLD E MÍTING|B2|👥|We hold a meeting every Monday.
reach a decision|döntésre jut|RÍCS E DISZIZSN|B2|✅|We reached a decision after hours.
bitterly cold|csontig hatoló hideg|BITÖLI KÓLD|B2|🥶|It was bitterly cold in the mountains.
highly unlikely|nagyon valószínűtlen|HÁJLI ANLÁJKLI|B2|🙅|It's highly unlikely to rain.
utterly ridiculous|teljesen nevetséges|ATÖLI RIDIKJULÖSZ|C1|🤡|That's utterly ridiculous!
fall asleep|elalszik|FÓL ESZLÍP|A2|😴|I fell asleep on the sofa.
burst into tears|sírva fakad|BÖRSZT INTU TÍRZ|B2|😭|She burst into tears when she heard the news.
come to a conclusion|következtetésre jut|KAM TU E KÖNKLÚZSN|B2|🏁|We came to the conclusion that it was too expensive.
`;
